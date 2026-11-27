import React from 'react';
import logo from '../../assets/images/lets-talk-flowers-logo.png';

export function BrandLogo({ compact = false }) {
  return (
    <span className="inline-flex shrink-0 items-center">
      <img
        src={logo}
        alt="Let's Talk Flowers"
        draggable="false"
        className={`
          block shrink-0 object-contain object-left
          ${compact
            ? 'h-[54px] w-[150px]'
            : 'h-[68px] w-[205px] sm:h-[76px] sm:w-[225px] lg:h-[82px] lg:w-[245px]'
          }
        `}
      />
    </span>
  );
}
