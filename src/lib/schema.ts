import type { Faq } from '../data/services';

export const faqSchema = (items: Faq[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
});

export const serviceSchema = (o: { name: string; description: string; url: string; site: URL; time?: string }) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: o.name,
  description: o.description,
  url: o.url,
  serviceType: o.name,
  provider: { '@id': new URL('/#organization', o.site).href },
  areaServed: [{ '@type': 'Country', name: 'España' }, { '@type': 'Place', name: 'Unión Europea' }],
  availableLanguage: ['es', 'en', 'uk', 'ru'],
  // Sin precio público: presupuesto a medida tras demo gratuita.
  offers: {
    '@type': 'Offer',
    description: 'Demo gratuita en 48 h y presupuesto a medida.',
    availability: 'https://schema.org/InStock',
    url: new URL('/presupuesto/', o.site).href,
  },
});
