// Datos generales del estudio. TODO: sustituir los valores marcados con [ ] antes del lanzamiento.

export const BRAND = {
  name: 'Tesela', // nombre de trabajo; si cambia, basta con cambiarlo aquí y en el logo
  legalName: '[Nombre y apellidos del titular]', // autónomo, cuando esté dado de alta
  nif: '[NIF]',
  address: '[Dirección fiscal]',
  tagline: 'Webs que traen clientes',
  description:
    'Estudio de diseño web en Valencia para empresas de reformas y oficios: constructoras, albañiles, fontaneros, electricistas, pintores y carpinteros. Demo gratuita en 48 h, web publicada en 3–5 días y todo a nombre del cliente.',
  areaServed: ['España', 'Unión Europea'],
  languages: ['es', 'en', 'uk', 'ru'],
  foundingYear: 2026,
};

export const CONTACT = {
  // TODO: número real en formato internacional sin "+" ni espacios, p. ej. 34600111222
  whatsappNumber: '34000000000',
  whatsappDisplay: '+34 [000 000 000]',
  // TODO: usuario real de Telegram sin @
  telegramUser: 'tesela_studio',
  email: 'hola@tesela.dev', // TODO: email real del dominio
  responseTime: 'menos de 2 horas en horario laboral',
  hours: 'Lunes a viernes, 9:00–19:00 (CET)',
};

export const LINKS = {
  whatsapp: (text = 'Hola, quiero información sobre una web') =>
    `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(text)}`,
  telegram: `https://t.me/${CONTACT.telegramUser}`,
  email: `mailto:${CONTACT.email}`,
};

export const NAV = [
  { href: '/servicios/', label: 'Servicios' },
  { href: '/portfolio/', label: 'Portfolio' },
  { href: '/servicios/rescate-web-kit-digital/', label: 'Kit Digital' },
  { href: '/proceso/', label: 'Proceso' },
  { href: '/blog/', label: 'Blog' },
  { href: '/contacto/', label: 'Contacto' },
];
