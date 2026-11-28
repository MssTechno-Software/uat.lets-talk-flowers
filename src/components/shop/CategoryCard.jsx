
import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { SafeImage } from '../common/SafeImage';

// =====================================================
// CHRISTMAS CARD THEME
// CategoryCard -> Gift box design
// OccasionCard -> Hanging Christmas bauble
// Responsive for 100%, 110%, desktop, tablet and mobile
// =====================================================

const STYLE_ID = 'xmas-card-styles';

const XMAS_CSS = `
  @keyframes xmasSway {
    0%, 100% { transform: rotate(-3.5deg); }
    50% { transform: rotate(3.5deg); }
  }

  @keyframes xmasTwinkle {
    0%, 100% {
      opacity: 0.2;
      transform: scale(0.7);
    }
    50% {
      opacity: 1;
      transform: scale(1.15);
    }
  }

  .xmas-bauble {
    transform-origin: 50% 0%;
  }

  .group:hover .xmas-bauble {
    animation: xmasSway 1.8s ease-in-out infinite;
  }

  .xmas-spark {
    opacity: 0;
    transition: opacity 0.3s ease;
  }

  .group:hover .xmas-spark {
    opacity: 1;
    animation: xmasTwinkle 1.4s ease-in-out infinite;
  }

  .xmas-candy {
    background: repeating-linear-gradient(
      -45deg,
      #C62832 0 4px,
      #FFFFFF 4px 8px
    );
  }

  @media (prefers-reduced-motion: reduce) {
    .group:hover .xmas-bauble,
    .group:hover .xmas-spark {
      animation: none !important;
    }
  }
`;

function useXmasStyles() {
  useEffect(() => {
    if (typeof document === 'undefined') return;

    if (document.getElementById(STYLE_ID)) return;

    const el = document.createElement('style');
    el.id = STYLE_ID;
    el.textContent = XMAS_CSS;

    document.head.appendChild(el);
  }, []);
}

// =====================================================
// SNOW CAP
// =====================================================

function SnowCap() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 200 20"
      preserveAspectRatio="none"
      className="absolute top-0 left-0 z-[5] w-full h-[11px] sm:h-[14px] pointer-events-none"
      style={{
        filter: 'drop-shadow(0 1px 1px rgba(90,110,140,0.35))',
      }}
    >
      <path
        d="M0 0 H200 V8 C190 8 188 16 178 14 C168 12 168 6 156 8 C146 10 142 18 130 15 C118 12 120 6 106 8 C94 10 92 17 80 14 C68 11 70 6 58 8 C46 10 44 16 32 14 C20 12 20 7 10 8 C4 9 2 12 0 12 Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

// =====================================================
// RED BOW
// =====================================================

function Bow() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 40 32"
      className="absolute -top-2.5 -right-2 z-[12] w-[28px] sm:w-[32px] lg:w-[36px] pointer-events-none drop-shadow-[0_2px_2px_rgba(80,20,20,0.25)]"
    >
      <path d="M18 20 L11 31 L18 27.5 Z" fill="#A91F29" />
      <path d="M22 20 L29 31 L22 27.5 Z" fill="#A91F29" />

      <path
        d="M20 18 C8 3 0 10 4 18 C8 26 16 22 20 18 Z"
        fill="#C62832"
      />

      <path
        d="M20 18 C32 3 40 10 36 18 C32 26 24 22 20 18 Z"
        fill="#C62832"
      />

      <path
        d="M13 12 C9 12 7 15 8 18"
        stroke="#E4606A"
        strokeWidth="1.2"
        fill="none"
        strokeLinecap="round"
      />

      <path
        d="M27 12 C31 12 33 15 32 18"
        stroke="#E4606A"
        strokeWidth="1.2"
        fill="none"
        strokeLinecap="round"
      />

      <circle cx="20" cy="18" r="4" fill="#8F1822" />
      <circle cx="19" cy="17" r="1.2" fill="#E4606A" />
    </svg>
  );
}

// =====================================================
// CHRISTMAS SPARKLES
// =====================================================

function Sparkles() {
  return (
    <>
      <span
        aria-hidden="true"
        className="xmas-spark absolute top-[22%] left-[12%] z-[6] text-[13px] text-white drop-shadow-[0_0_4px_rgba(255,214,120,0.95)] pointer-events-none"
      >
        ✦
      </span>

      <span
        aria-hidden="true"
        className="xmas-spark absolute top-[48%] right-[10%] z-[6] text-[10px] text-white drop-shadow-[0_0_4px_rgba(255,214,120,0.95)] pointer-events-none"
        style={{ animationDelay: '0.45s' }}
      >
        ✦
      </span>

      <span
        aria-hidden="true"
        className="xmas-spark absolute bottom-[18%] left-[30%] z-[6] text-[11px] text-white drop-shadow-[0_0_4px_rgba(255,214,120,0.95)] pointer-events-none"
        style={{ animationDelay: '0.9s' }}
      >
        ✦
      </span>
    </>
  );
}

// =====================================================
// GIFT TAG
// =====================================================

