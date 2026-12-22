// Idiomas del sitio: español en la raíz; inglés, ruso y ucraniano bajo /en/, /ru/ y /uk/.
// En el código los enlaces internos se escriben con la ruta española y pasan por route().
// Para añadir un idioma: LANGS, ROUTES, UI, textos en src/data/ y páginas en src/pages/<lang>/.
export const LANGS = ['es', 'en', 'ru', 'uk'] as const;
export type Lang = (typeof LANGS)[number];

// Selector de idioma. El código visible del ucraniano es UA (en la URL y en hreflang es «uk»).
export const LANG_NAMES: Record<Lang, { code: string; name: string }> = {
  es: { code: 'ES', name: 'Español' },
  en: { code: 'EN', name: 'English' },
  ru: { code: 'RU', name: 'Русский' },
  uk: { code: 'UA', name: 'Українська' },
};

const stripBase = (pathname: string) => {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return pathname.slice(base.length) || '/';
};

export const langOf = (url: URL): Lang => {
  const first = stripBase(url.pathname).split('/')[1];
  return LANGS.find((l) => l === first) ?? 'es';
};

/** La misma página en cada idioma. Un artículo del blog puede no existir en todos. */
type Paths = { es: string } & Partial<Record<Lang, string>>;

// Rutas equivalentes [es, en, ru, uk]
const ROUTES: [string, string, string, string][] = [
  ['/', '/en/', '/ru/', '/uk/'],
  ['/servicios/', '/en/services/', '/ru/uslugi/', '/uk/posluhy/'],
  ['/servicios/diseno-landing-page/', '/en/services/landing-page-design/', '/ru/uslugi/sozdanie-lendinga/', '/uk/posluhy/stvorennia-lendingu/'],
  ['/servicios/diseno-web-corporativa/', '/en/services/business-website-design/', '/ru/uslugi/korporativnyj-sajt/', '/uk/posluhy/korporatyvnyi-sait/'],
  ['/servicios/tienda-online/', '/en/services/online-store/', '/ru/uslugi/internet-magazin/', '/uk/posluhy/internet-mahazyn/'],
  ['/servicios/desarrollo-aplicaciones-web/', '/en/services/web-app-development/', '/ru/uslugi/veb-prilozheniya/', '/uk/posluhy/vebzastosunky/'],
  ['/servicios/rediseno-web/', '/en/services/website-redesign/', '/ru/uslugi/redizajn-sajta/', '/uk/posluhy/redyzain-saitu/'],
  ['/servicios/seo-y-mantenimiento/', '/en/services/seo-and-maintenance/', '/ru/uslugi/seo-i-podderzhka/', '/uk/posluhy/seo-ta-pidtrymka/'],
  ['/servicios/rescate-web-kit-digital/', '/en/services/kit-digital-website-rescue/', '/ru/uslugi/sajt-kit-digital/', '/uk/posluhy/sait-kit-digital/'],
  ['/servicios/web-para-fontaneros/', '/en/services/websites-for-plumbers/', '/ru/uslugi/sajt-dlya-santehnika/', '/uk/posluhy/sait-dlia-santekhnika/'],
  ['/portfolio/', '/en/portfolio/', '/ru/portfolio/', '/uk/portfolio/'],
  ['/proceso/', '/en/process/', '/ru/kak-my-rabotaem/', '/uk/yak-my-pratsiuiemo/'],
  ['/sobre-nosotros/', '/en/about/', '/ru/o-nas/', '/uk/pro-nas/'],
  ['/preguntas-frecuentes/', '/en/faq/', '/ru/voprosy/', '/uk/pytannia/'],
  ['/presupuesto/', '/en/free-demo/', '/ru/besplatnoe-demo/', '/uk/bezkoshtovne-demo/'],
  ['/contacto/', '/en/contact/', '/ru/kontakty/', '/uk/kontakty/'],
  ['/gracias/', '/en/thanks/', '/ru/spasibo/', '/uk/diakuiemo/'],
  ['/blog/', '/en/blog/', '/ru/blog/', '/uk/blog/'],
  ['/aviso-legal/', '/en/legal-notice/', '/ru/pravovaya-informaciya/', '/uk/pravova-informatsiia/'],
  ['/politica-de-privacidad/', '/en/privacy-policy/', '/ru/politika-konfidencialnosti/', '/uk/polityka-konfidentsiinosti/'],
  ['/politica-de-cookies/', '/en/cookie-policy/', '/ru/politika-cookies/', '/uk/polityka-cookies/'],
];
const PATHS: Paths[] = ROUTES.map(([es, en, ru, uk]) => ({ es, en, ru, uk }));

