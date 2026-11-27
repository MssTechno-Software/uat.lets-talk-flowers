import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { COLOUR_CATEGORIES, GALLERY_FLOWERS, PRODUCTS } from '../data/catalog';
import { SeoHead } from '../components/common/SeoHead';
import { SafeImage } from '../components/common/SafeImage';
import { Breadcrumbs, SectionHeading } from '../components/common/StateFeedback';
import { ProductCard } from '../components/shop/ProductCard';

export function FlowerGalleryPage() {
  const { slug } = useParams();
  const [colourFilter, setColourFilter] = useState('all');

  const activeFlower = slug ? GALLERY_FLOWERS.find((f) => f.slug === slug) : null;

  const filteredFlowers = useMemo(() => {
    if (colourFilter === 'all') return GALLERY_FLOWERS;
    return GALLERY_FLOWERS.filter((f) => f.colourSlugs.includes(colourFilter));
  }, [colourFilter]);

  if (activeFlower) {
    const relatedProducts = PRODUCTS.filter((p) =>
      activeFlower.relatedProductSlugs.includes(p.slug)
    );

    return (
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-12 animate-fade-up">
        <SeoHead title={`${activeFlower.name} — Flower Gallery`} description={activeFlower.description} />
        <Breadcrumbs
          items={[
            { label: 'Flower Gallery', to: '/flower-gallery' },
            { label: activeFlower.name },
          ]}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 rounded-3xl overflow-hidden border border-[#EAE4D8]">
            <SafeImage
              src={activeFlower.image}
              alt={activeFlower.name}
              loading="eager"
              wrapperClassName="aspect-[4/3] w-full"
            />
          </div>

          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#5A6216]">
              {activeFlower.category}
            </p>
            <h1 className="font-heading text-4xl sm:text-5xl font-bold text-[#1F2421] leading-tight">
              {activeFlower.name}
            </h1>
            <p className="text-sm sm:text-base text-[#525654] leading-relaxed">
              {activeFlower.description}
            </p>

            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-[#F4F0E8] text-sm">
              <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#EAE4D8]">
                <dt className="text-xs uppercase tracking-wider text-[#5A6216] font-bold">
                  Botanical Name
                </dt>
                <dd className="mt-1 italic text-[#1F2421] font-semibold">
                  {activeFlower.botanicalName}
                </dd>
              </div>
              <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#EAE4D8]">
                <dt className="text-xs uppercase tracking-wider text-[#5A6216] font-bold">
                  Seasonality
                </dt>
                <dd className="mt-1 text-[#1F2421] font-semibold">{activeFlower.seasonality}</dd>
              </div>
              <div className="sm:col-span-2 p-4 rounded-2xl bg-[#FAF7F2] border border-[#EAE4D8]">
                <dt className="text-xs uppercase tracking-wider text-[#5A6216] font-bold">
                  Floral Meaning
                </dt>
                <dd className="mt-1 text-[#1F2421]">{activeFlower.meaning}</dd>
              </div>
            </dl>

            <Link
              to="/flower-gallery"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#5A6216] hover:text-[#484F11]"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Flower Gallery</span>
            </Link>
          </div>
        </div>

        {relatedProducts.length > 0 && (
          <section className="pt-10 border-t border-[#F4F0E8]">
            <h2 className="font-heading text-2xl font-bold text-[#1F2421] mb-6">
              Arrangements Featuring {activeFlower.name}
            </h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>
    );
  }

  return (
    <div className="max-w-[1360px] mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-10 animate-fade-up">
      <SeoHead
        title="Flower Gallery"
        description="Explore the premium roses, amaryllis, lilies, and Phalaenopsis orchids featured in our Toronto studio."
      />
      <Breadcrumbs items={[{ label: 'Flower Gallery' }]} />

      <SectionHeading
        eyebrow="Botanical Guide"
        title="Our Signature Flower Gallery"
        subtitle="Discover the fresh world-sourced blooms we style daily at 803 Danforth Ave."
      />

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setColourFilter('all')}
          className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
            colourFilter === 'all'
              ? 'bg-[#5A6216] text-white'
              : 'bg-[#FAF7F2] text-[#1F2421] border border-[#EAE4D8] hover:border-[#5A6216]'
          }`}
        >
          All Colours
        </button>
        {COLOUR_CATEGORIES.map((col) => (
          <button
            key={col.slug}
            type="button"
            onClick={() => setColourFilter(col.slug)}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
              colourFilter === col.slug
                ? 'bg-[#5A6216] text-white'
                : 'bg-[#FAF7F2] text-[#1F2421] border border-[#EAE4D8] hover:border-[#5A6216]'
            }`}
          >
            <span
              className="w-3 h-3 rounded-full border border-black/15"
              style={{ backgroundColor: col.swatchHex }}
            />
            <span>{col.name}</span>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredFlowers.map((flower) => (
          <Link
            key={flower.slug}
            to={`/flower-gallery/${flower.slug}`}
            className="group bg-white border border-[#EAE4D8] rounded-3xl overflow-hidden flex flex-col hover:border-[#5A6216] hover:-translate-y-0.5 transition-all"
          >
            <SafeImage
              src={flower.image}
              alt={flower.name}
              wrapperClassName="aspect-[4/3] w-full"
              className="group-hover:scale-105 transition-transform duration-500"
            />
            <div className="p-5 flex-1 flex flex-col">
              <p className="text-[11px] uppercase tracking-wider text-[#5A6216] font-bold">
                {flower.category}
              </p>
              <h2 className="mt-1 font-heading text-xl font-bold text-[#1F2421] group-hover:text-[#5A6216] transition-colors">
                {flower.name}
              </h2>
              <p className="mt-2 text-xs text-[#646865] leading-relaxed flex-1">
                {flower.meaning}
              </p>
              <span className="mt-3 text-xs font-bold text-[#5A6216]">View Bloom Guide →</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
