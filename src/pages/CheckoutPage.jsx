import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Loader2, Lock, ShieldCheck } from 'lucide-react';
import * as bc from '../api/bigcommerce.js';
import { PageTitle } from '../components/Common.jsx';
import { Breadcrumbs, EmptyState } from '../components/common/StateFeedback.jsx';
import { BUSINESS_INFO } from '../data/site.js';
import { useStore } from '../store/StoreContext.jsx';
import { formatPrice } from '../utils/format.js';
import '../styles/checkout.css';

// On-site checkout: BigCommerce's own secure checkout, embedded in this page with the official
// BigCommerce Checkout SDK (embedCheckout). Everything a checkout does stays with BigCommerce:
// shipping address + delivery options (its shipping zones, prefilled from the cart's delivery check),
// "billing same as shipping", taxes, promotions, totals, and payment through the store's configured
// gateway (Moneris). Card details are entered in BigCommerce/Moneris fields — never in this site's code.
//
// Requirements on the BigCommerce side (see the checkout notes in README): the storefront channel's
// site must be this site's domain and its checkout URL a subdomain of it (e.g. checkout.<domain>).
// Until then BigCommerce refuses to load inside this page, and the shopper is offered the hosted
// checkout instead (ALLOW_HOSTED_FALLBACK) so checkout never dead-ends.

// Hosted-checkout fallback switch. Set VITE_CHECKOUT_HOSTED_FALLBACK=false (Vercel env var, then
// redeploy) once embedded checkout is verified working; shoppers then never leave this site.
const ALLOW_HOSTED_FALLBACK = import.meta.env.VITE_CHECKOUT_HOSTED_FALLBACK !== 'false';
// BigCommerce sends no error when it refuses to load for an unconfigured site — it just never loads.
const LOAD_TIMEOUT_MS = 20_000;
const CONTAINER_ID = 'ltf-embedded-checkout';

// Brand styles passed into BigCommerce's checkout (fonts load only if the checkout page has them).
const FONT = "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
const OLIVE = '#5a6216';
const CHECKOUT_STYLES = {
  body: { backgroundColor: '#ffffff' },
  text: { color: '#1f2421', fontFamily: FONT },
  secondaryText: { color: '#646865', fontFamily: FONT },
  heading: { color: '#1f2421', fontFamily: FONT, fontWeight: '700' },
  secondaryHeading: { color: '#1f2421', fontFamily: FONT, fontWeight: '600' },
  label: { color: '#3c423e', fontFamily: FONT, error: { color: '#b8324a' } },
  link: { color: OLIVE, hover: { color: '#41420a' } },
  button: {
    backgroundColor: OLIVE,
    borderColor: OLIVE,
    color: '#ffffff',
    fontFamily: FONT,
    fontWeight: '600',
    hover: { backgroundColor: '#484f11', borderColor: '#484f11' },
    focus: { backgroundColor: '#484f11', borderColor: '#484f11' },
    disabled: { backgroundColor: '#a9ad84', borderColor: '#a9ad84' },
  },
  secondaryButton: { color: OLIVE, borderColor: '#dcd8cf', backgroundColor: '#ffffff', fontFamily: FONT },
  input: { borderColor: '#dcd8cf', color: '#1f2421', fontFamily: FONT, focus: { borderColor: OLIVE } },
  select: { borderColor: '#dcd8cf', color: '#1f2421', fontFamily: FONT, focus: { borderColor: OLIVE } },
  step: { icon: { backgroundColor: OLIVE } },
  orderSummary: { backgroundColor: '#faf7f2', borderColor: '#eae4d8' },
  loadingIndicator: { color: OLIVE },
};

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/**
 * After BigCommerce reports the checkout complete, confirm it from BigCommerce's own data before
 * showing a confirmation: the cart must be gone (BigCommerce converts it into the order) and the
 * customer's newest order must have been placed during this checkout.
 */
async function verifyOrder(cartId, startedAt) {
  for (let attempt = 0; attempt < 6; attempt += 1) {
    const [cart, orders] = await Promise.all([
      bc.getCart(cartId).catch(() => undefined),
      bc.getCustomerOrders(3).catch(() => []),
    ]);
    const order = orders.find((o) => Date.parse(o.orderedAt?.utc) >= startedAt - 120_000);
    if (cart === null && order) return order;
    await sleep(2000);
  }
  return null;
}

