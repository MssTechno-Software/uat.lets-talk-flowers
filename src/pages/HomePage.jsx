import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronLeft,
  ChevronRight,
  Flower2,
  Gift,
  HeartHandshake,
  MapPin,
  Phone,
  Sparkles,
} from 'lucide-react';
import { MEDIA } from '../data/media';
import { BUSINESS_INFO } from '../data/siteConfig';
import { fetchHomepageData } from '../services/storefrontService';
import { SeoHead } from '../components/common/SeoHead';
import { SafeImage } from '../components/common/SafeImage';
import { HomepageSkeleton, ProductGridSkeleton } from '../components/common/SkeletonLoader';
import { ErrorState } from '../components/common/StateFeedback';
import { HeroCarousel } from '../components/home/HeroCarousel';
import { CategoryCard, OccasionCard } from '../components/shop/CategoryCard';
import { ProductCard } from '../components/shop/ProductCard';
import { HorizontalProductCarousel } from '../components/shop/HorizontalProductCarousel';
import { QuoteForm } from '../components/forms/QuoteForm';
import { NewsletterSection } from '../components/forms/NewsletterSection';
import { HomeThemeProvider, useHomeTheme } from '../context/HomeThemeProvider';
import { ChristmasBackdrop } from '../components/common/ChristmasBackdrop';
import ChristmasWorkshop from '../components/home/ChristmasWorkshop';
const BESTSELLER_TABS = [
  { id: 'all', label: 'All Best Sellers', thumb: MEDIA.prodGirlPinks },
  { id: 'summer', label: 'Summer Collection', thumb: MEDIA.prodBlossomWrap },
  { id: 'christmas', label: 'Christmas', thumb: MEDIA.prodChristmasHolly },
  { id: 'roses', label: 'Luxury Roses', thumb: MEDIA.prodSubliminalRoses },
  { id: 'premium', label: 'Signature Reserve', thumb: MEDIA.catPremiumArrangement },
  { id: 'anniversary', label: 'Anniversary', thumb: MEDIA.prodBloomTheory },
];

const ARTISTRY_PILLARS = [
  {
    num: '01',
    title: 'Fresh Cut Daily at Dawn',
    desc: 'Every rose, tulip, amaryllis, and orchid is selected fresh each morning and hand-conditioned for maximum longevity.',
  },
  {
    num: '02',
    title: 'Danforth Ave Floral Designers',
    desc: 'Crafted by hand inside our family-owned boutique at 803 Danforth Ave — never drop-shipped in a cardboard box.',
  },
  {
    num: '03',
    title: 'Same-Day Toronto & GTA Delivery',
    desc: 'Order before 2:00 PM for hand delivery across Toronto, North York, Scarborough, Mississauga, Markham & Vaughan.',
  },
  {
    num: '04',
    title: 'Weddings & Cultural Expertise',
    desc: 'Trusted across the GTA for bespoke bridal bouquets, Hindu Mandaps, Muslim Nikah stages, and dignified sympathy tributes.',
  },
];

