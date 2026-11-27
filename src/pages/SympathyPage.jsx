import React from 'react';
import { Phone, ShieldCheck } from 'lucide-react';
import { PRODUCTS, SYMPATHY_SERVICES } from '../data/catalog';
import { MEDIA } from '../data/media';
import { BUSINESS_INFO } from '../data/siteConfig';
import { SeoHead } from '../components/common/SeoHead';
import { SafeImage } from '../components/common/SafeImage';
import { Breadcrumbs, SectionHeading } from '../components/common/StateFeedback';
import { ProductCard } from '../components/shop/ProductCard';
import { QuoteForm } from '../components/forms/QuoteForm';

export function SympathyPage() {
  const sympathyProducts = PRODUCTS.filter((p) => p.isSympathy || p.occasions.includes('sympathy'));

  return (
    <div className="bg-white animate-fade-up">
      <SeoHead
        title="Sympathy & Funeral Flowers"
        description="Peaceful white lilies, condolence vases ($75+), funeral baskets ($99+), and standing sprays ($205+) delivered with priority care across Toronto & the GTA."
      />

      <section className="relative overflow-hidden border-b border-[#EAE4D8]">
        <SafeImage
          src={MEDIA.bannerSympathyWhite}
          alt="Peaceful Sympathy Flowers"
          loading="eager"
          wrapperClassName="h-[320px] sm:h-[380px] w-full"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#2E3409]/85 via-[#4B5210]/58 to-transparent"
          aria-hidden="true"
        />
        <div className="absolute inset-0 flex items-center">
          <div className="max-w-[1360px] mx-auto px-4 sm:px-6 w-full">
            <div className="max-w-2xl text-white space-y-3">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#EAE0B5]">
                Compassionate Care · Toronto &amp; GTA
              </p>
              <h1 className="font-script text-5xl sm:text-6xl font-normal text-white leading-tight">
                Sympathy &amp; Funeral Tributes
              </h1>
              <p className="text-sm sm:text-base text-[#F3F4EC]/90 leading-relaxed max-w-xl">
                Dignified floral tributes handcrafted fresh and coordinated directly with Toronto
                and GTA funeral homes, churches, and family residences.
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-12">
        <Breadcrumbs items={[{ label: 'Sympathy & Funerals' }]} />

        {/* Short-Notice Priority Banner */}
        <div className="rounded-3xl bg-[#FAF7F2] border border-[#EAE4D8] p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <ShieldCheck className="w-6 h-6 text-[#5A6216] shrink-0 mt-0.5" />
            <div>
              <h2 className="font-heading text-base font-bold text-[#1F2421]">
                Need Short-Notice Funeral Delivery?
              </h2>
              <p className="text-xs sm:text-sm text-[#646865] mt-0.5">
                Call our Danforth Ave florists directly for priority same-day funeral home
                coordination and custom ribbon inscriptions.
              </p>
            </div>
          </div>
          <a
            href={BUSINESS_INFO.phoneHref}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#5A6216] hover:bg-[#484F11] text-white text-sm font-semibold whitespace-nowrap transition-colors"
          >
            <Phone className="w-4 h-4" />
            <span>{BUSINESS_INFO.phone}</span>
          </a>
        </div>

        {/* Service Categories */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SYMPATHY_SERVICES.map((svc) => (
            <div
              key={svc.slug}
              className="rounded-3xl overflow-hidden border border-[#EAE4D8] bg-white"
            >
              <SafeImage src={svc.image} alt={svc.name} wrapperClassName="aspect-[16/10] w-full" />
              <div className="p-5">
                <h3 className="font-heading text-lg font-bold text-[#1F2421]">{svc.name}</h3>
                <p className="mt-1 text-xs sm:text-sm text-[#646865] leading-relaxed">
                  {svc.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Sympathy Arrangements */}
        <section>
          <SectionHeading
            eyebrow="Thoughtful Expressions"
            title="Sympathy Arrangements"
            subtitle="Order online for same-day Toronto & GTA home or funeral home delivery."
          />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {sympathyProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>

        <section className="pt-4">
          <SectionHeading
            eyebrow="Custom Tributes"
            title="Request a Custom Casket Spray or Memorial Wreath"
            align="center"
          />
          <div className="max-w-[920px] mx-auto">
            <QuoteForm compact />
          </div>
        </section>
      </div>
    </div>
  );
}
