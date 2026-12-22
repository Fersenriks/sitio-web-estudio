// Datos del sitio por idioma. Los textos de cada página están en src/data/pages/.
import type { Lang } from '../i18n';
import { KIT_DIGITAL_CARD, SERVICES, type Faq, type Service } from './services';
import { KIT_DIGITAL_CARD_EN, SERVICES_EN } from './services.en';
import { KIT_DIGITAL_CARD_RU, SERVICES_RU } from './services.ru';
import { KIT_DIGITAL_CARD_UK, SERVICES_UK } from './services.uk';
import { EXTRA_FAQ, HOME_FAQ, INICIO_FAQ, KIT_FAQ, PROJECTS, TRADES, ZONES, type Project } from './content';
import { EXTRA_FAQ_EN, HOME_FAQ_EN, INICIO_FAQ_EN, KIT_FAQ_EN, PROJECT_TEXTS_EN, TRADES_EN, TYPE_EN, ZONES_EN } from './content.en';
import { EXTRA_FAQ_RU, HOME_FAQ_RU, INICIO_FAQ_RU, KIT_FAQ_RU, PROJECT_TEXTS_RU, TRADES_RU, TYPE_RU, ZONES_RU } from './content.ru';
import { EXTRA_FAQ_UK, HOME_FAQ_UK, INICIO_FAQ_UK, KIT_FAQ_UK, PROJECT_TEXTS_UK, TRADES_UK, TYPE_UK, ZONES_UK } from './content.uk';

type Card = Pick<Service, 'slug' | 'num' | 'title' | 'short' | 'time' | 'cta'>;

type Data = {
  services: Service[];
  cards: Card[]; // servicios + Kit Digital
  projects: Project[];
  typeName: Record<Project['type'], string>;
  homeFaq: Faq[]; // portada
  faq: Faq[]; // página de preguntas frecuentes
  kitFaq: Faq[];
  trades: string[];
  zones: string[];
};

const cards = (services: Service[], kit: Card): Card[] => [
  ...services.map(({ slug, num, title, short, time, cta }) => ({ slug, num, title, short, time, cta })),
  kit,
];
// Un proyecto sin textos en un idioma no sale en el portfolio de ese idioma.
const projects = (texts: Record<string, { title: string; summary: string }>) => PROJECTS.filter((p) => texts[p.slug]).map((p) => ({ ...p, ...texts[p.slug] }));
// Las preguntas del Kit Digital tienen su propio grupo en la página de FAQ.
const faq = (home: Faq[], extra: Faq[]) => [...home.filter((f) => !f.q.includes('Kit')), ...extra];

const TYPE_ES: Data['typeName'] = {
  'Landing page': 'Landing page',
  'Web corporativa': 'Web corporativa',
  'Tienda online': 'Tienda online',
  'Aplicación web': 'Aplicación web',
};

export const DATA: Record<Lang, Data> = {
  es: { services: SERVICES, cards: cards(SERVICES, KIT_DIGITAL_CARD), projects: PROJECTS, typeName: TYPE_ES, homeFaq: INICIO_FAQ, faq: faq(HOME_FAQ, EXTRA_FAQ), kitFaq: KIT_FAQ, trades: TRADES, zones: ZONES },
  en: { services: SERVICES_EN, cards: cards(SERVICES_EN, KIT_DIGITAL_CARD_EN), projects: projects(PROJECT_TEXTS_EN), typeName: TYPE_EN, homeFaq: INICIO_FAQ_EN, faq: faq(HOME_FAQ_EN, EXTRA_FAQ_EN), kitFaq: KIT_FAQ_EN, trades: TRADES_EN, zones: ZONES_EN },
  ru: { services: SERVICES_RU, cards: cards(SERVICES_RU, KIT_DIGITAL_CARD_RU), projects: projects(PROJECT_TEXTS_RU), typeName: TYPE_RU, homeFaq: INICIO_FAQ_RU, faq: faq(HOME_FAQ_RU, EXTRA_FAQ_RU), kitFaq: KIT_FAQ_RU, trades: TRADES_RU, zones: ZONES_RU },
  uk: { services: SERVICES_UK, cards: cards(SERVICES_UK, KIT_DIGITAL_CARD_UK), projects: projects(PROJECT_TEXTS_UK), typeName: TYPE_UK, homeFaq: INICIO_FAQ_UK, faq: faq(HOME_FAQ_UK, EXTRA_FAQ_UK), kitFaq: KIT_FAQ_UK, trades: TRADES_UK, zones: ZONES_UK },
};
