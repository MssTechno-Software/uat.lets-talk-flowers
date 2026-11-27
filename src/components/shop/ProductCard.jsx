import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, Heart, Plus, Clock } from 'lucide-react';
import { formatCad } from '../../data/catalog';
import { useStore } from '../../context/StoreContext';
import { SafeImage } from '../common/SafeImage';

export function ProductCard({ product }) {
  const { addToCart, toggleWishlist, isWishlisted, setQuickViewProduct, pushToast } = useStore();
  const [heartBurst, setHeartBurst] = useState(false);

  const saved = isWishlisted(product.id);

  const handleToggleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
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

  const handleQuickAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const defaultSize = product.availableSizes?.[0];
    const defaultColour = product.availableColours?.[0];
    addToCart(
      {
        productId: product.id,
        slug: product.slug,
        sku: product.sku,
        name: product.name,
        image: product.image,
        unitPrice: product.price,
        quantity: 1,
        size: defaultSize?.id,
        sizeLabel: defaultSize?.label,
        colour: defaultColour?.label,
      },
      e.currentTarget
    );
    pushToast(`${product.name} added to your shopping bag`);
  };

  const handleQuickView = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setQuickViewProduct(product);
  };

  return (
    <article className="group flex flex-col animate-fade-up">
      {/* Clean Rounded Photo Container */}
      <div className="relative rounded-2xl overflow-hidden bg-[#FAF7F2] border border-[#EAE4D8] group-hover:border-[#B9BFA0] group-hover:shadow-[0_12px_28px_rgba(75,82,16,0.10)] transition-all duration-300">
        <Link to={`/product/${product.slug}`} className="block">
          <SafeImage
            src={product.image}
            alt={product.name}
            wrapperClassName="aspect-[4/4.3] w-full"
            className="group-hover:scale-105 transition-transform duration-500 ease-out"
          />
        </Link>

        {/* Top-Right Myntra-Style Animated Wishlist Heart Button */}
        <button
          type="button"
          onClick={handleToggleWishlist}
          aria-label={saved ? 'Remove from wishlist' : 'Save to wishlist'}
          aria-pressed={saved}
          className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center transition-all cursor-pointer shadow-sm ${
            saved
              ? 'bg-[#FFF0F0] text-[#D62828] border border-[#F5C2C2]'
              : 'bg-white/92 backdrop-blur-xs text-[#3C423E] hover:bg-white hover:text-[#D62828]'
          }`}
        >
          {heartBurst && (
            <span
              aria-hidden="true"
              className="absolute inset-0 rounded-full border-2 border-[#D62828] animate-petal-ring pointer-events-none"
            />
          )}
          <Heart
            className={`w-4 h-4 transition-transform ${
              saved ? 'fill-[#D62828] text-[#D62828]' : ''
            } ${heartBurst ? 'animate-heart-pop' : ''}`}
            strokeWidth={2}
          />
        </button>

        {/* Top-Left Quick View Button */}
        <button
          type="button"
          onClick={handleQuickView}
          aria-label={`Quick view ${product.name}`}
          className="absolute top-3 left-3 w-8 h-8 rounded-full bg-white/92 backdrop-blur-xs text-[#3C423E] hover:bg-white hover:text-[#5A6216] shadow-sm flex items-center justify-center sm:opacity-0 sm:group-hover:opacity-100 focus:opacity-100 transition-all cursor-pointer"
        >
          <Eye className="w-4 h-4" strokeWidth={1.8} />
        </button>

        {/* Bottom-Right Floating Quick-Add '+' Button (triggers fly-to-bag animation!) */}
        <button
          type="button"
          onClick={handleQuickAdd}
          aria-label={`Add ${product.name} to bag`}
          className="absolute bottom-3 right-3 w-9 h-9 rounded-full bg-white hover:bg-[#5A6216] text-[#5A6216] hover:text-white shadow-[0_6px_16px_rgba(31,36,33,0.16)] border border-[#EAE4D8] hover:border-[#5A6216] flex items-center justify-center transition-all duration-200 hover:scale-110 active:scale-95 cursor-pointer"
        >
          <Plus className="w-4 h-4" strokeWidth={2.4} />
        </button>
      </div>

      {/* Crisp Metadata Below Photo */}
      <div className="pt-3 px-0.5 flex flex-col flex-1">
        <Link
          to={`/product/${product.slug}`}
          className="text-[14.5px] font-bold text-[#1F2421] hover:text-[#5A6216] transition-colors truncate"
          title={product.name}
        >
          {product.name}
        </Link>

        <div className="mt-1 flex items-baseline gap-2">
          <span className="text-[15.5px] font-bold text-[#5A6216] tabular-price">
            {formatCad(product.price)}
          </span>
          <span className="text-[11px] font-medium text-[#7C807B]">CAD</span>
        </div>

        <div className="mt-1 flex items-center justify-between gap-2 text-[11.5px]">
          <span className="font-medium text-[#646865] truncate">
            {product.deliveryLabel || 'Same-Day GTA'}
          </span>
          <span className="inline-flex items-center gap-1 text-[#7C807B] shrink-0">
            <Clock className="w-3 h-3 text-[#8A9434]" />
            <span>Toronto</span>
          </span>
        </div>
      </div>
    </article>
  );
}
