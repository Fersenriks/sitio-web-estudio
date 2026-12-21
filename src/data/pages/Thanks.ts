import type { Lang } from '../../i18n';

const es = {
  title: 'Gracias, hemos recibido tu solicitud',
  description: 'Hemos recibido tu solicitud. Te responderemos en menos de 2 horas en horario laboral.',
  h1: 'Gracias. *Ya lo tenemos.*',
  lead: 'Te responderemos en menos de 2 horas en horario laboral. Si es urgente, escríbenos directamente.',
  projects: 'Ver proyectos',
};

const en: typeof es = {
  title: 'Thank you, we have received your request',
  description: 'We have received your request. We will reply in under 2 hours during business hours.',
  h1: 'Thank you. *We have it.*',
  lead: 'We will reply in under 2 hours during business hours. If it is urgent, message us directly.',
  projects: 'See projects',
};

const ru: typeof es = {
  title: 'Спасибо, мы получили вашу заявку',
  description: 'Мы получили вашу заявку и ответим в течение 2 часов в рабочее время.',
  h1: 'Спасибо. *Заявка у нас.*',
  lead: 'Ответим в течение 2 часов в рабочее время. Если срочно, напишите нам напрямую.',
  projects: 'Посмотреть проекты',
};

const uk: typeof es = {
  title: 'Дякуємо, ми отримали вашу заявку',
  description: 'Ми отримали вашу заявку й відповімо протягом 2 годин у робочий час.',
  h1: 'Дякуємо. *Заявка в нас.*',
  lead: 'Відповімо протягом 2 годин у робочий час. Якщо терміново, напишіть нам напряму.',
  projects: 'Переглянути проєкти',
};

export const TEXTS: Record<Lang, typeof es> = { es, en, ru, uk };
