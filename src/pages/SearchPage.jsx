import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowUpRight, Search } from 'lucide-react';
import { searchStorefront } from '../services/storefrontService';
import { SeoHead } from '../components/common/SeoHead';
import { Breadcrumbs, EmptyState } from '../components/common/StateFeedback';
import { SearchSkeleton } from '../components/common/SkeletonLoader';
import { ProductCard } from '../components/shop/ProductCard';

export function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const [input, setInput] = useState(initialQuery);
  const [loading, setLoading] = useState(true);
  const [results, setResults] = useState({ products: [], categories: [] });

  useEffect(() => {
    setInput(initialQuery);
    let active = true;
    setLoading(true);
    searchStorefront(initialQuery).then((res) => {
      if (active) {
        setResults(res);
        setLoading(false);
      }
    });
    return () => {
      active = false;
    };
  }, [initialQuery]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = input.trim();
    setSearchParams(trimmed ? { q: trimmed } : {});
  };

  return (
    <div className="max-w-[1360px] mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-8 min-h-[65vh] animate-fade-up">
      <SeoHead
        title={initialQuery ? `Search: ${initialQuery}` : 'Search Flowers'}
        description="Search Christmas Holidays and Summer Collection flowers at Let's Talk Flowers."
      />
      <Breadcrumbs items={[{ label: 'Search' }]} />

      <div className="max-w-2xl space-y-4">
        <h1 className="font-heading text-3xl sm:text-4xl font-bold text-[#1F2421]">
          {initialQuery ? `Results for "${initialQuery}"` : 'Search Fresh Flowers'}
        </h1>

        <form onSubmit={handleSubmit} className="flex gap-2.5">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#5A6216] absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Search Holly, Girl Pinks, Blossom, Roses, Christmas..."
              className="w-full h-12 pl-11 pr-4 rounded-full border border-[#DCD8CF] bg-[#FAF7F2] focus:bg-white focus:border-[#5A6216] text-sm text-[#1F2421]"
            />
          </div>
          <button
            type="submit"
            className="h-12 px-7 bg-[#5A6216] hover:bg-[#484F11] text-white text-sm font-semibold rounded-full transition-colors cursor-pointer"
          >
            Search
          </button>
        </form>
      </div>

      {loading ? (
        <SearchSkeleton />
      ) : (
        <div className="space-y-10">
          {results.categories.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {results.categories.map((cat) => (
                <Link
                  key={cat.slug}
                  to={cat.customTo || `/flowers/${cat.slug}`}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FAF7F2] hover:bg-[#F3F4EC] border border-[#EAE4D8] text-xs font-bold text-[#1F2421]"
                >
                  <span>{cat.name}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#5A6216]" />
                </Link>
              ))}
            </div>
          )}

          {results.products.length === 0 ? (
            <EmptyState
              title="No matching arrangements found"
              description="Try searching for 'Holly', 'Yuletide', 'Girl Pinks', 'Blossom', or 'Orchid'."
              actionLabel="Browse All Flowers"
              actionTo="/flowers"
            />
          ) : (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
              {results.products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
