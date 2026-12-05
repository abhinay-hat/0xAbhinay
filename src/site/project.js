import { PROJECTS, byId } from '../data.ts';
import { $, esc, reduced, reveal, floodTo, STATUS } from './site.js';

const p = byId(new URLSearchParams(location.search).get('p')) || byId('plumb');
const i = PROJECTS.indexOf(p);
const prev = PROJECTS[(i + PROJECTS.length - 1) % PROJECTS.length];
const next = PROJECTS[(i + 1) % PROJECTS.length];
const status = STATUS[p.status] || p.status;

document.documentElement.dataset.c = p.id;
document.title = `${p.name}: Abhinay Padidam`;

/* 1 cover */
const title = $('#title');
title.textContent = p.name;
title.style.viewTransitionName = 'p-' + p.id;
$('#kind').textContent = `${p.kind}, ${p.year}. ${status}.`;
$('#chno').textContent = p.no;

/* 2 the line: first sentence big, the rest underneath */
const m = p.line.match(/^(.*?[.!?])\s+(.*)$/);
$('#claim').textContent = m ? m[1] : p.line;
$('#rest').textContent = m ? m[2] : '';
if ($('#claim').textContent.length > 60) $('#claim').classList.add('long');

/* 3 plate */
$('#cplate').src = p.plate.src;
const img = $('#plate');
img.src = p.plate.src;
img.alt = p.plate.caption;
$('#cap').textContent = p.plate.caption;
$('#why').textContent = p.plate.why || '';
if (p.plate.generated) { const g = $('#gen'); g.hidden = false; g.textContent = 'Drawn for this site. Not a real patent or archive plate.'; }

/* 4 stack + links */
$('#stack').innerHTML = p.stack.map(s => `<li>${esc(s)}</li>`).join('');
$('#links').innerHTML = p.links.length
  ? `<div class="go">${p.links.map((l, k) => `<a href="${esc(l.href)}" rel="noopener" target="_blank"${k ? '' : ' class="primary"'}>${esc(l.label)} ↗</a>`).join('')}</div>`
  : `<p class="lock">${esc(status)}. No public link.</p>`;

/* 6 neighbours, each in its own colour */
for (const [el, q] of [[$('#prev'), prev], [$('#next'), next]]) {
  el.href = `project.html?p=${q.id}`;
  el.dataset.c = q.id;
  el.querySelector('.nm').textContent = q.name;
  el.querySelector('.k').textContent = `${q.no} · ${q.kind}`;
  el.addEventListener('click', e => floodTo(e, q.id, el.href, el.querySelector('.nm')));
}

/* 5 the system, drawn in the chapter's line colour and stepped through spec.steps */
const S = p.spec, NS = 'http://www.w3.org/2000/svg';
const svg = $('#diagram');
svg.setAttribute('aria-label', S.alt);
const narrow = matchMedia('(max-width:700px)');
let step = 0, timer = 0, playing = !reduced;

function el(tag, attrs, parent) {
  const n = document.createElementNS(NS, tag);
  for (const k in attrs) n.setAttribute(k, attrs[k]);
  parent?.append(n);
  return n;
}

