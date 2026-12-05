/* HTML for every list on the site, with no DOM access, so the same markup is written twice:
   by the page script in the browser, and into the HTML at build time (vite.config.ts) so that
   search engines and AI crawlers that do not run JavaScript still read the content. */
import { PROJECTS, CLIENTS, EXPERIMENTS, ON_TOP, MODEL_RUN, MODEL_NEXT, ROLES, NOW, NOW_DATE, LINKS, FAQ } from '../data.ts';

export const STATUS = { live: 'Live', source: 'Source', private: 'Private', site: 'Site' };
export const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
export const projectUrl = id => `/project/${id}`;
/* a project id from /project/<id> or the older /project?p=<id> */
export const pid = url => {
  try {
    const u = new URL(url, 'https://www.iamabhinay.com');
    return u.searchParams.get('p') || (u.pathname.match(/^\/project\/([\w-]+)/) || [])[1] || null;
  } catch { return null; }
};
export const firstSentence = s => (s.match(/^.*?[.!?](?=\s|$)/) || [s])[0];

/* home */
export const stackItems = () => PROJECTS.map((p, i) =>
  `<li class="rv" style="--i:${i + 1}"><a href="${projectUrl(p.id)}" data-id="${p.id}" data-flood="${p.id}" data-vt="${p.id}">${esc(p.name)}<sup>${p.no}</sup></a></li>`).join('');

/* work */
export const workCount = () => `${PROJECTS.length} projects, ${PROJECTS.at(-1).year} to ${PROJECTS[0].year}. Each one owns a colour.`;
export const bandItems = () => PROJECTS.map(p => `
  <li><a class="band" data-c="${p.id}" href="${projectUrl(p.id)}" data-id="${p.id}">
    <span class="no">${p.no}</span>
    <span class="nm" data-vt="${p.id}">${esc(p.name)}</span>
    <span class="meta"><b>${esc(p.kind)}</b> ${p.year} · ${STATUS[p.status] || esc(p.status)}</span>
    <span class="more"><span class="ln">${esc(p.problem)}. ${esc(firstSentence(p.line))}</span></span>
    <img class="plate" src="${p.art?.src || p.plate.src}" alt="" aria-hidden="true" loading="lazy">
  </a></li>`).join('');

/* home: the problem first, then the system that solves it */
const pNamed = n => PROJECTS.find(p => p.name === n);
/* the proof line under each: a fact already on its project page (eval, where it runs, what stays local) */
const SYSTEMS = [['plumb', 'Eval: 27 of 30 test questions took the right route'], ['Voice-Dub', 'Runs on one local GPU, open-source models only'],
  ['DocuMind', 'The card image never leaves the machine'], ['maestro', 'Shows how much of the context window is in use']];
export const systemRows = () => {
  const rows = SYSTEMS.map(([name, proof]) => { const p = pNamed(name); return [p.problem, p.name, firstSentence(p.line), projectUrl(p.id), p.id, proof, p.art?.src || p.plate.src]; });
  const d = CLIENTS.find(c => c.name === 'Delta Analytics');
  rows.push(['Brand data scattered across 12 marketplaces', d.name, firstSentence(d.did), '/backstage', 'ink', '22 purchase-order extractors in production since January 2025', d.art]);
  // the drawing sits on its own paper card; the long line hides on phones (it is on the project page)
  return rows.map(([what, name, line, href, c, proof, art]) => `<li><a href="${href}" data-c="${c}"><img class="plate" src="${esc(art)}" alt="" aria-hidden="true" loading="lazy"><b class="d">${esc(what)}</b><span><i>${esc(name)}</i><span class="ln">${esc(line)}</span><em>${esc(proof)}</em></span></a></li>`).join('');
};
/* home: claims a visitor can check in one click, counted from data.ts so they stay true */
export const proofRows = () => {
  const repos = PROJECTS.filter(p => (p.links || []).some(l => l.label === 'Source')).length;
  const sites = CLIENTS.filter(c => c.site).length;
  const q8 = MODEL_RUN.rows.find(r => r[4] === 'shipped');
  return [
    ['Live', 'plumb answers questions about a spreadsheet you upload, with the SQL under every answer.', 'Try plumb', 'https://plumb.iamabhinay.com'],
    [`${repos} repos`, `${repos} of the ${PROJECTS.length} projects have their source code public on GitHub.`, 'Read the code', LINKS.github],
    [`${sites} sites`, `${sites} of the ${CLIENTS.length} brands I build for have a public site you can open today.`, 'Open them on Backstage', '/backstage'],
    [q8[2], `of 150 held-out commands right with my fine-tuned model, at ${q8[3]} tokens a second on a 2019 phone.`, 'See the full table', '/lab#models'],
  ].map(([n, line, go, href]) => `<li><b class="d">${esc(n)}</b><p>${esc(line)}</p><a href="${esc(href)}"${href.startsWith('http') ? ' rel="noopener"' : ''}>${esc(go)} →</a></li>`).join('');
};
export const brandLine = () => CLIENTS.map(c => `<li>${esc(c.name)}</li>`).join('') + `<li class="brands-more" aria-hidden="true">and ${CLIENTS.length - 5} more</li>`;
export const labHome = () => { const x = EXPERIMENTS[0]; return `<img class="plate" src="${esc(x.art)}" alt="" aria-hidden="true" loading="lazy"><div><p class="k">${esc(x.kind)}, ${x.year}</p><b class="d">${esc(x.name)}</b><p>${esc(firstSentence(x.line))}</p></div>`; };

