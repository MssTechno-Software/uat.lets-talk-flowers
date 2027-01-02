import { useEffect } from 'react';
import { prefersReducedMotion } from '../../flower-gallery/useReveal.js';
import { restOffScreen } from '../newyear/offScreenRest.js';

// =====================================================
// HOME MOTION — how the everyday homepage moves as a whole (styles: ltf-default.css, "motion"):
//   · cards and headings rise into place as the visitor reaches them, cards one after the other
//   · cards turn in 3D under the mouse, with light that follows it
//   · endless animations in sections out of view stand still
// It only sets attributes (`data-rise`, `data-tilt`) and variables, so React's own classes stay untouched and
// without this script everything is simply there. Nothing happens with reduced motion.
// =====================================================

const RISING = [
  '.home-head', '.dgs-words', '.dgs-text', '.dgs-cta', '.dgs .product-slide', '.dsa-head', '.dsa-chips', '.home-tabs', '.home-cat-grid > *', '.home-grid > *', '.home-sym-left', '.home-sym-right > *', '.fst-head', '.fst-foot', '.home-quote-head', '.home-quote-card-wrap', '.home-gift-card', '.home-faq-lead', '.home-faq-item',
].join(',');
const TILTING = '.cc-card.is-plain, .pc-card, .home-sym-card, .home-gift-card';

/** @param {{ current: HTMLElement | null }} page  @param {boolean} on  the everyday theme is showing */
export function useHomeMotion(page, on) {
  useEffect(() => {
    const root = page.current;
    if (!on || !root || prefersReducedMotion() || typeof IntersectionObserver === 'undefined') return undefined;
    const known = new WeakSet();

    const reached = new IntersectionObserver(
      (entries) => {
        let i = 0;
        for (const { target, isIntersecting, boundingClientRect } of entries) {
          const passed = boundingClientRect.bottom < 0; // the visitor jumped past it
          if (!isIntersecting && !passed) continue;
          reached.unobserve(target);
          if (passed) {
            target.removeAttribute('data-rise');
            continue;
          }
          target.style.setProperty('--rise-i', Math.min(i, 9));
          target.dataset.rise = 'go';
          i += 1;
        }
      },
      { rootMargin: '0px 0px -6% 0px' },
    );
    const find = () => {
      for (const one of root.querySelectorAll(RISING)) {
        if (known.has(one)) continue;
        known.add(one);
        one.dataset.rise = 'wait';
        reached.observe(one);
      }
    };
    const risen = ({ target }) => {
      if (target.dataset?.rise === 'go') target.removeAttribute('data-rise');
    };

    let card = null;
    const level = () => {
      card?.removeAttribute('data-tilt');
      card = null;
    };
    const tilt = (e) => {
      const now = e.pointerType === 'mouse' ? e.target.closest(TILTING) : null;
      if (now !== card) level();
      if (!now) return;
      const area = now.getBoundingClientRect();
      now.style.setProperty('--tilt-x', ((e.clientX - area.left) / area.width - 0.5).toFixed(3));
      now.style.setProperty('--tilt-y', ((e.clientY - area.top) / area.height - 0.5).toFixed(3));
      now.dataset.tilt = '';
      card = now;
    };

    find();
    const arrivals = new MutationObserver(find); // products arrive later, and change with the tabs
    arrivals.observe(root, { childList: true, subtree: true });
    root.addEventListener('animationend', risen);
    root.addEventListener('pointermove', tilt, { passive: true });
    root.addEventListener('pointerleave', level);
    const wake = restOffScreen(root);
    return () => {
      wake();
      arrivals.disconnect();
      reached.disconnect();
      root.removeEventListener('animationend', risen);
      root.removeEventListener('pointermove', tilt);
      root.removeEventListener('pointerleave', level);
      level();
      root.querySelectorAll('[data-rise]').forEach((one) => one.removeAttribute('data-rise'));
    };
  }, [page, on]);
}
