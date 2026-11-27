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

export function HomePage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [bestSellerTab, setBestSellerTab] = useState('all');
  const [tabSwitching, setTabSwitching] = useState(false);
  const occasionScrollRef = useRef(null);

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
      return all.filter((p) => p.flowerTypes.includes('Roses')).slice(0, 8);
    }
    if (bestSellerTab === 'premium') {
      return all.filter((p) => p.isPremium || p.price >= 85).slice(0, 8);
    }
    if (bestSellerTab === 'anniversary') {
      return all
        .filter((p) => p.occasions.includes('anniversary') || p.occasions.includes('love-and-romance'))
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
    <div className="bg-white">
      <SeoHead
        title="Toronto Floral Boutique · Christmas & Fresh Bouquets"
        description="Shop authentic Let's Talk Flowers arrangements — Christmas Holidays (Holly, Yuletide, Warm Wishes, Santa Baby) and Our Summer Collection (Girl Pinks, Blossom, Bloom Theory, Subliminal) delivered across Toronto & the GTA."
        structuredData={structuredData}
      />

      {/* 1. FULL-WIDTH WARM CHAMPAGNE EDITORIAL HERO CAROUSEL */}
      <HeroCarousel />

      {/* 2. SHOP BY CATEGORY — FULL 6x2 12-TILE ALABASTER GRID */}
      
<section
  className="py-10 sm:py-13"
  style={{
    background:
      'linear-gradient(180deg, #F3F0E9 0%, #F5F1EA 100%)',
  }}
>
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
      {data.categories.map((cat) => (
        <CategoryCard
          key={cat.slug}
          item={cat}
          to={`/flowers/${cat.slug}`}
        />
      ))}
    </div>
  </div>
</section>

      {/* 3. CHRISTMAS HOLIDAYS BEST SELLERS — AUTHENTIC LETSTALKFLOWERS.CA CAROUSEL */}
     <HorizontalProductCarousel
  theme="christmas"
  title="Christmas Best Sellers"
  subtitle="Festive Canadian evergreens, ruby amaryllis, and poinsettias — Holly ($75), Yuletide ($85), Warm Wishes ($60), Seasons Cheer ($65) & Santa Baby ($80)."
  badgeText="HOLIDAY PRE-ORDER · LETSTALKFLOWERS.CA"
  viewAllLabel="Shop All Christmas"
  viewAllTo="/seasonal/christmas"
  products={data.christmasProducts}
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
              {data.occasions.map((occ) => (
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


      {/* 5. BEST SELLERS & OUR SUMMER COLLECTION — CIRCULAR THUMBNAIL FILTER TABS */}
      <section className="py-12 sm:py-15 bg-[#FAF7F2] border-y border-[#EAE4D8]">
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
            {BESTSELLER_TABS.map((tab) => {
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
              {filteredBestSellers.map((product) => (
                <ProductCard key={product.id} product={product} />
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
      </section>

      {/* 6. WEDDINGS & CULTURAL EVENTS — FULL EDITORIAL BANNER + 4-CARD GRID */}
      <section className="py-12 sm:py-16 bg-white">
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
            {data.weddingServices.map((svc) => (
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
      </section>

      {/* 7. SYMPATHY & FUNERAL FLOWERS — SPLIT EDITORIAL + SERVICE TILES + PRIORITY PHONE */}
      <section className="py-12 sm:py-16 bg-[#FAF7F2] border-y border-[#EAE4D8]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5">
            <div className="relative rounded-3xl overflow-hidden border border-[#EAE4D8] shadow-sm">
              <SafeImage
                src={MEDIA.bannerSympathyWhite}
                alt="Peaceful white sympathy and funeral flowers"
                wrapperClassName="aspect-[4/3.6] w-full"
              />
              <div className="absolute bottom-4 left-4 right-4 p-4 rounded-2xl bg-white/94 backdrop-blur-sm border border-[#EAE4D8] flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <HeartHandshake className="w-5 h-5 text-[#5A6216] shrink-0" />
                  <div>
                    <p className="text-xs font-bold text-[#1F2421]">Priority Funeral Home Delivery</p>
                    <p className="text-[11px] text-[#646865]">Compassionate short-notice service</p>
                  </div>
                </div>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="px-3.5 py-2 rounded-full bg-[#5A6216] hover:bg-[#484F11] text-white text-xs font-bold whitespace-nowrap transition-colors"
                >
                  Call Us
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#5A6216] mb-1">
                With Deepest Care &amp; Dignity
              </p>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#1F2421]">
                Sympathy &amp; Funeral Tributes
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[#525654] leading-relaxed">
                Express heartfelt comfort with serene white lilies, long-stem roses, and graceful
                standing sprays coordinated directly with Toronto &amp; GTA funeral homes and places
                of worship.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {data.sympathyServices.map((item) => (
                <Link
                  key={item.slug}
                  to={`/sympathy/${item.slug}`}
                  className="group bg-white rounded-2xl p-4 border border-[#EAE4D8] hover:border-[#5A6216] transition-all flex flex-col gap-3"
                >
                  <SafeImage
                    src={item.image}
                    alt={item.name}
                    wrapperClassName="aspect-[4/3] w-full rounded-xl"
                    className="group-hover:scale-105 transition-transform duration-500"
                  />
                  <div>
                    <h3 className="text-sm font-bold text-[#1F2421] group-hover:text-[#5A6216] transition-colors">
                      {item.name}
                    </h3>
                    <p className="mt-1 text-xs text-[#646865] leading-relaxed">{item.subtitle}</p>
                  </div>
                </Link>
              ))}
            </div>

            <div className="pt-1 flex flex-wrap items-center gap-3">
              <Link
                to="/sympathy"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#5A6216] hover:bg-[#484F11] text-white text-sm font-semibold rounded-full transition-colors"
              >
                <span>View All Sympathy Tributes</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center gap-2 px-5 py-3 bg-white border border-[#DCD8CF] hover:border-[#5A6216] text-[#1F2421] text-sm font-semibold rounded-full transition-colors"
              >
                <Phone className="w-4 h-4 text-[#5A6216]" />
                <span>Direct Assistance: {BUSINESS_INFO.phone}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 8. OUR DANFORTH AVE STUDIO STORY — 4 NUMBERED ARTISTRY PILLARS + STUDIO PHOTO */}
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

      {/* 9. PERSONALIZED FLORAL QUOTE SECTION */}
      <section className="py-12 sm:py-16 bg-[#FAF7F2] border-y border-[#EAE4D8]">
        <div className="max-w-[1100px] mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#5A6216] mb-1">
              Bespoke Florals &amp; Events
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#1F2421]">
              Request a Personalized Floral Quote
            </h2>
            <p className="mt-2 text-sm text-[#646865]">
              Planning a wedding, corporate gala, holiday party, or custom floral installation? Tell
              our Danforth florists your vision and receive a tailored estimate within 24 hours.
            </p>
          </div>
          <QuoteForm compact />
        </div>
      </section>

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
