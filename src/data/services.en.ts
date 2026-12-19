// English version of services.ts. Keep both files in sync (same order and fields).
import type { Service } from './services';

const baseIncludes = {
  responsive: { t: 'Responsive design', d: 'Looks good and works well on phones, tablets and desktops.' },
  forms: { t: 'Forms and messaging', d: 'Enquiries reach you by email, WhatsApp or Telegram.' },
  seo: { t: 'Technical SEO', d: 'Meta tags, Schema.org structured data, sitemap and a strong speed score.' },
  analytics: { t: 'Analytics', d: 'Visits and enquiries tracked, so you know what works.' },
  launch: { t: 'Go-live', d: 'Fast hosting, domain and SSL certificate all set up.' },
  ownership: { t: 'You own everything', d: 'Code, domain and accounts are in your name.' },
};

export const SERVICES_EN: Service[] = [
  {
    slug: 'landing-page-design',
    num: '01',
    title: 'Landing page',
    h1: ['Landing pages,', 'done for you'],
    metaTitle: 'Landing page design in 3–5 days',
    metaDescription:
      'A done-for-you landing page: structure, copy, design, contact form and analytics in 3–5 working days. Free demo in 48 hours and a tailored quote.',
    short: 'One page for your campaign or service: offer, benefits, proof and a contact form.',
    lead: 'A one-page website for your campaign, service or launch. Structure, copy, design, build, contact form and analytics in 3–5 working days.',
    summary:
      'A landing page ready in 3–5 working days, with a free demo in 48 hours. Includes mobile-friendly design, a form connected to email or messaging, technical SEO and analytics. Tailored quote, fixed before we start.',
    time: '3–5 days',
    cta: 'Get a free demo',
    includes: [
      { t: 'Structure and copy', d: 'Sections and copy written for your audience and built to win enquiries.' },
      { t: 'Custom design', d: 'Uses your visual identity; you approve it before we build.' },
      baseIncludes.responsive,
      baseIncludes.forms,
      baseIncludes.seo,
      baseIncludes.analytics,
      baseIncludes.launch,
      baseIncludes.ownership,
    ],
    levels: [
      { name: 'Start', label: 'Essential', d: 'A landing page with a proven structure, ideal for testing an offer.' },
      { name: 'Business', label: 'Tailored', d: 'Custom design, carefully written copy and subtle animations.' },
      { name: 'Premium', label: 'Advanced', d: 'Several languages, CRM integration and A/B tests.' },
    ],
    faq: [
      { q: 'How is a landing page different from a website?', a: 'A landing page is a single page with one goal: getting enquiries or sales. A website has several pages for different needs and searches.' },
      { q: 'Can I add pages later?', a: 'Yes. The landing page can grow into a full website without starting over.' },
      { q: 'Where is it hosted?', a: 'On fast hosting with SSL, such as Netlify. The domain is registered in your name.' },
    ],
  },
  {
    slug: 'business-website-design',
    num: '02',
    title: 'Business website',
    h1: ['A business website', 'that sells for you'],
    metaTitle: 'Business website design for companies and freelancers',
    metaDescription:
      'A multi-page business website: services, about us, blog and several languages. Ready in 1–2 weeks, free demo in 48 hours and a tailored quote.',
    short: 'A company website with several pages: services, about us, blog, several languages.',
    lead: 'A clear, fast company website with one page per service, so you show up on Google and explain properly what you do. Ready in 1–2 weeks.',
    summary:
      'A multi-page business website ready in 1–2 weeks, with a free demo in 48 hours. Includes service pages, an optional blog, several languages, technical SEO, forms and analytics. Tailored quote.',
    time: '1–2 weeks',
    cta: 'Get a quote',
    includes: [
      { t: 'Site structure and content', d: 'A page map built around your clients and what they search for on Google.' },
      { t: 'One page per service', d: 'Each service gets its own page, questions and call to action.' },
      { t: 'Blog and CMS', d: 'Publish news and articles without depending on anyone.' },
      { t: 'Several languages', d: 'English or other language versions with correct hreflang.' },
      baseIncludes.responsive,
      baseIncludes.forms,
      baseIncludes.seo,
      baseIncludes.ownership,
    ],
    faq: [
      { q: 'How many pages are included?', a: 'As many as your business needs. We define them in the demo and they are fixed in the quote.' },
      { q: 'Can you help with the copy?', a: 'Yes. We can write it from a conversation with you or improve the copy you already have.' },
      { q: 'Will I be able to edit the website myself?', a: 'Yes, you get a simple CMS for text, images and blog posts.' },
    ],
  },
  {
    slug: 'online-store',
    num: '03',
    title: 'Online store',
    h1: ['An online store', 'ready to sell'],
    metaTitle: 'Online store development: catalogue, payments and shipping',
    metaDescription:
      'An online store with catalogue, cart, card and Bizum payments, shipping and an easy admin panel. Ready in 2–3 weeks. Free demo and a tailored quote.',
    short: 'Catalogue, cart, payments, shipping and an easy-to-use admin panel.',
    lead: 'A fast store that is easy to run: catalogue, cart, payments, shipping and invoices. Ready in 2–3 weeks.',
    summary:
      'An online store ready in 2–3 weeks, with a free demo in 48 hours. Includes catalogue, cart, payment gateway, shipping management, admin panel, technical SEO and sales analytics. Tailored quote.',
    time: '2–3 weeks',
    cta: 'Get a quote',
    includes: [
      { t: 'Catalogue and product pages', d: 'Categories, filters, variants and optimised product pages.' },
      { t: 'Payments', d: 'Card, Bizum, PayPal or other gateways, depending on your case.' },
      { t: 'Shipping', d: 'Rates by zone, in-store pickup and courier integration.' },
      { t: 'Admin panel', d: 'Orders, stock and customers from one simple panel.' },
      baseIncludes.responsive,
      baseIncludes.seo,
      { t: 'Sales analytics', d: 'Checkout funnel and conversions tracked from day one.' },
      baseIncludes.ownership,
    ],
    faq: [
      { q: 'Which platform do you use?', a: 'Whichever fits best: Shopify, WooCommerce or a custom store. We explain the options in the demo.' },
      { q: 'Can I move my current store?', a: 'Yes. We migrate products, customers and orders and set up redirects so you keep your rankings.' },
      { q: 'How much does it cost to run?', a: 'It depends on the platform and traffic. You get a clear monthly estimate before we start.' },
    ],
  },
  {
    slug: 'web-app-development',
    num: '04',
    title: 'Web app',
    h1: ['Web apps', 'built for you'],
    metaTitle: 'Custom web app development',
    metaDescription:
      'Client portals, CRMs, booking systems, calculators and internal tools built around your business. From 3 weeks. Free demo and a tailored quote.',
    short: 'Client portals, CRMs, calculators, bookings: built around your business.',
    lead: 'Web tools that save hours: client portals, bookings, quote calculators, internal dashboards and integrations with the tools you already use.',
    summary:
      'Custom web apps from 3 weeks, with a clickable prototype before any code is written. Includes interface design, development, integrations, deployment and support. Fixed quote per phase.',
    time: 'from 3 weeks',
    cta: 'Get a free demo',
    includes: [
      { t: 'Process analysis', d: 'We learn how you work today and what should be automated.' },
      { t: 'Clickable prototype', d: 'Try the app before a single line of code is written.' },
      { t: 'Phased delivery', d: 'A release every few weeks, so you start using the tool sooner.' },
      { t: 'Integrations', d: 'CRM, payments, calendar, email, spreadsheets and APIs.' },
      { t: 'Users and permissions', d: 'Secure access for clients and your team.' },
      baseIncludes.responsive,
      baseIncludes.launch,
      baseIncludes.ownership,
    ],
    faq: [
      { q: 'What kind of apps do you build?', a: 'Client portals, booking systems, quote calculators, internal dashboards, small CRMs and integrations.' },
      { q: 'How is it priced?', a: 'In fixed phases. After the prototype you know exactly what each phase includes and what it costs.' },
      { q: 'Who maintains the app?', a: 'We can maintain it on a monthly plan, or hand everything over so your team can run it.' },
    ],
  },
  {
    slug: 'website-redesign',
    num: '05',
    title: 'Website redesign',
    h1: ['Website redesign', 'without losing Google'],
    metaTitle: 'Website redesign without losing your rankings',
    metaDescription:
      'We rebuild your old or slow website: new design, more speed and more enquiries, while keeping your Google rankings. Ready in 1–2 weeks.',
    short: 'We rebuild your website, including Kit Digital ones, without losing your Google rankings.',
    lead: 'Your current website, made fast, modern and built to convert. We keep what works and handle redirects carefully so you keep your rankings.',
    summary:
      'A website redesign in 1–2 weeks, starting with a free audit. Includes new design, speed improvements, technical SEO, 301 redirects and analytics. Tailored quote.',
    time: '1–2 weeks',
    cta: 'Get a free audit',
    includes: [
      { t: 'Initial audit', d: 'Speed, SEO, content and why enquiries are not coming in.' },
      { t: 'New design', d: 'Modern, clear and consistent with your brand.' },
      { t: 'Safe migration', d: '301 redirects and ranking checks after the switch.' },
      { t: 'More speed', d: 'Optimised images and lightweight code that loads in an instant.' },
      baseIncludes.responsive,
      baseIncludes.forms,
      baseIncludes.analytics,
      baseIncludes.ownership,
    ],
    faq: [
      { q: 'Will I lose my Google rankings?', a: 'You should not: we keep important URLs or 301-redirect them, and check Search Console after launch.' },
      { q: 'Can you redesign a Kit Digital website?', a: 'Yes, and we have a dedicated programme for it: we redesign it with no upfront cost.' },
      { q: 'Do I need to change hosting?', a: 'Not necessarily. We will recommend the best option, but you can stay where you are.' },
    ],
  },
  {
    slug: 'seo-and-maintenance',
    num: '06',
    title: 'SEO and maintenance',
    h1: ['SEO and', 'maintenance'],
    metaTitle: 'Technical SEO and monthly website maintenance',
    metaDescription:
      'Technical SEO, speed, analytics, changes, backups and hosting in one monthly plan. Your website always up to date and visible on Google and AI assistants.',
    short: 'Technical SEO, speed, analytics, changes and hosting.',
    lead: 'Your website up to date, fast and visible on Google and AI assistants, without you having to think about it.',
    summary:
      'A monthly plan for technical SEO and maintenance: updates, backups, speed, content changes, analytics reports and optimisation for search engines and AI. Priced by the size of the website.',
    time: 'monthly',
    cta: 'Ask us',
    includes: [
      { t: 'Technical SEO', d: 'Indexing, structured data, speed and Search Console errors.' },
      { t: 'Visibility in AI', d: 'Clear content that ChatGPT, Perplexity or Google AI can cite.' },
      { t: 'Google Business Profile', d: 'Profile optimisation for local searches.' },
      { t: 'Changes included', d: 'Small text and image updates every month.' },
      { t: 'Backups and security', d: 'Backups, updates and downtime monitoring.' },
      { t: 'Monthly report', d: 'Visits, enquiries and next steps, in plain language.' },
    ],
    faq: [
      { q: 'Is there a minimum term?', a: 'No. It is a monthly plan you can cancel at any time.' },
      { q: 'Do you work on websites you did not build?', a: 'Yes, after an initial review to see what state it is in.' },
      { q: 'When will I see SEO results?', a: 'Technical improvements show in weeks; content rankings take a few months.' },
    ],
  },
];

export const KIT_DIGITAL_CARD_EN = {
  slug: 'kit-digital-website-rescue',
  num: '07',
  title: 'Kit Digital website rescue',
  short: 'Not happy with your Kit Digital website? We redesign it with no upfront cost.',
  time: '1–2 weeks',
  cta: 'Audit my website for free',
};

export const ALL_SERVICE_CARDS_EN = [
  ...SERVICES_EN.map((s) => ({ slug: s.slug, num: s.num, title: s.title, short: s.short, time: s.time, cta: s.cta })),
  KIT_DIGITAL_CARD_EN,
];
