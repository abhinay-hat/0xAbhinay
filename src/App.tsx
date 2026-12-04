import { useEffect, useState, type ReactNode } from 'react'
import { ROWS, encode } from './punch'

declare const __COMMIT__: string
declare const __BUILT__: string

const NAME = 'ABHINAY PADIDAM'

type Work = {
  year: string
  name: string
  line: string
  stack: string
  links: { label: string; href: string }[]
}

// Lead proof (BRAND.md §1): plumb always first, shown larger, with how it routes a question.
const PLUMB = {
  line: 'Ask a spreadsheet a question in English. Every question takes one of three routes, and the answer says which.',
  routes: [
    { route: 'answer', what: 'runs the SQL on DuckDB and shows the query it ran' },
    { route: 'ask', what: 'a term is ambiguous, so it asks what you meant' },
    { route: 'refuse', what: 'the columns can’t answer it, so it says so' },
  ],
  eval: 'routing eval: 27/30, checked in CI',
  stack: 'FastAPI · DuckDB · React · open-weight models',
  links: [
    { label: 'try it', href: 'https://plumb.iamabhinay.com' },
    { label: 'source', href: 'https://github.com/abhinay-hat/plumb' },
  ],
}

// Own work only. Employer work is described in `roles`, without client data.
const WORK: Work[] = [
  {
    year: '2026',
    name: 'Voice-Dub',
    line: 'Dubs video from 20+ languages into English in each speaker’s cloned voice, lips resynced. Runs on one local GPU.',
    stack: 'faster-whisper large-v3 · pyannote · SeamlessM4T v2 · XTTS-v2 · LatentSync',
    links: [{ label: 'source', href: 'https://github.com/abhinay-hat/Voice-Dub' }],
  },
  {
    year: '2026',
    name: 'maestro',
    line: 'A terminal that runs Claude Code, Codex, Gemini and opencode side by side. Routes each task by complexity, shows live context use per agent, hands the session off at the limit.',
    stack: 'TypeScript',
    links: [],
  },
  {
    year: '2026',
    name: 'reel-vault',
    line: 'A local-first archive of 2,865 saved reels. Whisper and OCR pull out what was said and shown; a local Qwen model tags it; an MCP server lets Claude search it.',
    stack: 'Vite · Hono · node:sqlite · mlx-whisper · MCP',
    links: [],
  },
  {
    year: '2026',
    name: 'Spazeo',
    line: '360° property tours that turn into Gaussian-splat 3D scenes, with scene analysis and virtual staging.',
    stack: 'Next.js · Convex · Qwen',
    links: [{ label: 'site', href: 'https://spazeo.io' }],
  },
  {
    year: '2026',
    name: 'SyncDrop',
    line: 'macOS menu-bar app that syncs chosen folders to whatever drive you plug in.',
    stack: 'Swift',
    links: [{ label: 'source', href: 'https://github.com/abhinay-hat/SyncDrop' }],
  },
  {
    year: '2026',
    name: 'FinTrack',
    line: 'Offline personal finance for India. Accounts, budgets and recurring payments; the data stays on the phone.',
    stack: 'React Native · Expo',
    links: [{ label: 'source', href: 'https://github.com/abhinay-hat/FinTrack' }],
  },
  {
    year: '2025',
    name: 'DocuMind',
    line: 'PAN and Aadhaar extraction with Moondream behind FastAPI. Identity documents never leave the machine.',
    stack: 'Moondream · FastAPI',
    links: [{ label: 'source', href: 'https://github.com/abhinay-hat/DocuMind' }],
  },
]

const ROLES = [
  {
    years: '2025–',
    title: 'AI Product Engineer',
    org: 'ASBL, Hyderabad',
    line: 'Speech pipelines, document extraction, and retrieval assistants.',
  },
  {
    years: '2024–25',
    title: 'Founding AI Engineer',
    org: 'Delta Analytics',
    line: 'Marketplace data for consumer brands: crawlers across 12 platforms, 22 purchase-order extractors in production since January 2025, an MCP server with OAuth 2.1.',
  },
  {
    years: '2023–24',
    title: 'Junior Data Analyst',
    org: 'Affixious, Noida',
    line: 'Power BI, SQL, route analysis.',
  },
]

