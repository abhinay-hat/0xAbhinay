import { LINKS } from '../data.ts';

document.documentElement.classList.add('js');
export const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const STATUS = { live: 'Live', source: 'Source', private: 'Private', site: 'Site' };
export const $ = (s, r = document) => r.querySelector(s);
export const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* build stamp: which commit this page was built from */
const stamp = document.getElementById('build');
if (stamp) stamp.textContent = `${__COMMIT__}, ${__BUILT__}`; // eslint-disable-line no-undef

/* contact links come from the data */
for (const a of document.querySelectorAll('[data-link]')) a.href = LINKS[a.dataset.link];

/* reveal: anything with .rv inside a .screen (or on its own) eases in once */
const io = new IntersectionObserver(es => {
  for (const e of es) if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target); }
}, { threshold: 0.18 });
export function reveal(root = document) {
  root.querySelectorAll('.screen, .rv-solo').forEach(el => io.observe(el));
}

/* nav takes the colour of whichever screen sits under it */
export function navFollowsScreens() {
  const nav = $('.nav');
  const screens = [...document.querySelectorAll('.screen[data-c]')];
  if (!nav || !screens.length) return;
  const o = new IntersectionObserver(es => {
    for (const e of es) if (e.isIntersecting) nav.dataset.c = e.target.dataset.c;
  }, { rootMargin: '0px 0px -94% 0px' });
  screens.forEach(s => o.observe(s));
}

/* THE FLOOD: a circle of the project's colour grows from the click until it owns the screen,
   then the browser navigates; the project page is already that colour when it arrives. */
export const buzz = () => navigator.vibrate?.(6);

export function floodTo(e, id, href, titleEl) {
  if (e.defaultPrevented || e.button > 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  e.preventDefault();
  let x = e.clientX, y = e.clientY;
  if (!e.detail || (x === 0 && y === 0)) { // keyboard
    const r = e.currentTarget.getBoundingClientRect();
    x = r.left + r.width / 2; y = r.top + r.height / 2;
  }
  flood(x, y, id, href, titleEl);
}

/* the same flood from any point, e.g. the end of a swipe */
export function flood(x, y, id, href, titleEl) {
  if (document.querySelector('.flood-go')) return;
  const d = document.createElement('div');
  d.className = 'flood-go'; d.dataset.c = id;
  document.body.append(d);
  const nav = $('.nav'); if (nav) nav.dataset.c = id;
  if (titleEl) {
    titleEl.dataset.c = id;
    titleEl.classList.add('going');
    titleEl.style.viewTransitionName = 'p-' + id;
  }
  const R = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  const anim = reduced
    ? d.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 180, fill: 'forwards' })
    : d.animate([{ clipPath: `circle(0px at ${x}px ${y}px)` }, { clipPath: `circle(${R}px at ${x}px ${y}px)` }],
        { duration: 560, easing: 'cubic-bezier(.65,0,.35,1)', fill: 'forwards' });
  anim.finished.then(() => { location.href = href; });
}

/* coming back (bfcache): drop the flood we left behind */
addEventListener('pageshow', e => {
  if (!e.persisted) return;
  document.querySelectorAll('.flood-go').forEach(d => d.remove());
  document.querySelectorAll('.going').forEach(t => { t.classList.remove('going'); t.style.viewTransitionName = ''; delete t.dataset.c; });
  const nav = $('.nav'); if (nav) nav.dataset.c = nav.dataset.home || '';
});

/* returning from a project: give its name back the shared view-transition-name so the title flies home */
addEventListener('pagereveal', e => {
  if (!e.viewTransition || !window.navigation?.activation?.from) return;
  let p;
  try { p = new URL(navigation.activation.from.url).searchParams.get('p'); } catch { return; }
  const el = p && document.querySelector(`[data-vt="${CSS.escape(p)}"]`);
  if (!el || el.style.viewTransitionName) return;
  el.style.viewTransitionName = 'p-' + p;
  el.style.viewTransitionClass = 'ptitle';
  e.viewTransition.finished.finally(() => { el.style.viewTransitionName = ''; });
});
