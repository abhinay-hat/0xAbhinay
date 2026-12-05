import { ROLES, NOW, NOW_DATE, LINKS } from '../data.ts';
import { $, esc, reduced, reveal, navFollowsScreens, wall } from './site.js';

const [y, mo] = NOW_DATE.split('-').map(Number);
const asOf = new Date(Date.UTC(y, mo - 1, 1)).toLocaleString('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' });
const addr = LINKS.email.replace(/^mailto:/, '');

/* the wall: where he is, the three roles (newest first), now, contact. Each word owns a colour,
   and the screen it opens below is the same colour. */
const FACTS = [
  { id: 'hyd', c: 'hyd', word: 'Hyderabad', sup: 'home', to: 's-hyd', read: 'Home. Product AI Engineer, based in Hyderabad, India.', art: '/art/about/hyderabad.webp' },
  ...ROLES.map(r => ({ id: 'r' + r.rev, c: 'r' + r.rev, word: r.org.split(',')[0], sup: r.years, to: 'role-' + r.rev, read: `${r.title}, ${r.org}, ${r.years.replace(/–$/, ' to now')}.`, art: r.rev === 'B' ? '/art/bs/delta.webp' : `/art/about/role-${r.rev.toLowerCase()}.webp` })),
  { id: 'now', c: 'now', word: 'Now', sup: '', to: 's-now', read: `${NOW.length} things I am working on, as of ${asOf}.`, art: '/art/about/now.webp' },
  { id: 'contact', c: 'ink', word: 'Contact', sup: '', to: 's-contact', read: addr, art: '/art/about/contact.webp' },
];
const byFact = id => FACTS.find(f => f.id === id);

$('#facts').innerHTML = FACTS.map((f, i) =>
  `<li class="rv" style="--i:${i + 1}"><a href="#${f.to}" data-id="${f.id}" data-flood="${f.c}">${esc(f.word)}${f.sup ? `<sup>${esc(f.sup)}</sup>` : ''}</a></li>`).join('');

$('#roles').outerHTML = ROLES.map(r => `
  <section class="screen role" id="role-${r.rev}" data-c="r${r.rev}" aria-labelledby="r-${r.rev}">
    <p class="d when rv" style="--i:1">${esc(r.years)}</p>
    <div class="rv" style="--i:2">
      <h2 class="d" id="r-${r.rev}">${esc(r.title)}<span>${esc(r.org)}</span></h2>
      <p class="sub" style="margin-top:18px">${esc(r.line)}</p>
      ${r.site ? `<div class="go" style="margin-top:22px"><a href="${esc(r.site)}" rel="noopener" target="_blank">${esc(r.site.replace(/^https?:\/\//, ''))} ↗</a></div>` : ''}
    </div>
  </section>`).join('');

$('#now-date').textContent = 'As of ' + asOf;
$('#now').innerHTML = NOW.map(n => `<li>${esc(n)}</li>`).join('');
$('#addr').textContent = addr;
document.querySelectorAll('[data-link]').forEach(a => { a.href = LINKS[a.dataset.link]; });

/* the time where he is */
const clock = $('#clock');
const fmt = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit' });
const tick = () => { clock.textContent = fmt.format(new Date()) + ' IST'; };
tick(); setInterval(tick, 20000);

const plate = $('.hplate'), readout = $('#readout'), facts = $('#facts');
const draw = (f, c) => { plate.classList.remove('on'); plate.dataset.c = c; plate.src = f.art; void plate.offsetWidth; plate.classList.add('on'); };

/* while nobody points at a word, the stage walks through the drawings on its own */
let tour = 0, step = 0;
const cue = id => facts.querySelectorAll('a').forEach(a => a.classList.toggle('cue', a.dataset.id === id));
function stopTour() { clearTimeout(tour); cue(null); }
function startTour(wait = 0) {
  stopTour();
  tour = setTimeout(function run() {
    const f = FACTS[step++ % FACTS.length];
    draw(f, 'bone'); readout.textContent = f.read; cue(f.id);
    tour = setTimeout(run, 3400);
  }, wait);
}

wall({
  list: facts, main: $('.wall'), floods: $('.floods'), base: 'bone',
  show(id) { stopTour(); const f = byFact(id); draw(f, f.c); readout.textContent = f.read; },
  hide() { plate.classList.remove('on'); readout.textContent = ''; startTour(1400); },
  open(e, a) {
    e.preventDefault();
    const t = document.getElementById(byFact(a.dataset.id).to);
    t.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
    history.replaceState(null, '', '#' + t.id);
  },
});
startTour(500);
(window.requestIdleCallback || setTimeout)(() => FACTS.forEach(f => { new Image().src = f.art; }));

reveal();
requestAnimationFrame(() => document.querySelectorAll('.wall .rv').forEach(el => el.classList.add('on')));
navFollowsScreens();
