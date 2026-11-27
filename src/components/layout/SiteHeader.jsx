import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

import {
  Briefcase,
  ChevronDown,
  Heart,
  Menu,
  Search,
  ShoppingBag,
  Sparkles,
  User,
} from 'lucide-react';

import { MAIN_NAV_ITEMS } from '../../data/navigation';
import { useStore } from '../../context/StoreContext';
import { BrandLogo } from '../common/BrandLogo';
import { SearchBar } from './SearchBar';
import { MegaMenu } from './MegaMenu';
import { MobileNavigation } from './MobileNavigation';
import { DeliveryLocationModal } from './DeliveryLocationModal';

// Brand palette inspired by the supplied Let's Talk Flowers logo:
// deep olive + floral rose + soft blush + warm ivory.

function CanadaFlagIcon() {
  return (
    <svg
      width="20"
      height="14"
      viewBox="0 0 24 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="rounded-[2px] shrink-0"
    >
      <rect width="24" height="16" fill="#FFFFFF" />
      <rect width="6" height="16" fill="#D52B1E" />
      <rect x="18" width="6" height="16" fill="#D52B1E" />
      <path
        d="M12 3.2L12.8 5.6L14.5 5L13.7 7.4L15.4 8L14.8 9L15.5 9.8L13.3 9.7L13.6 11.1L12.4 10.9V13H11.6V10.9L10.4 11.1L10.7 9.7L8.5 9.8L9.2 9L8.6 8L10.3 7.4L9.5 5L11.2 5.6L12 3.2Z"
        fill="#D52B1E"
      />
    </svg>
  );
}

