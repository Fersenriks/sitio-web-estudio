# Sitio web del estudio (Tesela, nombre de trabajo)

Web estática en [Astro](https://astro.build): español en la raíz e inglés en `/en/` (rutas y textos en `src/i18n.ts`, datos en `src/data/*.en.ts`), con `hreflang`. UK/RU se añadirían igual.

## Desarrollo

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # genera dist/
```

## Dónde cambiar cada cosa

| Qué | Archivo |
| --- | --- |
| Nombre, NIF, dirección, WhatsApp, Telegram, email | `src/config.ts` |
| Servicios (textos, plazos, FAQ) | `src/data/services.ts` |
| Portfolio, FAQ generales, pasos | `src/data/content.ts` |
| Colores y estilos | `src/styles/global.css` |
| Artículos del blog | panel `/admin/` o `src/pages/blog/*.md` (EN: `src/pages/en/blog/*.md`) |
| Textos legales | `src/pages/aviso-legal.astro`, `politica-de-*.astro` |

### Añadir un proyecto al portfolio
1. Copia el PDF a `public/portfolio/pdf/<nombre>.pdf`.
2. En `src/data/content.ts`, rellena título, tipo, descripción, `pdf: '/portfolio/pdf/<nombre>.pdf'`, `pages` y pon `ready: true`.

`public/portfolio/pdf/ejemplo.pdf` es solo un marcador para probar el visor.

## Panel del blog (`/admin/`)

[Sveltia CMS](https://github.com/sveltia/sveltia-cms) sin servidor ni base de datos: `public/admin/index.html` + `public/admin/config.yml`. Cada guardado es un commit en GitHub (rama en `backend.branch` del config) y el sitio se recompila solo.

- **Entrar:** abre `/admin/` → *Sign In Using Access Token* y pega un token de GitHub *fine-grained* (solo este repositorio, permiso *Contents: Read and write*). En el ordenador también vale *Work with Local Repository* (Chrome/Edge) sobre la copia local, y luego `git push`.
- **Entrar con GitHub (opcional, en Netlify):** crea una OAuth App en GitHub con callback `https://api.netlify.com/auth/done` y añádela en Netlify → *Access & security → OAuth → GitHub*.
- **Campos:** título, dirección (slug), título y descripción para Google, fechas, resumen, portada, borrador y texto. Las imágenes van a `public/img/blog/`.
- **Borradores** (`draft: true`): no salen en la lista ni en el sitemap y llevan `noindex`, pero la URL existe.
- **Traducciones:** en el artículo inglés, el campo «Versión en español» (`es:`) enlaza las dos versiones (selector de idioma y `hreflang`). No hace falta tocar `src/i18n.ts`.
- Los artículos nuevos usan `public/og.png` como imagen OG hasta que se ejecute `npm run og`.

## Despliegue

- **Netlify (producción):** conecta el repositorio; `netlify.toml` ya define build, cabeceras y redirecciones. Define `SITE_URL` con el dominio final. Los formularios usan Netlify Forms: activa las notificaciones por email en *Site settings → Forms*.
- **GitHub Pages (vista previa):** `.github/workflows/pages.yml` publica cada push a `main` en `https://<usuario>.github.io/sitio-web-estudio/` con `robots.txt` en *Disallow*. Los formularios no envían en Pages (solo funcionan en Netlify).

## SEO e IA
- Schema.org: `ProfessionalService`, `WebSite`, `Service` (sin precios), `FAQPage`, `BreadcrumbList`, `HowTo`, `BlogPosting`.
- `sitemap-index.xml` (con `lastmod` según el último commit de cada página), `robots.txt` (permite bots de IA), `llms.txt`.
- Imágenes Open Graph por página en `public/og/`. Si cambias títulos o añades páginas, regenéralas: `npm run build && npm run og && npm run build` (necesita Playwright con Chromium). Sin imagen propia se usa `public/og.png`.
- Artículos: `seoTitle` opcional en el frontmatter si el título es demasiado largo para Google (≤ 60 caracteres con la marca).
- Bloque «En resumen» en cada página clave.
