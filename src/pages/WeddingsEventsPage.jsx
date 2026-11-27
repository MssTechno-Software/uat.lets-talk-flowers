import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import { WEDDING_SERVICES } from '../data/catalog';
import { MEDIA } from '../data/media';
import { SeoHead } from '../components/common/SeoHead';
import { SafeImage } from '../components/common/SafeImage';
import { Breadcrumbs, SectionHeading } from '../components/common/StateFeedback';
import { QuoteForm } from '../components/forms/QuoteForm';

export function WeddingsEventsPage() {
  const { slug } = useParams();
  const activeService = slug ? WEDDING_SERVICES.find((s) => s.slug === slug) : null;

  const heroTitle = activeService ? activeService.name : 'Weddings & Cultural Events';
  const heroSubtitle = activeService
    ? activeService.description
    : 'Bespoke Toronto & GTA wedding artistry — bridal bouquets, floral arches, lush Hindu Mandaps, and candlelit Muslim Nikah & Walima installations.';
  const heroImage = activeService ? activeService.image : MEDIA.heroWeddingEditorial;

  return (
    <div className="bg-white animate-fade-up">
      <SeoHead title={heroTitle} description={heroSubtitle} />

      {/* Hero Banner with Authentic Wedding Photography */}
      <section className="relative overflow-hidden border-b border-[#EAE4D8]">
        <SafeImage
          src={heroImage}
          alt={heroTitle}
          loading="eager"
          wrapperClassName="h-[360px] sm:h-[440px] w-full"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#2E3409]/88 via-[#4B5210]/58 to-transparent"
          aria-hidden="true"
        />
        <div className="absolute inset-0 flex items-center">
          <div className="max-w-[1360px] mx-auto px-4 sm:px-6 w-full">
            <div className="max-w-2xl text-white space-y-4">
              <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#EAE0B5]">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Toronto &amp; GTA Weddings</span>
              </p>
              <h1 className="font-script text-5xl sm:text-6xl font-normal text-white leading-[1.06]">
                {heroTitle}
              </h1>
              <p className="text-sm sm:text-base text-[#F3F4EC]/90 leading-relaxed max-w-xl">
                {heroSubtitle}
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href="#wedding-quote"
                  className="inline-flex items-center gap-2 px-7 py-3 bg-[#5A6216] hover:bg-[#484F11] text-white text-sm font-semibold rounded-full transition-colors shadow-lg"
                >
                  <span>Request A Custom Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <Link
                  to="/weddings"
                  className="inline-flex items-center px-6 py-3 bg-white/15 hover:bg-white/25 backdrop-blur-xs border border-white/35 text-white text-sm font-semibold rounded-full transition-colors"
                >
                  All Wedding Services
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-14">
        <Breadcrumbs
          items={
            activeService
              ? [{ label: 'Weddings & Events', to: '/weddings' }, { label: activeService.name }]
              : [{ label: 'Weddings & Events' }]
          }
        />

        {/* Selected Service Highlights */}
        {activeService && activeService.highlights && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {activeService.highlights.map((point) => (
              <div
                key={point}
                className="p-6 rounded-3xl bg-[#FAF7F2] border border-[#EAE4D8] flex items-start gap-3"
              >
                <CheckCircle2 className="w-5 h-5 text-[#5A6216] shrink-0 mt-0.5" />
                <p className="text-sm font-semibold text-[#1F2421] leading-relaxed">{point}</p>
              </div>
            ))}
          </div>
        )}

        {/* All Wedding Services Cards */}
        <section>
          <SectionHeading
            eyebrow="Full-Service Floral Design"
            title="Explore Our Wedding Specialties"
            subtitle="Every ceremony and reception installation is custom-sketched and handcrafted by our Toronto design team."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WEDDING_SERVICES.map((svc) => (
              <Link
                key={svc.slug}
                to={`/weddings/${svc.slug}`}
                className={`group bg-white rounded-3xl overflow-hidden border transition-all hover:-translate-y-1 hover:shadow-[0_14px_32px_rgba(90,98,22,0.12)] ${
                  slug === svc.slug ? 'border-[#5A6216] ring-1 ring-[#5A6216]' : 'border-[#EAE4D8]'
                }`}
              >
                <SafeImage
                  src={svc.image}
                  alt={svc.name}
                  wrapperClassName="aspect-[4/3] w-full"
                  className="group-hover:scale-105 transition-transform duration-500"
                />
                <div className="p-5 space-y-2">
                  <h3 className="font-heading text-lg font-bold text-[#1F2421] group-hover:text-[#5A6216] transition-colors">
                    {svc.name}
                  </h3>
                  <p className="text-xs text-[#646865] leading-relaxed">{svc.subtitle}</p>
                  <span className="inline-flex items-center gap-1 pt-1 text-xs font-bold text-[#5A6216]">
                    <span>View Details</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Wedding Quote Form */}
        <section id="wedding-quote" className="pt-4">
          <SectionHeading
            eyebrow="Complimentary Consultation"
            title="Tell Us About Your Wedding Day"
            subtitle="Share your venue, ceremony tradition, and floral palette for a tailored Toronto wedding proposal."
            align="center"
          />
          <div className="max-w-[960px] mx-auto">
            <QuoteForm />
          </div>
        </section>
      </div>
    </div>
  );
}
