import { $, floodTo } from './site.js';
import { workCount, bandItems } from './views.js';

$('#count').textContent = workCount();
$('#bands').innerHTML = bandItems();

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

