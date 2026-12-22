// Movimiento del sitio (diseño v5). Los estilos están en src/styles/motion-v5.css.
// Reglas: cada elemento se anima una sola vez, el contenido nunca depende del script
// (sin JS todo se ve desde el principio; con «reducir movimiento» solo hay fundidos) y nada se mueve al pasar el ratón por las tarjetas.
const root = document.documentElement;
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';

// 1. Aparición al hacer scroll. data-rv = tipo de animación (ver motion-v5.css).
const GROUPS: [kind: string, selector: string][] = [
  ['up', [
    // Home
    '.h-head > *', '.h-ad-col:first-child', '.h-trade-text > :not(ul)', '.h-kit-text > *', '.h-kit-card li',
    '.h-inc-title', '.h-inc-you', '#h-proc-title', '.h-proc-link', '.h-form-text > *', '.h-form',
    '.h-faq > div:first-child > *', '.h-close > *',
    // Páginas interiores
    '.sheet section:not(.intro) > .container > h2', '.sheet .split > h2', '.sheet .split > .prose',
    '.sheet .grid > *', '.sheet .grid-4 > :not(.step)', '.pstep', '.cta-panel > :not(.glow)',
    '.sheet .section .card', '.panel:not(.cta-panel) > :not(.glow)',
  ].join()],
  ['line', '.faq details'],
  ['check', '.h-checks li, .sheet section:not(.intro) .checks li'],
  ['bar', '.h-proc li, .step'],
  ['left', '.h-shot-desk'],
  ['rise', '.h-shot-phone'],
  ['swap', '.h-ad-col:last-child .h-shot'],
];

function setupReveal() {
  const show = (el: HTMLElement, i: number) => {
    el.style.setProperty('--rv-d', `${Math.min(i, 7) * 80}ms`);
    el.classList.add('rv-in');
    // Al terminar se retira todo: el elemento vuelve a su estilo normal
    Promise.allSettled(el.getAnimations({ subtree: true }).map((a) => a.finished)).then(() => {
      el.removeAttribute('data-rv');
      el.classList.remove('rv-in');
      el.style.removeProperty('--rv-d');
      el.querySelector(':scope > .rv-old')?.remove();
    });
  };
  // Los que entran a la vez en pantalla salen escalonados, en orden de lectura
  const onSee: IntersectionObserverCallback = (entries, io) => {
    let i = 0;
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      io.unobserve(en.target);
      show(en.target as HTMLElement, i++);
    });
  };
  const near = new IntersectionObserver(onSee, { rootMargin: '0px 0px -8% 0px' });
  const half = new IntersectionObserver(onSee, { threshold: 0.5 });

  const found: [HTMLElement, string][] = [];
  const seen = new Set<Element>();
  GROUPS.forEach(([kind, sel]) => document.querySelectorAll<HTMLElement>(sel).forEach((el) => {
    if (!seen.has(el)) { seen.add(el); found.push([el, kind]); }
  }));
  // Solo lo que aún queda por debajo de la pantalla: lo ya visible no parpadea. Primero medir, luego escribir.
  const fold = window.innerHeight;
  found
    .filter(([el]) => {
      if (el.getBoundingClientRect().top < fold) return false;
      for (let p = el.parentElement; p; p = p.parentElement) if (seen.has(p)) return false;
      return true;
    })
    .forEach(([el, kind]) => {
      if (kind === 'swap') {
        // La web antigua ocupa el marco de «Después» hasta que la nueva la barre
        const old = document.querySelector('.h-old')?.cloneNode(true) as HTMLElement | undefined;
        if (!old) return;
        old.classList.add('rv-old');
        old.removeAttribute('role');
        old.removeAttribute('aria-label');
        old.setAttribute('aria-hidden', 'true');
        el.prepend(old);
      }
      el.dataset.rv = kind;
      (kind === 'swap' ? half : near).observe(el);
    });
}
if ('IntersectionObserver' in window && 'getAnimations' in Element.prototype) setupReveal();

// 2. Preguntas: se abren y se cierran con altura animada (con «reducir movimiento», solo el fundido del texto en CSS)
if (!reduce) {
  document.querySelectorAll<HTMLDetailsElement>('.faq details').forEach((box) => {
    const summary = box.querySelector('summary');
    let anim: Animation | null = null;
    let closing = false;
    summary?.addEventListener('click', (e) => {
      e.preventDefault();
      const from = box.offsetHeight;
      anim?.cancel();
      const opening = !box.open || closing;
      closing = !opening;
      box.open = true;
      const css = getComputedStyle(box);
      const closed = summary.offsetHeight + parseFloat(css.paddingTop) + parseFloat(css.paddingBottom)
        + parseFloat(css.borderTopWidth) + parseFloat(css.borderBottomWidth);
      const to = opening ? box.offsetHeight : closed;
      box.classList.toggle('closing', closing);
      box.style.overflow = 'hidden';
      const run = box.animate({ height: [`${from}px`, `${to}px`] }, { duration: 320, easing: EASE });
      anim = run;
      run.onfinish = () => {
        if (closing) box.open = false;
        closing = false;
        box.classList.remove('closing');
        box.style.overflow = '';
      };
    });
  });
}

// 3. Barra de lectura en los artículos del blog
const bar = document.querySelector<HTMLElement>('.progress');
if (bar && root.querySelector('article > .page-hero')) {
  let ticking = false;
  const paint = () => {
    ticking = false;
    const max = root.scrollHeight - window.innerHeight;
    bar.style.setProperty('--p', String(max > 0 ? window.scrollY / max : 0));
  };
  window.addEventListener('scroll', () => {
    if (!ticking) { ticking = true; requestAnimationFrame(paint); }
  }, { passive: true });
  paint();
}
