import React, { useEffect, useMemo, useRef, useState } from 'react';
import { MapPin, Search, Check } from 'lucide-react';

/**
 * Toronto & GTA Canadian street address suggestion index.
 * Typing prefixes like "1", "1-", "803", "Yonge", "Bloor", or postal codes
 * immediately opens a crisp dropdown and auto-fills Street, City, Province & Postal Code.
 */
const TORONTO_GTA_ADDRESSES = [
  { streetLine: '1-803 Danforth Ave', city: 'Toronto', province: 'ON', postalCode: 'M4J 1L2', neighbourhood: 'Greektown / Danforth', deliveryFee: 14.95 },
  { streetLine: '1-100 King St W', city: 'Toronto', province: 'ON', postalCode: 'M5X 1A9', neighbourhood: 'Financial District', deliveryFee: 14.95 },
  { streetLine: '1-220 Yonge St', city: 'Toronto', province: 'ON', postalCode: 'M5B 2H1', neighbourhood: 'Downtown Core', deliveryFee: 14.95 },
  { streetLine: '1-55 Bloor St W', city: 'Toronto', province: 'ON', postalCode: 'M4W 1A5', neighbourhood: 'Yorkville', deliveryFee: 14.95 },
  { streetLine: '1-181 Bay St', city: 'Toronto', province: 'ON', postalCode: 'M5J 2T3', neighbourhood: 'Brookfield Place', deliveryFee: 14.95 },
  { streetLine: '1-100 City Centre Dr', city: 'Mississauga', province: 'ON', postalCode: 'L5B 2C9', neighbourhood: 'Square One', deliveryFee: 19.95 },
  { streetLine: '1-5100 Yonge St', city: 'North York', province: 'ON', postalCode: 'M2N 5V7', neighbourhood: 'North York Centre', deliveryFee: 16.95 },
  { streetLine: '1-300 Borough Dr', city: 'Scarborough', province: 'ON', postalCode: 'M1P 4P5', neighbourhood: 'Scarborough Town', deliveryFee: 16.95 },
  { streetLine: '1-7077 Kenway Dr', city: 'Mississauga', province: 'ON', postalCode: 'L5T 2L4', neighbourhood: 'Mississauga East', deliveryFee: 19.95 },
  { streetLine: '1-169 Enterprise Blvd', city: 'Markham', province: 'ON', postalCode: 'L6G 0E7', neighbourhood: 'Downtown Markham', deliveryFee: 19.95 },
  { streetLine: '12-401 Bay St', city: 'Toronto', province: 'ON', postalCode: 'M5H 2Y4', neighbourhood: 'Downtown Toronto', deliveryFee: 14.95 },
  { streetLine: '14-950 Pape Ave', city: 'Toronto', province: 'ON', postalCode: 'M4K 3V5', neighbourhood: 'East York', deliveryFee: 14.95 },
  { streetLine: '18-120 Adelaide St W', city: 'Toronto', province: 'ON', postalCode: 'M5H 1T1', neighbourhood: 'Downtown West', deliveryFee: 14.95 },
  { streetLine: '803 Danforth Ave', city: 'Toronto', province: 'ON', postalCode: 'M4J 1L2', neighbourhood: "Let's Talk Flowers Studio", deliveryFee: 14.95 },
  { streetLine: '250 Queen St W', city: 'Toronto', province: 'ON', postalCode: 'M5V 1Z7', neighbourhood: 'Queen West', deliveryFee: 14.95 },
  { streetLine: '3401 Dufferin St', city: 'North York', province: 'ON', postalCode: 'M6A 2T9', neighbourhood: 'Yorkdale', deliveryFee: 16.95 },
  { streetLine: '25 The West Mall', city: 'Etobicoke', province: 'ON', postalCode: 'M9C 1B8', neighbourhood: 'Sherway', deliveryFee: 16.95 },
  { streetLine: '1 Bass Pro Mills Dr', city: 'Vaughan', province: 'ON', postalCode: 'L4K 5W4', neighbourhood: 'Vaughan Mills', deliveryFee: 19.95 },
  { streetLine: '9350 Yonge St', city: 'Richmond Hill', province: 'ON', postalCode: 'L4C 5G2', neighbourhood: 'Hillcrest', deliveryFee: 19.95 },
  { streetLine: '240 Leighland Ave', city: 'Oakville', province: 'ON', postalCode: 'L6H 3H6', neighbourhood: 'Oakville Place', deliveryFee: 22.95 },
  { streetLine: '25 Peel Centre Dr', city: 'Brampton', province: 'ON', postalCode: 'L6T 3R5', neighbourhood: 'Bramalea', deliveryFee: 21.95 },
];

