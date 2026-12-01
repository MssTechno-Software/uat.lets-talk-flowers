import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Check,
  Clock,
  Flower2,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  ShoppingBag,
  Sparkles,
  Truck,
} from 'lucide-react';
import { FaFacebookF, FaInstagram, FaTiktok } from 'react-icons/fa6';

import '../styles/contact.css';
import contactBanner from '../assets/images/hero/Contact_Banner.png';
import { PageTitle } from '../components/Common.jsx';
import { Breadcrumbs, SectionHeading } from '../components/common/StateFeedback.jsx';
import { QuoteForm } from '../components/forms/QuoteForm.jsx';
import { BUSINESS_INFO } from '../data/site.js';
import { DELIVERY_LOCATIONS } from '../data/navigation.js';

/* ---------------------------------------------------------
   DATA
--------------------------------------------------------- */

const SOCIAL_LINKS = [
  {
    name: 'Instagram',
    handle: '@letstalkflowers.ca',
    cta: 'Follow us',
    href: 'https://www.instagram.com/letstalkflowers.ca/',
    Icon: FaInstagram,
    className: 'is-instagram',
  },
  {
    name: 'Facebook',
    handle: "Let's Talk Flowers",
    cta: 'Like our page',
    href: 'https://www.facebook.com/share/1FHuS9HZoh/',
    Icon: FaFacebookF,
    className: 'is-facebook',
  },
  {
    name: 'TikTok',
    handle: '@letstalkflower',
    cta: 'Watch our videos',
    href: 'https://www.tiktok.com/@letstalkflower?lang=en',
    Icon: FaTiktok,
    className: 'is-tiktok',
  },
];

/* Direct store links (tracking parameters removed).
   Logos come from CDNs; if one fails, a text wordmark is shown. */
const DELIVERY_PARTNERS = [
  {
    name: 'Uber Eats',
    description: "Order from Let's Talk Flowers on Uber Eats.",
    href: 'https://www.ubereats.com/ca/store/lets-talk-flowers/OG_4xl_4VAS2xQUpCInJow',
    logo: 'https://cdn.simpleicons.org/ubereats/06C167',
    color: '#06c167',
    className: 'is-uber',
  },
  {
    name: 'SkipTheDishes',
    description: 'Find our flowers on SkipTheDishes in Toronto.',
    href: 'https://www.skipthedishes.com/city-flower-shops/toronto',
    logo: 'https://www.google.com/s2/favicons?domain=skipthedishes.com&sz=128',
    color: '#ff8000',
    className: 'is-skip',
  },
  {
    name: 'DoorDash',
    description: 'Order from our Danforth Ave store on DoorDash.',
    href: 'https://www.doordash.com/store/lets-talk-flowers-danforth-ave-toronto-52363083/',
    logo: 'https://cdn.simpleicons.org/doordash/FF3008',
    color: '#ff3008',
    className: 'is-doordash',
  },
];

const MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=' +
  encodeURIComponent(BUSINESS_INFO.address);

/* ---------------------------------------------------------
   HELPERS
--------------------------------------------------------- */

