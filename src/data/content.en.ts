// English version of content.ts. Keep both files in sync.
import type { Faq } from './services';
import type { Project } from './content';

export const TRADES_EN = ['renovation companies', 'builders', 'bricklayers', 'plumbers', 'electricians', 'painters', 'carpenters', 'locksmiths', 'air conditioning installers'];

export const ZONES_EN = ['Valencia', 'Paterna', 'Torrent', 'Burjassot', 'Mislata', 'Alboraya', 'Manises', 'Sagunto', 'Gandia'];

export const INICIO_FAQ_EN: Faq[] = [
  { q: 'How much does it cost?', a: 'It depends on what you need. We give you a fixed price after you see the demo, before we start.' },
  { q: 'How long does it take?', a: 'A landing page takes 3–5 working days. A website with several pages, 1–2 weeks.' },
  { q: 'Do you build websites for plumbers, electricians and bricklayers?', a: 'Yes. We work mostly with renovation companies and trades: bricklayers, plumbers, electricians, painters, carpenters, locksmiths and air conditioning installers. Every website shows your services, photos of your work, the areas you cover and a button to call you.' },
  { q: 'Do I need to know about websites?', a: 'No. You call us, we ask you simple questions and we take care of the rest.' },
  { q: 'What if I have no photos or text?', a: 'We write the text. For photos, we tell you how to take them with your phone on your next jobs.' },
  { q: 'Will I show up on Google Maps?', a: 'We help you create or improve your Google Business Profile and link it to your website. That makes it easier to appear on the map when someone looks for your trade in your area.' },
  { q: 'Do you only work in Valencia?', a: 'We work mostly in Valencia and the surrounding area: Paterna, Torrent, Burjassot, Mislata, Alboraya, Manises, Sagunto and Gandia. We also build websites remotely for businesses all over Spain.' },
  { q: 'Can I change the text and photos myself?', a: 'Yes. For small changes, such as a text or photos of new jobs, message us on WhatsApp and we do them. If you would rather do it yourself, we can set up a simple admin panel.' },
  { q: 'Will the website be mine?', a: 'Yes: the domain, hosting and logins are in your name.' },
  { q: 'My website was made with Kit Digital and I am not happy with it. Can you help?', a: 'Yes. We review it for free and redesign it with no upfront cost; you pay once you are happy with the new website.' },
];

export const HOME_FAQ_EN: Faq[] = [
  { q: 'How much does a website cost?', a: 'Every project is different, so we prepare a tailored quote after a short conversation or a demo. The price is fixed before we start.' },
  { q: 'How long does it take?', a: 'A landing page takes 3–5 working days. A business website, 1–2 weeks; an online store, 2–3 weeks; a web app, from 3 weeks.' },
  { q: 'What do you need from me to start?', a: 'A short conversation, plus your logo and copy if you have them. If not, we help you prepare them.' },
  { q: 'Will the website be mine?', a: 'Yes. Code, domain, hosting and all logins are yours once paid.' },
  { q: 'My website was made with Kit Digital and I am not happy with it. Can you help?', a: 'Yes. We audit it for free and redesign it with no upfront cost; you only pay when you are happy with the result.' },
  { q: 'Do you do SEO?', a: 'We do technical SEO at launch and offer monthly maintenance: speed, analytics and content.' },
];

export const EXTRA_FAQ_EN: Faq[] = [
  { q: 'What is the free demo?', a: 'A first visual version of your website (structure and style) that we prepare in 48 hours, so you can decide with something concrete in front of you. No cost, no commitment.' },
  { q: 'How do I pay?', a: 'Usually a deposit when you approve the quote and the rest at launch. There is no deposit in the Kit Digital rescue programme.' },
  { q: 'Do you work with clients outside Spain?', a: 'Yes. We work remotely with clients in Spain and the rest of Europe, in Spanish, English, Ukrainian or Russian.' },
  { q: 'What happens after launch?', a: 'We hand over all logins. If you like, we continue with a monthly maintenance plan with no minimum term.' },
  { q: 'Will my website show up in ChatGPT or Perplexity?', a: 'We prepare every website so AI assistants can understand it: structured data, clear copy, FAQs and an llms.txt file.' },
];