const NOW = [
  'Writing an agent harness in plain Python with no framework, to learn what the ones I use are doing.',
  'Speccing maestro’s second router: pick the agent by task, not by habit.',
  'Getting FinTrack through app-store review.',
]
const NOW_DATE = '2026-10'

const ELSEWHERE = [
  { label: 'github', href: 'https://github.com/abhinay-hat' },
  { label: 'linkedin', href: 'https://www.linkedin.com/in/abhinay-padidam' },
  { label: 'email', href: 'mailto:abhinaypadidam97@gmail.com' },
]


// Every number here is already stated elsewhere on the page; this row just puts the proof up front.
const PROOF = [
  { n: '27/30', label: 'plumb routing eval, checked in CI' },
  { n: '22', label: 'purchase-order extractors in production since 2025-01' },
  { n: '12', label: 'marketplace platforms crawled' },
  { n: '20+', label: 'languages Voice-Dub dubs on one local GPU' },
]

const SECTIONS = ['work', 'before', 'now', 'elsewhere'] as const
const num = (s: (typeof SECTIONS)[number]) => String(SECTIONS.indexOf(s) + 1).padStart(2, '0')

function PunchCard({ text }: { text: string }) {
  const cols = encode(text)
  return (
    <figure className="punch" aria-label={`“${text}” as a Hollerith punch card`}>
      <div className="punch-grid" style={{ gridTemplateColumns: `auto repeat(${cols.length}, 1fr)` }} aria-hidden="true">
        <span />
        {cols.map((c, i) => (
          <span key={`l${i}`} className="punch-letter">
            {c.ch}
          </span>
        ))}
        {ROWS.map((row, r) => (
          <Row key={row} row={row} r={r} cols={cols} />
        ))}
      </div>
      <figcaption>
        Hollerith code, 1890. Each column is one letter: a zone hole (12, 11, 0) plus a digit.
      </figcaption>
    </figure>
  )
}

function Row({ row, r, cols }: { row: string; r: number; cols: ReturnType<typeof encode> }) {
  return (
    <>
      <span className="punch-row">{row}</span>
      {cols.map((c, i) => (
        <span
          key={i}
          className={c.holes.includes(r) ? 'hole is-punched' : 'hole'}
          style={c.holes.includes(r) ? { animationDelay: `${120 + i * 40 + r * 8}ms` } : undefined}
        />
      ))}
    </>
  )
}

function Section({ title, children }: { title: (typeof SECTIONS)[number]; children: ReactNode }) {
  return (
    <section id={title} className="section" aria-labelledby={`h-${title}`}>
      <h2 id={`h-${title}`} className="rule-head">
        <span className="rule-num">{num(title)}</span>
        {title}
      </h2>
      {children}
    </section>
  )
}

function Links({ links }: { links: { label: string; href: string }[] }) {
  return links.map((l) => (
    <span key={l.href}>
      {' · '}
      <a href={l.href}>{l.label}</a>
    </span>
  ))
}

function Plumb() {
  return (
    <article className="feature" aria-labelledby="h-plumb">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4">
        <h3 id="h-plumb" className="feature-title">
          plumb
        </h3>
        <span className="meta">2026 · live</span>
      </div>
      <p className="row-line">{PLUMB.line}</p>
      <figure className="flow">
        <p className="meta">question → router →</p>
        <ul>
          {PLUMB.routes.map((r) => (
            <li key={r.route}>
              <span className="flow-route">{r.route}</span>
              {r.what}
            </li>
          ))}
        </ul>
        <figcaption className="meta">{PLUMB.eval}</figcaption>
      </figure>
      <p className="meta mt-3">
        {PLUMB.stack}
        <Links links={PLUMB.links} />
      </p>
    </article>
  )
}

function hyderabadTime() {
  return new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit' }).format(
    new Date(),
  )
}

