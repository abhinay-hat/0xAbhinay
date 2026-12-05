// Every fact on the site lives here. Source of truth: concepts/BRIEF.md.
type Node = {
  t: string
  s: string
  h: [number, number] // grid cell in the horizontal layout
  v: [number, number] // grid cell in the vertical layout
  k?: 'io' | 'store'
  n?: number // callout number
  route?: 'answer' | 'ask' | 'refuse'
}
export type Spec = {
  alt: string
  nodes: Record<string, Node>
  edges: [string, string][]
  bounds?: { l: string; n: string[] }[]
  steps: string[][] // the order the drawing runs in, for Step / Play
  h?: { cw?: number; bw?: number } // layout hints (unused by the current drawing)
  v?: { cw?: number; bw?: number }
}

export type Link = { label: string; href: string }

export type Project = {
  id: string
  no: string
  name: string
  year: string
  kind: string
  line: string
  stack: string[]
  links: Link[]
  status: 'live' | 'source' | 'private' | 'site'
  plate?: { src: string; caption: string; why: string; photo?: boolean; generated?: boolean }
  spec: Spec
}

export const PROJECTS: Project[] = [
  {
    id: 'plumb',
    no: '01',
    name: 'plumb',
    year: '2026',
    kind: 'Spreadsheet Q&A',
    line: 'Ask a spreadsheet a question in English. Every question takes one of three routes, and the answer says which: it runs SQL on DuckDB and shows the query, asks what an ambiguous term means, or says the columns can’t answer.',
    stack: ['FastAPI', 'DuckDB', 'React', 'open-weight models'],
    links: [
      { label: 'Try plumb', href: 'https://plumb.iamabhinay.com' },
      { label: 'Source', href: 'https://github.com/abhinay-hat/plumb' },
    ],
    status: 'live',
    plate: {
      src: '/plates/plumb.webp',
      photo: true,
      caption: 'Hollerith punched card, 1895',
      why: 'A census table you could ask questions of, by machine.',
    },
    spec: {
      alt: 'plumb: a question and the spreadsheet’s columns go to a router, which sends it one of three ways. Answer runs SQL on DuckDB and returns the result with the query shown. Ask returns a clarifying question. Refuse says the columns can’t answer.',
      nodes: {
        q: { t: 'Question', s: 'plain English', h: [0, 1], v: [0, 0], k: 'io', n: 1 },
        sh: { t: 'Spreadsheet', s: 'its columns', h: [0, 2], v: [2, 0], k: 'store' },
        r: { t: 'Router', s: 'one route per question', h: [1, 1], v: [1, 1], n: 2 },
        a: { t: 'Answer', s: 'the data can answer', h: [2, 0], v: [0, 2], route: 'answer', n: 3 },
        ak: { t: 'Ask', s: 'a term is ambiguous', h: [2, 1], v: [1, 2], route: 'ask' },
        rf: { t: 'Refuse', s: 'columns can’t answer', h: [2, 2], v: [2, 2], route: 'refuse' },
        d: { t: 'DuckDB', s: 'runs the SQL', h: [3, 0], v: [0, 3], k: 'store', route: 'answer' },
        o1: { t: 'Result + query', s: 'the SQL is shown', h: [4, 0], v: [0, 4], k: 'io', route: 'answer' },
        o2: { t: 'Asks what you meant', s: '', h: [3, 1], v: [1, 3], k: 'io', route: 'ask' },
        o3: { t: 'Says so', s: 'no answer given', h: [3, 2], v: [2, 3], k: 'io', route: 'refuse' },
      },
      edges: [['q', 'r'], ['sh', 'r'], ['r', 'a'], ['r', 'ak'], ['r', 'rf'], ['a', 'd'], ['d', 'o1'], ['ak', 'o2'], ['rf', 'o3']],
      steps: [['q', 'sh'], ['r'], ['a', 'ak', 'rf'], ['d', 'o2', 'o3'], ['o1']],
    },
  },
  {
    id: 'voicedub',
    no: '02',
    name: 'Voice-Dub',
    year: '2026',
    kind: 'Dubbing pipeline',
    line: 'Dubs video from 20+ languages into English in each speaker’s cloned voice, lips resynced. Runs on one local GPU.',
    stack: ['faster-whisper large-v3', 'pyannote', 'SeamlessM4T v2', 'XTTS-v2', 'LatentSync'],
    links: [{ label: 'Source', href: 'https://github.com/abhinay-hat/Voice-Dub' }],
    status: 'source',
    plate: {
      src: '/plates/voicedub.webp',
      caption: 'Edison, Phonograph patent, 1880',
      why: 'The first machine that recorded a voice and played it back.',
    },
    spec: {
      alt: 'Voice-Dub: source video passes through faster-whisper, pyannote, SeamlessM4T v2, XTTS-v2 and LatentSync, all on one local GPU, and comes out as dubbed English video.',
      nodes: {
        in: { t: 'Video', s: '20+ languages', h: [0, 0], v: [0, 0], k: 'io' },
        w: { t: 'faster-whisper', s: 'transcribe', h: [1, 0], v: [0, 1], n: 1 },
        p: { t: 'pyannote', s: 'who spoke when', h: [2, 0], v: [0, 2], n: 2 },
        m: { t: 'SeamlessM4T v2', s: 'translate', h: [3, 0], v: [0, 3], n: 3 },
        x: { t: 'XTTS-v2', s: 'cloned voice', h: [4, 0], v: [0, 4], n: 4 },
        l: { t: 'LatentSync', s: 'lips resynced', h: [5, 0], v: [0, 5], n: 5 },
        out: { t: 'Dubbed video', s: 'English', h: [6, 0], v: [0, 6], k: 'io' },
      },
      edges: [['in', 'w'], ['w', 'p'], ['p', 'm'], ['m', 'x'], ['x', 'l'], ['l', 'out']],
      bounds: [{ l: 'ONE LOCAL GPU', n: ['w', 'p', 'm', 'x', 'l'] }],
      steps: [['in'], ['w'], ['p'], ['m'], ['x'], ['l'], ['out']],
      h: { cw: 142 },
    },
  },
  {
    id: 'maestro',
    no: '03',
    name: 'maestro',
    year: '2026',
    kind: 'Agent terminal',
    line: 'A terminal that runs Claude Code, Codex, Gemini and opencode side by side. Routes each task by complexity, shows live context use per agent, hands the session off at the limit.',
    stack: ['TypeScript'],
    links: [],
    status: 'private',
    plate: {
      src: '/plates/maestro.webp',
      caption: 'Clausen, switchboard plug patent, 1902',
      why: 'Switchboards routed every call to the right line by hand.',
    },
    spec: {
      alt: 'maestro: a task goes to a router that sizes it by complexity and sends it to one of Claude Code, Codex, Gemini or opencode, running side by side in one terminal. A context meter tracks each agent and hands the session off at the limit.',
      nodes: {
        t: { t: 'Task', s: '', h: [0, 1.5], v: [1.5, 0], k: 'io' },
        r: { t: 'Router', s: 'by complexity', h: [1, 1.5], v: [1.5, 1], n: 1 },
        a1: { t: 'Claude Code', s: '', h: [2, 0], v: [0, 2], n: 2 },
        a2: { t: 'Codex', s: '', h: [2, 1], v: [1, 2] },
        a3: { t: 'Gemini', s: '', h: [2, 2], v: [2, 2] },
        a4: { t: 'opencode', s: '', h: [2, 3], v: [3, 2] },
        c: { t: 'Context meter', s: 'live, per agent', h: [3, 1.5], v: [1.5, 3], n: 3 },
        hd: { t: 'Handoff', s: 'at the limit', h: [4, 1.5], v: [1.5, 4], k: 'io', n: 4 },
      },
      edges: [['t', 'r'], ['r', 'a1'], ['r', 'a2'], ['r', 'a3'], ['r', 'a4'], ['a1', 'c'], ['a2', 'c'], ['a3', 'c'], ['a4', 'c'], ['c', 'hd']],
      bounds: [{ l: 'ONE TERMINAL', n: ['a1', 'a2', 'a3', 'a4'] }],
      steps: [['t'], ['r'], ['a1', 'a2', 'a3', 'a4'], ['c'], ['hd']],
      v: { cw: 82, bw: 74 },
    },
  },
  {
    id: 'reelvault',
    no: '04',
    name: 'reel-vault',
    year: '2026',
    kind: 'Local archive',
    line: 'A local-first archive of 2,865 saved reels. Whisper and OCR pull out what was said and shown; a local Qwen model tags it; an MCP server lets Claude search it.',
    stack: ['Vite', 'Hono', 'node:sqlite', 'mlx-whisper', 'MCP'],
    links: [],
    status: 'private',
    plate: {
      src: '/plates/reelvault.webp',
      caption: 'Edison, Kinetoscope patent, 1893',
      why: 'A machine for short loops of film, watched one at a time.',
    },
    spec: {
      alt: 'reel-vault: 2,865 saved reels go through mlx-whisper for speech and OCR for on-screen text, a local Qwen model tags them, node:sqlite stores them, and an MCP server lets Claude search them. Everything except Claude runs locally.',
      nodes: {
        r: { t: 'Saved reels', s: '2,865', h: [0, 0.5], v: [0.5, 0], k: 'io', n: 1 },
        w: { t: 'mlx-whisper', s: 'what was said', h: [1, 0], v: [0, 1], n: 2 },
        o: { t: 'OCR', s: 'what was shown', h: [1, 1], v: [1, 1] },
        q: { t: 'Qwen (local)', s: 'tags', h: [2, 0.5], v: [0.5, 2], n: 3 },
        s: { t: 'node:sqlite', s: 'the archive', h: [3, 0.5], v: [0.5, 3], k: 'store', n: 4 },
        m: { t: 'MCP server', s: 'search tools', h: [4, 0.5], v: [0.5, 4] },
        c: { t: 'Claude', s: 'searches it', h: [5, 0.5], v: [0.5, 5], k: 'io' },
      },
      edges: [['r', 'w'], ['r', 'o'], ['w', 'q'], ['o', 'q'], ['q', 's'], ['s', 'm'], ['m', 'c']],
      bounds: [{ l: 'LOCAL', n: ['r', 'w', 'o', 'q', 's', 'm'] }],
      steps: [['r'], ['w', 'o'], ['q'], ['s'], ['m'], ['c']],
    },
  },
  {
    id: 'spazeo',
    no: '05',
    name: 'Spazeo',
    year: '2026',
    kind: '3D property tours',
    line: '360° property tours that turn into Gaussian-splat 3D scenes, with scene analysis and virtual staging.',
    stack: ['Next.js', 'Convex', 'Qwen'],
    links: [{ label: 'spazeo.io', href: 'https://spazeo.io' }],
    status: 'site',
    plate: {
      src: '/plates/spazeo.webp',
      caption: 'Martens, Megaskop panoramic camera, 1845',
      why: 'A camera built to take in a whole room in one sweep.',
    },
    spec: {
      alt: 'Spazeo: a 360 degree property tour becomes a Gaussian-splat 3D scene, which feeds scene analysis and virtual staging.',
      nodes: {
        t: { t: '360° tour', s: 'property', h: [0, 0.5], v: [0.5, 0], k: 'io' },
        g: { t: 'Gaussian splat', s: '3D scene', h: [1, 0.5], v: [0.5, 1] },
        a: { t: 'Scene analysis', s: '', h: [2, 0], v: [0, 2] },
        s: { t: 'Virtual staging', s: '', h: [2, 1], v: [1, 2] },
      },
      edges: [['t', 'g'], ['g', 'a'], ['g', 's']],
      steps: [['t'], ['g'], ['a', 's']],
    },
  },
  {
    id: 'syncdrop',
    no: '06',
    name: 'SyncDrop',
    year: '2026',
    kind: 'macOS menu-bar app',
    line: 'macOS menu-bar app that syncs chosen folders to whatever drive you plug in.',
    stack: ['Swift'],
    links: [{ label: 'Source', href: 'https://github.com/abhinay-hat/SyncDrop' }],
    status: 'source',
    plate: {
      src: '/plates/syncdrop.webp',
      photo: true,
      caption: 'Card catalogue drawers',
      why: 'Every folder in its drawer, wherever the cabinet goes.',
    },
    spec: {
      alt: 'SyncDrop: a macOS menu-bar app syncs the folders you chose to whatever drive is plugged in.',
      nodes: {
        f: { t: 'Chosen folders', s: '', h: [0, 0], v: [0, 0], k: 'store' },
        a: { t: 'Menu-bar app', s: 'watches for a drive', h: [1, 0], v: [0, 1] },
        d: { t: 'Any drive', s: 'you plug in', h: [2, 0], v: [0, 2], k: 'io' },
      },
      edges: [['f', 'a'], ['a', 'd']],
      bounds: [{ l: 'macOS', n: ['f', 'a'] }],
      steps: [['f'], ['a'], ['d']],
    },
  },
  {
    id: 'fintrack',
    no: '07',
    name: 'FinTrack',
    year: '2026',
    kind: 'Mobile app',
    line: 'Offline personal finance for India. Accounts, budgets and recurring payments; the data stays on the phone.',
    stack: ['React Native', 'Expo'],
    links: [{ label: 'Source', href: 'https://github.com/abhinay-hat/FinTrack' }],
    status: 'source',
    plate: {
      src: '/plates/fintrack.webp',
      photo: true,
      caption: 'Pitti family account ledger, 1516',
      why: 'A household’s money, kept in one book that never left the house.',
    },
    spec: {
      alt: 'FinTrack: accounts, budgets and recurring payments are all stored on the phone. Nothing goes to a server.',
      nodes: {
        a: { t: 'Accounts', s: '', h: [0, 0], v: [0, 0] },
        b: { t: 'Budgets', s: '', h: [0, 1], v: [1, 0] },
        r: { t: 'Recurring', s: 'payments', h: [0, 2], v: [2, 0] },
        s: { t: 'On-phone data', s: 'offline', h: [1, 1], v: [1, 1], k: 'store' },
      },
      edges: [['a', 's'], ['b', 's'], ['r', 's']],
      bounds: [{ l: 'THE PHONE', n: ['a', 'b', 'r', 's'] }],
      steps: [['a', 'b', 'r'], ['s']],
      v: { cw: 92, bw: 84 },
    },
  },
  {
    id: 'documind',
    no: '08',
    name: 'DocuMind',
    year: '2025',
    kind: 'ID extraction',
    line: 'PAN and Aadhaar extraction with Moondream behind FastAPI. Identity documents never leave the machine.',
    stack: ['Moondream', 'FastAPI'],
    links: [{ label: 'Source', href: 'https://github.com/abhinay-hat/DocuMind' }],
    status: 'source',
    plate: {
      src: '/plates/documind.webp',
      generated: true,
      caption: 'An ID card under a reading lens, drawn for this site',
      why: 'No public-domain plate fits, so this one was generated in the manner of a patent sheet. It is not a real patent.',
    },
    spec: {
      alt: 'DocuMind: a PAN or Aadhaar scan goes to FastAPI, Moondream reads it, and extracted fields come back. All on the same machine.',
      nodes: {
        i: { t: 'PAN / Aadhaar', s: 'scan', h: [0, 0], v: [0, 0], k: 'io' },
        f: { t: 'FastAPI', s: '', h: [1, 0], v: [0, 1] },
        m: { t: 'Moondream', s: 'reads it', h: [2, 0], v: [0, 2] },
        o: { t: 'Fields', s: 'extracted', h: [3, 0], v: [0, 3], k: 'io' },
      },
      edges: [['i', 'f'], ['f', 'm'], ['m', 'o']],
      bounds: [{ l: 'THIS MACHINE', n: ['i', 'f', 'm', 'o'] }],
      steps: [['i'], ['f'], ['m'], ['o']],
    },
  },
]

