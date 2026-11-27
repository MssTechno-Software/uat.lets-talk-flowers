import React from 'react';
import { BrandLogo } from './BrandLogo';

/**
 * Floral bouquet placeholder icon
 * Used inside product and category skeleton cards.
 */
function GiftPlaceholderIcon() {
  return (
    <svg
      width="58"
      height="58"
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="text-[#B8A58C] opacity-90"
    >
      {/* Bouquet stems */}
      <path
        d="M32 40L23 20M32 40L32 17M32 40L42 21"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Left flower */}
      <path
        d="M23 13C19 7 12 11 15 17C9 19 12 27 19 25C21 32 29 29 28 23C34 19 29 12 23 13Z"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <circle cx="22" cy="20" r="3" fill="currentColor" />

      {/* Center flower */}
      <path
        d="M32 8C36 8 38 12 36 16C42 19 39 26 34 26C33 33 25 32 25 25C19 23 21 16 27 15C27 10 29 8 32 8Z"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <circle cx="31" cy="20" r="3" fill="currentColor" />

      {/* Right flower */}
      <path
        d="M43 13C47 7 54 11 51 17C57 19 54 27 47 25C45 32 37 29 38 23C32 19 37 12 43 13Z"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <circle cx="44" cy="20" r="3" fill="currentColor" />

      {/* Bouquet wrapping */}
      <path
        d="M15 34L25 53H39L49 34L32 40L15 34Z"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Bouquet ribbon */}
      <path
        d="M25 43C28 40 36 40 39 43L36 48L32 45L28 48L25 43Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />

      {/* Ribbon tails */}
      <path
        d="M28 47L25 55L32 51L32 45M36 47L39 55L32 51"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SkeletonBox({ className = '' }) {
  return (
    <div
      className={`skeleton-shimmer rounded-lg ${className}`}
      aria-hidden="true"
    />
  );
}

/* =====================================================
   PAGE LOADER  (realistic bokeh)
   ===================================================== */

/* Seeded random so the bokeh layout is the same on every render */
function seeded(seed) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const BOKEH_COLORS = [
  "255,183,200", // rose
  "255,205,160", // peach
  "255,224,150", // warm gold
  "255,240,200", // cream
  "205,228,185", // soft green
  "255,255,255", // white
];

const BOKEH = (() => {
  const rnd = seeded(2024);
  return Array.from({ length: 26 }, (_, i) => {
    const depth = rnd(); // 0 = far (small, sharp), 1 = near (big, very blurred)
    const size = 28 + depth * 170;
    return {
      id: i,
      size,
      left: rnd() * 100,
      top: rnd() * 100,
      color: BOKEH_COLORS[Math.floor(rnd() * BOKEH_COLORS.length)],
      blur: 1 + depth * 13,
      opacity: 0.35 + rnd() * 0.45,
      dx: (rnd() - 0.5) * 70,
      dy: (rnd() - 0.5) * 70,
      drift: 9 + rnd() * 10,
      twinkle: 4 + rnd() * 5,
      delay: -rnd() * 10,
    };
  });
})();

const RING_MASK =
  "radial-gradient(farthest-side, transparent calc(100% - 3px), #000 calc(100% - 2px))";

