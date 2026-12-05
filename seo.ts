/* Search and AI-crawler readiness, done at build time.
   - Each page gets its own title, description, canonical, Open Graph and JSON-LD.
   - The lists the page scripts draw are written into the HTML as well, so a crawler that
     does not run JavaScript still reads the projects, roles, clients and FAQ.
   - Every project gets a static page at /project/<id>; sitemap.xml and robots.txt are generated. */
import type { Plugin } from 'vite'
import { PROJECTS, CLIENTS, EXPERIMENTS, ROLES, FAQ, LINKS, EMAIL, type Project } from './src/data.ts'
// @ts-expect-error plain JS module shared with the page scripts
import * as V from './src/site/views.js'

const SITE = 'https://www.iamabhinay.com'
const NAME = 'Abhinay Reddy Padidam'
export const TAGLINE = 'I build systems that do the work, and show it.'
const BUILT = new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' })
const OG = { src: `${SITE}/og.png`, alt: `${NAME}, Product AI Engineer in Hyderabad. ${TAGLINE}` }

type Meta = { path: string; title: string; desc: string; type: string; graph?: object[] }

const person = {
  '@type': 'Person', '@id': `${SITE}/#person`, name: NAME, alternateName: ['Abhinay Padidam', 'Abhinay Reddy', 'Padidam Abhinay'], givenName: 'Abhinay', familyName: 'Padidam', url: SITE, jobTitle: 'Product AI Engineer',
  description: `Product AI Engineer in Hyderabad. ${TAGLINE}`, email: `mailto:${EMAIL}`,
  address: { '@type': 'PostalAddress', addressLocality: 'Hyderabad', addressRegion: 'Telangana', addressCountry: 'IN' },
  sameAs: [LINKS.github, LINKS.linkedin, LINKS.huggingface],
  knowsAbout: ['AI engineering', 'Speech pipelines', 'Document extraction', 'Retrieval', 'LLM agents', 'Model fine-tuning and quantization', 'Web crawlers', 'Data pipelines', 'Python', 'TypeScript'],
  worksFor: [{ '@id': `${SITE}/#asbl` }, { '@id': `${SITE}/#delta` }],
  makesOffer: [
    ['Full-time AI engineering role', 'AI features built, shipped and measured end to end on a product team.'],
    ['AI consulting', 'A few hours a week: review the AI plan, pick models, fix the pipeline that is not holding up.'],
    ['Freelance builds', 'A site, an app, an agent or a data pipeline, built and kept running.'],
  ].map(([name, description]) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name, description, provider: { '@id': `${SITE}/#person` }, areaServed: 'Worldwide' } })),
}
const orgs = [
  { '@type': 'Organization', '@id': `${SITE}/#asbl`, name: 'ASBL', address: { '@type': 'PostalAddress', addressLocality: 'Hyderabad', addressCountry: 'IN' } },
  { '@type': 'Organization', '@id': `${SITE}/#delta`, name: 'Delta Analytics', url: 'https://deltaanalytics.ai' },
]
const website = { '@type': 'WebSite', '@id': `${SITE}/#website`, url: SITE, name: NAME, inLanguage: 'en', author: { '@id': `${SITE}/#person` } }

const first = (s: string) => (s.match(/^.*?[.!?](?=\s|$)/) || [s])[0]
const fit = (s: string, max = 160) => (s.length <= max ? s : s.slice(0, s.lastIndexOf(' ', max - 1)).replace(/[,;:]$/, '') + '…')
const projectWork = (p: Project) => ({
  '@type': 'SoftwareSourceCode', '@id': `${SITE}/project/${p.id}#work`, name: p.name, url: `${SITE}/project/${p.id}`,
  description: p.line, dateCreated: p.year, keywords: p.stack.join(', '), author: { '@id': `${SITE}/#person` },
  ...(p.links.find(l => l.href.includes('github.com')) ? { codeRepository: p.links.find(l => l.href.includes('github.com'))!.href } : {}),
})

