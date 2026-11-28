import React, {
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';

import { Link } from 'react-router-dom';

import {
  ChevronLeft,
  ChevronRight,
  Sparkles,
} from 'lucide-react';

import { MEDIA } from '../../data/media';
import { useHomeTheme } from '../../context/HomeThemeProvider';

import {
  ORIGINAL_HERO_SLIDES,
  SEASONAL_HERO_SLIDES,
} from '../../data/siteConfig';

// =====================================================
// DEFAULT HERO IMAGES (used when the homepage theme is OFF)
// =====================================================

const DEFAULT_HERO_IMAGES = {
  summer: MEDIA.  heroAtelierEditorial,
  birthday: MEDIA.heroBirthdayEditorial,
  weddings: MEDIA.heroWeddingEditorial,
  anniversary: MEDIA.  heroAtelierEditorial,
};
 
// =====================================================
// CAROUSEL SETTINGS
// =====================================================

const AUTOPLAY_INTERVAL = 3800;
const TRANSITION_DURATION = 1000;

const SLIDE_EASING =
  'cubic-bezier(0.22, 0.61, 0.36, 1)';

// =====================================================
// CHRISTMAS DATA (computed once, outside the component)
// =====================================================

// ---- SNOW: 3 depth layers (far / mid / near) ----
// far  = tiny, faint, slow
// mid  = medium
// near = bigger, soft-blurred, faster  (gives real depth)
const SNOWFLAKES = Array.from({ length: 70 }, (_, i) => {
  const layer = i % 3; // 0 far, 1 mid, 2 near
  const size = [2.5, 4.5, 8][layer] + ((i * 7) % 3) * 0.6;
  const duration = [17, 12, 8.5][layer] + ((i * 5) % 4);
  const opacity = [0.6, 0.8, 0.95][layer];
  return {
    id: i,
    layer,
    left: (i * 37 + 11) % 100,
    size,
    duration,
    delay: -((i * 1.73) % duration),
    dx: (i % 2 === 0 ? 1 : -1) * (14 + ((i * 11) % 34)),
    opacity,
  };
});

// ---- LIGHTS: neat, evenly spaced bulbs hanging from a shallow wire ----
const LIGHT_SWAGS = 9;
const BULB_POSITIONS = [0.2, 0.5, 0.8]; // position inside each swag
const BULB_COLORS = ['#E5303B', '#F6C445', '#2FA866', '#3E8EDE'];
const WIRE_Y = 3; // wire starts here (px)
const WIRE_CTRL = 12; // sag = WIRE_CTRL / 2 = 6px

const LIGHT_BULBS = [];
for (let s = 0; s < LIGHT_SWAGS; s++) {
  BULB_POSITIONS.forEach((u, k) => {
    const idx = LIGHT_BULBS.length;
    LIGHT_BULBS.push({
      id: idx,
      left: ((s + u) / LIGHT_SWAGS) * 100,
      top: WIRE_Y + 2 * WIRE_CTRL * u * (1 - u),
      color: BULB_COLORS[idx % BULB_COLORS.length],
      delay: (idx % 4) * 0.4,
      alt: k === 1, // hidden on mobile so it stays neat
    });
  });
}

const LIGHT_WIRE_PATH = (() => {
  const w = 1000 / LIGHT_SWAGS;
  let d = `M0 ${WIRE_Y}`;
  for (let s = 0; s < LIGHT_SWAGS; s++) {
    const x0 = s * w;
    d += ` Q ${x0 + w / 2} ${WIRE_Y + WIRE_CTRL} ${x0 + w} ${WIRE_Y}`;
  }
  return d;
})();

// =====================================================
// DECORATION COMPONENTS
// =====================================================

function Snowfall() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 z-[4] overflow-hidden pointer-events-none"
    >
      {SNOWFLAKES.map((f) => (
        <span
          key={f.id}
          className={`hero-flake hero-flake--${f.layer}`}
          style={{
            left: `${f.left}%`,
            width: `${f.size}px`,
            height: `${f.size}px`,
            animationDuration: `${f.duration}s`,
            animationDelay: `${f.delay}s`,
            '--dx': `${f.dx}px`,
            '--o': f.opacity,
          }}
        />
      ))}
    </div>
  );
}