export function PageLoader({
  message = "Crafting fresh blooms at Let's Talk Flowers...",
}) {
  return (
    <div
      className="
        fixed inset-0 z-[9999]
        flex items-center justify-center overflow-hidden
        bg-gradient-to-br from-[#FFF7EF] via-[#FDEFF0] to-[#F4EEE2]
      "
      role="status"
      aria-live="polite"
    >
      {/* Warm ambient light */}
      <div className="absolute -top-32 -left-24 w-[34rem] h-[34rem] rounded-full bg-[#FFC9D6]/45 blur-[110px]" />
      <div className="absolute -bottom-32 -right-24 w-[34rem] h-[34rem] rounded-full bg-[#FFE0A3]/50 blur-[110px]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[30rem] h-[30rem] rounded-full bg-white/70 blur-[90px]" />

      {/* Bokeh lights */}
      {BOKEH.map((b) => (
        <span
          key={b.id}
          className="ltf-anim absolute rounded-full pointer-events-none"
          style={{
            width: b.size,
            height: b.size,
            left: `${b.left}%`,
            top: `${b.top}%`,
            marginLeft: -b.size / 2,
            marginTop: -b.size / 2,
            filter: `blur(${b.blur}px)`,
            opacity: b.opacity,
            /* soft disc with a slightly brighter rim, like a real lens bokeh */
            background: `radial-gradient(circle at 50% 50%,
              rgba(${b.color},0.30) 0%,
              rgba(${b.color},0.42) 62%,
              rgba(${b.color},0.75) 90%,
              rgba(${b.color},0) 100%)`,
            "--dx": `${b.dx}px`,
            "--dy": `${b.dy}px`,
            animation: `ltf-drift ${b.drift}s ease-in-out ${b.delay}s infinite alternate, ltf-twinkle ${b.twinkle}s ease-in-out ${b.delay}s infinite`,
          }}
        />
      ))}

      {/* Soft vignette for depth */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 55%, rgba(120,80,60,0.10) 100%)",
        }}
      />

      {/* Center content */}
      <div className="relative z-10 flex flex-col items-center px-5 text-center">
        <div className="relative w-64 h-64 sm:w-80 sm:h-80 flex items-center justify-center">
          {/* Glow behind logo */}
          <div
            className="ltf-anim absolute inset-4 rounded-full bg-[#FFD9A0]/50 blur-3xl"
            style={{ animation: "ltf-glow 3.2s ease-in-out infinite" }}
          />

          {/* Faint static ring */}
          <div className="absolute inset-0 rounded-full border border-[#E8C9A6]/70" />

          {/* Soft sweeping light on the ring */}
          <div
            className="ltf-anim absolute inset-0 rounded-full"
            style={{
              background:
                "conic-gradient(from 0deg, transparent 0deg, rgba(232,178,110,0.0) 60deg, #E8B26E 170deg, #F3A9BC 230deg, transparent 300deg)",
              WebkitMask: RING_MASK,
              mask: RING_MASK,
              animation: "ltf-spin 3.2s linear infinite",
            }}
          />

          {/* Logo circle */}
          <div
            className="
              ltf-anim
              flex items-center justify-center
              w-52 h-52 sm:w-72 sm:h-72 rounded-full
              bg-white
              shadow-[0_20px_70px_rgba(214,150,120,0.35),inset_0_-8px_24px_rgba(240,210,190,0.35)]
            "
            style={{ animation: "ltf-breathe 3.6s ease-in-out infinite" }}
          >
            <div className="scale-125 sm:scale-150">
              <BrandLogo />
            </div>
          </div>
        </div>

        <h2
          className="
            mt-9 text-2xl sm:text-3xl font-serif font-semibold tracking-wide
            text-[#6B4F43]
          "
        >
          A Little Bloom of Magic
        </h2>

        <p className="mt-2 max-w-sm text-sm sm:text-base text-[#8D7B6E] leading-relaxed">
          {message}
        </p>

        {/* Progress */}
        <div className="mt-6 w-52 sm:w-64 h-[3px] overflow-hidden rounded-full bg-[#EBDCCB]">
          <div
            className="ltf-anim h-full w-1/3 rounded-full"
            style={{
              background: "linear-gradient(90deg,#F3A9BC,#E8B26E,#F3A9BC)",
              animation: "ltf-loading 1.7s ease-in-out infinite",
            }}
          />
        </div>

        <p className="mt-4 text-[10px] uppercase tracking-[0.32em] text-[#B49E8B]">
          Let's Talk Flowers
        </p>
      </div>

      <style>{`
        @keyframes ltf-spin { to { transform: rotate(360deg); } }
        @keyframes ltf-breathe {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.025); }
        }
        @keyframes ltf-glow {
          0%, 100% { opacity: .55; transform: scale(1); }
          50% { opacity: .95; transform: scale(1.1); }
        }
        @keyframes ltf-drift {
          0% { transform: translate3d(0, 0, 0) scale(1); }
          100% { transform: translate3d(var(--dx), var(--dy), 0) scale(1.08); }
        }
        @keyframes ltf-twinkle {
          0%, 100% { filter-brightness: 1; opacity: .35; }
          50% { opacity: .9; }
        }
        @keyframes ltf-loading {
          0% { transform: translateX(-110%); }
          100% { transform: translateX(320%); }
        }
        @media (prefers-reduced-motion: reduce) {
          .ltf-anim { animation: none !important; }
        }
      `}</style>
    </div>
  );
}

/**
 * Product Card Skeleton
 * Floral bouquet placeholder + shimmer text bars.
 */
