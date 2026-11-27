import React from 'react';
import { Heart } from 'lucide-react';
import { PRODUCTS } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { SeoHead } from '../components/common/SeoHead';
import { Breadcrumbs, EmptyState } from '../components/common/StateFeedback';
import { ProductCard } from '../components/shop/ProductCard';

export function WishlistPage() {
  const { wishlistIds } = useStore();
  const savedProducts = PRODUCTS.filter((p) => wishlistIds.includes(p.id));

  return (
    <div className="max-w-[1360px] mx-auto px-4 sm:px-6 py-8 sm:py-12 min-h-[60vh] animate-fade-up">
      <SeoHead
        title="Your Saved Wishlist"
        description="View your favourite floral arrangements saved at Let's Talk Flowers."
      />
      <Breadcrumbs items={[{ label: 'Wishlist' }]} />

      <div className="flex items-center gap-3 mb-8">
        <div className="w-11 h-11 rounded-full bg-[#FFF0F0] text-[#5A6216] flex items-center justify-center">
          <Heart className="w-5 h-5 fill-current" />
        </div>
        <div>
          <h1 className="font-heading text-2xl sm:text-3xl font-bold text-[#1F2421]">
            Your Floral Wishlist ({savedProducts.length})
          </h1>
          <p className="text-xs sm:text-sm text-[#646865]">
            Your favourite Christmas and Summer bouquets saved in one place.
          </p>
        </div>
      </div>

      {savedProducts.length === 0 ? (
        <EmptyState
          title="Your Wishlist Is Empty"
          description="Tap the heart icon on any bouquet to watch it fly straight into your saved Wishlist!"
          actionLabel="Explore Fresh Flowers"
          actionTo="/flowers"
        />
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {savedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
