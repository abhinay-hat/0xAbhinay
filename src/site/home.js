import { PROJECTS, byId } from '../data.ts';
import { $, reveal, floodTo, wall, navFollowsScreens } from './site.js';
import { stackItems } from './views.js';

const stack = $('#stack'), plate = $('.hplate'), readout = $('#readout');

stack.innerHTML = stackItems();
reveal();
navFollowsScreens('.home, .hs[data-c]');
requestAnimationFrame(() => document.querySelectorAll('.home .rv').forEach(el => el.classList.add('on')));

wall({
  list: stack, main: $('.home'), floods: $('.floods'), base: 'ink',
  show(id) {
    stopTour();
    const p = byId(id);
    plate.classList.remove('on');
    plate.dataset.c = p.id;
    plate.src = p.art?.src || p.plate.src;
    void plate.offsetWidth;
    plate.classList.add('on');
    readout.textContent = `${p.kind}, ${p.year}`;
  },
  hide() { plate.classList.remove('on'); readout.textContent = ''; startTour(1400); },
  open(e, a) { floodTo(e, a.dataset.id, a.href, a); },
});

/* while nobody points at a name, the stage walks through the drawings on its own */
let tour = 0, step = 0;
const cue = id => stack.querySelectorAll('a').forEach(a => a.classList.toggle('cue', a.dataset.id === id));
function tick() {
  const p = PROJECTS[step++ % PROJECTS.length];
  plate.classList.remove('on');
  plate.dataset.c = 'ink';
  plate.src = p.art?.src || p.plate.src;
  void plate.offsetWidth;
  plate.classList.add('on');
  readout.textContent = `${p.name}: ${p.kind}, ${p.year}`;
  cue(p.id);
}
function startTour(wait = 0) {
  stopTour();
  tour = setTimeout(function run() { tick(); tour = setTimeout(run, 3400); }, wait);
}
function stopTour() { clearTimeout(tour); cue(null); }
startTour(500);

/* warm the plates so the first hover shows its drawing straight away */
(window.requestIdleCallback || setTimeout)(() => PROJECTS.forEach(p => { new Image().src = p.art?.src || p.plate.src; }));
