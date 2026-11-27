import { useEffect } from 'react';
import { BUSINESS_INFO } from '../../data/siteConfig';

export function SeoHead({ title, description, structuredData }) {
  useEffect(() => {
    document.title = title
      ? `${title} | ${BUSINESS_INFO.brandName}`
      : `${BUSINESS_INFO.brandName} — Toronto Floral Boutique`;

    if (description) {
      let meta = document.querySelector('meta[name="description"]');
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute('name', 'description');
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', description);
    }

    const existingScript = document.getElementById('ltf-jsonld');
    if (existingScript) existingScript.remove();

    if (structuredData) {
      const script = document.createElement('script');
      script.id = 'ltf-jsonld';
      script.type = 'application/ld+json';
      script.text = JSON.stringify(structuredData);
      document.head.appendChild(script);
    }
  }, [title, description, structuredData]);

  return null;
}
