import { Fragment, useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { IconContext } from '@phosphor-icons/react'
import { ArrowUpRightIcon } from '@phosphor-icons/react/dist/csr/ArrowUpRight'
import { ArrowBendDownRightIcon } from '@phosphor-icons/react/dist/csr/ArrowBendDownRight'
import { CheckIcon } from '@phosphor-icons/react/dist/csr/Check'
import { CommandIcon } from '@phosphor-icons/react/dist/csr/Command'
import { CopyIcon } from '@phosphor-icons/react/dist/csr/Copy'
import { EnvelopeSimpleIcon } from '@phosphor-icons/react/dist/csr/EnvelopeSimple'
import { FilmStripIcon } from '@phosphor-icons/react/dist/csr/FilmStrip'
import { GithubLogoIcon } from '@phosphor-icons/react/dist/csr/GithubLogo'
import { IdentificationCardIcon } from '@phosphor-icons/react/dist/csr/IdentificationCard'
import { LinkedinLogoIcon } from '@phosphor-icons/react/dist/csr/LinkedinLogo'
import { MapPinIcon } from '@phosphor-icons/react/dist/csr/MapPin'
import { MoonIcon } from '@phosphor-icons/react/dist/csr/Moon'
import { PanoramaIcon } from '@phosphor-icons/react/dist/csr/Panorama'
import { ProhibitIcon } from '@phosphor-icons/react/dist/csr/Prohibit'
import { SealCheckIcon } from '@phosphor-icons/react/dist/csr/SealCheck'
import { SealQuestionIcon } from '@phosphor-icons/react/dist/csr/SealQuestion'
import { SunIcon } from '@phosphor-icons/react/dist/csr/Sun'
import { TableIcon } from '@phosphor-icons/react/dist/csr/Table'
import { TerminalWindowIcon } from '@phosphor-icons/react/dist/csr/TerminalWindow'
import { UsbIcon } from '@phosphor-icons/react/dist/csr/Usb'
import { WalletIcon } from '@phosphor-icons/react/dist/csr/Wallet'
import { WaveformIcon } from '@phosphor-icons/react/dist/csr/Waveform'
import { ENTRY_COUNT, route as routeQuestion, SRC, type Result } from './ask'
import { EMAIL, LINKS, NOW, NOW_DATE, PROJECTS, ROLES, type Project } from './data'
import { routeNodes, Schematic, type Route, type Spec } from './schematic'

declare const __COMMIT__: string
declare const __BUILT__: string

// The input material each project starts from.
const GLYPH: Record<string, ReactNode> = {
  plumb: <TableIcon />,
  voicedub: <WaveformIcon />,
  maestro: <TerminalWindowIcon />,
  reelvault: <FilmStripIcon />,
  spazeo: <PanoramaIcon />,
  syncdrop: <UsbIcon />,
  fintrack: <WalletIcon />,
  documind: <IdentificationCardIcon />,
}
const ROUTE_ICON: Record<Route, ReactNode> = {
  answer: <SealCheckIcon weight="bold" />,
  ask: <SealQuestionIcon weight="bold" />,
  refuse: <ProhibitIcon weight="bold" />,
}
const STATUS: Record<Project['status'], string> = {
  live: 'Live',
  source: 'Public source',
  private: 'Private repo',
  site: 'Site only',
}

/* ------------------------------------------------------------------ theme */

type Theme = 'blueprint' | 'whiteprint'
function useTheme() {
  const [theme, setTheme] = useState<Theme>(() => (document.documentElement.dataset.theme as Theme) || 'whiteprint')
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      localStorage.setItem('theme', theme)
    } catch {
      /* private mode: the choice lasts this visit */
    }
  }, [theme])
  return [theme, () => setTheme((t) => (t === 'blueprint' ? 'whiteprint' : 'blueprint'))] as const
}

/* ---------------------------------------------------------------- console */