/* backstage */
const direct = () => CLIENTS.filter(c => !c.via), via = () => CLIENTS.filter(c => c.via);
export const clientCount = () => `${CLIENTS.length} brands so far: ${direct().length} directly, ${via().length} through Ditto Studio.`;
const clientRow = c => `<li>
  ${c.art ? `<img class="plate art" src="${esc(c.art)}" alt="" aria-hidden="true" loading="lazy">` : '<span class="art"></span>'}
  <div><span class="nm">${esc(c.name)}</span><span class="k">${esc(c.kind)}</span></div>
  <div class="did"><p>${esc(c.did)}</p>${c.how ? `<p class="how">${esc(c.how)}</p>` : ''}</div>
  <p class="s">${c.site ? `<a href="https://${esc(c.site)}" rel="noopener" target="_blank">${esc(c.site)} ↗</a>` : 'No public link'}<span>Since ${esc(c.since)}</span></p>
</li>`;
export const directRows = () => direct().map(clientRow).join('');
export const viaRows = () => via().map(clientRow).join('');

/* lab */
const labItem = x => `<li>
  <img class="plate art" src="${esc(x.art)}" alt="" aria-hidden="true" loading="lazy">
  <div><span class="nm">${esc(x.name)}</span><p class="meta">${esc(x.kind)}, ${x.year}. ${esc(x.status)}.</p>
    ${x.base ? `<p class="base">On top of <a href="${esc(x.base.href)}" rel="noopener" target="_blank">${esc(x.base.label)} ↗</a></p>` : ''}</div>
  <div><p class="ln">${esc(x.line)}</p>
    <p class="row"><span class="stk">${x.stack.map(esc).join(' · ')}</span>${x.link
      ? `<a href="${esc(x.link.href)}" rel="noopener" target="_blank">${esc(x.link.label)} ↗</a>`
      : x.base ? '' : '<span class="lock">Private, no public link</span>'}</p></div>
</li>`;
export const experimentItems = () => EXPERIMENTS.map(labItem).join('');
export const onTopItems = () => ON_TOP.map(labItem).join('');
/* quant names in mono: the display face draws underscores as gaps */
const q = t => esc(t).replace(/\b(BF16|Q\d_\w+|IQ\d_\w+)\b/g, '<code>$1</code>');
export const modelLine = () => q(MODEL_RUN.line);
export const modelFinding = () => q(MODEL_RUN.finding);
export const quantTable = () => `<caption>FunctionGemma 270M, eight quantization levels</caption>
  <thead><tr>${MODEL_RUN.cols.map(c => `<th scope="col">${esc(c)}</th>`).join('')}</tr></thead>
  <tbody>${MODEL_RUN.rows.map(([t, ...v]) => {
    const ship = v[3] === 'shipped';
    return `<tr${ship ? ' class="ship"' : ''}><td>${esc(t)}${ship ? ' (shipped)' : ''}</td>${v.slice(0, 3).map(x => `<td>${esc(x)}</td>`).join('')}</tr>`;
  }).join('')}</tbody>
  <tfoot><tr><td class="note" colspan="4">Commands right: exact matches on 150 held-out commands. Phone: Snapdragon 710, CPU only, 6 threads. My own run, October 2026.</td></tr></tfoot>`;
