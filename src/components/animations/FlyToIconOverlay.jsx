import React, { useEffect, useRef } from 'react';
import { Heart, ShoppingBag } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

/**
 * Wishlist: button -> screen center (same size) -> hold 1 sec -> header Heart icon
 * Shopping bag: button -> header Bag icon (direct arc)
 *
 * FIX: animation ippudu event marithene matrame start avtundi.
 * Parent re-render (hover, bump, state change) valla restart/repeat avvadhu.
 */
function FlyingParticle({ event, onDone }) {
  const nodeRef = useRef(null);
  const isWishlist = event.type === 'wishlist';

  // Latest onDone ni ref lo pettukuntam, so effect deps lo avasaram ledu
  const onDoneRef = useRef(onDone);
  useEffect(() => {
    onDoneRef.current = onDone;
  }, [onDone]);

  useEffect(() => {
    const el = nodeRef.current;
    if (!el) return undefined;

    // Header icon position relative to start
    const dx = event.endX - event.startX;
    const dy = event.endY - event.startY;

    // Screen center relative to start
    const cx = window.innerWidth / 2 - event.startX;
    const cy = window.innerHeight / 2 - event.startY;

    const base = 'translate(-50%, -50%)';

    let animation;

    if (isWishlist) {
      const MOVE_TO_CENTER = 400; // ms - center ki vellataniki
      const HOLD = 1000; // ms - center lo 1 sec aagutundi
      const FLY_TO_HEADER = 650; // ms - header ki vellataniki
      const total = MOVE_TO_CENTER + HOLD + FLY_TO_HEADER;

      const t1 = MOVE_TO_CENTER / total;
      const t2 = (MOVE_TO_CENTER + HOLD) / total;

      animation = el.animate(
        [
          {
            transform: `${base} translate(0px, 0px) scale(1)`,
            opacity: 1,
            offset: 0,
            easing: 'cubic-bezier(0.22, 0.85, 0.32, 1)',
          },
          {
            // Center lo arrive (same size)
            transform: `${base} translate(${cx}px, ${cy}px) scale(1)`,
            opacity: 1,
            offset: t1,
            easing: 'linear',
          },
          {
            // Center lo hold (same size, no effects)
            transform: `${base} translate(${cx}px, ${cy}px) scale(1)`,
            opacity: 1,
            offset: t2,
            easing: 'cubic-bezier(0.55, 0, 0.35, 1)',
          },
          {
            // Header heart icon
            transform: `${base} translate(${dx}px, ${dy}px) scale(0.45)`,
            opacity: 0.25,
            offset: 1,
          },
        ],
        {
          duration: total,
          easing: 'linear',
          fill: 'forwards',
        }
      );
    } else {
      // Shopping bag: direct arc
      const midX = dx * 0.42;
      const midY = Math.min(dy * 0.5, -60) - 70;

      animation = el.animate(
        [
          {
            transform: `${base} translate(0px, 0px) scale(1.25) rotate(0deg)`,
            opacity: 1,
          },
          {
            transform: `${base} translate(${midX}px, ${midY}px) scale(1.45) rotate(-14deg)`,
            opacity: 0.98,
            offset: 0.45,
          },
          {
            transform: `${base} translate(${dx}px, ${dy}px) scale(0.45) rotate(12deg)`,
            opacity: 0.25,
          },
        ],
        {
          duration: 720,
          easing: 'cubic-bezier(0.22, 0.85, 0.32, 1)',
          fill: 'forwards',
        }
      );
    }

    let finished = false;
    animation.onfinish = () => {
      if (finished) return; // double-fire avvakunda guard
      finished = true;
      onDoneRef.current(event.id, event.type);
    };

    return () => {
      animation.onfinish = null;
      animation.cancel();
    };
    // Event marithene matrame restart avtundi. onDone deps lo ledu.
  }, [event.id, event.type, event.startX, event.startY, event.endX, event.endY, isWishlist]);

  return (
    <div
      ref={nodeRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        left: `${event.startX}px`,
        top: `${event.startY}px`,
        zIndex: 9999,
        pointerEvents: 'none',
      }}
    >
      {isWishlist ? (
        <div className="relative flex items-center justify-center">
          {/* Glowing crimson heart aura matching classic theme */}
          <span className="absolute w-11 h-11 rounded-full bg-[#D62828]/25 blur-[6px]" />
          <div className="relative w-9 h-9 rounded-full bg-[#D62828] text-white shadow-[0_8px_22px_rgba(214,40,40,0.45)] flex items-center justify-center border-2 border-white">
            <Heart className="w-4 h-4 fill-current" />
          </div>
        </div>
      ) : (
        <div className="relative flex items-center justify-center">
          <span className="absolute w-11 h-11 rounded-full bg-[#5A6216]/25 blur-[5px]" />
          {event.imageSrc ? (
            <img
              src={event.imageSrc}
              alt=""
              className="relative w-10 h-10 rounded-full object-cover border-2 border-[#5A6216] shadow-[0_8px_22px_rgba(90,98,22,0.38)]"
            />
          ) : (
            <div className="relative w-9 h-9 rounded-full bg-[#5A6216] text-white shadow-lg flex items-center justify-center border-2 border-white">
              <ShoppingBag className="w-4 h-4" />
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export function FlyToIconOverlay() {
  const { flyEvents, removeFlyEvent, triggerBump } = useStore();

  // Already complete ayina events ni malli process cheyakunda
  const doneIdsRef = useRef(new Set());

  const handleDone = (id, type) => {
    if (doneIdsRef.current.has(id)) return;
    doneIdsRef.current.add(id);
    removeFlyEvent(id);
    triggerBump(type);
  };

  if (flyEvents.length === 0) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-[9999]" aria-hidden="true">
      {flyEvents.map((evt) => (
        <FlyingParticle key={evt.id} event={evt} onDone={handleDone} />
      ))}
    </div>
  );
}