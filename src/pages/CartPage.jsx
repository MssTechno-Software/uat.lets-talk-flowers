import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  MapPin,
  MessageSquareHeart,
  ShieldCheck,
  ShoppingBag,
  Trash2,
  Truck,
  User,
} from 'lucide-react';
import { formatCad } from '../data/catalog';
import { BUSINESS_INFO } from '../data/siteConfig';
import { useStore } from '../context/StoreContext';
import { formatCanadianPostalInput, validateCanadianPostalCode } from '../utils/validators';
import { SeoHead } from '../components/common/SeoHead';
import { Breadcrumbs, EmptyState } from '../components/common/StateFeedback';
import { CartWishlistSkeleton } from '../components/common/SkeletonLoader';
import { SafeImage } from '../components/common/SafeImage';
import { AddressAutocompleteInput } from '../components/forms/AddressAutocompleteInput';

const DELIVERY_SLOTS = [
  { id: 'morning', label: 'Morning (9:00 AM – 1:00 PM)' },
  { id: 'afternoon', label: 'Afternoon (1:00 PM – 5:00 PM)' },
  { id: 'evening', label: 'Evening (5:00 PM – 8:00 PM)' },
];

export function CartPage() {
  const {
    cart,
    cartSubtotal,
    deliveryLocation,
    setDeliveryLocation,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    pushToast,
  } = useStore();

  const [hydrating, setHydrating] = useState(true);
  const [step, setStep] = useState('bag'); // 'bag' | 'delivery' | 'confirmed'
  const [orderSummary, setOrderSummary] = useState(null);
  const [formError, setFormError] = useState('');
  const [postalTouched, setPostalTouched] = useState(false);

  const [checkoutForm, setCheckoutForm] = useState({
    deliveryMode: 'delivery', // 'delivery' | 'pickup'
    recipientName: '',
    recipientPhone: '',
    streetAddress: '',
    unitApt: '',
    city: deliveryLocation.city.split(' ')[0] || 'Toronto',
    province: 'ON',
    postalCode: deliveryLocation.postalCode || 'M4J 1L2',
    deliveryDate: new Date(Date.now() + 86400000).toISOString().split('T')[0],
    deliverySlot: 'afternoon',
    deliveryInstructions: '',
    cardMessage: '',
    senderName: '',
    senderEmail: '',
    senderPhone: '',
  });

  useEffect(() => {
    const id = window.setTimeout(() => setHydrating(false), 180);
    return () => window.clearTimeout(id);
  }, []);

  const postalCheck = validateCanadianPostalCode(checkoutForm.postalCode);

  if (hydrating) return <CartWishlistSkeleton />;

  const hasPhysicalFlowers = cart.some((item) => !item.isGiftCard);
  const activeDeliveryFee =
    checkoutForm.deliveryMode === 'pickup' || !hasPhysicalFlowers || cart.length === 0
      ? 0
      : postalCheck.isValid
      ? postalCheck.deliveryFee
      : deliveryLocation.deliveryFee;
  const estimatedTax = (cartSubtotal + activeDeliveryFee) * BUSINESS_INFO.taxRateOntario;
  const grandTotal = cartSubtotal + activeDeliveryFee + estimatedTax;

  const handleSelectAutocompleteAddress = (selected) => {
    setCheckoutForm((prev) => ({
      ...prev,
      streetAddress: selected.streetLine,
      city: selected.city,
      province: selected.province,
      postalCode: formatCanadianPostalInput(selected.postalCode),
    }));
    setPostalTouched(true);
    setDeliveryLocation({
      city: selected.city,
      province: selected.province,
      postalCode: selected.postalCode,
      deliveryFee: selected.deliveryFee,
      zoneLabel: 'Same-Day Toronto & GTA Delivery',
    });
    setFormError('');
  };

  const handlePostalChange = (e) => {
    const formatted = formatCanadianPostalInput(e.target.value);
    setCheckoutForm((prev) => ({ ...prev, postalCode: formatted }));
    setPostalTouched(true);
    const check = validateCanadianPostalCode(formatted);
    if (check.isValid) {
      setCheckoutForm((prev) => ({
        ...prev,
        postalCode: check.formatted,
        province: check.province,
      }));
      setDeliveryLocation({
        city: prevCity(checkoutForm.city),
        province: check.province,
        postalCode: check.formatted,
        deliveryFee: check.deliveryFee,
        zoneLabel: check.zoneLabel,
      });
    }
  };

  function prevCity(c) {
    return c && c.trim() ? c.trim() : 'Toronto';
  }

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    setPostalTouched(true);

    if (checkoutForm.deliveryMode === 'delivery' && hasPhysicalFlowers) {
      if (!checkoutForm.recipientName.trim()) {
        setFormError('Please enter the recipient’s full name.');
        return;
      }
      if (!checkoutForm.streetAddress.trim()) {
        setFormError('Please enter or select a Canadian street address.');
        return;
      }
      if (!checkoutForm.city.trim()) {
        setFormError('Please enter the delivery city.');
        return;
      }
      if (!postalCheck.isValid) {
        setFormError(postalCheck.error);
        return;
      }
    }

    if (
      !checkoutForm.senderName.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(checkoutForm.senderEmail.trim())
    ) {
      setFormError('Please enter your name and a valid email address for your order confirmation.');
      return;
    }

    setFormError('');
    const ref = `LTF-${Date.now().toString().slice(-6)}`;
    setOrderSummary({
      ref,
      items: [...cart],
      subtotal: cartSubtotal,
      deliveryFee: activeDeliveryFee,
      tax: estimatedTax,
      total: grandTotal,
      details: { ...checkoutForm, postalCode: postalCheck.formatted || checkoutForm.postalCode },
    });
    clearCart();
    setStep('confirmed');
    pushToast(`Order ${ref} confirmed! Thank you for choosing Let's Talk Flowers.`);
  };

  return (
    <div className="bg-[#FAF7F2] min-h-[70vh]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 py-8 sm:py-11">
        <SeoHead
          title="Shopping Bag & Delivery Checkout"
          description="Review your fresh Toronto bouquets and enter your GTA delivery address."
        />
        <Breadcrumbs items={[{ label: 'Shopping Bag & Checkout' }]} />

        {/* Step Bar */}
        {cart.length > 0 && step !== 'confirmed' && (
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-5 border-b border-[#EAE4D8]">
            <div>
              <h1 className="font-heading text-2xl sm:text-4xl font-bold text-[#1F2421]">
                {step === 'bag' ? 'Your Floral Shopping Bag' : 'Delivery Address & Checkout'}
              </h1>
              <p className="mt-1 text-xs sm:text-sm text-[#646865]">
                Handcrafted fresh at 803 Danforth Ave, Toronto · All prices in CAD ($)
              </p>
            </div>

            <div className="flex items-center gap-2 text-xs font-bold">
              <button
                type="button"
                onClick={() => setStep('bag')}
                className={`px-4 py-2 rounded-full transition-colors cursor-pointer ${
                  step === 'bag'
                    ? 'bg-[#5A6216] text-white shadow-xs'
                    : 'bg-[#F3F4EC] text-[#5A6216]'
                }`}
              >
                1. Shopping Bag ({cart.length})
              </button>
              <span className="text-[#C8C2B4]" aria-hidden="true">
                →
              </span>
              <button
                type="button"
                onClick={() => setStep('delivery')}
                className={`px-4 py-2 rounded-full transition-colors cursor-pointer ${
                  step === 'delivery'
                    ? 'bg-[#5A6216] text-white shadow-xs'
                    : 'bg-white border border-[#EAE4D8] text-[#646865] hover:text-[#5A6216]'
                }`}
              >
                2. Delivery &amp; Postal Code
              </button>
            </div>
          </div>
        )}

        {/* CONFIRMED ORDER RECEIPT */}
        {step === 'confirmed' && orderSummary ? (
          <div className="bg-white border border-[#EAE4D8] rounded-3xl p-7 sm:p-11 max-w-3xl mx-auto shadow-[0_14px_40px_rgba(90,98,22,0.08)] space-y-6 animate-fade-up">
            <div className="text-center space-y-2 pb-6 border-b border-[#F4F0E8]">
              <div className="w-14 h-14 rounded-full bg-[#F3F4EC] text-[#5A6216] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" strokeWidth={1.8} />
              </div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#5A6216] tabular-price">
                {orderSummary.ref}
              </p>
              <h2 className="font-script text-4xl sm:text-5xl text-[#484F11]">
                Thank You for Your Order!
              </h2>
              <p className="text-sm text-[#646865] max-w-xl mx-auto leading-relaxed">
                Your floral order summary has been prepared under reference{' '}
                <strong className="text-[#1F2421]">{orderSummary.ref}</strong>. Our Danforth Ave
                studio will confirm your delivery window shortly.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-sm">
              <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#EAE4D8] space-y-1.5">
                <p className="text-xs font-bold uppercase tracking-wider text-[#5A6216]">
                  {orderSummary.details.deliveryMode === 'pickup'
                    ? 'Studio Pickup'
                    : 'Verified Delivery Address'}
                </p>
                {orderSummary.details.deliveryMode === 'pickup' ? (
                  <p className="text-[#1F2421] font-semibold">{BUSINESS_INFO.address}</p>
                ) : (
                  <>
                    <p className="font-bold text-[#1F2421]">{orderSummary.details.recipientName}</p>
                    <p className="text-[#525654]">
                      {orderSummary.details.unitApt ? `${orderSummary.details.unitApt} – ` : ''}
                      {orderSummary.details.streetAddress}
                    </p>
                    <p className="text-[#525654] font-medium">
                      {orderSummary.details.city}, {orderSummary.details.province}{' '}
                      {orderSummary.details.postalCode}, Canada
                    </p>
                  </>
                )}
                <p className="text-xs text-[#646865] pt-1">
                  {orderSummary.details.deliveryDate} ·{' '}
                  {DELIVERY_SLOTS.find((s) => s.id === orderSummary.details.deliverySlot)?.label}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#EAE4D8] space-y-1.5">
                <p className="text-xs font-bold uppercase tracking-wider text-[#5A6216]">
                  Order Total (CAD)
                </p>
                <div className="flex justify-between text-[#525654]">
                  <span>Subtotal</span>
                  <span className="tabular-price">{formatCad(orderSummary.subtotal)}</span>
                </div>
                <div className="flex justify-between text-[#525654]">
                  <span>Delivery</span>
                  <span className="tabular-price">{formatCad(orderSummary.deliveryFee)}</span>
                </div>
                <div className="flex justify-between text-[#525654]">
                  <span>Ontario HST (13%)</span>
                  <span className="tabular-price">{formatCad(orderSummary.tax)}</span>
                </div>
                <div className="flex justify-between font-bold text-[#1F2421] pt-1.5 border-t border-[#EAE4D8]">
                  <span>Total</span>
                  <span className="text-[#5A6216] tabular-price">
                    {formatCad(orderSummary.total)}
                  </span>
                </div>
              </div>
            </div>

            <div className="text-center pt-2">
              <Link
                to="/flowers"
                className="inline-flex items-center gap-2 px-7 py-3 bg-[#5A6216] hover:bg-[#484F11] text-white text-sm font-semibold rounded-full transition-colors"
              >
                <span>Continue Shopping</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        ) : cart.length === 0 ? (
          <EmptyState
            title="Your Floral Bag Is Empty"
            description="Explore our Christmas Holidays arrangements and Our Summer Collection bouquets crafted fresh in Toronto."
            actionLabel="Shop Fresh Flowers"
            actionTo="/flowers"
          />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* LEFT MAIN COLUMN */}
            <div className="lg:col-span-8 space-y-5">
              {step === 'bag' ? (
                <>
                  {cart.map((item) => (
                    <div
                      key={item.cartItemId}
                      className="bg-white border border-[#EAE4D8] rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row gap-4 shadow-[0_6px_18px_rgba(90,98,22,0.04)]"
                    >
                      <Link
                        to={item.isGiftCard ? '/gift-cards' : `/product/${item.slug}`}
                        className="w-full sm:w-32 shrink-0 rounded-xl overflow-hidden bg-[#FAF7F2]"
                      >
                        <SafeImage
                          src={item.image}
                          alt={item.name}
                          wrapperClassName="aspect-square w-full"
                        />
                      </Link>

                      <div className="flex-1 min-w-0 space-y-1.5">
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <Link
                              to={item.isGiftCard ? '/gift-cards' : `/product/${item.slug}`}
                              className="font-heading text-lg font-bold text-[#1F2421] hover:text-[#5A6216] transition-colors"
                            >
                              {item.name}
                            </Link>
                            <p className="text-xs text-[#7C807B]">SKU: {item.sku}</p>
                          </div>
                          <p className="text-base font-bold text-[#5A6216] tabular-price shrink-0">
                            {formatCad(item.unitPrice * item.quantity)}
                          </p>
                        </div>

                        <div className="text-xs text-[#646865] space-y-0.5 pt-1">
                          {item.sizeLabel && (
                            <p>
                              Size: <span className="font-semibold text-[#1F2421]">{item.sizeLabel}</span>
                            </p>
                          )}
                          {item.colour && (
                            <p>
                              Palette: <span className="font-semibold text-[#1F2421]">{item.colour}</span>
                            </p>
                          )}
                          {item.deliveryDate && (
                            <p>
                              Date: <span className="font-semibold text-[#1F2421]">{item.deliveryDate}</span>
                            </p>
                          )}
                          {item.cardMessage && (
                            <p className="italic text-[#5A6216]">
                              Card Note: &ldquo;{item.cardMessage}&rdquo;
                            </p>
                          )}
                        </div>

                        <div className="pt-3 flex items-center justify-between gap-4">
                          <div className="inline-flex items-center border border-[#DCD8CF] rounded-full h-9 bg-[#FAF7F2]">
                            <button
                              type="button"
                              onClick={() => updateCartQuantity(item.cartItemId, item.quantity - 1)}
                              aria-label="Decrease quantity"
                              className="px-3.5 text-sm font-bold cursor-pointer hover:text-[#5A6216]"
                            >
                              −
                            </button>
                            <span className="px-2 text-xs font-bold tabular-price">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateCartQuantity(item.cartItemId, item.quantity + 1)}
                              aria-label="Increase quantity"
                              className="px-3.5 text-sm font-bold cursor-pointer hover:text-[#5A6216]"
                            >
                              +
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() => removeFromCart(item.cartItemId)}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#7C807B] hover:text-[#D62839] transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Remove</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <Link
                      to="/flowers"
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-[#5A6216] hover:underline"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      <span>Continue Shopping</span>
                    </Link>

                    <button
                      type="button"
                      onClick={() => setStep('delivery')}
                      className="inline-flex items-center gap-2 px-7 py-3 bg-[#5A6216] hover:bg-[#484F11] text-white text-sm font-semibold rounded-full transition-colors cursor-pointer shadow-[0_6px_18px_rgba(90,98,22,0.22)]"
                    >
                      <span>Continue to Delivery Address</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </>
              ) : (
                /* STEP 2: DELIVERY ADDRESS AUTOCOMPLETE + STRICT CANADIAN POSTAL CODE VALIDATION */
                <form id="floral-checkout-form" onSubmit={handlePlaceOrder} className="space-y-6">
                  {/* Delivery or Pickup Toggle */}
                  <div className="bg-white border border-[#EAE4D8] rounded-2xl p-5 sm:p-6 space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <h2 className="font-heading text-lg font-bold text-[#1F2421] flex items-center gap-2">
                        <Truck className="w-5 h-5 text-[#5A6216]" />
                        <span>Delivery or Studio Pickup</span>
                      </h2>
                      <button
                        type="button"
                        onClick={() => setStep('bag')}
                        className="text-xs font-bold text-[#5A6216] hover:underline cursor-pointer"
                      >
                        ← Edit Bag
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() =>
                          setCheckoutForm((p) => ({ ...p, deliveryMode: 'delivery' }))
                        }
                        className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                          checkoutForm.deliveryMode === 'delivery'
                            ? 'border-[#5A6216] bg-[#FAF7F2] ring-1 ring-[#5A6216]/30'
                            : 'border-[#EAE4D8] bg-white hover:border-[#5A6216]/50'
                        }`}
                      >
                        <p className="text-sm font-bold text-[#1F2421]">
                          Hand-Delivery (Toronto &amp; GTA)
                        </p>
                        <p className="text-xs text-[#646865] mt-0.5">
                          Fresh courier delivery to home, office, or event venue
                        </p>
                      </button>

                      <button
                        type="button"
                        onClick={() => setCheckoutForm((p) => ({ ...p, deliveryMode: 'pickup' }))}
                        className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                          checkoutForm.deliveryMode === 'pickup'
                            ? 'border-[#5A6216] bg-[#FAF7F2] ring-1 ring-[#5A6216]/30'
                            : 'border-[#EAE4D8] bg-white hover:border-[#5A6216]/50'
                        }`}
                      >
                        <p className="text-sm font-bold text-[#1F2421]">
                          Free Studio Pickup (Danforth Ave)
                        </p>
                        <p className="text-xs text-[#646865] mt-0.5">
                          803 Danforth Ave, Toronto, ON M4J 1L2 · $0.00
                        </p>
                      </button>
                    </div>
                  </div>

                  {/* Recipient & Canadian Address Autocomplete + Strict Postal Code */}
                  {checkoutForm.deliveryMode === 'delivery' && (
                    <div className="bg-white border border-[#EAE4D8] rounded-2xl p-5 sm:p-6 space-y-4">
                      <h2 className="font-heading text-lg font-bold text-[#1F2421] flex items-center gap-2">
                        <MapPin className="w-5 h-5 text-[#5A6216]" />
                        <span>Recipient &amp; Delivery Address</span>
                      </h2>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold text-[#1F2421] mb-1.5">
                            Recipient Full Name <span className="text-[#D62839]">*</span>
                          </label>
                          <input
                            type="text"
                            value={checkoutForm.recipientName}
                            onChange={(e) =>
                              setCheckoutForm((p) => ({ ...p, recipientName: e.target.value }))
                            }
                            placeholder="e.g. Sarah Mitchell"
                            className="w-full h-11 px-3.5 rounded-xl border border-[#DCD8CF] focus:border-[#5A6216] text-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-[#1F2421] mb-1.5">
                            Recipient Phone Number
                          </label>
                          <input
                            type="tel"
                            value={checkoutForm.recipientPhone}
                            onChange={(e) =>
                              setCheckoutForm((p) => ({ ...p, recipientPhone: e.target.value }))
                            }
                            placeholder="+1 (416) 555-0192"
                            className="w-full h-11 px-3.5 rounded-xl border border-[#DCD8CF] focus:border-[#5A6216] text-sm"
                          />
                        </div>
                      </div>

                      <AddressAutocompleteInput
                        label="Street Address (Start typing e.g. 1, 1-, 803 Danforth, Yonge...)"
                        required
                        value={checkoutForm.streetAddress}
                        onChange={(val) =>
                          setCheckoutForm((p) => ({ ...p, streetAddress: val }))
                        }
                        onSelectAddress={handleSelectAutocompleteAddress}
                      />

                      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3.5">
                        <div>
                          <label className="block text-xs font-bold text-[#1F2421] mb-1.5">
                            Apt / Unit / Buzzer
                          </label>
                          <input
                            type="text"
                            value={checkoutForm.unitApt}
                            onChange={(e) =>
                              setCheckoutForm((p) => ({ ...p, unitApt: e.target.value }))
                            }
                            placeholder="Unit 402"
                            className="w-full h-11 px-3.5 rounded-xl border border-[#DCD8CF] focus:border-[#5A6216] text-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-[#1F2421] mb-1.5">
                            City <span className="text-[#D62839]">*</span>
                          </label>
                          <input
                            type="text"
                            value={checkoutForm.city}
                            onChange={(e) =>
                              setCheckoutForm((p) => ({ ...p, city: e.target.value }))
                            }
                            className="w-full h-11 px-3.5 rounded-xl border border-[#DCD8CF] focus:border-[#5A6216] text-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-[#1F2421] mb-1.5">
                            Province
                          </label>
                          <input
                            type="text"
                            value={checkoutForm.province}
                            onChange={(e) =>
                              setCheckoutForm((p) => ({ ...p, province: e.target.value.toUpperCase().slice(0, 2) }))
                            }
                            className="w-full h-11 px-3.5 rounded-xl border border-[#DCD8CF] focus:border-[#5A6216] text-sm bg-[#FAF7F2] uppercase font-semibold"
                          />
                        </div>

                        {/* STRICT CANADIAN POSTAL CODE INPUT WITH LIVE VALIDATION */}
                        <div>
                          <label className="block text-xs font-bold text-[#1F2421] mb-1.5">
                            Postal Code <span className="text-[#D62839]">*</span>
                          </label>
                          <div className="relative">
                            <input
                              type="text"
                              maxLength={7}
                              value={checkoutForm.postalCode}
                              onChange={handlePostalChange}
                              onBlur={() => setPostalTouched(true)}
                              placeholder="M4J 1L2"
                              aria-invalid={postalTouched && !postalCheck.isValid}
                              className={`w-full h-11 pl-3.5 pr-9 rounded-xl border text-sm font-bold uppercase tracking-wider transition-colors ${
                                postalTouched && !postalCheck.isValid
                                  ? 'border-[#D62839] bg-[#FFF5F6] text-[#B01829]'
                                  : postalCheck.isValid
                                  ? 'border-[#1F8A5B] bg-[#F3FBF7] text-[#145C3C]'
                                  : 'border-[#DCD8CF] focus:border-[#5A6216]'
                              }`}
                            />
                            {postalCheck.isValid ? (
                              <CheckCircle2 className="w-4 h-4 text-[#1F8A5B] absolute right-3 top-1/2 -translate-y-1/2" />
                            ) : postalTouched ? (
                              <AlertCircle className="w-4 h-4 text-[#D62839] absolute right-3 top-1/2 -translate-y-1/2" />
                            ) : null}
                          </div>
                        </div>
                      </div>

                      {/* Live Postal Code Feedback Banner */}
                      {postalTouched && !postalCheck.isValid && (
                        <div className="flex items-start gap-2 px-3.5 py-2.5 rounded-xl bg-[#FFF2F4] border border-[#F9C6D0] text-xs font-semibold text-[#C81E35]">
                          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                          <span>{postalCheck.error}</span>
                        </div>
                      )}
                      {postalCheck.isValid && (
                        <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#F2FBF6] border border-[#CBEBD9] text-xs font-semibold text-[#176E48]">
                          <CheckCircle2 className="w-4 h-4 shrink-0" />
                          <span>
                            Valid Canadian Postal Code ({postalCheck.formatted}) — {postalCheck.zoneLabel}
                          </span>
                        </div>
                      )}

                      <div>
                        <label className="block text-xs font-bold text-[#1F2421] mb-1.5">
                          Delivery Instructions (Concierge, Buzz Code, Porch Drop-Off)
                        </label>
                        <input
                          type="text"
                          value={checkoutForm.deliveryInstructions}
                          onChange={(e) =>
                            setCheckoutForm((p) => ({
                              ...p,
                              deliveryInstructions: e.target.value,
                            }))
                          }
                          placeholder="e.g. Leave with lobby concierge if recipient is unavailable"
                          className="w-full h-11 px-3.5 rounded-xl border border-[#DCD8CF] focus:border-[#5A6216] text-sm"
                        />
                      </div>
                    </div>
                  )}

                  {/* Date, Time Window & Card Message */}
                  <div className="bg-white border border-[#EAE4D8] rounded-2xl p-5 sm:p-6 space-y-4">
                    <h2 className="font-heading text-lg font-bold text-[#1F2421] flex items-center gap-2">
                      <Calendar className="w-5 h-5 text-[#5A6216]" />
                      <span>Delivery Date, Time Window &amp; Card Note</span>
                    </h2>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-[#1F2421] mb-1.5">
                          Preferred Date <span className="text-[#D62839]">*</span>
                        </label>
                        <input
                          type="date"
                          value={checkoutForm.deliveryDate}
                          min={new Date().toISOString().split('T')[0]}
                          onChange={(e) =>
                            setCheckoutForm((p) => ({ ...p, deliveryDate: e.target.value }))
                          }
                          className="w-full h-11 px-3.5 rounded-xl border border-[#DCD8CF] focus:border-[#5A6216] text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-[#1F2421] mb-1.5 flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 text-[#5A6216]" />
                          <span>Delivery Time Window</span>
                        </label>
                        <select
                          value={checkoutForm.deliverySlot}
                          onChange={(e) =>
                            setCheckoutForm((p) => ({ ...p, deliverySlot: e.target.value }))
                          }
                          className="w-full h-11 px-3.5 rounded-xl border border-[#DCD8CF] focus:border-[#5A6216] bg-white text-sm"
                        >
                          {DELIVERY_SLOTS.map((slot) => (
                            <option key={slot.id} value={slot.id}>
                              {slot.label}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#1F2421] mb-1.5 flex items-center gap-1.5">
                        <MessageSquareHeart className="w-3.5 h-3.5 text-[#5A6216]" />
                        <span>Complimentary Floral Card Message</span>
                      </label>
                      <textarea
                        rows={3}
                        value={checkoutForm.cardMessage}
                        onChange={(e) =>
                          setCheckoutForm((p) => ({ ...p, cardMessage: e.target.value }))
                        }
                        placeholder="Write your heartfelt note to be handwritten on our studio card..."
                        className="w-full p-3.5 rounded-xl border border-[#DCD8CF] focus:border-[#5A6216] text-sm"
                      />
                    </div>
                  </div>

                  {/* Sender Contact Details */}
                  <div className="bg-white border border-[#EAE4D8] rounded-2xl p-5 sm:p-6 space-y-4">
                    <h2 className="font-heading text-lg font-bold text-[#1F2421] flex items-center gap-2">
                      <User className="w-5 h-5 text-[#5A6216]" />
                      <span>Your Contact Details (Sender)</span>
                    </h2>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-[#1F2421] mb-1.5">
                          Your Full Name <span className="text-[#D62839]">*</span>
                        </label>
                        <input
                          type="text"
                          value={checkoutForm.senderName}
                          onChange={(e) =>
                            setCheckoutForm((p) => ({ ...p, senderName: e.target.value }))
                          }
                          className="w-full h-11 px-3.5 rounded-xl border border-[#DCD8CF] focus:border-[#5A6216] text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-[#1F2421] mb-1.5">
                          Email Address <span className="text-[#D62839]">*</span>
                        </label>
                        <input
                          type="email"
                          value={checkoutForm.senderEmail}
                          onChange={(e) =>
                            setCheckoutForm((p) => ({ ...p, senderEmail: e.target.value }))
                          }
                          className="w-full h-11 px-3.5 rounded-xl border border-[#DCD8CF] focus:border-[#5A6216] text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-[#1F2421] mb-1.5">
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          value={checkoutForm.senderPhone}
                          onChange={(e) =>
                            setCheckoutForm((p) => ({ ...p, senderPhone: e.target.value }))
                          }
                          placeholder="+1 (416) 555-0100"
                          className="w-full h-11 px-3.5 rounded-xl border border-[#DCD8CF] focus:border-[#5A6216] text-sm"
                        />
                      </div>
                    </div>

                    {formError && (
                      <p className="text-xs font-bold text-[#C81E35] bg-[#FFF2F4] border border-[#F9C6D0] px-3.5 py-2.5 rounded-xl">
                        {formError}
                      </p>
                    )}
                  </div>
                </form>
              )}
            </div>

            {/* RIGHT ORDER SUMMARY SIDEBAR */}
            <aside className="lg:col-span-4 bg-white border border-[#EAE4D8] rounded-3xl p-6 space-y-5 lg:sticky lg:top-32 shadow-[0_10px_28px_rgba(90,98,22,0.06)]">
              <h2 className="font-heading text-xl font-bold text-[#1F2421] flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-[#5A6216]" />
                <span>Order Summary</span>
              </h2>

              <dl className="space-y-3 text-sm border-b border-[#F4F0E8] pb-4">
                <div className="flex justify-between">
                  <dt className="text-[#646865]">Subtotal</dt>
                  <dd className="font-bold text-[#1F2421] tabular-price">
                    {formatCad(cartSubtotal)}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[#646865]">
                    {checkoutForm.deliveryMode === 'pickup'
                      ? 'Danforth Studio Pickup'
                      : `Delivery (${postalCheck.isValid ? postalCheck.formatted : checkoutForm.postalCode || 'GTA'})`}
                  </dt>
                  <dd className="font-bold text-[#1F2421] tabular-price">
                    {activeDeliveryFee === 0 ? 'Free' : formatCad(activeDeliveryFee)}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[#646865]">Ontario HST (13%)</dt>
                  <dd className="font-bold text-[#1F2421] tabular-price">
                    {formatCad(estimatedTax)}
                  </dd>
                </div>
              </dl>

              <div className="flex justify-between items-baseline">
                <span className="text-sm font-bold text-[#1F2421]">Total (CAD)</span>
                <span className="font-heading text-2xl font-bold text-[#5A6216] tabular-price">
                  {formatCad(grandTotal)}
                </span>
              </div>

              {step === 'bag' ? (
                <button
                  type="button"
                  onClick={() => setStep('delivery')}
                  className="w-full h-12 bg-[#5A6216] hover:bg-[#484F11] text-white text-sm font-semibold rounded-full transition-colors cursor-pointer shadow-[0_6px_18px_rgba(90,98,22,0.22)]"
                >
                  Proceed to Delivery Address
                </button>
              ) : (
                <button
                  type="submit"
                  form="floral-checkout-form"
                  className="w-full h-12 bg-[#5A6216] hover:bg-[#484F11] text-white text-sm font-semibold rounded-full transition-colors cursor-pointer shadow-[0_6px_18px_rgba(90,98,22,0.22)]"
                >
                  Confirm Order Summary
                </button>
              )}

              <div className="p-3.5 rounded-2xl bg-[#FAF7F2] border border-[#EAE4D8] flex items-start gap-2.5 text-xs text-[#525654]">
                <ShieldCheck className="w-4 h-4 text-[#5A6216] shrink-0 mt-0.5" />
                <p className="leading-relaxed">
                  Handcrafted fresh in Toronto · Need rush same-day assistance? Call{' '}
                  <strong>{BUSINESS_INFO.phone}</strong>.
                </p>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
