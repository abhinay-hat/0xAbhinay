import { ROLES, NOW, NOW_DATE, LINKS } from '../data.ts';
import { $, esc, reduced, reveal, navFollowsScreens, wall } from './site.js';

const [y, mo] = NOW_DATE.split('-').map(Number);
const asOf = new Date(Date.UTC(y, mo - 1, 1)).toLocaleString('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' });
const addr = LINKS.email.replace(/^mailto:/, '');

/* the wall: where he is, the three roles (newest first), now, contact. Each word owns a colour,
   and the screen it opens below is the same colour. */
const FACTS = [
  { id: 'hyd', c: 'hyd', word: 'Hyderabad', sup: 'home', to: 's-hyd', read: 'Home. Product AI Engineer, based in Hyderabad, India.', plate: true },
  ...ROLES.map(r => ({ id: 'r' + r.rev, c: 'r' + r.rev, word: r.org.split(',')[0], sup: r.years, to: 'role-' + r.rev, read: `${r.title}, ${r.org}.`, big: r.years })),
  { id: 'now', c: 'now', word: 'Now', sup: '', to: 's-now', read: `${NOW.length} things I am working on, as of ${asOf}.` },
  { id: 'contact', c: 'ink', word: 'Contact', sup: '', to: 's-contact', read: addr },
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

const plate = $('.hplate'), big = $('#hbig'), readout = $('#readout');
const restart = el => { el.classList.remove('on'); void el.offsetWidth; el.classList.add('on'); };
wall({
  list: $('#facts'), main: $('.wall'), floods: $('.floods'), base: 'bone',
  show(id) {
    const f = byFact(id);
    plate.dataset.c = f.c;
    if (f.plate) restart(plate); else plate.classList.remove('on');
    if (f.big) { big.textContent = f.big; restart(big); } else big.classList.remove('on');
    readout.textContent = f.read;
  },
  hide() { plate.classList.remove('on'); big.classList.remove('on'); readout.textContent = ''; },
  open(e, a) {
    e.preventDefault();
    const t = document.getElementById(byFact(a.dataset.id).to);
    t.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
    history.replaceState(null, '', '#' + t.id);
  },
});

reveal();
requestAnimationFrame(() => document.querySelectorAll('.wall .rv').forEach(el => el.classList.add('on')));
navFollowsScreens();
