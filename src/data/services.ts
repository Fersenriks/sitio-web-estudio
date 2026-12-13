export type Faq = { q: string; a: string };

export type Service = {
  slug: string;
  num: string;
  title: string; // nombre corto (tarjetas, menú)
  h1: [string, string]; // texto normal + palabra con degradado
  metaTitle: string;
  metaDescription: string;
  short: string; // texto de la tarjeta
  lead: string;
  summary: string; // bloque «En resumen» (para buscadores e IA)
  time: string;
  cta: string;
  includes: { t: string; d: string }[];
  levels?: { name: string; label: string; d: string }[];
  faq: Faq[];
};

const baseIncludes = {
  responsive: { t: 'Diseño responsive', d: 'Se ve y funciona bien en móvil, tablet y ordenador.' },
  forms: { t: 'Formularios y mensajería', d: 'Las solicitudes te llegan por email, WhatsApp o Telegram.' },
  seo: { t: 'SEO técnico', d: 'Metaetiquetas, datos estructurados Schema.org, sitemap y buena puntuación de velocidad.' },
  analytics: { t: 'Analítica', d: 'Medición de visitas y contactos para saber qué funciona.' },
  launch: { t: 'Publicación', d: 'Hosting rápido, dominio y certificado SSL configurados.' },
  ownership: { t: 'Todo es tuyo', d: 'Código, dominio y cuentas quedan a tu nombre.' },
};