/** Fades + slides content in when it scrolls into view. */
function Reveal({ children, delay = 0, className = '' }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    if (!('IntersectionObserver' in window)) {
      setVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`contact-reveal ${visible ? 'is-visible' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

/** Partner logo with a text fallback if the CDN image fails. */
function PartnerLogo({ name, src, withName = true }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return <span className="contact-partner-wordmark">{name}</span>;
  }

  return (
    <>
      <img
        className="contact-partner-logo"
        src={src}
        alt={`${name} logo`}
        loading="lazy"
        onError={() => setFailed(true)}
      />
      {withName && <span className="contact-partner-name">{name}</span>}
    </>
  );
}

/* ---------------------------------------------------------
   BANNER + QUICK ACTIONS
--------------------------------------------------------- */

function ContactBanner() {
  return (
    <section className="contact-banner-card">
      <h1 className="contact-sr-only">Contact Let's Talk Flowers</h1>
      <img
        src={contactBanner}
        alt="Let's Talk Flowers — Contact Us. We'd love to hear from you."
        fetchPriority="high"
      />
    </section>
  );
}

/** Sits BELOW the banner (no overlap), same width as the banner. */
function QuickActions() {
  const items = [
    {
      label: 'Call us',
      value: BUSINESS_INFO.phone,
      href: BUSINESS_INFO.phoneHref,
      Icon: Phone,
    },
    {
      label: 'Email us',
      value: 'Send a message',
      href: BUSINESS_INFO.emailHref,
      Icon: Mail,
    },
    {
      label: 'Visit us',
      value: 'Get directions',
      href: MAPS_URL,
      Icon: Navigation,
      external: true,
    },
    {
      label: 'Custom order',
      value: 'Send an enquiry',
      href: '#enquiry',
      Icon: MessageCircle,
    },
  ];

  return (
    <nav className="contact-quick" aria-label="Quick contact actions">
      {items.map(({ label, value, href, Icon, external }) => (
        <a
          key={label}
          href={href}
          className="contact-quick-item"
          {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
        >
          <span className="contact-quick-icon">
            <Icon size={20} />
          </span>
          <span className="contact-quick-text">
            <small>{label}</small>
            <strong>{value}</strong>
          </span>
        </a>
      ))}
    </nav>
  );
}

/* ---------------------------------------------------------
   CONTACT DETAILS
--------------------------------------------------------- */

function ContactDetails() {
  return (
    <section className="contact-section" id="contact-details">
      <Reveal>
        <SectionHeading
          eyebrow="WE ARE HERE FOR YOU"
          title="Let's Talk"
          subtitle="Reach our team, visit our boutique or send us an enquiry."
        />
      </Reveal>

      <div className="contact-info-grid">
        <Reveal delay={0}>
          <a
            href={MAPS_URL}
            target="_blank"
            rel="noreferrer"
            className="contact-info-card"
          >
            <span className="contact-info-icon">
              <MapPin />
            </span>
            <span className="contact-info-label">VISIT OUR STORE</span>
            <strong>{BUSINESS_INFO.address}</strong>
            <span className="contact-card-action">
              Get Directions <ArrowRight size={14} />
            </span>
          </a>
        </Reveal>

        <Reveal delay={90}>
          <a href={BUSINESS_INFO.phoneHref} className="contact-info-card">
            <span className="contact-info-icon">
              <Phone />
            </span>
            <span className="contact-info-label">CALL OUR TEAM</span>
            <strong>{BUSINESS_INFO.phone}</strong>
            <span className="contact-card-action">
              Call Us <ArrowRight size={14} />
            </span>
          </a>
        </Reveal>

        <Reveal delay={180}>
          <a href={BUSINESS_INFO.emailHref} className="contact-info-card">
            <span className="contact-info-icon">
              <Mail />
            </span>
            <span className="contact-info-label">EMAIL US</span>
            <strong>{BUSINESS_INFO.email}</strong>
            <span className="contact-card-action">
              Send Email <ArrowRight size={14} />
            </span>
          </a>
        </Reveal>

        <Reveal delay={270}>
          <div className="contact-info-card">
            <span className="contact-info-icon">
              <Clock />
            </span>
            <span className="contact-info-label">STORE HOURS</span>
            <div className="contact-hours">
              {BUSINESS_INFO.hours.map((hour) => (
                <p key={hour.days}>
                  <strong>{hour.days}</strong>
                  <span>{hour.time}</span>
                </p>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------
   DELIVERY ANIMATION (rider on a bike carrying flowers)
--------------------------------------------------------- */

const PHASE_LABELS = [
  'Order placed',
  'Rider picked up the bouquet',
  'On the way to you',
  'Delivered to your doorstep',
];

function Wheel({ cx }) {
  const d =
    `M${cx} 59V89M${cx - 15} 74H${cx + 15}` +
    `M${cx - 10.6} 63.4L${cx + 10.6} 84.6M${cx + 10.6} 63.4L${cx - 10.6} 84.6`;

  return (
    <g className="bike-wheel">
      <circle className="bike-tire" cx={cx} cy="74" r="15" />
      <path className="bike-spoke" d={d} />
    </g>
  );
}

function BikeSvg() {
  return (
    <svg className="bike-svg" viewBox="0 0 150 100" aria-hidden="true">
      {/* speed lines */}
      <g className="bike-speed">
        <path d="M-4 38H-20M0 52H-26M-4 66H-18" />
      </g>

      {/* rear rack + delivery bag */}
      <path className="bike-line" d="M10 60H46M30 74L22 60" />
      <rect className="bike-bag" x="4" y="28" width="38" height="30" rx="7" />
      <rect className="bike-bag-lid" x="4" y="28" width="38" height="9" rx="4" />

      {/* back leg */}
      <g className="bike-leg is-back">
        <path className="bike-leg-line" d="M52 42L70 58L65 76" />
        <path className="bike-shoe" d="M61 77H72" />
      </g>

      {/* frame */}
      <path
        className="bike-frame"
        d="M30 74L52 48H94L118 74M52 48L66 74L94 48M30 74H66M94 48L100 30H110"
      />
      <path className="bike-seat" d="M43 40H58" />
      <circle className="bike-crank" cx="66" cy="74" r="3.5" />

      {/* wheels */}
      <Wheel cx={30} />
      <Wheel cx={118} />

      {/* rider body */}
      <path className="bike-torso" d="M52 40L72 22" />

      {/* front leg */}
      <g className="bike-leg">
        <path className="bike-leg-line" d="M52 42L70 58L65 76" />
        <path className="bike-shoe" d="M61 77H72" />
      </g>

      {/* arm + hand */}
      <path className="bike-arm" d="M72 25L92 32L106 30" />
      <circle className="bike-skin" cx="106" cy="30" r="3" />

      {/* head + helmet */}
      <circle className="bike-skin" cx="78" cy="13" r="7" />
      <path className="bike-helmet" d="M70 13A8 8 0 0 1 86 11L86 14H70Z" />

      {/* bouquet in the front basket */}
      <g className="bike-bouquet">
        <path className="bike-line" d="M110 30L114 42" />
        <path
          d="M118 42V33M125 42V30M131 42V34"
          stroke="#5f7d3a"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
        />
        <circle cx="118" cy="33" r="5" fill="#f08aa0" />
        <circle cx="125" cy="28" r="6" fill="#e5566f" />
        <circle cx="125" cy="28" r="2" fill="#f7b3c0" />
        <circle cx="131" cy="33" r="5" fill="#fff" stroke="#f3c0cb" strokeWidth="1.5" />
        <path d="M112 42H134L131 56H115Z" fill="#c9a27a" />
      </g>
    </svg>
  );
}

function StoreSvg() {
  return (
    <svg viewBox="0 0 120 110" aria-hidden="true">
      <rect x="12" y="46" width="96" height="58" fill="#fff" stroke="#eadbc8" strokeWidth="2" />
      <path d="M6 46L16 22H104L114 46Z" fill="#b85f73" />
      <path d="M38 22L34 46M60 22V46M82 22L86 46" stroke="#fff" strokeOpacity=".4" strokeWidth="6" />
      <rect x="22" y="58" width="42" height="30" rx="3" fill="#fbf0ee" stroke="#eadbc8" />
      <circle cx="32" cy="80" r="5" fill="#f08aa0" />
      <circle cx="43" cy="75" r="6" fill="#e5566f" />
      <circle cx="54" cy="80" r="5" fill="#fff" stroke="#f3c0cb" />
      <rect x="74" y="58" width="22" height="46" rx="3" fill="#68651c" />
      <circle cx="91" cy="82" r="1.6" fill="#fff" />
      <rect x="4" y="104" width="112" height="4" rx="2" fill="#eadbc8" />
    </svg>
  );
}

function HouseSvg() {
  return (
    <svg viewBox="0 0 120 110" aria-hidden="true">
      <rect x="82" y="14" width="10" height="26" fill="#d9b9a6" />
      <path d="M8 50L60 10L112 50Z" fill="#b85f73" />
      <rect x="18" y="50" width="84" height="54" fill="#fff" stroke="#eadbc8" strokeWidth="2" />
      <rect x="28" y="62" width="24" height="22" rx="3" fill="#fbf0ee" stroke="#eadbc8" />
      <path d="M40 62V84M28 73H52" stroke="#eadbc8" />
      <rect className="house-door" x="68" y="60" width="22" height="44" rx="3" />
      <circle cx="85" cy="83" r="1.6" fill="#fff" />
      <rect x="62" y="104" width="34" height="5" rx="2" fill="#eadbc8" />
    </svg>
  );
}

function DoorstepBouquet() {
  return (
    <svg viewBox="0 0 40 44" aria-hidden="true">
      <path d="M10 22H30L24 42H16Z" fill="#f5e1d0" stroke="#d9b9a6" strokeWidth="1.5" />
      <path d="M14 22V16M21 22V11M27 22V17" stroke="#5f7d3a" strokeWidth="2" strokeLinecap="round" />
      <circle cx="14" cy="15" r="6" fill="#f08aa0" />
      <circle cx="21" cy="10" r="7" fill="#e5566f" />
      <circle cx="21" cy="10" r="2.4" fill="#f7b3c0" />
      <circle cx="28" cy="16" r="6" fill="#fff" stroke="#f3c0cb" strokeWidth="1.5" />
      <path d="M13 30H27" stroke="#b85f73" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function DeliveryScene({ partner, phase }) {
  return (
    <div
      className={`delivery-stage phase-${phase}`}
      style={{ '--partner-color': partner.color }}
      aria-hidden="true"
    >
      <span className="delivery-cloud" />
      <span className="delivery-cloud is-2" />

      <div className="delivery-status">
        <span className="delivery-status-dot" />
        <strong>{partner.name}</strong>
        <span>· {PHASE_LABELS[phase]}</span>
      </div>

      <span className="delivery-label is-store">Let's Talk Flowers</span>
      <span className="delivery-label is-home">Your doorstep</span>

      <div className="delivery-store">
        <span className="delivery-order-bubble">New order!</span>
        <StoreSvg />
      </div>

      <div className="delivery-house">
        <span className="delivery-done">
          <Check size={18} strokeWidth={3} />
        </span>
        <HouseSvg />
        <span className="delivery-doorstep">
          <DoorstepBouquet />
        </span>
      </div>

      <div className="delivery-ground" />
      <div className="delivery-road" />

      <div className="delivery-bike">
        <div className="delivery-bike-inner">
          <span className="bike-puff" />
          <span className="bike-puff is-2" />
          <BikeSvg />
          <span className="bike-logo">
            <PartnerLogo name={partner.name} src={partner.logo} withName={false} />
          </span>
        </div>
      </div>
    </div>
  );
}

function DeliveryPartners() {
  const [index, setIndex] = useState(0);
  const [runId, setRunId] = useState(0);
  const [phase, setPhase] = useState(0);

  /* One delivery takes ~10.5s, then the next partner takes over. */
  useEffect(() => {
    setPhase(0);
    const timers = [
      setTimeout(() => setPhase(1), 1300),
      setTimeout(() => setPhase(2), 2700),
      setTimeout(() => setPhase(3), 6900),
      setTimeout(() => {
        setPhase(0);
        setIndex((i) => (i + 1) % DELIVERY_PARTNERS.length);
        setRunId((r) => r + 1);
      }, 10500),
    ];
    return () => timers.forEach(clearTimeout);
  }, [runId]);

  const selectPartner = (i) => {
    setPhase(0);
    setIndex(i);
    setRunId((r) => r + 1);
  };

  const active = DELIVERY_PARTNERS[index];

  return (
    <section className="contact-partners-section">
      <Reveal>
        <div className="contact-centered-heading">
          <span className="contact-eyebrow">
            <Flower2 size={13} /> FLOWERS AT YOUR DOORSTEP
          </span>
          <h2>Our Delivery Partners</h2>
          <p>
            Prefer ordering through your favourite app? Our bouquets ride with
            these trusted delivery platforms, straight from our boutique to
            your door.
          </p>
        </div>
      </Reveal>

      <Reveal>
        <DeliveryScene key={runId} partner={active} phase={phase} />

        <div className="delivery-controls">
          <div className="delivery-pills" role="tablist" aria-label="Delivery partners">
            {DELIVERY_PARTNERS.map((partner, i) => (
              <button
                key={partner.name}
                type="button"
                role="tab"
                aria-selected={i === index}
                className={`delivery-pill ${i === index ? 'is-active' : ''}`}
                style={{ '--partner-color': partner.color }}
                onClick={() => selectPartner(i)}
              >
                <span className="delivery-pill-dot" />
                {partner.name}
              </button>
            ))}
          </div>

          <a
            href={active.href}
            target="_blank"
            rel="noreferrer"
            className="delivery-order-btn"
            style={{ '--partner-color': active.color }}
          >
            Order on {active.name} <ArrowRight size={16} />
          </a>
        </div>
      </Reveal>

      <div className="contact-partners-grid">
        {DELIVERY_PARTNERS.map((partner, i) => (
          <Reveal key={partner.name} delay={i * 120}>
            <a
              href={partner.href}
              target="_blank"
              rel="noreferrer"
              className={`contact-partner-card ${partner.className} ${
                i === index ? 'is-live' : ''
              }`}
            >
              <span className="contact-partner-logo-wrap">
                <PartnerLogo name={partner.name} src={partner.logo} />
              </span>
              <span className="contact-partner-description">
                {partner.description}
              </span>
              <span className="contact-partner-link">
                Visit Platform <ArrowRight size={15} />
              </span>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------------------------------------------------------
   DELIVERY COVERAGE / LOCATION / SOCIAL / ENQUIRY
--------------------------------------------------------- */

function DeliveryCoverage() {
  return (
    <section className="contact-delivery-section">
      <Reveal>
        <div className="contact-delivery-heading">
          <span className="contact-eyebrow">TORONTO &amp; GTA</span>
          <h2>Where We Deliver</h2>
          <p>
            Explore our listed delivery locations. Final availability and
            delivery charges are confirmed at checkout.
          </p>
        </div>
      </Reveal>

      <div className="contact-delivery-grid">
        {DELIVERY_LOCATIONS.map((location, index) => (
          <Reveal
            key={`${location.city}-${location.postalCode}`}
            delay={(index % 6) * 60}
          >
            <div className="contact-delivery-item">
              <span className="contact-delivery-icon">
                <Truck size={17} />
              </span>
              <div>
                <strong>
                  {location.city}, {location.province}
                </strong>
                <span>{location.zoneLabel}</span>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <a href="/delivery-areas" className="contact-secondary-btn">
        Explore Delivery Information <ArrowRight size={16} />
      </a>
    </section>
  );
}

function StoreLocation() {
  return (
    <Reveal>
      <section className="contact-location-section">
        <div className="contact-location-copy">
          <span className="contact-eyebrow">COME SAY HELLO</span>
          <h2>Visit Our Toronto Boutique</h2>
          <p>
            We'd love to welcome you to our store and help you find the perfect
            flowers for your occasion.
          </p>

          <div className="contact-location-address">
            <MapPin size={21} />
            <strong>{BUSINESS_INFO.address}</strong>
          </div>

          <a
            href={MAPS_URL}
            target="_blank"
            rel="noreferrer"
            className="contact-primary-btn"
          >
            Open Google Maps <ArrowRight size={17} />
          </a>
        </div>

        <div className="contact-map-frame">
          <iframe
            title="Let's Talk Flowers store location"
            src={`https://www.google.com/maps?q=${encodeURIComponent(
              BUSINESS_INFO.address
            )}&output=embed`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </section>
    </Reveal>
  );
}

function SocialConnect() {
  return (
    <section className="contact-social-section">
      <Reveal>
        <span className="contact-eyebrow">
          <Sparkles size={13} /> FOLLOW OUR JOURNEY
        </span>
        <h2>Stay Connected With Us</h2>
        <p>
          Follow along for beautiful bouquets, fresh arrivals, seasonal
          collections and floral inspiration.
        </p>
      </Reveal>

      <div className="contact-social-grid">
        {SOCIAL_LINKS.map(({ name, handle, cta, href, Icon, className }, i) => (
          <Reveal key={name} delay={i * 120}>
            <a
              href={href}
              target="_blank"
              rel="noreferrer"
              className={`contact-social-card ${className}`}
              aria-label={`${name} — ${handle}`}
            >
              <span className="contact-social-icon">
                <Icon size={22} />
              </span>
              <div>
                <strong>{name}</strong>
                <span>{handle}</span>
                <em>{cta}</em>
              </div>
              <ArrowRight size={18} className="contact-social-arrow" />
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function ContactEnquiry() {
  return (
    <Reveal>
      <section className="contact-enquiry-section" id="enquiry">
        <div className="contact-enquiry-copy">
          <span className="contact-eyebrow">
            LET'S CREATE SOMETHING BEAUTIFUL
          </span>
          <h2>Have Something Special in Mind?</h2>
          <p>
            Whether it's a custom bouquet, wedding flowers, corporate event or
            a question about an order, send us your enquiry.
          </p>
          <div className="contact-enquiry-points">
            <span>
              <ShoppingBag size={17} /> Custom flower orders
            </span>
            <span>
              <Truck size={17} /> Delivery enquiries
            </span>
            <span>
              <Mail size={17} /> General questions
            </span>
          </div>
        </div>

        <div className="contact-enquiry-form">
          <QuoteForm compact />
        </div>
      </section>
    </Reveal>
  );
}

/* ---------------------------------------------------------
   PAGE
--------------------------------------------------------- */
export default function ContactPage() {
  return (
    <div className="ltf contact-page animate-fade-up">
      <PageTitle title="Contact Let's Talk Flowers" />

      {/* Same side spacing as the home hero (45px desktop / 18px mobile) */}
      <div className="contact-hero-block">
        <ContactBanner />
        <QuickActions />
      </div>

      <div className="contact-page-wrap">
        <Breadcrumbs items={[{ label: 'Contact Us' }]} />

        <ContactDetails />
        <DeliveryPartners />
        <DeliveryCoverage />
        <StoreLocation />
        <SocialConnect />
        <ContactEnquiry />
      </div>
    </div>
  );
}