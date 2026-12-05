import { PROJECTS, byId } from '../data.ts';
import { $, esc, reveal, floodTo, wall } from './site.js';

const stack = $('#stack'), plate = $('.hplate'), readout = $('#readout');

stack.innerHTML = PROJECTS.map((p, i) =>
  `<li class="rv" style="--i:${i + 1}"><a href="project.html?p=${p.id}" data-id="${p.id}" data-flood="${p.id}" data-vt="${p.id}">${esc(p.name)}<sup>${p.no}</sup></a></li>`).join('');
reveal();
requestAnimationFrame(() => document.querySelectorAll('.home .rv').forEach(el => el.classList.add('on')));

wall({
  list: stack, main: $('.home'), floods: $('.floods'), base: 'ink',
  show(id) {
    const p = byId(id);
    plate.classList.remove('on');
    plate.dataset.c = p.id;
    plate.src = p.art?.src || p.plate.src;
    void plate.offsetWidth;
    plate.classList.add('on');
    readout.textContent = `${p.kind}, ${p.year}`;
  },
  hide() { plate.classList.remove('on'); readout.textContent = ''; },
  open(e, a) { floodTo(e, a.dataset.id, a.href, a); },
});

/* warm the plates so the first hover shows its drawing straight away */
(window.requestIdleCallback || setTimeout)(() => PROJECTS.forEach(p => { new Image().src = p.art?.src || p.plate.src; }));