export const SERVICES: Service[] = [
  {
    slug: 'diseno-landing-page',
    num: '01',
    title: 'Landing page',
    h1: ['Landing page', 'llave en mano'],
    metaTitle: 'Diseño de landing page en 3–5 días',
    metaDescription:
      'Landing page llave en mano: estructura, textos, diseño, formulario y analítica en 3–5 días laborables. Demo gratuita en 48 h y presupuesto a medida.',
    short: 'Una página para tu campaña o servicio: oferta, ventajas, casos y formulario de contacto.',
    lead: 'Una web de una página para tu campaña, servicio o lanzamiento. Estructura, textos, diseño, maquetación, formulario y analítica en 3–5 días laborables.',
    summary:
      'Landing page lista en 3–5 días laborables, con demo gratuita en 48 h. Incluye diseño adaptado a móvil, formulario conectado a email o mensajería, SEO técnico y analítica. Presupuesto a medida, cerrado antes de empezar.',
    time: '3–5 días',
    cta: 'Solicitar demo',
    includes: [
      { t: 'Estructura y textos', d: 'Bloques y textos pensados para tu público y para conseguir contactos.' },
      { t: 'Diseño a medida', d: 'Con tu identidad visual; lo apruebas antes de maquetar.' },
      baseIncludes.responsive,
      baseIncludes.forms,
      baseIncludes.seo,
      baseIncludes.analytics,
      baseIncludes.launch,
      baseIncludes.ownership,
    ],
    levels: [
      { name: 'Start', label: 'Esencial', d: 'Landing con una estructura probada, ideal para validar una oferta.' },
      { name: 'Business', label: 'A medida', d: 'Diseño propio, textos trabajados y animaciones sutiles.' },
      { name: 'Premium', label: 'Avanzado', d: 'Varios idiomas, integración con CRM y tests A/B.' },
    ],
    faq: [
      { q: '¿En qué se diferencia una landing de una web?', a: 'Una landing es una sola página con un objetivo: conseguir contactos o ventas. Una web tiene varias páginas para distintas necesidades y búsquedas.' },
      { q: '¿Puedo añadir páginas más adelante?', a: 'Sí. La landing puede crecer hasta una web completa sin rehacerla.' },
      { q: '¿Dónde se aloja?', a: 'En un hosting rápido con SSL, como Netlify. El dominio se registra a tu nombre.' },
    ],
  },
  {
    slug: 'diseno-web-corporativa',
    num: '02',
    title: 'Web corporativa',
    h1: ['Web corporativa', 'que vende por ti'],
    metaTitle: 'Diseño de web corporativa para empresas y autónomos',
    metaDescription:
      'Web corporativa de varias páginas: servicios, sobre nosotros, blog y varios idiomas. Lista en 1–2 semanas, demo gratuita en 48 h y presupuesto a medida.',
    short: 'Web de empresa con varias páginas: servicios, sobre nosotros, blog, varios idiomas.',
    lead: 'Una web de empresa clara y rápida, con una página por servicio para aparecer en Google y explicar bien lo que haces. Lista en 1–2 semanas.',
    summary:
      'Web corporativa de varias páginas lista en 1–2 semanas, con demo gratuita en 48 h. Incluye páginas de servicios, blog opcional, varios idiomas, SEO técnico, formularios y analítica. Presupuesto a medida.',
    time: '1–2 semanas',
    cta: 'Solicitar presupuesto',
    includes: [
      { t: 'Arquitectura y contenidos', d: 'Mapa de páginas pensado para tus clientes y para las búsquedas en Google.' },
      { t: 'Página por servicio', d: 'Cada servicio con su página, sus preguntas y su llamada a la acción.' },
      { t: 'Blog y gestor', d: 'Publica noticias y artículos sin depender de nadie.' },
      { t: 'Varios idiomas', d: 'Versiones en inglés u otros idiomas con hreflang correcto.' },
      baseIncludes.responsive,
      baseIncludes.forms,
      baseIncludes.seo,
      baseIncludes.ownership,
    ],
    faq: [
      { q: '¿Cuántas páginas incluye?', a: 'Las que necesite tu negocio. Lo definimos en la demo y queda cerrado en el presupuesto.' },
      { q: '¿Me ayudáis con los textos?', a: 'Sí. Podemos escribirlos a partir de una conversación contigo o mejorar los que ya tienes.' },
      { q: '¿Podré editar la web yo mismo?', a: 'Sí, te dejamos un gestor sencillo para textos, imágenes y artículos del blog.' },
    ],
  },
  {
    slug: 'tienda-online',
    num: '03',
    title: 'Tienda online',
    h1: ['Tienda online', 'lista para vender'],
    metaTitle: 'Crear tienda online: catálogo, pagos y envíos',
    metaDescription:
      'Tienda online con catálogo, carrito, pagos con tarjeta y Bizum, envíos y panel fácil de usar. Lista en 2–3 semanas. Demo gratuita y presupuesto a medida.',
    short: 'Catálogo, carrito, pagos, envíos y un panel fácil de usar.',
    lead: 'Una tienda rápida y fácil de gestionar: catálogo, carrito, pagos, envíos y facturas. Lista en 2–3 semanas.',
    summary:
      'Tienda online lista en 2–3 semanas, con demo gratuita en 48 h. Incluye catálogo, carrito, pasarela de pago, gestión de envíos, panel de administración, SEO técnico y analítica de ventas. Presupuesto a medida.',
    time: '2–3 semanas',
    cta: 'Solicitar presupuesto',
    includes: [
      { t: 'Catálogo y fichas', d: 'Categorías, filtros, variantes y fichas de producto optimizadas.' },
      { t: 'Pagos', d: 'Tarjeta, Bizum, PayPal u otras pasarelas según tu caso.' },
      { t: 'Envíos', d: 'Tarifas por zona, recogida en tienda e integración con transportistas.' },
      { t: 'Panel de gestión', d: 'Pedidos, stock y clientes desde un panel sencillo.' },
      baseIncludes.responsive,
      baseIncludes.seo,
      { t: 'Analítica de ventas', d: 'Embudo de compra y conversiones medidas desde el primer día.' },
      baseIncludes.ownership,
    ],
    faq: [
      { q: '¿Qué plataforma usáis?', a: 'La que mejor encaje: Shopify, WooCommerce o una tienda a medida. Te lo explicamos en la demo.' },
      { q: '¿Puedo migrar mi tienda actual?', a: 'Sí. Migramos productos, clientes y pedidos y cuidamos las redirecciones para no perder posiciones.' },
      { q: '¿Cuánto cuesta mantenerla?', a: 'Depende de la plataforma y del tráfico. Te damos una estimación mensual clara antes de empezar.' },
    ],
  },
  {
    slug: 'desarrollo-aplicaciones-web',
    num: '04',
    title: 'Aplicación web',
    h1: ['Aplicaciones web', 'a medida'],
    metaTitle: 'Desarrollo de aplicaciones web a medida',
    metaDescription:
      'Áreas de cliente, CRM, reservas, calculadoras y herramientas internas a medida de tu negocio. Desde 3 semanas. Demo gratuita y presupuesto a medida.',
    short: 'Áreas de cliente, CRM, calculadoras, reservas: a medida de tu negocio.',
    lead: 'Herramientas web que ahorran horas: áreas de cliente, reservas, presupuestadores, paneles internos e integraciones con lo que ya usas.',
    summary:
      'Aplicaciones web a medida desde 3 semanas, con demo navegable antes de programar. Incluye diseño de interfaz, desarrollo, integraciones, despliegue y soporte. Presupuesto cerrado por fases.',
    time: 'desde 3 semanas',
    cta: 'Solicitar demo',
    includes: [
      { t: 'Análisis del proceso', d: 'Entendemos cómo trabajas hoy y qué hay que automatizar.' },
      { t: 'Prototipo navegable', d: 'Pruebas la aplicación antes de escribir una línea de código.' },
      { t: 'Desarrollo por fases', d: 'Entregas cada pocas semanas; usas la herramienta cuanto antes.' },
      { t: 'Integraciones', d: 'CRM, pagos, calendario, email, hojas de cálculo y APIs.' },
      { t: 'Usuarios y permisos', d: 'Acceso seguro para clientes y equipo.' },
      baseIncludes.responsive,
      baseIncludes.launch,
      baseIncludes.ownership,
    ],
    faq: [
      { q: '¿Qué tipo de aplicaciones hacéis?', a: 'Áreas de cliente, sistemas de reservas, calculadoras de presupuesto, paneles internos, pequeños CRM e integraciones.' },
      { q: '¿Cómo se presupuesta?', a: 'Por fases cerradas. Tras el prototipo sabes exactamente qué incluye cada fase y cuánto cuesta.' },
      { q: '¿Quién mantiene la aplicación?', a: 'Podemos mantenerla nosotros con un plan mensual, o entregarte todo para que la lleve tu equipo.' },
    ],
  },
  {
    slug: 'rediseno-web',
    num: '05',
    title: 'Rediseño web',
    h1: ['Rediseño web', 'sin perder Google'],
    metaTitle: 'Rediseño web sin perder posicionamiento',
    metaDescription:
      'Renovamos tu web antigua o lenta: nuevo diseño, más velocidad y más contactos, conservando tus posiciones en Google. Lista en 1–2 semanas.',
    short: 'Renovamos tu web, también las hechas con Kit Digital, sin perder posiciones en Google.',
    lead: 'Tu web actual, rápida, moderna y pensada para convertir. Conservamos lo que funciona y cuidamos las redirecciones para no perder posiciones.',
    summary:
      'Rediseño web en 1–2 semanas a partir de una auditoría gratuita. Incluye nuevo diseño, mejora de velocidad, SEO técnico, redirecciones 301 y analítica. Presupuesto a medida.',
    time: '1–2 semanas',
    cta: 'Solicitar auditoría',
    includes: [
      { t: 'Auditoría inicial', d: 'Velocidad, SEO, contenidos y por qué no llegan contactos.' },
      { t: 'Nuevo diseño', d: 'Moderno, claro y coherente con tu marca.' },
      { t: 'Migración segura', d: 'Redirecciones 301 y control de posiciones tras el cambio.' },
      { t: 'Más velocidad', d: 'Imágenes optimizadas y código ligero para cargar en un instante.' },
      baseIncludes.responsive,
      baseIncludes.forms,
      baseIncludes.analytics,
      baseIncludes.ownership,
    ],
    faq: [
      { q: '¿Perderé posiciones en Google?', a: 'No debería: mantenemos las URL importantes o las redirigimos con 301 y revisamos Search Console tras el lanzamiento.' },
      { q: '¿Podéis rediseñar una web del Kit Digital?', a: 'Sí, y además tenemos un programa específico: la rediseñamos sin coste inicial.' },
      { q: '¿Necesito cambiar de hosting?', a: 'No necesariamente. Te recomendamos la mejor opción, pero puedes quedarte donde estás.' },
    ],
  },
  {
    slug: 'seo-y-mantenimiento',
    num: '06',
    title: 'SEO y mantenimiento',
    h1: ['SEO y', 'mantenimiento'],
    metaTitle: 'SEO técnico y mantenimiento web mensual',
    metaDescription:
      'SEO técnico, velocidad, analítica, cambios, copias de seguridad y hosting en un plan mensual. Tu web siempre al día y visible en Google y en asistentes de IA.',
    short: 'SEO técnico, velocidad, analítica, cambios y hosting.',
    lead: 'Tu web al día, rápida y visible en Google y en asistentes de IA, sin que tengas que pensar en ello.',
    summary:
      'Plan mensual de SEO técnico y mantenimiento: actualizaciones, copias de seguridad, velocidad, cambios de contenido, informes de analítica y optimización para buscadores e IA. Presupuesto según el tamaño de la web.',
    time: 'mensual',
    cta: 'Consultar',
    includes: [
      { t: 'SEO técnico', d: 'Indexación, datos estructurados, velocidad y errores de Search Console.' },
      { t: 'Visibilidad en IA', d: 'Contenido claro y citable por ChatGPT, Perplexity o Google AI.' },
      { t: 'Ficha de Google', d: 'Optimización del perfil de empresa para búsquedas locales.' },
      { t: 'Cambios incluidos', d: 'Pequeñas actualizaciones de textos e imágenes cada mes.' },
      { t: 'Copias y seguridad', d: 'Backups, actualizaciones y vigilancia de caídas.' },
      { t: 'Informe mensual', d: 'Visitas, contactos y próximos pasos, en lenguaje claro.' },
    ],
    faq: [
      { q: '¿Hay permanencia?', a: 'No. Es un plan mensual que puedes cancelar cuando quieras.' },
      { q: '¿Trabajáis webs que no habéis hecho vosotros?', a: 'Sí, tras una revisión inicial para saber en qué estado está.' },
      { q: '¿Cuándo se notan los resultados de SEO?', a: 'Las mejoras técnicas se notan en semanas; el posicionamiento de contenidos, en unos meses.' },
    ],
  },
];

// La página de Kit Digital es especial (plantilla propia), pero aparece en listados.
export const KIT_DIGITAL_CARD = {
  slug: 'rescate-web-kit-digital',
  num: '07',
  title: 'Rescate web Kit Digital',
  short: '¿Tu web del Kit Digital no te convence? La rediseñamos sin coste inicial.',
  time: '1–2 semanas',
  cta: 'Auditar mi web gratis',
};

export const ALL_SERVICE_CARDS = [
  ...SERVICES.map((s) => ({ slug: s.slug, num: s.num, title: s.title, short: s.short, time: s.time, cta: s.cta })),
  KIT_DIGITAL_CARD,
];