function HomePageContent() {
  const { isChristmasTheme } = useHomeTheme();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [bestSellerTab, setBestSellerTab] = useState('all');
  const [tabSwitching, setTabSwitching] = useState(false);
  const occasionScrollRef = useRef(null);

  // The Christmas filter is available only while the homepage Christmas theme is ON.
  const visibleBestSellerTabs = isChristmasTheme
    ? BESTSELLER_TABS
    : BESTSELLER_TABS.filter((tab) => tab.id !== 'christmas');

  const regularBestSellerProducts = data?.bestSellers?.length
    ? data.bestSellers.slice(0, 8)
    : (data?.allProducts || []).slice(0, 8);

  useEffect(() => {
    if (!isChristmasTheme && bestSellerTab === 'christmas') {
      setBestSellerTab('all');
    }
  }, [isChristmasTheme, bestSellerTab]);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError(false);
    try {
      const res = await fetchHomepageData();
      setData(res);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleSelectTab = (tabId) => {
    if (tabId === bestSellerTab) return;
    setBestSellerTab(tabId);
    setTabSwitching(true);
    window.setTimeout(() => setTabSwitching(false), 260);
  };

  const scrollOccasions = (dir) => {
    if (!occasionScrollRef.current) return;
    occasionScrollRef.current.scrollBy({
      left: dir * Math.max(280, occasionScrollRef.current.clientWidth * 0.7),
      behavior: 'smooth',
    });
  };

  const filteredBestSellers = useMemo(() => {
    if (!data) return [];
    const all = data.allProducts || [];
    if (bestSellerTab === 'all') {
      return (data.bestSellers || []).slice(0, 8);
    }
    if (bestSellerTab === 'summer') {
      return (data.summerProducts || []).slice(0, 8);
    }
    if (bestSellerTab === 'christmas') {
      return (data.christmasProducts || []).slice(0, 8);
    }
    if (bestSellerTab === 'roses') {
      return all.filter((p) => (p.flowerTypes || []).includes('Roses')).slice(0, 8);
    }
    if (bestSellerTab === 'premium') {
      return all.filter((p) => p.isPremium || p.price >= 85).slice(0, 8);
    }
    if (bestSellerTab === 'anniversary') {
      return all
        .filter((p) => (p.occasions || []).includes('anniversary') || (p.occasions || []).includes('love-and-romance'))
        .slice(0, 8);
    }
    return all.slice(0, 8);
  }, [data, bestSellerTab]);

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Florist',
    name: BUSINESS_INFO.brandName,
    url: BUSINESS_INFO.website,
    telephone: BUSINESS_INFO.phone,
    email: BUSINESS_INFO.email,
    priceRange: '$$',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '803 Danforth Ave',
      addressLocality: 'Toronto',
      addressRegion: 'ON',
      postalCode: 'M4J 1L2',
      addressCountry: 'CA',
    },
  };

  if (loading) {
    return (
      <>
        <SeoHead structuredData={structuredData} />
        <HomepageSkeleton />
      </>
    );
  }

  if (error || !data) {
    return (
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-16">
        <ErrorState onRetry={loadData} />
      </div>
    );
  }

  return (
    <div
      className="min-h-screen"
      style={{
        background: `
      radial-gradient(
        circle at 8% 12%,
        rgba(214, 183, 121, 0.10),
        transparent 28%
      ),
      radial-gradient(
        circle at 92% 35%,
        rgba(64, 85, 47, 0.045),
        transparent 30%
      ),
      linear-gradient(
        180deg,
        #FAF7F0 0%,
        #F8F5EF 50%,
        #FAF7F0 100%
      )
    `,
      }}
    >
      <SeoHead
        title={
          isChristmasTheme
            ? 'Toronto Floral Boutique · Christmas & Fresh Bouquets'
            : 'Toronto Floral Boutique · Fresh Flower Bouquets'
        }
        description={
          isChristmasTheme
            ? "Shop authentic Let's Talk Flowers Christmas arrangements and fresh seasonal bouquets delivered across Toronto & the GTA."
            : "Shop fresh flower bouquets, signature arrangements, and thoughtful floral gifts delivered across Toronto & the GTA."
        }
        structuredData={structuredData}
      />

      {/* HOMEPAGE HERO: seasonal effects and slides follow the central theme switch. */}
      <HeroCarousel />
      {/* CHRISTMAS SANTA FLOWER WORKSHOP */}
      {isChristmasTheme && <ChristmasWorkshop />}

      {/* 2. SHOP BY CATEGORY */}
      <ChristmasBackdrop>
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          <div className="flex items-end justify-between gap-4 mb-7">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#55550D] mb-1">
                Curated Toronto Florals
              </p>
              <h2 className="font-heading text-2xl sm:text-[28px] font-bold text-[#292B23]">
                Shop By Category
              </h2>
            </div>

            <Link
              to="/flowers"
              className="inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-[#55550D] hover:text-[#B8324A] whitespace-nowrap transition-colors"
            >
              <span>View All Flowers</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-5">
            {(data.categories || []).map((cat) => (
              <CategoryCard key={cat.slug} item={cat} to={`/flowers/${cat.slug}`} />
            ))}
          </div>
        </div>
      </ChristmasBackdrop>

      {/* 3. FEATURED PRODUCTS: Christmas carousel ON, regular best sellers OFF. */}
      <HorizontalProductCarousel
        theme={isChristmasTheme ? 'christmas' : 'default'}
        title={isChristmasTheme ? 'Christmas Best Sellers' : 'Best Sellers'}
        subtitle={
          isChristmasTheme
            ? 'Festive Canadian evergreens, ruby amaryllis, and poinsettias — Holly ($75), Yuletide ($85), Warm Wishes ($60), Seasons Cheer ($65) & Santa Baby ($80).'
            : 'Discover our most-loved fresh flower arrangements, hand-crafted daily at 803 Danforth Ave.'
        }
        badgeText={isChristmasTheme ? 'HOLIDAY PRE-ORDER · LETSTALKFLOWERS.CA' : 'CUSTOMER FAVOURITES'}
        viewAllLabel={isChristmasTheme ? 'Shop All Christmas' : 'Shop All Flowers'}
        viewAllTo={isChristmasTheme ? '/seasonal/christmas' : '/flowers'}
        products={isChristmasTheme ? (data.christmasProducts || []) : regularBestSellerProducts}
        isLoading={false}
        bgClass="bg-[#FAF7F2] border-y border-[#EAE4D8]"
      />
      {/* 4. SHOP BY OCCASION — HORIZONTAL SCROLLABLE CAROUSEL */}

      <section
        className="py-11 sm:py-14"
        style={{
          backgroundColor: "#F8F1EC",
        }}
      >
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          <div className="flex items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#5A6216] mb-1">
                Every Meaningful Moment
              </p>
              <h2 className="font-heading text-2xl sm:text-[28px] font-bold text-[#1F2421]">
                Shop By Occasion
              </h2>
            </div>

            <Link
              to="/occasions"
              className="inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-[#5A6216] hover:text-[#484F11] whitespace-nowrap"
            >
              <span>All Occasions</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="relative group/occ">
            <div
              ref={occasionScrollRef}
              className="flex gap-4 sm:gap-5 overflow-x-auto no-scrollbar scroll-smooth pb-2"
            >
              {(data.occasions || []).map((occ) => (
                <div
                  key={occ.slug}
                  className="w-[175px] sm:w-[205px] lg:w-[220px] shrink-0"
                >
                  <OccasionCard
                    item={occ}
                    to={occ.slug === "christmas"
                      ? "/seasonal/christmas"
                      : `/occasions/${occ.slug}`}
                  />
                </div>
              ))}
            </div>

            {/* Keep existing navigation buttons here */}
          </div>
        </div>
      </section>

      {/* 5. BEST SELLERS & COLLECTION FILTERS — same ChristmasBackdrop as "Shop By Category",
          so the Christmas look follows the central theme switch. Christmas tab shows only when theme is ON. */}
      <ChristmasBackdrop>
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-7">
            <div>
              <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#5A6216] mb-1">
                <Sparkles className="w-3.5 h-3.5 text-[#5A6216]" />
                <span>Most Loved in Toronto</span>
              </p>
              <h2 className="font-heading text-2xl sm:text-[28px] font-bold text-[#1F2421]">
                Best Sellers &amp; Summer Collection
              </h2>
              <p className="mt-1 text-sm text-[#646865]">
                Hand-tied fresh daily at 803 Danforth Ave — Girl Pinks, Blossom, Bloom Theory,
                Autumn Blossom &amp; Subliminal.
              </p>
            </div>
            <Link
              to="/seasonal/summer"
              className="inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-[#5A6216] hover:text-[#484F11] whitespace-nowrap"
            >
              <span>Shop Summer Collection</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Circular Thumbnail Filter Tabs */}
          <div className="flex items-center gap-3 overflow-x-auto no-scrollbar pb-5 mb-3">
            {visibleBestSellerTabs.map((tab) => {
              const active = bestSellerTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleSelectTab(tab.id)}
                  className={`inline-flex items-center gap-2.5 pl-1.5 pr-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap transition-all cursor-pointer shrink-0 ${active
                    ? 'bg-[#5A6216] text-white shadow-[0_6px_18px_rgba(90,98,22,0.22)]'
                    : 'bg-white text-[#2F3531] border border-[#E5E0D5] hover:border-[#5A6216]'
                    }`}
                >
                  <img
                    src={tab.thumb}
                    alt=""
                    className={`w-7 h-7 rounded-full object-cover ${active ? 'ring-2 ring-white/80' : 'ring-1 ring-[#EAE4D8]'
                      }`}
                  />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {tabSwitching ? (
            <ProductGridSkeleton count={8} />
          ) : (

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
              {filteredBestSellers.map((product, index) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  loading={index < 4 ? 'eager' : 'lazy'}
                  fetchPriority={index < 2 ? 'high' : 'auto'}
                />
              ))}
            </div>

          )}

          <div className="mt-9 text-center">
            <Link
              to="/flowers"
              className="inline-flex items-center gap-2 px-7 py-3 rounded-full border-2 border-[#5A6216] text-[#5A6216] hover:bg-[#5A6216] hover:text-white text-sm font-bold transition-colors"
            >
              <span>Browse All Fresh Flowers</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </ChristmasBackdrop>

      {/* 6. WEDDINGS & CULTURAL EVENTS — FULL EDITORIAL BANNER + 4-CARD GRID */}
      {/*  <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 space-y-8">
          <div className="relative rounded-3xl overflow-hidden border border-[#EAE4D8] min-h-[300px] sm:min-h-[340px] flex items-center">
            <SafeImage
              src={MEDIA.weddingHinduMandap}
              alt="Toronto Weddings and Cultural Floral Design"
              wrapperClassName="absolute inset-0 w-full h-full"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#2E3409]/92 via-[#363C0A]/72 to-transparent" />
            <div className="relative z-10 p-7 sm:p-12 max-w-2xl text-white space-y-3.5">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#EAE0B5]">
                Toronto &amp; GTA Weddings · Bespoke Event Florals
              </p>
              <h2 className="font-script text-4xl sm:text-5xl font-normal leading-tight">
                Weddings &amp; Cultural Celebrations
              </h2>
              <p className="text-sm sm:text-base text-white/90 leading-relaxed">
                From romantic bridal bouquets and lush floral arches to traditional Hindu Mandaps
                and opulent Muslim Nikah &amp; Walima stages — thoughtfully tailored to your venue.
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  to="/weddings"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#EAE0B5] hover:bg-white text-[#2E3409] text-sm font-bold rounded-full transition-colors"
                >
                  <span>Explore Wedding Florals</span>
                  <ChevronRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/quote"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-white/12 hover:bg-white/20 border border-white/30 text-white text-sm font-semibold rounded-full transition-colors"
                >
                  <span>Request Consultation</span>
                </Link>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {(data.weddingServices || []).map((svc) => (
              <Link
                key={svc.slug}
                to={`/weddings/${svc.slug}`}
                className="group bg-[#FAF7F2] rounded-2xl overflow-hidden border border-[#EAE4D8] hover:border-[#5A6216] hover:shadow-[0_12px_26px_rgba(75,82,16,0.10)] transition-all flex flex-col"
              >
                <SafeImage
                  src={svc.image}
                  alt={svc.name}
                  wrapperClassName="aspect-[4/3] w-full"
                  className="group-hover:scale-105 transition-transform duration-500"
                />
                <div className="p-5 flex flex-col flex-1">
                  <h3 className="font-heading text-base font-bold text-[#1F2421] group-hover:text-[#5A6216] transition-colors">
                    {svc.name}
                  </h3>
                  <p className="mt-1.5 text-xs text-[#646865] leading-relaxed flex-1">
                    {svc.subtitle}
                  </p>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#5A6216]">
                    <span>Explore Service</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>*/}




      {/* 7. SYMPATHY & FUNERAL FLOWERS — CHRISTMAS LIGHTS + FALLING STARS */}

      <section className="relative pt-24 sm:pt-28 pb-14 sm:pb-20 overflow-hidden bg-[#FBF5EF] border-y border-[#EAD9CC]">

        <style>{`
    /* HANGING CHRISTMAS LIGHTS */

    @keyframes sympathy-bulb-sway {
      0%, 100% { transform: translateX(-50%) rotate(-4deg); }
      50% { transform: translateX(-50%) rotate(4deg); }
    }

    @keyframes sympathy-bulb-blink {
      0%, 36%, 100% { opacity: 1; }
      48%, 86% { opacity: .32; }
    }

    @keyframes sympathy-bulb-glow {
      0%, 36%, 100% {
        opacity: .95;
        transform: translateX(-50%) scale(1);
      }
      48%, 86% {
        opacity: 0;
        transform: translateX(-50%) scale(.55);
      }
    }

    .sympathy-bulb-wrap {
      position: absolute;
      width: 12px;
      display: flex;
      flex-direction: column;
      align-items: center;
      transform: translateX(-50%);
      transform-origin: 50% 0;
      animation: sympathy-bulb-sway 5s ease-in-out infinite;
    }

    .sympathy-bulb-cap {
      width: 6px;
      height: 6px;
      border-radius: 1.5px;
      background: linear-gradient(#7A7F74, #4E5349);
    }

    .sympathy-bulb-glass {
      width: 11px;
      height: 16px;
      border-radius: 50% 50% 50% 50% / 38% 38% 62% 62%;
      animation: sympathy-bulb-blink 2.2s ease-in-out infinite;
    }

    .sympathy-bulb-glow {
      position: absolute;
      top: 2px;
      left: 50%;
      width: 44px;
      height: 44px;
      border-radius: 50%;
      pointer-events: none;
      animation: sympathy-bulb-glow 2.2s ease-in-out infinite;
    }

    /* FALLING STAR SNOW */

    .sympathy-star-snow {
      position: absolute;
      inset: 0;
      z-index: 15;
      overflow: hidden;
      pointer-events: none;
    }

    .sympathy-falling-star {
      position: absolute;
      top: -35px;
      display: block;
      color: #FFFFFF;
      line-height: 1;
      text-shadow:
        0 0 5px rgba(255,255,255,1),
        0 0 12px rgba(255,255,255,.95),
        0 0 20px rgba(255,218,160,.8);
      will-change: transform;
      animation-name: sympathy-star-fall;
      animation-timing-function: linear;
      animation-iteration-count: infinite;
    }

    @keyframes sympathy-star-fall {
      0% {
        transform: translate3d(0,-30px,0) rotate(0deg);
      }
      25% {
        transform: translate3d(18px,25vh,0) rotate(90deg);
      }
      50% {
        transform: translate3d(-12px,50vh,0) rotate(180deg);
      }
      75% {
        transform: translate3d(20px,75vh,0) rotate(270deg);
      }
      100% {
        transform: translate3d(-8px,110vh,0) rotate(360deg);
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .sympathy-bulb-wrap,
      .sympathy-bulb-glass,
      .sympathy-bulb-glow,
      .sympathy-falling-star {
        animation: none !important;
      }

      .sympathy-falling-star {
        display: none;
      }
    }
  `}</style>

        {/* CHRISTMAS HANGING LIGHTS */}
        <div className="absolute top-0 left-0 right-0 h-[60px] pointer-events-none z-30">

          <svg
            className="absolute top-0 left-0 w-full h-[40px]"
            viewBox="0 0 100 40"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d={(() => {
                const swagY = (x) =>
                  5 + 13 * Math.sin(Math.PI * ((x % 20) / 20));

                let path = `M0,${swagY(0)}`;

                for (let x = 0.5; x <= 100; x += 0.5) {
                  const y = x % 20 === 0 ? 5 : swagY(x);
                  path += ` L${x},${y}`;
                }

                return path;
              })()}
              fill="none"
              stroke="#55644F"
              strokeWidth="1.6"
              vectorEffect="non-scaling-stroke"
            />
          </svg>

          {Array.from({ length: 25 }, (_, i) => {
            const swag = Math.floor(i / 5);
            const j = i % 5;
            const x = swag * 20 + (j + 0.5) * 4;
            const y = 5 + 13 * Math.sin(Math.PI * ((x % 20) / 20));

            const colors = [
              "#E5484D",
              "#F5C451",
              "#3FA66B",
              "#FFE9B0",
            ];

            const color = colors[i % colors.length];
            const delay = (i % 4) * 0.55;

            return (
              <div
                key={i}
                className="sympathy-bulb-wrap"
                style={{
                  left: `${x}%`,
                  top: `${y}px`,
                  animationDelay: `${(i % 6) * 0.4}s`,
                }}
              >
                <span className="sympathy-bulb-cap" />

                <span
                  className="sympathy-bulb-glass"
                  style={{
                    background: `radial-gradient(circle at 35% 28%, #fff 0%, ${color} 42%, ${color} 100%)`,
                    boxShadow: `0 3px 8px ${color}77`,
                    animationDelay: `${delay}s`,
                  }}
                />

                <span
                  className="sympathy-bulb-glow"
                  style={{
                    background: `radial-gradient(circle, ${color}cc 0%, ${color}00 68%)`,
                    animationDelay: `${delay}s`,
                  }}
                />
              </div>
            );
          })}
        </div>

        {/* CONTINUOUS FALLING STARS AND SNOWFLAKES */}
        <div className="sympathy-star-snow" aria-hidden="true">

          {Array.from({ length: 65 }, (_, i) => {
            const symbols = ["✦", "✧", "❄", "✦", "✧", "❅"];

            const left = (i * 37.7) % 100;
            const duration = 7 + ((i * 13) % 10);
            const delay = -((i * 7) % 18);
            const size = 9 + ((i * 11) % 13);

            return (
              <span
                key={i}
                className="sympathy-falling-star"
                style={{
                  left: `${left}%`,
                  fontSize: `${size}px`,
                  animationDuration: `${duration}s`,
                  animationDelay: `${delay}s`,
                  opacity: 0.55 + ((i * 3) % 5) * 0.09,
                }}
              >
                {symbols[i % symbols.length]}
              </span>
            );
          })}

        </div>

        {/* BACKGROUND DECORATION */}
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">

          <div className="absolute -top-24 -right-16 w-80 h-80 rounded-full bg-[#B82432]/[0.045] blur-3xl" />

          <div className="absolute -bottom-24 -left-20 w-80 h-80 rounded-full bg-[#1F5941]/[0.06] blur-3xl" />

          <span className="absolute top-32 left-[48%] text-[#B82432]/20 text-2xl">
            ✳
          </span>

          <span className="absolute top-40 right-12 text-[#B88A43]/40 text-xl">
            ✧
          </span>

          <span className="absolute bottom-12 left-[38%] text-[#1F5941]/20 text-2xl">
            ❄
          </span>

        </div>

        {/* MAIN CONTENT */}
        <div className="relative z-20 max-w-[1400px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">

          {/* LEFT IMAGE */}
          <div className="lg:col-span-5">

            <div className="relative group rounded-[28px] overflow-hidden border border-[#EAD9CC] bg-white shadow-[0_15px_45px_rgba(91,43,33,0.10)]">

              <SafeImage
                src={MEDIA.bannerSympathyWhite}
                alt="Elegant Christmas white and red floral arrangement"
                wrapperClassName="aspect-[4/4.3] sm:aspect-[4/3.6] w-full"
                className="transition-transform duration-1000 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#241713]/65 via-transparent to-[#241713]/5 pointer-events-none" />

              <div className="absolute top-5 left-5">
                <span className="inline-flex items-center gap-2 rounded-full px-4 py-2 bg-white/90 backdrop-blur-md border border-white/60 text-[#9D2634] text-[10px] font-bold tracking-[0.16em] uppercase">
                  <span className="text-[#B88A43]">✦</span>
                  Christmas Floral Collection
                </span>
              </div>

              <div className="absolute bottom-5 left-5 right-5">

                <p className="text-[#F5D9A9] text-[10px] sm:text-xs uppercase tracking-[0.22em] font-bold mb-2">
                  Season of Love & Remembrance
                </p>

                <h3 className="font-heading text-2xl sm:text-3xl text-white font-semibold leading-tight">
                  Flowers That Speak
                  <br />
                  From The Heart
                </h3>

                <p className="text-white/85 text-xs mt-2 leading-relaxed max-w-[300px]">
                  Thoughtfully arranged floral tributes, delivered with care and compassion.
                </p>

              </div>

              <div className="absolute bottom-5 right-5 hidden sm:block">
                <div className="w-12 h-12 rounded-full bg-[#A52A36] border border-white/30 flex items-center justify-center shadow-lg">
                  <span className="text-white text-xl">✦</span>
                </div>
              </div>

            </div>

            {/* IMAGE CAPTION */}
            <div className="flex items-center justify-center gap-3 mt-5">

              <span className="h-px w-10 bg-[#D8B98A]" />

              <p className="text-[10px] text-[#806A5D] tracking-[0.18em] uppercase font-semibold">
                Made With Love, Delivered With Care
              </p>

              <span className="h-px w-10 bg-[#D8B98A]" />

            </div>

          </div>

          {/* RIGHT CONTENT */}
          <div className="lg:col-span-7 space-y-6">

            {/* HEADING */}
            <div>

              <div className="inline-flex items-center gap-2 mb-3">
                <span className="text-[#B52C3B] text-lg">✳</span>

                <p className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.22em] text-[#A52A36]">
                  A Season Of Thoughtfulness
                </p>

                <span className="text-[#B88A43] text-lg">✧</span>
              </div>

              <h2 className="font-heading text-3xl sm:text-4xl lg:text-[42px] font-semibold text-[#35231E] leading-[1.15]">
                Sympathy & Funeral

                <span className="block text-[#A52A36] italic font-normal mt-1">
                  Floral Tributes
                </span>
              </h2>

              <p className="mt-4 text-sm sm:text-base text-[#74645C] leading-[1.85] max-w-2xl">
                This Christmas season, let every thoughtful gesture bring comfort.
                Express heartfelt sympathy with graceful white lilies, elegant roses
                and beautifully handcrafted floral tributes, coordinated with Toronto
                &amp; GTA funeral homes and places of worship.
              </p>

            </div>

            {/* CHRISTMAS DIVIDER */}
            <div className="flex items-center gap-3">

              <div className="h-px flex-1 bg-gradient-to-r from-[#D9B98C] to-transparent" />

              <span className="text-[#B52C3B] text-sm">✦</span>

              <div className="h-px flex-1 bg-gradient-to-l from-[#D9B98C] to-transparent" />

            </div>

            {/* SERVICE CARDS */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

              {(data.sympathyServices || []).map((item) => (
                <Link
                  key={item.slug}
                  to={`/sympathy/${item.slug}`}
                  className="group relative bg-[#FFFCF8] rounded-[20px] p-3 border border-[#EADDD1] hover:border-[#B52C3B]/50 hover:shadow-[0_12px_30px_rgba(123,43,43,0.10)] transition-all duration-500 hover:-translate-y-1"
                >

                  <div className="relative overflow-hidden rounded-[14px]">

                    <SafeImage
                      src={item.image}
                      alt={item.name}
                      wrapperClassName="aspect-[4/3.5] w-full"
                      className="transition-transform duration-700 group-hover:scale-110"
                    />

                    <div className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-white/90 backdrop-blur flex items-center justify-center shadow-sm">
                      <span className="text-[#A52A36] text-xs">✦</span>
                    </div>

                  </div>

                  <div className="pt-3 pb-1">

                    <h3 className="text-sm font-bold text-[#35231E] group-hover:text-[#A52A36] transition-colors leading-snug">
                      {item.name}
                    </h3>

                    <p className="mt-1.5 text-[11px] text-[#85766D] leading-relaxed">
                      {item.subtitle}
                    </p>

                    <div className="flex items-center gap-1.5 mt-3 text-[#A52A36] text-[10px] font-bold uppercase tracking-wider">
                      Explore Collection
                      <ChevronRight className="w-3 h-3 transition-transform group-hover:translate-x-1" />
                    </div>

                  </div>

                </Link>
              ))}

            </div>

            {/* CTA BUTTONS */}
            <div className="pt-2 flex flex-col sm:flex-row flex-wrap items-start sm:items-center gap-3">

              <Link
                to="/sympathy"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-[#A52A36] hover:bg-[#84212C] text-white text-sm font-bold rounded-full shadow-[0_6px_18px_rgba(165,42,54,0.18)] hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300"
              >
                <span>View All Sympathy Tributes</span>
                <ChevronRight className="w-4 h-4" />
              </Link>

              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-white hover:bg-[#FFF8F2] border border-[#E5D5C8] hover:border-[#A52A36] text-[#35231E] text-sm font-semibold rounded-full transition-all duration-300"
              >
                <Phone className="w-4 h-4 text-[#A52A36]" />
                <span>Direct Assistance: {BUSINESS_INFO.phone}</span>
              </a>

            </div>

            {/* DELIVERY NOTE */}
            <div className="flex items-start gap-3 pt-2">

              <span className="text-[#A52A36] text-lg">❄</span>

              <p className="text-[11px] text-[#85766D] leading-relaxed">
                <span className="font-bold text-[#59433A]">
                  With care in every arrangement.
                </span>
                {" "}Priority funeral home delivery and compassionate assistance for every special request.
              </p>

            </div>

          </div>

        </div>
      </section>

      {/* 8. OUR DANFORTH AVE STUDIO STORY — currently disabled (kept for later)
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div>
              <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#5A6216] mb-1">
                <Flower2 className="w-3.5 h-3.5 text-[#5A6216]" />
                <span>Our Danforth Ave Studio Story</span>
              </p>
              <h2 className="font-script text-4xl sm:text-5xl text-[#4B5210] leading-tight">
                Handcrafted With Care in Toronto
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[#525654] leading-relaxed max-w-2xl">
                Every bouquet leaves our neighbourhood floral atelier at{' '}
                <strong>803 Danforth Ave</strong> hydrated, hand-styled, and ready to impress —
                backed by warm family hospitality and our 100% floral freshness promise.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {ARTISTRY_PILLARS.map((pillar) => (
                <div
                  key={pillar.num}
                  className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#EAE4D8] space-y-1.5"
                >
                  <span className="inline-block text-xs font-extrabold text-[#5A6216] tracking-wider">
                    {pillar.num}
                  </span>
                  <h3 className="text-sm font-bold text-[#1F2421]">{pillar.title}</h3>
                  <p className="text-xs text-[#646865] leading-relaxed">{pillar.desc}</p>
                </div>
              ))}
            </div>

            <div className="pt-1 flex flex-wrap items-center gap-3">
              <Link
                to="/about/our-story"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#5A6216] hover:bg-[#484F11] text-white text-sm font-semibold rounded-full transition-colors"
              >
                <span>Read Our Full Story</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-5 py-3 bg-white border border-[#DCD8CF] hover:border-[#5A6216] text-[#1F2421] text-sm font-semibold rounded-full transition-colors"
              >
                <MapPin className="w-4 h-4 text-[#5A6216]" />
                <span>Visit 803 Danforth Ave</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative rounded-3xl overflow-hidden border border-[#EAE4D8] shadow-md">
              <SafeImage
                src={MEDIA.aboutAtelierStudio}
                alt="Let's Talk Flowers Toronto floral boutique"
                wrapperClassName="aspect-[4/4.2] w-full"
              />
              <div className="absolute bottom-4 left-4 right-4 px-4 py-3 rounded-2xl bg-white/94 backdrop-blur-sm border border-[#EAE4D8] flex items-center gap-2.5 text-xs font-bold text-[#1F2421]">
                <MapPin className="w-4 h-4 text-[#5A6216] shrink-0" />
                <span>803 Danforth Ave, Toronto, ON M4J 1L2 · Open 7 Days</span>
              </div>
            </div>
          </div>
        </div>
      </section>
      */}



      {/* 9. CHRISTMAS PERSONALIZED FLORAL QUOTE SECTION */}

      {(() => {
        /* ---------- helpers for realistic pine branch ---------- */
        const P0 = [30, 300], P1 = [55, 150], P2 = [150, 18];
        const bez = (t) => [
          (1 - t) * (1 - t) * P0[0] + 2 * (1 - t) * t * P1[0] + t * t * P2[0],
          (1 - t) * (1 - t) * P0[1] + 2 * (1 - t) * t * P1[1] + t * t * P2[1],
        ];
        const tan = (t) => {
          const dx = 2 * (1 - t) * (P1[0] - P0[0]) + 2 * t * (P2[0] - P1[0]);
          const dy = 2 * (1 - t) * (P1[1] - P0[1]) + 2 * t * (P2[1] - P1[1]);
          return Math.atan2(dy, dx);
        };

        const needles = [];
        const STEPS = 26;
        for (let i = 0; i < STEPS; i++) {
          const t = 0.08 + (i / (STEPS - 1)) * 0.92;
          const [x, y] = bez(t);
          const a = tan(t);
          const len = 44 * (1 - t * 0.55);
          [1, -1].forEach((side) => {
            // long needles
            const a1 = a + side * 0.95;
            needles.push({
              x1: x, y1: y,
              x2: x + Math.cos(a1) * len, y2: y + Math.sin(a1) * len,
              c: i % 2 ? "#2E5E43" : "#3D6F4F", w: 2.4,
            });
            // short needles (depth layer)
            const a2 = a + side * 0.55;
            needles.push({
              x1: x, y1: y,
              x2: x + Math.cos(a2) * len * 0.62, y2: y + Math.sin(a2) * len * 0.62,
              c: "#5B8A63", w: 1.8,
            });
          });
        }

        const Decoration = ({ id }) => (
          <svg viewBox="0 0 220 320" width="220" height="320" fill="none" aria-hidden="true">
            <defs>
              <linearGradient id={`${id}-leaf`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#5F8F63" />
                <stop offset="1" stopColor="#264F38" />
              </linearGradient>
              <radialGradient id={`${id}-berry`} cx="35%" cy="30%" r="75%">
                <stop offset="0" stopColor="#E0505C" />
                <stop offset="0.55" stopColor="#B3202F" />
                <stop offset="1" stopColor="#7C1220" />
              </radialGradient>
              <radialGradient id={`${id}-gold`} cx="35%" cy="30%" r="75%">
                <stop offset="0" stopColor="#F4E2A8" />
                <stop offset="0.5" stopColor="#C9A55B" />
                <stop offset="1" stopColor="#8E6E2F" />
              </radialGradient>
            </defs>

            {/* main stem */}
            <path
              d={`M${P0[0]} ${P0[1]} Q${P1[0]} ${P1[1]} ${P2[0]} ${P2[1]}`}
              stroke="#5A4630" strokeWidth="3.5" strokeLinecap="round"
            />

            {/* pine needles */}
            <g strokeLinecap="round">
              {needles.map((n, i) => (
                <line key={i} x1={n.x1} y1={n.y1} x2={n.x2} y2={n.y2} stroke={n.c} strokeWidth={n.w} />
              ))}
            </g>

            {/* holly leaves */}
            {[
              { x: 62, y: 205, r: -55, s: 1 },
              { x: 62, y: 205, r: 25, s: 0.95 },
              { x: 92, y: 140, r: -40, s: 0.85 },
            ].map((l, i) => (
              <g key={i} transform={`translate(${l.x} ${l.y}) rotate(${l.r}) scale(${l.s})`}>
                <path
                  d="M0 0 C-4 -8 -14 -12 -13 -20 C-12 -26 -17 -30 -12 -37 C-9 -42 -12 -48 -6 -54 C-3 -58 -1 -62 0 -68 C1 -62 3 -58 6 -54 C12 -48 9 -42 12 -37 C17 -30 12 -26 13 -20 C14 -12 4 -8 0 0Z"
                  fill={`url(#${id}-leaf)`}
                />
                <path d="M0 -2 L0 -62" stroke="#BFD8BC" strokeOpacity=".55" strokeWidth="1.2" strokeLinecap="round" />
              </g>
            ))}

            {/* berry clusters */}
            {[
              [58, 212, 7.5], [71, 220, 6.5], [50, 226, 6.5],
              [90, 148, 6.5], [101, 156, 5.5],
            ].map(([cx, cy, r], i) => (
              <g key={i}>
                <circle cx={cx} cy={cy} r={r} fill={`url(#${id}-berry)`} />
                <circle cx={cx - r * 0.3} cy={cy - r * 0.35} r={r * 0.25} fill="#fff" opacity=".7" />
              </g>
            ))}

            {/* gold ornament */}
            <g transform="translate(78 268)">
              <path d="M0 -26 L0 -18" stroke="#8E6E2F" strokeWidth="1.5" />
              <rect x="-4" y="-20" width="8" height="5" rx="1.5" fill="#8E6E2F" />
              <circle cx="0" cy="0" r="14" fill={`url(#${id}-gold)`} />
              <ellipse cx="-5" cy="-5" rx="3.5" ry="2.2" fill="#fff" opacity=".6" transform="rotate(-35 -5 -5)" />
            </g>
          </svg>
        );

        return (
          <section className="relative py-8 sm:py-10 overflow-hidden bg-[#F9F5ED] border-y border-[#E8DDCB]">
            <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;0,600;1,500&display=swap');

        .quote-heading { font-family: 'Playfair Display', Georgia, serif; }

        @keyframes quote-decoration-sway {
          0%, 100% { transform: rotate(-1.5deg); }
          50% { transform: rotate(1.5deg); }
        }
        .quote-side-decoration {
          animation: quote-decoration-sway 8s ease-in-out infinite;
          transform-origin: bottom center;
        }
        @media (prefers-reduced-motion: reduce) {
          .quote-side-decoration { animation: none; }
        }
      `}</style>

            {/* SOFT BACKGROUND GLOWS */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <div className="absolute -top-24 -right-20 w-72 h-72 rounded-full bg-[#1F5941]/[0.055] blur-3xl" />
              <div className="absolute -bottom-24 -left-20 w-72 h-72 rounded-full bg-[#A52A36]/[0.045] blur-3xl" />
            </div>

            {/* LEFT DECORATION (cropped in corner) */}
            <div className="absolute -left-6 bottom-0 hidden lg:block pointer-events-none quote-side-decoration opacity-95">
              <div style={{ transform: "scaleX(-1)" }}>
                <Decoration id="dl" />
              </div>
            </div>

            {/* RIGHT DECORATION (cropped in corner) */}
            <div className="absolute -right-6 bottom-0 hidden lg:block pointer-events-none quote-side-decoration opacity-95">
              <Decoration id="dr" />
            </div>

            {/* MAIN CONTENT */}
            <div className="relative z-10 max-w-[1000px] mx-auto px-4 sm:px-6">

              {/* HEADING AREA */}
              <div className="text-center max-w-3xl mx-auto mb-5 sm:mb-6">

                {/* LABEL */}
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1F5941]/[0.07] border border-[#1F5941]/15 mb-3">
                  <span className="text-[#A52A36] text-xs">✦</span>
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#1F5941]">
                    Christmas Floral Experiences
                  </span>
                  <span className="text-[#B88A43] text-xs">✧</span>
                </div>

                {/* HEADING — ONE LINE ON DESKTOP */}
                <h2 className="quote-heading text-[26px] sm:text-[32px] lg:text-[38px] font-medium text-[#294936] leading-[1.2] tracking-[-0.01em] lg:whitespace-nowrap">
                  Make Christmas{" "}
                  <span className="text-[#A83B46] italic font-medium">
                    Beautifully Personal
                  </span>
                </h2>

                {/* DESCRIPTION */}
                <p className="mt-2.5 text-[13px] sm:text-[15px] text-[#766B5E] leading-[1.7] max-w-xl mx-auto">
                  From festive celebrations to unforgettable holiday gatherings,
                  let our florists bring your Christmas vision to life with
                  beautifully handcrafted floral arrangements.
                </p>

                {/* SMALL DIVIDER */}
                <div className="flex items-center justify-center gap-3 mt-3">
                  <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#C5A36A]" />
                  <span className="text-[#A52A36] text-sm">✦</span>
                  <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#C5A36A]" />
                </div>
              </div>

              {/* QUOTE FORM */}
              <div className="relative max-w-[920px] mx-auto">
                <div className="relative bg-white/95 backdrop-blur-sm rounded-[22px] sm:rounded-[26px] border border-[#E9DDCE] shadow-[0_14px_40px_rgba(62,48,34,0.08)] p-4 sm:p-5 lg:p-7">
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-28 h-[3px] rounded-full bg-gradient-to-r from-[#1F5941] via-[#C6A15B] to-[#A52A36]" />
                  <QuoteForm compact />
                </div>
              </div>

              {/* BOTTOM BRAND MESSAGE */}
              <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mt-4 text-center">
                <span className="text-[#A52A36] text-sm">✧</span>
                <p className="text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.14em] text-[#756A5D]">
                  Thoughtfully Designed · Beautifully Handcrafted · Made With Love
                </p>
                <span className="text-[#1F5941] text-sm">✦</span>
              </div>
            </div>
          </section>
        );
      })()}


      {/* 10. FLORAL GIFT CARDS BANNER */}
      <section className="py-12 sm:py-14 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-[#4B5210] via-[#5A6216] to-[#3B420C] text-white p-8 sm:p-12 flex flex-col lg:flex-row items-center justify-between gap-8 shadow-md">
            <div className="space-y-3 max-w-xl text-center lg:text-left">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-[#EAE0B5] text-[11px] font-bold uppercase tracking-[0.14em]">
                <Gift className="w-3.5 h-3.5" />
                <span>Instant Digital Delivery</span>
              </span>
              <h2 className="font-script text-4xl sm:text-5xl font-normal leading-tight">
                Give the Gift of Fresh Blooms
              </h2>
              <p className="text-sm sm:text-base text-white/88 leading-relaxed">
                Unsure of their favourite stem? Send a Let&rsquo;s Talk Flowers digital gift card
                ($50–$250 CAD) redeemable online or in-store at 803 Danforth Ave — never expires.
              </p>
            </div>
            <Link
              to="/gift-cards"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#EAE0B5] hover:bg-white text-[#2E3409] text-sm font-bold rounded-full transition-colors whitespace-nowrap shadow-md"
            >
              <span>Shop Floral Gift Cards</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* NEWSLETTER */}
      <NewsletterSection />
    </div>
  );
}

// The seasonal theme is deliberately scoped to the homepage.
// Header, footer, product pages, and all other routes remain untouched.
export function HomePage() {
  return (
    <HomeThemeProvider>
      <HomePageContent />
    </HomeThemeProvider>
  );
}