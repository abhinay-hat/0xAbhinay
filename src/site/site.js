import { LINKS } from '../data.ts';

document.documentElement.classList.add('js');
export const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const $ = (s, r = document) => r.querySelector(s);
export { esc, STATUS } from './views.js';
import { pid } from './views.js';

/* phone menu: on small screens the nav keeps AP and Let's build, and the other links open in a
   native popover (Escape and a tap outside close it). Without popover support the full row stays. */
const navList = document.querySelector('.nav ul');
if (navList && 'popover' in HTMLElement.prototype && !document.getElementById('menu')) {
  const open = document.createElement('button');
  open.type = 'button'; open.className = 'menu-b'; open.textContent = 'Menu';
  open.setAttribute('popovertarget', 'menu');
  const menu = document.createElement('nav');
  menu.id = 'menu'; menu.className = 'menu'; menu.popover = 'auto'; menu.dataset.c = 'ink';
  menu.setAttribute('aria-label', 'Site menu');
  const close = document.createElement('button');
  close.type = 'button'; close.className = 'menu-b menu-x'; close.textContent = 'Close';
  close.setAttribute('popovertarget', 'menu'); close.setAttribute('popovertargetaction', 'hide');
  menu.append(close, navList.cloneNode(true));
  navList.parentElement.append(open);
  document.body.append(menu);
  document.documentElement.classList.add('has-menu');
}

/* build stamp: which commit this page was built from */
const stamp = document.getElementById('build');
if (stamp) stamp.textContent = `${__COMMIT__}, ${__BUILT__}`; // eslint-disable-line no-undef

/* nav turns solid once the page has scrolled */
{
  const nav = $('.nav');
  const solid = () => nav?.classList.toggle('solid', scrollY > 8);
  addEventListener('scroll', solid, { passive: true }); solid();
}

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
export function navFollowsScreens(sel = '.screen[data-c]') {
  const nav = $('.nav');
  const screens = [...document.querySelectorAll(sel)];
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
  const p = pid(navigation.activation.from.url);
  const el = p && document.querySelector(`[data-vt="${CSS.escape(p)}"]`);
  if (!el || el.style.viewTransitionName) return;
  el.style.viewTransitionName = 'p-' + p;
  el.style.viewTransitionClass = 'ptitle';
  e.viewTransition.finished.finally(() => { el.style.viewTransitionName = ''; });
});

/* THE WALL (home and about): a list of big words. Hovering or focusing one floods its colour
   from the pointer; on touch, pressing a word floods from the finger and sliding runs through
   the words (the last one stays when you lift). A tap without sliding opens it.
   Each <a> carries data-id (the item) and data-flood (its colour). */
export function wall({ list, main, floods, base, show, hide, open }) {
  const nav = $('.nav');
  const hover = matchMedia('(hover:hover) and (pointer:fine)');
  const radius = (x, y) => Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  let cur = null, down = null, scrubbed = false;
  /* the nav only follows the wall while the wall is under it */
  const tint = c => { const r = main.getBoundingClientRect(); if (r.top < 60 && r.bottom > 60) nav.dataset.c = c; };

  function floodIn(a, x, y) {
    if (cur === a.dataset.id) return;
    cur = a.dataset.id;
    const d = document.createElement('div');
    d.dataset.c = a.dataset.flood;
    floods.append(d);
    main.dataset.c = a.dataset.flood;
    tint(a.dataset.flood);
    const an = reduced
      ? d.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 220, fill: 'forwards' })
      : d.animate([{ clipPath: `circle(0px at ${x}px ${y}px)` }, { clipPath: `circle(${radius(x, y)}px at ${x}px ${y}px)` }],
          { duration: 720, easing: 'cubic-bezier(.23,1,.32,1)', fill: 'forwards' });
    an.finished.then(() => {
      if (!d.isConnected) return;
      while (floods.firstElementChild && floods.firstElementChild !== d) floods.firstElementChild.remove();
    }).catch(() => {});
    show(a.dataset.id);
  }

  function floodOut(x, y) {
    if (!cur) return;
    cur = null;
    main.dataset.c = base;
    tint(base);
    hide();
    const top = floods.lastElementChild;
    if (!top) return;
    [...floods.children].forEach(c => c !== top && c.remove());
    const from = getComputedStyle(top).clipPath;
    top.getAnimations().forEach(an => an.cancel());
    const an = reduced
      ? top.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 200, fill: 'forwards' })
      : top.animate([{ clipPath: from === 'none' ? `circle(${radius(x, y)}px at ${x}px ${y}px)` : from },
                     { clipPath: `circle(0px at ${x}px ${y}px)` }], { duration: 480, easing: 'cubic-bezier(.23,1,.32,1)', fill: 'forwards' });
    an.finished.then(() => top.remove()).catch(() => {});
  }

  for (const a of list.querySelectorAll('a')) {
    a.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse' && hover.matches) floodIn(a, e.clientX, e.clientY); });
    a.addEventListener('focus', () => {
      const r = a.getBoundingClientRect();
      floodIn(a, r.left + r.width / 2, r.top + r.height / 2);
    });
    a.addEventListener('click', e => {
      if (scrubbed) { e.preventDefault(); scrubbed = false; return; }
      open(e, a);
    });
  }

  const under = (x, y) => { const a = document.elementFromPoint(x, y)?.closest('a'); return a && list.contains(a) ? a : null; };
  const preview = (a, x, y) => { if (cur !== a.dataset.id) { floodIn(a, x, y); buzz(); } };
  list.addEventListener('pointerdown', e => {
    if (e.pointerType !== 'touch') return;
    const a = under(e.clientX, e.clientY);
    if (!a) return;
    down = { x: e.clientX, y: e.clientY };
    scrubbed = false;
    preview(a, e.clientX, e.clientY);
  });
  list.addEventListener('pointermove', e => {
    if (!down || e.pointerType !== 'touch') return;
    if (Math.hypot(e.clientX - down.x, e.clientY - down.y) > 12) scrubbed = true;
    const a = under(e.clientX, e.clientY);
    if (a) preview(a, e.clientX, e.clientY);
  });
  const lift = () => { down = null; };
  list.addEventListener('pointerup', lift);
  list.addEventListener('pointercancel', lift);
  /* tapping anywhere off the words drains the colour again */
  main.addEventListener('pointerdown', e => {
    if (e.pointerType === 'touch' && !(list.contains(e.target) && e.target.closest('a')) && !e.target.closest('.all')) floodOut(e.clientX, e.clientY);
  });
  list.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') floodOut(e.clientX, e.clientY); });
  list.addEventListener('focusout', e => {
    if (list.contains(e.relatedTarget) || document.querySelector('.flood-go')) return;
    floodOut(innerWidth / 2, innerHeight / 2);
  });

  addEventListener('pageshow', e => {
    if (!e.persisted) return;
    cur = null; floods.replaceChildren(); main.dataset.c = base; hide();
  });
}