export const KIT_FAQ_EN: Faq[] = [
  { q: 'Is it really free?', a: 'The audit and the redesign have no upfront cost. You only pay when you are happy with how the new website performs.' },
  { q: 'Who is it for?', a: 'Businesses that got their website through Kit Digital and are not happy with the result: few visits, few enquiries or a website that does not represent them.' },
  { q: 'Do I lose anything from my Kit Digital grant?', a: 'No. It is an independent service; your website and your domain remain yours.' },
  { q: 'What if I do not like it?', a: 'If you are not happy with the new website, you do not pay for the redesign.' },
  { q: 'How long does it take?', a: 'The audit takes 48 hours; the new website is usually ready in 1–2 weeks.' },
];

export const TYPE_EN: Record<Project['type'], string> = {
  'Landing page': 'Landing page',
  'Web corporativa': 'Business website',
  'Tienda online': 'Online store',
  'Aplicación web': 'Web app',
};

export const PROJECT_TEXTS_EN: Record<string, { title: string; summary: string }> = {
  'handyman-valencia': { title: 'Toni Ferrer — handyman in Valencia', summary: 'Design concept: a 3-page website for a home handyman. Emergencies in under 60 minutes, “handyman for a day” with fixed plans and direct contact by phone and WhatsApp. ES / EN, mobile-first.' },
  'clima-valencia': { title: 'Oreig — home air conditioning', summary: 'Design concept: a 3-page website for installing, cleaning and repairing air conditioners in and around Valencia. Guide prices, a yearly maintenance plan, before-and-after cleaning measurements and booking by WhatsApp. Mobile-first.' },
  'ortho-case-tracker': { title: 'Clinical case tracking — web app', summary: 'Internal web app (React, MUI, TypeScript) for an international orthopaedics company headquartered in Australia. Case registry with post-market follow-up, advanced search, case detail view and an iPad and iPhone version. NDA project: individual components and fictional data only.' },
  'fontaneros-valencia': { title: 'Clau de Pas — plumbers in Valencia', summary: 'Design concept: a 3-page website for an emergency plumber. How to shut off the water while they are on the way, a guide price for each problem, a sample invoice line by line, a leaks page with the meter test and requests with photos. ES / EN, mobile-first.' },
  'pintores-valencia': { title: 'Dos Manos — painters in Valencia', summary: 'Design concept: a 3-page website for a team of painters. Price calculator per m², before and after, a colour chart named after Valencia neighbourhoods, a day-by-day page on removing gotelé and a contract with a delivery date. ES / EN, mobile-first.' },
  'tea-with-tetiana': { title: 'Tea with Tetiana — online English lessons', summary: 'A 5-page website for a one-to-one online English teacher. Free 20-minute trial lesson, CEFR level picker, prices with no small print, reviews by goal and two-step booking: day and time, then details. Mobile-first.' },
  'barberia-valencia': { title: 'Navalla — barbershop in Benimaclet', summary: 'Design concept: a 3-page website for a neighbourhood barbershop. Live walk-in wait time, four-step booking with WhatsApp confirmation, prices on a letter board, a step-by-step straight-razor shave page and a loyalty stamp card. ES / EN, mobile-first.' },
  'solar-valencia': { title: 'Migdia — solar panels in Valencia', summary: 'Design concept: a landing page for a home solar installer. Savings calculator based on your bill, a chart of production versus consumption over a real year, three packs with final prices and an honest section on when a battery pays off. Mobile version and EN.' },
  'padel-valencia': { title: 'Bandeja — padel school in Benicalap', summary: 'Design concept: a landing page for a padel school. Upcoming groups with free spots, a 1-to-5 level ladder, a weekly timetable by level, prices with no sign-up fee and trial lesson booking via WhatsApp. Mobile version and EN.' },
  'peluqueria-canina-valencia': { title: 'Remull — dog grooming in Russafa', summary: 'Design concept: a landing page for a dog groomer. Prices by size and coat, how they handle nervous dogs, a WhatsApp report with photo and notes after every bath, reviews and booking with home pickup. Mobile version and EN.' },
  'fisio-valencia': { title: 'Esquena — physiotherapy in Campanar', summary: 'Design concept: a landing page for a physiotherapy clinic. Free slots for the first visit, a “where does it hurt” map with typical session counts, the 50-minute first visit broken down, team, session bundles and booking. Mobile version and EN.' },
};