export const nextItems = () => MODEL_NEXT.map(n => `<li>${esc(n)}</li>`).join('');

/* about */
const [y, mo] = NOW_DATE.split('-').map(Number);
export const asOf = new Date(Date.UTC(y, mo - 1, 1)).toLocaleString('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' });
export const addr = LINKS.email.replace(/^mailto:/, '');
/* one drawing per company: ASBL builds homes, Delta reads marketplace shelves, Affixious makes travel software */
export const ROLE_ART = { C: '/art/about/role-c.webp', B: '/art/bs/delta.webp', A: '/art/about/role-a.webp' };
/* the wall: where he is, the three roles (newest first), now, contact. Each word owns a colour,
   and the screen it opens below is the same colour. */
export const FACTS = [
  { id: 'hyd', c: 'hyd', word: 'Hyderabad', sup: 'home', to: 's-hyd', read: 'Home. Product AI Engineer, based in Hyderabad, India.', art: '/art/about/hyderabad.webp' },
  ...ROLES.map(r => ({ id: 'r' + r.rev, c: 'r' + r.rev, word: r.org.split(',')[0], sup: r.years, to: 'role-' + r.rev, read: `${r.title}, ${r.org}, ${r.years.replace(/–$/, ' to now')}.`, art: ROLE_ART[r.rev] })),
  { id: 'now', c: 'now', word: 'Now', sup: '', to: 's-now', read: `${NOW.length} things I am working on, as of ${asOf}.`, art: '/art/about/now.webp' },
  { id: 'contact', c: 'ink', word: "Let's build", sup: '', href: '/build', read: 'On your team, as an advisor, or on a project.', art: '/art/about/hire.webp' },
];
export const factItems = () => FACTS.map((f, i) =>
  `<li class="rv" style="--i:${i + 1}"><a href="${f.href || '#' + f.to}" data-id="${f.id}" data-flood="${f.c}">${esc(f.word)}${f.sup ? `<sup>${esc(f.sup)}</sup>` : ''}</a></li>`).join('');
export const roleSections = () => ROLES.map(r => `
  <section class="screen role" id="role-${r.rev}" data-c="r${r.rev}" aria-labelledby="r-${r.rev}">
    <img class="plate r-art" src="${ROLE_ART[r.rev]}" alt="" aria-hidden="true" loading="lazy">
    <p class="d when rv" style="--i:1">${esc(r.years)}</p>
    <div class="rv" style="--i:2">
      <h2 class="d" id="r-${r.rev}">${esc(r.title)}<span>${esc(r.org)}</span></h2>
      <p class="sub" style="margin-top:18px">${esc(r.line)}</p>
      ${r.site ? `<div class="go" style="margin-top:22px"><a href="${esc(r.site)}" rel="noopener" target="_blank">${esc(r.site.replace(/^https?:\/\//, ''))} ↗</a></div>` : ''}
    </div>
  </section>`).join('');
export const nowItems = () => NOW.map(n => `<li>${esc(n)}</li>`).join('');
/* build: what stands behind the offer, counted from the data */
export const proofItems = () => [
  ['/work', PROJECTS.length, 'AI projects', `like ${PROJECTS[0].name} and ${PROJECTS[1].name}, each with the system behind it drawn out`, 'See the work'],
  ['/backstage', CLIENTS.length, 'brands', 'whose sites, stores and apps I build and keep running', 'See Backstage'],
  ['/lab', EXPERIMENTS.length, 'tools and a startup', 'plus a model I fine-tuned and measured', 'See the Lab'],
].map(([href, n, what, more, go]) => `<li><a href="${href}"><b>${n}</b><span>${what}, ${more}. <em>${go}</em></span></a></li>`).join('');
export const faqItems = () => FAQ.map(([qn, a]) => `<details><summary>${esc(qn)}</summary><p>${esc(a)}</p></details>`).join('');
