import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles } from 'lucide-react';
import { BUSINESS_INFO } from '../../data/siteConfig';

export function AnnouncementBar() {
  return (
    <div className="bg-[#4B5210] text-white text-[11.5px]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 h-8.5 flex items-center justify-center sm:justify-between gap-4">
        <div className="flex items-center gap-2 truncate">
          <Sparkles className="w-3.5 h-3.5 text-[#EAE0B5] shrink-0" />
          <span className="font-medium tracking-wide truncate">
            Christmas Holidays Pre-Orders Now Open · Same-Day Delivery Across Toronto &amp; the GTA
          </span>
          <Link
            to="/seasonal/christmas"
            className="hidden sm:inline-block underline underline-offset-2 text-[#EAE0B5] hover:text-white font-semibold whitespace-nowrap ml-1"
          >
            Shop Christmas
          </Link>
        </div>
        <p className="hidden lg:block text-[#EAE0B5]/90 whitespace-nowrap shrink-0">
          803 Danforth Ave, Toronto · {BUSINESS_INFO.phone}
        </p>
      </div>
    </div>
  );
}
