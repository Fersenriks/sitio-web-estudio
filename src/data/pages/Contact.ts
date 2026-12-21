import type { Lang } from '../../i18n';

const es = {
  title: 'Contacto: WhatsApp, Telegram y email',
  description: 'Escríbenos por WhatsApp, Telegram o email y te respondemos en menos de 2 horas en horario laboral. Demo gratuita de tu web en 48 h.',
  name: 'Contacto',
  h1: 'Hablemos de *tu web*',
  lead: 'Elige el canal que prefieras. Respondemos en', // + responseTime
  waTitle: 'Escríbenos ahora',
  waNote: 'Respuesta en menos de 2 h ↗',
  hours: 'Horario',
  remote: 'Trabajamos en remoto con clientes de toda España y Europa, en español, inglés, ucraniano y ruso.',
  formTitle: 'O déjanos un mensaje',
};

const en: typeof es = {
  title: 'Contact: WhatsApp, Telegram and email',
  description: 'Message us on WhatsApp, Telegram or email and we reply in under 2 hours during business hours. Free demo of your website in 48 hours.',
  name: 'Contact',
  h1: "Let's talk about *your website*",
  lead: 'Pick whichever channel you prefer. We reply in',
  waTitle: 'Message us now',
  waNote: 'Reply in under 2 h ↗',
  hours: 'Hours',
  remote: 'We work remotely with clients all over Spain and Europe, in Spanish, English, Ukrainian and Russian.',
  formTitle: 'Or leave us a message',
};

const ru: typeof es = {
  title: 'Контакты: WhatsApp, Telegram, email',
  description: 'Напишите по-русски в WhatsApp, Telegram или на почту. Отвечаем меньше чем за 2 часа в рабочее время. Валенсия и вся Испания.',
  name: 'Контакты',
  h1: 'Поговорим о *вашем сайте*',
  lead: 'Выберите удобный способ связи. Отвечаем',
  waTitle: 'Напишите нам сейчас',
  waNote: 'Ответим в течение 2 часов ↗',
  hours: 'Часы работы',
  remote: 'Работаем удалённо с клиентами по всей Испании и Европе. Говорим по-русски, по-украински, по-испански и по-английски.',
  formTitle: 'Или оставьте сообщение',
};

const uk: typeof es = {
  title: 'Контакти: WhatsApp, Telegram, email',
  description: 'Напишіть українською у WhatsApp, Telegram або на пошту. Відповідаємо менш ніж за 2 години в робочий час. Валенсія та вся Іспанія.',
  name: 'Контакти',
  h1: 'Поговорімо про *ваш сайт*',
  lead: 'Оберіть зручний спосіб зв’язку. Відповідаємо',
  waTitle: 'Напишіть нам зараз',
  waNote: 'Відповімо протягом 2 годин ↗',
  hours: 'Години роботи',
  remote: 'Працюємо дистанційно з клієнтами по всій Іспанії та Європі. Говоримо українською, російською, іспанською та англійською.',
  formTitle: 'Або залиште повідомлення',
};

export const TEXTS: Record<Lang, typeof es> = { es, en, ru, uk };
