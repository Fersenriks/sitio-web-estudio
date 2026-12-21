// Efectos de interfaz: foco que sigue al cursor, aparición al hacer scroll,
// cabecera al desplazarse, barra de progreso y paralaje del hero.
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
// Diseño v3 (en prueba en la home ES): sin foco que sigue al cursor, sin apariciones ni botones magnéticos.
// Lo mismo para el diseño v4.
const v3 = ['v3', 'v4'].some((c) => document.documentElement.classList.contains(c));

// 1. Tarjetas con foco y borde que siguen al cursor
const fxTargets = document.querySelectorAll<HTMLElement>(
  '.svc-card, .work-card, .work .cover, .card:not(form), .card-solid:not(form), .panel, .post',
);
if (!v3) fxTargets.forEach((el) => el.classList.add('fx'));
if (finePointer && !v3) {
  document.addEventListener('pointermove', (e) => {
    const el = (e.target as HTMLElement).closest<HTMLElement>('.fx');
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - r.left}px`);
    el.style.setProperty('--my', `${e.clientY - r.top}px`);
  }, { passive: true });
}

// 2. Aparición al hacer scroll (con retardo escalonado en rejillas)
const revealSel = [
  'main .section-head', 'main h2.display-l', 'main h2.display-m', 'main .split > *',
  'main .grid > *', 'main .grid-4 > *', 'main .panel', 'main .band ol > li',
  'main .pstep', 'main .faq > *', 'main .prose', 'main .work-card', 'main [data-works] > li',
].join(',');
const all = new Set(v3 ? [] : document.querySelectorAll<HTMLElement>(revealSel));
// Evita animar un elemento dentro de otro que ya se anima
const items = Array.from(all).filter((el) => {
  if (el.closest('.intro')) return false;
  for (let p = el.parentElement; p; p = p.parentElement) if (all.has(p)) return false;
  return true;
});
items.forEach((el) => {
  if (!el.hasAttribute('data-reveal')) el.setAttribute('data-reveal', '');
  const parent = el.parentElement;
  if (parent && (parent.matches('.grid, .grid-4, .faq, ol, ul'))) {
    const i = Array.from(parent.children).indexOf(el);
    el.style.setProperty('--d', `${Math.min(i, 6) * 0.07}s`);
  }
});
if (reduce || !('IntersectionObserver' in window)) {
  items.forEach((el) => el.classList.add('in'));
} else {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  items.forEach((el) => io.observe(el));
}

// 3. Cabecera con fondo al desplazarse + barra de progreso
const header = document.querySelector<HTMLElement>('.site-header');
const bar = document.querySelector<HTMLElement>('.progress');
let ticking = false;
const onScroll = () => {
  ticking = false;
  const y = window.scrollY;
  header?.classList.toggle('scrolled', y > 12);
  const max = document.documentElement.scrollHeight - window.innerHeight;
  bar?.style.setProperty('--p', String(max > 0 ? y / max : 0));
};
window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
onScroll();

// 4. Hero: capas en paralaje que siguen al cursor y al scroll (cada .ly tiene su --k)
const hero = document.querySelector<HTMLElement>('[data-hero]');
if (hero && !reduce) {
  const v = { mx: 0, my: 0, sy: 0 };
  let raf = 0;
  const apply = () => {
    raf = 0;
    hero.style.setProperty('--mx', v.mx.toFixed(3));
    hero.style.setProperty('--my', v.my.toFixed(3));
    hero.style.setProperty('--sy', String(Math.round(v.sy)));
  };
  const paint = () => { if (!raf) raf = requestAnimationFrame(apply); };
  if (finePointer) {
    window.addEventListener('pointermove', (e) => {
      const r = hero.getBoundingClientRect();
      if (r.bottom < 0) return;
      v.mx = (e.clientX - r.left) / Math.max(r.width, 1) - 0.5;
      v.my = (e.clientY - r.top) / Math.max(r.height, 1) - 0.5;
      paint();
    }, { passive: true });
  }
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (y > hero.offsetHeight + 200) return;
    v.sy = y;
    paint();
  }, { passive: true });
}

// 5. Botones principales: efecto «magnético» sutil
if (finePointer && !reduce && !v3) {
  document.querySelectorAll<HTMLElement>('.btn-primary.btn-lg, [data-hero] .btn-primary').forEach((b) => {
    b.addEventListener('pointermove', (e) => {
      const r = b.getBoundingClientRect();
      const x = (e.clientX - (r.left + r.width / 2)) * 0.15;
      const y = (e.clientY - (r.top + r.height / 2)) * 0.25;
      b.style.transform = `translate(${x}px, ${y - 2}px)`;
    });
    b.addEventListener('pointerleave', () => { b.style.transform = ''; });
  });
}