function draw() {
  svg.replaceChildren();
  const vert = narrow.matches;
  const key = vert ? 'v' : 'h';
  const N = S.nodes, ids = Object.keys(N);
  const longest = Math.max(...ids.map(id => Math.max(N[id].t.length * 9.7, (N[id].s || '').length * 7.1)));
  const bw = Math.max(vert ? 118 : 132, Math.ceil(longest + 26));
  const bh = 64;
  const gx = vert ? 26 : 58, gy = vert ? 58 : 30;
  const cw = bw + gx, chh = bh + gy;
  const pad = 26, top = S.bounds ? 40 : 18;
  const X = id => pad + N[id][key][0] * cw, Y = id => top + N[id][key][1] * chh;
  const maxX = Math.max(...ids.map(X)) + bw + pad, maxY = Math.max(...ids.map(Y)) + bh + pad;
  svg.setAttribute('viewBox', `0 0 ${maxX} ${maxY}`);
  svg.style.minWidth = vert ? `${Math.round(maxX * 0.8)}px` : '';
  svg.style.aspectRatio = `${maxX} / ${maxY}`;

  const defs = el('defs', {}, svg);
  const mk = el('marker', { id: 'ah', viewBox: '0 0 10 10', refX: 9, refY: 5, markerWidth: 7, markerHeight: 7, orient: 'auto-start-reverse', markerUnits: 'userSpaceOnUse' }, defs);
  mk.setAttribute('markerWidth', 12); mk.setAttribute('markerHeight', 12);
  el('path', { d: 'M0 0 L10 5 L0 10 z', fill: 'currentColor' }, mk);

  for (const b of S.bounds || []) {
    const xs = b.n.map(X), ys = b.n.map(Y);
    const g = el('g', { class: 'bnd' }, svg);
    const x0 = Math.min(...xs) - 14, y0 = Math.min(...ys) - 24;
    el('rect', { x: x0, y: y0, width: Math.max(...xs) + bw + 14 - x0, height: Math.max(...ys) + bh + 12 - y0 }, g);
    el('text', { x: x0 + 2, y: y0 - 8 }, g).textContent = b.l;
  }

  const edges = S.edges.map(([a, b]) => {
    let d;
    if (!vert) {
      const x1 = X(a) + bw, y1 = Y(a) + bh / 2, x2 = X(b), y2 = Y(b) + bh / 2;
      const mx = x1 + gx / 2;
      d = y1 === y2 ? `M${x1} ${y1}H${x2}` : `M${x1} ${y1}H${mx}V${y2}H${x2}`;
    } else {
      const x1 = X(a) + bw / 2, y1 = Y(a) + bh, x2 = X(b) + bw / 2, y2 = Y(b);
      const my = y2 - gy / 2;
      d = x1 === x2 ? `M${x1} ${y1}V${y2}` : `M${x1} ${y1}V${my}H${x2}V${y2}`;
    }
    el('path', { d, class: 'e-base' }, svg);
    const live = el('path', { d, class: 'e-live', pathLength: 1 }, svg);
    const head = el('path', { d, class: 'e-head', fill: 'none', stroke: 'none', 'marker-end': 'url(#ah)' }, svg);
    return { a, b, live, head };
  });

  const nodes = {};
  for (const id of ids) {
    const n = N[id], x = X(id), y = Y(id);
    const g = el('g', { class: 'n' }, svg);
    const r = n.k === 'io' ? bh / 2 : 0;
    el('rect', { class: 'n-box', x, y, width: bw, height: bh, rx: r }, g);
    if (n.k === 'store') el('path', { d: `M${x} ${y + 9}H${x + bw}`, stroke: 'currentColor', 'stroke-width': 2, class: 'n-store' }, g);
    const cx = x + bw / 2;
    if (n.s) {
      el('text', { class: 't in', x: cx, y: y + bh / 2 - 3, 'text-anchor': 'middle' }, g).textContent = n.t;
      el('text', { class: 's in', x: cx, y: y + bh / 2 + 15, 'text-anchor': 'middle' }, g).textContent = n.s;
    } else {
      el('text', { class: 't in', x: cx, y: y + bh / 2 + 5, 'text-anchor': 'middle' }, g).textContent = n.t;
    }
    if (n.n) el('text', { class: 'k', x: x + 2, y: y - 7 }, g).textContent = String(n.n).padStart(2, '0');
    nodes[id] = g;
    g.cx = cx;
  }
  draw.nodes = nodes; draw.edges = edges; draw.vbw = maxX;
  paint();
}

const dots = $('#dots');
dots.innerHTML = S.steps.map(() => '<i></i>').join('');

function paint() {
  const on = new Set(S.steps.slice(0, step + 1).flat());
  const cur = new Set(S.steps[step]);
  for (const [id, g] of Object.entries(draw.nodes)) {
    g.classList.toggle('on', on.has(id));
    g.classList.toggle('cur', cur.has(id));
  }
  for (const e of draw.edges) {
    const lit = on.has(e.a) && on.has(e.b);
    e.live.classList.toggle('on', lit);
    e.head.classList.toggle('on', lit);
  }
  [...dots.children].forEach((d, k) => d.classList.toggle('on', k <= step));
  /* on a narrow screen the diagram is wider than the phone: pan to follow the step */
  const wrap = svg.parentElement;
  if (wrap.scrollWidth > wrap.clientWidth + 4) {
    const xs = S.steps[step].map(id => draw.nodes[id].cx);
    const mid = (Math.min(...xs) + Math.max(...xs)) / 2 * (svg.clientWidth / draw.vbw);
    wrap.scrollTo({ left: mid - wrap.clientWidth / 2, behavior: reduced ? 'auto' : 'smooth' });
  }
  const parts = S.steps[step].map(id => S.nodes[id]);
  $('#step-cap').innerHTML = `<b>Step ${step + 1} / ${S.steps.length}</b>${parts.map(n => esc(n.t) + (n.s ? ` <span>(${esc(n.s)})</span>` : '')).join(' · ')}`;
}

function go(k) { step = (k + S.steps.length) % S.steps.length; paint(); }
function tick() {
  clearTimeout(timer);
  if (!playing) return;
  timer = setTimeout(() => { go(step + 1); tick(); }, step === S.steps.length - 1 ? 2600 : 1500);
}
function setPlaying(v) { playing = v; $('#play').textContent = v ? 'Pause' : 'Play'; tick(); }
function manual(k) { $('#step-cap').setAttribute('aria-live', 'polite'); setPlaying(false); go(k); }

$('#step-cap').removeAttribute('aria-live');
$('#prev-step').onclick = () => manual(step - 1);
$('#next-step').onclick = () => manual(step + 1);
$('#play').onclick = () => setPlaying(!playing);
if (reduced) { step = S.steps.length - 1; $('#play').textContent = 'Play'; }

draw();
narrow.addEventListener('change', draw);

/* only play while the diagram is on screen; restart from the top each time it arrives */
let seen = false;
new IntersectionObserver(([e]) => {
  if (e.isIntersecting && !seen) { seen = true; if (playing) { step = 0; paint(); tick(); } }
  if (!e.isIntersecting) { seen = false; clearTimeout(timer); }
}, { threshold: 0.5 }).observe($('#sys'));

reveal();
new IntersectionObserver(([e]) => $('.ch').classList.toggle('off', e.isIntersecting), { threshold: 0.25 }).observe($('#pn'));
requestAnimationFrame(() => requestAnimationFrame(() => document.querySelectorAll('.cover .rv, .cover').forEach(x => x.classList.add('on'))));
