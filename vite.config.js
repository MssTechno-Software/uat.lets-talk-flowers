import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

// The BigCommerce storefront token is a server-side secret. It is read here from .env.local
// (no VITE_ prefix, so it is never bundled into the browser code) and attached by the dev /
// preview server proxy: the browser calls /api/graphql, the proxy forwards it to BigCommerce.
// In production, the hosting platform needs an equivalent proxy (see README).
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'BIGCOMMERCE_');
  const storeHash = env.BIGCOMMERCE_STORE_HASH;
  const channelId = env.BIGCOMMERCE_CHANNEL_ID || '1';
  const token = env.BIGCOMMERCE_STOREFRONT_TOKEN;

  if (!storeHash || !token) {
    console.warn(
      '\n[bigcommerce] BIGCOMMERCE_STORE_HASH or BIGCOMMERCE_STOREFRONT_TOKEN is missing in .env.local — store data will not load.\n',
    );
  }

  const proxy = {
    '/api/graphql': {
      target: `https://store-${storeHash}-${channelId}.mybigcommerce.com`,
      changeOrigin: true,
      rewrite: () => '/graphql',
      headers: { Authorization: `Bearer ${token}` },
      configure: (p) => {
        // Make it a plain server-to-server request: the storefront token has no allowed CORS
        // origins, so BigCommerce rejects requests that carry a browser Origin (403).
        // Cookies aren't needed either — the cart is tracked by its id.
        const keep = new Set(['host', 'content-type', 'content-length', 'accept', 'authorization', 'x-bc-customer-access-token']);
        p.on('proxyReq', (req) => {
          req.getHeaderNames().forEach((name) => {
            if (!keep.has(name.toLowerCase())) req.removeHeader(name);
          });
          req.setHeader('User-Agent', 'letstalk-flowers-storefront-proxy');
        });
      },
    },
  };

  return {
    plugins: [react()],
    server: { proxy },
    preview: { proxy },
  };
});
