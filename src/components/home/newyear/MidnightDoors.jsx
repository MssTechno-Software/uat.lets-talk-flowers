import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, ChevronsDown, DoorClosed, DoorOpen, Flower2 } from 'lucide-react';
import { prefersReducedMotion } from '../../flower-gallery/useReveal.js';
import { playScene } from '../../occasion/scenePlayer.js';
import { useNear } from '../../occasion/tributeKit.jsx';
import { celebrationYear } from './Fireworks.jsx';
import { clamp, ease } from './bloomStage.js';
import { inWords, midnightOf, timeLeft, two, useTimeLeft } from './countdown.js';
import { LABELS, build, paint } from './doorScene.js';
import '../../../styles/midnight-doors.css';

// =====================================================
// MIDNIGHT DOORS — the countdown to the new year, on the New Year homepage right below the hero.
// Its own switch: websiteConfig.newYearHome.countdown.
//
// Two doors under an arch of roses; their panels turn over with the days, hours, minutes and seconds left until
// midnight in Toronto. At midnight the doors open by themselves; who cannot wait lets them count down from ten.
// Nobody is moved: once the doors are open the picture stays in view and the visitor walks through them by
// scrolling, out onto a terrace over the whole city, where one button waits: the flowers. Scrolling up leads back.
// While the doors are closed the page simply scrolls on. With reduced motion nothing swings, turns or walks, the
// view just changes; without WebGL the numbers stand on plain cards. The scene is in doorScene.js, the city in
// doorCity.js.
// =====================================================

const UPRIGHT = '(max-aspect-ratio: 11/10)'; // phones: the doors above, the words below (see midnight-doors.css)
const WALK = 0.8; // the share of the scrolling that is the walk; for the rest the visitor stands in the city
const TEN = 10; // the countdown for those who cannot wait, in seconds
const NONE = ['00', '00', '00', '00'];

const numbersOf = ({ days, hours, minutes, seconds }) => [days, hours, minutes, seconds].map(two);

const copy = (year) => ({
  waiting: {
    kicker: `The countdown to ${year}`,
    title: `${year} Is Waiting Behind These Doors`,
    text: 'With every second a panel turns, a little closer to midnight in Toronto. When the last one falls, the doors open, and all of Toronto lies behind them.',
  },
  early: {
    kicker: `A first look at ${year}`,
    title: 'The Doors Are Open. Walk In.',
    text: 'Scroll, and step by step you walk through them, out over all of Toronto.',
  },
  begun: {
    kicker: `It is ${year} in Toronto`,
    title: 'Happy New Year. Come In.',
    text: 'The doors are open. Scroll, and step by step you walk through them, out over the whole city.',
  },
});

/** The numbers without the scene, for browsers that cannot draw it. */
function PlainNumbers({ year }) {
  const left = useTimeLeft(year);
  return (
    <div className="nyd-plain" aria-hidden="true">
      {numbersOf(left).map((number, i) => (
        <p key={LABELS[i]}>
          <b>{number}</b>
          <span>{LABELS[i]}</span>
        </p>
      ))}
    </div>
  );
}