const PAGES: Record<string, Meta> = {
  index: { path: '/', type: 'WebPage', title: `${NAME}: Product AI Engineer in Hyderabad`,
    desc: `${NAME} builds AI systems that do the work and show it: calls, documents, spreadsheets, marketplace data. Hire him, or bring him in to consult or build.` },
  work: { path: '/work', type: 'CollectionPage', title: `Work: eight AI projects by ${NAME}`,
    desc: `Eight projects by ${NAME}: plumb, Voice-Dub, maestro, reel-vault, Spazeo, SyncDrop, FinTrack and DocuMind. What each one does and how its system works.`,
    graph: [{ '@type': 'ItemList', '@id': `${SITE}/work#list`, itemListElement: PROJECTS.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE}/project/${p.id}`, name: p.name })) }] },
  lab: { path: '/lab', type: 'CollectionPage', title: `Lab: experiments and own models by ${NAME}`,
    desc: `${EXPERIMENTS.map(x => x.name).slice(0, 3).join(', ')} and more: experiments by ${NAME}, what he added to open-source projects, and his own fine-tuned, quantized models.` },
  backstage: { path: '/backstage', type: 'CollectionPage', title: `Backstage: the tech behind brands, by ${NAME}`,
    desc: `Delta Analytics, VPL Agritech, Meenakshi Chikankari and more: the websites, stores, apps and data systems ${NAME} builds and keeps running.`,
    graph: [{ '@type': 'ItemList', '@id': `${SITE}/backstage#clients`, name: 'Brands I build for', itemListElement: CLIENTS.map((c, i) => ({ '@type': 'ListItem', position: i + 1, item: { '@type': 'Organization', name: c.name, ...(c.site ? { url: `https://${c.site}` } : {}) } })) }] },
  about: { path: '/about', type: 'ProfilePage', title: `About ${NAME}: Product AI Engineer, Hyderabad`,
    desc: `${NAME}, Product AI Engineer in Hyderabad: ${ROLES.map(r => r.org.split(',')[0]).join(', ')}. Where he works, what he built there, and what he is working on now.` },
  build: { path: '/build', type: 'ContactPage', title: `Let's build with ${NAME}: hire, consult, freelance`,
    desc: `Work with ${NAME}: full-time on your team, a few hours a week as an AI advisor, or a fixed freelance project. How it starts, answers to common questions, and how to reach him.`,
    graph: [{ '@type': 'FAQPage', '@id': `${SITE}/build#faq`, mainEntity: FAQ.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }] },
}
const projectMeta = (p: Project): Meta => ({
  path: `/project/${p.id}`, type: 'WebPage', title: fit(`${p.name}: ${p.kind}, by ${NAME}`, 65),
  desc: fit(`${first(p.line)} ${p.name} is a ${p.year} project by ${NAME}, with what it does, how the system works and its limits.`, 158),
  graph: [projectWork(p)],
})

const esc = (s: string) => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]!))
function head(m: Meta) {
  const url = SITE + m.path
  const page = { '@type': m.type, '@id': `${url}#page`, url, name: m.title, description: m.desc, inLanguage: 'en', isPartOf: { '@id': `${SITE}/#website` },
    about: { '@id': `${SITE}/#person` }, ...(m.type === 'ProfilePage' ? { mainEntity: { '@id': `${SITE}/#person` } } : {}), dateModified: BUILT,
    primaryImageOfPage: { '@type': 'ImageObject', url: OG.src } }
  const ld = { '@context': 'https://schema.org', '@graph': [website, person, ...orgs, page, ...(m.graph || [])] }
  return `<title>${esc(m.title)}</title>
<meta name="description" content="${esc(m.desc)}">
<meta name="author" content="${NAME}">
<meta name="robots" content="index, follow, max-image-preview:large">
<link rel="canonical" href="${url}">
<meta property="og:type" content="${m.type === 'ProfilePage' ? 'profile' : 'website'}">
<meta property="og:site_name" content="${NAME}">
<meta property="og:title" content="${esc(m.title)}">
<meta property="og:description" content="${esc(m.desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${OG.src}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(OG.alt)}">
<meta property="og:locale" content="en_IN">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(m.title)}">
<meta name="twitter:description" content="${esc(m.desc)}">
<meta name="twitter:image" content="${OG.src}">
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>`
}
function withHead(html: string, m: Meta) {
  const clean = html
    .replace(/<title>[\s\S]*?<\/title>\n?/, '')
    .replace(/<meta (name|property)="(description|og:[^"]+|twitter:[^"]+|author|robots)"[^>]*>\n?/g, '')
    .replace(/<link rel="canonical"[^>]*>\n?/g, '')
    .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>\n?/g, '')
  return clean.replace(/(<meta name="viewport"[^>]*>)/, `$1\n${head(m)}`)
}
/* put content inside the (empty) element with this id */
const fill = (html: string, id: string, inner: string) =>
  html.replace(new RegExp(`(<([a-z0-9]+)\\b[^>]*?\\sid="${id}"[^>]*>)[\\s\\S]*?(</\\2>)`), (_, open, _t, close) => open + inner + close)
