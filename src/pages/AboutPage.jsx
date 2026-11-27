import React from 'react';
import { Link } from 'react-router-dom';
import { Award, Clock, Flower2, Heart, Mail, MapPin, Phone, Sparkles } from 'lucide-react';
import { BUSINESS_INFO } from '../data/siteConfig';
import { MEDIA } from '../data/media';
import { SeoHead } from '../components/common/SeoHead';
import { SafeImage } from '../components/common/SafeImage';
import { Breadcrumbs } from '../components/common/StateFeedback';
import { QuoteForm } from '../components/forms/QuoteForm';

export function AboutPage({ section = 'about' }) {
  const isContact = section === 'contact';
  const heading =
    section === 'our-story'
      ? 'Our Story'
      : section === 'floral-artistry'
      ? 'Our Floral Artistry'
      : isContact
      ? 'Contact & Visit Us'
      : "About Let's Talk Flowers";

  return (
    <div className="bg-white animate-fade-up">
      <SeoHead
        title={heading}
        description="Visit Let's Talk Flowers at 803 Danforth Ave, Toronto — family-owned luxury floral boutique crafting fresh bouquets, Christmas arrangements, weddings & sympathy tributes."
      />

      {/* Full-Width Sunlit Studio Hero */}
      <section className="relative overflow-hidden border-b border-[#EAE4D8]">
        <SafeImage
          src={MEDIA.aboutAtelierStudio}
          alt={heading}
          loading="eager"
          wrapperClassName="h-[340px] sm:h-[410px] w-full"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#2E3409]/88 via-[#4B5210]/60 to-[#4B5210]/15"
          aria-hidden="true"
        />
        <div className="absolute inset-0 flex items-center">
          <div className="max-w-[1360px] mx-auto px-4 sm:px-6 w-full">
            <div className="max-w-2xl text-white space-y-3">
              <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#EAE0B5]">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Toronto · 803 Danforth Ave</span>
              </p>
              <h1 className="font-script text-5xl sm:text-6xl font-normal text-white leading-[1.08]">
                {heading}
              </h1>
              <p className="text-sm sm:text-base text-[#F3F4EC]/90 leading-relaxed max-w-xl">
                Family-owned floral boutique in the heart of Danforth Village — crafting lush
                garden-style bouquets, holiday centerpieces, and unforgettable Toronto celebrations
                every single day.
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-14">
        <Breadcrumbs items={[{ label: heading }]} />

        {/* 3 Rose-Blush Boutique Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            {
              icon: Flower2,
              title: 'Fresh Morning Blooms',
              body: 'Every rose, lily, amaryllis, and orchid is hand-selected at dawn for maximum vase longevity and fragrance.',
              bg: 'bg-[#FAF7F2] border-[#EAE4D8]',
            },
            {
              icon: Heart,
              title: 'Artisan Danforth Florists',
              body: 'Designed by hand in our studio — never shipped in cardboard boxes, always delivered chilled in water.',
              bg: 'bg-[#FAF7F2] border-[#EAE4D8]',
            },
            {
              icon: Award,
              title: 'Toronto & GTA Same-Day',
              body: 'Reliable white-glove hand delivery across Toronto, North York, Scarborough, Mississauga, Markham & Vaughan.',
              bg: 'bg-[#FAF7F2] border-[#EAE4D8]',
            },
          ].map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.title}
                className={`rounded-3xl p-7 border ${card.bg} space-y-3 transition-transform hover:-translate-y-0.5`}
              >
                <div className="w-11 h-11 rounded-2xl bg-white border border-[#EAE4D8] text-[#5A6216] flex items-center justify-center shadow-2xs">
                  <Icon className="w-5 h-5" />
                </div>
                <h2 className="font-heading text-lg font-bold text-[#1F2421]">{card.title}</h2>
                <p className="text-sm text-[#525654] leading-relaxed">{card.body}</p>
              </div>
            );
          })}
        </div>

        {/* Editorial Our Story Showcase */}
        {!isContact && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#5A6216]">
                Craftsmanship &amp; Passion
              </p>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#1F2421] leading-tight">
                Where Every Stem Tells a Personal Story
              </h2>
              <p className="text-sm sm:text-base text-[#525654] leading-relaxed">
                At <strong>Let&rsquo;s Talk Flowers</strong>, we believe flowers carry emotion long
                after they arrive. Whether it&rsquo;s a blushing pastel birthday bouquet, a
                candlelit Christmas centerpiece for family dinner, a vibrant Hindu Mandap, or a
                peaceful white sympathy spray, our florists design every stem with genuine care.
              </p>
              <p className="text-sm sm:text-base text-[#525654] leading-relaxed">
                Step inside our sunlit corner studio at <strong>803 Danforth Ave</strong> to smell
                fresh eucalyptus and Ecuadorian roses, pick your custom ribbon, or chat directly
                with our designers about your next celebration.
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  to="/seasonal/summer"
                  className="px-6 py-3 rounded-full bg-[#5A6216] hover:bg-[#484F11] text-white text-sm font-semibold transition-colors"
                >
                  Shop Our Bouquets
                </Link>
                <Link
                  to="/weddings"
                  className="px-6 py-3 rounded-full border border-[#DCD8CF] hover:border-[#5A6216] text-[#1F2421] hover:text-[#5A6216] text-sm font-semibold transition-colors"
                >
                  Explore Weddings
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              <SafeImage
                src={MEDIA.prodGirlPinks}
                alt="Girl Pinks bouquet at Let's Talk Flowers"
                wrapperClassName="aspect-[3/4] rounded-3xl border border-[#EAE4D8] shadow-sm"
              />
              <SafeImage
                src={MEDIA.prodBloomTheory}
                alt="Bloom Theory blush bouquet"
                wrapperClassName="aspect-[3/4] rounded-3xl border border-[#EAE4D8] shadow-sm mt-6"
              />
            </div>
          </div>
        )}

        {/* Deep Floral Plum + White Contact Showcase */}
        <div className="rounded-3xl overflow-hidden border border-[#EAE4D8] grid grid-cols-1 lg:grid-cols-12 shadow-[0_14px_40px_rgba(31,36,33,0.08)]">
          <div className="lg:col-span-5 bg-gradient-to-br from-[#4B5210] to-[#2E3409] text-white p-8 sm:p-10 space-y-6">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#EAE0B5] mb-1.5">
                Visit Our Toronto Boutique
              </p>
              <h2 className="font-script text-4xl font-normal text-white">
                Let&rsquo;s Talk Flowers
              </h2>
            </div>

            <div className="space-y-4 text-sm text-[#F3F4EC]/90">
              <p className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#EAE0B5] shrink-0 mt-0.5" />
                <span>{BUSINESS_INFO.address}</span>
              </p>
              <p className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-[#EAE0B5] shrink-0" />
                <a href={BUSINESS_INFO.phoneHref} className="hover:text-white font-semibold">
                  {BUSINESS_INFO.phone}
                </a>
              </p>
              <p className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-[#EAE0B5] shrink-0" />
                <a href={BUSINESS_INFO.emailHref} className="hover:text-white font-semibold">
                  {BUSINESS_INFO.email}
                </a>
              </p>
              <div className="flex items-start gap-3 pt-2 border-t border-white/15">
                <Clock className="w-5 h-5 text-[#EAE0B5] shrink-0 mt-0.5" />
                <div className="space-y-1">
                  {BUSINESS_INFO.hours.map((h) => (
                    <p key={h.days}>
                      <strong className="text-white">{h.days}:</strong> {h.time}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-[#FAF7F2] p-6 sm:p-10">
            <h3 className="font-heading text-2xl font-bold text-[#1F2421] mb-2">
              Send Us a Message or Custom Order Request
            </h3>
            <p className="text-sm text-[#646865] mb-6">
              Planning a wedding, corporate holiday gifting, or custom bouquet? Fill out the form
              below and our florists will reply promptly.
            </p>
            <QuoteForm compact />
          </div>
        </div>
      </div>
    </div>
  );
}