export default function CheckoutPage() {
  const { cartId, cartSummary, cartLoading, customer, clearCompletedCart } = useStore();
  const navigate = useNavigate();
  // starting | loading | ready | verifying | complete | complete-unverified | unavailable | error
  const [status, setStatus] = useState('starting');
  const [order, setOrder] = useState(null);
  const [redirecting, setRedirecting] = useState(false);
  const embedRef = useRef(null);
  const startedRef = useRef(false);
  const completedRef = useRef(false);
  const startedAtRef = useRef(Date.now());
  const checkoutCartIdRef = useRef(cartId);

  const signedIn = Boolean(customer);
  const waitingForCustomer = !customer && Boolean(bc.getCustomerToken());
  const hasItems = cartSummary.lines.length > 0;

  const handleComplete = useCallback(async () => {
    if (completedRef.current) return; // BigCommerce may report completion more than once
    completedRef.current = true;
    setStatus('verifying');
    const placed = await verifyOrder(checkoutCartIdRef.current, startedAtRef.current);
    if (placed) {
      clearCompletedCart();
      setOrder(placed);
      setStatus('complete');
    } else {
      // BigCommerce's own confirmation stays visible in the checkout below; we just can't confirm it here.
      setStatus('complete-unverified');
    }
  }, [clearCompletedCart]);

  // Embed once per visit (React StrictMode runs effects twice in development).
  useEffect(() => {
    if (startedRef.current || cartLoading || waitingForCustomer || !signedIn || !cartId || !hasItems) return undefined;
    startedRef.current = true;
    checkoutCartIdRef.current = cartId;
    startedAtRef.current = Date.now();
    let cancelled = false;
    let loaded = false;
    const timer = setTimeout(() => {
      if (!loaded && !cancelled) setStatus('unavailable');
    }, LOAD_TIMEOUT_MS);

    (async () => {
      try {
        const [{ embedCheckout }, urls] = await Promise.all([
          import('bigcommerce-embedded-checkout'), // official SDK's embedCheckout (alias in vite.config.js)
          bc.getCheckoutUrls(cartId),
        ]);
        if (cancelled) return;
        setStatus('loading');
        embedRef.current = await embedCheckout({
          containerId: CONTAINER_ID,
          url: urls.embeddedCheckoutUrl,
          styles: CHECKOUT_STYLES,
          onLoad: () => {
            loaded = true;
            if (!cancelled) setStatus((s) => (s === 'loading' ? 'ready' : s));
          },
          onFrameError: () => {
            if (!cancelled && !loaded) setStatus('unavailable');
          },
          // Errors inside the checkout (e.g. a declined card) are shown to the shopper by BigCommerce.
          onError: (event) => console.warn('[checkout]', event?.payload?.type || 'checkout error'),
          onComplete: () => {
            if (!cancelled) handleComplete();
          },
          onSignOut: () => navigate('/account'),
        });
      } catch (e) {
        if (cancelled) return;
        console.warn('[checkout] could not load the embedded checkout:', e?.message);
        setStatus(loaded ? 'ready' : 'unavailable');
      }
    })();

    return () => {
      cancelled = true;
      clearTimeout(timer);
      // Once the order is placed the cart is cleared (which re-runs this effect): keep BigCommerce's
      // confirmation on screen instead of tearing the checkout down.
      if (completedRef.current) return;
      embedRef.current?.detach();
      embedRef.current = null;
      startedRef.current = false;
    };
  }, [cartId, cartLoading, waitingForCustomer, signedIn, hasItems, handleComplete, navigate]);

  // Leaving the page removes the checkout frame.
  useEffect(() => () => embedRef.current?.detach(), []);

  // Fallback when BigCommerce won't load inside this page: its hosted checkout (fresh one-time URL).
  const openHostedCheckout = async () => {
    setRedirecting(true);
    try {
      const urls = await bc.getCheckoutUrls(checkoutCartIdRef.current);
      window.location.assign(urls.redirectedCheckoutUrl);
    } catch {
      setRedirecting(false);
      setStatus('error');
    }
  };

  const isDone = status === 'complete' || status === 'complete-unverified' || status === 'verifying';

  if (cartLoading || waitingForCustomer) {
    return (
      <div className="ltf co-page">
        <div className="co-wrap co-center">
          <Loader2 size={28} className="co-spin is-olive" aria-hidden="true" />
          <p className="co-muted">Preparing your secure checkout…</p>
        </div>
      </div>
    );
  }
  // Checkout starts from the bag, which confirms delivery and handles sign-in first.
  if (!isDone && (!cartId || !hasItems)) {
    return (
      <div className="ltf co-page">
        <div className="co-wrap">
          <EmptyState
            title="Your Shopping Bag Is Empty"
            description="Add some fresh blooms to your bag before checking out."
            actionLabel="Shop Fresh Flowers"
            actionTo="/shop-all"
          />
        </div>
      </div>
    );
  }
  if (!signedIn && !isDone) return <Navigate to="/cart" replace />;

  return (
    <div className="ltf co-page">
      <PageTitle title="Secure Checkout" />
      <div className="co-wrap">
        <Breadcrumbs items={[{ label: 'Shopping Bag', to: '/cart' }, { label: 'Secure Checkout' }]} />

        <div className="co-head">
          <div>
            <h1 className="co-h1">Secure Checkout</h1>
            <p className="co-sub">
              <Lock size={13} aria-hidden="true" /> Encrypted &amp; processed securely by BigCommerce · All prices in CAD ($)
            </p>
          </div>
          <ol className="co-steps" aria-label="Checkout progress">
            <li className="co-step is-done">1. Shopping Bag</li>
            <li className={`co-step${isDone ? ' is-done' : ' is-active'}`}>2. Delivery &amp; Payment</li>
            <li className={`co-step${status === 'complete' || status === 'complete-unverified' ? ' is-active' : ''}`}>
              3. Confirmation
            </li>
          </ol>
        </div>

        {status === 'verifying' && (
          <div className="co-banner" role="status">
            <Loader2 size={18} className="co-spin" aria-hidden="true" />
            <p>Confirming your order with our store…</p>
          </div>
        )}
        {status === 'complete' && order && (
          <div className="co-banner is-success" role="status">
            <CheckCircle2 size={22} aria-hidden="true" />
            <div>
              <p className="co-banner-title">Thank you — your order #{order.entityId} is confirmed.</p>
              <p>
                Status: {order.status?.label || 'Received'}
                {order.totalIncTax && <> · Total {formatPrice(order.totalIncTax.value)} {order.totalIncTax.currencyCode}</>}
                {' · '}A confirmation email is on its way. <Link to="/account">View your orders</Link>
              </p>
            </div>
          </div>
        )}
        {status === 'complete-unverified' && (
          <div className="co-banner" role="status">
            <ShieldCheck size={20} aria-hidden="true" />
            <p>
              Your checkout finished. We&rsquo;re still waiting for the store to confirm the order — please check the
              confirmation below, your email, or <Link to="/account">your orders</Link>. Questions? Call{' '}
              <strong>{BUSINESS_INFO.phone}</strong>.
            </p>
          </div>
        )}

        {(status === 'unavailable' || status === 'error') && (
          <div className="co-fallback" role="alert">
            <ShieldCheck size={22} className="is-olive" aria-hidden="true" />
            <div>
              <h2>Secure checkout couldn&rsquo;t load on this page</h2>
              <p>
                {status === 'error'
                  ? 'We couldn’t reach the store. Please check your connection and try again.'
                  : 'Your bag, delivery address and delivery option are saved.'}{' '}
                {ALLOW_HOSTED_FALLBACK && status === 'unavailable'
                  ? 'You can complete your order on our secure BigCommerce checkout instead.'
                  : ''}{' '}
                Need help? Call <strong>{BUSINESS_INFO.phone}</strong>.
              </p>
              <div className="co-fallback-actions">
                {ALLOW_HOSTED_FALLBACK && status === 'unavailable' ? (
                  <button type="button" className="co-btn" onClick={openHostedCheckout} disabled={redirecting}>
                    {redirecting ? 'Opening secure checkout…' : 'Continue to Secure Checkout'}
                  </button>
                ) : (
                  <button type="button" className="co-btn" onClick={() => window.location.reload()}>
                    Try Again
                  </button>
                )}
                <Link to="/cart" className="co-btn is-secondary">
                  <ArrowLeft size={15} aria-hidden="true" /> Back to Bag
                </Link>
              </div>
              {import.meta.env.DEV && status === 'unavailable' && (
                <p className="dev-note">
                  Dev: BigCommerce did not load inside this page. Known causes: the store&rsquo;s X-Frame-Options
                  security setting (currently &ldquo;Deny&rdquo;) and the channel&rsquo;s site / checkout URL not matching
                  this site&rsquo;s domain. See &ldquo;Checkout — action needed in BigCommerce&rdquo; in README.
                </p>
              )}
            </div>
          </div>
        )}

        <div className={`co-frame-card${status === 'unavailable' || status === 'error' ? ' is-hidden' : ''}`}>
          {(status === 'starting' || status === 'loading') && (
            <div className="co-loading" aria-live="polite">
              <Loader2 size={26} className="co-spin is-olive" aria-hidden="true" />
              <p>Loading secure checkout…</p>
            </div>
          )}
          {/* BigCommerce's checkout iframe is inserted here by the Checkout SDK. */}
          <div id={CONTAINER_ID} className="co-frame" />
        </div>

        {!isDone && status !== 'unavailable' && (
          <div className="co-foot">
            <Link to="/cart" className="co-back">
              <ArrowLeft size={15} aria-hidden="true" /> Back to Shopping Bag
            </Link>
            <p className="co-muted">
              <ShieldCheck size={14} className="is-olive" aria-hidden="true" /> Card details are entered in our payment
              provider&rsquo;s secure fields and never stored on this site.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
