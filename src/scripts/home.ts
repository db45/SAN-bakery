import { site, waLink, priceChart, specials, fixedItems, rupees, type Price } from '../data/site';

const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = matchMedia('(pointer: fine)').matches;
const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s)!;
const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => [...r.querySelectorAll<T>(s)];

/* Nav: clear over the hero, a solid strip once scrolled; menu on phones */
const nav = $('[data-nav]');
const onScroll = () => nav.classList.toggle('solid', scrollY > 12);
addEventListener('scroll', onScroll, { passive: true });
onScroll();
const menuBtn = $('[data-menu]');
menuBtn.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', String(open));
});
$$('.nav-links a').forEach((a) =>
  a.addEventListener('click', () => {
    nav.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
  }),
);

/* Hero: a turntable of real cakes */
const hero = $('[data-hero]');
const stage = $('[data-stage]');
const scene = $('[data-scene]');
const slides = $$('[data-slide]');
const dots = $$<HTMLButtonElement>('[data-dot]');
const order = $<HTMLAnchorElement>('[data-hero-order]');
const peek = $('[data-peek]');
peek.addEventListener('click', () => show(current + 1));
const DURATION = 6000;
let current = 0;
let timer = 0;
let paused = false;

const orderText = (name: string) =>
  `Hi ${site.name}! I'd like to order the "${name}" design.\nFlavour: \nSize: \nName on cake: \nDate needed: `;

function show(next: number) {
  next = (next + slides.length) % slides.length;
  if (next === current) return;
  const prev = slides[current];
  prev.classList.remove('is-active');
  prev.classList.add('is-leaving');
  prev.setAttribute('aria-hidden', 'true');
  setTimeout(() => prev.classList.remove('is-leaving'), 1000);
  const el = slides[next];
  el.classList.add('is-active');
  el.setAttribute('aria-hidden', 'false');
  stage.style.setProperty('--field', el.dataset.field!);
  stage.style.setProperty('--disc', el.dataset.disc!);
  peek.style.setProperty('--next', slides[(next + 1) % slides.length].dataset.disc!);
  dots.forEach((d, i) => d.setAttribute('aria-selected', String(i === next)));
  order.href = waLink(orderText(el.dataset.name!));
  current = next;
  restart();
}

function restart() {
  clearTimeout(timer);
  if (still) return;
  hero.removeAttribute('data-playing');
  void hero.offsetWidth; // restart the dot's fill animation
  hero.setAttribute('data-playing', '');
  hero.style.setProperty('--dur', `${DURATION}ms`);
  if (!paused) timer = window.setTimeout(() => show(current + 1), DURATION);
}

function setPaused(p: boolean) {
  if (p === paused) return;
  paused = p;
  hero.toggleAttribute('data-paused', p);
  if (p) clearTimeout(timer);
  else restart();
}

$('[data-prev]').addEventListener('click', () => show(current - 1));
$('[data-next]').addEventListener('click', () => show(current + 1));
dots.forEach((d) => d.addEventListener('click', () => show(Number(d.dataset.dot))));
hero.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft') show(current - 1);
  if (e.key === 'ArrowRight') show(current + 1);
});
hero.addEventListener('pointerenter', () => setPaused(true));
hero.addEventListener('pointerleave', () => setPaused(false));
hero.addEventListener('focusin', () => setPaused(true));
hero.addEventListener('focusout', (e) => {
  if (!hero.contains(e.relatedTarget as Node)) setPaused(false);
});
document.addEventListener('visibilitychange', () => setPaused(document.hidden));

// Swipe on touch screens
let downX = 0;
let downY = 0;
scene.addEventListener('pointerdown', (e) => {
  downX = e.clientX;
  downY = e.clientY;
});
scene.addEventListener('pointerup', (e) => {
  const dx = e.clientX - downX;
  if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(e.clientY - downY)) show(current + (dx < 0 ? 1 : -1));
});

// The cake tilts toward the pointer, eased so it feels weighty
if (!still && finePointer) {
  let tx = 0, ty = 0, x = 0, y = 0, raf = 0;
  const tick = () => {
    x += (tx - x) * 0.08;
    y += (ty - y) * 0.08;
    slides.forEach((s) => {
      const t = s.querySelector<HTMLElement>('.turn')!;
      t.style.setProperty('--ry', `${x * 14}deg`);
      t.style.setProperty('--rx', `${-y * 6}deg`);
    });
    raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.001 ? requestAnimationFrame(tick) : 0;
  };
  stage.addEventListener('pointermove', (e) => {
    const r = scene.getBoundingClientRect();
    tx = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / (r.width / 2)));
    ty = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height / 2)) / (r.height / 2)));
    if (!raf) raf = requestAnimationFrame(tick);
  });
  stage.addEventListener('pointerleave', () => {
    tx = 0;
    ty = 0;
    if (!raf) raf = requestAnimationFrame(tick);
  });
}
restart();

/* Gallery filters */
const tiles = $$('[data-occasion]');
const empty = $('[data-empty]');
const grid = $('[data-grid]');
const showAll = $('[data-show-all]');
const expand = () => {
  grid.removeAttribute('data-collapsed');
  showAll.hidden = true;
};
showAll.addEventListener('click', expand);
$$<HTMLButtonElement>('[data-filter]').forEach((b, _, all) =>
  b.addEventListener('click', () => {
    all.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    const f = b.dataset.filter;
    if (f !== 'all') expand();
    let n = 0;
    tiles.forEach((t) => {
      const ok = f === 'all' || t.dataset.occasion === f;
      t.hidden = !ok;
      if (ok) t.classList.add('in');
      n += Number(ok);
    });
    empty.hidden = n > 0;
  }),
);

