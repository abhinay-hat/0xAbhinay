import { PROJECTS } from '../data.ts';
import { $, esc, floodTo, STATUS } from './site.js';

const first = s => (s.match(/^.*?[.!?](?=\s|$)/) || [s])[0];

$('#count').textContent = `${PROJECTS.length} projects, ${PROJECTS.at(-1).year} to ${PROJECTS[0].year}. Each one owns a colour.`;
$('#bands').innerHTML = PROJECTS.map(p => `
  <li><a class="band" data-c="${p.id}" href="project.html?p=${p.id}" data-id="${p.id}">
    <span class="no">${p.no}</span>
    <span class="nm" data-vt="${p.id}">${esc(p.name)}</span>
    <span class="meta"><b>${esc(p.kind)}</b> ${p.year} · ${STATUS[p.status] || esc(p.status)}</span>
    <span class="more"><span class="ln">${esc(first(p.line))}</span></span>
    <img class="plate" src="${p.art?.src || p.plate.src}" alt="" loading="lazy">
  </a></li>`).join('');

for (const a of document.querySelectorAll('.band')) {
  a.addEventListener('click', e => floodTo(e, a.dataset.id, a.href, a.querySelector('.nm')));
}

/* phones and touch screens: the band crossing the middle of the screen is the current one.
   Its name swells and its drawing opens; the nav takes its colour. */
const stacked = matchMedia('not ((hover:hover) and (pointer:fine)), (max-width:700px)');
const nav = $('.nav');
const io = new IntersectionObserver(es => {
  if (!stacked.matches) return;
  for (const e of es) {
    const li = e.target;
    li.classList.toggle('cur', e.isIntersecting);
    if (e.isIntersecting) nav.dataset.c = li.firstElementChild.dataset.id;
  }
}, { rootMargin: '-42% 0px -42% 0px' });
/* each drawing opens once, as its band comes up the screen */
const show = new IntersectionObserver(es => {
  for (const e of es) if (e.isIntersecting) { e.target.classList.add('seen'); show.unobserve(e.target); }
}, { rootMargin: '0px 0px -20% 0px' });
document.querySelectorAll('#bands li').forEach(li => { io.observe(li); show.observe(li); });
addEventListener('scroll', () => { if (scrollY < 40) nav.dataset.c = 'ink'; }, { passive: true });
