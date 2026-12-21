import type { Lang } from '../../i18n';

const es = {
  title: 'Portfolio: proyectos y diseños en PDF',
  description: 'Proyectos de landing pages, webs corporativas, tiendas online y aplicaciones web. Abre cada diseño en PDF directamente en la página.',
  name: 'Portfolio',
  schemaName: 'Portfolio de diseño y desarrollo web',
  h1: 'Proyectos y *diseños*',
  lead: 'Cada proyecto se abre aquí mismo: pasa las páginas del PDF, amplía los detalles o descarga el archivo.',
  summary: 'mostramos los diseños completos en PDF, con una breve descripción de cada proyecto: tipo de web, objetivo y resultado. Si quieres ver algo parecido para tu negocio, preparamos una demo gratuita en 48 h.',
  filterAria: 'Filtrar por tipo',
  all: 'Todos',
  imgAlt: 'Diseño de', // + título
  pages: 'pág.',
  soon: 'Próximamente',
  view: 'Ver diseño',
  ctaTitle: '¿Quieres una web así?',
};

const en: typeof es = {
  title: 'Portfolio: projects and designs in PDF',
  description: 'Landing pages, business websites, online stores and web apps. Open each design as a PDF right on the page.',
  name: 'Portfolio',
  schemaName: 'Web design and development portfolio',
  h1: 'Projects and *designs*',
  lead: 'Each project opens right here: flip through the PDF pages and zoom in on the details.',
  summary: 'we show complete designs as PDFs, with a short description of each project: type of website, goal and result. If you would like something similar for your business, we prepare a free demo in 48 hours.',
  filterAria: 'Filter by type',
  all: 'All',
  imgAlt: 'Design for',
  pages: 'p.',
  soon: 'Coming soon',
  view: 'View design',
  ctaTitle: 'Want a website like this?',
};

const ru: typeof es = {
  title: 'Портфолио: примеры сайтов для бизнеса',
  description: 'Примеры сайтов и дизайн-концептов: ремонт, маляры, кондиционеры, барбершоп, услуги. Каждый проект можно открыть прямо на странице.',
  name: 'Портфолио',
  schemaName: 'Портфолио веб-дизайна и разработки',
  h1: 'Проекты и *макеты*',
  lead: 'Каждый проект открывается прямо здесь: листайте страницы PDF и увеличивайте детали.',
  summary: 'показываем макеты целиком в PDF с кратким описанием каждого проекта: тип сайта, задача и результат. Хотите что-то похожее для своего бизнеса? Подготовим бесплатное демо за 48 часов.',
  filterAria: 'Фильтр по типу',
  all: 'Все',
  imgAlt: 'Макет проекта',
  pages: 'стр.',
  soon: 'Скоро',
  view: 'Смотреть макет',
  ctaTitle: 'Хотите такой сайт?',
};

const uk: typeof es = {
  title: 'Портфоліо: приклади сайтів для бізнесу',
  description: 'Приклади сайтів і дизайн-концептів: ремонт, малярі, кондиціонери, барбершоп, послуги. Кожен проєкт можна відкрити прямо на сторінці.',
  name: 'Портфоліо',
  schemaName: 'Портфоліо вебдизайну та розробки',
  h1: 'Проєкти та *макети*',
  lead: 'Кожен проєкт відкривається просто тут: гортайте сторінки PDF і збільшуйте деталі.',
  summary: 'показуємо макети повністю у PDF з коротким описом кожного проєкту: тип сайту, завдання та результат. Хочете щось подібне для свого бізнесу? Підготуємо безкоштовне демо за 48 годин.',
  filterAria: 'Фільтр за типом',
  all: 'Усі',
  imgAlt: 'Макет проєкту',
  pages: 'стор.',
  soon: 'Скоро',
  view: 'Дивитися макет',
  ctaTitle: 'Хочете такий сайт?',
};

export const TEXTS: Record<Lang, typeof es> = { es, en, ru, uk };
