// Idiomas del sitio. Español en la raíz, inglés bajo /en/.
// Para añadir un idioma: rutas en PATHS, textos en UI y páginas en src/pages/<lang>/.
export type Lang = 'es' | 'en';

const stripBase = (pathname: string) => {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return pathname.slice(base.length) || '/';
};

export const langOf = (url: URL): Lang => {
  const p = stripBase(url.pathname);
  return p === '/en' || p.startsWith('/en/') ? 'en' : 'es';
};

// Pares de rutas equivalentes [es, en]
export const PATHS: [string, string][] = [
  ['/', '/en/'],
  ['/servicios/', '/en/services/'],
  ['/servicios/diseno-landing-page/', '/en/services/landing-page-design/'],
  ['/servicios/diseno-web-corporativa/', '/en/services/business-website-design/'],
  ['/servicios/tienda-online/', '/en/services/online-store/'],
  ['/servicios/desarrollo-aplicaciones-web/', '/en/services/web-app-development/'],
  ['/servicios/rediseno-web/', '/en/services/website-redesign/'],
  ['/servicios/seo-y-mantenimiento/', '/en/services/seo-and-maintenance/'],
  ['/servicios/rescate-web-kit-digital/', '/en/services/kit-digital-website-rescue/'],
  ['/portfolio/', '/en/portfolio/'],
  ['/proceso/', '/en/process/'],
  ['/sobre-nosotros/', '/en/about/'],
  ['/preguntas-frecuentes/', '/en/faq/'],
  ['/presupuesto/', '/en/free-demo/'],
  ['/contacto/', '/en/contact/'],
  ['/gracias/', '/en/thanks/'],
  ['/blog/', '/en/blog/'],
  ['/aviso-legal/', '/en/legal-notice/'],
  ['/politica-de-privacidad/', '/en/privacy-policy/'],
  ['/politica-de-cookies/', '/en/cookie-policy/'],
];

