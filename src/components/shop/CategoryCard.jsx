import React from 'react';
import { Link } from 'react-router-dom';
import { SafeImage } from '../common/SafeImage';

export function CategoryCard({ item, to }) {
  const target = item.customTo || to;

  return (
    <Link
      to={target}
      className="group block text-center focus-visible:outline-[#5A6216]"
    >
      <div className="relative rounded-2xl overflow-hidden bg-[#FAF7F2] border border-[#EAE4D8] transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-[0_12px_26px_rgba(75,82,16,0.11)] group-hover:border-[#B9BFA0]">
        {item.badge && (
          <span className="absolute top-0 left-1/2 -translate-x-1/2 z-10 bg-[#5A6216] text-white text-[9.5px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-b-lg shadow-xs whitespace-nowrap">
            {item.badge}
          </span>
        )}
        <SafeImage
          src={item.image}
          alt={item.name}
          wrapperClassName="aspect-square w-full"
          className="group-hover:scale-105 transition-transform duration-500 ease-out"
        />
      </div>
      <h3 className="mt-2.5 font-sans text-[13.5px] sm:text-[14.5px] font-bold text-[#1F2421] group-hover:text-[#5A6216] transition-colors leading-snug">
        {item.name}
      </h3>
    </Link>
  );
}

export function OccasionCard({ item, to }) {
  return (
    <Link
      to={to}
      className="group block text-center focus-visible:outline-[#5A6216]"
    >
      <div className="relative rounded-2xl overflow-hidden bg-[#FAF7F2] border border-[#EAE4D8] transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-[0_12px_26px_rgba(75,82,16,0.11)] group-hover:border-[#B9BFA0]">
        {item.badge && (
          <span className="absolute top-0 left-1/2 -translate-x-1/2 z-10 bg-[#5A6216] text-white text-[9.5px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-b-lg shadow-xs whitespace-nowrap">
            {item.badge}
          </span>
        )}
        <SafeImage
          src={item.image}
          alt={item.name}
          wrapperClassName="aspect-square w-full"
          className="group-hover:scale-105 transition-transform duration-500 ease-out"
        />
      </div>
      <h3 className="mt-2.5 font-sans text-[13.5px] sm:text-[14.5px] font-bold text-[#1F2421] group-hover:text-[#5A6216] transition-colors leading-snug">
        {item.name}
      </h3>
    </Link>
  );
}
