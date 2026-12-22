import type { Lang } from '../../i18n';

const es = {
  title: 'Servicios de diseño y desarrollo web',
  description: 'Landing pages, webs corporativas, tiendas online, aplicaciones web, SEO y rescate de webs del Kit Digital. Demo gratuita en 48 h y presupuesto a medida.',
  name: 'Servicios',
  trades: 'Webs por oficio',
  h1: 'Todo lo que tu web *necesita*',
  lead: 'Desde una landing para validar una idea hasta una aplicación a medida. Siempre con demo gratuita en 48 h y un presupuesto cerrado antes de empezar.',
  summary: 'diseñamos y desarrollamos landing pages (3–5 días), webs corporativas (1–2 semanas), tiendas online (2–3 semanas) y aplicaciones web (desde 3 semanas). También rediseñamos webs, incluidas las del Kit Digital, y ofrecemos SEO y mantenimiento mensual.',
};

const en: typeof es = {
  title: 'Web design and development services',
  description: 'Landing pages, business websites, online stores, web apps, redesigns, SEO and rescue of Kit Digital websites. Free demo in 48 hours and a tailored quote.',
  name: 'Services',
  trades: 'Websites by trade',
  h1: 'Everything your website *needs*',
  lead: 'From a landing page to test an idea to a custom web app. Always with a free demo in 48 hours and a fixed quote before we start.',
  summary: 'we design and build landing pages (3–5 days), business websites (1–2 weeks), online stores (2–3 weeks) and web apps (from 3 weeks). We also redesign websites, including Kit Digital ones, and offer monthly SEO and maintenance.',
};

const ru: typeof es = {
  title: 'Услуги: разработка сайтов в Испании',
  description: 'Лендинги, сайты компаний, интернет-магазины, SEO и переделка сайтов в Испании. Сначала бесплатное демо за 48 часов, потом точная цена.',
  name: 'Услуги',
  trades: 'Сайты для мастеров',
  h1: 'Всё, что *нужно* вашему сайту',
  lead: 'От лендинга для проверки идеи до приложения под ваши задачи. Всегда с бесплатным демо за 48 часов и точной ценой до начала работы.',
  summary: 'делаем лендинги (3–5 дней), корпоративные сайты (1–2 недели), интернет-магазины (2–3 недели) и веб-приложения (от 3 недель). Ещё переделываем сайты, в том числе по Kit Digital, и ведём SEO и поддержку с ежемесячной оплатой.',
};

const uk: typeof es = {
  title: 'Послуги: розробка сайтів в Іспанії',
  description: 'Лендинги, сайти компаній, інтернет-магазини, SEO і переробка сайтів в Іспанії. Спершу безкоштовне демо за 48 годин, потім точна ціна.',
  name: 'Послуги',
  trades: 'Сайти для майстрів',
  h1: 'Усе, що *потрібно* вашому сайту',
  lead: 'Від лендингу для перевірки ідеї до застосунку під ваші завдання. Завжди з безкоштовним демо за 48 годин і точною ціною до початку роботи.',
  summary: 'робимо лендинги (3–5 днів), корпоративні сайти (1–2 тижні), інтернет-магазини (2–3 тижні) та вебзастосунки (від 3 тижнів). Також переробляємо сайти, зокрема за Kit Digital, і ведемо SEO та підтримку зі щомісячною оплатою.',
};

export const TEXTS: Record<Lang, typeof es> = { es, en, ru, uk };
