// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// URL final del sitio. Cámbiala (o define SITE_URL en Netlify) cuando haya dominio.
const SITE = process.env.SITE_URL || 'https://tesela.netlify.app';
// Para la vista previa en GitHub Pages el sitio vive en un subdirectorio (BASE_PATH=/sitio-web-estudio).
const BASE = process.env.BASE_PATH || '/';

export default defineConfig({
  site: SITE,
  base: BASE,
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [
    sitemap({
      filter: (page) => !/\/(gracias|404)\/?$/.test(page),
      // Cuando existan /en/, /uk/, /ru/ se añade aquí la config i18n para hreflang.
    }),
  ],
});
