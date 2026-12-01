// Production version of the dev proxy in vite.config.js.
//
// The browser POSTs to /api/graphql; this handler forwards the request to the BigCommerce
// Storefront GraphQL API and adds the secret storefront token from the server's environment, so
// the token never reaches the browser. It mirrors the dev proxy's rules: only JSON POSTs, only the
// headers BigCommerce needs (a browser Origin makes BigCommerce reject the private token), and the
// customer's own session token when one is sent.
//
// It uses only standard Request / Response / fetch, so it runs on Node 18+, Vercel, Netlify
// Functions and Cloudflare Workers. Hosts call it through a small adapter (see api/graphql.js).

const MAX_BODY_BYTES = 100_000;

function reply(status, message) {
  return new Response(JSON.stringify({ errors: [{ message }] }), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  });
}

/**
 * @param {Request} request
 * @param {Record<string, string | undefined>} env  BIGCOMMERCE_STORE_HASH, BIGCOMMERCE_CHANNEL_ID,
 *   BIGCOMMERCE_STOREFRONT_TOKEN
 * @returns {Promise<Response>}
 */
export async function handleGraphqlProxy(request, env) {
  if (request.method !== 'POST') {
    const res = reply(405, 'Method not allowed.');
    res.headers.set('Allow', 'POST');
    return res;
  }

  const storeHash = (env.BIGCOMMERCE_STORE_HASH || '').trim();
  const channelId = (env.BIGCOMMERCE_CHANNEL_ID || '1').trim();
  const token = (env.BIGCOMMERCE_STOREFRONT_TOKEN || '').trim();
  // Validated because they become part of the upstream host name.
  if (!/^[a-z0-9]+$/i.test(storeHash) || !/^\d+$/.test(channelId) || !token) {
    console.error('[graphql proxy] BigCommerce environment variables are missing or invalid.');
    return reply(500, 'The store connection is not configured.');
  }

  if (!(request.headers.get('content-type') || '').toLowerCase().includes('application/json')) {
    return reply(415, 'Expected a JSON request.');
  }
  const declared = Number(request.headers.get('content-length') || 0);
  if (declared > MAX_BODY_BYTES) return reply(413, 'Request too large.');

  const body = await request.text();
  if (body.length > MAX_BODY_BYTES) return reply(413, 'Request too large.');
  let payload;
  try {
    payload = JSON.parse(body);
  } catch {
    return reply(400, 'Invalid JSON.');
  }
  if (!payload || typeof payload.query !== 'string') return reply(400, 'Missing GraphQL query.');

  const headers = {
    'Content-Type': 'application/json',
    Accept: 'application/json',
    Authorization: `Bearer ${token}`,
    'User-Agent': 'letstalk-flowers-storefront-proxy',
  };
  const customerToken = request.headers.get('x-bc-customer-access-token');
  if (customerToken) headers['X-Bc-Customer-Access-Token'] = customerToken;

  let upstream;
  try {
    upstream = await fetch(`https://store-${storeHash}-${channelId}.mybigcommerce.com/graphql`, {
      method: 'POST',
      headers,
      body,
    });
  } catch (error) {
    console.error('[graphql proxy] Could not reach BigCommerce:', error?.message);
    return reply(502, 'Could not reach the store.');
  }

  return new Response(await upstream.text(), {
    status: upstream.status,
    headers: {
      'Content-Type': upstream.headers.get('content-type') || 'application/json',
      'Cache-Control': 'no-store',
    },
  });
}
