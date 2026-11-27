import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, X, ArrowUpRight } from 'lucide-react';
import { FLOWER_CATEGORIES, OCCASION_CATEGORIES, PRODUCTS, formatCad } from '../../data/catalog';

export function SearchBar({ className = '', onNavigate }) {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef(null);

  useEffect(() => {
    function handleOutside(e) {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const suggestions = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return {
        categories: FLOWER_CATEGORIES.slice(0, 4).map((c) => ({
          label: c.name,
          to: c.customTo || `/flowers/${c.slug}`,
        })),
        occasions: OCCASION_CATEGORIES.slice(0, 3).map((o) => ({
          label: o.name,
          to: `/occasions/${o.slug}`,
        })),
        products: PRODUCTS.slice(0, 4),
      };
    }

    return {
      categories: FLOWER_CATEGORIES.filter(
        (c) => c.name.toLowerCase().includes(q) || c.slug.includes(q)
      )
        .slice(0, 4)
        .map((c) => ({ label: c.name, to: c.customTo || `/flowers/${c.slug}` })),
      occasions: OCCASION_CATEGORIES.filter(
        (o) => o.name.toLowerCase().includes(q) || o.slug.includes(q)
      )
        .slice(0, 3)
        .map((o) => ({ label: o.name, to: `/occasions/${o.slug}` })),
      products: PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q) ||
          p.categories.some((c) => c.includes(q)) ||
          p.occasions.some((o) => o.includes(q))
      ).slice(0, 5),
    };
  }, [query]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = query.trim();
    setOpen(false);
    if (onNavigate) onNavigate();
    navigate(trimmed ? `/search?q=${encodeURIComponent(trimmed)}` : '/search');
  };

  const handleSelectLink = () => {
    setOpen(false);
    if (onNavigate) onNavigate();
  };

  return (
    <div ref={wrapperRef} className={`relative w-full ${className}`}>
      <form
        onSubmit={handleSubmit}
        role="search"
        className="relative flex items-center rounded-full bg-[#FAF7F2] border border-[#EAE4D8] focus-within:border-[#5A6216] focus-within:bg-white focus-within:ring-2 focus-within:ring-[#5A6216]/15 transition-all h-11 p-1"
      >
        <button
          type="submit"
          aria-label="Search flowers"
          className="w-9 h-9 rounded-full bg-[#5A6216] hover:bg-[#484F11] text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer"
        >
          <Search className="w-4 h-4" strokeWidth={2} />
        </button>

        <input
          type="search"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          placeholder="Search 'Holly', 'Girl Pinks', 'Blossom', 'Christmas'..."
          aria-label="Search flowers"
          className="w-full h-full pl-3 pr-9 bg-transparent border-none focus:outline-none text-sm text-[#1F2421] placeholder:text-[#7C807B]"
        />

        {query && (
          <button
            type="button"
            onClick={() => setQuery('')}
            aria-label="Clear search"
            className="absolute right-3 p-1 text-[#7C807B] hover:text-[#1F2421] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </form>

      {open && (
        <div className="absolute left-0 right-0 top-full mt-2 bg-white border border-[#EAE4D8] rounded-2xl shadow-[0_18px_40px_rgba(31,36,33,0.12)] z-50 overflow-hidden animate-fade-up">
          <div className="p-4 space-y-4 max-h-[70vh] overflow-y-auto">
            {(suggestions.categories.length > 0 || suggestions.occasions.length > 0) && (
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#7C807B] mb-2">
                  Quick Collections
                </p>
                <div className="flex flex-wrap gap-2">
                  {[...suggestions.categories, ...suggestions.occasions].map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      onClick={handleSelectLink}
                      className="inline-flex items-center gap-1 px-3 py-1.5 bg-[#FAF7F2] hover:bg-[#F3F4EC] text-xs font-semibold text-[#1F2421] rounded-full transition-colors"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="w-3 h-3 text-[#5A6216]" />
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {suggestions.products.length > 0 && (
              <div className="border-t border-[#F4F0E8] pt-3">
                <ul className="divide-y divide-[#F4F0E8]">
                  {suggestions.products.map((product) => (
                    <li key={product.id}>
                      <Link
                        to={`/product/${product.slug}`}
                        onClick={handleSelectLink}
                        className="flex items-center gap-3 py-2.5 hover:bg-[#FAF7F2] px-2 -mx-2 rounded-xl transition-colors"
                      >
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-12 h-12 rounded-xl object-cover bg-[#FAF7F2] shrink-0"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-bold text-[#1F2421] truncate">
                            {product.name}
                          </p>
                          <p className="text-xs text-[#646865] truncate">
                            {product.shortDescription}
                          </p>
                        </div>
                        <span className="text-sm font-bold text-[#5A6216] tabular-price shrink-0">
                          {formatCad(product.price)}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