export function SiteHeader() {
  const {
    deliveryLocation,
    cartCount,
    wishlistIds,
    headerWishlistRef,
    headerCartRef,
    wishlistBump,
    cartBump,
  } = useStore();

  const location = useLocation();

  const [activeMenuId, setActiveMenuId] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [locationModalOpen, setLocationModalOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

  const headerRef = useRef(null);
  const hoverTimeoutRef = useRef(null);

  useEffect(() => {
    setActiveMenuId(null);
    setMobileOpen(false);
    setMobileSearchOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    function handleOutside(event) {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setActiveMenuId(null);
      }
    }

    function handleEsc(event) {
      if (event.key === 'Escape') {
        setActiveMenuId(null);
      }
    }

    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);

    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);

      if (hoverTimeoutRef.current) {
        window.clearTimeout(hoverTimeoutRef.current);
      }
    };
  }, []);

  const handleMouseEnter = (id, hasDropdown) => {
    if (hoverTimeoutRef.current) {
      window.clearTimeout(hoverTimeoutRef.current);
    }

    setActiveMenuId(hasDropdown ? id : null);
  };

  const handleMouseLeaveHeader = () => {
    hoverTimeoutRef.current = window.setTimeout(() => {
      setActiveMenuId(null);
    }, 160);
  };

  const activeNavItem =
    MAIN_NAV_ITEMS.find((item) => item.id === activeMenuId) || null;

  const shortCity = deliveryLocation?.city?.split(' ')[0] || 'Toronto';

  const iconButtonBase =
    'relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FFFEFC] transition-all duration-200';

  return (
    <>
      <header
        ref={headerRef}
        onMouseLeave={handleMouseLeaveHeader}
        className="
          sticky top-0 z-40 w-full
          bg-[#FFFCF7]/95
          backdrop-blur-xl
          shadow-[0_5px_24px_rgba(72,57,35,0.07)]
        "
      >
        {/* TOP ROW: BRAND, LOCATION, SEARCH AND ACTIONS */}
        <div className="w-full px-4 sm:px-6 xl:px-8">
          <div className="flex min-h-[76px] items-center justify-between gap-3 lg:min-h-[88px] lg:gap-5">
            {/* LEFT: MOBILE MENU, LOGO AND LOCATION */}
            <div className="flex min-w-0 shrink-0 items-center gap-3 lg:gap-5">
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Open menu"
                className="
                  -ml-1 flex h-10 w-10 shrink-0 items-center justify-center
                  rounded-full text-[#48490B] transition-colors
                  hover:bg-[#F1EBDD] lg:hidden
                "
              >
                <Menu className="h-5 w-5" />
              </button>

              <Link
                to="/"
                aria-label="Let's Talk Flowers Home"
                className="flex shrink-0 items-center"
              >
                <BrandLogo compact={false} />
              </Link>

              <button
                type="button"
                onClick={() => setLocationModalOpen(true)}
                className="
                  hidden h-10 shrink-0 items-center gap-2 rounded-full
                  border border-[#E9DED2] bg-[#F8F2EC] px-3.5
                  text-sm font-medium text-[#383A27] transition-colors
                  hover:border-[#D9C7B7] hover:bg-[#F3EAE2] md:inline-flex
                "
              >
                <CanadaFlagIcon />
                <span className="max-w-[105px] truncate">{shortCity}</span>
                <ChevronDown className="h-3.5 w-3.5 shrink-0 text-[#55550D]" />
              </button>
            </div>

            {/* CENTER: DESKTOP SEARCH */}
            <div className="mx-auto hidden min-w-[220px] max-w-[620px] flex-1 lg:block">
              <SearchBar />
            </div>

            {/* RIGHT: HEADER ACTIONS */}
            <div className="flex shrink-0 items-center justify-end gap-2 lg:gap-2.5">
              <Link
                to="/quote"
                className="
                  hidden h-10 shrink-0 items-center justify-center gap-2
                  rounded-full border border-[#E9DED2] bg-[#FFFEFC] px-4
                  text-xs font-semibold text-[#41412C] transition-all
                  hover:border-[#B9A96B] hover:bg-[#F7F0E6]
                  hover:text-[#55550D] xl:inline-flex
                "
              >
                <Briefcase className="h-4 w-4 text-[#55550D]" />
                <span>Events &amp; Quote</span>
              </Link>

              <button
                type="button"
                onClick={() => setMobileSearchOpen((prev) => !prev)}
                aria-label="Search flowers"
                className={`
                  ${iconButtonBase}
                  border border-[#E9DED2] text-[#55550D]
                  hover:border-[#CFC49E] hover:bg-[#F5F0E6]
                  lg:hidden
                `}
              >
                <Search className="h-4 w-4" />
              </button>

              <Link
                ref={headerWishlistRef}
                to="/wishlist"
                aria-label="Wishlist"
                className={`
                  ${iconButtonBase} border
                  ${
                    wishlistBump
                      ? 'animate-wishlist-bump border-[#C85A68] bg-[#FCEBED] text-[#B8324A]'
                      : 'border-[#E9DED2] text-[#B8324A] hover:border-[#D9A0A7] hover:bg-[#FCEBED]'
                  }
                `}
              >
                <Heart
                  className={`
                    h-[19px] w-[19px] transition-transform
                    ${wishlistIds.length > 0 ? 'fill-[#B8324A]/15 text-[#B8324A]' : ''}
                  `}
                  strokeWidth={1.8}
                />
                {wishlistIds.length > 0 && (
                  <span className="
                    absolute -right-1 -top-1 flex h-[19px] min-w-[19px]
                    items-center justify-center rounded-full bg-[#B8324A]
                    px-1 text-[10px] font-bold text-white shadow-sm
                  ">
                    {wishlistIds.length}
                  </span>
                )}
              </Link>

              <Link
                ref={headerCartRef}
                to="/cart"
                aria-label="Shopping Bag"
                className={`
                  ${iconButtonBase} border
                  ${
                    cartBump
                      ? 'animate-icon-bump border-[#77783B] bg-[#F0F0E4] text-[#55550D]'
                      : 'border-[#E9DED2] text-[#55550D] hover:border-[#B9B58A] hover:bg-[#F3F1E7]'
                  }
                `}
              >
                <ShoppingBag className="h-[19px] w-[19px]" strokeWidth={1.8} />
                {cartCount > 0 && (
                  <span className="
                    absolute -right-1 -top-1 flex h-[19px] min-w-[19px]
                    items-center justify-center rounded-full bg-[#62651B]
                    px-1 text-[10px] font-bold text-white shadow-sm
                  ">
                    {cartCount}
                  </span>
                )}
              </Link>

              <Link
                to="/account"
                aria-label="Account"
                className={`
                  ${iconButtonBase}
                  hidden border border-[#E9DED2] text-[#55550D]
                  hover:border-[#B9B58A] hover:bg-[#F3F1E7] hover:text-[#41420A]
                  sm:flex
                `}
              >
                <User className="h-[19px] w-[19px]" strokeWidth={1.8} />
              </Link>
            </div>
          </div>

          {mobileSearchOpen && (
            <div className="pb-3 lg:hidden">
              <SearchBar onNavigate={() => setMobileSearchOpen(false)} />
            </div>
          )}
        </div>

        {/* MAIN NAVIGATION: NO DIVIDER LINES OR UNDERLINES */}
        <nav aria-label="Main navigation" className="hidden bg-transparent lg:block">
          <div className="
            flex h-[52px] w-full items-center justify-between gap-5
            px-6 xl:px-8
          ">
            <ul className="flex flex-1 items-center justify-between gap-3 xl:gap-5">
              {MAIN_NAV_ITEMS.map((item) => {
                const isOpen = activeMenuId === item.id;
                const isCurrent =
                  location.pathname === item.to ||
                  (item.to !== '/' && location.pathname.startsWith(`${item.to}/`));

                const activeStyle = isOpen || isCurrent;

                if (!item.hasDropdown) {
                  return (
                    <li
                      key={item.id}
                      onMouseEnter={() => handleMouseEnter(item.id, false)}
                    >
                      <Link
                        to={item.to}
                        className={`
                          inline-flex h-9 items-center rounded-full px-3
                          text-[13.5px] font-semibold whitespace-nowrap
                          transition-all duration-200
                          ${
                            isCurrent
                              ? 'bg-[#F0EBDD] text-[#4C4D0B]'
                              : 'text-[#383A30] hover:bg-[#F5EEE6] hover:text-[#55550D]'
                          }
                        `}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                }

                return (
                  <li
                    key={item.id}
                    onMouseEnter={() => handleMouseEnter(item.id, true)}
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setActiveMenuId((prev) => (prev === item.id ? null : item.id))
                      }
                      aria-expanded={isOpen}
                      className={`
                        inline-flex h-9 items-center gap-1.5 rounded-full
                        px-3 text-[13.5px] font-semibold whitespace-nowrap
                        transition-all duration-200
                        ${
                          activeStyle
                            ? 'bg-[#F0EBDD] text-[#4C4D0B]'
                            : item.isFeaturedHoliday
                              ? 'text-[#B8324A] hover:bg-[#FCEBED]'
                              : 'text-[#383A30] hover:bg-[#F5EEE6] hover:text-[#55550D]'
                        }
                      `}
                    >
                      {item.isFeaturedHoliday && (
                        <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#B8324A]" />
                      )}

                      <span>{item.label}</span>

                      <ChevronDown
                        className={`
                          h-3.5 w-3.5 transition-transform duration-200
                          ${isOpen ? 'rotate-180 text-[#55550D]' : 'text-[#888675]'}
                        `}
                      />
                    </button>
                  </li>
                );
              })}
            </ul>

            <Link
              to="/gift-cards"
              className="
                hidden shrink-0 items-center rounded-full px-3 py-2
                text-xs font-bold text-[#55550D] transition-colors
                hover:bg-[#F0EBDD] hover:text-[#41420A]
                xl:inline-flex
              "
            >
              Floral Gift Cards <span className="ml-1">→</span>
            </Link>
          </div>
        </nav>

        {activeNavItem && (
          <div
            onMouseEnter={() => {
              if (hoverTimeoutRef.current) {
                window.clearTimeout(hoverTimeoutRef.current);
              }
            }}
          >
            <MegaMenu
              item={activeNavItem}
              onClose={() => setActiveMenuId(null)}
            />
          </div>
        )}
      </header>

      <MobileNavigation
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        onOpenLocationModal={() => setLocationModalOpen(true)}
      />

      <DeliveryLocationModal
        open={locationModalOpen}
        onClose={() => setLocationModalOpen(false)}
      />
    </>
  );
}