// Artículos del blog: el grupo sale del campo `es:` de cada traducción (lo rellena el panel /admin/).
// Se leen como texto para no importar las páginas (evita una importación circular con Post.astro).
const posts = import.meta.glob<string>('/src/pages/{en,ru,uk}/blog/*.md', { eager: true, query: '?raw', import: 'default' });
for (const [file, raw] of Object.entries(posts)) {
  const [, lang, slug] = file.match(/pages\/(\w+)\/blog\/(.+)\.md$/) as unknown as [string, Lang, string];
  const es = raw.match(/^es:\s*['"]?([a-z0-9-]+)['"]?\s*$/m)?.[1];
  if (!es) continue;
  const esPath = `/blog/${es}/`;
  let group = PATHS.find((p) => p.es === esPath);
  if (!group) PATHS.push((group = { es: esPath }));
  group[lang] = `/${lang}/blog/${slug}/`;
}

/** Rutas equivalentes en los demás idiomas (sin base), o null si la página no tiene traducciones. */
export const alternates = (url: URL): Paths | null => {
  const p = stripBase(url.pathname);
  return PATHS.find((g) => LANGS.some((l) => g[l] === p)) ?? null;
};

/** Convierte una ruta española (con #ancla opcional) en la del idioma pedido. */
export const route = (lang: Lang, esPath: string) => {
  const [path, hash] = esPath.split('#');
  const target = PATHS.find((g) => g.es === path)?.[lang];
  if (!target) throw new Error(`Falta la ruta «${path}» en ${lang} (src/i18n.ts)`);
  return hash ? `${target}#${hash}` : target;
};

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
    langAria: 'Idioma',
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
    city: 'Valencia',
    knowsAbout: ['Diseño web', 'Diseño web para empresas de reformas', 'Páginas web para fontaneros', 'Páginas web para electricistas', 'Páginas web para albañiles y constructoras', 'Páginas web para autónomos', 'SEO local', 'Perfil de Empresa de Google', 'Landing pages', 'Tiendas online', 'Aplicaciones web', 'SEO técnico', 'Kit Digital'],
  },
  en: {
    htmlLang: 'en',
    locale: 'en_GB',
    inLanguage: 'en',
    home: 'Home',
    tagline: 'Websites that bring you clients',
    description:
      'Web design studio in Valencia for renovation companies and trades: builders, bricklayers, plumbers, electricians, painters and carpenters. Free demo in 48 hours, website live in 3–5 days and everything in your name.',
    skip: 'Skip to content',
    waAria: 'Message us on WhatsApp',
    waText: 'Hi, I would like some information about a website',
    cookieAria: 'Cookie notice',
    cookieText: 'We only use strictly necessary technical cookies. If we ever add analytics, we will ask for your permission here.',
    cookieMore: 'Learn more',
    cookieOk: 'Got it',
    nav: [
      { href: '/servicios/', label: 'Services' },
      { href: '/portfolio/', label: 'Portfolio' },
      { href: '/servicios/rescate-web-kit-digital/', label: 'Kit Digital' },
      { href: '/proceso/', label: 'Process' },
      { href: '/blog/', label: 'Blog' },
      { href: '/contacto/', label: 'Contact' },
    ],
    navAria: 'Main menu',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
    themeToLight: 'Switch to light theme',
    themeToDark: 'Switch to dark theme',
    logoAria: 'go to home page',
    demoCta: 'Get a free demo',
    langAria: 'Language',
    crumbsAria: 'Breadcrumb',
    summary: 'In short:',
    footerAbout: 'Web development studio. Done-for-you websites for small businesses and freelancers in Spain and across Europe.',
    footerServices: 'Services',
    footerStudio: 'Studio',
    footerContact: 'Contact',
    hours: 'Monday to Friday, 9:00–19:00 (CET)',
    responseTime: 'under 2 hours during business hours',
    footerLinks: [
      ['/portfolio/', 'Portfolio'],
      ['/proceso/', 'Process'],
      ['/sobre-nosotros/', 'About us'],
      ['/blog/', 'Blog'],
      ['/preguntas-frecuentes/', 'FAQ'],
      ['/presupuesto/', 'Get a quote'],
    ],
    kitRescue: 'Kit Digital website rescue',
    legalLinks: [
      ['/politica-de-privacidad/', 'Privacy policy'],
      ['/politica-de-cookies/', 'Cookies'],
      ['/aviso-legal/', 'Legal notice'],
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
    city: 'Valencia',
    knowsAbout: ['Web design', 'Web design for renovation companies', 'Websites for plumbers', 'Websites for electricians', 'Websites for builders', 'Websites for the self-employed', 'Local SEO', 'Google Business Profile', 'Landing pages', 'Online stores', 'Web apps', 'Technical SEO', 'Kit Digital'],
  },
  ru: {
    htmlLang: 'ru',
    locale: 'ru_RU',
    inLanguage: 'ru',
    home: 'Главная',
    tagline: 'Сайты, которые приводят клиентов',
    description:
      'Студия веб-дизайна в Валенсии для мастеров и компаний по ремонту: строители, сантехники, электрики, маляры, столяры. Бесплатное демо за 48 часов, готовый сайт за 3–5 дней, всё оформлено на клиента.',
    skip: 'Перейти к содержанию',
    waAria: 'Написать в WhatsApp',
    waText: 'Здравствуйте, хочу узнать подробнее о создании сайта',
    cookieAria: 'Уведомление о cookies',
    cookieText: 'Мы используем только необходимые технические cookies. Если когда-нибудь подключим аналитику, спросим вашего согласия здесь.',
    cookieMore: 'Подробнее',
    cookieOk: 'Понятно',
    nav: [
      { href: '/servicios/', label: 'Услуги' },
      { href: '/portfolio/', label: 'Портфолио' },
      { href: '/servicios/rescate-web-kit-digital/', label: 'Kit Digital' },
      { href: '/proceso/', label: 'Как работаем' },
      { href: '/blog/', label: 'Блог' },
      { href: '/contacto/', label: 'Контакты' },
    ],
    navAria: 'Главное меню',
    menuOpen: 'Открыть меню',
    menuClose: 'Закрыть меню',
    themeToLight: 'Включить светлую тему',
    themeToDark: 'Включить тёмную тему',
    logoAria: 'на главную',
    demoCta: 'Заказать демо',
    langAria: 'Язык',
    crumbsAria: 'Навигация по разделам',
    summary: 'Коротко:',
    footerAbout: 'Студия веб-разработки. Сайты под ключ для малого бизнеса и самозанятых в Испании и Европе.',
    footerServices: 'Услуги',
    footerStudio: 'Студия',
    footerContact: 'Контакты',
    hours: 'Понедельник – пятница, 9:00–19:00 (CET)',
    responseTime: 'в течение 2 часов в рабочее время',
    footerLinks: [
      ['/portfolio/', 'Портфолио'],
      ['/proceso/', 'Как мы работаем'],
      ['/sobre-nosotros/', 'О нас'],
      ['/blog/', 'Блог'],
      ['/preguntas-frecuentes/', 'Частые вопросы'],
      ['/presupuesto/', 'Узнать цену'],
    ],
    kitRescue: 'Переделка сайта Kit Digital',
    legalLinks: [
      ['/politica-de-privacidad/', 'Политика конфиденциальности'],
      ['/politica-de-cookies/', 'Cookies'],
      ['/aviso-legal/', 'Правовая информация'],
    ],
    sitemap: 'Карта сайта',
    cta: {
      title: 'Расскажите о своём проекте:',
      accent: 'назовём цену',
      tail: 'за один день',
      text: 'Напишите нам в WhatsApp, Telegram или на почту. Без анкет на 40 вопросов.',
    },
    form: {
      title: 'Или оставьте заявку здесь',
      types: ['Лендинг', 'Корпоративный сайт', 'Интернет-магазин', 'Веб-приложение', 'Переделка сайта Kit Digital', 'Пока не знаю'],
      honeypot: 'Не заполняйте',
      need: 'Что вам нужно?',
      name: 'Имя',
      namePh: 'Ваше имя',
      contact: 'WhatsApp, Telegram или email',
      contactPh: '+34 … или you@email.com',
      channel: 'Как с вами лучше связаться?',
      message: 'Ваш проект в двух словах',
      messagePh: 'Например: лендинг для стоматологии, логотип есть, нужен к марту',
      consent: ['Я принимаю ', 'политику конфиденциальности', ' и даю согласие на обработку моих данных для ответа на заявку.'],
      consentShort: ['Я принимаю ', 'политику конфиденциальности', '.'],
      submit: 'Получить бесплатное демо',
      note: 'Отвечаем в течение 2 часов в рабочее время. Без спама.',
      kitWeb: 'Адрес вашего сайта',
      kitPh: 'https://vashsite.es',
      kitSubmit: 'Проверить мой сайт бесплатно',
      kitAria: 'Проверка сайта Kit Digital',
    },
    pdf: {
      prev: 'Предыдущая страница', next: 'Следующая страница', out: 'Уменьшить', in: 'Увеличить', close: 'Закрыть',
      canvas: 'Страница макета',
      empty: 'Макет этого проекта скоро появится. А пока закажите демо своего сайта, это бесплатно.',
      loading: 'Загрузка…',
      cta: 'Заказать демо',
    },
    legal: {
      updated: 'Последнее обновление:',
      draft: 'Черновик. Данные в скобках будут заполнены, когда владелец зарегистрируется как autónomo (самозанятый). Русский перевод сделан для удобства; юридическую силу имеет испанская версия.',
    },
    dateLocale: 'ru-RU',
    offer: 'Бесплатное демо за 48 часов и индивидуальный расчёт цены.',
    areaServed: ['Испания', 'Европейский союз'],
    city: 'Валенсия',
    knowsAbout: ['Веб-дизайн', 'Создание сайтов для компаний по ремонту', 'Сайты для сантехников', 'Сайты для электриков', 'Сайты для строителей', 'Сайты для самозанятых', 'Локальное SEO', 'Профиль компании в Google', 'Лендинги', 'Интернет-магазины', 'Веб-приложения', 'Техническое SEO', 'Kit Digital'],
  },
  uk: {
    htmlLang: 'uk',
    locale: 'uk_UA',
    inLanguage: 'uk',
    home: 'Головна',
    tagline: 'Сайти, які приводять клієнтів',
    description:
      'Студія вебдизайну у Валенсії для майстрів і ремонтних компаній: будівельники, сантехніки, електрики, малярі, столяри. Безкоштовне демо за 48 годин, готовий сайт за 3–5 днів, усе оформлено на клієнта.',
    skip: 'Перейти до вмісту',
    waAria: 'Написати у WhatsApp',
    waText: 'Вітаю, хочу дізнатися більше про створення сайту',
    cookieAria: 'Повідомлення про cookies',
    cookieText: 'Ми використовуємо лише необхідні технічні cookies. Якщо колись підключимо аналітику, запитаємо вашої згоди тут.',
    cookieMore: 'Докладніше',
    cookieOk: 'Зрозуміло',
    nav: [
      { href: '/servicios/', label: 'Послуги' },
      { href: '/portfolio/', label: 'Портфоліо' },
      { href: '/servicios/rescate-web-kit-digital/', label: 'Kit Digital' },
      { href: '/proceso/', label: 'Як працюємо' },
      { href: '/blog/', label: 'Блог' },
      { href: '/contacto/', label: 'Контакти' },
    ],
    navAria: 'Головне меню',
    menuOpen: 'Відкрити меню',
    menuClose: 'Закрити меню',
    themeToLight: 'Увімкнути світлу тему',
    themeToDark: 'Увімкнути темну тему',
    logoAria: 'на головну',
    demoCta: 'Замовити демо',
    langAria: 'Мова',
    crumbsAria: 'Навігація розділами',
    summary: 'Коротко:',
    footerAbout: 'Студія веброзробки. Сайти під ключ для малого бізнесу та самозайнятих в Іспанії та Європі.',
    footerServices: 'Послуги',
    footerStudio: 'Студія',
    footerContact: 'Контакти',
    hours: 'Понеділок – п’ятниця, 9:00–19:00 (CET)',
    responseTime: 'протягом 2 годин у робочий час',
    footerLinks: [
      ['/portfolio/', 'Портфоліо'],
      ['/proceso/', 'Як ми працюємо'],
      ['/sobre-nosotros/', 'Про нас'],
      ['/blog/', 'Блог'],
      ['/preguntas-frecuentes/', 'Часті запитання'],
      ['/presupuesto/', 'Дізнатися ціну'],
    ],
    kitRescue: 'Переробка сайту Kit Digital',
    legalLinks: [
      ['/politica-de-privacidad/', 'Політика конфіденційності'],
      ['/politica-de-cookies/', 'Cookies'],
      ['/aviso-legal/', 'Правова інформація'],
    ],
    sitemap: 'Карта сайту',
    cta: {
      title: 'Розкажіть про свій проєкт:',
      accent: 'назвемо ціну',
      tail: 'за один день',
      text: 'Напишіть нам у WhatsApp, Telegram або на пошту. Без анкет на 40 запитань.',
    },
    form: {
      title: 'Або залиште заявку тут',
      types: ['Лендинг', 'Корпоративний сайт', 'Інтернет-магазин', 'Вебзастосунок', 'Переробка сайту Kit Digital', 'Ще не знаю'],
      honeypot: 'Не заповнюйте',
      need: 'Що вам потрібно?',
      name: 'Ім’я',
      namePh: 'Ваше ім’я',
      contact: 'WhatsApp, Telegram або email',
      contactPh: '+34 … або you@email.com',
      channel: 'Як із вами краще зв’язатися?',
      message: 'Ваш проєкт у двох словах',
      messagePh: 'Наприклад: лендинг для стоматології, логотип є, потрібен до березня',
      consent: ['Я приймаю ', 'політику конфіденційності', ' і погоджуюся на обробку моїх даних для відповіді на заявку.'],
      consentShort: ['Я приймаю ', 'політику конфіденційності', '.'],
      submit: 'Отримати безкоштовне демо',
      note: 'Відповідаємо протягом 2 годин у робочий час. Без спаму.',
      kitWeb: 'Адреса вашого сайту',
      kitPh: 'https://vashsite.es',
      kitSubmit: 'Перевірити мій сайт безкоштовно',
      kitAria: 'Перевірка сайту Kit Digital',
    },
    pdf: {
      prev: 'Попередня сторінка', next: 'Наступна сторінка', out: 'Зменшити', in: 'Збільшити', close: 'Закрити',
      canvas: 'Сторінка макета',
      empty: 'Макет цього проєкту скоро з’явиться. А поки замовте демо свого сайту, це безкоштовно.',
      loading: 'Завантаження…',
      cta: 'Замовити демо',
    },
    legal: {
      updated: 'Останнє оновлення:',
      draft: 'Чернетка. Дані в дужках буде заповнено, коли власник зареєструється як autónomo (самозайнятий). Український переклад зроблено для зручності; юридичну силу має іспанська версія.',
    },
    dateLocale: 'uk-UA',
    offer: 'Безкоштовне демо за 48 годин та індивідуальний розрахунок ціни.',
    areaServed: ['Іспанія', 'Європейський Союз'],
    city: 'Валенсія',
    knowsAbout: ['Вебдизайн', 'Створення сайтів для ремонтних компаній', 'Сайти для сантехніків', 'Сайти для електриків', 'Сайти для будівельників', 'Сайти для самозайнятих', 'Локальне SEO', 'Профіль компанії в Google', 'Лендинги', 'Інтернет-магазини', 'Вебзастосунки', 'Технічне SEO', 'Kit Digital'],
  },
} as const;

export const ui = (url: URL) => UI[langOf(url)];
