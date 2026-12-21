import type { Lang } from '../../i18n';

const es = {
  title: 'Preguntas frecuentes sobre crear una web',
  description: 'Cuánto cuesta una web, cuánto tarda, qué necesitas para empezar, cómo se paga y qué pasa con las webs del Kit Digital. Respuestas cortas y claras.',
  name: 'Preguntas frecuentes',
  h1: 'Preguntas *frecuentes*',
  lead: 'Respuestas cortas y directas. Si no encuentras la tuya, escríbenos por WhatsApp o Telegram.',
  groups: ['Precio, plazos y proceso', 'Rescate web Kit Digital'],
};

const en: typeof es = {
  title: 'Frequently asked questions about getting a website',
  description: 'How much a website costs, how long it takes, what you need to start, how payment works and what about Kit Digital websites. Short, clear answers.',
  name: 'FAQ',
  h1: 'Frequently asked *questions*',
  lead: 'Short, straight answers. If yours is not here, message us on WhatsApp or Telegram.',
  groups: ['Price, timelines and process', 'Kit Digital website rescue'],
};

const ru: typeof es = {
  title: 'Вопросы о создании сайта в Испании',
  description: 'От чего зависит цена, сколько ждать, на каком языке нужен сайт, что подготовить и кому принадлежит домен. Короткие и честные ответы.',
  name: 'Частые вопросы',
  h1: 'Частые *вопросы*',
  lead: 'Короткие и прямые ответы. Если не нашли свой вопрос, напишите нам в WhatsApp или Telegram.',
  groups: ['Цена, сроки и процесс', 'Переделка сайта Kit Digital'],
};

const uk: typeof es = {
  title: 'Запитання про створення сайту в Іспанії',
  description: 'Від чого залежить ціна, скільки чекати, якою мовою потрібен сайт, що підготувати та кому належить домен. Короткі й чесні відповіді.',
  name: 'Часті запитання',
  h1: 'Часті *запитання*',
  lead: 'Короткі й прямі відповіді. Якщо не знайшли своє запитання, напишіть нам у WhatsApp або Telegram.',
  groups: ['Ціна, терміни та процес', 'Переробка сайту Kit Digital'],
};

export const TEXTS: Record<Lang, typeof es> = { es, en, ru, uk };
