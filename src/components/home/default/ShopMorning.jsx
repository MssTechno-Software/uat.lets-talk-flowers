import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, ChevronsDown, Pause, Play } from 'lucide-react';
import { MEDIA } from '../../../data/media.js';
import { prefersReducedMotion } from '../../flower-gallery/useReveal.js';
import { useNear } from '../../occasion/tributeKit.jsx';
import { clamp, ease, inTurn } from '../newyear/bloomStage.js';
import { FONTS, PARTS, STILL, STOPS, build, paint } from './shopScene.js';
import '../../../styles/shop-morning.css';

// =====================================================
// SHOP MORNING — the 3D story of the everyday homepage, between "Shop By Occasion" and "Shop All Flowers".
//
// One stage that stays in view while the visitor scrolls through a morning at the flower shop: it opens, stems are
// chosen from the buckets, they are tied, wrapped and signed by hand, and the bouquet stands ready to be delivered.
// What the words say is what the site says elsewhere (HOME_FAQ in src/seo/core.js).
// With reduced motion, or when the visitor saves data, one still picture stands above all the words; without WebGL
// a photograph of the studio takes its place. The scene is in shopScene.js, the renderer in bloomStage.js.
// =====================================================

const UPRIGHT = '(max-aspect-ratio: 11/10)'; // phones: the scene above, the words below (see shop-morning.css)
const WORDS = [
  {
    step: 'Opening',
    kicker: '803 Danforth Ave, Toronto',
    title: 'Good Morning From Our Flower Shop',
    text: 'The awning rolls out, the sign turns over and the buckets come into bloom.',
  },
  {
    step: 'Choosing',
    kicker: 'Hand-selected',
    title: 'Chosen stem by stem',
    text: 'We hand-select fresh blooms, one stem at a time, and design every arrangement ourselves.',
  },
  {
    step: 'Tying',
    kicker: 'Made in our studio',
    title: 'Tied by hand, signed with a card',
    text: 'Paper, ribbon and your own words. Every floral order comes with a complimentary handwritten card.',
  },
  {
    step: 'Ready',
    kicker: 'Same-day delivery',
    title: 'Ready for their door today',
    text: 'Order before 2:00 PM EST and we hand-deliver across Toronto and the GTA the same day, chilled in water and never in a cardboard box.',
  },
];

const savesData = () => typeof navigator !== 'undefined' && Boolean(navigator.connection?.saveData);
const headerHeight = () => document.querySelector('.ltf-header')?.offsetHeight ?? 0;

const FLORIST = `${import.meta.env.BASE_URL}home/florist`;
const GREETS = 4; // the second of her film at which she smiles at us: the picture before it plays, and where it begins
/** The florist behind the shop window; the shop opens without her when she cannot be fetched. */
const floristPicture = () =>
  new Promise((done) => {
    const picture = new Image();
    picture.onload = () => done(picture);
    picture.onerror = () => done(null);
    picture.src = `${FLORIST}.webp`;
  });
/** Her film; a browser that will not play it keeps the picture. */
function floristFilm() {
  const film = document.createElement('video');
  Object.assign(film, { muted: true, loop: true, playsInline: true, preload: 'auto' });
  film.addEventListener('loadedmetadata', () => {
    film.currentTime = GREETS;
  }, { once: true });
  film.src = `${FLORIST}.mp4`;
  return film;
}