function ChristmasLights() {
  return (
    <div
      aria-hidden="true"
      className="absolute top-0 left-[2.5%] right-[2.5%] z-[6] h-[30px] pointer-events-none"
    >
      <svg
        viewBox="0 0 1000 30"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full"
        fill="none"
      >
        <path
          d={LIGHT_WIRE_PATH}
          stroke="#33402D"
          strokeWidth="1.4"
          strokeLinecap="round"
          opacity="0.85"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      {LIGHT_BULBS.map((b) => (
        <span
          key={b.id}
          className={`hero-bulb ${b.alt ? 'hero-bulb--alt' : ''}`}
          style={{
            left: `${b.left}%`,
            top: `${b.top}px`,
            '--bulb': b.color,
            animationDelay: `${b.delay}s`,
          }}
        />
      ))}
    </div>
  );
}

// One reindeer, facing right. Origin = middle of body.
function Reindeer({ x, y, scale = 1, phase = 0 }) {
  const legStyle = (d) => ({ animationDelay: `${phase + d}s` });
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <g className="hero-deer-bob" style={{ animationDelay: `${phase}s` }}>
        {/* back legs */}
        <g className="hero-leg" style={legStyle(-0.25)}>
          <path d="M-16 8 L-12 24 L-20 36" stroke="#6B4528" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </g>
        <g className="hero-leg" style={legStyle(0)}>
          <path d="M-8 8 L-4 24 L-12 36" stroke="#7A5232" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </g>

        {/* tail */}
        <ellipse cx="-27" cy="-4" rx="4" ry="3" fill="#F2E6D3" />

        {/* body */}
        <ellipse cx="0" cy="0" rx="27" ry="13" fill="#8B5A3C" />
        <ellipse cx="2" cy="6" rx="20" ry="6" fill="#E9D6BC" opacity="0.85" />

        {/* neck + head */}
        <path d="M16 -6 L32 -28 L43 -22 L28 2 Z" fill="#8B5A3C" />
        <ellipse cx="44" cy="-26" rx="10" ry="6.5" fill="#8B5A3C" transform="rotate(18 44 -26)" />
        <ellipse cx="51" cy="-22" rx="5" ry="4" fill="#E9D6BC" transform="rotate(18 51 -22)" />
        <circle cx="55" cy="-22" r="3.2" fill="#E53935" />
        <circle cx="55" cy="-22" r="6" fill="#E53935" opacity="0.18" />
        <circle cx="45" cy="-29" r="1.5" fill="#222" />
        <ellipse cx="37" cy="-34" rx="3" ry="5" fill="#6B4528" transform="rotate(-25 37 -34)" />

        {/* antlers */}
        <path
          d="M41 -32 L38 -46 M38.5 -40 L31 -44 M38 -46 L43 -54 M38 -46 L33 -52"
          stroke="#5D3F26" strokeWidth="2.2" strokeLinecap="round" fill="none"
        />

        {/* harness collar + bell */}
        <path d="M18 -6 L26 6" stroke="#C62832" strokeWidth="3" strokeLinecap="round" />
        <circle cx="26" cy="7" r="2.4" fill="#E4B94C" />

        {/* front legs */}
        <g className="hero-leg" style={legStyle(-0.12)}>
          <path d="M18 8 L24 24 L34 34" stroke="#6B4528" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </g>
        <g className="hero-leg" style={legStyle(-0.37)}>
          <path d="M10 8 L16 24 L26 36" stroke="#7A5232" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </g>
      </g>
    </g>
  );
}

