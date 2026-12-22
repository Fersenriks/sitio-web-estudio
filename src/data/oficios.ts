// Webs por oficio: cada entrada crea una sección en la portada y una página propia en /servicios/ (en los 4 idiomas).
// Para añadir un oficio: 1) su diseño en PROJECTS (content*.ts), 2) capturas en src/assets/oficios/,
// 3) una entrada en OFICIOS con los 4 idiomas, 4) su fila en ROUTES (src/i18n.ts).
import type { ImageMetadata } from 'astro';
import type { Lang } from '../i18n';
import type { Faq } from './services';
import fontEscritorio from '../assets/oficios/fontaneros-escritorio.jpg';
import fontAverias from '../assets/oficios/fontaneros-averias.jpg';
import fontFugas from '../assets/oficios/fontaneros-fugas.jpg';
import fontMovil from '../assets/oficios/fontaneros-movil.jpg';

type Item = { t: string; d: string };

export type OficioTexts = {
  slug: string; // último tramo de la URL en este idioma
  name: string; // nombre corto: migas, enlaces
  trade: string; // se rellena en el formulario de la portada
  deskAlt: string;
  phoneAlt: string;
  // Sección de la portada
  home: { title: string; p1: string; p2: string; checks: string[]; cta: string; page: string };
  design: string; // enlace al diseño en el portfolio
  disclaimer: string;
  // Página propia
  metaTitle: string;
  metaDescription: string;
  h1: string;
  lead: string;
  summary: string;
  time: string;
  example: { title: string; text: string; shots: { alt: string; cap: string }[] };
  includes: { title: string; items: Item[] };
  search: { title: string; text: string; head: [string, string]; rows: [string, string][]; note: string };
  zones: { title: string; text: string }; // la lista de zonas sale de ZONES
  faqTitle: string;
  faq: Faq[];
};

export type Oficio = {
  id: string;
  project: string; // slug en PROJECTS
  desk: ImageMetadata;
  phone: ImageMetadata;
  shots: ImageMetadata[]; // en el mismo orden que example.shots
  texts: Record<Lang, OficioTexts>;
};

