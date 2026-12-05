/* Figures (the blog): notes/<slug>.md, a front matter block, then Markdown.
   ---
   title: plumb won't write a number it can't find
   date: 2026-12-05
   summary: One sentence, shown in lists, search results and the feed.
   tags: plumb, LLMs
   draft: true        (left out of the live site; shown only in dev)
   ---
   Built into static pages at /notes/<slug>, a list at /notes and a feed at /notes/feed.xml. */
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { marked } from 'marked'

export type Note = { slug: string; title: string; date: string; summary: string; tags: string[]; draft: boolean; html: string; words: number; fig: string }

const DIR = resolve(import.meta.dirname, 'notes')
const esc = (s: string) => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]!))

export function loadNotes(withDrafts: boolean): Note[] {
  if (!existsSync(DIR)) return []
  return readdirSync(DIR).filter(f => f.endsWith('.md')).map(f => {
    const m = readFileSync(resolve(DIR, f), 'utf8').match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/)
    if (!m) throw new Error(`notes/${f}: no front matter`)
    const meta: Record<string, string> = {}
    for (const line of m[1].split('\n')) { const kv = line.match(/^(\w+):\s*(.*)$/); if (kv) meta[kv[1]] = kv[2].trim() }
    for (const k of ['title', 'date', 'summary']) if (!meta[k]) throw new Error(`notes/${f}: front matter needs ${k}`)
    if (!/^\d{4}-\d{2}-\d{2}$/.test(meta.date)) throw new Error(`notes/${f}: date must be YYYY-MM-DD`)
    return {
      slug: f.replace(/\.md$/, ''), title: meta.title, date: meta.date, summary: meta.summary,
      tags: (meta.tags || '').split(',').map(t => t.trim()).filter(Boolean), draft: meta.draft === 'true',
      html: marked.parse(m[2], { async: false }), words: m[2].split(/\s+/).filter(Boolean).length, fig: '',
    }
  }).filter(n => withDrafts || !n.draft).sort((a, b) => b.date.localeCompare(a.date) || b.slug.localeCompare(a.slug))
    /* numbered like the figures in a patent: the oldest is FIG. 01 */
    .map((n, i, all) => ({ ...n, fig: 'FIG. ' + String(all.length - i).padStart(2, '0') }))
}

export const day = (d: string) => new Date(d + 'T00:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })
export const minutes = (n: Note) => `${Math.max(1, Math.round(n.words / 220))} min read`

/* one row in a list of notes (the /notes page and the home page) */
export const noteRow = (n: Note) => `<li><a href="/notes/${n.slug}">
  <time datetime="${n.date}"><em>${n.fig}</em>${day(n.date)}</time>
  <b class="d">${esc(n.title)}</b>
  <span>${esc(n.summary)}</span>
  <i>${minutes(n)}${n.draft ? ' · Draft' : ''}</i>
</a></li>`

export const noteList = (notes: Note[]) => notes.length
  ? notes.map(noteRow).join('')
  : '<li class="empty"><b class="d">FIG. 01 is on the drawing board.</b><span>Each figure is one real problem, the system I built for it, and what I measured. Follow the feed to get it when it lands.</span></li>'

export function feed(notes: Note[], site: string, name: string) {
  const items = notes.map(n => `    <item>
      <title>${esc(n.title)}</title>
      <link>${site}/notes/${n.slug}</link>
      <guid isPermaLink="true">${site}/notes/${n.slug}</guid>
      <pubDate>${new Date(n.date + 'T00:00:00Z').toUTCString()}</pubDate>
      <description>${esc(n.summary)}</description>
    </item>`).join('\n')
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Figures, by ${name}</title>
    <link>${site}/notes</link>
    <atom:link href="${site}/notes/feed.xml" rel="self" type="application/rss+xml"/>
    <description>One real problem per figure: the system built for it, and what was measured.</description>
    <language>en-IN</language>
${items}
  </channel>
</rss>
`
}
