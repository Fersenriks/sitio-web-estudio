// Genera las imágenes Open Graph (1200×630) de cada página a partir del HTML ya construido.
// Uso: npm run build && npm run og && npm run build   (las imágenes se guardan en public/og/ y se versionan)
// Solo algunos idiomas: npm run og -- en ru uk
// Requiere Playwright con Chromium instalado.
import { readdir, readFile, mkdir } from 'node:fs/promises';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
// Playwright puede estar instalado global (no es dependencia del proyecto).
const { chromium } = require('playwright');
// Las fuentes van en data: URL porque la página se carga con setContent (sin acceso a file://).
const font = (pkg, file) => 'data:font/woff2;base64,' + readFileSync(require.resolve(`@fontsource-variable/${pkg}/files/${file}`)).toString('base64');
const SKIP = /^\/$|\/(gracias|thanks|spasibo|diakuiemo|aviso-legal|legal-notice|pravovaya-informaciya|pravova-informatsiia|politica-de-[a-z]+|privacy-policy|cookie-policy|politika-[a-z]+|polityka-[a-z]+)\/$|^\/404/;

async function* walk(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) yield* walk(p);
    else if (e.name === 'index.html') yield p;
  }
}

const decode = (s) => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
export const ogName = (path) => (path.replace(/^\/|\/$/g, '').replace(/\//g, '--') || 'home') + '.jpg';

const TEXTS = {
  es: { service: 'Servicio', blog: 'Blog', studio: 'Estudio de diseño web', foot: 'Demo gratis en 48 h · Presupuesto a medida' },
  en: { service: 'Service', blog: 'Blog', studio: 'Web design studio', foot: 'Free demo in 48 h · Tailored quote' },
  ru: { service: 'Услуга', blog: 'Блог', studio: 'Студия веб-дизайна', foot: 'Бесплатное демо за 48 часов · Точная цена до начала работы' },
  uk: { service: 'Послуга', blog: 'Блог', studio: 'Студія вебдизайну', foot: 'Безкоштовне демо за 48 годин · Точна ціна до початку роботи' },
};
const langOf = (path) => path.match(/^\/(en|ru|uk)\//)?.[1] ?? 'es';
const only = process.argv.slice(2);

function label(path) {
  const t = TEXTS[langOf(path)];
  if (/\/(servicios|services|uslugi|posluhy)\/./.test(path)) return t.service;
  if (/\/blog\/./.test(path)) return t.blog;
  return t.studio;
}

// Colores y logotipo del brandbook «acero y cian» (src/styles/v5.css). El cirílico va en Libre Franklin.
const page = (title, lbl, foot, lang) => `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><style>
@font-face{font-family:P;src:url(${font('public-sans', 'public-sans-latin-wght-normal.woff2')});font-weight:100 900}
@font-face{font-family:F;src:url(${font('libre-franklin', 'libre-franklin-cyrillic-wght-normal.woff2')});font-weight:100 900}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;background:#0e2233;color:#fff;font-family:P,F;padding:72px 80px;display:flex;flex-direction:column}
.brand{display:flex;align-items:center;gap:20px;font-weight:700;font-size:46px;letter-spacing:-.03em}
.lbl{margin-top:auto;font-size:26px;font-weight:600;color:#2fd3f0}
h1{font-weight:700;letter-spacing:-.025em;line-height:1.08;margin-top:18px;max-width:1040px;text-wrap:balance}
h1:lang(uk){letter-spacing:0}
.foot{margin-top:36px;font-size:25px;color:#afc0cf}
</style></head><body>
<div class="brand"><svg width="38" height="51" viewBox="0 0 30 40.5" fill="#fff"><path d="M0 0h9v9H0zM10.5 0h9v9h-9zM0 10.5h9v9H0zM0 21h9v9H0zM10.5 21h9v9h-9zM0 31.5h9v9H0z"/><path fill="#2fd3f0" d="M21 0h9v9h-9z"/></svg>faenaweb</div>
<p class="lbl">${esc(lbl)}</p><h1>${esc(title)}</h1>
<p class="foot">${esc(foot)}</p>
</body></html>`;

await mkdir('public/og', { recursive: true });
const browser = await chromium.launch();
const tab = await browser.newPage({ viewport: { width: 1200, height: 630 } });
let n = 0;
for await (const file of walk('dist')) {
  const path = file.slice(4).replace(/index\.html$/, '').replace(/\\/g, '/');
  if (SKIP.test(path) || (only.length && !only.includes(langOf(path)))) continue;
  const html = await readFile(file, 'utf8');
  if (/name="robots" content="noindex/.test(html)) continue;
  const h1 = decode((html.match(/property="og:title" content="([^"]*)"/) || [])[1] || '')
    .replace(/^Faenaweb — /, '').replace(/ \| Faenaweb$/, '');
  await tab.setContent(page(h1, label(path), TEXTS[langOf(path)].foot, langOf(path)), { waitUntil: 'load' });
  await tab.evaluate(async () => {
    await document.fonts.ready;
    const h = document.querySelector('h1');
    let size = 76;
    h.style.fontSize = size + 'px';
    while (h.scrollHeight > 290 && size > 40) { size -= 4; h.style.fontSize = size + 'px'; }
  });
  await tab.screenshot({ path: join('public/og', ogName(path)), type: 'jpeg', quality: 86 });
  n++;
}
await browser.close();
console.log(`og: ${n} imágenes en public/og/`);
