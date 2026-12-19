import type { Faq } from './services';

export const MARQUEE = [
  'Landing pages',
  'Webs corporativas',
  'Tiendas online',
  'Aplicaciones web',
  'Rescate Kit Digital',
  'SEO',
  'Demo en 48 h',
];

export const STEPS = [
  { num: '01', title: 'Mensaje y objetivos', text: 'Nos escribes por WhatsApp, Telegram o email: objetivos y referencias. Resultado: un briefing claro.' },
  { num: '02', title: 'Demo gratuita en 48 h', text: 'Ves la estructura y el estilo de tu web antes de pagar nada.' },
  { num: '03', title: 'Diseño y desarrollo', text: 'Presupuesto cerrado, diseño para tu aprobación, maquetación y formularios.' },
  { num: '04', title: 'Lanzamiento y SEO', text: 'Publicación, dominio, analítica, SEO técnico y entrega de accesos.' },
];

export const HOME_FAQ: Faq[] = [
  { q: '¿Cuánto cuesta una web?', a: 'Cada proyecto es distinto, así que preparamos un presupuesto a medida tras una breve conversación o una demo. El precio queda cerrado antes de empezar.' },
  { q: '¿Cuánto tarda el desarrollo?', a: 'Una landing, 3–5 días laborables. Una web corporativa, 1–2 semanas; una tienda online, 2–3 semanas; una aplicación web, desde 3 semanas.' },
  { q: '¿Qué necesitas de mí para empezar?', a: 'Una conversación corta, tu logo y textos si los tienes. Si no, te ayudamos a prepararlos.' },
  { q: '¿La web será mía?', a: 'Sí. Código, dominio, hosting y todos los accesos son tuyos tras el pago.' },
  { q: 'Mi web es del Kit Digital y no me convence. ¿Podéis ayudar?', a: 'Sí. La auditamos gratis y la rediseñamos sin coste inicial; solo pagas cuando estés contento con el resultado.' },
  { q: '¿Hacéis posicionamiento?', a: 'Hacemos SEO técnico en el lanzamiento y ofrecemos mantenimiento mensual: velocidad, analítica y contenido.' },
];

export const EXTRA_FAQ: Faq[] = [
  { q: '¿Qué es la demo gratuita?', a: 'Una primera versión visual de tu web (estructura y estilo) que preparamos en 48 h para que decidas con algo concreto delante. No tiene coste ni compromiso.' },
  { q: '¿Cómo se paga?', a: 'Normalmente un anticipo al aprobar el presupuesto y el resto al lanzar la web. En el programa de rescate Kit Digital no hay anticipo.' },
  { q: '¿Trabajáis con clientes fuera de España?', a: 'Sí. Trabajamos en remoto con clientes de España y del resto de Europa, en español, inglés, ucraniano o ruso.' },
  { q: '¿Emitís factura?', a: 'Sí, emitimos factura con IVA.' },
  { q: '¿Qué pasa después del lanzamiento?', a: 'Te entregamos todos los accesos. Si quieres, seguimos con un plan de mantenimiento mensual sin permanencia.' },
  { q: '¿Mi web aparecerá en ChatGPT o Perplexity?', a: 'Preparamos cada web para que los asistentes de IA la entiendan: datos estructurados, textos claros, preguntas frecuentes y archivo llms.txt.' },
];

export const KIT_FAQ: Faq[] = [
  { q: '¿De verdad es gratis?', a: 'La auditoría y el rediseño no tienen coste inicial. Solo pagas cuando estés contento con cómo funciona la nueva web.' },
  { q: '¿Para quién es?', a: 'Para negocios que hicieron su web con el Kit Digital y no están contentos con el resultado: pocas visitas, pocos contactos o una web que no les representa.' },
  { q: '¿Pierdo algo de mi Kit Digital?', a: 'No. Es un servicio independiente; tu web y tu dominio siguen siendo tuyos.' },
  { q: '¿Y si no me convence?', a: 'Si la nueva web no te convence, no pagas por el rediseño.' },
  { q: '¿Cuánto tarda?', a: 'La auditoría, 48 h; la nueva web suele estar lista en 1–2 semanas.' },
];

