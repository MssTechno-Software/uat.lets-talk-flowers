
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
import { HERO_SLIDES } from '../../data/siteConfig';

// =====================================================
// SLIDE IMAGES
// =====================================================

const SLIDE_IMAGES = [
  MEDIA.heroChristmasFlorals,
  MEDIA.heroBirthdayEditorial,
  MEDIA.heroAnniversaryEditorial,
  MEDIA.heroWeddingEditorial,
];

// =====================================================
// CAROUSEL SETTINGS
// =====================================================

const AUTOPLAY_INTERVAL = 3800; 
const TRANSITION_DURATION = 1000;

const SLIDE_EASING =
  'cubic-bezier(0.22, 0.61, 0.36, 1)';

// =====================================================
// HERO CAROUSEL
// =====================================================

export function HeroCarousel() {
  const slides = HERO_SLIDES || [];

  const count = Math.min(
    slides.length,
    SLIDE_IMAGES.length
  );

  // ===================================================
  // STATES
  // ===================================================

  const [activeIndex, setActiveIndex] = useState(1);

  const [paused, setPaused] = useState(false);

  const [transitionEnabled, setTransitionEnabled] =
    useState(true);

  const [stageWidth, setStageWidth] = useState(1440);

  // ===================================================
  // REFS
  // ===================================================

  const stageRef = useRef(null);

  const touchStartX = useRef(null);

  // Prevent multiple animations running simultaneously.
  const animatingRef = useRef(false);

  // Store every rapid arrow click.
  const pendingMoves = useRef([]);

  // Reference to the function that processes queued clicks.
  const processQueueRef = useRef(null);

  // ===================================================
  // RESPONSIVE WIDTH
  // ===================================================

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

  // ===================================================
  // EXTENDED SLIDES
  // First clone = Last slide
  // Last clone = First slide
  // ===================================================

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

  // ===================================================
  // QUEUE PROCESSOR
  // Processes one movement at a time.
  // ===================================================

  const processNextMove = useCallback(() => {
    if (count <= 1) return;

    // Wait until current animation completes.
    if (animatingRef.current) return;

    // No pending clicks.
    if (pendingMoves.current.length === 0) return;

    const direction = pendingMoves.current.shift();

    animatingRef.current = true;

    setTransitionEnabled(true);

    setActiveIndex((prev) => prev + direction);

  }, [count]);

  // Keep latest processor available to event handlers.
  processQueueRef.current = processNextMove;

  // ===================================================
  // ADD MOVEMENT TO QUEUE
  // ===================================================

  const enqueueMove = useCallback((direction) => {
    if (count <= 1) return;

    pendingMoves.current.push(direction);

    processQueueRef.current?.();

  }, [count]);

  // ===================================================
  // NEXT SLIDE
  // ===================================================

  const goNext = useCallback(() => {
    enqueueMove(1);
  }, [enqueueMove]);

  // ===================================================
  // PREVIOUS SLIDE
  // ===================================================

  const goPrev = useCallback(() => {
    enqueueMove(-1);
  }, [enqueueMove]);

  // ===================================================
  // DOT NAVIGATION
  // ===================================================

  const goToSlide = useCallback((targetIndex) => {
    if (count <= 1) return;

    // Remove movements that have not started.
    pendingMoves.current = [];

    // Calculate from the currently moving slide.
    const currentIndex =
      (activeIndex - 1 + count) % count;

    const forward =
      (targetIndex - currentIndex + count) % count;

    const backward = forward - count;

    // Choose the shortest direction.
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

  }, [count, activeIndex]);

  // ===================================================
  // TRANSITION COMPLETE
  // ===================================================

  const handleTransitionEnd = (event) => {
    if (event.target !== event.currentTarget) return;

    if (event.propertyName !== 'transform') return;

    if (count <= 1) return;

    // ================================================
    // INFINITE LOOP RESET
    // ================================================

    if (
      activeIndex === 0 ||
      activeIndex === count + 1
    ) {
      const resetIndex =
        activeIndex === 0 ? count : 1;

      // Temporarily disable animation.
      setTransitionEnabled(false);

      // Jump to the equivalent real slide.
      setActiveIndex(resetIndex);

      // Wait for DOM update before enabling transition.
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {

          setTransitionEnabled(true);

          // Current animation is now complete.
          animatingRef.current = false;

          // Process next queued click.
          processQueueRef.current?.();

        });
      });

      return;
    }

    // ================================================
    // NORMAL SLIDE COMPLETION
    // ================================================

    animatingRef.current = false;

    // Process next pending movement.
    processQueueRef.current?.();
  };

  // ===================================================
  // AUTOPLAY
  // Every 2.5 seconds
  // ===================================================

  useEffect(() => {
  if (paused || count <= 1) return undefined;

  const timer = window.setTimeout(() => {
    goNext();
  }, AUTOPLAY_INTERVAL);

  return () => {
    window.clearTimeout(timer);
  };
}, [paused, count, goNext, activeIndex]);

  // ===================================================
  // TOUCH SWIPE
  // ===================================================

  const handleTouchStart = (event) => {
    touchStartX.current =
      event.touches[0].clientX;
  };

  const handleTouchEnd = (event) => {
    if (touchStartX.current === null) return;

    const delta =
      touchStartX.current -
      event.changedTouches[0].clientX;

    if (Math.abs(delta) > 45) {
      if (delta > 0) {
        goNext();
      } else {
        goPrev();
      }
    }

    touchStartX.current = null;
  };

  // ===================================================
  // EMPTY STATE
  // ===================================================

  if (!count) return null;

  // ===================================================
  // RENDER
  // ===================================================

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured floral collections"
      className="
        relative w-full
        overflow-hidden
        bg-[#F3F0E9]
        pt-4 pb-5
        sm:pt-5 sm:pb-6
      "
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >

      {/* ===============================================
          CAROUSEL STAGE
      =============================================== */}

      <div
        ref={stageRef}
        className="
          relative w-full
          overflow-hidden
        "
      >

        {/* =============================================
            SLIDING TRACK
        ============================================= */}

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
              (
                position === 0 ||
                position === count + 1
              );

            return (
              <article
                key={`${originalIndex}-${position}`}
                aria-hidden={!isActive}
                className="
                  relative shrink-0
                  h-[280px]
                  sm:h-[320px]
                  lg:h-[360px]
                  xl:h-[400px]
                  overflow-hidden
                  rounded-[18px]
                  sm:rounded-[22px]
                  lg:rounded-[26px]
                  border border-[#E8D9C9]
                  bg-[#EFE7DC]
                  shadow-[0_7px_22px_rgba(65,52,35,0.09)]
                "
                style={{
                  flex: `0 0 ${slideWidth}px`,
                }}
              >

                {/* =====================================
                    BACKGROUND IMAGE
                ===================================== */}

                <img
                  src={SLIDE_IMAGES[originalIndex]}
                  alt={slide.heading || 'Featured flowers'}
                  loading={
                    originalIndex === 0
                      ? 'eager'
                      : 'lazy'
                  }
                  decoding="async"
                  draggable="false"
                  className="
                    absolute inset-0
                    w-full h-full
                    object-cover object-center
                    select-none
                  "
                />

                {/* =====================================
                    CHAMPAGNE GRADIENT
                ===================================== */}

                <div
                  className="
                    absolute inset-0
                    pointer-events-none
                  "
                  style={{
                    background:
                      'linear-gradient(90deg, #EFE7DC 0%, #EFE7DC 29%, rgba(239,231,220,0.97) 37%, rgba(239,231,220,0.86) 44%, rgba(239,231,220,0.48) 55%, rgba(239,231,220,0.08) 69%, transparent 76%)',
                  }}
                />

                {/* MOBILE OVERLAY */}

                <div
                  className="
                    absolute inset-0
                    pointer-events-none
                    sm:hidden
                  "
                  style={{
                    background:
                      'linear-gradient(90deg, rgba(239,231,220,0.96) 0%, rgba(239,231,220,0.85) 60%, rgba(239,231,220,0.30) 100%)',
                  }}
                />

                {/* =====================================
                    SLIDE CONTENT
                ===================================== */}

                <div className="
                  absolute inset-0
                  flex items-center
                ">

                  <div className="
                    w-full max-w-[1380px]
                    mx-auto
                    px-5 sm:px-10
                    lg:px-14 xl:px-16
                  ">

                    <div className="
                      max-w-lg
                      lg:max-w-[510px]
                    ">

                      {/* EYEBROW */}

                      {slide.eyebrow && (
                        <span className="
                          inline-flex items-center
                          gap-1.5
                          text-[10px]
                          sm:text-[11px]
                          font-bold
                          uppercase
                          tracking-[0.14em]
                          text-[#9E1B24]
                          mb-2.5
                        ">
                          <Sparkles className="w-3.5 h-3.5 shrink-0" />

                          {slide.eyebrow}
                        </span>
                      )}

                      {/* HEADING */}

                      <h1 className="
                        font-script
                        text-[2rem]
                        sm:text-[2.7rem]
                        lg:text-[3.2rem]
                        xl:text-[3.5rem]
                        font-normal
                        text-[#4B5210]
                        leading-[1.04]
                      ">
                        {slide.heading}
                      </h1>

                      {/* DESCRIPTION */}

                      <p className="
                        mt-3 sm:mt-4
                        text-[12px]
                        sm:text-[14px]
                        lg:text-[15px]
                        text-[#282D2A]
                        leading-relaxed
                        max-w-[420px]
                      ">
                        {slide.description}
                      </p>

                      {/* CTA BUTTON */}

                      {slide.cta && slide.to && (
                        <div className="mt-4 sm:mt-5">

                          <Link
                            to={slide.to}
                            tabIndex={
                              isActive && !isClone
                                ? 0
                                : -1
                            }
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
                        <p className="
                          mt-3 sm:mt-4
                          text-[10px]
                          sm:text-xs
                          font-medium
                          text-[#5A6216]
                          tracking-wide
                        ">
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

        {/* =============================================
            PREVIOUS ARROW
        ============================================= */}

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

        {/* =============================================
            NEXT ARROW
        ============================================= */}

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

      {/* ===============================================
          SLIDE INDICATORS
      =============================================== */}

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

        {slides.slice(0, count).map((slide, index) => {

          const isActive =
            activeRealIndex === index;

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
                    ? 'w-14 bg-[#5A6216]'
                    : 'w-6 bg-[#D6D8DC] hover:bg-[#8A9434]'
                }
              `}
            />
          );
        })}

      </div>

    </section>
  );
}