export default function ShopMorning() {
  const [still] = useState(() => prefersReducedMotion() || savesData());
  const [section, near] = useNear('900px');
  const [playing, setPlaying] = useState(true);
  const [part, setPart] = useState(0);
  const [bare, setBare] = useState(false); // no WebGL
  const stageBox = useRef(null);
  const host = useRef(null);
  const words = useRef([]);
  const alive = useRef(true);
  alive.current = playing;

  useEffect(() => {
    if (!near || bare) return undefined;
    const root = section.current;
    const box = stageBox.current;
    const header = document.querySelector('.ltf-header');
    const texts = [...words.current];
    const pointer = { x: 0, y: 0, toX: 0, toY: 0 };
    let phone = window.matchMedia(UPRIGHT).matches;
    let things = null;
    let film = null;
    let filmed = -1; // the moment of it that is on the stage
    let rolling = false;
    let top = 0;
    let from = 0; // where the section begins on the page, and how far it scrolls
    let length = 1;
    let scrolled = window.scrollY;
    let gone = false;
    let onScreen = false;
    let next = 0;
    let before = 0;
    let p = 0;
    let t = 0;

    const roll = (on) => {
      if (!film || on === rolling) return;
      rolling = on;
      if (on) film.play().catch(() => {});
      else film.pause();
    };
    const goal = () => clamp((scrolled + top - from) / length);
    const show = () => {
      if (!box.isConnected) return; // the visitor has just left the page
      if (things && !things.stage.lost) {
        if (film && film.readyState > 1 && !film.seeking && film.played.length && film.currentTime !== filmed) {
          filmed = film.currentTime;
          things.stage.film(film, things.room.florist);
        }
        paint(things, still ? STILL : p, still ? 6 : t, pointer, phone);
        things.stage.show();
      }
      if (still) return;
      PARTS.forEach((start, i) => {
        const a = i ? ease(p, start, start + 0.05) : 1;
        const b = i < PARTS.length - 1 ? ease(p, PARTS[i + 1] - 0.045, PARTS[i + 1] - 0.005) : 0;
        const k = a * (1 - b);
        const { style } = texts[i];
        style.opacity = k;
        style.translate = `0 ${((1 - a) * 26 - b * 18).toFixed(1)}px`;
        style.visibility = k ? 'visible' : 'hidden';
        style.pointerEvents = k > 0.5 ? 'auto' : 'none';
      });
      setPart(PARTS.filter((start) => p >= start - 0.0001).length - 1);
    };
    const tick = (now) => {
      next = requestAnimationFrame(tick);
      const aim = goal();
      const passed = before ? Math.min(now - before, 100) : 16;
      if (before) things?.stage.pace(now - before);
      before = now;
      p = Math.abs(aim - p) < 0.0002 ? aim : p + (aim - p) * (1 - Math.exp(-passed / 130));
      if (alive.current) t += passed / 1000;
      roll(alive.current);
      pointer.x += (pointer.toX - pointer.x) * 0.06;
      pointer.y += (pointer.toY - pointer.y) * 0.06;
      show();
    };
    const wake = () => {
      cancelAnimationFrame(next);
      before = 0;
      const awake = onScreen && !still && !document.hidden;
      if (awake) next = requestAnimationFrame(tick);
      else roll(false);
    };
    const place = () => {
      if (!box.isConnected) return;
      const area = root.getBoundingClientRect();
      scrolled = window.scrollY;
      from = area.top + scrolled;
      length = Math.max(1, area.height - box.offsetHeight);
    };
    const measure = () => {
      top = headerHeight();
      root.style.setProperty('--dsm-top', `${top}px`);
      phone = window.matchMedia(UPRIGHT).matches;
      things?.stage.measure();
      place();
      show();
    };
    const scroll = () => {
      scrolled = window.scrollY;
    };
    const move = (e) => {
      if (e.pointerType !== 'mouse') return;
      const area = box.getBoundingClientRect();
      pointer.toX = ((e.clientX - area.left) / area.width - 0.5) * 2;
      pointer.toY = ((e.clientY - area.top) / area.height - 0.5) * 2;
    };

    measure();
    p = goal();
    // the sign, the card and our name are made with the site's own fonts
    const fonts = document.fonts
      ? Promise.race([Promise.all(FONTS.map((font) => document.fonts.load(font, 'Let’s Talk'))), new Promise((done) => setTimeout(done, 1500))]).catch(() => {})
      : Promise.resolve();
    Promise.all([floristPicture(), fonts])
      .then(([florist]) => inTurn(() => (gone ? null : build(host.current, phone, florist))))
      .then((made) => {
        if (gone) {
          made?.stage.close();
          return;
        }
        things = made;
        things.alone = still; // the words are below, not beside it
        things.stage.onLost = () => setBare(true);
        if (!still && things.room.florist) film = floristFilm();
        wake();
        show();
        host.current.classList.add('is-on');
      })
      .catch((error) => {
        console.warn(error);
        if (!gone) setBare(true);
      });

    const watcher = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      wake();
    });
    const ruler = new ResizeObserver(measure);
    const above = new ResizeObserver(place); // something further up has changed its height
    above.observe(document.body);
    watcher.observe(root);
    ruler.observe(box);
    if (header) ruler.observe(header);
    window.addEventListener('scroll', scroll, { passive: true });
    window.addEventListener('resize', place);
    box.addEventListener('pointermove', move);
    document.addEventListener('visibilitychange', wake);
    return () => {
      gone = true;
      cancelAnimationFrame(next);
      roll(false);
      film?.removeAttribute('src');
      film?.load(); // lets go of the download
      watcher.disconnect();
      ruler.disconnect();
      above.disconnect();
      window.removeEventListener('scroll', scroll);
      window.removeEventListener('resize', place);
      box.removeEventListener('pointermove', move);
      document.removeEventListener('visibilitychange', wake);
      things?.stage.close();
      for (const article of texts) article.removeAttribute('style'); // without the scene they all stand below each other
    };
  }, [bare, near, section, still]);

  const pageTop = () => window.scrollY + section.current.getBoundingClientRect().top - headerHeight();
  const goTo = (i) => window.scrollTo({ top: pageTop() + STOPS[i] * (section.current.offsetHeight - stageBox.current.offsetHeight), behavior: 'smooth' });
  const skip = () => window.scrollTo({ top: pageTop() + section.current.offsetHeight, behavior: 'smooth' });

  const flat = still || bare;
  return (
    <section ref={section} className={`ltf dsm${flat ? ' is-still' : ''}${bare ? ' is-bare' : ''}`} aria-labelledby="dsm-title">
      <div ref={stageBox} className="dsm-stage">
        {bare ? (
          <img className="dsm-photo" src={MEDIA.aboutAtelierStudio.webp} alt="A florist tying a bouquet in a bright flower studio" />
        ) : (
          <div
            ref={host}
            className="dsm-scene"
            role="img"
            aria-label="A flower shop opens in the morning sun and our florist smiles from behind the window, a bouquet in her arms: buckets of tulips, roses, lilies and hydrangeas bloom under a striped awning, and stems rise from them to become a hand-tied bouquet with a ribbon and a card"
          />
        )}
        <div className="dsm-veil" aria-hidden="true" />
        {WORDS.map((one, i) => {
          const Title = i ? 'h3' : 'h2';
          return (
            <article
              key={one.step}
              ref={(node) => {
                words.current[i] = node;
              }}
              className={`dsm-words is-${i}`}
            >
              <p className="dsm-kicker">{one.kicker}</p>
              <Title id={i ? undefined : 'dsm-title'} className="dsm-title">
                {one.title}
              </Title>
              <p className="dsm-text">{one.text}</p>
              {i === 0 && !flat && (
                <p className="dsm-hint">
                  <ChevronsDown size={16} /> Scroll to open the shop
                </p>
              )}
              {i === WORDS.length - 1 && (
                <p className="dsm-actions">
                  <Link to="/shop-all" className="dsm-btn">
                    <span>Shop All Flowers</span>
                    <ChevronRight size={16} />
                  </Link>
                </p>
              )}
            </article>
          );
        })}
        {!flat && (
          <div className="dsm-controls">
            <div className="dsm-steps" role="group" aria-label="Go to a moment of the story">
              {WORDS.map(({ step }, i) => (
                <button key={step} type="button" onClick={() => goTo(i)} aria-current={part === i ? 'step' : undefined}>
                  {step}
                </button>
              ))}
            </div>
            <button type="button" className="dsm-toggle" onClick={() => setPlaying((on) => !on)} aria-label={playing ? 'Pause the movement' : 'Let it move'}>
              {playing ? <Pause size={14} /> : <Play size={14} />}
            </button>
            <button type="button" onClick={skip}>
              Skip
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
