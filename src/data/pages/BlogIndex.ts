import type { Lang } from '../../i18n';

const es = {
  title: 'Blog sobre diseño web, SEO y Kit Digital',
  description: 'Guías cortas para dueños de negocio: cuánto cuesta una web, cómo conseguir clientes desde Google y qué hacer si tu web del Kit Digital no funciona.',
  name: 'Blog',
  h1: 'Guías *sin rodeos*',
  lead: 'Lo que necesitas saber para que tu web traiga clientes, explicado en pocos minutos.',
  read: 'Leer',
};

const en: typeof es = {
  title: 'Blog on web design, SEO and Kit Digital',
  description: 'Short guides for business owners: how much a website costs, how to win clients from Google and what to do if your Kit Digital website is not working.',
  name: 'Blog',
  h1: 'Guides *without the waffle*',
  lead: 'What you need to know to make your website bring in clients, explained in a few minutes.',
  read: 'Read',
};

const ru: typeof es = {
  title: 'Блог: сайт и клиенты для бизнеса в Испании',
  description: 'Короткие статьи для тех, кто открывает своё дело в Испании: сколько стоит сайт, как попасть на Google Maps, что с Kit Digital.',
  name: 'Блог',
  h1: 'Статьи *без воды*',
  lead: 'Что нужно знать, чтобы сайт приводил клиентов. Объясняем за несколько минут.',
  read: 'Читать',
};

const uk: typeof es = {
  title: 'Блог: сайт і клієнти для бізнесу в Іспанії',
  description: 'Короткі статті для тих, хто відкриває свою справу в Іспанії: скільки коштує сайт, як потрапити на Google Maps, що з Kit Digital.',
  name: 'Блог',
  h1: 'Статті *без води*',
  lead: 'Що потрібно знати, щоб сайт приводив клієнтів. Пояснюємо за кілька хвилин.',
  read: 'Читати',
};

export const TEXTS: Record<Lang, typeof es> = { es, en, ru, uk };