// Artículos del blog: el par sale del campo `es:` de cada artículo inglés (lo rellena el panel /admin/).
// Se leen como texto para no importar las páginas (evita una importación circular con Post.astro).
const enPosts = import.meta.glob<string>('/src/pages/en/blog/*.md', { eager: true, query: '?raw', import: 'default' });
for (const [file, raw] of Object.entries(enPosts)) {
  const es = raw.match(/^es:\s*['"]?([a-z0-9-]+)['"]?\s*$/m)?.[1];
  const en = file.split('/').pop()!.replace(/\.md$/, '');
  if (es) PATHS.push([`/blog/${es}/`, `/en/blog/${en}/`]);
}

/** Ruta equivalente en el otro idioma (sin base), o null si no existe. */
export const alternates = (url: URL): { es: string; en: string } | null => {
  const p = stripBase(url.pathname);
  const pair = PATHS.find(([es, en]) => es === p || en === p);
  return pair ? { es: pair[0], en: pair[1] } : null;
};

/** Convierte una ruta española en la del idioma pedido. */
export const route = (lang: Lang, esPath: string) =>
  lang === 'es' ? esPath : (PATHS.find(([es]) => es === esPath)?.[1] ?? esPath);

export const UI = {
  es: {
    htmlLang: 'es',
    locale: 'es_ES',
    inLanguage: 'es-ES',
    home: 'Inicio',
    tagline: 'Webs que traen clientes',
    description:
      'Estudio de diseño web en Valencia para empresas de reformas y oficios: constructoras, albañiles, fontaneros, electricistas, pintores y carpinteros. Demo gratuita en 48 h, web publicada en 3–5 días y todo a nombre del cliente.',
    skip: 'Saltar al contenido',
    waAria: 'Escribir por WhatsApp',
    waText: 'Hola, quiero información sobre una web',
    cookieAria: 'Aviso de cookies',
    cookieText: 'Usamos solo cookies técnicas necesarias. Si en el futuro activamos analítica, te pediremos permiso aquí.',
    cookieMore: 'Más información',
    cookieOk: 'Entendido',
    nav: [
      { href: '/servicios/', label: 'Servicios' },
      { href: '/portfolio/', label: 'Portfolio' },
      { href: '/servicios/rescate-web-kit-digital/', label: 'Kit Digital' },
      { href: '/proceso/', label: 'Proceso' },
      { href: '/blog/', label: 'Blog' },
      { href: '/contacto/', label: 'Contacto' },
    ],
    navAria: 'Menú principal',
    menuOpen: 'Abrir menú',
    menuClose: 'Cerrar menú',
    themeToLight: 'Cambiar a tema claro',
    themeToDark: 'Cambiar a tema oscuro',
    logoAria: 'ir al inicio',
    demoCta: 'Solicitar demo',
    langSwitch: { label: 'EN', aria: 'English version', lang: 'en' },
    crumbsAria: 'Ruta de navegación',
    summary: 'En resumen:',
    footerAbout: 'Estudio de desarrollo web. Webs llave en mano para pymes y autónomos en España y Europa.',
    footerServices: 'Servicios',
    footerStudio: 'Estudio',
    footerContact: 'Contacto',
    hours: 'Lunes a viernes, 9:00–19:00 (CET)',
    responseTime: 'menos de 2 horas en horario laboral',
    footerLinks: [
      ['/portfolio/', 'Portfolio'],
      ['/proceso/', 'Proceso'],
      ['/sobre-nosotros/', 'Sobre nosotros'],
      ['/blog/', 'Blog'],
      ['/preguntas-frecuentes/', 'Preguntas frecuentes'],
      ['/presupuesto/', 'Pedir presupuesto'],
    ],
    kitRescue: 'Rescate web Kit Digital',
    legalLinks: [
      ['/politica-de-privacidad/', 'Política de privacidad'],
      ['/politica-de-cookies/', 'Cookies'],
      ['/aviso-legal/', 'Aviso legal'],
    ],
    sitemap: 'Mapa del sitio',
    cta: {
      title: 'Cuéntanos tu proyecto:',
      accent: 'te damos precio',
      tail: 'en un día',
      text: 'Escríbenos por WhatsApp, Telegram o email. Sin cuestionarios de 40 preguntas.',
    },
    form: {
      title: 'O solicítala aquí',
      types: ['Landing page', 'Web corporativa', 'Tienda online', 'Aplicación web', 'Rescate Kit Digital', 'Aún no lo sé'],
      honeypot: 'No rellenar',
      need: '¿Qué necesitas?',
      name: 'Nombre',
      namePh: 'Tu nombre',
      contact: 'WhatsApp, Telegram o email',
      contactPh: '+34 … o tu@email.com',
      channel: '¿Cómo prefieres que te contactemos?',
      message: 'Tu proyecto en pocas palabras',
      messagePh: 'Por ejemplo: landing para una clínica dental, tengo logo, la necesito para marzo',
      consent: ['Acepto la ', 'política de privacidad', ' y el tratamiento de mis datos para responder a mi solicitud.'],
      consentShort: ['Acepto la ', 'política de privacidad', '.'],
      submit: 'Solicitar demo gratis',
      note: 'Respondemos en menos de 2 horas en horario laboral. Sin spam.',
      kitWeb: 'Dirección de tu web',
      kitPh: 'https://tuweb.es',
      kitSubmit: 'Auditar mi web gratis',
      kitAria: 'Auditoría Kit Digital',
    },
    pdf: {
      prev: 'Página anterior', next: 'Página siguiente', out: 'Reducir', in: 'Ampliar', close: 'Cerrar',
      canvas: 'Página del diseño',
      empty: 'El diseño de este proyecto se publicará pronto. Mientras tanto, pide una demo de tu web: es gratis.',
      loading: 'Cargando…',
      cta: 'Solicitar demo',
    },
    legal: {
      updated: 'Última actualización:',
      draft: 'Borrador. Los datos entre corchetes se completarán cuando el titular esté dado de alta como autónomo. Recomendamos que un profesional revise estos textos antes del lanzamiento.',
    },
    dateLocale: 'es-ES',
    offer: 'Demo gratuita en 48 h y presupuesto a medida.',
    areaServed: ['España', 'Unión Europea'],
  },
  en: {
    htmlLang: 'en',
    locale: 'en_GB',
    inLanguage: 'en',
    home: 'Home',
    tagline: 'Websites that bring you clients',
    description:
      'Web development studio in Spain: landing pages, business websites, online stores and web apps, done for you. Free demo in 48 hours and a tailored quote.',
    skip: 'Skip to content',
    waAria: 'Message us on WhatsApp',
    waText: 'Hi, I would like some information about a website',
    cookieAria: 'Cookie notice',
    cookieText: 'We only use strictly necessary technical cookies. If we ever add analytics, we will ask for your permission here.',
    cookieMore: 'Learn more',
    cookieOk: 'Got it',
    nav: [
      { href: '/en/services/', label: 'Services' },
      { href: '/en/portfolio/', label: 'Portfolio' },
      { href: '/en/services/kit-digital-website-rescue/', label: 'Kit Digital' },
      { href: '/en/process/', label: 'Process' },
      { href: '/en/blog/', label: 'Blog' },
      { href: '/en/contact/', label: 'Contact' },
    ],
    navAria: 'Main menu',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
    themeToLight: 'Switch to light theme',
    themeToDark: 'Switch to dark theme',
    logoAria: 'go to home page',
    demoCta: 'Get a free demo',
    langSwitch: { label: 'ES', aria: 'Versión en español', lang: 'es' },
    crumbsAria: 'Breadcrumb',
    summary: 'In short:',
    footerAbout: 'Web development studio. Done-for-you websites for small businesses and freelancers in Spain and across Europe.',
    footerServices: 'Services',
    footerStudio: 'Studio',
    footerContact: 'Contact',
    hours: 'Monday to Friday, 9:00–19:00 (CET)',
    responseTime: 'under 2 hours during business hours',
    footerLinks: [
      ['/en/portfolio/', 'Portfolio'],
      ['/en/process/', 'Process'],
      ['/en/about/', 'About us'],
      ['/en/blog/', 'Blog'],
      ['/en/faq/', 'FAQ'],
      ['/en/free-demo/', 'Get a quote'],
    ],
    kitRescue: 'Kit Digital website rescue',
    legalLinks: [
      ['/en/privacy-policy/', 'Privacy policy'],
      ['/en/cookie-policy/', 'Cookies'],
      ['/en/legal-notice/', 'Legal notice'],
    ],
    sitemap: 'Sitemap',
    cta: {
      title: 'Tell us about your project:',
      accent: 'you get a price',
      tail: 'within a day',
      text: 'Message us on WhatsApp, Telegram or email. No 40-question forms.',
    },
    form: {
      title: 'Or request it here',
      types: ['Landing page', 'Business website', 'Online store', 'Web app', 'Kit Digital rescue', 'Not sure yet'],
      honeypot: 'Leave empty',
      need: 'What do you need?',
      name: 'Name',
      namePh: 'Your name',
      contact: 'WhatsApp, Telegram or email',
      contactPh: '+34 … or you@email.com',
      channel: 'How would you like us to contact you?',
      message: 'Your project in a few words',
      messagePh: 'For example: a landing page for a dental clinic, I have a logo, I need it by March',
      consent: ['I accept the ', 'privacy policy', ' and the processing of my data to answer my request.'],
      consentShort: ['I accept the ', 'privacy policy', '.'],
      submit: 'Get my free demo',
      note: 'We reply in under 2 hours during business hours. No spam.',
      kitWeb: 'Your website address',
      kitPh: 'https://yourwebsite.com',
      kitSubmit: 'Audit my website for free',
      kitAria: 'Kit Digital audit',
    },
    pdf: {
      prev: 'Previous page', next: 'Next page', out: 'Zoom out', in: 'Zoom in', close: 'Close',
      canvas: 'Design page',
      empty: 'The design for this project will be published soon. In the meantime, ask for a demo of your website: it is free.',
      loading: 'Loading…',
      cta: 'Get a free demo',
    },
    legal: {
      updated: 'Last updated:',
      draft: 'Draft. The details in brackets will be completed once the owner is registered as self-employed. This English translation is provided for convenience; the Spanish version prevails.',
    },
    dateLocale: 'en-GB',
    offer: 'Free demo in 48 hours and a tailored quote.',
    areaServed: ['Spain', 'European Union'],
  },
} as const;

export const ui = (url: URL) => UI[langOf(url)];