/* Order dialog: a design plus the customer's choices, sent as one WhatsApp message */
const dlg = $<HTMLDialogElement>('[data-dialog]');
const form = $<HTMLFormElement>('[data-order-form]');
const send = $<HTMLAnchorElement>('[data-dlg-send]');
const dlgImg = $<HTMLImageElement>('[data-dlg-img]');
const dlgTitle = $('[data-dlg-title]');
const dlgEst = $('[data-dlg-est]');
let design = '';
let basis = '';

const dateLabel = (v: string) =>
  v ? new Date(`${v}T00:00`).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' }) : '';

function updateLink() {
  const d = new FormData(form);
  const size = String(d.get('size'));
  const flavour = String(d.get('flavour')) as 'Chocolate' | 'Vanilla';
  // The chart price, unless this design is one of the list's own lines (same price as its tile).
  let est: Price = priceChart[size]?.[flavour] ?? null;
  let label = 'for this size and flavour';
  const special = specials.find((s) => s.id === basis);
  const fixed = fixedItems.find((f) => f.id === basis);
  if (basis === 'choc-overloaded' && flavour === 'Chocolate' && size === '1 kg') {
    est = special!.price; label = 'for chocolate overloaded, 1 kg';
  } else if (basis === 'fruit-vanilla' && flavour === 'Vanilla' && (size === '½ kg' || size === '1 kg')) {
    est = special!.price; label = 'for fruit vanilla';
  } else if (fixed && (basis === 'cupcake-box' || size === '½ kg')) {
    est = fixed.prices[flavour]; label = basis === 'combo' ? 'for the ½ kg cake + cupcakes combo' : 'for a box of 6';
  }
  dlgEst.textContent = est == null ? 'We quote this size on WhatsApp' : `${rupees(est)} ${label}`;
  const lines = [
    `Hi ${site.name}! I'd like to order the "${design}" design.`,
    `Flavour: ${d.get('flavour') ?? ''}`,
    `Size: ${d.get('size') ?? ''}`,
    `Name on cake: ${String(d.get('cakeName') ?? '').trim()}`,
    `Date needed: ${dateLabel(String(d.get('date') ?? ''))}`,
    ...(est == null ? [] : [`Estimated price on the site: ${rupees(est)}`]),
  ];
  send.href = waLink(lines.join('\n'));
}
form.addEventListener('input', updateLink);
form.addEventListener('submit', (e) => e.preventDefault());

const dateInput = form.querySelector<HTMLInputElement>('input[type="date"]')!;
dateInput.min = new Date().toISOString().slice(0, 10);

$$<HTMLButtonElement>('[data-open]').forEach((b) =>
  b.addEventListener('click', () => {
    const slug = b.dataset.open!;
    design = b.dataset.name!;
    dlgImg.src = `/cakes/${slug}-lg.webp`;
    dlgImg.alt = design;
    dlgTitle.textContent = design;
    // Start from the size the "from" price is based on, and chocolate for chocolate cakes.
    basis = b.dataset.basis ?? '';
    const size = basis in priceChart ? basis : basis === 'choc-overloaded' ? '1 kg' : basis === 'combo' ? '½ kg' : '1 kg';
    form.querySelector<HTMLSelectElement>('select[name="size"]')!.value = size;
    const flav = basis === 'choc-overloaded' ? 'Chocolate' : 'Vanilla';
    form.querySelector<HTMLInputElement>(`input[name="flavour"][value="${flav}"]`)!.checked = true;
    updateLink();
    dlg.showModal();
  }),
);
dlg.addEventListener('click', (e) => {
  if (e.target === dlg) dlg.close();
});

/* Reveals, a little staggered within a group */
if (!still && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        if (!e.isIntersecting) return;
        const el = e.target as HTMLElement;
        const sibs = [...(el.parentElement?.children ?? [])].filter((c) => c.classList.contains('rv') && !(c as HTMLElement).hidden);
        el.style.transitionDelay = `${Math.min(6, Math.max(0, sibs.indexOf(el))) * 70}ms`;
        el.classList.add('in');
        io.unobserve(el);
      }),
    { rootMargin: '0px 0px -8% 0px' },
  );
  $$('.rv').forEach((el) => io.observe(el));
} else {
  $$('.rv').forEach((el) => el.classList.add('in'));
}

/* Cake wheel: drifts slowly and turns further as the page scrolls past it */
const wheelEl = document.querySelector<HTMLElement>('[data-wheel]');
const ring = document.querySelector<HTMLElement>('[data-wheel-ring]');
if (wheelEl && ring && !still) {
  const DRIFT = 2.4; // degrees per second
  const SCROLL = 0.045; // degrees per pixel scrolled
  let drift = 0;
  let last = 0;
  let raf = 0;
  let hovering = false;
  const frame = (t: number) => {
    if (last && !hovering && !document.hidden) drift += (Math.min(t - last, 64) / 1000) * DRIFT;
    last = t;
    const top = wheelEl.getBoundingClientRect().top;
    ring.style.setProperty('--turn', `${(drift - top * SCROLL).toFixed(2)}deg`);
    raf = requestAnimationFrame(frame);
  };
  wheelEl.addEventListener('pointerenter', () => (hovering = true));
  wheelEl.addEventListener('pointerleave', () => (hovering = false));
  new IntersectionObserver(([e]) => {
    cancelAnimationFrame(raf);
    last = 0;
    if (e.isIntersecting) raf = requestAnimationFrame(frame);
  }).observe(wheelEl);
}
