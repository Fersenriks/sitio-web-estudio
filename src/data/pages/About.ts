import type { Lang } from '../../i18n';
import { BRAND } from '../../config';

const es = {
  title: 'Sobre nosotros: estudio de desarrollo web',
  description: `${BRAND.name} es un estudio de desarrollo web que hace landing pages, webs corporativas, tiendas online y aplicaciones web para pymes y autónomos.`,
  name: 'Sobre nosotros',
  h1: 'Webs hechas *pieza a pieza*',
  lead: `${BRAND.name} significa «tesela», la pieza de un mosaico. Así entendemos una web: diseño, textos, código, velocidad y SEO encajados con precisión para que el conjunto traiga clientes.`,
  summary: `${BRAND.name} es un estudio de desarrollo web que trabaja en remoto con pymes y autónomos de España y Europa. Hacemos landing pages, webs corporativas, tiendas online y aplicaciones web, con demo gratuita en 48 h y presupuesto cerrado.`,
  how: 'Cómo *trabajamos*',
  values: [
    { t: 'Plazos que se cumplen', d: 'Una landing en 3–5 días no es un eslogan: es como planificamos cada proyecto.' },
    { t: 'Precio cerrado', d: 'Sabes cuánto cuesta antes de empezar y no cambia por el camino.' },
    { t: 'Todo es tuyo', d: 'Código, dominio y cuentas a tu nombre. Sin ataduras.' },
    { t: 'Medimos resultados', d: 'Una web se juzga por los contactos que trae, no solo por cómo se ve.' },
  ],
  who: 'Quién está *detrás*',
  bio: [
    '[Texto sobre el fundador o el equipo: experiencia, tecnologías y por qué creaste el estudio. Dos o tres párrafos cortos.]',
    'Atendemos en español, inglés, ucraniano y ruso.',
  ],
};

const en: typeof es = {
  title: 'About us: web development studio',
  description: `${BRAND.name} is a web development studio that builds landing pages, business websites, online stores and web apps for small businesses and freelancers.`,
  name: 'About us',
  h1: 'Websites built *piece by piece*',
  lead: `${BRAND.name} means “tessera”, a single tile in a mosaic. That is how we see a website: design, copy, code, speed and SEO fitted together precisely so the whole thing brings in clients.`,
  summary: `${BRAND.name} is a web development studio working remotely with small businesses and freelancers in Spain and Europe. We build landing pages, business websites, online stores and web apps, with a free demo in 48 hours and a fixed quote.`,
  how: 'How we *work*',
  values: [
    { t: 'Deadlines we keep', d: 'A landing page in 3–5 days is not a slogan: it is how we plan every project.' },
    { t: 'Fixed price', d: 'You know what it costs before we start, and it does not change along the way.' },
    { t: 'You own everything', d: 'Code, domain and accounts in your name. No strings attached.' },
    { t: 'We measure results', d: 'A website is judged by the enquiries it brings, not just by how it looks.' },
  ],
  who: 'Who is *behind it*',
  bio: [
    '[Text about the founder or the team: experience, technologies and why the studio was started. Two or three short paragraphs.]',
    'We work in Spanish, English, Ukrainian and Russian.',
  ],
};

const ru: typeof es = {
  title: 'О студии: сайты в Испании на русском',
  description: 'Tesela — веб-студия в Валенсии. Делаем сайты для мастеров и малого бизнеса, говорим по-русски, по-украински, по-испански и по-английски.',
  name: 'О нас',
  h1: 'Сайты, собранные *по кусочкам*',
  lead: `${BRAND.name} по-испански — кусочек мозаики. Так мы понимаем и сайт: дизайн, тексты, код, скорость и SEO точно подогнаны друг к другу, чтобы всё вместе приводило клиентов.`,
  summary: `${BRAND.name} — студия веб-разработки, которая удалённо работает с малым бизнесом и самозанятыми в Испании и Европе. Делаем лендинги, корпоративные сайты, интернет-магазины и веб-приложения: бесплатное демо за 48 часов и точная цена до начала работы.`,
  how: 'Как мы *работаем*',
  values: [
    { t: 'Соблюдаем сроки', d: 'Лендинг за 3–5 дней — не лозунг: так мы планируем каждый проект.' },
    { t: 'Точная цена', d: 'Вы знаете стоимость до начала работы, и по пути она не меняется.' },
    { t: 'Всё принадлежит вам', d: 'Код, домен и аккаунты оформлены на вас. Без привязки к нам.' },
    { t: 'Измеряем результат', d: 'Сайт оценивают по обращениям, которые он приносит, а не только по внешнему виду.' },
  ],
  who: 'Кто *за этим стоит*',
  bio: [
    '[Текст об основателе или команде: опыт, технологии и почему появилась студия. Два-три коротких абзаца.]',
    'Общаемся на русском, украинском, испанском и английском.',
  ],
};

const uk: typeof es = {
  title: 'Про студію: сайти в Іспанії українською',
  description: 'Tesela — вебстудія у Валенсії. Робимо сайти для майстрів і малого бізнесу, говоримо українською, російською, іспанською та англійською.',
  name: 'Про нас',
  h1: 'Сайти, складені *по шматочках*',
  lead: `${BRAND.name} іспанською — шматочок мозаїки. Так ми розуміємо й сайт: дизайн, тексти, код, швидкість і SEO точно припасовані одне до одного, щоб усе разом приводило клієнтів.`,
  summary: `${BRAND.name} — студія веброзробки, яка дистанційно працює з малим бізнесом і самозайнятими в Іспанії та Європі. Робимо лендинги, корпоративні сайти, інтернет-магазини та вебзастосунки: безкоштовне демо за 48 годин і точна ціна до початку роботи.`,
  how: 'Як ми *працюємо*',
  values: [
    { t: 'Дотримуємося термінів', d: 'Лендинг за 3–5 днів — не гасло: так ми плануємо кожен проєкт.' },
    { t: 'Точна ціна', d: 'Ви знаєте вартість до початку роботи, і дорогою вона не змінюється.' },
    { t: 'Усе належить вам', d: 'Код, домен і акаунти оформлено на вас. Без прив’язки до нас.' },
    { t: 'Вимірюємо результат', d: 'Сайт оцінюють за зверненнями, які він приносить, а не лише за виглядом.' },
  ],
  who: 'Хто *за цим стоїть*',
  bio: [
    '[Текст про засновника або команду: досвід, технології та чому з’явилася студія. Два-три короткі абзаци.]',
    'Спілкуємося українською, російською, іспанською та англійською.',
  ],
};

export const TEXTS: Record<Lang, typeof es> = { es, en, ru, uk };
