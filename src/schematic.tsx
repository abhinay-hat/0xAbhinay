import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import { PauseIcon } from '@phosphor-icons/react/dist/csr/Pause'
import { PlayIcon } from '@phosphor-icons/react/dist/csr/Play'
import { SkipForwardIcon } from '@phosphor-icons/react/dist/csr/SkipForward'

export type Route = 'answer' | 'ask' | 'refuse'
type Node = {
  t: string
  s: string
  h: [number, number] // grid cell in the horizontal layout
  v: [number, number] // grid cell in the vertical layout
  k?: 'io' | 'store'
  n?: number // callout number
  route?: Route
}
export type Spec = {
  alt: string
  nodes: Record<string, Node>
  edges: [string, string][]
  bounds?: { l: string; n: string[] }[]
  steps: string[][] // the order the drawing runs in, for Step / Play
  h?: { cw?: number; bw?: number }
  v?: { cw?: number; bw?: number }
}
type Placed = Node & { tl: string[]; sl: string[]; bh: number; cx: number; cy: number; x: number; y: number; w: number }
type O = 'h' | 'v'

function wrap(text: string, max: number) {
  const out: string[] = []
  let line = ''
  for (const w of text.split(' ').filter(Boolean)) {
    if (line && (line + ' ' + w).length > max) {
      out.push(line)
      line = w
    } else line = line ? `${line} ${w}` : w
  }
  if (line) out.push(line)
  return out
}

function layout(spec: Spec, o: O) {
  const cfg = { ...(o === 'h' ? { cw: 150, bw: 124 } : { cw: 118, bw: 104 }), ...spec[o] }
  const nodes: Record<string, Placed> = {}
  let maxBoxH = 0
  let cols = 0
  let rows = 0
  for (const [id, n] of Object.entries(spec.nodes)) {
    const tl = wrap(n.t, Math.floor((cfg.bw - 14) / 7.4))
    const sl = wrap(n.s, Math.floor((cfg.bw - 14) / 6.6))
    const bh = 14 + tl.length * 15 + sl.length * 13 + 6
    const [c, r] = n[o]
    nodes[id] = { ...n, tl, sl, bh, cx: 0, cy: 0, x: 0, y: 0, w: cfg.bw }
    maxBoxH = Math.max(maxBoxH, bh)
    cols = Math.max(cols, c + 1)
    rows = Math.max(rows, r + 1)
  }
  const ch = maxBoxH + (o === 'h' ? 34 : 30)
  const pad = o === 'h' ? 30 : 20
  for (const n of Object.values(nodes)) {
    const [c, r] = n[o]
    n.cx = pad + (c + 0.5) * cfg.cw
    n.cy = pad + (r + 0.5) * ch
    n.x = n.cx - cfg.bw / 2
    n.y = n.cy - n.bh / 2
  }
  return { nodes, W: cols * cfg.cw + pad * 2, H: rows * ch + pad * 2 }
}

// Orthogonal pipe from a to b: straight if aligned, otherwise a bus with two bends.
function pipe(a: Placed, b: Placed, o: O) {
  const dx = b.cx - a.cx
  const dy = b.cy - a.cy
  const horiz = o === 'h' ? Math.abs(dx) > 1 : Math.abs(dy) <= 1
  if (horiz) {
    const s = Math.sign(dx)
    const x1 = a.cx + (s * a.w) / 2
    const x2 = b.cx - (s * b.w) / 2 - s * 3
    if (Math.abs(dy) < 1) return `M${x1},${a.cy} H${x2}`
    const bus = (x1 + b.cx - (s * b.w) / 2) / 2
    return `M${x1},${a.cy} H${bus} V${b.cy} H${x2}`
  }
  const s = Math.sign(dy)
  const y1 = a.cy + (s * a.bh) / 2
  const y2 = b.cy - (s * b.bh) / 2 - s * 3
  if (Math.abs(dx) < 1) return `M${a.cx},${y1} V${y2}`
  const bus = (y1 + b.cy - (s * b.bh) / 2) / 2
  return `M${a.cx},${y1} V${bus} H${b.cx} V${y2}`
}

/** Nodes lit by a route: the shared trunk plus that route's branch. */
export function routeNodes(spec: Spec, route: Route) {
  return new Set(
    Object.entries(spec.nodes)
      .filter(([, n]) => !n.route || n.route === route)
      .map(([id]) => id),
  )
}

const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches

