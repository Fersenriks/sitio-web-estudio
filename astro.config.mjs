// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync } from 'node:fs';

// URL final del sitio. Cámbiala (o define SITE_URL en Netlify) cuando haya dominio.
const SITE = process.env.SITE_URL || 'https://tesela.netlify.app';
// Para la vista previa en GitHub Pages el sitio vive en un subdirectorio (BASE_PATH=/sitio-web-estudio).
const BASE = process.env.BASE_PATH || '/';
const BROWSERS = ['safari14', 'ios14', 'chrome87', 'firefox78', 'edge88'];

// lastmod del sitemap: fecha del último commit que tocó el archivo fuente de cada página.
const gitDate = (files) => {
  try {
    const out = execFileSync('git', ['log', '-1', '--format=%cI', '--', ...files], { encoding: 'utf8' }).trim();
    return out ? new Date(out) : undefined;
  } catch {
    return undefined;
  }
};
const sourcesOf = (path) => {
  const p = path.replace(/^\/|\/$/g, '');
  let page = [`src/pages/${p}.astro`, `src/pages/${p}.md`, `src/pages/${p ? p + '/' : ''}index.astro`].find(existsSync);
  const data = [];
  if (!page && p.includes('/')) {
    page = `src/pages/${p.replace(/[^/]+$/, '[slug]')}.astro`;
    const lang = p.match(/^(en|ru|uk)\//)?.[1];
    data.push(`src/data/services${lang ? '.' + lang : ''}.ts`, 'src/data/oficios.ts');
  }
  if (!page || !existsSync(page)) return [];
  // Las páginas solo eligen la plantilla: el contenido está en src/views/ y src/data/pages/.
  const view = readFileSync(page, 'utf8').match(/views\/(\w+)\.astro/)?.[1];
  if (view) data.push(`src/views/${view}.astro`, `src/data/pages/${view}.ts`);
  return [page, ...data];
};

// Borradores del blog (draft: true en el artículo): fuera del sitemap.
const drafts = ['src/pages/blog', 'src/pages/en/blog', 'src/pages/ru/blog', 'src/pages/uk/blog'].flatMap((dir) =>
  readdirSync(dir)
    .filter((f) => f.endsWith('.md') && /^draft:\s*true\s*$/m.test(readFileSync(`${dir}/${f}`, 'utf8')))
    .map((f) => `${dir.replace('src/pages', '')}/${f.replace(/\.md$/, '')}/`),
);

export default defineConfig({
  site: SITE,
  base: BASE,
  trailingSlash: 'always',
  build: { format: 'directory' },
  // Navegadores objetivo del CSS/JS final. Sin esto el minificador convierte `max-width` en la sintaxis
  // de rangos `(width<=980px)` (Safari 16.4+) y quita `-webkit-text-size-adjust`: en iPhones con iOS
  // más antiguo o en navegadores internos (Telegram, Instagram) se ignoraban todas las versiones móviles.
  vite: { build: { target: BROWSERS, cssTarget: BROWSERS } },
  integrations: [
    sitemap({
      filter: (page) => !/\/(gracias|thanks|spasibo|diakuiemo|404|admin)\/?$/.test(page) && !drafts.some((d) => page.endsWith(d)),
      serialize(item) {
        const files = sourcesOf(new URL(item.url).pathname.slice(BASE.replace(/\/$/, '').length));
        const date = files.length ? gitDate(files) : undefined;
        return date ? { ...item, lastmod: date.toISOString() } : item;
      },
    }),
  ],
});
