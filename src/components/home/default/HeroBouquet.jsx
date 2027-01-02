import { useEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from '../../flower-gallery/useReveal.js';
import { playScene } from '../../occasion/scenePlayer.js';
import { build, paint, tap } from './bouquetScene.js';

// =====================================================
// HERO BOUQUET — plays the 3D vase of flowers (bouquetScene.js) on the opening slide of the everyday hero. It follows
// the pointer a little, answers a tap, and rests while another slide is showing. Reduced motion: one still
// picture. Without WebGL the slide's own photograph shows.
// =====================================================

export default function HeroBouquet({ active }) {
  const host = useRef(null);
  const player = useRef(null);
  const showing = useRef(active);
  const [bare, setBare] = useState(false);

  useEffect(() => {
    showing.current = active;
    const late = setTimeout(() => player.current?.rest(!active), active ? 0 : 1100); // it is still sliding out of view
    return () => clearTimeout(late);
  }, [active]);

  useEffect(() => {
    if (bare) return undefined;
    const box = host.current;
    const slide = box.closest('article') || box;
    const still = prefersReducedMotion();
    const scene = playScene(box, {
      still,
      area: slide.closest('section') || slide,
      build,
      paint: (things, now) => paint(things, now, still),
      onReady: () => box.classList.add('is-on'),
      onBare: () => setBare(true),
    });
    if (!showing.current) scene.rest(true);
    player.current = scene;
    const press = (e) => {
      if (!scene.things?.stage.view || still || !showing.current || e.target.closest('a, button')) return;
      const area = box.getBoundingClientRect();
      tap(scene.things, e.clientX - area.left, e.clientY - area.top, scene.seconds);
    };
    slide.addEventListener('pointerdown', press);
    return () => {
      player.current = null;
      slide.removeEventListener('pointerdown', press);
      scene.close();
    };
  }, [bare]);

  if (bare) return null;
  return (
    <div className="dhb" role="img" aria-label="A white vase of roses, lilies, tulips, daisies and hydrangeas opening on a table by the window">
      <div ref={host} className="dhb-stage" />
    </div>
  );
}
