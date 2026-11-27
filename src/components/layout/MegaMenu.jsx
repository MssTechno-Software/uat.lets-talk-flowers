
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import { SafeImage } from '../common/SafeImage';

export function MegaMenu({ item, onClose }) {
  if (!item || !item.columns) return null;

  return (
    <div
      className="
        hidden lg:block
        absolute left-0 right-0 top-full
        z-40
        animate-mega-menu
      "
    >
      {/* Main Menu Background */}
      <div
        className="
          relative overflow-hidden
          bg-[#FFFCF7]
          border-t border-[#F0E8DC]
          border-b border-[#E9DFD1]
          shadow-[0_22px_55px_rgba(65,52,35,0.13)]
        "
      >
        {/* Soft decorative background */}
        <div className="
          absolute -top-24 -right-16
          w-72 h-72 rounded-full
          bg-[#F8F1EC]/80 blur-3xl
          pointer-events-none
        " />

        <div className="
          absolute -bottom-28 left-[25%]
          w-64 h-64 rounded-full
          bg-[#F4F0E3]/80 blur-3xl
          pointer-events-none
        " />

        {/* Menu Content */}
        <div className="
          relative max-w-[1440px]
          mx-auto px-8 xl:px-12
          py-8 xl:py-9
        ">
          <div className="grid grid-cols-12 gap-9">

            {/* Link Columns */}
            <div
              className={`
                grid gap-8
                ${
                  item.featuredCard
                    ? item.columns.length >= 3
                      ? 'col-span-8 grid-cols-3'
                      : item.columns.length === 2
                      ? 'col-span-8 grid-cols-2'
                      : 'col-span-7 grid-cols-1'
                    : 'col-span-12 grid-cols-3'
                }
              `}
            >
              {item.columns.map((col, idx) => (
                <div
                  key={idx}
                  className="animate-mega-column"
                  style={{
                    animationDelay: `${idx * 90}ms`,
                  }}
                >
                  {/* Column Heading */}
                  <div className="mb-4">
                    <div className="
                      flex items-center gap-2
                      text-[10px]
                      font-bold uppercase
                      tracking-[0.18em]
                      text-[#777B3B]
                    ">
                      <span className="
                        w-5 h-px
                        bg-[#C7A77B]
                      " />

                      {col.heading}
                    </div>
                  </div>

                  {/* Links */}
                  <ul className="space-y-1.5">
                    {col.links.map((link) => (
                      <li key={link.to}>
                        <Link
                          to={link.to}
                          onClick={onClose}
                          className="
                            group/link
                            flex items-center justify-between
                            gap-3
                            rounded-lg
                            px-3 py-2.5
                            text-[13px]
                            font-medium
                            text-[#45483A]
                            hover:text-[#55550D]
                            hover:bg-[#F5F1E8]
                            transition-all duration-300
                          "
                        >
                          <span className="
                            flex items-center gap-2.5
                          ">
                            <span className="
                              w-1.5 h-1.5
                              rounded-full
                              bg-[#D7C5A9]
                              group-hover/link:bg-[#B8324A]
                              group-hover/link:scale-125
                              transition-all duration-300
                            " />

                            {link.label}
                          </span>

                          <span className="
                            flex items-center gap-2
                          ">
                            {link.badge && (
                              <span className="
                                px-2 py-1
                                rounded-full
                                bg-[#F8EDEB]
                                text-[#B8324A]
                                text-[9px]
                                font-bold
                                uppercase
                                tracking-wide
                              ">
                                {link.badge}
                              </span>
                            )}

                            <ArrowRight className="
                              w-3.5 h-3.5
                              opacity-0 -translate-x-1
                              group-hover/link:opacity-100
                              group-hover/link:translate-x-0
                              transition-all duration-300
                              text-[#777B3B]
                            " />
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Featured Card */}
            {item.featuredCard && (
              <div className="col-span-4 animate-mega-featured">
                <Link
                  to={item.featuredCard.to}
                  onClick={onClose}
                  className="
                    group block h-full
                    rounded-[20px]
                    overflow-hidden
                    bg-[#F8F1EC]
                    border border-[#EADFD2]
                    hover:border-[#C9B18D]
                    shadow-[0_5px_18px_rgba(65,52,35,0.04)]
                    hover:shadow-[0_12px_28px_rgba(65,52,35,0.11)]
                    transition-all duration-500
                  "
                >
                  {/* Image */}
                  <div className="
                    relative overflow-hidden
                    aspect-[16/8]
                    bg-[#EFE7DC]
                  ">
                    <SafeImage
                      src={item.featuredCard.image}
                      alt={item.featuredCard.title}
                      wrapperClassName="w-full h-full"
                      className="
                        w-full h-full
                        object-cover
                        transition-transform
                        duration-700
                        ease-out
                        group-hover:scale-105
                      "
                    />

                    <div className="
                      absolute inset-0
                      bg-gradient-to-t
                      from-[#30291F]/35
                      via-transparent
                      to-transparent
                    " />

                    <span className="
                      absolute top-3 left-3
                      inline-flex items-center gap-1.5
                      px-3 py-1.5
                      rounded-full
                      bg-[#FFFCF7]/90
                      backdrop-blur-sm
                      text-[9px]
                      font-bold uppercase
                      tracking-[0.13em]
                      text-[#5A6216]
                    ">
                      <Sparkles className="w-3 h-3" />
                      Featured Collection
                    </span>
                  </div>

                  {/* Card Content */}
                  <div className="p-5">
                    <h3 className="
                      font-heading
                      text-[17px]
                      font-bold
                      text-[#45452D]
                      group-hover:text-[#777B3B]
                      transition-colors duration-300
                    ">
                      {item.featuredCard.title}
                    </h3>

                    <p className="
                      mt-1.5
                      text-[12px]
                      leading-relaxed
                      text-[#77766D]
                      line-clamp-2
                    ">
                      {item.featuredCard.subtitle}
                    </p>

                    <div className="
                      mt-4 pt-3
                      border-t border-[#E9DDCE]
                      flex items-center justify-between
                    ">
                      <span className="
                        text-[11px]
                        font-bold
                        uppercase
                        tracking-[0.12em]
                        text-[#5A6216]
                      ">
                        {item.featuredCard.cta}
                      </span>

                      <span className="
                        flex items-center justify-center
                        w-8 h-8
                        rounded-full
                        bg-[#5A6216]
                        text-white
                        group-hover:bg-[#B8324A]
                        group-hover:translate-x-1
                        transition-all duration-300
                      ">
                        <ArrowRight className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </Link>
              </div>
            )}

          </div>
        </div>

        {/* Bottom decorative accent */}
        <div className="
          h-[2px] w-full
          bg-gradient-to-r
          from-transparent
          via-[#D8C5A8]
          to-transparent
        " />
      </div>

      {/* Animation Styles */}
      <style>{`
        @keyframes megaMenuReveal {
          from {
            opacity: 0;
            transform: translateY(12px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes megaColumnReveal {
          from {
            opacity: 0;
            transform: translateY(9px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes megaFeaturedReveal {
          from {
            opacity: 0;
            transform: translateX(12px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        .animate-mega-menu {
          animation: megaMenuReveal 280ms ease-out both;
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
          .animate-mega-featured {
            animation: none;
          }
        }
      `}</style>
    </div>
  );
}