export const ROLES = [
  {
    rev: 'C',
    years: '2025–',
    title: 'AI Product Engineer',
    org: 'ASBL, Hyderabad',
    line: 'Speech pipelines, document extraction, and retrieval assistants.',
  },
  {
    rev: 'B',
    years: '2024–25',
    title: 'Founding AI Engineer',
    org: 'Delta Analytics',
    line: 'Marketplace data for consumer brands in India: crawlers across 12 platforms, 22 purchase-order extractors in production since January 2025, an MCP server with OAuth 2.1.',
  },
  {
    rev: 'A',
    years: '2023–24',
    title: 'Junior Data Analyst',
    org: 'Affixious, Noida',
    line: 'Power BI, SQL, route analysis.',
  },
]

export const NOW_DATE = '2026-10'
export const NOW = [
  'Writing an agent harness in plain Python with no framework, to learn what the ones I use are doing.',
  'Speccing maestro’s second router: pick the agent by task, not by habit.',
  'Getting FinTrack through app-store review.',
]

export const EMAIL = 'abhinaypadidam97@gmail.com'
export const LINKS = {
  github: 'https://github.com/abhinay-hat',
  linkedin: 'https://www.linkedin.com/in/abhinay-padidam',
  email: `mailto:${EMAIL}`,
}

export const byId = (id: string | null) => PROJECTS.find(p => p.id === id)
