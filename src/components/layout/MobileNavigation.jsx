import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, MapPin, Phone, X, Briefcase, Heart, User } from 'lucide-react';
import { MAIN_NAV_ITEMS } from '../../data/navigation';
import { BUSINESS_INFO } from '../../data/siteConfig';
import { useStore } from '../../context/StoreContext';
import { BrandLogo } from '../common/BrandLogo';
import { SearchBar } from './SearchBar';

export function MobileNavigation({ open, onClose, onOpenLocationModal }) {
  const { deliveryLocation, wishlistIds } = useStore();
  const [expandedId, setExpandedId] = useState(null);

  if (!open) return null;

  const toggleGroup = (id) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="fixed inset-0 z-50 lg:hidden flex" role="dialog" aria-modal="true" aria-label="Mobile menu">
      <div className="fixed inset-0 bg-[#1F2421]/45 backdrop-blur-xs" onClick={onClose} aria-hidden="true" />
      <div className="relative z-10 w-full max-w-sm bg-white h-full flex flex-col shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between px-4 h-16 border-b border-[#EAE4D8] bg-[#FAF7F2]">
          <Link to="/" onClick={onClose}>
            <BrandLogo compact />
          </Link>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="w-10 h-10 flex items-center justify-center rounded-full text-[#1F2421] hover:bg-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 border-b border-[#EAE4D8] space-y-3">
          <SearchBar onNavigate={onClose} />
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenLocationModal();
            }}
            className="w-full flex items-center justify-between gap-2 text-xs text-[#1F2421] bg-[#FAF7F2] px-3.5 py-2.5 rounded-full border border-[#EAE4D8] cursor-pointer"
          >
            <span className="flex items-center gap-2 truncate">
              <MapPin className="w-3.5 h-3.5 text-[#5A6216] shrink-0" />
              <span className="truncate font-semibold">{deliveryLocation.city}</span>
            </span>
            <span className="text-[#5A6216] font-bold shrink-0">{deliveryLocation.postalCode}</span>
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-4 py-3 divide-y divide-[#F4F0E8]" aria-label="Mobile navigation">
          {MAIN_NAV_ITEMS.map((item) => {
            const isOpen = expandedId === item.id;

            if (!item.hasDropdown) {
              return (
                <div key={item.id} className="py-1">
                  <Link
                    to={item.to}
                    onClick={onClose}
                    className="flex items-center justify-between min-h-[44px] text-[15px] font-semibold text-[#1F2421] hover:text-[#5A6216]"
                  >
                    <span>{item.label}</span>
                  </Link>
                </div>
              );
            }

            return (
              <div key={item.id} className="py-1">
                <button
                  type="button"
                  onClick={() => toggleGroup(item.id)}
                  aria-expanded={isOpen}
                  className={`w-full flex items-center justify-between min-h-[44px] text-[15px] font-semibold cursor-pointer ${
                    item.isFeaturedHoliday ? 'text-[#5A6216]' : 'text-[#1F2421]'
                  }`}
                >
                  <span>{item.label}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#5A6216] transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && item.columns && (
                  <div className="pb-3 pl-3 space-y-4">
                    {item.columns.map((col, idx) => (
                      <div key={idx} className="space-y-1.5">
                        <p className="text-[11px] font-bold uppercase tracking-wider text-[#5A6216]">
                          {col.heading}
                        </p>
                        <ul className="space-y-1">
                          {col.links.map((link) => (
                            <li key={link.to}>
                              <Link
                                to={link.to}
                                onClick={onClose}
                                className="block py-1.5 text-sm text-[#646865] hover:text-[#5A6216]"
                              >
                                {link.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        <div className="p-4 border-t border-[#EAE4D8] bg-[#FAF7F2] space-y-2.5 text-sm">
          <div className="grid grid-cols-3 gap-2">
            <Link
              to="/quote"
              onClick={onClose}
              className="flex flex-col items-center justify-center gap-1 py-2.5 bg-white rounded-xl border border-[#EAE4D8] text-xs font-medium text-[#1F2421]"
            >
              <Briefcase className="w-4 h-4 text-[#5A6216]" />
              <span>Quote</span>
            </Link>
            <Link
              to="/wishlist"
              onClick={onClose}
              className="flex flex-col items-center justify-center gap-1 py-2.5 bg-white rounded-xl border border-[#EAE4D8] text-xs font-medium text-[#1F2421]"
            >
              <Heart className="w-4 h-4 text-[#5A6216]" />
              <span>Wishlist ({wishlistIds.length})</span>
            </Link>
            <Link
              to="/account"
              onClick={onClose}
              className="flex flex-col items-center justify-center gap-1 py-2.5 bg-white rounded-xl border border-[#EAE4D8] text-xs font-medium text-[#1F2421]"
            >
              <User className="w-4 h-4 text-[#5A6216]" />
              <span>Account</span>
            </Link>
          </div>
          <a
            href={BUSINESS_INFO.phoneHref}
            className="flex items-center justify-center gap-2 text-xs text-[#5A6216] font-bold pt-1"
          >
            <Phone className="w-3.5 h-3.5" />
            <span>{BUSINESS_INFO.phone} · CAD ($)</span>
          </a>
        </div>
      </div>
    </div>
  );
}
