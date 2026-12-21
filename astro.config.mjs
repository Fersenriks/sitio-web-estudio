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
  const direct = [`src/pages/${p}.astro`, `src/pages/${p}.md`, `src/pages/${p ? p + '/' : ''}index.astro`].filter(existsSync);
  if (direct.length) return direct;
  if (/^servicios\//.test(p)) return ['src/pages/servicios/[slug].astro', 'src/data/services.ts'];
  if (/^en\/services\//.test(p)) return ['src/pages/en/services/[slug].astro', 'src/data/services.en.ts'];
  return [];
};

// Borradores del blog (draft: true en el artículo): fuera del sitemap.
const drafts = ['src/pages/blog', 'src/pages/en/blog'].flatMap((dir) =>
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
      filter: (page) => !/\/(gracias|thanks|404|admin)\/?$/.test(page) && !drafts.some((d) => page.endsWith(d)),
      serialize(item) {
        const files = sourcesOf(new URL(item.url).pathname.slice(BASE.replace(/\/$/, '').length));
        const date = files.length ? gitDate(files) : undefined;
        return date ? { ...item, lastmod: date.toISOString() } : item;
      },
      // Cuando existan /en/, /uk/, /ru/ se añade aquí la config i18n para hreflang.
    }),
  ],
});
