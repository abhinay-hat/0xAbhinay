import { $ } from './site.js';
import { experimentItems, onTopItems, modelLine, modelFinding, quantTable, nextItems } from './views.js';

$('#ex').innerHTML = experimentItems();
$('#on').innerHTML = onTopItems();
$('#m-line').innerHTML = modelLine();
$('#m-find').innerHTML = modelFinding();
$('#qt').innerHTML = quantTable();
$('#next').innerHTML = nextItems();

/* the nav takes the colour of the section under it */
const nav = $('.nav');
new IntersectionObserver(es => {
  for (const e of es) nav.dataset.c = e.isIntersecting ? 'ink' : (e.boundingClientRect.top > 0 ? 'paper' : nav.dataset.c);
}, { rootMargin: '0px 0px -94% 0px' }).observe($('#models'));
