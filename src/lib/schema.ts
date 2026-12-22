import type { Faq } from '../data/services';
import { UI, route, type Lang } from '../i18n';

export const faqSchema = (items: Faq[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
});

export const serviceSchema = (o: { name: string; description: string; url: string; site: URL; lang: Lang }) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: o.name,
  description: o.description,
  url: o.url,
  serviceType: o.name,
  provider: { '@id': new URL('/#organization', o.site).href },
  areaServed: [{ '@type': 'Country', name: UI[o.lang].areaServed[0] }, { '@type': 'Place', name: UI[o.lang].areaServed[1] }],
  availableLanguage: ['es', 'en', 'uk', 'ru'],
  // Sin precio público: presupuesto a medida tras demo gratuita.
  offers: {
    '@type': 'Offer',
    description: UI[o.lang].offer,
    availability: 'https://schema.org/InStock',
    url: new URL(route(o.lang, '/presupuesto/'), o.site).href,
  },
});