export default function MidnightDoors() {
  const year = celebrationYear();
  const [still] = useState(() => prefersReducedMotion());
  const [section, near] = useNear('700px');
  const [phase, setPhase] = useState('waiting'); // waiting · counting (from ten) · open
  const [ten, setTen] = useState(TEN);
  const [bare, setBare] = useState(false); // no WebGL
  const left = useTimeLeft(year, { each: 60, on: near });
  const pin = useRef(null); // what stays in view during the walk
  const host = useRef(null);
  const said = useRef(null); // the words on the wall, and the button in the city
  const shop = useRef(null);
  const live = useRef(null);
  const now = useRef({ phase: 'waiting', from: 0 }); // read by the scene in every picture

  const go = (to) => {
    now.current = { phase: to, from: performance.now() };
    setTen(TEN);
    setPhase(to);
    if (still) requestAnimationFrame(() => live.current?.draw());
  };
  const openEarly = () => {
    if (phase !== 'waiting') return;
    const { top } = section.current.getBoundingClientRect();
    window.scrollTo({ top: window.scrollY + top - (document.querySelector('.ltf-header')?.offsetHeight ?? 0), behavior: still ? 'auto' : 'smooth' });
    go(still ? 'open' : 'counting');
  };

  useEffect(() => {
    if (!near || bare) return undefined;
    const upright = window.matchMedia(UPRIGHT);
    const midnight = midnightOf(year);
    let shown = TEN;
    let top = 0; // the site header
    const measure = () => {
      top = document.querySelector('.ltf-header')?.offsetHeight ?? 0;
      section.current?.style.setProperty('--nyd-top', `${top}px`);
    };
    measure();
    window.addEventListener('resize', measure);

    /** 0 … 1: how far the visitor has scrolled into the open doors. */
    const walked = () => {
      const area = section.current.getBoundingClientRect();
      return clamp((top - area.top) / Math.max(1, area.height - pin.current.offsetHeight) / WALK);
    };

    const moment = () => {
      const { phase: at, from } = now.current;
      if (at === 'open') return { numbers: NONE, close: 1, open: true, walk: still ? 1 : walked() };
      if (at === 'counting') {
        const rest = TEN - (performance.now() - from) / 1000;
        const seconds = Math.max(0, Math.ceil(rest));
        if (seconds !== shown) {
          shown = seconds;
          setTen(seconds);
        }
        if (rest <= 0) go('open');
        return { numbers: ['00', '00', '00', two(seconds)], close: clamp(1 - rest / TEN), open: rest <= 0, walk: 0 };
      }
      return { numbers: numbersOf(timeLeft(year)), close: clamp(1 - (midnight - Date.now()) / 10000), open: false, walk: 0 };
    };
    /** The words stay behind on the wall; the button is there on arrival. */
    const follow = (way) => {
      for (const [{ current: box }, k] of [[said, 1 - ease(way, 0.03, 0.16)], [shop, ease(way, 0.86, 0.97)]]) {
        if (!box) continue;
        box.style.opacity = k;
        box.style.visibility = k > 0.01 ? 'visible' : 'hidden';
      }
    };

    const player = playScene(host.current, {
      area: pin.current,
      still,
      build: (box) => build(box, { year, phone: upright.matches }),
      paint: (things, frame) => {
        paint(things, { ...frame, ...moment(), still, phone: upright.matches });
        follow(things.trip);
      },
      onReady: () => host.current?.classList.add('is-on'),
      onBare: () => setBare(true),
    });
    live.current = player;

    // midnight itself, also when it passed before the visitor scrolled down here
    let inView = false;
    let next = 0;
    const watch = () => {
      clearTimeout(next);
      if (!inView || now.current.phase !== 'waiting') return;
      const rest = midnight - Date.now();
      const soon = () => (rest <= 0 && inView && player.things ? go('open') : watch());
      next = setTimeout(soon, rest <= 0 ? 700 : Math.min(1000, Math.max(rest, 250)));
    };
    const watcher = new IntersectionObserver(
      ([entry]) => {
        inView = entry.intersectionRatio > 0.44;
        // opened early: closed again once the visitor has gone back up the page (below, everything would move)
        if (entry.intersectionRatio < 0.35 && entry.boundingClientRect.top > 0 && now.current.phase === 'open' && Date.now() < midnight) go('waiting');
        watch();
      },
      { threshold: [0.35, 0.45] },
    );
    watcher.observe(host.current);
    const ticking = still ? setInterval(() => player.draw(), 1000) : 0;
    return () => {
      clearTimeout(next);
      clearInterval(ticking);
      watcher.disconnect();
      window.removeEventListener('resize', measure);
      live.current = null;
      player.close();
    };
  }, [bare, near, section, still, year]);

  const open = phase === 'open' || (bare && left.over);
  const words = copy(year)[open ? (left.over ? 'begun' : 'early') : 'waiting'];
  const entered = open && !bare;

  return (
    <section ref={section} className={`ltf nyd is-${open ? 'open' : phase}${bare ? ' is-bare' : ''}${still ? ' is-still' : ''}`} aria-labelledby="nyd-title">
      <div ref={pin} className="nyd-pin">
        {bare ? (
          <PlainNumbers year={year} />
        ) : (
          <div
            ref={host}
            className="nyd-scene"
            role="img"
            aria-label={
              open
                ? `Through the open doors to ${year}, out on a terrace with roses: all of Toronto around the CN Tower, and fireworks shaped like flowers`
                : `Two tall ivory doors under an arch of roses; their four panels count the days, hours, minutes and seconds to ${year}`
            }
          />
        )}
        <div ref={said} className="nyd-words">
          <div key={words.title} className="nyd-say">
            <p className="nyd-kicker">{words.kicker}</p>
            <h2 id="nyd-title" className="nyd-title">
              {words.title}
            </h2>
            <p className="nyd-text">{words.text}</p>
          </div>
          {entered && (
            <p className="nyd-hint">
              <ChevronsDown size={18} /> Scroll to walk in
            </p>
          )}
          {!left.over && !entered && (
            <p className="nyd-left" role="timer">
              <b>{inWords(left)}</b> to go
            </p>
          )}
          {!entered && (
            <p className="nyd-actions">
              {!bare && !(left.over && phase === 'waiting') && (
                <button type="button" className="nyd-btn" onClick={openEarly} aria-disabled={phase === 'counting' || undefined}>
                  {phase === 'counting' ? <DoorClosed size={17} /> : <DoorOpen size={17} />}
                  <span>{phase === 'counting' ? `Opening In ${ten}` : 'Open Them Early'}</span>
                </button>
              )}
              <Link to="/shop-all" className={`nyd-btn${bare ? '' : ' is-ghost'}`}>
                <span>Shop New Year Flowers</span>
                <ChevronRight size={16} />
              </Link>
            </p>
          )}
          <p className="ltf-sr-only" role="status">
            {phase === 'counting' ? 'Ten seconds until the doors open' : phase === 'open' ? `The doors are open. Happy New Year ${year}!` : ''}
          </p>
        </div>
        {entered && (
          <p ref={shop} className="nyd-shop" style={{ visibility: 'hidden' }}>
            <Link to="/shop-all" className="nyd-btn">
              <Flower2 size={19} />
              <span>Shop Flowers</span>
            </Link>
          </p>
        )}
      </div>
    </section>
  );
}
