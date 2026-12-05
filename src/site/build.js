import { LINKS } from '../data.ts';
import { $, navFollowsScreens } from './site.js';
import { addr, faqItems, proofItems } from './views.js';

$('#proof').innerHTML = proofItems();
$('#faq').innerHTML = faqItems();
$('#addr').textContent = addr;
document.querySelectorAll('[data-link]').forEach(a => { a.href = LINKS[a.dataset.link]; });
document.querySelectorAll('[data-mail]').forEach(a => { a.href = `${LINKS.email}?subject=${encodeURIComponent(a.dataset.mail)}`; });
navFollowsScreens();