export function Schematic({
  spec,
  lit,
  route,
  controls = true,
  label,
}: {
  spec: Spec
  lit?: Set<string> // lit from outside (the console, the plumb toy)
  route?: Route // colours the lit path by route
  controls?: boolean
  label?: string
}) {
  const box = useRef<HTMLDivElement>(null)
  const [o, setO] = useState<O>('h')
  const [width, setWidth] = useState(0)
  const [step, setStep] = useState(-1)
  const [playing, setPlaying] = useState(false)
  const uid = useId().replace(/:/g, '')

  // Horizontal only if the text stays at >= 85% of its natural size.
  useLayoutEffect(() => {
    const el = box.current
    if (!el) return
    const hW = layout(spec, 'h').W
    const ro = new ResizeObserver(([e]) => {
      const avail = e.contentRect.width
      setWidth(avail)
      setO(avail >= hW * 0.85 ? 'h' : 'v')
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [spec])

  useEffect(() => {
    if (!playing) return
    const id = setInterval(() => {
      setStep((s) => {
        if (s >= spec.steps.length - 1) {
          setPlaying(false)
          return s
        }
        return s + 1
      })
    }, 650)
    return () => clearInterval(id)
  }, [playing, spec.steps.length])

  const stepLit = step >= 0 ? new Set(spec.steps.slice(0, step + 1).flat()) : null
  const on = lit ?? stepLit
  const { nodes, W, H } = layout(spec, o)
  const tone = route ?? 'answer'

  const next = () => {
    setPlaying(false)
    setStep((s) => (s >= spec.steps.length - 1 ? -1 : s + 1))
  }
  const play = () => {
    if (playing) return setPlaying(false)
    if (reduced()) return next() // reduced motion: one step per press, no autoplay
    setStep(0)
    setPlaying(true)
  }

  return (
    <figure className="schematic" data-tone={tone}>
      {/* Zone references along the frame, as on an engineering sheet. */}
      <div className="zones zones-x" aria-hidden="true">
        {['1', '2', '3', '4'].map((z) => (
          <span key={z}>{z}</span>
        ))}
      </div>
      <div className="zones zones-y" aria-hidden="true">
        {['A', 'B', 'C'].map((z) => (
          <span key={z}>{z}</span>
        ))}
      </div>
      <div ref={box} className="schematic-canvas">
        {width > 0 && (
          <svg
            viewBox={`0 0 ${W} ${H}`}
            width={Math.min(width, W * 1.2)}
            role="img"
            aria-labelledby={`${uid}t`}
            className={on ? 'has-lit' : undefined}
          >
            <title id={`${uid}t`}>{spec.alt}</title>
            <defs>
              <marker id={`${uid}a`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                <path d="M0,1 L10,5 L0,9 z" className="arrow" />
              </marker>
              <marker id={`${uid}h`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                <path d="M0,1 L10,5 L0,9 z" className="arrow lit" />
              </marker>
            </defs>
            {spec.bounds?.map((b) => {
              const ns = b.n.map((k) => nodes[k])
              const px = o === 'h' ? 7 : 12
              const py = o === 'h' ? 14 : 7
              const x = Math.min(...ns.map((n) => n.x)) - px
              const y = Math.min(...ns.map((n) => n.y)) - py
              const x2 = Math.max(...ns.map((n) => n.x + n.w)) + px
              const y2 = Math.max(...ns.map((n) => n.y + n.bh)) + py
              const tw = b.l.length * 7.2 + 10
              const cy = (y + y2) / 2
              return (
                <g key={b.l}>
                  <rect className="bound" x={x} y={y} width={x2 - x} height={y2 - y} />
                  {o === 'h' ? (
                    <>
                      <rect className="bound-bg" x={x2 - tw - 10} y={y - 7} width={tw} height={14} />
                      <text className="bound-l" x={x2 - tw - 5} y={y + 3.5}>
                        {b.l}
                      </text>
                    </>
                  ) : (
                    <>
                      <rect className="bound-bg" x={x - 7} y={cy - tw / 2} width={14} height={tw} />
                      <text className="bound-l" x={x} y={cy} textAnchor="middle" dominantBaseline="central" transform={`rotate(-90 ${x} ${cy})`}>
                        {b.l}
                      </text>
                    </>
                  )}
                </g>
              )
            })}
            {spec.edges.map(([f, t]) => {
              const isLit = !!on && on.has(f) && on.has(t)
              return (
                <path
                  key={f + t}
                  d={pipe(nodes[f], nodes[t], o)}
                  pathLength={1}
                  className={isLit ? 'edge lit' : 'edge'}
                  markerEnd={`url(#${uid}${isLit ? 'h' : 'a'})`}
                />
              )
            })}
            {Object.entries(nodes).map(([id, n]) => (
              <g key={id} className={on?.has(id) ? 'node lit' : 'node'}>
                <rect className="n-box" x={n.x} y={n.y} width={n.w} height={n.bh} rx={n.k === 'io' ? 11 : 0} />
                {n.k === 'store' && <line className="n-box" x1={n.x} x2={n.x + n.w} y1={n.y + 5} y2={n.y + 5} />}
                {n.tl.map((line, i) => (
                  <text key={i} className="n-t" x={n.cx} y={n.y + 22 + i * 15} textAnchor="middle">
                    {line}
                  </text>
                ))}
                {n.sl.map((line, i) => (
                  <text key={i} className="n-s" x={n.cx} y={n.y + 21 + n.tl.length * 15 + i * 13} textAnchor="middle">
                    {line}
                  </text>
                ))}
                {n.n && (
                  <>
                    <circle className="callout" cx={n.x} cy={n.y} r={9} />
                    <text className="callout-t" x={n.x} y={n.y + 3.8} textAnchor="middle">
                      {n.n}
                    </text>
                  </>
                )}
              </g>
            ))}
          </svg>
        )}
      </div>
      {(controls || label) && (
        <figcaption className="schematic-bar">
          {label && <span className="label">{label}</span>}
          {controls && (
            <span className="schematic-controls">
              <button type="button" className="tool" onClick={play} aria-pressed={playing}>
                {playing ? <PauseIcon size={14} weight="bold" /> : <PlayIcon size={14} weight="bold" />}
                {playing ? 'Pause' : 'Run'}
              </button>
              <button type="button" className="tool" onClick={next}>
                <SkipForwardIcon size={14} weight="bold" />
                Step
              </button>
              <output className="label" aria-live="polite">
                {step < 0 ? 'idle' : `stage ${step + 1} of ${spec.steps.length}`}
              </output>
            </span>
          )}
        </figcaption>
      )}
    </figure>
  )
}
