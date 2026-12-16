import { Link } from 'react-router-dom';
import { ChevronRight, Phone } from 'lucide-react';
import { SafeImage } from '../common/SafeImage.jsx';
import { BUSINESS_INFO } from '../../data/site.js';
import { OccasionAnimationLayer } from './OccasionAnimationLayer.jsx';

// =====================================================
// OCCASION HERO — three compositions chosen per occasion:
//  banner : full-bleed editorial photograph, copy on its open side (Birthday, Love, Wedding)
//  split  : deep-toned stage with an arched photo collage (Romance)
//  calm   : quiet ivory panel, no motion (Sympathy)
// =====================================================

function Heading({ lines, as: Tag = 'h1' }) {
  return (
    <Tag className="ocx-hero-title">
      {lines.map((line, i) => (
        <span key={line} className={`ocx-hero-line is-${i}`}>
          {line}
        </span>
      ))}
    </Tag>
  );
}

function Actions({ hero }) {
  const secondary = hero.secondary;
  return (
    <div className="ocx-hero-actions">
      <a href="#ocx-shop" className="ocx-btn is-primary">
        <span>{hero.cta}</span>
        <ChevronRight size={16} />
      </a>
      {secondary?.phone ? (
        <a href={BUSINESS_INFO.phoneHref} className="ocx-btn is-ghost">
          <Phone size={15} />
          <span>
            {secondary.label} · {BUSINESS_INFO.phone}
          </span>
        </a>
      ) : secondary ? (
        <Link to={secondary.to} className="ocx-btn is-ghost">
          <span>{secondary.label}</span>
        </Link>
      ) : null}
    </div>
  );
}

// Birthday: a gilded "Happy Birthday" seal with rotating lettering.
function BirthdayStamp({ stamp }) {
  return (
    <div className="ocx-stamp" aria-hidden="true">
      <svg viewBox="0 0 120 120">
        <defs>
          <path id="ocx-stamp-ring" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" />
        </defs>
        <circle cx="60" cy="60" r="56" className="ocx-stamp-disc" />
        <circle cx="60" cy="60" r="33" className="ocx-stamp-inner" />
        <g className="ocx-stamp-spin">
          <text className="ocx-stamp-ring-text">
            <textPath href="#ocx-stamp-ring">CELEBRATE · ANOTHER · BEAUTIFUL · YEAR ·</textPath>
          </text>
        </g>
        <text x="60" y="57" className="ocx-stamp-top">{stamp.top}</text>
        <text x="60" y="74" className="ocx-stamp-bottom">{stamp.bottom}</text>
      </svg>
    </div>
  );
}

