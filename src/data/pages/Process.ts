import type { Lang } from '../../i18n';

const es = {
  title: 'Proceso: cómo trabajamos tu web paso a paso',
  description: 'Del primer mensaje al lanzamiento: briefing, demo gratuita en 48 h, diseño, desarrollo, publicación y mantenimiento. Plazos y entregables en cada paso.',
  name: 'Proceso',
  howTo: 'Cómo trabajamos una web, del primer mensaje al lanzamiento',
  h1: 'Del primer mensaje *al lanzamiento*',
  lead: 'Pasos cortos, plazos claros y un entregable concreto en cada uno. Siempre sabes en qué punto está tu web.',
  summary: 'el proceso tiene seis pasos: briefing, demo gratuita en 48 h, diseño, desarrollo, lanzamiento y mantenimiento opcional. Una landing completa suele estar lista en 3–5 días laborables.',
  time: 'Plazo',
  out: 'Resultado',
  steps: [
    { n: '01', t: 'Mensaje y objetivos', time: 'Día 0', d: 'Nos escribes por WhatsApp, Telegram o email. Una conversación corta sobre tu negocio, tus clientes y qué debe conseguir la web.', out: 'Briefing de una página' },
    { n: '02', t: 'Demo gratuita', time: '48 h', d: 'Preparamos la estructura y el estilo visual de tu web para que decidas con algo concreto delante.', out: 'Demo visual + presupuesto cerrado' },
    { n: '03', t: 'Diseño', time: '1–5 días', d: 'Diseñamos todas las pantallas para escritorio y móvil. Las revisas en PDF y nos dices qué cambiar.', out: 'Diseño aprobado' },
    { n: '04', t: 'Desarrollo', time: '2–15 días', d: 'Maquetamos, conectamos formularios y mensajería, configuramos SEO técnico, velocidad y analítica.', out: 'Web en un enlace de prueba' },
    { n: '05', t: 'Lanzamiento', time: '1 día', d: 'Publicamos en tu dominio con SSL, damos de alta Search Console y te entregamos todos los accesos.', out: 'Web publicada y accesos' },
    { n: '06', t: 'Después', time: 'Opcional', d: 'Mantenimiento mensual sin permanencia: cambios, copias, SEO y un informe claro de resultados.', out: 'Informe mensual' },
  ],
};

const en: typeof es = {
  title: 'Process: how we build your website, step by step',
  description: 'From first message to launch: brief, free demo in 48 hours, design, build, go-live and maintenance. Timelines and deliverables at every step.',
  name: 'Process',
  howTo: 'How we build a website, from first message to launch',
  h1: 'From first message *to launch*',
  lead: 'Short steps, clear timelines and a concrete deliverable at each one. You always know where your website stands.',
  summary: 'the process has six steps: brief, free demo in 48 hours, design, build, launch and optional maintenance. A complete landing page is usually ready in 3–5 working days.',
  time: 'Timeline',
  out: 'Deliverable',
  steps: [
    { n: '01', t: 'Message and goals', time: 'Day 0', d: 'You message us on WhatsApp, Telegram or email. A short conversation about your business, your clients and what the website needs to achieve.', out: 'One-page brief' },
    { n: '02', t: 'Free demo', time: '48 h', d: 'We prepare the structure and visual style of your website so you can decide with something concrete in front of you.', out: 'Visual demo + fixed quote' },
    { n: '03', t: 'Design', time: '1–5 days', d: 'We design every screen for desktop and mobile. You review them as a PDF and tell us what to change.', out: 'Approved design' },
    { n: '04', t: 'Build', time: '2–15 days', d: 'We build the pages, connect forms and messaging, and set up technical SEO, speed and analytics.', out: 'Website on a preview link' },
    { n: '05', t: 'Launch', time: '1 day', d: 'We publish on your domain with SSL, set up Search Console and hand over all logins.', out: 'Live website and logins' },
    { n: '06', t: 'Afterwards', time: 'Optional', d: 'Monthly maintenance with no minimum term: changes, backups, SEO and a clear results report.', out: 'Monthly report' },
  ],
};

