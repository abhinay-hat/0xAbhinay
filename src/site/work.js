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
    <img class="plate" src="${p.plate.src}" alt="" loading="lazy">
  </a></li>`).join('');

for (const a of document.querySelectorAll('.band')) {
  a.addEventListener('click', e => floodTo(e, a.dataset.id, a.href, a.querySelector('.nm')));
}
