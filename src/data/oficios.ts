// Webs por oficio: cada entrada crea una sección en la portada y una página propia en /servicios/,
// solo en los idiomas que tienen textos: cada idioma lleva su propio SEO, no una traducción automática.
// Para añadir un oficio: 1) su diseño en PROJECTS (content*.ts), 2) capturas en src/assets/oficios/,
// 3) textos en ./oficios/<id>.ts y su línea en OFICIOS, 4) al añadir otro idioma: su ruta en ROUTES (src/i18n.ts)
// y el título del diseño en content.<idioma>.ts.
import type { ImageMetadata } from 'astro';
import type { Lang } from '../i18n';
import type { Faq } from './services';
import fontEscritorio from '../assets/oficios/fontaneros-escritorio.jpg';
import fontAverias from '../assets/oficios/fontaneros-averias.jpg';
import fontFugas from '../assets/oficios/fontaneros-fugas.jpg';
import fontMovil from '../assets/oficios/fontaneros-movil.jpg';
import elecEscritorio from '../assets/oficios/electricistas-escritorio.jpg';
import elecAverias from '../assets/oficios/electricistas-averias.jpg';
import elecBoletin from '../assets/oficios/electricistas-boletin.jpg';
import elecMovil from '../assets/oficios/electricistas-movil.jpg';
import refEscritorio from '../assets/oficios/reformas-escritorio.jpg';
import refCalendario from '../assets/oficios/reformas-calendario.jpg';
import refPlano from '../assets/oficios/reformas-plano.jpg';
import refMovil from '../assets/oficios/reformas-movil.jpg';
import banEscritorio from '../assets/oficios/banos-escritorio.jpg';
import banCalendario from '../assets/oficios/banos-calendario.jpg';
import banDucha from '../assets/oficios/banos-ducha.jpg';
import banMovil from '../assets/oficios/banos-movil.jpg';
import derEscritorio from '../assets/oficios/derribos-escritorio.jpg';
import derPrecios from '../assets/oficios/derribos-precios.jpg';
import derPlano from '../assets/oficios/derribos-plano.jpg';
import derMovil from '../assets/oficios/derribos-movil.jpg';
import { FONTANEROS } from './oficios/fontaneros';
import { ELECTRICISTAS } from './oficios/electricistas';
import { REFORMAS } from './oficios/reformas';
import { BANOS } from './oficios/banos';
import { DERRIBOS } from './oficios/derribos';

type Item = { t: string; d: string };

export type OficioTexts = {
  slug: string; // último tramo de la URL en este idioma
  name: string; // nombre corto: migas, enlaces
  trade: string; // se rellena en el formulario de la portada
  deskAlt: string;
  phoneAlt: string;
  // Sección de la portada
  home: { title: string; p1: string; p2: string; checks: string[]; cta: string; page: string };
  design: string; // enlace al diseño en el portfolio
  disclaimer: string;
  // Página propia
  metaTitle: string;
  metaDescription: string;
  h1: string;
  lead: string;
  summary: string;
  time: string;
  example: { title: string; text: string; shots: { alt: string; cap: string }[] };
  includes: { title: string; items: Item[] };
  search: { title: string; text: string; head: [string, string]; rows: [string, string][]; note: string };
  zones: { title: string; text: string }; // la lista de zonas sale de ZONES
  faqTitle: string;
  faq: Faq[];
};

export type Oficio = {
  id: string;
  project: string; // slug en PROJECTS
  desk: ImageMetadata;
  phone: ImageMetadata;
  shots: ImageMetadata[]; // en el mismo orden que example.shots
  texts: { es: OficioTexts } & Partial<Record<Lang, OficioTexts>>; // sin traducción = no sale en ese idioma
};

export const OFICIOS: Oficio[] = [
  { id: 'fontaneros', project: 'fontaneros-valencia', desk: fontEscritorio, phone: fontMovil, shots: [fontAverias, fontFugas], texts: FONTANEROS },
  { id: 'electricistas', project: 'electricistas-valencia', desk: elecEscritorio, phone: elecMovil, shots: [elecAverias, elecBoletin], texts: ELECTRICISTAS },
  { id: 'reformas', project: 'reformas-valencia', desk: refEscritorio, phone: refMovil, shots: [refCalendario, refPlano], texts: REFORMAS },
  { id: 'banos', project: 'banos-cocinas-valencia', desk: banEscritorio, phone: banMovil, shots: [banCalendario, banDucha], texts: BANOS },
  { id: 'derribos', project: 'derribos-valencia', desk: derEscritorio, phone: derMovil, shots: [derPrecios, derPlano], texts: DERRIBOS },
];

/** Oficios que tienen textos en este idioma. */
export const oficiosIn = (lang: Lang) => OFICIOS.flatMap((o) => (o.texts[lang] ? [{ ...o, t: o.texts[lang] }] : []));

// Páginas por oficio para getStaticPaths de [slug].astro
export const oficioPaths = (lang: Lang) => oficiosIn(lang).map((o) => ({ params: { slug: o.t.slug }, props: { o } }));
