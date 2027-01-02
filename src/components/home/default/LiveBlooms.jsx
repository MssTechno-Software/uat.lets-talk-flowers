import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '../../flower-gallery/useReveal.js';
import { useNear } from '../../occasion/tributeKit.jsx';

// =====================================================
// LIVE BLOOMS — one of the 3D decorations in bloomTrims.js, giftTrims.js and ringScene.js. Its code is fetched when the visitor comes near, it
// moves only while it is in view, and it never takes clicks. Reduced motion: a still picture in full bloom.
// Without WebGL there is simply no decoration.
// =====================================================

const flowers = () => import('./bloomTrims.js');
const gifts = () => import('./giftTrims.js');
const rings = () => import('./ringScene.js');
const FILES = { garland: flowers, sprays: flowers, lilies: flowers, hearts: gifts, roseheart: gifts, bunting: gifts, party: gifts, heroHearts: gifts, heroBalloons: gifts, heroRings: rings };

/** @param {{ scene: keyof typeof FILES, className?: string, active?: boolean }} props  `active`: false while its hero slide is not showing */
export function LiveBlooms({ scene, className = '', active = true }) {
  const [near, isNear] = useNear('500px');
  const host = useRef(null);
  const player = useRef(null);
  const showing = useRef(active);

  useEffect(() => {
    showing.current = active;
    const late = setTimeout(() => player.current?.rest(!active), active ? 0 : 1100); // it is still sliding out of view
    return () => clearTimeout(late);
  }, [active]);

  useEffect(() => {
    if (!isNear) return undefined;
    const box = host.current;
    const still = prefersReducedMotion();
    let gone = false;
    Promise.all([FILES[scene](), import('../../occasion/scenePlayer.js')])
      .then(([{ TRIMS }, { playScene }]) => {
        if (gone) return;
        player.current = playScene(box, { ...TRIMS[scene], still, area: box.closest('section') || box, onReady: () => box.classList.add('is-on'), onBare: () => box.classList.remove('is-on') });
        if (!showing.current) player.current.rest(true);
      })
      .catch(() => {}); // only a decoration
    return () => {
      gone = true;
      player.current?.close();
      player.current = null;
    };
  }, [isNear, scene]);

  return (
    <div ref={near} className={`dlb is-${scene} ${className}`} aria-hidden="true">
      <div ref={host} className="dlb-stage" />
    </div>
  );
}
