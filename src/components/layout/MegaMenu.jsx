import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Flower2, Truck, Heart } from 'lucide-react';
import { SafeImage } from '../common/SafeImage';

export function MegaMenu({ item, onClose }) {
  if (!item || !item.columns) return null;

  const colCount = item.columns.length;
  const hasFeatured = Boolean(item.featuredCard);

  const gridCols =
    colCount >= 3 ? 'grid-cols-3' : colCount === 2 ? 'grid-cols-2' : 'grid-cols-1';

  return (
    <div className="hidden lg:block absolute left-0 right-0 top-full z-40">
      {/* Invisible hover bridge: mouse gap lo menu close kakunda */}
      <div className="h-3 w-full" aria-hidden="true" />

      <div className="max-w-[1320px] mx-auto px-6 xl:px-10 animate-mega-menu">
        <div
          className="
            relative overflow-hidden
            rounded-[26px]
            bg-[#FFFCF7]
            border border-[#E9DFD1]
            shadow-[0_28px_70px_rgba(65,52,35,0.16),0_6px_18px_rgba(65,52,35,0.06)]
          "
        >
          {/* Top accent line */}
          <div className="h-[3px] w-full bg-gradient-to-r from-[#5A6216] via-[#C9A55B] to-[#B8324A]" />

          {/* Soft background glows */}
          <div className="absolute -top-24 -right-16 w-72 h-72 rounded-full bg-[#F8F1EC]/90 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-28 left-[25%] w-64 h-64 rounded-full bg-[#F1EFD9]/80 blur-3xl pointer-events-none" />

          <div className="relative px-8 xl:px-10 pt-6 pb-5">
            {/* Header strip */}
            <div className="flex items-center justify-between pb-4 mb-6 border-b border-[#EFE5D6]">
              <div className="flex items-center gap-3">
                <span className="flex items-center justify-center w-9 h-9 rounded-full bg-[#F1EFD9] text-[#5A6216]">
                  <Flower2 className="w-4.5 h-4.5" />
                </span>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#B8324A]">
                    Explore
                  </p>
                  <h2 className="font-heading text-[18px] font-bold text-[#45452D] leading-tight">
                    {item.label || item.title || 'Our Collections'}
                  </h2>
                </div>
              </div>

              {item.to && (
                <Link
                  to={item.to}
                  onClick={onClose}
                  className="
                    group/all inline-flex items-center gap-2
                    px-4 py-2 rounded-full
                    border border-[#E3D6C2]
                    text-[11px] font-bold uppercase tracking-[0.14em]
                    text-[#5A6216]
                    hover:bg-[#5A6216] hover:text-white hover:border-[#5A6216]
                    transition-all duration-300
                  "
                >
                  View All
                  <ArrowRight className="w-3.5 h-3.5 group-hover/all:translate-x-0.5 transition-transform" />
                </Link>
              )}
            </div>

            {/* Body */}
            <div className="grid grid-cols-12 gap-8 xl:gap-10">
              {/* Link columns */}
              <div
                className={`grid gap-x-8 gap-y-6 ${gridCols} ${
                  hasFeatured ? 'col-span-8' : 'col-span-12'
                }`}
              >
                {item.columns.map((col, idx) => (
                  <div
                    key={idx}
                    className="animate-mega-column"
                    style={{ animationDelay: `${idx * 90}ms` }}
                  >
                    {/* Column heading */}
                    <div className="mb-3 pb-3 border-b border-dashed border-[#E6D9C5]">
                      <div className="flex items-center gap-2.5">
                        <span className="font-heading text-[13px] italic text-[#C9A55B]">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#777B3B]">
                          {col.heading}
                        </span>
                      </div>
                    </div>

                    {/* Links */}
                    <ul className="space-y-0.5">
                      {col.links.map((link) => (
                        <li key={link.to}>
                          <Link
                            to={link.to}
                            onClick={onClose}
                            className="
                              group/link flex items-center justify-between gap-3
                              rounded-xl px-3 py-2.5
                              text-[13px] font-medium text-[#45483A]
                              hover:text-[#55550D] hover:bg-[#F5F1E8]
                              transition-all duration-300
                            "
                          >
                            <span className="flex items-center gap-2.5">
                              <span
                                className="
                                  w-1.5 h-1.5 rounded-full bg-[#D7C5A9]
                                  group-hover/link:bg-[#B8324A]
                                  group-hover/link:scale-125
                                  transition-all duration-300
                                "
                              />
                              {link.label}
                            </span>

                            <span className="flex items-center gap-2">
                              {link.badge && (
                                <span className="px-2 py-0.5 rounded-full bg-[#F8EDEB] text-[#B8324A] text-[9px] font-bold uppercase tracking-wide">
                                  {link.badge}
                                </span>
                              )}
                              <ArrowRight
                                className="
                                  w-3.5 h-3.5 text-[#777B3B]
                                  opacity-0 -translate-x-1
                                  group-hover/link:opacity-100
                                  group-hover/link:translate-x-0
                                  transition-all duration-300
                                "
                              />
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {/* Featured card (full image overlay) */}
              {hasFeatured && (
                <div className="col-span-4 animate-mega-featured">
                  <Link
                    to={item.featuredCard.to}
                    onClick={onClose}
                    className="
                      group relative block h-full min-h-[290px]
                      rounded-[22px] overflow-hidden
                      bg-[#EFE7DC]
                      shadow-[0_8px_24px_rgba(65,52,35,0.10)]
                      hover:shadow-[0_16px_36px_rgba(65,52,35,0.18)]
                      transition-shadow duration-500
                    "
                  >
                    <SafeImage
                      src={item.featuredCard.image}
                      alt={item.featuredCard.title}
                      wrapperClassName="absolute inset-0 w-full h-full"
                      className="
                        w-full h-full object-cover
                        transition-transform duration-700 ease-out
                        group-hover:scale-105
                      "
                    />

                    {/* Gradient overlay for readable text */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#241D14]/85 via-[#241D14]/25 to-transparent" />

                    {/* Inner border frame */}
                    <div className="absolute inset-2.5 rounded-[16px] border border-white/25 pointer-events-none" />

                    {/* Badge */}
                    <span
                      className="
                        absolute top-5 left-5
                        inline-flex items-center gap-1.5
                        px-3 py-1.5 rounded-full
                        bg-[#FFFCF7]/90 backdrop-blur-sm
                        text-[9px] font-bold uppercase tracking-[0.13em]
                        text-[#5A6216]
                      "
                    >
                      <Sparkles className="w-3 h-3" />
                      Featured Collection
                    </span>

                    {/* Content */}
                    <div className="absolute left-0 right-0 bottom-0 p-6">
                      <h3 className="font-heading text-[20px] font-bold text-white leading-snug">
                        {item.featuredCard.title}
                      </h3>
                      <p className="mt-1.5 text-[12px] leading-relaxed text-white/80 line-clamp-2">
                        {item.featuredCard.subtitle}
                      </p>

                      <div className="mt-4 flex items-center justify-between">
                        <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#F4E2A8]">
                          {item.featuredCard.cta}
                        </span>
                        <span
                          className="
                            flex items-center justify-center w-9 h-9 rounded-full
                            bg-white text-[#5A6216]
                            group-hover:bg-[#B8324A] group-hover:text-white
                            group-hover:translate-x-1
                            transition-all duration-300
                          "
                        >
                          <ArrowRight className="w-4 h-4" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </div>
              )}
            </div>

            {/* Bottom trust strip */}
            <div className="mt-6 pt-4 border-t border-[#EFE5D6] flex items-center justify-center gap-6 xl:gap-10 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#8A7F6F]">
              <span className="flex items-center gap-2">
                <Flower2 className="w-3.5 h-3.5 text-[#777B3B]" /> Freshly Handcrafted
              </span>
              <span className="w-1 h-1 rounded-full bg-[#D7C5A9]" />
              <span className="flex items-center gap-2">
                <Truck className="w-3.5 h-3.5 text-[#777B3B]" /> Careful Delivery
              </span>
              <span className="w-1 h-1 rounded-full bg-[#D7C5A9]" />
              <span className="flex items-center gap-2">
                <Heart className="w-3.5 h-3.5 text-[#B8324A]" /> Made With Love
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Animation styles */}
      <style>{`
        @keyframes megaMenuReveal {
          from { opacity: 0; transform: translateY(10px) scale(0.99); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes megaColumnReveal {
          from { opacity: 0; transform: translateY(9px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes megaFeaturedReveal {
          from { opacity: 0; transform: translateX(14px); }
          to   { opacity: 1; transform: translateX(0); }
        }

        .animate-mega-menu {
          animation: megaMenuReveal 300ms cubic-bezier(0.22, 1, 0.36, 1) both;
          transform-origin: top center;
        }
        .animate-mega-column {
          animation: megaColumnReveal 420ms ease-out both;
        }
        .animate-mega-featured {
          animation: megaFeaturedReveal 450ms ease-out both;
        }

        @media (prefers-reduced-motion: reduce) {
          .animate-mega-menu,
          .animate-mega-column,
          .animate-mega-featured { animation: none; }
        }
      `}</style>
    </div>
  );
}