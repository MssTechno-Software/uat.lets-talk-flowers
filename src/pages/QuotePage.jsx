import React from 'react';
import { SeoHead } from '../components/common/SeoHead';
import { Breadcrumbs, SectionHeading } from '../components/common/StateFeedback';
import { QuoteForm } from '../components/forms/QuoteForm';

export function QuotePage() {
  return (
    <div className="max-w-[1040px] mx-auto px-4 sm:px-6 py-8 sm:py-12 animate-fade-up">
      <SeoHead
        title="Personalized Floral Quote"
        description="Request a tailored floral quote for weddings, Hindu & Muslim ceremonies, corporate events, or custom bouquets in Toronto."
      />
      <Breadcrumbs items={[{ label: 'Personalized Quote' }]} />
      <SectionHeading
        eyebrow="Bespoke Floral Concierge"
        title="Request a Personalized Floral Quote"
        subtitle="Share your celebration date, colours, and budget — our Danforth Ave design studio will reply within 1 business day."
      />
      <QuoteForm />
    </div>
  );
}