// The console's own drawing: how this page routes a question.
const CONSOLE_SPEC: Spec = {
  alt: 'This console: your question and a hand-written index go to a router. If an entry scores 2 or more it answers with numbered sources. If the words fit several entries it asks which one you meant. If nothing scores 2 it refuses.',
  nodes: {
    q: { t: 'Your question', s: 'typed or picked', h: [0, 1], v: [0, 0], k: 'io', n: 1 },
    ix: { t: 'Index', s: `${ENTRY_COUNT} hand-written entries`, h: [0, 2], v: [2, 0], k: 'store' },
    r: { t: 'Router', s: 'scores keyword hits', h: [1, 1], v: [1, 1], n: 2 },
    a: { t: 'Answer', s: 'an entry scores 2+', h: [2, 0], v: [0, 2], route: 'answer', n: 3 },
    ak: { t: 'Ask', s: 'words fit several', h: [2, 1], v: [1, 2], route: 'ask' },
    rf: { t: 'Refuse', s: 'nothing scores 2', h: [2, 2], v: [2, 2], route: 'refuse' },
    o1: { t: 'Cited answer', s: 'numbered sources', h: [3, 0], v: [0, 3], k: 'io', route: 'answer' },
    o2: { t: 'Choices', s: 'you pick one', h: [3, 1], v: [1, 3], k: 'io', route: 'ask' },
    o3: { t: 'Says so', s: 'no guess', h: [3, 2], v: [2, 3], k: 'io', route: 'refuse' },
  },
  edges: [['q', 'r'], ['ix', 'r'], ['r', 'a'], ['r', 'ak'], ['r', 'rf'], ['a', 'o1'], ['ak', 'o2'], ['rf', 'o3']],
  steps: [['q', 'ix'], ['r'], ['a', 'ak', 'rf'], ['o1', 'o2', 'o3']],
}

const PRESETS = ['What is plumb?', 'Which projects run locally?', 'Where has he worked?', 'Tell me about the app', 'What does he charge?']

// Turn {source} markers into numbered citations, plus the list they point at.
function cite(text: string) {
  const used: string[] = []
  const body = text.split(/(\{[a-z-]+\})/g).map((part, i) => {
    const m = part.match(/^\{([a-z-]+)\}$/)
    if (!m) return <Fragment key={i}>{part}</Fragment>
    const key = m[1]
    if (!SRC[key]) return null
    if (!used.includes(key)) used.push(key)
    const n = used.indexOf(key) + 1
    return (
      <a key={i} className="cite" href={SRC[key][1]} aria-label={`source ${n}: ${SRC[key][0]}`}>
        {n}
      </a>
    )
  })
  return { body, used }
}

