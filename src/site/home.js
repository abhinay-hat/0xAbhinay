import { PROJECTS } from '../data.ts';
import { $, esc, reduced, reveal, floodTo } from './site.js';

const stack = $('#stack'), main = $('.home'), floods = $('.floods'), plate = $('.hplate'), readout = $('#readout');
const DEFAULT = '';

stack.innerHTML = PROJECTS.map((p, i) =>
  `<li class="rv" style="--i:${i + 1}"><a href="project.html?p=${p.id}" data-id="${p.id}" data-vt="${p.id}">${esc(p.name)}<sup>${p.no}</sup></a></li>`).join('');
readout.textContent = DEFAULT;
reveal();
requestAnimationFrame(() => document.querySelectorAll('.home .rv').forEach(el => el.classList.add('on')));

const hover = matchMedia('(hover:hover) and (pointer:fine)');
let cur = null;

const radius = (x, y) => Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));

function floodIn(p, x, y) {
  if (cur === p.id) return;
  cur = p.id;
  const d = document.createElement('div');
  d.dataset.c = p.id;
  floods.append(d);
  main.dataset.c = p.id;
  $('.nav').dataset.c = p.id;
  const a = reduced
    ? d.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 220, fill: 'forwards' })
    : d.animate([{ clipPath: `circle(0px at ${x}px ${y}px)` }, { clipPath: `circle(${radius(x, y)}px at ${x}px ${y}px)` }],
        { duration: 720, easing: 'cubic-bezier(.23,1,.32,1)', fill: 'forwards' });
  a.finished.then(() => {
    if (!d.isConnected) return;
    while (floods.firstElementChild && floods.firstElementChild !== d) floods.firstElementChild.remove();
  }).catch(() => {});

  plate.classList.remove('on');
  plate.dataset.c = p.id;
  plate.src = p.plate.src;
  void plate.offsetWidth;
  plate.classList.add('on');
  readout.textContent = `${p.kind}, ${p.year}`;
}

function floodOut(x, y) {
  if (!cur) return;
  cur = null;
  main.dataset.c = 'ink';
  $('.nav').dataset.c = 'ink';
  plate.classList.remove('on');
  readout.textContent = DEFAULT;
  const top = floods.lastElementChild;
  if (!top) return;
  [...floods.children].forEach(c => c !== top && c.remove());
  const from = getComputedStyle(top).clipPath;
  top.getAnimations().forEach(a => a.cancel());
  const a = reduced
    ? top.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 200, fill: 'forwards' })
    : top.animate([{ clipPath: from === 'none' ? `circle(${radius(x, y)}px at ${x}px ${y}px)` : from },
                   { clipPath: `circle(0px at ${x}px ${y}px)` }], { duration: 480, easing: 'cubic-bezier(.23,1,.32,1)', fill: 'forwards' });
  a.finished.then(() => top.remove()).catch(() => {});
}

for (const a of stack.querySelectorAll('a')) {
  const p = PROJECTS.find(q => q.id === a.dataset.id);
  a.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse' && hover.matches) floodIn(p, e.clientX, e.clientY); });
  a.addEventListener('focus', () => {
    const r = a.getBoundingClientRect();
    floodIn(p, r.left + r.width / 2, r.top + r.height / 2);
  });
  a.addEventListener('click', e => floodTo(e, p.id, a.href, a));
}
stack.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') floodOut(e.clientX, e.clientY); });
stack.addEventListener('focusout', e => {
  if (stack.contains(e.relatedTarget)) return;
  if (document.querySelector('.flood-go')) return;
  floodOut(innerWidth / 2, innerHeight / 2);
});

/* warm the plates so the first hover shows its drawing straight away */
(window.requestIdleCallback || setTimeout)(() => PROJECTS.forEach(p => { new Image().src = p.plate.src; }));

addEventListener('pageshow', e => {
  if (!e.persisted) return;
  cur = null; floods.replaceChildren(); main.dataset.c = 'ink'; plate.classList.remove('on'); readout.textContent = DEFAULT;
});
