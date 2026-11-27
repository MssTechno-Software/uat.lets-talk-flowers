import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { SlidersHorizontal, X } from 'lucide-react';
import {
  COLOUR_CATEGORIES,
  FLOWER_CATEGORIES,
  OCCASION_CATEGORIES,
  SEASONAL_COLLECTIONS,
} from '../data/catalog';
import { MEDIA } from '../data/media';
import { fetchCatalogProducts } from '../services/storefrontService';
import { SeoHead } from '../components/common/SeoHead';
import { SafeImage } from '../components/common/SafeImage';
import { ProductListingSkeleton } from '../components/common/SkeletonLoader';
import { Breadcrumbs, EmptyState, ErrorState } from '../components/common/StateFeedback';
import { ProductCard } from '../components/shop/ProductCard';

const FLOWER_TYPES = ['all', 'Roses', 'Amaryllis', 'Poinsettia', 'Evergreens', 'Lilies', 'Orchids', 'Tulips'];

export function CatalogPage({ mode = 'flower' }) {
  const { slug } = useParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const [flowerType, setFlowerType] = useState('all');
  const [colour, setColour] = useState('all');
  const [maxPrice, setMaxPrice] = useState(400);
  const [sortBy, setSortBy] = useState('bestselling');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const meta = useMemo(() => {
    if (mode === 'seasonal' && slug) {
      const found = SEASONAL_COLLECTIONS.find((s) => s.slug === slug);
      if (found) {
        return {
          title: found.name,
          subtitle: found.tagline,
          banner: found.image,
          parent: { label: 'Collections', to: '/seasonal' },
        };
      }
    }
    if (mode === 'occasion' && slug) {
      const found = OCCASION_CATEGORIES.find((o) => o.slug === slug);
      if (found) {
        return {
          title: `${found.name} Flowers`,
          subtitle: found.description,
          banner: found.image,
          parent: { label: 'Occasions', to: '/occasions' },
        };
      }
    }
    if (mode === 'colour' && slug) {
      const found = COLOUR_CATEGORIES.find((c) => c.slug === slug);
      if (found) {
        return {
          title: `${found.name} Flowers`,
          subtitle: `Explore handcrafted ${found.name.toLowerCase()} bouquets and vase arrangements in Toronto.`,
          banner: found.image,
          parent: { label: 'By Colour', to: '/colours' },
        };
      }
    }
    if (mode === 'flower' && slug) {
      const found = FLOWER_CATEGORIES.find((f) => f.slug === slug);
      if (found) {
        return {
          title: found.name,
          subtitle: found.description,
          banner: found.image,
          parent: { label: 'Flowers', to: '/flowers' },
        };
      }
    }
    return {
      title:
        mode === 'occasion'
          ? 'Shop By Occasion'
          : mode === 'seasonal'
          ? 'Seasonal Collections'
          : mode === 'colour'
          ? 'Shop By Colour'
          : 'All Fresh Flowers',
      subtitle:
        'Handcrafted daily at 803 Danforth Ave, Toronto with same-day delivery across the GTA.',
      banner: MEDIA.prodGirlPinks,
      parent: null,
    };
  }, [mode, slug]);

  const loadCatalog = useCallback(async () => {
    setLoading(true);
    setError(false);
    try {
      const res = await fetchCatalogProducts({
        mode,
        slug,
        flowerType,
        colour,
        maxPrice,
        sortBy,
      });
      setProducts(res.products);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }, [mode, slug, flowerType, colour, maxPrice, sortBy]);

  useEffect(() => {
    loadCatalog();
  }, [loadCatalog]);

  const resetFilters = () => {
    setFlowerType('all');
    setColour('all');
    setMaxPrice(400);
    setSortBy('bestselling');
  };

  if (loading) return <ProductListingSkeleton />;
  if (error) {
    return (
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 py-12">
        <ErrorState onRetry={loadCatalog} />
      </div>
    );
  }

  return (
    <div className="bg-white animate-fade-up">
      <SeoHead title={meta.title} description={meta.subtitle} />

      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 py-7 sm:py-9 space-y-8">
        <Breadcrumbs
          items={meta.parent ? [meta.parent, { label: meta.title }] : [{ label: meta.title }]}
        />

        {/* Editorial Pink-Plum Collection Hero */}
        <div className="relative rounded-3xl overflow-hidden border border-[#EAE4D8] min-h-[200px] sm:min-h-[230px] flex items-center">
          <SafeImage
            src={meta.banner}
            alt={meta.title}
            loading="eager"
            wrapperClassName="absolute inset-0 w-full h-full"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#2E3409]/90 via-[#4B5210]/70 to-[#4B5210]/20" />
          <div className="relative z-10 p-7 sm:p-10 max-w-2xl text-white">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#EAE0B5] mb-1.5">
              Let&rsquo;s Talk Flowers · Toronto
            </p>
            <h1 className="font-script text-4xl sm:text-5xl font-normal text-white leading-tight">
              {meta.title}
            </h1>
            <p className="mt-2 text-sm sm:text-base text-[#F3F4EC]/90 leading-relaxed">
              {meta.subtitle}
            </p>
          </div>
        </div>

        {/* Quick Collection Pills */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          {[
            { label: 'All Flowers', to: '/flowers' },
            { label: 'Christmas Holidays', to: '/seasonal/christmas' },
            { label: 'Our Summer Collection', to: '/seasonal/summer' },
            { label: 'Luxury Roses', to: '/flowers/roses' },
            { label: 'Orchids', to: '/flowers/orchids' },
            { label: 'Pink & Blush', to: '/colours/pink' },
          ].map((pill) => (
            <Link
              key={pill.to}
              to={pill.to}
              className="px-4 py-2 rounded-full text-xs font-bold bg-[#FAF7F2] hover:bg-[#5A6216] text-[#3C423E] hover:text-white border border-[#EAE4D8] whitespace-nowrap transition-colors"
            >
              {pill.label}
            </Link>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Desktop Sidebar Filters */}
          <aside className="hidden lg:block lg:col-span-3 space-y-6 bg-[#FAF7F2] border border-[#EAE4D8] rounded-3xl p-5 sticky top-32">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold text-[#1F2421]">Filter Flowers</h2>
              <button
                type="button"
                onClick={resetFilters}
                className="text-xs font-bold text-[#5A6216] hover:underline cursor-pointer"
              >
                Reset
              </button>
            </div>

            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#7C807B] mb-2">
                Flower Type
              </p>
              <div className="flex flex-wrap gap-1.5">
                {FLOWER_TYPES.map((ft) => (
                  <button
                    key={ft}
                    type="button"
                    onClick={() => setFlowerType(ft)}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                      flowerType === ft
                        ? 'bg-[#5A6216] text-white'
                        : 'bg-white border border-[#EAE4D8] text-[#3C423E] hover:border-[#5A6216]'
                    }`}
                  >
                    {ft === 'all' ? 'All' : ft}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#7C807B] mb-2">
                Colour Palette
              </p>
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => setColour('all')}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer ${
                    colour === 'all'
                      ? 'bg-[#5A6216] text-white'
                      : 'bg-white border border-[#EAE4D8] text-[#3C423E]'
                  }`}
                >
                  All
                </button>
                {COLOUR_CATEGORIES.map((c) => (
                  <button
                    key={c.slug}
                    type="button"
                    onClick={() => setColour(c.slug)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer ${
                      colour === c.slug
                        ? 'bg-[#5A6216] text-white'
                        : 'bg-white border border-[#EAE4D8] text-[#3C423E]'
                    }`}
                  >
                    <span
                      className="w-2.5 h-2.5 rounded-full border border-black/15"
                      style={{ backgroundColor: c.swatchHex }}
                    />
                    <span>{c.name.split(' ')[0]}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between text-xs font-bold text-[#1F2421] mb-2">
                <span>Max Price</span>
                <span className="text-[#5A6216] tabular-price">${maxPrice} CAD</span>
              </div>
              <input
                type="range"
                min={60}
                max={400}
                step={10}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-[#5A6216] cursor-pointer"
              />
            </div>
          </aside>

          {/* Main Product Grid */}
          <div className="lg:col-span-9 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#F4F0E8]">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(true)}
                  className="lg:hidden inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#EAE4D8] bg-[#FAF7F2] text-xs font-bold text-[#5A6216] cursor-pointer"
                >
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                  <span>Filters</span>
                </button>
                <p className="text-sm font-semibold text-[#646865]">
                  Showing <strong className="text-[#1F2421]">{products.length}</strong> arrangements
                </p>
              </div>

              <div className="flex items-center gap-2">
                <label htmlFor="catalog-sort" className="text-xs font-semibold text-[#646865]">
                  Sort by:
                </label>
                <select
                  id="catalog-sort"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="h-10 px-4 rounded-full border border-[#DCD8CF] bg-white text-xs sm:text-sm font-semibold text-[#1F2421] focus:border-[#5A6216]"
                >
                  <option value="bestselling">Featured &amp; Best Sellers</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
              </div>
            </div>

            {products.length === 0 ? (
              <EmptyState
                title="No Matching Bouquets"
                description="Try increasing your price range or resetting the flower filters."
                actionLabel="View All Flowers"
                actionTo="/flowers"
              />
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
                {products.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filters Drawer */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex justify-end">
          <div
            className="fixed inset-0 bg-[#1F2421]/45"
            onClick={() => setMobileFiltersOpen(false)}
          />
          <div className="relative z-10 w-80 max-w-full bg-white h-full p-6 space-y-6 overflow-y-auto shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#F4F0E8] pb-3">
              <h2 className="font-heading text-lg font-bold text-[#1F2421]">Filters</h2>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="p-2 rounded-full hover:bg-[#FAF7F2] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#7C807B] mb-2">
                Flower Type
              </p>
              <div className="flex flex-wrap gap-2">
                {FLOWER_TYPES.map((ft) => (
                  <button
                    key={ft}
                    type="button"
                    onClick={() => setFlowerType(ft)}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer ${
                      flowerType === ft
                        ? 'bg-[#5A6216] text-white'
                        : 'bg-[#FAF7F2] text-[#3C423E]'
                    }`}
                  >
                    {ft === 'all' ? 'All' : ft}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-bold mb-2">
                <span>Max Price</span>
                <span className="text-[#5A6216]">${maxPrice} CAD</span>
              </div>
              <input
                type="range"
                min={60}
                max={400}
                step={10}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-[#5A6216]"
              />
            </div>

            <button
              type="button"
              onClick={() => setMobileFiltersOpen(false)}
              className="w-full h-11 rounded-full bg-[#5A6216] text-white text-sm font-semibold cursor-pointer"
            >
              Show {products.length} Arrangements
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