function Clock() {
  const [time, setTime] = useState(hyderabadTime)
  useEffect(() => {
    const id = setInterval(() => setTime(hyderabadTime()), 30_000)
    return () => clearInterval(id)
  }, [])
  return <time>{time}</time>
}

// The site shows its own work: what it is set in, which commit is live, how fast it loaded.
function Colophon() {
  const [ms, setMs] = useState<number | null>(null)
  useEffect(() => {
    const read = () => {
      const nav = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined
      if (nav?.loadEventEnd) setMs(Math.round(nav.loadEventEnd))
    }
    // loadEventEnd is only filled in after the load handlers return.
    if (document.readyState === 'complete') setTimeout(read)
    else addEventListener('load', () => setTimeout(read), { once: true })
  }, [])

  return (
    <p className="meta">
      set in Source Serif 4 and IBM Plex Mono. built with Vite and React. commit{' '}
      <a href={`https://github.com/abhinay-hat/0xAbhinay/commit/${__COMMIT__}`}>{__COMMIT__}</a>
      {ms !== null && <>, this page loaded in {ms} ms</>}.
    </p>
  )
}

export default function App() {
  return (
    <div className="shell">
      <div className="topbar meta">
        <span>product ai engineer</span>
        <span>
          hyderabad · <Clock /> ist
        </span>
        <span>updated {__BUILT__}</span>
      </div>

      <header className="hero">
        <h1 className="name">
          Abhinay
          <br />
          Padidam
        </h1>
        <div className="hero-split">
          <div>
            <p className="thesis">Systems that show their work.</p>
            <p className="lede">
              I build AI products from raw, messy data: spreadsheets, phone calls, scanned IDs, marketplace feeds. The
              ones I trust say what they did. They show the SQL they ran or the source they read, ask when a question
              is ambiguous, and refuse when the data can’t answer.
            </p>
          </div>
          <PunchCard text={NAME} />
        </div>
        <ul className="proof" aria-label="numbers">
          {PROOF.map((p) => (
            <li key={p.n}>
              <span className="proof-n">{p.n}</span>
              <span className="meta">{p.label}</span>
            </li>
          ))}
        </ul>
      </header>

      <div className="layout">
        <nav className="index meta" aria-label="sections">
          <ol>
            {SECTIONS.map((s) => (
              <li key={s}>
                <a href={`#${s}`}>
                  <span className="rule-num">{num(s)}</span>
                  {s}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <main className="content">
          <Section title="work">
            <Plumb />
            <ol className="list">
              {WORK.map((w, i) => (
                <li key={w.name} className="row work-row">
                  {/* Year once per group, like a ledger. */}
                  <span className="meta row-year">{w.year !== WORK[i - 1]?.year && w.year}</span>
                  <h3 className="row-title">
                    {w.name}
                    {w.links.length === 0 && <span className="meta block font-normal">private</span>}
                  </h3>
                  <div>
                    <p className="row-line">{w.line}</p>
                    <p className="meta mt-1.5">
                      {w.stack}
                      <Links links={w.links} />
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </Section>

          <Section title="before">
            <ol className="list">
              {ROLES.map((r) => (
                <li key={r.org} className="row">
                  <span className="meta row-year">{r.years}</span>
                  <div>
                    <h3 className="row-title">
                      {r.title}, <span className="font-normal">{r.org}</span>
                    </h3>
                    <p className="row-line">{r.line}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Section>

          <Section title="now">
            <div className="row">
              <span className="meta row-year">{NOW_DATE}</span>
              <ul className="now">
                {NOW.map((n) => (
                  <li key={n}>{n}</li>
                ))}
              </ul>
            </div>
          </Section>

          <Section title="elsewhere">
            <ul className="elsewhere">
              {ELSEWHERE.map((e) => (
                <li key={e.label}>
                  <a href={e.href}>{e.label}</a>
                </li>
              ))}
            </ul>
          </Section>
        </main>
      </div>

      <footer className="footer">
        <p className="signoff">around whenever is useful.</p>
        <Colophon />
      </footer>
    </div>
  )
}
