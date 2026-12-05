import { LINKS } from '../data.ts';
import { $, reduced, reveal, navFollowsScreens, wall } from './site.js';
import { FACTS, asOf, addr, factItems, roleSections, nowItems, faqItems } from './views.js';

const byFact = id => FACTS.find(f => f.id === id);

$('#facts').innerHTML = factItems();
$('#roles').outerHTML = roleSections();
$('#faq').innerHTML = faqItems();
$('#now-date').textContent = 'As of ' + asOf;
$('#now').innerHTML = nowItems();
$('#addr').textContent = addr;
document.querySelectorAll('[data-link]').forEach(a => { a.href = LINKS[a.dataset.link]; });
document.querySelectorAll('[data-mail]').forEach(a => { a.href = `${LINKS.email}?subject=${encodeURIComponent(a.dataset.mail)}`; });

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
