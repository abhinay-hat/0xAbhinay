import { EXPERIMENTS, ON_TOP, MODEL_RUN, MODEL_NEXT } from '../data.ts';
import { $, esc } from './site.js';

const item = x => `<li>
  <div><img class="plate art" src="${esc(x.art)}" alt="" loading="lazy"><span class="nm">${esc(x.name)}</span><p class="meta">${esc(x.kind)}, ${x.year}. ${esc(x.status)}.</p>
    ${x.base ? `<p class="base">On top of <a href="${esc(x.base.href)}" rel="noopener" target="_blank">${esc(x.base.label)} ↗</a></p>` : ''}</div>
  <div><p class="ln">${esc(x.line)}</p>
    <p class="row"><span class="stk">${x.stack.map(esc).join(' · ')}</span>${x.link
      ? `<a href="${esc(x.link.href)}" rel="noopener" target="_blank">${esc(x.link.label)} ↗</a>`
      : x.base ? '' : '<span class="lock">Private, no public link</span>'}</p></div>
</li>`;
$('#ex').innerHTML = EXPERIMENTS.map(item).join('');
$('#on').innerHTML = ON_TOP.map(item).join('');

/* quant names in mono: the display face draws underscores as gaps */
const q = t => esc(t).replace(/\b(BF16|Q\d_\w+|IQ\d_\w+)\b/g, '<code>$1</code>');
$('#m-line').innerHTML = q(MODEL_RUN.line);
$('#m-find').innerHTML = q(MODEL_RUN.finding);
$('#qt').innerHTML = `<caption>FunctionGemma 270M, eight quantization levels</caption>
  <thead><tr>${MODEL_RUN.cols.map(c => `<th scope="col">${esc(c)}</th>`).join('')}</tr></thead>
  <tbody>${MODEL_RUN.rows.map(([t, ...v]) => {
    const ship = v[3] === 'shipped';
    return `<tr${ship ? ' class="ship"' : ''}><td>${esc(t)}${ship ? ' (shipped)' : ''}</td>${v.slice(0, 3).map(x => `<td>${esc(x)}</td>`).join('')}</tr>`;
  }).join('')}</tbody>
  <tfoot><tr><td class="note" colspan="4">Commands right: exact matches on 150 held-out commands. Phone: Snapdragon 710, CPU only, 6 threads. My own run, October 2026.</td></tr></tfoot>`;
$('#next').innerHTML = MODEL_NEXT.map(n => `<li>${esc(n)}</li>`).join('');

/* the nav takes the colour of the section under it */
const nav = $('.nav');
new IntersectionObserver(es => {
  for (const e of es) nav.dataset.c = e.isIntersecting ? 'ink' : (e.boundingClientRect.top > 0 ? 'paper' : nav.dataset.c);
}, { rootMargin: '0px 0px -94% 0px' }).observe($('#models'));