function TagBadge({ children }) {
  return (
    <span
      className="
        absolute top-0 left-1/2 -translate-x-1/2 z-[10]
        flex items-center gap-1
        bg-[#B3202A] text-white
        text-[9px] sm:text-[9.5px]
        font-bold uppercase tracking-wider
        px-2.5 pt-1 pb-0.5
        rounded-b-lg
        border-b-2 border-[#E4B94C]
        shadow-[0_2px_6px_rgba(120,20,25,0.28)]
        whitespace-nowrap
      "
    >
      <span className="w-1 h-1 rounded-full bg-[#F8E7C0]" />
      {children}
    </span>
  );
}

// =====================================================
// CATEGORY CARD - CHRISTMAS GIFT BOX
// =====================================================

export function CategoryCard({ item, to }) {
  useXmasStyles();

  const target = item.customTo || to;

  return (
    <Link
      to={target}
      className="
        group block w-full min-w-0
        text-center
        focus-visible:outline-[#5A6216]
      "
    >
      {/* Card image container */}
      <div
        className="
          relative w-full min-w-0
          rounded-2xl
          bg-[#FAF7F2]
          border-2 border-[#E8D6B6]
          transition-all duration-300
          group-hover:-translate-y-1
          group-hover:border-[#C9A24D]
          group-hover:shadow-[0_12px_26px_rgba(165,30,40,0.14)]
        "
      >
        <Bow />

        <div className="relative w-full aspect-square rounded-[14px] overflow-hidden">
          <SnowCap />

          {item.badge && (
            <TagBadge>{item.badge}</TagBadge>
          )}

          <SafeImage
            src={item.image}
            alt={item.name}
            wrapperClassName="w-full h-full aspect-square"
            className="
              w-full h-full object-cover
              group-hover:scale-105
              transition-transform duration-500 ease-out
            "
          />

          <Sparkles />
        </div>
      </div>

      {/* Category title */}
      <h3
        className="
          mt-2.5
          font-sans
          text-[clamp(13px,0.9vw,15px)]
          font-bold
          text-[#1F2421]
          group-hover:text-[#A91F29]
          transition-colors
          leading-snug
          px-1
          break-words
        "
      >
        {item.name}
      </h3>

      {/* Candy cane underline */}
      <span
        aria-hidden="true"
        className="
          xmas-candy
          mx-auto mt-1.5
          block h-[3px]
          w-0 rounded-full
          transition-all duration-300
          group-hover:w-9
        "
      />
    </Link>
  );
}

// =====================================================
// OCCASION CARD - CHRISTMAS BAUBLE
// =====================================================

export function OccasionCard({ item, to }) {
  useXmasStyles();

  return (
    <Link
      to={to}
      className="
        group block w-full min-w-0
        text-center
        focus-visible:outline-[#5A6216]
      "
    >
      <div
        className="
          xmas-bauble
          relative mx-auto
          w-[88%]
          max-w-[220px]
        "
      >
        {/* Hanging string */}
        <span
          aria-hidden="true"
          className="block mx-auto w-px h-3 sm:h-4 bg-[#B8964E]"
        />

        {/* Gold cap */}
        <span
          aria-hidden="true"
          className="
            relative z-[8]
            block mx-auto -mb-1
            w-[18%] h-[9px] sm:h-[11px]
            rounded-t-[5px] rounded-b-sm
            bg-gradient-to-b
            from-[#F3D98B]
            via-[#D9AE4B]
            to-[#B8862F]
            shadow-[0_1px_2px_rgba(80,55,10,0.35)]
          "
        />

        {/* Round photo */}
        <div
          className="
            relative
            w-full aspect-square
            rounded-full overflow-hidden
            border-[3px] border-[#D9B25A]
            bg-[#FAF7F2]
            shadow-[0_6px_16px_rgba(120,30,35,0.16)]
            transition-all duration-300
            group-hover:border-[#C62832]
            group-hover:shadow-[0_12px_26px_rgba(165,30,40,0.22)]
          "
        >
          <SafeImage
            src={item.image}
            alt={item.name}
            wrapperClassName="w-full h-full aspect-square"
            className="
              w-full h-full object-cover
              group-hover:scale-105
              transition-transform duration-500 ease-out
            "
          />

          {/* Glass shine */}
          <span
            aria-hidden="true"
            className="
              absolute inset-0 z-[4]
              rounded-full pointer-events-none
            "
            style={{
              background:
                'radial-gradient(circle at 28% 22%, rgba(255,255,255,0.45) 0%, rgba(255,255,255,0.12) 22%, transparent 42%)',
            }}
          />

          <Sparkles />
        </div>

        {/* Occasion badge */}
        {item.badge && (
          <span
            className="
              absolute left-1/2
              -translate-x-1/2
              bottom-[-9px] z-[10]
              bg-[#B3202A] text-white
              text-[9px] sm:text-[9.5px]
              font-bold uppercase tracking-wider
              px-2.5 py-0.5
              rounded-full
              border border-[#E4B94C]
              shadow-[0_2px_6px_rgba(120,20,25,0.28)]
              whitespace-nowrap
            "
          >
            {item.badge}
          </span>
        )}
      </div>

      {/* Occasion title */}
      <h3
        className={`
          ${item.badge ? 'mt-4' : 'mt-2.5'}
          font-sans
          text-[clamp(13px,0.9vw,15px)]
          font-bold
          text-[#1F2421]
          group-hover:text-[#A91F29]
          transition-colors
          leading-snug
          px-1
          break-words
        `}
      >
        {item.name}
      </h3>
    </Link>
  );
}