export const OFICIOS: Oficio[] = [
  {
    id: 'fontaneros',
    project: 'fontaneros-valencia',
    desk: fontEscritorio,
    phone: fontMovil,
    shots: [fontAverias, fontFugas],
    texts: {
      es: {
        slug: 'web-para-fontaneros',
        name: 'Web para fontaneros',
        trade: 'Fontanería',
        deskAlt: 'Web de un fontanero de urgencias en Valencia en el ordenador, con botón para llamar',
        phoneAlt: 'La misma web de fontanería en el móvil, con los botones de llamar y WhatsApp fijos abajo',
        home: {
          title: 'Webs para fontaneros en Valencia',
          p1: 'Quien tiene una fuga busca «fontanero urgente» en el móvil y llama a uno de los primeros que le da confianza. Tu web tiene que ponérselo fácil.',
          p2: 'En este ejemplo el teléfono está siempre a la vista, cada avería lleva un precio orientativo y se ve cuánto tardas en llegar a Benimaclet, Mislata o Torrent.',
          checks: ['Botón de llamar fijo en el móvil', 'Una página por servicio: fugas, desatascos, termos', 'Barrios y pueblos donde trabajas'],
          cta: 'Pedir demo para fontanería',
          page: 'Qué incluye una web para fontaneros',
        },
        design: 'Ver el diseño completo',
        disclaimer: '«Clau de Pas» es un concepto de diseño nuestro, no un cliente real.',
        metaTitle: 'Diseño web para fontaneros en Valencia',
        metaDescription: 'Páginas web para fontaneros en Valencia: botón de llamar, urgencias, precios orientativos y una página por servicio. Demo gratis en 48 h y precio cerrado.',
        h1: 'Diseño web para fontaneros en Valencia',
        lead: 'Una web para que te llamen cuando hay una avería y para que te pidan presupuesto cuando no la hay. La diseñamos, escribimos los textos y la publicamos con tu dominio.',
        summary: 'hacemos páginas web para fontaneros autónomos y empresas de fontanería en Valencia y provincia. Incluyen botón de llamar y WhatsApp, páginas de fugas, desatascos y termos, zonas de trabajo y ficha de Google. Demo gratis en 48 h, web lista en 1–2 semanas y precio cerrado antes de empezar.',
        time: '1–2 semanas',
        example: {
          title: 'Un ejemplo: web de fontanería de urgencia',
          text: 'Tres páginas pensadas para alguien con el suelo mojado y el móvil en la mano. Es un concepto nuestro; la tuya llevará tus servicios, tus precios y tus fotos.',
          shots: [
            { alt: 'Lista de averías con precio orientativo: pierde agua, no traga, no hay agua caliente', cap: 'El cliente elige su avería y ve un precio orientativo antes de llamar.' },
            { alt: 'Página de localización de fugas de agua, con una prueba del contador en tres pasos', cap: 'La página de fugas explica cómo comprobar el contador y cómo se busca la fuga.' },
          ],
        },
        includes: {
          title: 'Qué lleva una web de fontanero',
          items: [
            { t: 'Llamada con un toque', d: 'Teléfono y WhatsApp fijos en el móvil. El cliente puede mandarte un vídeo de la avería.' },
            { t: 'Urgencias claras', d: 'Tu horario, si sales de noche y qué recargo tiene. Así no hay sorpresas al llegar.' },
            { t: 'Página para cada servicio', d: 'Fugas, desatascos, termos, cisternas o cambio de tuberías, cada uno con su explicación.' },
            { t: 'Precios orientativos', d: 'Solo si quieres. Una horquilla ahorra llamadas de gente que únicamente compara.' },
            { t: 'Tus trabajos', d: 'Fotos de antes y después. Te decimos cómo hacerlas con el móvil.' },
            { t: 'Zonas donde trabajas', d: 'Barrios y municipios escritos en la web, sin crear páginas repetidas para cada pueblo.' },
          ],
        },
        search: {
          title: 'Cómo te encuentran en Google y en ChatGPT',
          text: 'Cada búsqueda necesita una respuesta clara en tu web. Estas son las que preparamos primero para un fontanero en Valencia.',
          head: ['Lo que busca el cliente', 'Lo que encuentra en tu web'],
          rows: [
            ['fontanero urgente Valencia', 'Portada con teléfono, horario de urgencias y zonas'],
            ['localizar fuga de agua', 'Página de fugas: señales, cómo la buscas y desde cuánto'],
            ['desatascos Valencia', 'Página de desatascos con los casos que atiendes'],
            ['cambiar termo eléctrico', 'Página de termos: marcas, plazos y retirada del antiguo'],
            ['fontanero en Mislata, Torrent, Paterna…', 'Zonas de trabajo y ficha de Google con tu área de servicio'],
          ],
          note: 'Nadie puede garantizarte el primer puesto. Sí dejamos la web preparada: textos propios, datos estructurados, buena velocidad y ficha de Google enlazada.',
        },
        zones: { title: 'Dónde trabajamos', text: 'Hacemos webs para fontaneros de toda la provincia de Valencia y, en remoto, del resto de España:' },
        faqTitle: 'Preguntas de fontaneros',
        faq: [
          { q: '¿Cuánto cuesta una web para un fontanero?', a: 'Depende de cuántos servicios quieras explicar y de si ya tienes fotos y textos. Te damos un precio cerrado después de ver la demo, antes de empezar.' },
          { q: 'Ya tengo clientes por el boca a boca. ¿Para qué quiero una web?', a: 'Quien recibe tu nombre suele buscarte antes de llamar. En la web ve qué haces, dónde trabajas y cómo contactarte. También te sirve para que te encuentre gente que no te conoce.' },
          { q: '¿Tengo que publicar mis precios?', a: 'No. Puedes poner una horquilla, solo el precio de la salida o nada. Lo decides tú y se puede cambiar después.' },
          { q: 'Trabajo solo y no siempre cojo el teléfono. ¿Qué hacemos?', a: 'Ponemos WhatsApp y un formulario con fotos, para que el cliente deje el aviso y tú contestes al terminar. También indicamos tu horario.' },
          { q: '¿Saldré el primero al buscar «fontanero Valencia»?', a: 'No podemos prometerlo: es una búsqueda con mucha competencia. Empezamos por búsquedas más concretas, como un servicio en tu zona, y por tu ficha de Google.' },
          { q: '¿Qué necesitáis de mí?', a: 'Una llamada de 10 minutos, tus servicios, tus zonas y fotos de trabajos si las tienes. Los textos los escribimos nosotros.' },
        ],
      },
      en: {
        slug: 'websites-for-plumbers',
        name: 'Websites for plumbers',
        trade: 'Plumbing',
        deskAlt: 'Website of an emergency plumber in Valencia on a computer, with a call button',
        phoneAlt: 'The same plumbing website on a phone, with call and WhatsApp buttons fixed at the bottom',
        home: {
          title: 'Websites for plumbers in Valencia',
          p1: 'Someone with a leak searches for “emergency plumber” on their phone and calls one of the first they trust. Your website has to make that easy.',
          p2: 'In this example the phone number is always in view, each problem has a guide price, and people can see how long you take to reach Benimaclet, Mislata or Torrent.',
          checks: ['Call button always visible on mobile', 'One page per service: leaks, drains, water heaters', 'The neighbourhoods and towns you cover'],
          cta: 'Get a plumbing demo',
          page: 'What a plumber’s website includes',
        },
        design: 'See the full design',
        disclaimer: '“Clau de Pas” is our own design concept, not a real client.',
        metaTitle: 'Web design for plumbers in Valencia',
        metaDescription: 'Websites for plumbers in Valencia: call button, emergencies, guide prices and a page for each service. Free demo in 48 hours and a fixed price.',
        h1: 'Web design for plumbers in Valencia',
        lead: 'A website that gets you calls when something breaks and quote requests when nothing has. We design it, write the text and publish it on your own domain.',
        summary: 'we build websites for self-employed plumbers and plumbing companies in Valencia and the province. They include call and WhatsApp buttons, pages for leaks, drains and water heaters, the areas you cover and a Google Business Profile. Free demo in 48 hours, website ready in 1–2 weeks and a fixed price before we start.',
        time: '1–2 weeks',
        example: {
          title: 'An example: an emergency plumber’s website',
          text: 'Three pages designed for someone with a wet floor and a phone in their hand. It is our own concept; yours will have your services, your prices and your photos.',
          shots: [
            { alt: 'List of plumbing problems with guide prices: leaking, blocked, no hot water', cap: 'Customers pick their problem and see a guide price before they call.' },
            { alt: 'Leak detection page with a three-step water meter test', cap: 'The leaks page explains how to check the meter and how a leak is found.' },
          ],
        },
        includes: {
          title: 'What goes into a plumber’s website',
          items: [
            { t: 'One-tap calls', d: 'Phone and WhatsApp stay on screen on mobile. Customers can send you a video of the problem.' },
            { t: 'Clear emergency terms', d: 'Your hours, whether you go out at night and what it costs extra. No surprises at the door.' },
            { t: 'A page for each service', d: 'Leaks, drains, water heaters, cisterns or pipe replacement, each properly explained.' },
            { t: 'Guide prices', d: 'Only if you want them. A price range saves you calls from people who are just comparing.' },
            { t: 'Your work', d: 'Before and after photos. We show you how to take them with your phone.' },
            { t: 'Areas you cover', d: 'Neighbourhoods and towns written on the site, without copying the same page for each one.' },
          ],
        },
        search: {
          title: 'How people find you on Google and ChatGPT',
          text: 'Every search needs a clear answer on your website. These are the ones we prepare first for a plumber in Valencia. Most customers search in Spanish.',
          head: ['What the customer searches', 'What they find on your website'],
          rows: [
            ['fontanero urgente Valencia (emergency plumber)', 'Home page with phone, emergency hours and areas'],
            ['localizar fuga de agua (find a water leak)', 'Leaks page: signs, how you find it and starting price'],
            ['desatascos Valencia (drain unblocking)', 'Drains page with the jobs you take on'],
            ['English-speaking plumber Valencia', 'English version of your website'],
            ['fontanero en Mislata, Torrent, Paterna…', 'Areas covered and a Google profile with your service area'],
          ],
          note: 'Nobody can guarantee you first place. What we do is prepare the website: original text, structured data, good speed and a linked Google profile.',
        },
        zones: { title: 'Where we work', text: 'We build websites for plumbers across the province of Valencia and, remotely, the rest of Spain:' },
        faqTitle: 'Questions from plumbers',
        faq: [
          { q: 'How much does a website for a plumber cost?', a: 'It depends on how many services you want to explain and whether you already have photos and text. We give you a fixed price after you see the demo, before we start.' },
          { q: 'I get clients by word of mouth. Why would I need a website?', a: 'People who are given your name usually look you up before calling. On the website they see what you do, where you work and how to reach you. It also helps people who do not know you to find you.' },
          { q: 'Do I have to publish my prices?', a: 'No. You can show a range, just the call-out fee, or nothing. You decide, and it can be changed later.' },
          { q: 'I work alone and cannot always answer the phone. What then?', a: 'We add WhatsApp and a form with photos, so the customer leaves a message and you reply when you finish the job. We also show your hours.' },
          { q: 'Will I be first for “fontanero Valencia”?', a: 'We cannot promise that: it is a very competitive search. We start with more specific searches, such as one service in your area, and with your Google profile.' },
          { q: 'What do you need from me?', a: 'A 10-minute call, your services, your areas and photos of your work if you have them. We write the text.' },
        ],
      },
      ru: {
        slug: 'sajt-dlya-santehnika',
        name: 'Сайт для сантехника',
        trade: 'Сантехника',
        deskAlt: 'Сайт аварийного сантехника в Валенсии на компьютере, с кнопкой звонка',
        phoneAlt: 'Тот же сайт сантехника на телефоне, кнопки звонка и WhatsApp закреплены внизу',
        home: {
          title: 'Сайты для сантехников в Валенсии',
          p1: 'Когда дома течёт вода, человек ищет в телефоне «fontanero urgente» и звонит одному из первых, кому поверил. Сайт должен упростить ему этот звонок.',
          p2: 'В этом примере телефон всегда на виду, у каждой поломки есть примерная цена, и видно, за сколько вы доедете до Бенимаклета, Мислаты или Торрента.',
          checks: ['Кнопка звонка всегда на экране телефона', 'Отдельная страница для каждой услуги: протечки, засоры, бойлеры', 'Районы и города, где вы работаете'],
          cta: 'Демо для сантехника',
          page: 'Что входит в сайт для сантехника',
        },
        design: 'Посмотреть весь макет',
        disclaimer: '«Clau de Pas» — наш дизайн-концепт, а не реальный клиент.',
        metaTitle: 'Сайт для сантехника в Валенсии',
        metaDescription: 'Создаём сайты для сантехников в Валенсии: кнопка звонка, срочный вызов, примерные цены, страница для каждой услуги. Бесплатное демо за 48 часов.',
        h1: 'Создание сайтов для сантехников в Валенсии',
        lead: 'Сайт, с которого вам звонят при аварии и просят расчёт, когда спешки нет. Мы делаем дизайн, пишем тексты на испанском и русском и публикуем сайт на вашем домене.',
        summary: 'делаем сайты для частных сантехников и сантехнических компаний в Валенсии и провинции. В них есть кнопки звонка и WhatsApp, страницы о протечках, засорах и бойлерах, районы работы и профиль в Google. Бесплатное демо за 48 часов, готовый сайт за 1–2 недели, точная цена до начала работы.',
        time: '1–2 недели',
        example: {
          title: 'Пример: сайт аварийного сантехника',
          text: 'Три страницы для человека, у которого мокрый пол и телефон в руке. Это наш концепт; на вашем сайте будут ваши услуги, цены и фотографии.',
          shots: [
            { alt: 'Список поломок с примерной ценой: течёт, засор, нет горячей воды', cap: 'Клиент выбирает поломку и видит примерную цену ещё до звонка.' },
            { alt: 'Страница поиска протечек с проверкой счётчика в три шага', cap: 'Страница о протечках объясняет, как проверить счётчик и как ищут утечку.' },
          ],
        },
        includes: {
          title: 'Что есть на сайте сантехника',
          items: [
            { t: 'Звонок в одно касание', d: 'Телефон и WhatsApp всегда на экране. Клиент может прислать видео поломки.' },
            { t: 'Понятные условия срочного вызова', d: 'Часы работы, выезжаете ли ночью и какая доплата. Без сюрпризов на месте.' },
            { t: 'Страница для каждой услуги', d: 'Протечки, засоры, бойлеры, бачки, замена труб: каждая с нормальным объяснением.' },
            { t: 'Примерные цены', d: 'Только если хотите. Диапазон цен избавит от звонков тех, кто просто сравнивает.' },
            { t: 'Ваши работы', d: 'Фото до и после. Подскажем, как снять их на телефон.' },
            { t: 'Где вы работаете', d: 'Районы и города указаны на сайте, без одинаковых страниц под каждый город.' },
          ],
        },
        search: {
          title: 'Как вас найдут в Google и ChatGPT',
          text: 'На каждый запрос на сайте должен быть понятный ответ. Вот что мы готовим для сантехника в Валенсии в первую очередь. Большинство клиентов ищет на испанском.',
          head: ['Что ищет клиент', 'Что он находит на сайте'],
          rows: [
            ['fontanero urgente Valencia (срочный сантехник)', 'Главная с телефоном, часами срочного вызова и районами'],
            ['localizar fuga de agua (найти протечку)', 'Страница о протечках: признаки, как ищете, цена «от»'],
            ['desatascos Valencia (прочистка засоров)', 'Страница о засорах: с чем вы работаете'],
            ['сантехник Валенсия', 'Русская версия вашего сайта'],
            ['fontanero en Mislata, Torrent, Paterna…', 'Районы работы и профиль Google с зоной выезда'],
          ],
          note: 'Первое место не может гарантировать никто. Мы готовим сайт к поиску: свои тексты, структурированные данные, хорошая скорость и связанный профиль Google.',
        },
        zones: { title: 'Где мы работаем', text: 'Делаем сайты для сантехников по всей провинции Валенсия и удалённо по остальной Испании:' },
        faqTitle: 'Вопросы сантехников',
        faq: [
          { q: 'Сколько стоит сайт для сантехника?', a: 'Зависит от того, сколько услуг нужно описать и есть ли у вас фото и тексты. Точную цену назовём после демо, до начала работы.' },
          { q: 'Ко мне приходят по рекомендациям. Зачем мне сайт?', a: 'Тот, кому вас посоветовали, обычно ищет вас в интернете до звонка. На сайте он видит, что вы делаете, где работаете и как с вами связаться. А ещё вас смогут найти те, кто о вас не слышал.' },
          { q: 'Обязательно ли показывать цены?', a: 'Нет. Можно указать диапазон, только стоимость выезда или ничего. Решаете вы, и это легко поменять.' },
          { q: 'Я работаю один и не всегда беру трубку. Что делать?', a: 'Добавим WhatsApp и форму с фотографиями: клиент оставит заявку, а вы ответите, когда освободитесь. Часы работы тоже укажем.' },
          { q: 'Буду ли я первым по запросу «fontanero Valencia»?', a: 'Обещать этого не можем: по этому запросу большая конкуренция. Начинаем с более точных запросов, например одной услуги в вашем районе, и с профиля Google.' },
          { q: 'Я плохо говорю по-испански. Это проблема?', a: 'Нет. С вами общаемся на русском или украинском, а тексты для испанских клиентов пишем сами.' },
        ],
      },
      uk: {
        slug: 'sait-dlia-santekhnika',
        name: 'Сайт для сантехніка',
        trade: 'Сантехніка',
        deskAlt: 'Сайт аварійного сантехніка у Валенсії на комп’ютері, з кнопкою дзвінка',
        phoneAlt: 'Той самий сайт сантехніка на телефоні, кнопки дзвінка та WhatsApp закріплені внизу',
        home: {
          title: 'Сайти для сантехніків у Валенсії',
          p1: 'Коли вдома тече вода, людина шукає в телефоні «fontanero urgente» і дзвонить одному з перших, кому повірила. Сайт має спростити їй цей дзвінок.',
          p2: 'У цьому прикладі телефон завжди на видноті, для кожної поломки є орієнтовна ціна, і видно, за скільки ви доїдете до Бенімаклета, Міслати чи Торрента.',
          checks: ['Кнопка дзвінка завжди на екрані телефону', 'Окрема сторінка для кожної послуги: протікання, засмічення, бойлери', 'Райони та міста, де ви працюєте'],
          cta: 'Демо для сантехніка',
          page: 'Що входить у сайт для сантехніка',
        },
        design: 'Переглянути весь макет',
        disclaimer: '«Clau de Pas» — наш дизайн-концепт, а не реальний клієнт.',
        metaTitle: 'Сайт для сантехніка у Валенсії',
        metaDescription: 'Створюємо сайти для сантехніків у Валенсії: кнопка дзвінка, терміновий виклик, орієнтовні ціни, сторінка для кожної послуги. Безкоштовне демо за 48 годин.',
        h1: 'Створення сайтів для сантехніків у Валенсії',
        lead: 'Сайт, з якого вам дзвонять під час аварії та просять розрахунок, коли поспіху немає. Ми робимо дизайн, пишемо тексти іспанською та українською й публікуємо сайт на вашому домені.',
        summary: 'робимо сайти для приватних сантехніків і сантехнічних компаній у Валенсії та провінції. У них є кнопки дзвінка та WhatsApp, сторінки про протікання, засмічення й бойлери, райони роботи та профіль у Google. Безкоштовне демо за 48 годин, готовий сайт за 1–2 тижні, точна ціна до початку роботи.',
        time: '1–2 тижні',
        example: {
          title: 'Приклад: сайт аварійного сантехніка',
          text: 'Три сторінки для людини, у якої мокра підлога й телефон у руці. Це наш концепт; на вашому сайті будуть ваші послуги, ціни та фотографії.',
          shots: [
            { alt: 'Перелік поломок з орієнтовною ціною: тече, засмічення, немає гарячої води', cap: 'Клієнт обирає поломку й бачить орієнтовну ціну ще до дзвінка.' },
            { alt: 'Сторінка пошуку протікань із перевіркою лічильника у три кроки', cap: 'Сторінка про протікання пояснює, як перевірити лічильник і як шукають витік.' },
          ],
        },
        includes: {
          title: 'Що є на сайті сантехніка',
          items: [
            { t: 'Дзвінок одним дотиком', d: 'Телефон і WhatsApp завжди на екрані. Клієнт може надіслати відео поломки.' },
            { t: 'Зрозумілі умови термінового виклику', d: 'Години роботи, чи виїжджаєте вночі та яка доплата. Без сюрпризів на місці.' },
            { t: 'Сторінка для кожної послуги', d: 'Протікання, засмічення, бойлери, бачки, заміна труб: кожна з нормальним поясненням.' },
            { t: 'Орієнтовні ціни', d: 'Лише якщо хочете. Діапазон цін позбавить дзвінків від тих, хто просто порівнює.' },
            { t: 'Ваші роботи', d: 'Фото до та після. Підкажемо, як зняти їх на телефон.' },
            { t: 'Де ви працюєте', d: 'Райони та міста вказані на сайті, без однакових сторінок під кожне місто.' },
          ],
        },
        search: {
          title: 'Як вас знайдуть у Google і ChatGPT',
          text: 'На кожен запит на сайті має бути зрозуміла відповідь. Ось що ми готуємо для сантехніка у Валенсії насамперед. Більшість клієнтів шукає іспанською.',
          head: ['Що шукає клієнт', 'Що він знаходить на сайті'],
          rows: [
            ['fontanero urgente Valencia (терміновий сантехнік)', 'Головна з телефоном, годинами термінового виклику та районами'],
            ['localizar fuga de agua (знайти протікання)', 'Сторінка про протікання: ознаки, як шукаєте, ціна «від»'],
            ['desatascos Valencia (прочищення засмічень)', 'Сторінка про засмічення: з чим ви працюєте'],
            ['сантехнік Валенсія', 'Українська версія вашого сайту'],
            ['fontanero en Mislata, Torrent, Paterna…', 'Райони роботи та профіль Google із зоною виїзду'],
          ],
          note: 'Перше місце не може гарантувати ніхто. Ми готуємо сайт до пошуку: власні тексти, структуровані дані, добра швидкість і пов’язаний профіль Google.',
        },
        zones: { title: 'Де ми працюємо', text: 'Робимо сайти для сантехніків по всій провінції Валенсія та віддалено по решті Іспанії:' },
        faqTitle: 'Запитання сантехніків',
        faq: [
          { q: 'Скільки коштує сайт для сантехніка?', a: 'Залежить від того, скільки послуг треба описати та чи є у вас фото й тексти. Точну ціну назвемо після демо, до початку роботи.' },
          { q: 'До мене приходять за рекомендаціями. Навіщо мені сайт?', a: 'Той, кому вас порадили, зазвичай шукає вас в інтернеті до дзвінка. На сайті він бачить, що ви робите, де працюєте та як з вами зв’язатися. А ще вас зможуть знайти ті, хто про вас не чув.' },
          { q: 'Чи обов’язково показувати ціни?', a: 'Ні. Можна вказати діапазон, лише вартість виїзду або нічого. Вирішуєте ви, і це легко змінити.' },
          { q: 'Я працюю сам і не завжди беру слухавку. Що робити?', a: 'Додамо WhatsApp і форму з фотографіями: клієнт залишить заявку, а ви відповісте, коли звільнитеся. Години роботи теж укажемо.' },
          { q: 'Чи буду я першим за запитом «fontanero Valencia»?', a: 'Обіцяти цього не можемо: за цим запитом велика конкуренція. Починаємо з точніших запитів, наприклад однієї послуги у вашому районі, і з профілю Google.' },
          { q: 'Я погано говорю іспанською. Це проблема?', a: 'Ні. З вами спілкуємося українською або російською, а тексти для іспанських клієнтів пишемо самі.' },
        ],
      },
    },
  },
];

// Páginas por oficio para getStaticPaths de [slug].astro (una por idioma)
export const oficioPaths = (lang: Lang) => OFICIOS.map((o) => ({ params: { slug: o.texts[lang].slug }, props: { o } }));
