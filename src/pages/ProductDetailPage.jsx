import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  Calendar,
  ChevronDown,
  Flower2,
  Heart,
  Plus,
  Share2,
  ShieldCheck,
  ShoppingBag,
  Truck,
  ZoomIn,
} from 'lucide-react';
import { PRODUCTS, formatCad, getProductAngleViews } from '../data/catalog';
import { MEDIA } from '../data/media';
import { BUSINESS_INFO } from '../data/siteConfig';
import { useStore } from '../context/StoreContext';
import { fetchProductBySlug } from '../services/storefrontService';
import { SeoHead } from '../components/common/SeoHead';
import { SafeImage } from '../components/common/SafeImage';
import { ProductDetailsSkeleton } from '../components/common/SkeletonLoader';
import { Breadcrumbs, EmptyState, ErrorState } from '../components/common/StateFeedback';
import { ProductCard } from '../components/shop/ProductCard';

const FLORAL_ADDONS = [
  {
    id: 'addon-card',
    sku: 'LTF-ADD-CARD',
    name: 'Handwritten Floral Greeting Card',
    price: 6,
    image: MEDIA.editorialFloristArtistry,
  },
  {
    id: 'addon-vase',
    sku: 'LTF-ADD-VASE',
    name: 'Clear Keepsake Glass Vase',
    price: 22,
    image: MEDIA.catTulipsFresh,
  },
  {
    id: 'addon-roses',
    sku: 'LTF-ADD-ROSES',
    name: 'Add 6 Extra Pink Garden Roses',
    price: 28,
    image: MEDIA.prodGirlPinks,
  },
  {
    id: 'addon-ribbon',
    sku: 'LTF-ADD-RIBBON',
    name: 'Luxury Silk Blush Ribbon Wrap',
    price: 12,
    image: MEDIA.prodBloomTheory,
  },
];

