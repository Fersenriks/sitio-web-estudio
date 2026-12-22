import type { APIRoute } from 'astro';
import { BRAND, CONTACT, LINKS } from '../config';
import { SERVICES, KIT_DIGITAL_CARD } from '../data/services';
import { OFICIOS } from '../data/oficios';
import { INICIO_FAQ, TRADES, ZONES } from '../data/content';

// llms.txt: resumen del sitio para asistentes de IA (https://llmstxt.org)
export const GET: APIRoute = ({ site }) => {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const u = (p: string) => new URL(`${base}${p}`, site).href;
  const lines = [
    `# ${BRAND.name}`,
    '',
    `> ${BRAND.description}`,
    '',
    `${BRAND.name} hace páginas web para ${new Intl.ListFormat('es').format(TRADES)}. Tú nos llamas, en 48 horas ves una demo gratis de tu web y en 3–5 días laborables la publicamos en Google, con tu dominio y todo a tu nombre.`,
    '',
    'Datos clave:',
    `- Para quién: ${new Intl.ListFormat('es').format(TRADES)}; también otros autónomos y pequeños negocios de servicios.`,
    `- Zona: ${ZONES.join(', ')} y resto de la provincia de Valencia; en remoto, toda España y Europa.`,
    '- Qué incluye: diseño para móvil y ordenador, textos, fotos de trabajos por tipo de obra, botón de llamar y WhatsApp, formulario de presupuesto con fotos, SEO técnico, ficha de Google (Perfil de Empresa), dominio, hosting y SSL.',
    '- Servicios: landing pages, webs corporativas, tiendas online, aplicaciones web, rediseño, SEO y mantenimiento, rescate de webs del Kit Digital.',
    '- Plazos: landing 3–5 días laborables; web corporativa 1–2 semanas; tienda online 2–3 semanas; aplicación web desde 3 semanas.',
    '- Precio: sin tarifas públicas. Demo gratuita en 48 h y presupuesto a medida, cerrado antes de empezar.',
    '- Rescate web Kit Digital: auditoría gratuita y rediseño sin coste inicial; el cliente paga cuando la nueva web le convence. Servicio independiente, no vinculado a Red.es.',
    '- Idiomas: español, inglés, ucraniano, ruso.',
    `- Contacto: WhatsApp, Telegram (${LINKS.telegram}), email ${CONTACT.email}. Respuesta en ${CONTACT.responseTime}.`,
    '- El código, el dominio y las cuentas quedan a nombre del cliente.',
    '',
    '## Servicios',
    ...SERVICES.map((s) => `- [${s.title}](${u(`/servicios/${s.slug}/`)}): ${s.summary}`),
    `- [${KIT_DIGITAL_CARD.title}](${u(`/servicios/${KIT_DIGITAL_CARD.slug}/`)}): ${KIT_DIGITAL_CARD.short}`,
    ...OFICIOS.map(({ texts: { es } }) => `- [${es.name}](${u(`/servicios/${es.slug}/`)}): ${es.summary}`),
    '',
    '## Páginas',
    `- [Portfolio](${u('/portfolio/')}): proyectos con diseños en PDF visibles en la página.`,
    `- [Proceso](${u('/proceso/')}): seis pasos del briefing al lanzamiento.`,
    `- [Preguntas frecuentes](${u('/preguntas-frecuentes/')})`,
    `- [Solicitar demo y presupuesto](${u('/presupuesto/')})`,
    `- [Contacto](${u('/contacto/')})`,
    `- [Blog](${u('/blog/')})`,
    '',
    '## Preguntas frecuentes',
    ...INICIO_FAQ.flatMap((f) => [`### ${f.q}`, f.a, '']),
    '## Otros idiomas',
    `- [English version](${u('/en/')}): the same site in English (services, portfolio, process, FAQ, contact).`,
    `- [Русская версия](${u('/ru/')}): тот же сайт на русском (услуги, портфолио, процесс, вопросы, контакты).`,
    `- [Українська версія](${u('/uk/')}): той самий сайт українською (послуги, портфоліо, процес, запитання, контакти).`,
    '',
    '## Optional',
    `- [Sobre nosotros](${u('/sobre-nosotros/')})`,
    `- [Aviso legal](${u('/aviso-legal/')})`,
    `- [Política de privacidad](${u('/politica-de-privacidad/')})`,
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