/* who and how to reach him, at the end of every inner page */
const FOOTER = `<footer class="site-foot">
  <p><b>${NAME}</b>, Product AI Engineer in Hyderabad, India. ${TAGLINE}</p>
  <p class="sf-go"><a href="/build">Let's build: on your team, as an advisor, or on a project</a><a href="mailto:${EMAIL}">${EMAIL}</a></p>
</footer>`
const footer = (html: string) => html.includes('class="site-foot"') ? html : html.replace('</main>', `</main>\n${FOOTER}`)
/* decorative drawings: hide them from assistive tech and from alt-text checks */
const decor = (html: string) => html.replace(/<img\b(?![^>]*aria-hidden)([^>]*\balt="")/g, '<img aria-hidden="true"$1')

function prerender(key: string, html: string) {
  switch (key) {
    case 'index': return fill(html, 'stack', V.stackItems())
    case 'work': return fill(fill(html, 'bands', V.bandItems()), 'count', esc(V.workCount()))
    case 'lab': return [['ex', V.experimentItems()], ['on', V.onTopItems()], ['m-line', V.modelLine()], ['m-find', V.modelFinding()], ['qt', V.quantTable()], ['next', V.nextItems()]]
      .reduce((h, [id, s]) => fill(h, id, s), html)
    case 'backstage': return fill(fill(fill(html, 'cl', V.directRows()), 'cl-via', V.viaRows()), 'count', esc(V.clientCount()))
    case 'about': return [['facts', V.factItems()], ['roles', V.roleSections()], ['now', V.nowItems()], ['now-date', esc('As of ' + V.asOf)]]
      .reduce((h, [id, s]) => fill(h, id, s), html)
    case 'build': return [['proof', V.proofItems()], ['faq', V.faqItems()], ['addr', esc(V.addr)]]
      .reduce((h, [id, s]) => fill(h, id, s), html)
  }
  return html
}
function projectPage(html: string, p: Project) {
  const m = p.line.match(/^(.*?[.!?])\s+(.*)$/)
  const status = (V.STATUS as Record<string, string>)[p.status] || p.status
  let h = withHead(html, projectMeta(p))
  h = fill(h, 'title', esc(p.name))
  h = fill(h, 'kind', esc(`${p.kind}, ${p.year}. ${status}.`))
  h = fill(h, 'claim', esc(m ? m[1] : p.line))
  h = fill(h, 'rest', esc(m ? m[2] : ''))
  h = fill(h, 'does', p.does.map(d => `<li>${esc(d)}</li>`).join(''))
  h = fill(h, 'stack', p.stack.map(s => `<li>${esc(s)}</li>`).join(''))
  h = fill(h, 'facts', p.facts.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join(''))
  return h.replace(/(id="cplate" src=")[^"]*/, `$1${p.art?.src || p.plate?.src || ""}`)
}

export function seo(): Plugin {
  return {
    name: 'seo',
    configureServer(server) {
      // dev: /project/<id> is served by project.html, like the static pages in production
      server.middlewares.use((req, _res, next) => { if (/^\/project\/[\w-]+\/?$/.test(req.url || '')) req.url = '/project.html'; next() })
    },
    transformIndexHtml: {
      order: 'post',
      handler(html, ctx) {
        const key = ctx.filename.split('/').pop()!.replace(/\.html$/, '')
        const m = key === 'project' ? projectMeta(PROJECTS[0]) : PAGES[key]
        const out = decor(prerender(key, m ? withHead(html, m) : html))
        return ['work', 'lab', 'backstage', 'project', 'about'].includes(key) ? footer(out) : out
      },
    },
    generateBundle: { order: 'post', handler(_, bundle) {
      const tpl = bundle['project.html']
      if (tpl && tpl.type === 'asset') {
        const src = String(tpl.source)
        for (const p of PROJECTS) this.emitFile({ type: 'asset', fileName: `project/${p.id}.html`, source: decor(projectPage(src, p)) })
      }
      const urls = [...Object.values(PAGES).map(m => m.path), ...PROJECTS.map(p => `/project/${p.id}`)]
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `  <url><loc>${SITE}${u}</loc><lastmod>${BUILT}</lastmod></url>`).join('\n')}
</urlset>
` })
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: `# Search engines and AI assistants are welcome to read and cite this site.
User-agent: *
Allow: /

User-agent: GPTBot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Google-Extended
Allow: /

Sitemap: ${SITE}/sitemap.xml
` })
    } },
  }
}