// Santa riding a sleigh pulled by 2 reindeer, drives bottom-left -> bottom-right
function SantaSleigh() {
  return (
    <div aria-hidden="true" className="hero-sleigh pointer-events-none">
      <svg viewBox="0 0 400 160" className="hero-sleigh-bob w-full h-auto overflow-visible">
        {/* soft ground shadow */}
        <ellipse cx="92" cy="152" rx="96" ry="4" fill="rgba(60,50,40,0.16)" />
        <ellipse cx="290" cy="152" rx="84" ry="3.5" fill="rgba(60,50,40,0.12)" />

        {/* traces (harness lines) */}
        <path d="M184 100 Q215 108 238 108" stroke="#6B4A2B" strokeWidth="1.6" fill="none" />
        <path d="M284 108 L318 108" stroke="#6B4A2B" strokeWidth="1.6" fill="none" />

        <Reindeer x={330} y={110} scale={0.92} phase={-0.18} />
        <Reindeer x={252} y={112} scale={1} phase={0} />

        {/* SLEIGH RUNNER */}
        <path
          d="M14 148 H150 C166 148 172 138 166 128"
          stroke="#B8862F" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none"
        />
        <path d="M44 148 V126 M112 148 V126" stroke="#B8862F" strokeWidth="3.5" strokeLinecap="round" />

        {/* GIFT SACK */}
        <path d="M32 84 C24 50 50 34 68 44 C88 34 102 56 94 84 Z" fill="#8B5A2B" />
        <path d="M50 46 C58 40 70 40 78 46" stroke="#5E3B1C" strokeWidth="3" fill="none" strokeLinecap="round" />
        <rect x="42" y="32" width="14" height="14" rx="2" fill="#2F8F5B" />
        <path d="M49 32 V46 M42 39 H56" stroke="#F6C445" strokeWidth="2" />
        <rect x="62" y="26" width="13" height="15" rx="2" fill="#3E7ED9" />
        <path d="M68.5 26 V41 M62 33 H75" stroke="#FFFFFF" strokeWidth="2" />

        {/* SANTA (behind sleigh rim) */}
        <path d="M108 86 C108 58 120 48 134 48 C148 48 158 58 158 86 Z" fill="#D32F3C" />
        <path d="M132 50 V86" stroke="#FFFFFF" strokeWidth="5" />
        <rect x="108" y="68" width="50" height="6" fill="#262626" />
        <rect x="127" y="66" width="12" height="10" rx="2" fill="#E4B94C" />

        {/* rein arm */}
        <path d="M150 62 L173 70" stroke="#D32F3C" strokeWidth="9" strokeLinecap="round" />
        <circle cx="175" cy="71" r="5.5" fill="#FFFFFF" />
        <path d="M177 72 Q212 80 240 104" stroke="#6B4A2B" strokeWidth="1.6" fill="none" />

        {/* waving arm */}
        <g className="hero-santa-wave">
          <path d="M118 62 L104 46" stroke="#D32F3C" strokeWidth="9" strokeLinecap="round" />
          <circle cx="102" cy="43" r="5.5" fill="#FFFFFF" />
        </g>

        {/* head */}
        <circle cx="134" cy="37" r="12" fill="#F3C9A5" />
        <circle cx="127" cy="42" r="3.2" fill="#F29A9A" opacity="0.55" />
        <circle cx="141" cy="42" r="3.2" fill="#F29A9A" opacity="0.55" />
        <circle cx="129.5" cy="34.5" r="1.5" fill="#2B2B2B" />
        <circle cx="138.5" cy="34.5" r="1.5" fill="#2B2B2B" />
        <circle cx="134" cy="39" r="2.4" fill="#E8A08A" />
        {/* beard */}
        <path d="M122 38 C122 62 128 66 134 66 C140 66 146 62 146 38 C142 47 138 48 134 48 C130 48 126 47 122 38 Z" fill="#FFFFFF" />
        <ellipse cx="129" cy="46" rx="6" ry="3.2" fill="#FFFFFF" />
        <ellipse cx="139" cy="46" rx="6" ry="3.2" fill="#FFFFFF" />
        {/* hat */}
        <path d="M121 30 C121 15 131 6 143 9 C153 12 152 22 150 30 Z" fill="#D32F3C" />
        <rect x="119" y="26" width="32" height="8" rx="4" fill="#FFFFFF" />
        <circle cx="143" cy="8" r="5" fill="#FFFFFF" />

        {/* SLEIGH BODY (in front of Santa) */}
        <path d="M24 82 H170 C168 112 150 130 120 130 H52 C36 130 24 112 24 82 Z" fill="#B71C2A" />
        <path d="M24 84 H170" stroke="#E4B94C" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M38 112 C60 120 112 120 150 110" stroke="#E4B94C" strokeWidth="2.4" fill="none" strokeLinecap="round" opacity="0.9" />
        <path d="M24 82 C10 80 8 64 18 58" stroke="#E4B94C" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <path d="M170 82 C183 80 187 68 179 62" stroke="#E4B94C" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </svg>
    </div>
  );
}

