// Prefija rutas internas con la base del sitio (vacía en Netlify, /<repo> en GitHub Pages).
export const withBase = (p: string) => `${import.meta.env.BASE_URL.replace(/\/$/, '')}${p}`;
