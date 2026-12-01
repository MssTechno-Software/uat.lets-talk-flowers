import { useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, ShieldCheck, ShoppingBag, Trash2 } from 'lucide-react';
import { getCustomer, getCustomerToken } from '../api/bigcommerce.js';
import { PageTitle } from '../components/Common.jsx';
import { SafeImage } from '../components/common/SafeImage.jsx';
import { CartWishlistSkeleton } from '../components/common/SkeletonLoader.jsx';
import { Breadcrumbs, EmptyState } from '../components/common/StateFeedback.jsx';
import { DELIVERY_UNAVAILABLE_MESSAGE, DeliveryCheck } from '../components/shop/DeliveryCheck.jsx';
import { BUSINESS_INFO } from '../data/site.js';
import { useStore } from '../store/StoreContext.jsx';
import { useDeliveryQuote } from '../store/useDeliveryQuote.js';
import { formatPrice } from '../utils/format.js';

// Shopping bag in the original design, backed by the real BigCommerce cart. The delivery address
// and delivery option are confirmed here (BigCommerce decides availability and charges) and carry
// over to BigCommerce's secure hosted checkout, which handles taxes and payment.
export default function CartPage() {
  const { cartSummary, cartLoading, cartBusy, updateQty, removeLine, checkout, customer } = useStore();
  const { lines, subtotal, discount, isTaxIncluded, count } = cartSummary;
  const delivery = useDeliveryQuote();
  const navigate = useNavigate();
  const location = useLocation();

  // Back from the sign-in page (see startCheckout): put the delivery choice back if this cart lost it
  // (signing in can move the bag to the customer's saved cart), then continue to checkout. If anything
  // needs the shopper's attention, stop and leave them on the bag page.
  const resume = location.state?.resumeCheckout ? location.state : null;
  const resumeTried = useRef({ address: false, option: false });
  useEffect(() => {
    if (!resume || !customer || cartLoading || cartBusy) return;
    const { status, options, selected, quoting } = delivery;
    if (status === 'loading' || quoting) return;
    const saved = resume.delivery ?? {};
    const stop = () => navigate(location.pathname, { replace: true, state: null });

    if (status === 'no-address' && saved.address && !resumeTried.current.address) {
      resumeTried.current.address = true;
      delivery.quote(saved.address);
      return;
    }
    const savedOption =
      saved.option &&
      (options.find((o) => o.entityId === saved.option.entityId) ??
        options.find((o) => o.description === saved.option.description && o.type === saved.option.type));
    if (saved.option && selected?.entityId !== savedOption?.entityId) {
      // Re-select the shopper's option; if it's gone or can't be selected, let them choose again.
      if (savedOption && !resumeTried.current.option) {
        resumeTried.current.option = true;
        delivery.selectOption(savedOption.entityId);
      } else {
        stop();
      }
      return;
    }
    stop();
    if (delivery.canCheckout) checkout();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resume, customer, cartLoading, cartBusy, delivery.status, delivery.quoting, delivery.selected?.entityId]);

  if (cartLoading) return <CartWishlistSkeleton />;

  const deliveryCost = {
    'not-needed': 'Not required',
    loading: 'Checking…',
    checking: 'Checking…',
    'no-address': 'Enter your address',
    unavailable: 'Unavailable',
    choose: 'Choose an option',
  }[delivery.status];
  const checkoutBlocked = !delivery.canCheckout;
  // Customers must be signed in to check out (no guest checkout). Signed-out shoppers go to the
  // existing sign-in page and come back here afterwards with their delivery choice.
  const startCheckout = async () => {
    if (!delivery.canCheckout) return;
    // The customer may still be loading on first visit: confirm a saved session before redirecting.
    const signedIn = customer || (getCustomerToken() && (await getCustomer().catch(() => null)));
    if (signedIn) {
      checkout();
      return;
    }
    const { address, selected } = delivery;
    navigate('/account', {
      state: {
        returnTo: '/cart',
        delivery: {
          address,
          option: selected && { entityId: selected.entityId, description: selected.description, type: selected.type },
        },
      },
    });
  };

  return (
    <div className="ltf cart-page">
      <div className="cart-wrap">
        <PageTitle title="Shopping Bag" />
        <Breadcrumbs items={[{ label: 'Shopping Bag & Checkout' }]} />

        {lines.length === 0 ? (
          <EmptyState
            title="Your Shopping Bag Is Empty"
            description="Fill it with fresh, hand-tied blooms from our Danforth Ave studio."
            actionLabel="Shop Fresh Flowers"
            actionTo="/shop-all"
          />
        ) : (
          <>
            <div className="cart-steps-bar">
              <div>
                <h1 className="cart-h1">Your Floral Shopping Bag</h1>
                <p className="cart-sub">Handcrafted fresh at 803 Danforth Ave, Toronto · All prices in CAD ($)</p>
              </div>
              <div className="cart-steps">
                <span className="cart-step is-active">1. Shopping Bag ({count})</span>
                <span className="cart-step-arrow" aria-hidden="true">
                  →
                </span>
                <span className="cart-step">2. Delivery &amp; Secure Payment</span>
              </div>
            </div>

            <div className={`cart-layout${cartBusy ? ' is-busy' : ''}`}>
              <div className="cart-lines">
                {lines.map((line) => (
                  <div key={line.lineId} className="cart-line animate-fade-up">
                    <Link to={`/product/${line.slug}`} className="cart-thumb">
                      <SafeImage src={line.image} alt={line.name} loading="eager" wrapperClassName="cart-thumb-img" />
                    </Link>
                    <div className="cart-line-body">
                      <div className="cart-line-top">
                        <div>
                          <Link to={`/product/${line.slug}`} className="cart-line-name">
                            {line.name}
                          </Link>
                          <p className="cart-line-each">{formatPrice(line.price)} each</p>
                        </div>
                        <p className="cart-line-total tabular-price">{formatPrice(line.total)}</p>
                      </div>
                      {line.options.length > 0 && (
                        <div className="cart-line-opts">
                          {line.options.map((o) => (
                            <p key={o.name}>
                              {o.name}: <span>{o.value}</span>
                            </p>
                          ))}
                        </div>
                      )}
                      <div className="cart-line-actions">
                        <div className="cart-qty">
                          <button
                            type="button"
                            disabled={cartBusy || line.qty <= 1}
                            onClick={() => updateQty(line, line.qty - 1)}
                            aria-label={`Decrease quantity of ${line.name}`}
                          >
                            −
                          </button>
                          <span className="tabular-price">{line.qty}</span>
                          <button
                            type="button"
                            disabled={cartBusy}
                            onClick={() => updateQty(line, line.qty + 1)}
                            aria-label={`Increase quantity of ${line.name}`}
                          >
                            +
                          </button>
                        </div>
                        <button type="button" disabled={cartBusy} onClick={() => removeLine(line)} className="cart-remove">
                          <Trash2 size={14} />
                          <span>Remove</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}

                <DeliveryCheck delivery={delivery} />

                <div className="cart-continue-row">
                  <Link to="/shop-all" className="cart-continue">
                    <ArrowLeft size={16} />
                    <span>Continue Shopping</span>
                  </Link>
                </div>
              </div>

              <aside className="cart-summary">
                <h2 className="cart-summary-h2">
                  <ShoppingBag size={20} className="is-olive" />
                  <span>Order Summary</span>
                </h2>
                <dl className="cart-summary-dl">
                  {discount > 0 && (
                    <div>
                      <dt>Discounts</dt>
                      <dd>−{formatPrice(discount)}</dd>
                    </div>
                  )}
                  <div>
                    <dt>Subtotal</dt>
                    <dd className="tabular-price">{formatPrice(subtotal)}</dd>
                  </div>
                  <div>
                    <dt>Delivery</dt>
                    {delivery.status === 'ready' ? (
                      <dd className="tabular-price">
                        {delivery.selected.cost.value === 0 ? 'Free' : formatPrice(delivery.selected.cost.value)}
                      </dd>
                    ) : (
                      <dd className="is-muted">{deliveryCost}</dd>
                    )}
                  </div>
                  <div>
                    <dt>Taxes</dt>
                    <dd className="is-muted">{isTaxIncluded ? 'Included' : 'Calculated at checkout'}</dd>
                  </div>
                </dl>
                <div className="cart-summary-total">
                  <span>Subtotal (CAD)</span>
                  <span className="cart-summary-amount tabular-price">{formatPrice(subtotal)}</span>
                </div>
                <button
                  type="button"
                  onClick={startCheckout}
                  disabled={cartBusy || checkoutBlocked}
                  className={`cart-checkout${checkoutBlocked && !cartBusy ? ' is-blocked' : ''}`}
                >
                  {cartBusy ? 'Please wait…' : 'Proceed to Secure Checkout'}
                </button>
                {checkoutBlocked && !cartBusy && (
                  <p className={`dlv-gate-msg${delivery.status === 'unavailable' ? ' is-error' : ''}`} role="status">
                    {delivery.status === 'unavailable'
                      ? DELIVERY_UNAVAILABLE_MESSAGE
                      : delivery.status === 'loading' || delivery.status === 'checking'
                        ? 'Checking delivery for your address…'
                        : 'Confirm your delivery address and choose a delivery option to continue.'}
                  </p>
                )}
                <div className="cart-trust">
                  <ShieldCheck size={16} className="is-olive cart-trust-icon" />
                  <p>
                    Your delivery address and delivery option carry over to our secure BigCommerce checkout, where
                    payment is completed. Need rush same-day assistance? Call <strong>{BUSINESS_INFO.phone}</strong>.
                  </p>
                </div>
              </aside>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