// =====================================================
// HERO CAROUSEL
// =====================================================

export function HeroCarousel() {
  const { effects, isChristmasTheme } = useHomeTheme();
  const slides = isChristmasTheme
    ? (SEASONAL_HERO_SLIDES || [])
    : (ORIGINAL_HERO_SLIDES || []).filter((slide) => slide.id !== 'christmas');

  const count = slides.length;

  // STATES

  const [activeIndex, setActiveIndex] = useState(1);

  const [paused, setPaused] = useState(false);

  const [transitionEnabled, setTransitionEnabled] =
    useState(true);

  const [stageWidth, setStageWidth] = useState(1440);

  // REFS

  const stageRef = useRef(null);

  const touchStartX = useRef(null);

  const animatingRef = useRef(false);

  const pendingMoves = useRef([]);

  const processQueueRef = useRef(null);

  // RESPONSIVE WIDTH

  useEffect(() => {
    const updateWidth = () => {
      if (stageRef.current) {
        setStageWidth(stageRef.current.clientWidth);
      }
    };

    updateWidth();

    window.addEventListener('resize', updateWidth);

    return () => {
      window.removeEventListener('resize', updateWidth);
    };
  }, []);

  const sideInset = stageWidth < 640 ? 18 : 45;

  const slideGap = stageWidth < 640 ? 10 : 18;

  const slideWidth = Math.max(
    260,
    stageWidth - sideInset * 2
  );

  const slideStep = slideWidth + slideGap;

  // EXTENDED SLIDES (first clone = last slide, last clone = first slide)

  const extendedSlides =
    count > 1
      ? [
          count - 1,
          ...Array.from({ length: count }, (_, i) => i),
          0,
        ]
      : Array.from({ length: count }, (_, i) => i);

  const trackIndex = count > 1 ? activeIndex : 0;

  const activeRealIndex =
    count > 1
      ? (activeIndex - 1 + count) % count
      : 0;

  // QUEUE PROCESSOR

  const processNextMove = useCallback(() => {
    if (count <= 1) return;

    if (animatingRef.current) return;

    if (pendingMoves.current.length === 0) return;

    const direction = pendingMoves.current.shift();

    animatingRef.current = true;

    setTransitionEnabled(true);

    setActiveIndex((prev) => prev + direction);
  }, [count]);

  processQueueRef.current = processNextMove;

  const enqueueMove = useCallback(
    (direction) => {
      if (count <= 1) return;

      pendingMoves.current.push(direction);

      processQueueRef.current?.();
    },
    [count]
  );

  const goNext = useCallback(() => {
    enqueueMove(1);
  }, [enqueueMove]);

  const goPrev = useCallback(() => {
    enqueueMove(-1);
  }, [enqueueMove]);

  // DOT NAVIGATION

  const goToSlide = useCallback(
    (targetIndex) => {
      if (count <= 1) return;

      pendingMoves.current = [];

      const currentIndex =
        (activeIndex - 1 + count) % count;

      const forward =
        (targetIndex - currentIndex + count) % count;

      const backward = forward - count;

      const distance =
        Math.abs(forward) <= Math.abs(backward)
          ? forward
          : backward;

      if (distance === 0) return;

      const direction = distance > 0 ? 1 : -1;

      for (let i = 0; i < Math.abs(distance); i++) {
        pendingMoves.current.push(direction);
      }

      processQueueRef.current?.();
    },
    [count, activeIndex]
  );

  // TRANSITION COMPLETE

  const handleTransitionEnd = (event) => {
    if (event.target !== event.currentTarget) return;

    if (event.propertyName !== 'transform') return;

    if (count <= 1) return;

    // INFINITE LOOP RESET

    if (activeIndex === 0 || activeIndex === count + 1) {
      const resetIndex = activeIndex === 0 ? count : 1;

      setTransitionEnabled(false);

      setActiveIndex(resetIndex);

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setTransitionEnabled(true);

          animatingRef.current = false;

          processQueueRef.current?.();
        });
      });

      return;
    }

    animatingRef.current = false;

    processQueueRef.current?.();
  };

  // AUTOPLAY

  useEffect(() => {
    if (paused || count <= 1) return undefined;

    const timer = window.setTimeout(() => {
      goNext();
    }, AUTOPLAY_INTERVAL);

    return () => {
      window.clearTimeout(timer);
    };
  }, [paused, count, goNext, activeIndex]);

  // TOUCH SWIPE

  const handleTouchStart = (event) => {
    touchStartX.current = event.touches[0].clientX;
  };

  const handleTouchEnd = (event) => {
    if (touchStartX.current === null) return;

    const delta =
      touchStartX.current - event.changedTouches[0].clientX;

    if (Math.abs(delta) > 45) {
      if (delta > 0) {
        goNext();
      } else {
        goPrev();
      }
    }

    touchStartX.current = null;
  };

  // EMPTY STATE

  if (!count) return null;

  // RENDER

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured floral collections"
      className="
        relative w-full
        overflow-hidden
        bg-[#F8F5EF]
        pt-4 pb-5
        sm:pt-5 sm:pb-6
      "
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <style>{`
        /* ================= SNOW ================= */
        @keyframes heroSnowFall {
          0%   { transform: translate3d(0, 0, 0); opacity: 0; }
          8%   { opacity: var(--o); }
          50%  { transform: translate3d(calc(var(--dx) * -0.5), 215px, 0); }
          92%  { opacity: var(--o); }
          100% { transform: translate3d(var(--dx), 440px, 0); opacity: 0; }
        }

        .hero-flake {
          position: absolute;
          top: -14px;
          border-radius: 9999px;
          /* soft feathered edge = looks like a real flake, not a bubble */
          background: radial-gradient(
            circle at 50% 50%,
            #ffffff 0%,
            rgba(255,255,255,0.96) 42%,
            rgba(255,255,255,0) 100%
          );
          /* faint cool-grey halo so it stays visible on ivory too */
          filter: drop-shadow(0 0 1.5px rgba(90, 115, 145, 0.6));
          animation-name: heroSnowFall;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
          will-change: transform, opacity;
          pointer-events: none;
        }

        /* near layer: bigger and slightly out of focus */
        .hero-flake--2 {
          filter: blur(0.7px) drop-shadow(0 0 2px rgba(90, 115, 145, 0.55));
        }

        /* ================= LIGHTS ================= */
        @keyframes heroBulbTwinkle {
          0%, 100% { opacity: 0.72; filter: brightness(0.95); }
          50%      { opacity: 1;    filter: brightness(1.2); }
        }

        .hero-bulb {
          position: absolute;
          width: 7px;
          height: 11px;
          margin-left: -3.5px;
          border-radius: 50% 50% 55% 55% / 35% 35% 65% 65%;
          background: var(--bulb);
          box-shadow: 0 0 5px 1px var(--bulb);
          animation: heroBulbTwinkle 2.2s ease-in-out infinite;
        }

        /* dark socket that connects bulb to wire */
        .hero-bulb::before {
          content: '';
          position: absolute;
          top: -3px;
          left: 50%;
          width: 4px;
          height: 4px;
          transform: translateX(-50%);
          background: #33402D;
          border-radius: 1px;
        }

        /* glass highlight */
        .hero-bulb::after {
          content: '';
          position: absolute;
          top: 3px;
          left: 1.5px;
          width: 1.6px;
          height: 3.5px;
          border-radius: 9999px;
          background: rgba(255,255,255,0.8);
        }

        @media (max-width: 639px) {
          .hero-bulb--alt { display: none; }
        }

        /* ================= SANTA SLEIGH ================= */
        .hero-sleigh {
          --sw: 230px;
          position: absolute;
          bottom: 5px;
          left: calc(var(--sw) * -1);
          width: var(--sw);
          z-index: 20;
          will-change: left;
          animation: heroSleighRide 22s linear infinite;
        }

        @media (min-width: 640px)  { .hero-sleigh { --sw: 310px; bottom: 6px; } }
        @media (min-width: 1024px) { .hero-sleigh { --sw: 380px; bottom: 8px; } }

        /* bottom-left -> bottom-right slowly, short rest off-screen, repeat */
        @keyframes heroSleighRide {
          0%   { left: calc(var(--sw) * -1); }
          88%  { left: 100%; }
          100% { left: 100%; }
        }

        @keyframes heroSleighBob {
          0%, 100% { transform: translateY(0); }
          50%      { transform: translateY(-2.5px); }
        }

        .hero-sleigh-bob { animation: heroSleighBob 0.5s ease-in-out infinite; }

        @keyframes heroDeerBob {
          0%, 100% { transform: translateY(0); }
          50%      { transform: translateY(-4px); }
        }

        .hero-deer-bob { animation: heroDeerBob 0.5s ease-in-out infinite; }

        @keyframes heroLegSwing {
          0%, 100% { transform: rotate(-20deg); }
          50%      { transform: rotate(20deg); }
        }

        .hero-leg {
          transform-box: fill-box;
          transform-origin: 50% 0%;
          animation: heroLegSwing 0.5s ease-in-out infinite;
        }

        @keyframes heroSantaWave {
          0%, 100% { transform: rotate(0deg); }
          50%      { transform: rotate(-18deg); }
        }

        .hero-santa-wave {
          transform-box: fill-box;
          transform-origin: 80% 90%;
          animation: heroSantaWave 0.9s ease-in-out infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .hero-flake,
          .hero-bulb,
          .hero-sleigh,
          .hero-sleigh-bob,
          .hero-deer-bob,
          .hero-leg,
          .hero-santa-wave {
            animation: none !important;
          }
          .hero-flake, .hero-sleigh { display: none; }
        }
      `}</style>

      {/* CAROUSEL STAGE */}

      <div
        ref={stageRef}
        className="
          relative w-full
          overflow-hidden
        "
      >
        {/* SLIDING TRACK */}

        <div
          className="flex items-stretch"
          onTransitionEnd={handleTransitionEnd}
          style={{
            gap: `${slideGap}px`,

            transform: `translate3d(${
              sideInset - trackIndex * slideStep
            }px, 0, 0)`,

            transition: transitionEnabled
              ? `transform ${TRANSITION_DURATION}ms ${SLIDE_EASING}`
              : 'none',

            willChange: 'transform',
          }}
        >
          {extendedSlides.map((originalIndex, position) => {
            const slide = slides[originalIndex];

            const isActive =
              count > 1
                ? position === activeIndex
                : position === 0;

            const isClone =
              count > 1 &&
              (position === 0 || position === count + 1);

            // IMAGE SELECTION

            const slideImage = isChristmasTheme
              ? (MEDIA[slide.image] || MEDIA.heroChristmasFlorals)
              : (DEFAULT_HERO_IMAGES[slide.id] || MEDIA.heroAtelierEditorial);

            return (
              <article
                key={`${originalIndex}-${position}`}
                aria-hidden={!isActive}
                className="
                  relative isolate shrink-0
                  h-[280px]
                  sm:h-[320px]
                  lg:h-[360px]
                  xl:h-[400px]
                  overflow-hidden
                  rounded-[18px]
                  sm:rounded-[22px]
                  lg:rounded-[26px]
                  border border-[#E7D9C7]
                  bg-[#F8F5EF]
                  shadow-[0_7px_22px_rgba(65,52,35,0.09)]
                "
                style={{
                  flex: `0 0 ${slideWidth}px`,
                }}
              >
                {/* BACKGROUND IMAGE */}

               <img
  src={slideImage}
  alt={slide.heading || 'Featured flowers'}
  loading={isActive ? 'eager' : 'lazy'}
  fetchPriority={isActive ? 'high' : 'auto'}
  decoding="async"
  draggable="false"
  className="
    absolute inset-0
    w-full h-full
    object-cover object-center
    select-none
  "
/>

                {/* SOFT IVORY FADE */}

                <div
                  className="
                    absolute inset-0 z-[1]
                    pointer-events-none
                  "
                  style={{
                    background:
                      'linear-gradient(90deg, rgba(248,245,237,0.97) 0%, rgba(248,245,237,0.93) 22%, rgba(248,245,237,0.74) 33%, rgba(248,245,237,0.36) 43%, rgba(248,245,237,0.08) 53%, transparent 61%)',
                  }}
                />

                {/* MOBILE TEXT CONTRAST */}

                <div
                  className="
                    absolute inset-0 z-[1]
                    pointer-events-none
                    sm:hidden
                  "
                  style={{
                    background:
                      'linear-gradient(90deg, rgba(248,245,237,0.97) 0%, rgba(248,245,237,0.91) 48%, rgba(248,245,237,0.58) 76%, rgba(248,245,237,0.22) 100%)',
                  }}
                />

                {/* Seasonal effects are controlled from src/theme/themeConfig.js */}
                {effects.snowfall && <Snowfall />}

                {effects.christmasLights && <ChristmasLights />}

                {/* SLIDE CONTENT */}

                <div
                  className="
                    absolute inset-0 z-[5]
                    flex items-center
                  "
                >
                  <div
                    className="
                      w-full max-w-[1380px]
                      mx-auto
                      px-5 sm:px-10
                      lg:px-14 xl:px-16
                    "
                  >
                    <div
                      className="
                        max-w-lg
                        lg:max-w-[510px]
                      "
                    >
                      {/* EYEBROW */}

                      {slide.eyebrow && (
                        <span
                          className="
                            inline-flex items-center
                            gap-1.5
                            text-[10px]
                            sm:text-[11px]
                            font-bold
                            uppercase
                            tracking-[0.14em]
                            text-[#9E1B24]
                            mb-2.5
                          "
                        >
                          <Sparkles className="w-3.5 h-3.5 shrink-0" />

                          {slide.eyebrow}
                        </span>
                      )}

                      {/* HEADING */}

                      <h1
                        className="
                          font-script
                          text-[2rem]
                          sm:text-[2.7rem]
                          lg:text-[3.2rem]
                          xl:text-[3.5rem]
                          font-normal
                          text-[#4B5210]
                          leading-[1.04]
                        "
                      >
                        {slide.heading}
                      </h1>

                      {/* DESCRIPTION */}

                      <p
                        className="
                          mt-3 sm:mt-4
                          text-[12px]
                          sm:text-[14px]
                          lg:text-[15px]
                          text-[#282D2A]
                          leading-relaxed
                          max-w-[420px]
                        "
                      >
                        {slide.description}
                      </p>

                      {/* CTA BUTTON */}

                      {slide.cta && slide.to && (
                        <div className="mt-4 sm:mt-5">
                          <Link
                            to={slide.to}
                            tabIndex={isActive && !isClone ? 0 : -1}
                            className="
                              inline-flex items-center
                              gap-2
                              px-5 sm:px-7
                              py-2.5 sm:py-3
                              bg-[#5A6216]
                              hover:bg-[#484F11]
                              text-white
                              text-sm sm:text-[15px]
                              font-semibold
                              rounded-full
                              transition-all duration-300
                              hover:scale-[1.02]
                              whitespace-nowrap
                              shadow-[0_6px_18px_rgba(90,98,22,0.22)]
                            "
                          >
                            <span>{slide.cta}</span>

                            <ChevronRight className="w-4 h-4" />
                          </Link>
                        </div>
                      )}

                      {/* FOOTER NOTE */}

                      {slide.footerNote && (
                        <p
                          className="
                            mt-3 sm:mt-4
                            text-[10px]
                            sm:text-xs
                            font-medium
                            text-[#5A6216]
                            tracking-wide
                          "
                        >
                          {slide.footerNote}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* SANTA SLEIGH: one single sleigh on the stage (NOT inside a slide),
            so it keeps travelling smoothly while the cards slide behind it */}
        {effects.santaSleigh && count > 0 && <SantaSleigh />}

        {/* PREVIOUS ARROW */}

        {count > 1 && (
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous slide"
            className="
              absolute z-30
              left-[5px] sm:left-[15px]
              top-1/2 -translate-y-1/2
              flex items-center justify-center
              w-9 h-9 sm:w-12 sm:h-12
              rounded-full
              bg-white
              border border-[#EAE0D5]
              text-[#292B23]
              shadow-[0_3px_12px_rgba(55,45,30,0.13)]
              hover:bg-[#F8F2EC]
              hover:text-[#5A6216]
              transition-all duration-300
              cursor-pointer
            "
          >
            <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
        )}

        {/* NEXT ARROW */}

        {count > 1 && (
          <button
            type="button"
            onClick={goNext}
            aria-label="Next slide"
            className="
              absolute z-30
              right-[5px] sm:right-[15px]
              top-1/2 -translate-y-1/2
              flex items-center justify-center
              w-9 h-9 sm:w-12 sm:h-12
              rounded-full
              bg-white
              border border-[#EAE0D5]
              text-[#292B23]
              shadow-[0_3px_12px_rgba(55,45,30,0.13)]
              hover:bg-[#F8F2EC]
              hover:text-[#5A6216]
              transition-all duration-300
              cursor-pointer
            "
          >
            <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
        )}
      </div>

      {/* SLIDE INDICATORS */}

      <div
        className="
          flex items-center
          justify-center
          gap-2.5
          mt-4 sm:mt-5
        "
        role="tablist"
        aria-label="Hero slides"
      >
        {slides.map((slide, index) => {
          const isActive = activeRealIndex === index;

          return (
            <button
              key={slide.id ?? index}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`Go to slide ${index + 1}: ${slide.heading}`}
              onClick={() => goToSlide(index)}
              className={`
                h-[4px]
                rounded-full
                transition-all duration-300
                cursor-pointer
                ${
                  isActive
                    ? 'w-14 bg-[#40552F]'
                    : 'w-6 bg-[#D8D5CC] hover:bg-[#8A9434]'
                }
              `}
            />
          );
        })}
      </div>
    </section>
  );
}