// Sympathy: a quiet remembrance seal — a white lily with slowly turning lettering.
function RemembranceSeal({ seal }) {
  return (
    <div className="ocx-seal" aria-hidden="true">
      <svg viewBox="0 0 140 140">
        <defs>
          <path id="ocx-seal-ring" d="M70,70 m-52,0 a52,52 0 1,1 104,0 a52,52 0 1,1 -104,0" />
        </defs>
        <circle cx="70" cy="70" r="66" className="ocx-seal-disc" />
        <circle cx="70" cy="70" r="40" className="ocx-seal-inner" />
        <g className="ocx-seal-spin">
          <text className="ocx-seal-ring-text">
            <textPath href="#ocx-seal-ring">{seal.ring}</textPath>
          </text>
        </g>
        <g className="ocx-seal-lily" transform="translate(70 72)">
          <path d="M0 14C-2 18 -1 24 0 28" className="ocx-seal-stem" />
          <path d="M0 14C-9 12-17 8-21 1C-13 0-5 5 0 14Z" />
          <path d="M0 14C9 12 17 8 21 1C13 0 5 5 0 14Z" />
          <path d="M0 13C-8 7-12-3-11-13C-5-8-1 1 0 13Z" />
          <path d="M0 13C8 7 12-3 11-13C5-8 1 1 0 13Z" />
          <path d="M0-24C6-14 6 0 0 13C-6 0-6-14 0-24Z" />
          <g className="ocx-seal-stamen">
            <circle cx="-4" cy="-2" r="1.3" />
            <circle cx="0" cy="-5" r="1.3" />
            <circle cx="4" cy="-2" r="1.3" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Badges({ badges }) {
  if (!badges?.length) return null;
  return (
    <ul className="ocx-hero-badges">
      {badges.map((b) => (
        <li key={b}>
          <span aria-hidden="true">✦</span>
          {b}
        </li>
      ))}
    </ul>
  );
}

function BannerHero({ config }) {
  const { hero, animation, key } = config;
  return (
    <section className="ocx-hero is-banner">
      <div className="ocx-hero-media">
        <SafeImage src={hero.image.src} webp={hero.image.webp} alt={hero.imageAlt} wrapperClassName="ocx-hero-img" className="ocx-hero-img-el" loading="eager" fetchPriority="high" />
        <div className="ocx-hero-wash" />
      </div>
      <OccasionAnimationLayer recipe={animation} />
      {key === 'wedding' && <div className="ocx-hero-frame" aria-hidden="true" />}
      <div className="ocx-hero-inner">
        <div className="ocx-hero-copy">
          <p className="ocx-eyebrow">{hero.eyebrow}</p>
          <Heading lines={hero.heading} />
          <span className="ocx-hero-rule" aria-hidden="true" />
          <p className="ocx-hero-text">{hero.text}</p>
          <Actions hero={hero} />
          <Badges badges={hero.badges} />
        </div>
        {hero.stamp && <BirthdayStamp stamp={hero.stamp} />}
      </div>
    </section>
  );
}

function SplitHero({ config }) {
  const { hero, animation } = config;
  const [main, second] = hero.images;
  return (
    <section className="ocx-hero is-split">
      <OccasionAnimationLayer recipe={animation} />
      <div className="ocx-hero-inner">
        <div className="ocx-hero-copy">
          <p className="ocx-eyebrow">{hero.eyebrow}</p>
          <Heading lines={hero.heading} />
          <span className="ocx-hero-rule" aria-hidden="true" />
          <p className="ocx-hero-text">{hero.text}</p>
          <Actions hero={hero} />
          {hero.quote && <p className="ocx-hero-quote">{hero.quote}</p>}
        </div>
        <div className="ocx-collage" aria-hidden="false">
          <div className="ocx-arch is-main">
            <SafeImage src={main.src} webp={main.webp} alt={hero.imageAlt} wrapperClassName="ocx-arch-img" className="ocx-arch-img-el" loading="eager" fetchPriority="high" />
          </div>
          <div className="ocx-arch is-second">
            <SafeImage src={second.src} webp={second.webp} alt="" wrapperClassName="ocx-arch-img" className="ocx-arch-img-el" />
          </div>
          <span className="ocx-collage-ring" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}

function CalmHero({ config }) {
  const { hero } = config;
  return (
    <section className="ocx-hero is-calm">
      <div className="ocx-hero-inner">
        <div className="ocx-hero-copy">
          <p className="ocx-eyebrow">{hero.eyebrow}</p>
          <Heading lines={hero.heading} />
          <span className="ocx-hero-rule" aria-hidden="true" />
          <p className="ocx-hero-text">{hero.text}</p>
          <Actions hero={hero} />
        </div>
        <div className="ocx-calm-photo">
          <SafeImage src={hero.image.src} webp={hero.image.webp} alt={hero.imageAlt} wrapperClassName="ocx-calm-img" className="ocx-calm-img-el" loading="eager" fetchPriority="high" />
          <span className="ocx-calm-light" aria-hidden="true" />
          {hero.seal && <RemembranceSeal seal={hero.seal} />}
        </div>
      </div>
    </section>
  );
}

export function OccasionHero({ config }) {
  if (config.hero.layout === 'split') return <SplitHero config={config} />;
  if (config.hero.layout === 'calm') return <CalmHero config={config} />;
  return <BannerHero config={config} />;
}

export default OccasionHero;
