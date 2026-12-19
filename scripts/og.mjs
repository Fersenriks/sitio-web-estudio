// Genera las imágenes Open Graph (1200×630) de cada página a partir del HTML ya construido.
// Uso: npm run build && npm run og && npm run build   (las imágenes se guardan en public/og/ y se versionan)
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
const SKIP = /^\/$|^\/(en\/)?(gracias|thanks|aviso-legal|legal-notice|politica-de-[a-z]+|privacy-policy|cookie-policy)\/$|^\/404/;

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

function label(path) {
  const en = path.startsWith('/en/');
  if (/\/(servicios|services)\/./.test(path)) return en ? 'Service' : 'Servicio';
  if (/\/blog\/./.test(path)) return 'Blog';
  return en ? 'Web design studio' : 'Estudio de diseño web';
}

const page = (title, lbl, en) => `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:U;src:url(${font('unbounded', 'unbounded-latin-wght-normal.woff2')});font-weight:200 900}
@font-face{font-family:O;src:url(${font('onest', 'onest-latin-wght-normal.woff2')});font-weight:100 900}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;background:#141414;color:#f2f0ed;font-family:O;position:relative;overflow:hidden;padding:72px 80px;display:flex;flex-direction:column}
.g1{position:absolute;right:-260px;top:-300px;width:760px;height:760px;border-radius:50%;background:radial-gradient(circle,#b4621b 0,transparent 65%);opacity:.75}
.g2{position:absolute;left:-300px;bottom:-360px;width:760px;height:760px;border-radius:50%;background:radial-gradient(circle,#6b2a7a 0,transparent 65%);opacity:.8}
.brand{display:flex;align-items:center;gap:22px;font-family:U;font-weight:600;font-size:38px;position:relative}
.lbl{margin-top:auto;font-size:22px;letter-spacing:.14em;text-transform:uppercase;font-weight:600;background:linear-gradient(90deg,#ec4f8a,#f59a2f);-webkit-background-clip:text;color:transparent;position:relative}
h1{font-family:U;font-weight:600;letter-spacing:-.03em;line-height:1.12;margin-top:20px;position:relative;max-width:1040px}
.foot{margin-top:40px;font-size:24px;color:#a8a6a3;position:relative}
</style></head><body><div class="g1"></div><div class="g2"></div>
<div class="brand"><svg width="76" height="76" viewBox="0 0 64 64"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#EC4F8A"/><stop offset="1" stop-color="#F59A2F"/></linearGradient></defs><rect x="4" y="4" width="26" height="26" rx="6" fill="#F2F0ED"/><rect x="34" y="4" width="26" height="26" rx="13" fill="url(#g)"/><rect x="4" y="34" width="26" height="26" rx="6" fill="#F2F0ED"/><rect x="34" y="34" width="26" height="26" rx="6" fill="#F2F0ED"/></svg>tesela</div>
<p class="lbl">${esc(lbl)}</p><h1>${esc(title)}</h1>
<p class="foot">${en ? 'Free demo in 48 h · Tailored quote' : 'Demo gratis en 48 h · Presupuesto a medida'}</p>
</body></html>`;

await mkdir('public/og', { recursive: true });
const browser = await chromium.launch();
const tab = await browser.newPage({ viewport: { width: 1200, height: 630 } });
let n = 0;
for await (const file of walk('dist')) {
  const path = file.slice(4).replace(/index\.html$/, '').replace(/\\/g, '/');
  if (SKIP.test(path)) continue;
  const html = await readFile(file, 'utf8');
  if (/name="robots" content="noindex/.test(html)) continue;
  const h1 = decode((html.match(/property="og:title" content="([^"]*)"/) || [])[1] || '')
    .replace(/^Tesela — /, '').replace(/ \| Tesela$/, '');
  await tab.setContent(page(h1, label(path), path.startsWith('/en/')), { waitUntil: 'load' });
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
