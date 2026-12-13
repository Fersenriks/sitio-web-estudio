// Solo para la vista previa en GitHub Pages: el sitio se sirve en /<repo>/,
// así que reescribimos los enlaces absolutos internos ("/contacto/") del HTML generado.
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const base = (process.env.BASE_PATH || '').replace(/\/$/, '');
if (!base) process.exit(0);

async function* walk(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) yield* walk(p);
    else if (p.endsWith('.html')) yield p;
  }
}

const esc = base.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const re = new RegExp(`(href|src|action|content)="/(?!/)(?!${esc.slice(1)}/)`, 'g');
let n = 0;
for await (const file of walk('dist')) {
  const html = await readFile(file, 'utf8');
  const out = html.replace(re, `$1="${base}/`);
  if (out !== html) { await writeFile(file, out); n++; }
}
console.log(`rebase-paths: ${n} archivos actualizados con base ${base}`);
