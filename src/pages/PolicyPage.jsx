import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { BUSINESS_INFO } from '../data/siteConfig';
import { SeoHead } from '../components/common/SeoHead';
import { Breadcrumbs } from '../components/common/StateFeedback';

const POLICIES = {
  'delivery-information': {
    title: 'Delivery Price & Time',
    sections: [
      {
        heading: 'Same-Day Toronto & GTA Delivery',
        body: 'Orders placed before 2:00 PM EST qualify for same-day hand delivery across Toronto ($14.95 CAD) and the Greater Toronto Area ($16.95–$22.95 CAD). All arrangements leave our studio at 803 Danforth Ave chilled in water.',
      },
      {
        heading: 'Free Danforth Studio Pickup',
        body: 'Select Free Studio Pickup during checkout to collect your bouquet directly from 803 Danforth Ave, Toronto, ON M4J 1L2 at $0.00 delivery fee.',
      },
    ],
  },
  'returns-policy': {
    title: 'Delivery & Return Policy',
    sections: [
      {
        heading: 'Freshness Guarantee',
        body: 'Because flowers are perishable natural artistry, please contact us within 24 hours of delivery with a photo if your stems arrive damaged and we will gladly replace them.',
      },
      {
        heading: 'Seasonal Substitutions',
        body: 'Occasionally, to uphold peak freshness, our florists may substitute a stem with an equal or higher-value bloom in the exact same colour palette and style.',
      },
    ],
  },
  'privacy-policy': {
    title: 'Privacy Policy',
    sections: [
      {
        heading: 'Your Data Security',
        body: 'We collect only the delivery name, Canadian address, postal code, and contact details required to craft and hand-deliver your floral order across Canada.',
      },
    ],
  },
  faqs: {
    title: 'Frequently Asked Questions',
    sections: [
      {
        heading: 'Do you offer Christmas Holiday pre-orders?',
        body: 'Yes! You can pre-order Holly, Yuletide, Warm Wishes, Seasons Cheer, Santa Baby, and custom corporate holiday pieces directly online.',
      },
      {
        heading: 'Can I include a personalized card?',
        body: 'Every floral order includes a complimentary handwritten studio greeting card.',
      },
    ],
  },
};

export function PolicyPage() {
  const { slug } = useParams();
  const policy = POLICIES[slug] || POLICIES['delivery-information'];

  return (
    <div className="max-w-[920px] mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-8 animate-fade-up">
      <SeoHead title={policy.title} description={policy.sections[0].body} />
      <Breadcrumbs items={[{ label: policy.title }]} />

      <div className="flex flex-wrap gap-2">
        {Object.entries(POLICIES).map(([key, item]) => (
          <Link
            key={key}
            to={`/policies/${key}`}
            className={`px-4 py-2 rounded-full text-xs font-bold transition-colors ${
              (slug || 'delivery-information') === key
                ? 'bg-[#5A6216] text-white'
                : 'bg-[#FAF7F2] text-[#3C423E] border border-[#EAE4D8] hover:border-[#5A6216]'
            }`}
          >
            {item.title}
          </Link>
        ))}
      </div>

      <div className="bg-white border border-[#EAE4D8] rounded-3xl p-7 sm:p-10 space-y-6">
        <h1 className="font-heading text-3xl font-bold text-[#1F2421]">{policy.title}</h1>
        {policy.sections.map((sec) => (
          <div key={sec.heading} className="space-y-1.5">
            <h2 className="font-heading text-lg font-bold text-[#5A6216]">{sec.heading}</h2>
            <p className="text-sm text-[#525654] leading-relaxed">{sec.body}</p>
          </div>
        ))}
        <p className="pt-4 border-t border-[#F4F0E8] text-xs text-[#646865]">
          Questions? Call us at <strong>{BUSINESS_INFO.phone}</strong> or visit{' '}
          <Link to="/contact" className="font-bold text-[#5A6216] hover:underline">
            Contact Us
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