export function ProductDetailPage() {
  const { slug } = useParams();
  const {
    addToCart,
    toggleWishlist,
    isWishlisted,
    recordRecentlyViewed,
    recentlyViewedSlugs,
    deliveryLocation,
    pushToast,
  } = useStore();

  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const [activeAngleIdx, setActiveAngleIdx] = useState(0);
  const [hoverZoom, setHoverZoom] = useState(false);
  const [zoomOrigin, setZoomOrigin] = useState('50% 50%');
  const [heartBurst, setHeartBurst] = useState(false);

  const [sizeId, setSizeId] = useState('standard');
  const [colourId, setColourId] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [deliveryDate, setDeliveryDate] = useState('');
  const [cardMessage, setCardMessage] = useState('');
  const [openAccordion, setOpenAccordion] = useState('details');

  const loadProduct = useCallback(async () => {
    setLoading(true);
    setError(false);
    try {
      const res = await fetchProductBySlug(slug);
      setProduct(res.product);
      setRelated(res.related);
      if (res.product) {
        setActiveAngleIdx(0);
        setSizeId(res.product.availableSizes?.[0]?.id || 'standard');
        setColourId(res.product.availableColours?.[0]?.id || '');
        setQuantity(1);
        setDeliveryDate('');
        setCardMessage('');
        recordRecentlyViewed(res.product.slug);
      }
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }, [slug, recordRecentlyViewed]);

  useEffect(() => {
    loadProduct();
  }, [loadProduct]);

  const recentlyViewedProducts = useMemo(() => {
    return recentlyViewedSlugs
      .filter((s) => s !== slug)
      .map((s) => PRODUCTS.find((p) => p.slug === s))
      .filter(Boolean)
      .slice(0, 4);
  }, [recentlyViewedSlugs, slug]);

  if (loading) return <ProductDetailsSkeleton />;

  if (error) {
    return (
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 py-12">
        <ErrorState onRetry={loadProduct} />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 py-16">
        <EmptyState
          title="Arrangement Not Found"
          description="This floral arrangement is currently unavailable. Explore our fresh Danforth Ave collections."
          actionLabel="Browse All Flowers"
          actionTo="/flowers"
        />
      </div>
    );
  }

  // 4 distinct perspectives strictly of THIS EXACT SAME product photo
  const angleViews = getProductAngleViews(product);
  const currentView = angleViews[activeAngleIdx] || angleViews[0];

  const selectedSize =
    product.availableSizes?.find((s) => s.id === sizeId) || product.availableSizes?.[0];
  const selectedColour =
    product.availableColours?.find((c) => c.id === colourId) || product.availableColours?.[0];
  const unitPrice = product.price + (selectedSize?.priceDelta || 0);
  const saved = isWishlisted(product.id);

  const handleMouseMoveZoom = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomOrigin(`${x.toFixed(1)}% ${y.toFixed(1)}%`);
  };

  const handleWishlistClick = (e) => {
    const added = toggleWishlist(product.id, e.currentTarget);
    if (added) {
      setHeartBurst(true);
      window.setTimeout(() => setHeartBurst(false), 550);
    }
    pushToast(
      added ? `${product.name} saved to your Wishlist` : `${product.name} removed from Wishlist`,
      'wishlist'
    );
  };

  const handleAddToCart = (e) => {
    addToCart(
      {
        productId: product.id,
        slug: product.slug,
        sku: product.sku,
        name: product.name,
        image: product.image,
        unitPrice,
        quantity,
        size: selectedSize?.id,
        sizeLabel: selectedSize?.label,
        colour: selectedColour?.label,
        deliveryDate: deliveryDate || undefined,
        cardMessage: cardMessage.trim() || undefined,
      },
      e.currentTarget
    );
    pushToast(`${product.name} added to your shopping bag`);
  };

  const handleAddAddon = (addon, e) => {
    addToCart(
      {
        productId: addon.id,
        slug: product.slug,
        sku: addon.sku,
        name: addon.name,
        image: addon.image,
        unitPrice: addon.price,
        quantity: 1,
      },
      e.currentTarget
    );
    pushToast(`${addon.name} added to your bag`);
  };

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      pushToast('Product link copied to clipboard!');
    } catch {
      pushToast(product.name);
    }
  };

  const productSchema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    sku: product.sku,
    description: product.description,
    brand: { '@type': 'Brand', name: BUSINESS_INFO.brandName },
    offers: {
      '@type': 'Offer',
      priceCurrency: 'CAD',
      price: unitPrice.toFixed(2),
      availability: 'https://schema.org/InStock',
    },
  };

  const mainImageTransform = hoverZoom
    ? { transform: 'scale(1.85)', transformOrigin: zoomOrigin }
    : currentView.imgStyle;

  return (
    <div className="bg-white animate-fade-up">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 py-6 sm:py-8">
        <SeoHead
          title={product.name}
          description={product.shortDescription}
          structuredData={productSchema}
        />

        <Breadcrumbs
          items={[
            {
              label: product.isChristmas ? 'Christmas Holidays' : 'Our Summer Collection',
              to: product.isChristmas ? '/seasonal/christmas' : '/seasonal/summer',
            },
            { label: product.name },
          ]}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* LEFT: SAME PRODUCT DIFFERENT ANGLES GALLERY */}
          <div className="lg:col-span-7 lg:sticky lg:top-32 flex flex-col-reverse sm:flex-row gap-3.5">
            {/* 4 Angle Thumbnails of the EXACT SAME Product */}
            <div className="flex sm:flex-col gap-2.5 sm:w-22 shrink-0 overflow-x-auto no-scrollbar">
              {angleViews.map((view, idx) => {
                const active = activeAngleIdx === idx;
                return (
                  <button
                    key={view.id}
                    type="button"
                    onClick={() => setActiveAngleIdx(idx)}
                    aria-label={view.label}
                    className={`group relative w-18 sm:w-22 aspect-square rounded-2xl overflow-hidden border-2 transition-all shrink-0 cursor-pointer bg-[#FAF7F2] ${
                      active
                        ? 'border-[#5A6216] shadow-[0_6px_16px_rgba(90,98,22,0.2)]'
                        : 'border-[#EAE4D8] hover:border-[#B9BFA0]'
                    }`}
                  >
                    <SafeImage
                      src={view.image}
                      alt={`${product.name} — ${view.label}`}
                      imgStyle={view.thumbStyle}
                      wrapperClassName="w-full h-full"
                      className="transition-transform duration-300"
                    />
                    <span className="absolute inset-x-0 bottom-0 bg-[#2E3409]/70 text-white text-[9px] font-semibold px-1 py-0.5 truncate">
                      {view.label.split(' ')[0]}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Large Main Viewer with Interactive Petal Hover Zoom */}
            <div className="flex-1">
              <div
                onMouseEnter={() => setHoverZoom(true)}
                onMouseLeave={() => setHoverZoom(false)}
                onMouseMove={handleMouseMoveZoom}
                className="relative rounded-3xl overflow-hidden bg-[#FAF7F2] border border-[#EAE4D8] cursor-zoom-in shadow-[0_12px_30px_rgba(90,98,22,0.06)]"
              >
                <SafeImage
                  src={currentView.image}
                  alt={`${product.name} — ${currentView.label}`}
                  loading="eager"
                  imgStyle={mainImageTransform}
                  wrapperClassName="aspect-[4/4.2] w-full"
                  className="transition-transform duration-300 ease-out"
                />

                {/* Angle View Pill Indicator */}
                <div className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/92 backdrop-blur-sm border border-[#EAE4D8] text-xs font-bold text-[#1F2421] shadow-xs pointer-events-none">
                  <ZoomIn className="w-3.5 h-3.5 text-[#5A6216]" />
                  <span>{currentView.label}</span>
                  <span className="text-[#7C807B] font-medium hidden sm:inline">
                    · Hover to Zoom
                  </span>
                </div>
              </div>

              <div className="mt-2.5 flex items-center justify-between text-[11px] uppercase tracking-widest text-[#7C807B] font-semibold px-1">
                <span>SKU: {product.sku}</span>
                <span>
                  Angle {activeAngleIdx + 1} of {angleViews.length}
                </span>
              </div>
            </div>
          </div>

          {/* RIGHT: CLEAN PURCHASE COLUMN */}
          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#5A6216] mb-1">
                  {product.isChristmas ? 'Christmas Holidays Collection' : 'Our Summer Collection'}
                </p>
                <h1 className="font-heading text-3xl sm:text-[34px] font-bold text-[#1F2421] leading-tight">
                  {product.name}
                </h1>
                <div className="mt-2 flex items-baseline gap-2.5">
                  <span className="text-2xl font-bold text-[#5A6216] tabular-price">
                    {formatCad(unitPrice)}
                  </span>
                  <span className="text-xs font-semibold text-[#7C807B]">CAD</span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleShare}
                aria-label="Share product"
                className="w-10 h-10 rounded-full border border-[#E5E0D5] hover:border-[#5A6216] hover:bg-[#FAF7F2] text-[#3C423E] hover:text-[#5A6216] flex items-center justify-center shrink-0 cursor-pointer transition-colors"
              >
                <Share2 className="w-4 h-4" />
              </button>
            </div>

            <p className="text-sm text-[#525654] leading-relaxed">{product.shortDescription}</p>

            {/* Primary CTA Row (Myntra-Style Animated Heart + Rose-Pink Add To Bag) */}
            <div className="flex items-center gap-3 pt-1">
              <button
                type="button"
                onClick={handleWishlistClick}
                aria-label={saved ? 'Remove from wishlist' : 'Save to wishlist'}
                className={`relative w-12 h-12 rounded-full border flex items-center justify-center shrink-0 transition-all cursor-pointer ${
                  saved
                    ? 'border-[#D62828] bg-[#FFF0F0] text-[#D62828]'
                    : 'border-[#DCD8CF] hover:border-[#D62828] text-[#1F2421] hover:text-[#D62828]'
                }`}
              >
                {heartBurst && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full border-2 border-[#D62828] animate-petal-ring pointer-events-none"
                  />
                )}
                <Heart
                  className={`w-5 h-5 ${saved ? 'fill-current' : ''} ${
                    heartBurst ? 'animate-heart-pop' : ''
                  }`}
                />
              </button>

              <button
                type="button"
                onClick={handleAddToCart}
                className="flex-1 h-12 px-6 bg-[#5A6216] hover:bg-[#484F11] text-white text-sm sm:text-[15px] font-semibold rounded-full transition-all hover:scale-[1.01] active:scale-[0.99] inline-flex items-center justify-center gap-2 cursor-pointer shadow-[0_8px_22px_rgba(90,98,22,0.26)]"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add to Bag · {formatCad(unitPrice * quantity)}</span>
              </button>
            </div>

            {/* Size Selector */}
            {product.availableSizes?.length > 0 && (
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#3C423E] mb-2">
                  Select Arrangement Size
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {product.availableSizes.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setSizeId(s.id)}
                      className={`p-2.5 rounded-2xl border text-left transition-colors cursor-pointer ${
                        sizeId === s.id
                          ? 'border-[#5A6216] bg-[#FAF7F2] ring-1 ring-[#5A6216]/30'
                          : 'border-[#EAE4D8] hover:border-[#5A6216]/50'
                      }`}
                    >
                      <span className="block text-xs font-bold text-[#1F2421] truncate">
                        {s.label}
                      </span>
                      <span className="block text-xs font-bold text-[#5A6216] tabular-price mt-0.5">
                        {formatCad(product.price + s.priceDelta)}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Colour Palette Selector */}
            {product.availableColours?.length > 1 && (
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#3C423E] mb-2">
                  Palette Option
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.availableColours.map((col) => (
                    <button
                      key={col.id}
                      type="button"
                      onClick={() => setColourId(col.id)}
                      className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full border text-xs font-semibold transition-colors cursor-pointer ${
                        colourId === col.id
                          ? 'border-[#5A6216] bg-[#FAF7F2] text-[#1F2421]'
                          : 'border-[#EAE4D8] text-[#646865] hover:border-[#5A6216]'
                      }`}
                    >
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-black/15"
                        style={{ backgroundColor: col.hex }}
                      />
                      <span>{col.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity & Delivery Date */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div>
                <label className="block text-xs font-bold text-[#1F2421] mb-1.5">Quantity</label>
                <div className="inline-flex items-center h-10 rounded-full border border-[#DCD8CF] overflow-hidden bg-[#FAF7F2]">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="w-10 h-full text-base font-bold text-[#1F2421] hover:text-[#5A6216] cursor-pointer"
                  >
                    −
                  </button>
                  <span className="w-10 text-center text-sm font-bold tabular-price">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    className="w-10 h-full text-base font-bold text-[#1F2421] hover:text-[#5A6216] cursor-pointer"
                  >
                    +
                  </button>
                </div>
              </div>

              <div>
                <label
                  htmlFor="pdp-delivery-date"
                  className="text-xs font-bold text-[#1F2421] mb-1.5 flex items-center gap-1"
                >
                  <Calendar className="w-3.5 h-3.5 text-[#5A6216]" />
                  <span>Delivery Date</span>
                </label>
                <input
                  id="pdp-delivery-date"
                  type="date"
                  min={new Date().toISOString().split('T')[0]}
                  value={deliveryDate}
                  onChange={(e) => setDeliveryDate(e.target.value)}
                  className="w-full h-10 px-3.5 rounded-xl border border-[#DCD8CF] focus:border-[#5A6216] text-sm text-[#1F2421]"
                />
              </div>
            </div>

            <div>
              <label htmlFor="pdp-card-msg" className="block text-xs font-bold text-[#1F2421] mb-1.5">
                Complimentary Card Message
              </label>
              <textarea
                id="pdp-card-msg"
                rows={2}
                value={cardMessage}
                onChange={(e) => setCardMessage(e.target.value)}
                placeholder="Write a personal note to be handwritten on our floral card..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#DCD8CF] focus:border-[#5A6216] text-sm text-[#1F2421] placeholder:text-[#7C807B] resize-none"
              />
            </div>

            {/* 3-Icon Blush Trust Strip */}
            <div className="grid grid-cols-3 gap-2 p-4 rounded-2xl bg-[#FAF7F2] border border-[#EAE4D8] text-center">
              <div className="flex flex-col items-center gap-1.5">
                <Flower2 className="w-5 h-5 text-[#5A6216]" />
                <span className="text-[11px] font-bold text-[#1F2421] leading-tight">
                  Fresh Cut Daily
                </span>
              </div>
              <div className="flex flex-col items-center gap-1.5 border-x border-[#EAE4D8] px-1">
                <Truck className="w-5 h-5 text-[#5A6216]" />
                <span className="text-[11px] font-bold text-[#1F2421] leading-tight">
                  Same-Day GTA
                </span>
              </div>
              <div className="flex flex-col items-center gap-1.5">
                <ShieldCheck className="w-5 h-5 text-[#5A6216]" />
                <span className="text-[11px] font-bold text-[#1F2421] leading-tight">
                  Danforth Florist
                </span>
              </div>
            </div>

            {/* Collapsible Details Accordions */}
            <div className="divide-y divide-[#EAE4D8] border-y border-[#EAE4D8]">
              {[
                {
                  id: 'details',
                  title: 'Arrangement Details',
                  content: product.description,
                },
                {
                  id: 'delivery',
                  title: 'Delivery Information',
                  content: `Delivering to ${deliveryLocation.city} (${deliveryLocation.postalCode}) — ${formatCad(
                    deliveryLocation.deliveryFee
                  )}. Handcrafted fresh at 803 Danforth Ave, Toronto with same-day GTA courier delivery.`,
                },
                {
                  id: 'care',
                  title: 'Flower Care Instructions',
                  content: product.careNotes,
                },
              ].map((acc) => {
                const isOpen = openAccordion === acc.id;
                return (
                  <div key={acc.id}>
                    <button
                      type="button"
                      onClick={() => setOpenAccordion(isOpen ? '' : acc.id)}
                      className="w-full py-3.5 flex items-center justify-between text-left text-sm font-bold text-[#1F2421] cursor-pointer"
                    >
                      <span>{acc.title}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#7C807B] transition-transform ${
                          isOpen ? 'rotate-180 text-[#5A6216]' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <p className="pb-4 text-xs sm:text-sm text-[#525654] leading-relaxed">
                        {acc.content}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* MAKE IT EXTRA SPECIAL — FLORAL ADD-ONS */}
      <section className="mt-10 py-10 bg-[#FAF7F2] border-y border-[#EAE4D8]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6">
          <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#1F2421] mb-5">
            Make It Extra Special
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-5">
            {FLORAL_ADDONS.map((addon) => (
              <div
                key={addon.id}
                className="bg-white rounded-2xl p-3 border border-[#EAE4D8] flex flex-col"
              >
                <div className="relative rounded-xl overflow-hidden bg-[#FAF7F2]">
                  <SafeImage
                    src={addon.image}
                    alt={addon.name}
                    wrapperClassName="aspect-square w-full"
                  />
                  <button
                    type="button"
                    onClick={(e) => handleAddAddon(addon, e)}
                    aria-label={`Add ${addon.name}`}
                    className="absolute bottom-2.5 right-2.5 w-8 h-8 rounded-full bg-white hover:bg-[#5A6216] text-[#5A6216] hover:text-white shadow-md border border-[#EAE4D8] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                <p className="mt-2.5 text-xs sm:text-sm font-bold text-[#1F2421] line-clamp-1">
                  {addon.name}
                </p>
                <p className="mt-0.5 text-sm font-bold text-[#5A6216] tabular-price">
                  {formatCad(addon.price)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SIMILAR ARRANGEMENTS */}
      {related.length > 0 && (
        <section className="py-12 max-w-[1360px] mx-auto px-4 sm:px-6">
          <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#1F2421] mb-6">
            You May Also Love
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      {/* RECENTLY VIEWED */}
      {recentlyViewedProducts.length > 0 && (
        <section className="pb-12 max-w-[1360px] mx-auto px-4 sm:px-6">
          <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#1F2421] mb-6">
            Recently Viewed
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {recentlyViewedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
