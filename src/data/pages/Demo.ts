import type { Lang } from '../../i18n';

const es = {
  title: 'Solicitar demo gratis y presupuesto de tu web',
  description: 'Cuéntanos qué necesitas: en 48 h te enseñamos una demo gratuita de tu web y un presupuesto a medida, cerrado y sin compromiso.',
  name: 'Presupuesto',
  label: 'Demo y presupuesto',
  h1: 'Solicita tu *demo gratis*',
  lead: 'Cuéntanos qué necesitas: en 48 h te enseñamos una demo de tu web y un presupuesto a medida. Sin compromiso.',
  summary: 'no publicamos tarifas porque cada web es distinta. Tras una conversación corta preparamos una demo visual gratuita en 48 h y un presupuesto cerrado que no cambia durante el proyecto.',
  checks: ['Demo visual de tu web en 48 h, gratis', 'Presupuesto cerrado antes de empezar', 'Plazos claros: landing en 3–5 días', 'Código, dominio y accesos a tu nombre'],
  waText: 'Hola, quiero una demo gratis de mi web',
  wa: 'Prefiero WhatsApp',
  formTitle: 'Tu proyecto en un minuto',
};

const en: typeof es = {
  title: 'Get a free demo and a quote for your website',
  description: 'Tell us what you need: within 48 hours we show you a free demo of your website and a tailored, fixed quote, with no commitment.',
  name: 'Free demo',
  label: 'Demo and quote',
  h1: 'Get your *free demo*',
  lead: 'Tell us what you need: within 48 hours we show you a demo of your website and a tailored quote. No commitment.',
  summary: 'we do not publish rates because every website is different. After a short conversation we prepare a free visual demo in 48 hours and a fixed quote that does not change during the project.',
  checks: ['A visual demo of your website in 48 hours, free', 'A fixed quote before we start', 'Clear timelines: a landing page in 3–5 days', 'Code, domain and logins in your name'],
  waText: 'Hi, I would like a free demo of my website',
  wa: 'I prefer WhatsApp',
  formTitle: 'Your project in one minute',
};

const ru: typeof es = {
  title: 'Заказать сайт в Испании: бесплатное демо',
  description: 'Расскажите о своём деле в двух словах. За 48 часов покажем бесплатное демо сайта и назовём точную цену. Без обязательств, общаемся по-русски.',
  name: 'Бесплатное демо',
  label: 'Демо и цена',
  h1: 'Закажите *бесплатное демо*',
  lead: 'Расскажите, что вам нужно: за 48 часов мы покажем демо вашего сайта и рассчитаем цену под вашу задачу. Без обязательств.',
  summary: 'мы не публикуем прайс, потому что все сайты разные. После короткого разговора бесплатно готовим визуальное демо за 48 часов и называем точную цену, которая не меняется в ходе работы.',
  checks: ['Визуальное демо вашего сайта за 48 часов, бесплатно', 'Точная цена до начала работы', 'Понятные сроки: лендинг за 3–5 дней', 'Код, домен и доступы оформлены на вас'],
  waText: 'Здравствуйте, хочу бесплатное демо своего сайта',
  wa: 'Удобнее в WhatsApp',
  formTitle: 'Ваш проект за одну минуту',
};

const uk: typeof es = {
  title: 'Замовити сайт в Іспанії: безкоштовне демо',
  description: 'Розкажіть про свою справу двома словами. За 48 годин покажемо безкоштовне демо сайту й назвемо точну ціну. Без зобов’язань, спілкуємося українською.',
  name: 'Безкоштовне демо',
  label: 'Демо та ціна',
  h1: 'Замовте *безкоштовне демо*',
  lead: 'Розкажіть, що вам потрібно: за 48 годин ми покажемо демо вашого сайту й розрахуємо ціну під ваше завдання. Без зобов’язань.',
  summary: 'ми не публікуємо прайс, бо всі сайти різні. Після короткої розмови безкоштовно готуємо візуальне демо за 48 годин і називаємо точну ціну, яка не змінюється під час роботи.',
  checks: ['Візуальне демо вашого сайту за 48 годин, безкоштовно', 'Точна ціна до початку роботи', 'Зрозумілі терміни: лендинг за 3–5 днів', 'Код, домен і доступи оформлено на вас'],
  waText: 'Вітаю, хочу безкоштовне демо свого сайту',
  wa: 'Зручніше у WhatsApp',
  formTitle: 'Ваш проєкт за одну хвилину',
};

export const TEXTS: Record<Lang, typeof es> = { es, en, ru, uk };
