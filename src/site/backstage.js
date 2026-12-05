import { CLIENTS } from '../data.ts';
import { $, esc } from './site.js';

const direct = CLIENTS.filter(c => !c.via), via = CLIENTS.filter(c => c.via);
$('#count').textContent = `${CLIENTS.length} brands so far: ${direct.length} directly, ${via.length} through Ditto Studio.`;

const row = c => `<li>
  <div>${c.art ? `<img class="plate art" src="${esc(c.art)}" alt="" loading="lazy">` : ''}<span class="nm">${esc(c.name)}</span><span class="k">${esc(c.kind)}</span></div>
  <div class="did"><p>${esc(c.did)}</p>${c.how ? `<p class="how">${esc(c.how)}</p>` : ''}</div>
  <p class="s">${c.site ? `<a href="https://${esc(c.site)}" rel="noopener" target="_blank">${esc(c.site)} ↗</a>` : 'No public link'}<span>Since ${esc(c.since)}</span></p>
</li>`;
$('#cl').innerHTML = direct.map(row).join('');
$('#cl-via').innerHTML = via.map(row).join('');

/* the nav turns ink over the closing block */
const nav = $('.nav');
new IntersectionObserver(es => {
  for (const e of es) nav.dataset.c = e.isIntersecting ? 'ink' : (e.boundingClientRect.top > 0 ? 'bone' : nav.dataset.c);
}, { rootMargin: '0px 0px -94% 0px' }).observe($('#ask'));
