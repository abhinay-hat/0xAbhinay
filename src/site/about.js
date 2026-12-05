import { ROLES, NOW, NOW_DATE, LINKS } from '../data.ts';
import { $, esc, reveal, navFollowsScreens } from './site.js';

/* the three roles, newest first, one per screen like the deck */
$('#roles').outerHTML = ROLES.map(r => `
  <section class="screen role" data-c="ink" aria-labelledby="r-${r.rev}">
    <p class="d when rv" style="--i:1">${esc(r.years)}</p>
    <div class="rv" style="--i:2">
      <h2 class="d" id="r-${r.rev}">${esc(r.title)}<span>${esc(r.org)}</span></h2>
      <p class="sub" style="margin-top:18px">${esc(r.line)}</p>
    </div>
  </section>`).join('');

const [y, mo] = NOW_DATE.split('-').map(Number);
$('#now-date').textContent = 'As of ' + new Date(Date.UTC(y, mo - 1, 1)).toLocaleString('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' });
$('#now').innerHTML = NOW.map(n => `<li>${esc(n)}</li>`).join('');
$('#addr').textContent = LINKS.email.replace(/^mailto:/, '');
document.querySelectorAll('[data-link]').forEach(a => { a.href = LINKS[a.dataset.link]; });

reveal();
navFollowsScreens();