const ru: typeof es = {
  title: 'Как мы делаем сайт: шаги и сроки',
  description: 'От первого сообщения до запуска: разговор на русском, демо за 48 часов, дизайн, тексты на испанском, публикация. Что происходит на каждом шаге.',
  name: 'Как мы работаем',
  howTo: 'Как мы делаем сайт: от первого сообщения до запуска',
  h1: 'От первого сообщения *до запуска*',
  lead: 'Короткие шаги, понятные сроки и конкретный результат на каждом этапе. Вы всегда знаете, на какой стадии ваш сайт.',
  summary: 'работа состоит из шести шагов: бриф, бесплатное демо за 48 часов, дизайн, разработка, запуск и поддержка по желанию. Лендинг обычно готов за 3–5 рабочих дней.',
  time: 'Срок',
  out: 'Результат',
  steps: [
    { n: '01', t: 'Сообщение и цели', time: 'День 0', d: 'Вы пишете нам в WhatsApp, Telegram или на почту. Коротко обсуждаем ваш бизнес, клиентов и то, чего вы ждёте от сайта.', out: 'Бриф на одну страницу' },
    { n: '02', t: 'Бесплатное демо', time: '48 часов', d: 'Готовим структуру и визуальный стиль сайта, чтобы вы принимали решение, видя конкретный результат.', out: 'Визуальное демо и точная цена' },
    { n: '03', t: 'Дизайн', time: '1–5 дней', d: 'Рисуем все экраны для компьютера и телефона. Вы смотрите их в PDF и говорите, что изменить.', out: 'Утверждённый дизайн' },
    { n: '04', t: 'Разработка', time: '2–15 дней', d: 'Верстаем, подключаем формы и мессенджеры, настраиваем техническое SEO, скорость и аналитику.', out: 'Сайт по тестовой ссылке' },
    { n: '05', t: 'Запуск', time: '1 день', d: 'Публикуем сайт на вашем домене с SSL, подключаем Search Console и передаём все доступы.', out: 'Опубликованный сайт и доступы' },
    { n: '06', t: 'После запуска', time: 'По желанию', d: 'Ежемесячная поддержка без привязки к сроку: правки, резервные копии, SEO и понятный отчёт о результатах.', out: 'Ежемесячный отчёт' },
  ],
};

const uk: typeof es = {
  title: 'Як ми робимо сайт: кроки та терміни',
  description: 'Від першого повідомлення до запуску: розмова українською, демо за 48 годин, дизайн, тексти іспанською, публікація. Що відбувається на кожному кроці.',
  name: 'Як ми працюємо',
  howTo: 'Як ми робимо сайт: від першого повідомлення до запуску',
  h1: 'Від першого повідомлення *до запуску*',
  lead: 'Короткі кроки, зрозумілі терміни й конкретний результат на кожному етапі. Ви завжди знаєте, на якій стадії ваш сайт.',
  summary: 'робота складається із шести кроків: бриф, безкоштовне демо за 48 годин, дизайн, розробка, запуск і підтримка за бажанням. Лендинг зазвичай готовий за 3–5 робочих днів.',
  time: 'Термін',
  out: 'Результат',
  steps: [
    { n: '01', t: 'Повідомлення та цілі', time: 'День 0', d: 'Ви пишете нам у WhatsApp, Telegram або на пошту. Коротко обговорюємо ваш бізнес, клієнтів і те, чого ви чекаєте від сайту.', out: 'Бриф на одну сторінку' },
    { n: '02', t: 'Безкоштовне демо', time: '48 годин', d: 'Готуємо структуру й візуальний стиль сайту, щоб ви ухвалювали рішення, бачачи конкретний результат.', out: 'Візуальне демо й точна ціна' },
    { n: '03', t: 'Дизайн', time: '1–5 днів', d: 'Малюємо всі екрани для комп’ютера й телефону. Ви дивитеся їх у PDF і кажете, що змінити.', out: 'Затверджений дизайн' },
    { n: '04', t: 'Розробка', time: '2–15 днів', d: 'Верстаємо, підключаємо форми та месенджери, налаштовуємо технічне SEO, швидкість і аналітику.', out: 'Сайт за тестовим посиланням' },
    { n: '05', t: 'Запуск', time: '1 день', d: 'Публікуємо сайт на вашому домені з SSL, підключаємо Search Console і передаємо всі доступи.', out: 'Опублікований сайт і доступи' },
    { n: '06', t: 'Після запуску', time: 'За бажанням', d: 'Щомісячна підтримка без прив’язки до терміну: правки, резервні копії, SEO і зрозумілий звіт про результати.', out: 'Щомісячний звіт' },
  ],
};

export const TEXTS: Record<Lang, typeof es> = { es, en, ru, uk };
