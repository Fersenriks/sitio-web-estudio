import type { Faq } from './services';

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
  { slug: 'fontaneros-valencia', title: 'Clau de Pas — fontaneros en Valencia', type: 'Web corporativa', summary: 'Concepto de diseño: web de 3 páginas para un fontanero de urgencias. Cómo cortar el agua mientras llega, precio orientativo por avería, factura de ejemplo línea por línea, página de fugas con la prueba del contador y aviso con fotos. ES / EN, pensada para móvil.', pages: 3, pdf: '/portfolio/pdf/fontaneros-valencia.pdf', cover: '#0B6FA8', image: '/portfolio/covers/fontaneros-valencia.jpg', ready: true },
  { slug: 'electricistas-valencia', title: 'Xispa — electricistas en Valencia', type: 'Web corporativa', summary: 'Concepto de diseño: web de 3 páginas para electricistas. Un cuadro dibujado que explica qué palanca ha saltado, precios por trabajo, tres casos de punto de recarga y una página del boletín eléctrico con plazos. ES / EN, pensada para móvil.', pages: 3, pdf: '/portfolio/pdf/electricistas-valencia.pdf', cover: '#FFD21A', image: '/portfolio/covers/electricistas-valencia.jpg', ready: true },
  { slug: 'reformas-valencia', title: 'Obra Clara — reformas integrales en Valencia', type: 'Web corporativa', summary: 'Concepto de diseño: web de 3 páginas para una empresa de reformas. Calendario de diez semanas, parte de obra cada viernes, plano antes y después, presupuesto de ejemplo por partidas y tabla de permisos. ES / EN, pensada para móvil.', pages: 3, pdf: '/portfolio/pdf/reformas-valencia.pdf', cover: '#5A1B2C', image: '/portfolio/covers/reformas-valencia.jpg', ready: true },
  { slug: 'banos-cocinas-valencia', title: 'Taulell — baños y cocinas en Valencia', type: 'Web corporativa', summary: 'Concepto de diseño: web de 3 páginas para reformas de baños y cocinas. Doce días de obra en forma de azulejos, tres trabajos con precio de partida, muestrario de azulejos y página para cambiar bañera por ducha. ES / EN, pensada para móvil.', pages: 3, pdf: '/portfolio/pdf/banos-cocinas-valencia.pdf', cover: '#D3E2B6', image: '/portfolio/covers/banos-cocinas-valencia.jpg', ready: true },
  { slug: 'derribos-valencia', title: 'Avall — derribos y escombros en Valencia', type: 'Web corporativa', summary: 'Concepto de diseño: web de 3 páginas para una empresa de derribos. Lo que sobra va marcado con espray rosa, precios por trabajo, volumen de escombro a escala, tabla de permisos y página de vaciado de pisos día a día. ES / EN, pensada para móvil.', pages: 3, pdf: '/portfolio/pdf/derribos-valencia.pdf', cover: '#D9D9D6', image: '/portfolio/covers/derribos-valencia.jpg', ready: true },
  { slug: 'pintores-valencia', title: 'Dos Manos — pintores en Valencia', type: 'Web corporativa', summary: 'Concepto de diseño: web de 3 páginas para una cuadrilla de pintores. Calculador de precio por m², antes y después, carta de colores con nombre de barrio, página de quitar gotelé día a día y contrato con fecha de entrega. ES / EN, pensada para móvil.', pages: 3, pdf: '/portfolio/pdf/pintores-valencia.pdf', cover: '#0F4558', image: '/portfolio/covers/pintores-valencia.jpg', ready: true },
  { slug: 'tea-with-tetiana', title: 'Tea with Tetiana — clases de inglés online', type: 'Web corporativa', summary: 'Web de 5 páginas para una profesora de inglés online 1 a 1. Clase de prueba gratis de 20 min, selector de nivel MCER, precios sin letra pequeña, opiniones por objetivo y reserva en dos pasos: día y hora, luego datos. Pensada para móvil.', pages: 6, pdf: '/portfolio/pdf/tea-with-tetiana.pdf', cover: '#1F4A3A', image: '/portfolio/covers/tea-with-tetiana.jpg', ready: true },
  { slug: 'barberia-valencia', title: 'Navalla — barbería en Benimaclet', type: 'Web corporativa', summary: 'Concepto de diseño: web de 3 páginas para una barbería de barrio. Espera sin cita en directo, reserva en cuatro pasos con confirmación por WhatsApp, precios en pizarra de letras, página de afeitado a navaja paso a paso y tarjeta de sellos. ES / EN, pensada para móvil.', pages: 3, pdf: '/portfolio/pdf/barberia-valencia.pdf', cover: '#A3402A', image: '/portfolio/covers/barberia-valencia.jpg', ready: true },
  { slug: 'solar-valencia', title: 'Migdia — placas solares en Valencia', type: 'Landing page', summary: 'Concepto de diseño: landing para una instaladora de autoconsumo solar. Calculadora de ahorro según la factura, gráfico de producción frente a consumo de un año real, tres packs con precio final y un bloque honesto sobre cuándo compensa la batería. Versión móvil y EN.', pages: 2, pdf: '/portfolio/pdf/solar-valencia.pdf', cover: '#22303F', image: '/portfolio/covers/solar-valencia.jpg', ready: true },
  { slug: 'padel-valencia', title: 'Bandeja — escuela de pádel en Benicalap', type: 'Landing page', summary: 'Concepto de diseño: landing para una escuela de pádel. Próximos grupos con plazas libres, escalera de niveles del 1 al 5, horario semanal por nivel, precios sin matrícula y reserva de la clase de prueba por WhatsApp. Versión móvil y EN.', pages: 2, pdf: '/portfolio/pdf/padel-valencia.pdf', cover: '#0C1530', image: '/portfolio/covers/padel-valencia.jpg', ready: true },
  { slug: 'peluqueria-canina-valencia', title: 'Remull — peluquería canina en Russafa', type: 'Landing page', summary: 'Concepto de diseño: landing para una peluquería canina. Precios por tamaño y tipo de pelo, cómo trabajan con perros nerviosos, parte por WhatsApp con foto y ficha tras cada baño, opiniones y cita con recogida a domicilio. Versión móvil y EN.', pages: 2, pdf: '/portfolio/pdf/peluqueria-canina-valencia.pdf', cover: '#E2553B', image: '/portfolio/covers/peluqueria-canina-valencia.jpg', ready: true },
  { slug: 'fisio-valencia', title: 'Esquena — fisioterapia en Campanar', type: 'Landing page', summary: 'Concepto de diseño: landing para una clínica de fisioterapia. Huecos libres de la primera visita, mapa de «dónde te duele» con sesiones habituales, los 50 minutos de la primera visita desglosados, equipo, bonos y reserva. Versión móvil y EN.', pages: 2, pdf: '/portfolio/pdf/fisio-valencia.pdf', cover: '#12403C', image: '/portfolio/covers/fisio-valencia.jpg', ready: true },
];