export function ProductCardSkeleton() {
  return (
    <div
      className="flex flex-col space-y-3"
      aria-hidden="true"
    >
      <div className="
        aspect-[4/4.2] w-full
        rounded-2xl
        border border-[#ECE8E0]
        bg-[#F7F6F3]
        skeleton-shimmer
        flex items-center justify-center
      ">
        <GiftPlaceholderIcon />
      </div>

      <div className="space-y-2 pt-0.5">
        <SkeletonBox className="h-3 w-1/3 rounded-md" />
        <SkeletonBox className="h-3.5 w-full rounded-md" />
        <SkeletonBox className="h-3.5 w-3/4 rounded-md" />
        <SkeletonBox className="h-4 w-1/4 rounded-md" />
      </div>
    </div>
  );
}

export function ProductGridSkeleton({ count = 8 }) {
  return (
    <div
      className="grid grid-cols-2 lg:grid-cols-4 gap-5"
      role="status"
      aria-label="Loading arrangements"
    >
      {Array.from({ length: count }).map((_, i) => (
        <ProductCardSkeleton key={i} />
      ))}
    </div>
  );
}

export function CategorySkeleton({ count = 12 }) {
  return (
    <div
      className="
        grid grid-cols-2 sm:grid-cols-3
        lg:grid-cols-6 gap-4 sm:gap-5
      "
      role="status"
      aria-label="Loading categories"
    >
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="space-y-2.5">
          <div className="
            aspect-square w-full
            rounded-2xl
            border border-[#ECE8E0]
            bg-[#F7F6F3]
            skeleton-shimmer
            flex items-center justify-center
          ">
            <GiftPlaceholderIcon />
          </div>

          <SkeletonBox className="h-3.5 w-2/3 mx-auto" />
        </div>
      ))}
    </div>
  );
}

export function HomepageSkeleton() {
  return (
    <div
      className="space-y-12 pb-16 bg-white"
      role="status"
      aria-label="Loading storefront"
    >
      <div className="
        max-w-[1620px] mx-auto
        px-4 sm:px-6 pt-4
      ">
        <SkeletonBox className="
          w-full h-[380px]
          sm:h-[450px]
          rounded-[26px]
        " />
      </div>

      <div className="
        max-w-[1400px] mx-auto
        px-4 sm:px-6 space-y-5
      ">
        <SkeletonBox className="h-7 w-56" />
        <CategorySkeleton count={12} />
      </div>

      <div className="
        max-w-[1400px] mx-auto
        px-4 sm:px-6 space-y-5
      ">
        <SkeletonBox className="h-7 w-64" />
        <ProductGridSkeleton count={8} />
      </div>
    </div>
  );
}

export function ProductListingSkeleton() {
  return (
    <div
      className="
        max-w-[1360px] mx-auto
        px-4 sm:px-6 py-8 space-y-8
      "
      role="status"
      aria-label="Loading collection"
    >
      <SkeletonBox className="h-4 w-44" />
      <SkeletonBox className="h-44 w-full rounded-3xl" />

      <div className="
        grid grid-cols-1 lg:grid-cols-12 gap-8
      ">
        <div className="
          hidden lg:block lg:col-span-3 space-y-4
        ">
          <SkeletonBox className="h-6 w-32" />
          <SkeletonBox className="h-40 w-full rounded-2xl" />
          <SkeletonBox className="h-44 w-full rounded-2xl" />
        </div>

        <div className="lg:col-span-9 space-y-6">
          <div className="
            flex justify-between items-center
          ">
            <SkeletonBox className="h-5 w-36" />
            <SkeletonBox className="h-10 w-44 rounded-full" />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
            {Array.from({ length: 6 }).map((_, i) => (
              <ProductCardSkeleton key={i} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProductDetailsSkeleton() {
  return (
    <div
      className="
        max-w-[1360px] mx-auto
        px-4 sm:px-6 py-10 space-y-8
      "
      role="status"
      aria-label="Loading arrangement details"
    >
      <SkeletonBox className="h-4 w-56" />

      <div className="
        grid grid-cols-1 lg:grid-cols-12 gap-10
      ">
        <div className="
          lg:col-span-7
          flex flex-col-reverse sm:flex-row gap-4
        ">
          <div className="
            flex sm:flex-col gap-3
            sm:w-20 shrink-0
          ">
            {Array.from({ length: 4 }).map((_, i) => (
              <SkeletonBox
                key={i}
                className="
                  w-16 sm:w-20
                  aspect-square rounded-xl
                "
              />
            ))}
          </div>

          <div className="
            flex-1 aspect-[4/4.1]
            rounded-3xl
            border border-[#ECE8E0]
            bg-[#F7F6F3]
            skeleton-shimmer
            flex items-center justify-center
          ">
            <GiftPlaceholderIcon />
          </div>
        </div>

        <div className="lg:col-span-5 space-y-5">
          <SkeletonBox className="h-8 w-4/5" />
          <SkeletonBox className="h-7 w-32" />
          <SkeletonBox className="h-12 w-full rounded-full" />

          <div className="grid grid-cols-3 gap-2.5">
            <SkeletonBox className="h-16 rounded-xl" />
            <SkeletonBox className="h-16 rounded-xl" />
            <SkeletonBox className="h-16 rounded-xl" />
          </div>

          <SkeletonBox className="h-24 w-full rounded-2xl" />
        </div>
      </div>
    </div>
  );
}

export function SearchSkeleton() {
  return (
    <div
      className="space-y-8"
      role="status"
      aria-label="Searching flowers"
    >
      <ProductGridSkeleton count={8} />
    </div>
  );
}

export function CartWishlistSkeleton() {
  return (
    <div
      className="
        max-w-[1280px] mx-auto
        px-4 sm:px-6 py-10 space-y-6
      "
      role="status"
      aria-label="Loading bag"
    >
      <SkeletonBox className="h-9 w-56" />

      <div className="space-y-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <SkeletonBox
            key={i}
            className="h-28 w-full rounded-2xl"
          />
        ))}
      </div>
    </div>
  );
}