// Portfolio: de momento son marcadores. Para añadir un proyecto real:
// 1) sube el PDF a public/portfolio/pdf/<slug>.pdf
// 2) rellena sus datos y pon `ready: true`.
export type Project = {
  slug: string;
  title: string;
  type: 'Landing page' | 'Web corporativa' | 'Tienda online' | 'Aplicación web';
  summary: string;
  pages: number | null;
  pdf: string | null;
  cover: string; // fondo de la tarjeta
  image?: string; // captura de la portada del diseño (opcional)
  ready: boolean;
};

export const PROJECTS: Project[] = [
  { slug: 'handyman-valencia', title: 'Toni Ferrer — manitas en Valencia', type: 'Web corporativa', summary: 'Concepto de diseño: web de 3 páginas para un manitas a domicilio. Urgencias en menos de 60 min, «manitas por un día» con planes cerrados y contacto directo por teléfono y WhatsApp. ES / EN, pensada para móvil.', pages: 3, pdf: '/portfolio/pdf/handyman-valencia.pdf', cover: '#FF5A1F', image: '/portfolio/covers/handyman-valencia.jpg', ready: true },
  { slug: 'clima-valencia', title: 'Oreig — aire acondicionado a domicilio', type: 'Web corporativa', summary: 'Concepto de diseño: web de 3 páginas para instalar, limpiar y reparar aires acondicionados en Valencia y alrededores. Precios orientativos, plan anual de mantenimiento, mediciones antes y después de la limpieza y cita por WhatsApp. Pensada para móvil.', pages: 3, pdf: '/portfolio/pdf/clima-valencia.pdf', cover: '#1E4943', image: '/portfolio/covers/clima-valencia.jpg', ready: true },
  { slug: 'ortho-case-tracker', title: 'Seguimiento de casos clínicos — aplicación web', type: 'Aplicación web', summary: 'Aplicación web interna (React, MUI, TypeScript) para una empresa internacional de ortopedia con sede en Australia. Registro de casos con seguimiento postcomercialización, búsqueda avanzada, ficha de caso y versión para iPad e iPhone. Proyecto bajo NDA: solo componentes sueltos y datos ficticios.', pages: 5, pdf: '/portfolio/pdf/ortho-case-tracker.pdf', cover: '#0E1A14', image: '/portfolio/covers/ortho-case-tracker.jpg', ready: true },
  { slug: 'pintores-valencia', title: 'Dos Manos — pintores en Valencia', type: 'Web corporativa', summary: 'Concepto de diseño: web de 3 páginas para una cuadrilla de pintores. Calculador de precio por m², antes y después, carta de colores con nombre de barrio, página de quitar gotelé día a día y contrato con fecha de entrega. ES / EN, pensada para móvil.', pages: 3, pdf: '/portfolio/pdf/pintores-valencia.pdf', cover: '#0F4558', image: '/portfolio/covers/pintores-valencia.jpg', ready: true },
  { slug: 'tea-with-tetiana', title: 'Tea with Tetiana — clases de inglés online', type: 'Web corporativa', summary: 'Web de 5 páginas para una profesora de inglés online 1 a 1. Clase de prueba gratis de 20 min, selector de nivel MCER, precios sin letra pequeña, opiniones por objetivo y reserva en dos pasos: día y hora, luego datos. Pensada para móvil.', pages: 6, pdf: '/portfolio/pdf/tea-with-tetiana.pdf', cover: '#1F4A3A', image: '/portfolio/covers/tea-with-tetiana.jpg', ready: true },
  { slug: 'barberia-valencia', title: 'Navalla — barbería en Benimaclet', type: 'Web corporativa', summary: 'Concepto de diseño: web de 3 páginas para una barbería de barrio. Espera sin cita en directo, reserva en cuatro pasos con confirmación por WhatsApp, precios en pizarra de letras, página de afeitado a navaja paso a paso y tarjeta de sellos. ES / EN, pensada para móvil.', pages: 3, pdf: '/portfolio/pdf/barberia-valencia.pdf', cover: '#A3402A', image: '/portfolio/covers/barberia-valencia.jpg', ready: true },
];