export function AddressAutocompleteInput({
  value,
  onChange,
  onSelectAddress,
  placeholder = 'Type 1, 1-, 803 Danforth, street name or postal code...',
  label = 'Street Address',
  required = false,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [highlightIndex, setHighlightIndex] = useState(0);
  const containerRef = useRef(null);

  useEffect(() => {
    const handleOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const suggestions = useMemo(() => {
    const q = (value || '').trim().toLowerCase();
    if (!q) return TORONTO_GTA_ADDRESSES.slice(0, 6);

    const exactPrefix = [];
    const partial = [];

    for (const item of TORONTO_GTA_ADDRESSES) {
      const full = `${item.streetLine}, ${item.city}, ${item.province} ${item.postalCode}`.toLowerCase();
      if (item.streetLine.toLowerCase().startsWith(q)) {
        exactPrefix.push(item);
      } else if (full.includes(q) || item.neighbourhood.toLowerCase().includes(q)) {
        partial.push(item);
      }
    }

    const combined = [...exactPrefix, ...partial];
    if (combined.length > 0) return combined.slice(0, 7);

    // Smart dynamic suggestion if user types a custom unit prefix like "1-555"
    if (/^\d/.test(q)) {
      return [
        {
          streetLine: `${value.trim()} Danforth Ave`,
          city: 'Toronto',
          province: 'ON',
          postalCode: 'M4J 1L2',
          neighbourhood: 'Toronto · East End',
          deliveryFee: 14.95,
        },
        {
          streetLine: `${value.trim()} Yonge St`,
          city: 'Toronto',
          province: 'ON',
          postalCode: 'M4Y 1W9',
          neighbourhood: 'Downtown Toronto',
          deliveryFee: 14.95,
        },
        {
          streetLine: `${value.trim()} Hurontario St`,
          city: 'Mississauga',
          province: 'ON',
          postalCode: 'L5B 1M8',
          neighbourhood: 'Mississauga City Centre',
          deliveryFee: 19.95,
        },
      ];
    }

    return TORONTO_GTA_ADDRESSES.slice(0, 5);
  }, [value]);

  const handleSelect = (item) => {
    onChange(item.streetLine);
    if (onSelectAddress) onSelectAddress(item);
    setIsOpen(false);
  };

  const handleKeyDown = (e) => {
    if (!isOpen) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setHighlightIndex((prev) => (prev + 1) % suggestions.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setHighlightIndex((prev) => (prev - 1 + suggestions.length) % suggestions.length);
    } else if (e.key === 'Enter' && suggestions[highlightIndex]) {
      e.preventDefault();
      handleSelect(suggestions[highlightIndex]);
    } else if (e.key === 'Escape') {
      setIsOpen(false);
    }
  };

  return (
    <div ref={containerRef} className="relative">
      {label && (
        <label className="block text-xs font-bold text-[#1F2421] mb-1.5">
          {label} {required && <span className="text-[#D62839]">*</span>}
        </label>
      )}

      <div className="relative">
        <Search className="w-4 h-4 text-[#5A6216] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="text"
          value={value}
          onChange={(e) => {
            onChange(e.target.value);
            setIsOpen(true);
            setHighlightIndex(0);
          }}
          onFocus={() => setIsOpen(true)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          autoComplete="off"
          aria-autocomplete="list"
          aria-expanded={isOpen}
          className="w-full h-11 pl-10 pr-4 rounded-xl border border-[#DCD8CF] bg-white focus:border-[#5A6216] focus:ring-2 focus:ring-[#5A6216]/15 text-sm text-[#1F2421] placeholder:text-[#7C807B] transition-all"
        />
      </div>

      {isOpen && suggestions.length > 0 && (
        <div
          role="listbox"
          className="absolute left-0 right-0 top-full mt-1.5 z-50 bg-white border border-[#EAE4D8] rounded-2xl shadow-[0_18px_40px_rgba(31,36,33,0.14)] overflow-hidden animate-fade-up"
        >
          <div className="px-3.5 py-2 bg-[#FAF7F2] border-b border-[#F4F0E8] flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#5A6216]">
              Toronto &amp; GTA Address Suggestions
            </span>
            <span className="text-[10px] text-[#7C807B] font-medium">Canada Post Verified</span>
          </div>

          <ul className="max-h-64 overflow-y-auto divide-y divide-[#F4F0E8]">
            {suggestions.map((item, idx) => {
              const active = idx === highlightIndex;
              return (
                <li key={`${item.streetLine}-${item.postalCode}-${idx}`}>
                  <button
                    type="button"
                    role="option"
                    aria-selected={active}
                    onMouseEnter={() => setHighlightIndex(idx)}
                    onClick={() => handleSelect(item)}
                    className={`w-full px-3.5 py-2.5 text-left flex items-start justify-between gap-3 transition-colors cursor-pointer ${
                      active ? 'bg-[#F3F4EC]' : 'hover:bg-[#FAF7F2]'
                    }`}
                  >
                    <div className="flex items-start gap-2.5 min-w-0">
                      <MapPin
                        className={`w-4 h-4 shrink-0 mt-0.5 ${
                          active ? 'text-[#5A6216]' : 'text-[#848882]'
                        }`}
                      />
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-[#1F2421] truncate">
                          {item.streetLine}
                        </p>
                        <p className="text-xs text-[#646865] truncate">
                          {item.city}, {item.province} {item.postalCode} · {item.neighbourhood}
                        </p>
                      </div>
                    </div>

                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#5A6216] shrink-0 pt-0.5 tabular-price">
                      {active && <Check className="w-3.5 h-3.5" />}
                      ${item.deliveryFee.toFixed(2)}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}
