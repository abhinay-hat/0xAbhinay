import { $ } from './site.js';
import { clientCount, directRows, viaRows } from './views.js';

$('#count').textContent = clientCount();
$('#cl').innerHTML = directRows();
$('#cl-via').innerHTML = viaRows();

/* the nav turns ink over the closing block */
const nav = $('.nav');
new IntersectionObserver(es => {
  for (const e of es) nav.dataset.c = e.isIntersecting ? 'ink' : (e.boundingClientRect.top > 0 ? 'bone' : nav.dataset.c);
}, { rootMargin: '0px 0px -94% 0px' }).observe($('#ask'));
