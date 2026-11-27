import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { X, ShoppingBag, Heart, ArrowRight } from 'lucide-react';
import { formatCad } from '../../data/catalog';
import { useStore } from '../../context/StoreContext';
import { SafeImage } from '../common/SafeImage';

export function ProductQuickViewModal() {
  const {
    quickViewProduct: product,
    setQuickViewProduct,
    addToCart,
    toggleWishlist,
    isWishlisted,
    pushToast,
  } = useStore();

  const [sizeId, setSizeId] = useState('standard');
  const [colourId, setColourId] = useState('');
  const [qty, setQty] = useState(1);

  useEffect(() => {
    if (product) {
      setSizeId(product.availableSizes?.[0]?.id || 'standard');
      setColourId(product.availableColours?.[0]?.id || '');
      setQty(1);
    }
  }, [product]);

  if (!product) return null;

  const selectedSize =
    product.availableSizes?.find((s) => s.id === sizeId) || product.availableSizes?.[0];
  const selectedColour =
    product.availableColours?.find((c) => c.id === colourId) || product.availableColours?.[0];
  const finalPrice = product.price + (selectedSize?.priceDelta || 0);
  const saved = isWishlisted(product.id);

  const handleAdd = (e) => {
    addToCart(
      {
        productId: product.id,
        slug: product.slug,
        sku: product.sku,
        name: product.name,
        image: product.image,
        unitPrice: finalPrice,
        quantity: qty,
        size: selectedSize?.id,
        sizeLabel: selectedSize?.label,
        colour: selectedColour?.label,
      },
      e.currentTarget
    );
    pushToast(`${product.name} added to your shopping bag`);
    setQuickViewProduct(null);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F2421]/50 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quickview-title"
    >
      <div className="bg-white rounded-3xl max-w-3xl w-full overflow-hidden border border-[#EAE4D8] shadow-2xl grid grid-cols-1 md:grid-cols-12 max-h-[90vh] overflow-y-auto animate-fade-up">
        <div className="md:col-span-6 bg-[#FAF7F2]">
          <SafeImage
            src={product.image}
            alt={product.name}
            wrapperClassName="aspect-[4/4.2] md:h-full w-full"
          />
        </div>

        <div className="md:col-span-6 p-6 flex flex-col justify-between gap-4 relative">
          <button
            type="button"
            onClick={() => setQuickViewProduct(null)}
            aria-label="Close quick view"
            className="absolute top-4 right-4 w-9 h-9 rounded-full text-[#646865] hover:text-[#1F2421] hover:bg-[#F3F4EC] flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="space-y-4 pr-8">
            <p className="text-[11px] uppercase tracking-[0.14em] text-[#5A6216] font-bold">
              SKU: {product.sku}
            </p>
            <h2 id="quickview-title" className="font-heading text-2xl sm:text-3xl font-bold text-[#1F2421] leading-tight">
              {product.name}
            </h2>
            <p className="text-xl font-bold text-[#5A6216] tabular-price">
              {formatCad(finalPrice)} <span className="text-xs font-medium text-[#7C807B]">CAD</span>
            </p>
            <p className="text-sm text-[#646865] leading-relaxed">
              {product.shortDescription}
            </p>

            {product.availableSizes?.length > 0 && (
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#3C423E] mb-2">
                  Select Size
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {product.availableSizes.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setSizeId(s.id)}
                      className={`py-2 px-2 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
                        sizeId === s.id
                          ? 'border-[#5A6216] bg-[#FAF7F2] text-[#1F2421]'
                          : 'border-[#EAE4D8] text-[#646865] hover:border-[#5A6216]/50'
                      }`}
                    >
                      <span className="block truncate">{s.label}</span>
                      <span className="block text-[11px] text-[#5A6216] tabular-price mt-0.5">
                        {formatCad(product.price + s.priceDelta)}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {product.availableColours?.length > 1 && (
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#3C423E] mb-2">
                  Palette
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.availableColours.map((col) => (
                    <button
                      key={col.id}
                      type="button"
                      onClick={() => setColourId(col.id)}
                      className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs transition-colors cursor-pointer ${
                        colourId === col.id
                          ? 'border-[#5A6216] bg-[#FAF7F2] font-semibold text-[#1F2421]'
                          : 'border-[#EAE4D8] text-[#646865]'
                      }`}
                    >
                      <span
                        className="w-3 h-3 rounded-full border border-black/15"
                        style={{ backgroundColor: col.hex }}
                      />
                      <span>{col.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="space-y-3 pt-3 border-t border-[#F4F0E8]">
            <div className="flex items-center gap-2.5">
              <div className="inline-flex items-center border border-[#DCD8CF] rounded-full h-11 bg-[#FAF7F2]">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="px-3 text-base text-[#1F2421] hover:text-[#5A6216] cursor-pointer"
                  aria-label="Decrease quantity"
                >
                  −
                </button>
                <span className="px-2.5 text-sm font-bold tabular-price">{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty((q) => q + 1)}
                  className="px-3 text-base text-[#1F2421] hover:text-[#5A6216] cursor-pointer"
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>

              <button
                type="button"
                onClick={handleAdd}
                className="flex-1 h-11 px-4 bg-[#5A6216] hover:bg-[#484F11] text-white text-sm font-semibold rounded-full transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add to Bag</span>
              </button>

              <button
                type="button"
                onClick={(e) => {
                  const added = toggleWishlist(product.id, e.currentTarget);
                  pushToast(
                    added ? `${product.name} saved to Wishlist` : `${product.name} removed from Wishlist`,
                    'wishlist'
                  );
                }}
                aria-label={saved ? 'Remove from wishlist' : 'Save to wishlist'}
                className={`w-11 h-11 rounded-full border flex items-center justify-center cursor-pointer transition-colors ${
                  saved
                    ? 'border-[#D62828] bg-[#FFF0F0] text-[#D62828]'
                    : 'border-[#DCD8CF] text-[#1F2421] hover:border-[#D62828] hover:text-[#D62828]'
                }`}
              >
                <Heart className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} />
              </button>
            </div>

            <Link
              to={`/product/${product.slug}`}
              onClick={() => setQuickViewProduct(null)}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#5A6216] hover:text-[#484F11]"
            >
              <span>View All Angles &amp; Details</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