// Inicio (diseño v5): oficios y zonas que se nombran en el texto, y preguntas frecuentes.
// INICIO_FAQ también alimenta llms.txt.
export const TRADES = ['empresas de reformas', 'constructoras', 'albañiles', 'fontaneros', 'electricistas', 'pintores', 'carpinteros', 'cerrajeros', 'instaladores de aire acondicionado'];

export const ZONES = ['Valencia', 'Paterna', 'Torrent', 'Burjassot', 'Mislata', 'Alboraya', 'Manises', 'Sagunto', 'Gandia'];

export const INICIO_FAQ: Faq[] = [
  { q: '¿Cuánto cuesta?', a: 'Depende de lo que necesites. Te damos un precio cerrado después de ver la demo, antes de empezar.' },
  { q: '¿Cuánto tarda?', a: 'Una landing, 3–5 días laborables. Una web con varias páginas, 1–2 semanas.' },
  { q: '¿Hacéis webs para fontaneros, electricistas y albañiles?', a: 'Sí. Trabajamos sobre todo con empresas de reformas y oficios: albañiles, fontaneros, electricistas, pintores, carpinteros, cerrajeros e instaladores de aire acondicionado. Cada web muestra tus servicios, fotos de tus trabajos, las zonas donde trabajas y un botón para llamarte.' },
  { q: '¿Necesito saber de webs?', a: 'No. Nos llamas, te hacemos preguntas sencillas y nosotros nos encargamos del resto.' },
  { q: '¿Y si no tengo fotos ni textos?', a: 'Los textos los escribimos nosotros. Para las fotos te decimos cómo hacerlas con el móvil en tus próximas obras.' },
  { q: '¿Mi web saldrá en Google Maps?', a: 'Te ayudamos a crear o mejorar tu ficha de Google (Perfil de Empresa) y la enlazamos con tu web. Así es más fácil que aparezcas en el mapa cuando alguien busca tu oficio en tu zona.' },
  { q: '¿Trabajáis solo en Valencia?', a: 'Trabajamos sobre todo en Valencia y su área: Paterna, Torrent, Burjassot, Mislata, Alboraya, Manises, Sagunto o Gandia. También hacemos webs en remoto para negocios de toda España.' },
  { q: '¿Puedo cambiar yo los textos y las fotos?', a: 'Sí. Los cambios pequeños, como un texto o fotos de obras nuevas, nos los pides por WhatsApp y los hacemos nosotros. Si prefieres hacerlos tú, podemos dejarte un panel sencillo.' },
  { q: '¿La web será mía?', a: 'Sí: dominio, hosting y accesos quedan a tu nombre.' },
  { q: 'Mi web es del Kit Digital y no me convence. ¿Podéis ayudar?', a: 'Sí. La revisamos gratis y la rediseñamos sin coste inicial; pagas cuando la nueva web te convenza.' },
];