function Console({ result, onAsk }: { result: Result | null; onAsk: (q: string) => void }) {
  const [q, setQ] = useState('')
  const input = useRef<HTMLInputElement>(null)
  const preview = q.trim() ? routeQuestion(q).route : null

  // "/" jumps to the question field from anywhere that isn't a field.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement
      if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(t.tagName)) {
        e.preventDefault()
        input.current?.focus()
      }
    }
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  }, [])

  const submit = (text: string) => {
    if (!text.trim()) return input.current?.focus()
    onAsk(text)
    setQ('')
  }
  const e = result?.entry
  const c = e ? cite(e.t) : null
  const project = e?.project ? PROJECTS.find((p) => p.id === e.project) : null

  return (
    <div className="console" id="ask">
      <form
        className="ask-form"
        onSubmit={(ev) => {
          ev.preventDefault()
          submit(q)
        }}
      >
        <label htmlFor="q" className="label">
          Ask about the work <kbd>/</kbd>
        </label>
        <div className="ask-row">
          <input
            ref={input}
            id="q"
            value={q}
            onChange={(ev) => setQ(ev.target.value)}
            placeholder="What is maestro?"
            autoComplete="off"
            spellCheck={false}
          />
          <button type="submit" className="btn-primary">
            Ask
          </button>
        </div>
        <p className="preview label" aria-live="polite">
          {preview ? (
            <>
              would route to <span className={`route-word ${preview}`}>{preview}</span>
            </>
          ) : (
            'or pick one'
          )}
        </p>
      </form>
      <div className="presets">
        {PRESETS.map((p) => (
          <button key={p} type="button" className="chip" onClick={() => submit(p)}>
            {p}
          </button>
        ))}
      </div>

      <div className="answer-box" aria-live="polite">
        {!result ? (
          <p className="answer-empty">
            Nothing asked yet. There is no model behind this box: it matches your words against {ENTRY_COUNT} entries
            written from the facts on this page, and shows you how it decided.
          </p>
        ) : (
          <div key={result.q + result.ms} className="answer-card" data-route={result.route}>
            <div className="answer-head">
              <span className={`stamp ${result.route}`}>
                {ROUTE_ICON[result.route]}
                {result.route}
              </span>
              <span className="asked">“{result.q}”</span>
            </div>
            {e && c ? (
              <>
                <p className="answer-text">{c.body}</p>
                {e.c && (
                  <div className="presets">
                    {e.c.map(([label, nq]) => (
                      <button key={label} type="button" className="chip" onClick={() => submit(nq)}>
                        <ArrowBendDownRightIcon /> {label}
                      </button>
                    ))}
                  </div>
                )}
                {c.used.length > 0 && (
                  <ol className="sources">
                    {c.used.map((k, i) => (
                      <li key={k}>
                        <span className="n">{i + 1}</span>
                        <a href={SRC[k][1]}>{SRC[k][0]}</a>
                        <span className="label">{SRC[k][2]}</span>
                      </li>
                    ))}
                  </ol>
                )}
                {project && (
                  <a className="go" href={`#${project.id}`}>
                    Open drawing {project.no}, {project.name} <ArrowBendDownRightIcon />
                  </a>
                )}
              </>
            ) : (
              <>
                <p className="answer-text">
                  Nothing in the index matches that well enough to answer. Nothing here is generated, so instead of
                  guessing it stops. Try one of these:
                </p>
                <div className="presets">
                  {['What is plumb?', 'What is he working on now?', 'Where has he worked?'].map((p) => (
                    <button key={p} type="button" className="chip" onClick={() => submit(p)}>
                      {p}
                    </button>
                  ))}
                </div>
              </>
            )}
            <p className="trace">
              {result.tokens.map((t, i) => (
                <span key={i} className={t.hit ? 'tok hit' : 'tok'}>
                  {t.w}
                </span>
              ))}
              <span className="why">
                {e
                  ? e.route === 'refuse'
                    ? `matched refuse rule “${e.id}”`
                    : e.route === 'ask'
                      ? `${e.amb}, so it asks`
                      : `“${e.id}” scored ${result.score}${result.runnerUp ? `, next “${result.runnerUp.id}” ${result.runnerUp.score}` : ''}`
                  : 'no entry scored 2 or more'}
                {' · '}
                {result.ms.toFixed(2)} ms
              </span>
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

/* -------------------------------------------------------------- plumb toy */

// A synthetic sheet. The routes below are written by hand to show plumb's three paths.
const SHEET = [
  { city: 'Hyderabad', month: '2026-03', orders: 412, revenue_inr: 184300 },
  { city: 'Hyderabad', month: '2026-04', orders: 377, revenue_inr: 169650 },
  { city: 'Pune', month: '2026-03', orders: 298, revenue_inr: 141200 },
  { city: 'Pune', month: '2026-04', orders: 341, revenue_inr: 152900 },
]
const inr = (n: number) => n.toLocaleString('en-IN')
const sum = (rows: typeof SHEET, k: 'orders' | 'revenue_inr') => rows.reduce((a, r) => a + r[k], 0)
const byCity = (k: 'orders' | 'revenue_inr') =>
  ['Hyderabad', 'Pune'].map((c) => [c, sum(SHEET.filter((r) => r.city === c), k)] as const)

type ToyAnswer = { route: Route; rows: number[]; sql?: string; out: ReactNode; follow?: [string, string][] }
const TOY: Record<string, ToyAnswer> = {
  'Total revenue in Hyderabad?': {
    route: 'answer',
    rows: [0, 1],
    sql: "SELECT SUM(revenue_inr)\nFROM sheet\nWHERE city = 'Hyderabad';",
    out: <>₹{inr(sum(SHEET.slice(0, 2), 'revenue_inr'))}</>,
  },
  'Which city did best?': {
    route: 'ask',
    rows: [],
    out: <>“Best” could mean orders or revenue. Which one?</>,
    follow: [
      ['By orders', 'Best city by orders'],
      ['By revenue', 'Best city by revenue'],
    ],
  },
  'Best city by orders': {
    route: 'answer',
    rows: [0, 1, 2, 3],
    sql: 'SELECT city, SUM(orders) AS orders\nFROM sheet\nGROUP BY city\nORDER BY orders DESC;',
    out: byCity('orders').map(([c, n]) => `${c} ${inr(n)}`).join(' · '),
  },
  'Best city by revenue': {
    route: 'answer',
    rows: [0, 1, 2, 3],
    sql: 'SELECT city, SUM(revenue_inr) AS revenue\nFROM sheet\nGROUP BY city\nORDER BY revenue DESC;',
    out: byCity('revenue_inr').map(([c, n]) => `${c} ₹${inr(n)}`).join(' · '),
  },
  'Why did Hyderabad orders drop in April?': {
    route: 'refuse',
    rows: [],
    out: <>The sheet counts orders; it doesn’t record why they change. No column can answer that, so it says so instead of guessing.</>,
  },
}
const TOY_QS = ['Total revenue in Hyderabad?', 'Which city did best?', 'Why did Hyderabad orders drop in April?']

function PlumbToy({ q, setQ }: { q: string | null; setQ: (q: string | null) => void }) {
  const a = q ? TOY[q] : null
  return (
    <div className="toy">
      <div className="toy-sheet">
        <table>
          <caption className="mono">sheet.csv · synthetic, 4 rows</caption>
          <thead>
            <tr>
              {Object.keys(SHEET[0]).map((k) => (
                <th key={k} scope="col">
                  {k}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {SHEET.map((r, i) => (
              <tr key={i} className={a?.rows.includes(i) ? 'on' : undefined}>
                <td>{r.city}</td>
                <td>{r.month}</td>
                <td className="num">{r.orders}</td>
                <td className="num">{inr(r.revenue_inr)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="toy-ask">
        <p className="label">Ask the sheet</p>
        <div className="presets">
          {TOY_QS.map((t) => (
            <button key={t} type="button" className="chip" aria-pressed={q === t} onClick={() => setQ(t)}>
              {t}
            </button>
          ))}
        </div>
        {a && q && (
          <div className="toy-out" data-route={a.route} key={q}>
            <span className={`stamp ${a.route}`}>
              {ROUTE_ICON[a.route]}
              {a.route}
            </span>
            {a.sql && <pre className="sql">{a.sql}</pre>}
            <p>{a.out}</p>
            {a.follow && (
              <div className="presets">
                {a.follow.map(([l, nq]) => (
                  <button key={l} type="button" className="chip" onClick={() => setQ(nq)}>
                    <ArrowBendDownRightIcon /> {l}
                  </button>
                ))}
              </div>
            )}
            <button type="button" className="tool" onClick={() => setQ(null)}>
              Clear
            </button>
          </div>
        )}
        <p className="note">
          Illustration on a made-up sheet: the routes and SQL here are written by hand. The real plumb takes your own
          file at <a href="https://plumb.iamabhinay.com">plumb.iamabhinay.com</a>.
        </p>
      </div>
    </div>
  )
}

/* ---------------------------------------------------------------- drawings */

function Sheet({ p }: { p: Project }) {
  const [toyQ, setToyQ] = useState<string | null>(null)
  const toyRoute = toyQ ? TOY[toyQ].route : undefined
  const lit = toyRoute ? routeNodes(p.spec, toyRoute) : undefined
  // Long pipelines (6+ stages) get the full sheet width, so they stay horizontal.
  const wide = Math.max(...Object.values(p.spec.nodes).map((n) => n.h[0])) >= 5

  return (
    <article className={wide ? 'sheet wide' : 'sheet'} id={p.id} aria-labelledby={`${p.id}-h`}>
      <header className="sheet-head">
        <span className="dwg mono">DWG {p.no}</span>
        <span className="glyph" aria-hidden="true">
          {GLYPH[p.id]}
        </span>
        <h3 id={`${p.id}-h`}>{p.name}</h3>
        <span className="label meta">
          {p.kind} · {p.year}
        </span>
        <span className={`status ${p.status}`}>{STATUS[p.status]}</span>
      </header>
      <div className="sheet-body">
        <div className="sheet-text">
          <p className="line">{p.line}</p>
          <ul className="stack" aria-label="Built with">
            {p.stack.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
          {p.links.length > 0 ? (
            <p className="links">
              {p.links.map((l) => (
                <a key={l.href} href={l.href}>
                  {l.label} <ArrowUpRightIcon />
                </a>
              ))}
            </p>
          ) : (
            <p className="label">Repo is private: no link to give.</p>
          )}
          {p.plate && (
            <figure className="plate">
              <img src={p.plate.src} alt={p.plate.caption} data-photo={p.plate.photo || undefined} loading="lazy" decoding="async" />
              <figcaption>
                <span className="lead">{p.plate.generated ? 'Not prior art: ' : 'Prior art: '}</span>
                <strong>{p.plate.caption}.</strong> {p.plate.why}
              </figcaption>
            </figure>
          )}
        </div>
        <Schematic spec={p.spec} lit={lit} route={toyRoute} />
      </div>
      {p.id === 'plumb' && <PlumbToy q={toyQ} setQ={setToyQ} />}
    </article>
  )
}

/* ------------------------------------------------------------ command menu */

type Cmd = { label: string; hint: string; run: () => void }

function CommandMenu({ open, onClose, cmds, onAsk }: { open: boolean; onClose: () => void; cmds: Cmd[]; onAsk: (q: string) => void }) {
  const dlg = useRef<HTMLDialogElement>(null)
  const [f, setF] = useState('')
  const [i, setI] = useState(0)
  const list = useMemo(() => {
    const m = cmds.filter((c) => (c.label + ' ' + c.hint).toLowerCase().includes(f.toLowerCase().trim()))
    return f.trim() ? [...m, { label: `Ask: “${f.trim()}”`, hint: 'console', run: () => onAsk(f.trim()) }] : m
  }, [cmds, f, onAsk])

  useEffect(() => {
    const d = dlg.current
    if (!d) return
    if (open && !d.open) {
      setF('')
      setI(0)
      d.showModal()
    } else if (!open && d.open) d.close()
  }, [open])

  const pick = (c: Cmd) => {
    onClose()
    c.run()
  }
  return (
    <dialog ref={dlg} className="cmdk" onClose={onClose} onClick={(e) => e.target === dlg.current && onClose()} aria-label="Command menu">
      <input
        autoFocus
        value={f}
        placeholder="Jump to a drawing, or type a question"
        aria-label="Filter commands"
        onChange={(e) => {
          setF(e.target.value)
          setI(0)
        }}
        onKeyDown={(e) => {
          if (e.key === 'ArrowDown') {
            e.preventDefault()
            setI((x) => Math.min(x + 1, list.length - 1))
          } else if (e.key === 'ArrowUp') {
            e.preventDefault()
            setI((x) => Math.max(x - 1, 0))
          } else if (e.key === 'Enter' && list[i]) {
            e.preventDefault()
            pick(list[i])
          }
        }}
      />
      <ul role="listbox" aria-label="Commands">
        {list.map((c, n) => (
          <li key={c.label} role="option" aria-selected={n === i}>
            <button type="button" onClick={() => pick(c)} onMouseMove={() => setI(n)}>
              <span>{c.label}</span>
              <span className="label">{c.hint}</span>
            </button>
          </li>
        ))}
        {list.length === 0 && <li className="label empty">Nothing matches.</li>}
      </ul>
    </dialog>
  )
}

/* ------------------------------------------------------------------- bits */

function Clock() {
  const fmt = () =>
    new Date().toLocaleTimeString('en-IN', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: false })
  const [t, setT] = useState(fmt)
  useEffect(() => {
    const id = setInterval(() => setT(fmt()), 20_000)
    return () => clearInterval(id)
  }, [])
  return <time>{t} IST</time>
}

function CopyEmail() {
  const [state, setState] = useState<'idle' | 'done' | 'fail'>('idle')
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setState('done')
    } catch {
      setState('fail')
    }
    setTimeout(() => setState('idle'), 1800)
  }
  return (
    <button type="button" className="tool" onClick={copy} aria-live="polite">
      {state === 'done' ? <CheckIcon /> : <CopyIcon />}
      {state === 'done' ? 'Copied' : state === 'fail' ? 'Copy blocked: select it instead' : 'Copy address'}
    </button>
  )
}

/* -------------------------------------------------------------------- app */

export default function App() {
  const [theme, toggleTheme] = useTheme()
  const [result, setResult] = useState<Result | null>(null)
  const [tally, setTally] = useState({ answer: 0, ask: 0, refuse: 0 })
  const [menu, setMenu] = useState(false)

  const ask = useCallback((q: string, scroll = true) => {
    const r = routeQuestion(q)
    setResult(r)
    setTally((t) => ({ ...t, [r.route]: t[r.route] + 1 }))
    const url = new URL(location.href)
    url.searchParams.set('q', q)
    history.replaceState(null, '', url)
    if (scroll)
      requestAnimationFrame(() =>
        document.querySelector('.answer-card')?.scrollIntoView({
          block: 'nearest',
          behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
        }),
      )
  }, [])

  // ?q= links open with the question already asked (once, even under StrictMode).
  const fromUrl = useRef(false)
  useEffect(() => {
    const q = new URLSearchParams(location.search).get('q')
    if (q && !fromUrl.current) ask(q, false)
    fromUrl.current = true
  }, [ask])

  // ⌘K / Ctrl K opens the menu, instantly: it's used too often to animate.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setMenu((m) => !m)
      }
    }
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  }, [])

  const go = (id: string) => () => document.getElementById(id)?.scrollIntoView()
  const cmds: Cmd[] = [
    { label: 'Ask a question', hint: 'console', run: () => document.getElementById('q')?.focus() },
    ...PROJECTS.map((p) => ({ label: `${p.name}`, hint: `drawing ${p.no}`, run: go(p.id) })),
    { label: 'Revision history', hint: 'roles', run: go('roles') },
    { label: 'General notes', hint: `now, ${NOW_DATE}`, run: go('now') },
    { label: 'Contact', hint: 'title block', run: go('contact') },
    { label: theme === 'blueprint' ? 'Switch to whiteprint' : 'Switch to blueprint', hint: 'theme', run: toggleTheme },
    { label: 'Copy email address', hint: EMAIL, run: () => navigator.clipboard?.writeText(EMAIL).catch(() => {}) },
    { label: 'GitHub', hint: 'abhinay-hat', run: () => window.open(LINKS.github, '_blank', 'noopener') },
    { label: 'LinkedIn', hint: 'abhinay-padidam', run: () => window.open(LINKS.linkedin, '_blank', 'noopener') },
  ]
  const lit = result ? routeNodes(CONSOLE_SPEC, result.route) : undefined

  return (
    <IconContext.Provider value={{ size: '1em', weight: 'regular' }}>
      <a className="skip" href="#ask">
        Skip to the question box
      </a>
      <header className="topbar">
        <a href="#top" className="who">
          Abhinay Padidam
        </a>
        <nav aria-label="Sections">
          <a href="#work">Drawings</a>
          <a href="#roles">Revisions</a>
          <a href="#now">Notes</a>
          <a href="#contact">Contact</a>
        </nav>
        <div className="top-tools">
          <button type="button" className="tool" onClick={toggleTheme} aria-label={`Switch to ${theme === 'blueprint' ? 'whiteprint' : 'blueprint'}`}>
            {theme === 'blueprint' ? <SunIcon /> : <MoonIcon />}
            <span className="hide-sm">{theme === 'blueprint' ? 'Whiteprint' : 'Blueprint'}</span>
          </button>
          <button type="button" className="tool" onClick={() => setMenu(true)} aria-label="Open command menu" aria-keyshortcuts="Meta+K Control+K">
            <CommandIcon /> <span className="hide-sm">K</span>
          </button>
        </div>
      </header>

      <main id="top">
        <section className="hero" aria-labelledby="hero-h">
          <div className="hero-copy">
            <h1 id="hero-h">
              Systems that <span>show their work.</span>
            </h1>
            <p className="lede">
              I’m Abhinay, a product AI engineer in Hyderabad. I build AI products from raw, messy data: spreadsheets,
              phone calls, scanned IDs. They answer with evidence, ask when a question is unclear, and refuse when the
              data can’t answer. This page works the same way. Ask it about me.
            </p>
            <Console result={result} onAsk={ask} />
          </div>
          <div className="hero-drawing">
            <Schematic spec={CONSOLE_SPEC} lit={lit} route={result?.route} controls={false} label="DWG 00 · this console" />
            <p className="tally label" aria-live="polite">
              This visit: <span className="route-word answer">{tally.answer} answered</span> ·{' '}
              <span className="route-word ask">{tally.ask} asked back</span> ·{' '}
              <span className="route-word refuse">{tally.refuse} refused</span>
            </p>
          </div>
        </section>

        <section className="work" id="work" aria-labelledby="work-h">
          <div className="section-head">
            <h2 id="work-h">Eight drawings</h2>
            <p>
              Each project drawn as the system it is. Press <b>Run</b> to watch data move through it, or <b>Step</b>{' '}
              one stage at a time. Beside each: the prior art it descends from.
            </p>
          </div>
          <nav className="index" aria-label="Drawing index">
            <table>
              <thead>
                <tr>
                  <th scope="col">Dwg</th>
                  <th scope="col">Title</th>
                  <th scope="col" className="hide-sm">
                    Kind
                  </th>
                  <th scope="col">Status</th>
                </tr>
              </thead>
              <tbody>
                {PROJECTS.map((p) => (
                  <tr key={p.id}>
                    <td className="mono">{p.no}</td>
                    <td>
                      <a href={`#${p.id}`}>{p.name}</a>
                    </td>
                    <td className="hide-sm">{p.kind}</td>
                    <td>
                      <span className={`status ${p.status}`}>{STATUS[p.status]}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </nav>
          {PROJECTS.map((p) => (
            <Sheet key={p.id} p={p} />
          ))}
        </section>

        <section className="roles" id="roles" aria-labelledby="roles-h">
          <h2 id="roles-h">Revision history</h2>
          <table className="revs">
            <thead>
              <tr>
                <th scope="col">Rev</th>
                <th scope="col">Years</th>
                <th scope="col">Role</th>
                <th scope="col" className="hide-sm">
                  Work
                </th>
              </tr>
            </thead>
            <tbody>
              {ROLES.map((r) => (
                <tr key={r.rev}>
                  <td className="rev">
                    <svg viewBox="0 0 32 28" aria-label={`Revision ${r.rev}`} role="img">
                      <path d="M16 1.5 L30.5 26.5 H1.5 Z" />
                      <text x="16" y="22" textAnchor="middle">
                        {r.rev}
                      </text>
                    </svg>
                  </td>
                  <td className="mono">{r.years}</td>
                  <td>
                    <strong>{r.title}</strong>
                    <span className="org">{r.org}</span>
                    <span className="show-sm">{r.line}</span>
                  </td>
                  <td className="hide-sm">{r.line}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="now" id="now" aria-labelledby="now-h">
          <h2 id="now-h">General notes</h2>
          <p className="label">As of {NOW_DATE}</p>
          <ol>
            {NOW.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ol>
        </section>
      </main>

      <footer className="titleblock" id="contact" aria-labelledby="contact-h">
        <figure className="plate place">
          <img src="/plates/hyderabad.webp" alt="Principal Street, Hyderabad, photographed in the 1880s" data-photo loading="lazy" decoding="async" />
          <figcaption>
            <span className="lead">Site: </span>
            <strong>Principal Street, Hyderabad, 1880s.</strong> Lala Deen Dayal.
          </figcaption>
        </figure>
        <div className="tb-grid">
          <div className="tb-cell tb-title">
            <div>
              <span className="label">Drawn by</span>
              <h2 id="contact-h">Abhinay Padidam</h2>
              <p>Product AI Engineer</p>
            </div>
            <dl className="tb-sheet">
              <div>
                <dt className="label">Sheet</dt>
                <dd className="mono">1 of 1</dd>
              </div>
              <div>
                <dt className="label">Scale</dt>
                <dd className="mono">NTS</dd>
              </div>
              <div>
                <dt className="label">Drawings</dt>
                <dd className="mono">00 to {PROJECTS[PROJECTS.length - 1].no}</dd>
              </div>
            </dl>
          </div>
          <div className="tb-cell">
            <span className="label">Location</span>
            <p>
              <MapPinIcon /> Hyderabad, India
            </p>
            <p className="mono">
              <Clock />
            </p>
          </div>
          <div className="tb-cell">
            <span className="label">Elsewhere</span>
            <p>
              <a href={LINKS.github}>
                <GithubLogoIcon /> GitHub
              </a>
            </p>
            <p>
              <a href={LINKS.linkedin}>
                <LinkedinLogoIcon /> LinkedIn
              </a>
            </p>
          </div>
          <div className="tb-cell tb-contact">
            <span className="label">Contact</span>
            <p>
              <a href={LINKS.email}>
                <EnvelopeSimpleIcon /> {EMAIL}
              </a>
            </p>
            <CopyEmail />
          </div>
          <div className="tb-cell tb-build">
            <span className="label">Build</span>
            <p className="mono">
              <a href={`https://github.com/abhinay-hat/0xAbhinay/commit/${__COMMIT__}`}>{__COMMIT__}</a>
            </p>
            <p className="mono">{__BUILT__}</p>
            <p className="label">
              <a href="/plates/CREDITS.md">Plate credits</a>
            </p>
            <p className="label">
              <a href="/llms.txt">llms.txt</a>
            </p>
          </div>
        </div>
      </footer>

      <CommandMenu open={menu} onClose={() => setMenu(false)} cmds={cmds} onAsk={ask} />
    </IconContext.Provider>
  )
}
