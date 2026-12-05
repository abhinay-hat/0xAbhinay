import { PROJECTS, CLIENTS } from '../data.ts';
import { $, esc, floodTo, STATUS } from './site.js';

const first = s => (s.match(/^.*?[.!?](?=\s|$)/) || [s])[0];

$('#count').textContent = `${PROJECTS.length} projects, ${PROJECTS.at(-1).year} to ${PROJECTS[0].year}. Each one owns a colour.`;
$('#bands').innerHTML = PROJECTS.map(p => `
  <li><a class="band" data-c="${p.id}" href="/project?p=${p.id}" data-id="${p.id}">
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

/* clients: direct first, then the sites made through Ditto Studio */
const row = c => `<li>
  <div><span class="nm">${esc(c.name)}</span><span class="k">${esc(c.kind)}</span></div>
  <p class="did">${esc(c.did)}</p>
  <p class="s">${c.site ? `<a href="https://${esc(c.site)}" rel="noopener" target="_blank">${esc(c.site)} ↗</a>` : 'No public link'}<span>Since ${esc(c.since)}</span></p>
</li>`;
$('#cl').innerHTML = CLIENTS.filter(c => !c.via).map(row).join('');
$('#cl-via').innerHTML = CLIENTS.filter(c => c.via).map(row).join('');
/* the nav takes the clients colour while they sit under it */
new IntersectionObserver(es => {
  for (const e of es) {
    if (e.isIntersecting) nav.dataset.c = 'bone';
    else if (e.boundingClientRect.top > 0 && !stacked.matches) nav.dataset.c = 'ink';
  }
}, { rootMargin: '0px 0px -94% 0px' }).observe($('#clients'));
