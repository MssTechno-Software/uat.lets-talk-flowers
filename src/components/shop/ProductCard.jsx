
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, Heart, Plus } from 'lucide-react';

import { formatCad } from '../../data/catalog';
import { useStore } from '../../context/StoreContext';
import { SafeImage } from '../common/SafeImage';

export function ProductCard({
  product,
  loading = 'lazy',
  fetchPriority = 'auto',
}) {
  const {
    addToCart,
    toggleWishlist,
    isWishlisted,
    setQuickViewProduct,
    pushToast,
  } = useStore();

  const [heartBurst, setHeartBurst] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(!product?.image);

  const saved = isWishlisted(product.id);

  // Reset image state whenever the product image changes.
  useEffect(() => {
    setImageLoaded(!product?.image);
  }, [product?.image]);

  const handleToggleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();

    const added = toggleWishlist(product.id, e.currentTarget);

    if (added) {
      setHeartBurst(true);
      window.setTimeout(() => setHeartBurst(false), 550);
    }

    pushToast(
      added
        ? `${product.name} saved to your Wishlist`
        : `${product.name} removed from your Wishlist`,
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
    <article className="relative group flex flex-col">

      {/* PRODUCT CARD SKELETON */}
      {!imageLoaded && (
        <div className="absolute inset-0 z-30 rounded-2xl overflow-hidden bg-white border border-[#EAE4D8]">
          {/* Image skeleton */}
          <div className="aspect-[4/4.3] w-full bg-[#F1EEE8] animate-pulse">
            <div className="w-full h-full flex items-center justify-center">
              <div className="w-12 h-12 rounded-full bg-[#E5DFD3]" />
            </div>
          </div>

          {/* Product details skeleton */}
          <div className="p-3 sm:p-4 space-y-3">
            <div className="h-3 w-3/4 rounded-full bg-[#EAE5DC] animate-pulse" />
            <div className="h-3 w-1/2 rounded-full bg-[#EAE5DC] animate-pulse" />

            <div className="flex items-center justify-between pt-1">
              <div className="h-4 w-16 rounded-full bg-[#E5DFD3] animate-pulse" />
              <div className="h-8 w-8 rounded-full bg-[#EAE5DC] animate-pulse" />
            </div>
          </div>
        </div>
      )}

      {/* ACTUAL PRODUCT CARD */}
      <div
        className={`flex flex-col transition-opacity duration-300 ${
          imageLoaded ? 'opacity-100' : 'opacity-0'
        }`}
        aria-hidden={!imageLoaded}
      >
        {/* PRODUCT IMAGE */}
        <div className="relative rounded-2xl overflow-hidden bg-[#FAF7F2] border border-[#EAE4D8] group-hover:border-[#B9BFA0] group-hover:shadow-[0_12px_28px_rgba(75,82,16,0.10)] transition-all duration-300">

          <Link
            to={`/product/${product.slug}`}
            className="block"
            tabIndex={imageLoaded ? 0 : -1}
          >
            <SafeImage
              src={product.image}
              alt={product.name}
              loading={loading}
              fetchPriority={fetchPriority}
              wrapperClassName="aspect-[4/4.3] w-full"
              className="group-hover:scale-105 transition-transform duration-500 ease-out"
              onLoad={() => setImageLoaded(true)}
              onError={() => setImageLoaded(true)}
            />
          </Link>

          {/* WISHLIST BUTTON */}
          <button
            type="button"
            onClick={handleToggleWishlist}
            aria-label={saved ? 'Remove from wishlist' : 'Add to wishlist'}
            className={`absolute top-3 right-3 z-10 w-9 h-9 rounded-full flex items-center justify-center backdrop-blur-md border transition-all duration-300 ${
              saved
                ? 'bg-[#FFF0F0] border-[#F2C8C8] text-[#D84A55]'
                : 'bg-white/90 border-white/70 text-[#555B50] hover:text-[#D84A55] hover:bg-white'
            }`}
          >
            <Heart
              className={`w-[17px] h-[17px] transition-transform duration-300 ${
                saved ? 'fill-current scale-110' : ''
              } ${heartBurst ? 'scale-125' : ''}`}
            />
          </button>

          {/* QUICK VIEW BUTTON */}
          <button
            type="button"
            onClick={handleQuickView}
            aria-label="Quick view product"
            className="absolute top-3 left-3 z-10 w-9 h-9 rounded-full bg-white/90 backdrop-blur-md border border-white/70 text-[#555B50] hover:text-[#5A6216] hover:bg-white flex items-center justify-center opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-all duration-300"
          >
            <Eye className="w-[17px] h-[17px]" />
          </button>

          {/* QUICK ADD BUTTON */}
          <button
            type="button"
            onClick={handleQuickAdd}
            aria-label="Add to shopping bag"
            className="absolute bottom-3 right-3 z-10 w-10 h-10 rounded-full bg-white/95 backdrop-blur-md border border-white shadow-md text-[#5A6216] hover:bg-[#5A6216] hover:text-white flex items-center justify-center transition-all duration-300 opacity-100 sm:opacity-0 sm:group-hover:opacity-100"
          >
            <Plus className="w-5 h-5" />
          </button>
        </div>

        {/* PRODUCT INFORMATION */}
        <div className="pt-3 px-0.5 flex flex-col flex-1">

          <Link
            to={`/product/${product.slug}`}
            className="block"
            tabIndex={imageLoaded ? 0 : -1}
          >
            <h3 className="text-sm font-semibold text-[#1F2421] leading-snug line-clamp-2 group-hover:text-[#5A6216] transition-colors">
              {product.name}
            </h3>
          </Link>

          <div className="mt-2 flex items-center justify-between gap-2">
            <p className="text-sm font-bold text-[#1F2421]">
              {formatCad(product.price)}
            </p>

            {product.availableSizes?.length > 0 && (
              <span className="text-[10px] text-[#777B72]">
                {product.availableSizes.length} sizes
              </span>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
