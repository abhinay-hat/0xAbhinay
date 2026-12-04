// The console's index: hand-written entries, matched by keyword. No model, no server.
// Text uses {source-key} markers; each becomes a numbered citation.
import type { Route } from './schematic'

export const SRC: Record<string, [label: string, href: string, kind: string]> = {
  intro: ['Intro', '#top', 'this page'],
  plumb: ['Drawing 01 · plumb', '#plumb', 'this page'],
  voicedub: ['Drawing 02 · Voice-Dub', '#voicedub', 'this page'],
  maestro: ['Drawing 03 · maestro', '#maestro', 'this page'],
  reelvault: ['Drawing 04 · reel-vault', '#reelvault', 'this page'],
  spazeo: ['Drawing 05 · Spazeo', '#spazeo', 'this page'],
  syncdrop: ['Drawing 06 · SyncDrop', '#syncdrop', 'this page'],
  fintrack: ['Drawing 07 · FinTrack', '#fintrack', 'this page'],
  documind: ['Drawing 08 · DocuMind', '#documind', 'this page'],
  work: ['Sheet index', '#work', 'this page'],
  roles: ['Revision history', '#roles', 'this page'],
  now: ['General notes · 2026-10', '#now', 'this page'],
  links: ['Title block · contact', '#contact', 'this page'],
  'plumb-live': ['plumb.iamabhinay.com', 'https://plumb.iamabhinay.com', 'live'],
  'plumb-src': ['github.com/abhinay-hat/plumb', 'https://github.com/abhinay-hat/plumb', 'source'],
  'vd-src': ['github.com/abhinay-hat/Voice-Dub', 'https://github.com/abhinay-hat/Voice-Dub', 'source'],
  'sd-src': ['github.com/abhinay-hat/SyncDrop', 'https://github.com/abhinay-hat/SyncDrop', 'source'],
  'ft-src': ['github.com/abhinay-hat/FinTrack', 'https://github.com/abhinay-hat/FinTrack', 'source'],
  'dm-src': ['github.com/abhinay-hat/DocuMind', 'https://github.com/abhinay-hat/DocuMind', 'source'],
  'spazeo-site': ['spazeo.io', 'https://spazeo.io', 'site'],
  gh: ['github.com/abhinay-hat', 'https://github.com/abhinay-hat', 'profile'],
  li: ['linkedin.com/in/abhinay-padidam', 'https://www.linkedin.com/in/abhinay-padidam', 'profile'],
  mail: ['abhinaypadidam97@gmail.com', 'mailto:abhinaypadidam97@gmail.com', 'email'],
}

export type Entry = {
  id: string
  route: Route
  k: Record<string, number>
  t: string
  c?: [label: string, question: string][] // clarifying choices (ASK)
  amb?: string
  project?: string // whose drawing this answer points at
}

const PROJECT_QS: [string, string][] = [
  ['plumb', 'What is plumb?'],
  ['Voice-Dub', 'What is Voice-Dub?'],
  ['maestro', 'What is maestro?'],
  ['reel-vault', 'What is reel-vault?'],
  ['Spazeo', 'What is Spazeo?'],
  ['SyncDrop', 'What is SyncDrop?'],
  ['FinTrack', 'What is FinTrack?'],
  ['DocuMind', 'What is DocuMind?'],
]

// Refuse rules come first: on a tie they win.
export const INDEX: Entry[] = [
  { id: 'pay', route: 'refuse', k: { salary: 5, ctc: 5, compensation: 5, pay: 4, paid: 4, rate: 4, hourly: 5, charge: 4, 'how much': 3, expected: 2, package: 3, earn: 5, earns: 5 },
    t: 'The site holds no figures on pay, rates or expectations, so there is nothing to answer from, and it won’t estimate. Ask him directly{mail}.' },
  { id: 'personal', route: 'refuse', k: { age: 5, 'how old': 5, born: 5, birthday: 5, married: 5, wife: 5, girlfriend: 5, family: 4, religion: 5, caste: 5, politics: 5, political: 5, height: 5, hobby: 4, hobbies: 4, food: 5, movie: 5, music: 4, sport: 4, favourite: 3, favorite: 3 },
    t: 'Personal questions aren’t in the index. The site only holds his work: projects, roles, what he’s doing now, and how to reach him{links}.' },
  { id: 'privatecontact', route: 'refuse', k: { 'phone number': 5, whatsapp: 5, address: 4, 'home address': 5, 'call him': 4, 'mobile number': 5 },
    t: 'Only public links are in the index: email, GitHub and LinkedIn{links}. No phone number or address.' },
  { id: 'avail', route: 'refuse', k: { hire: 5, hiring: 5, available: 5, availability: 5, 'notice period': 5, relocate: 5, relocation: 5, visa: 5, freelance: 4, 'open to': 4, remote: 3 },
    t: 'The site doesn’t hold availability, notice periods or relocation plans, so it can’t answer. Only he can{mail}.' },
  { id: 'edu', route: 'refuse', k: { degree: 5, college: 5, university: 5, education: 5, gpa: 5, graduated: 5, graduate: 4, school: 4, study: 5, studied: 5, certification: 4 },
    t: 'Education isn’t in the site’s data. The index covers his roles from 2023 onward{roles} and his projects, nothing earlier.' },
  { id: 'names', route: 'refuse', k: { client: 5, customer: 5, 'co founder': 5, cofounder: 5, colleague: 4, boss: 4, manager: 3 },
    t: 'The site doesn’t name clients or the people he worked with. For Delta Analytics it says only what the work was{roles}.' },

  { id: 'ask-voice', route: 'ask', k: { voice: 2, speech: 2, audio: 2, calls: 2, 'phone calls': 2, transcription: 2, transcribe: 2, whisper: 2 },
    amb: 'voice and speech work shows up in three places',
    t: 'Voice and speech work shows up in three places. Which one did you mean?',
    c: [['Voice-Dub, the dubbing pipeline', 'What is Voice-Dub?'], ['Speech pipelines at ASBL', 'What does he do at ASBL?'], ['reel-vault, Whisper over saved reels', 'What is reel-vault?']] },
  { id: 'ask-docs', route: 'ask', k: { document: 2, extraction: 2, extract: 2, extractor: 2, ocr: 2, pdf: 2, scanned: 2, invoice: 2, parsing: 2 },
    amb: 'document extraction appears in four places',
    t: 'Document extraction appears in four places. Which one?',
    c: [['DocuMind, PAN and Aadhaar', 'What is DocuMind?'], ['Purchase-order extractors at Delta Analytics', 'What did he do at Delta Analytics?'], ['Document extraction at ASBL', 'What does he do at ASBL?'], ['OCR in reel-vault', 'What is reel-vault?']] },
  { id: 'ask-app', route: 'ask', k: { app: 2, mobile: 2, ios: 2, android: 2, macos: 1, mac: 1 },
    amb: '“app” fits two projects',
    t: 'Two projects are apps. Which one?',
    c: [['FinTrack, on the phone', 'What is FinTrack?'], ['SyncDrop, in the macOS menu bar', 'What is SyncDrop?']] },
  { id: 'ask-stack', route: 'ask', k: { stack: 2, tech: 2, technology: 2, technologies: 2, tool: 1, framework: 1, 'built with': 2, language: 1, 'tech stack': 3 },
    amb: 'every project has a different stack',
    t: 'Each project uses a different stack. Which project, or all of them?',
    c: [...PROJECT_QS.map(([n]): [string, string] => [n, `What is ${n} built with?`]), ['All projects', 'Stack across all projects']] },
  { id: 'ask-which', route: 'ask', k: { 'the project': 2, 'this project': 2, 'that project': 2, 'source code': 2, 'how does it work': 2, 'what does it do': 2, 'his project': 2 },
    amb: 'no project named',
    t: 'Which project? There are eight.',
    c: PROJECT_QS },

  { id: 'who', route: 'answer', k: { who: 2, abhinay: 1, padidam: 1, about: 1, 'what does he do': 3, 'what does he build': 3, 'what does he make': 3, background: 2, summary: 2, tldr: 3, overview: 2, introduce: 2, hello: 2, hey: 2, 'product ai': 2, engineer: 1 },
    t: 'Abhinay Padidam is a Product AI Engineer in Hyderabad, India{intro}. He builds AI products from raw, messy data: spreadsheets, phone calls, scanned IDs, marketplace feeds. His products show their evidence, ask when a question is ambiguous, and refuse when the data can’t answer. plumb is the clearest example{plumb}.' },
  { id: 'thesis', route: 'answer', project: 'plumb', k: { 'show their work': 4, 'show work': 3, thesis: 3, philosophy: 3, approach: 2, evidence: 2, refuse: 2, hallucinate: 3, hallucination: 3, trust: 2, ambiguous: 2, principle: 2, why: 1, belief: 2 },
    t: 'An AI system should show its work: answer with the evidence it used, ask when a question is ambiguous, and refuse when the data can’t answer{intro}. plumb is built on exactly that split, and its routing eval scores 27/30 in CI{plumb}. This console is a small, hand-written copy of the same idea.' },
  { id: 'start', route: 'answer', project: 'plumb', k: { start: 2, best: 2, strongest: 3, proof: 2, flagship: 3, 'look at first': 3, first: 1, impressive: 2, 'one project': 2, 'favourite project': 5, 'favorite project': 5, 'most important': 3 },
    t: 'Start with plumb{plumb}. It’s live{plumb-live}, the source is public{plumb-src}, and its routing eval (27/30) runs in CI, so you can check the claim yourself. After that, Voice-Dub{voicedub} has the deepest pipeline with public source{vd-src}.' },
  { id: 'plumb', route: 'answer', project: 'plumb', k: { plumb: 5, spreadsheet: 3, duckdb: 3, sql: 2, csv: 2, excel: 2, routing: 2, '27': 2 },
    t: 'plumb lets you ask a spreadsheet a question in English{plumb}. Each question takes one of three routes: answer (it runs SQL on DuckDB and shows the query), ask (a term is ambiguous, so it asks what you meant) or refuse (the columns can’t answer, and it says so). The routing eval scores 27/30 in CI. It’s live{plumb-live} and the source is public{plumb-src}.' },
  { id: 'eval', route: 'answer', project: 'plumb', k: { eval: 3, evaluation: 3, test: 2, testing: 2, ci: 2, accuracy: 3, benchmark: 3, measured: 2, metric: 2, score: 2 },
    t: 'plumb’s routing eval scores 27/30 and is checked in CI{plumb}: each test question has to take the right route. The site has no eval numbers for the other projects, so it won’t quote any.' },
  { id: 'voicedub', route: 'answer', project: 'voicedub', k: { 'voice dub': 6, voicedub: 6, dub: 4, dubbing: 4, lip: 3, lipsync: 3, latentsync: 3, xtts: 3, seamlessm4t: 3, pyannote: 3, 'faster whisper': 3, translate: 2, translation: 2, 'cloned voice': 4, clone: 2, cloning: 2 },
    t: 'Voice-Dub dubs video from 20+ languages into English in each speaker’s cloned voice, with the lips resynced, on one local GPU{voicedub}. faster-whisper transcribes, pyannote finds who spoke when, SeamlessM4T v2 translates, XTTS-v2 speaks it in the cloned voice and LatentSync resyncs the lips. The source is public{vd-src}.' },
  { id: 'maestro', route: 'answer', project: 'maestro', k: { maestro: 6, terminal: 3, 'side by side': 3, codex: 2, gemini: 2, opencode: 3, 'claude code': 2, handoff: 2, 'hand off': 2, typescript: 2 },
    t: 'maestro is a terminal that runs Claude Code, Codex, Gemini and opencode side by side{maestro}. It routes each task by complexity, shows live context use per agent, and hands the session off when an agent hits its limit. He’s now speccing its second router{now}. The repo is private.' },
  { id: 'reelvault', route: 'answer', project: 'reelvault', k: { 'reel vault': 6, reelvault: 6, reel: 4, instagram: 3, saved: 2, archive: 2, sqlite: 2, hono: 3, 'mlx whisper': 3, mlx: 2, '2865': 2 },
    t: 'reel-vault is a local-first archive of 2,865 saved reels{reelvault}. Whisper and OCR pull out what was said and shown, a local Qwen model tags it, and an MCP server lets Claude search it. The repo is private.' },
  { id: 'mcp', route: 'answer', project: 'reelvault', k: { mcp: 4, 'model context protocol': 4, oauth: 3 },
    t: 'MCP shows up twice. At Delta Analytics he built an MCP server with OAuth 2.1{roles}. In reel-vault, an MCP server lets Claude search 2,865 archived reels{reelvault}.' },
  { id: 'spazeo', route: 'answer', project: 'spazeo', k: { spazeo: 6, '360': 3, property: 3, 'real estate': 3, gaussian: 3, splat: 3, '3d': 3, staging: 3, tour: 3, convex: 3, 'next js': 2, nextjs: 2 },
    t: 'Spazeo turns 360° property tours into Gaussian-splat 3D scenes, with scene analysis and virtual staging{spazeo}. Built with Next.js, Convex and Qwen. The site is at spazeo.io{spazeo-site}.' },
  { id: 'syncdrop', route: 'answer', project: 'syncdrop', k: { syncdrop: 6, 'sync drop': 6, sync: 3, 'menu bar': 3, menubar: 3, drive: 2, usb: 2, folder: 2, swift: 3, backup: 2 },
    t: 'SyncDrop is a macOS menu-bar app that syncs chosen folders to whatever drive you plug in{syncdrop}. Written in Swift. The source is public{sd-src}.' },
  { id: 'fintrack', route: 'answer', project: 'fintrack', k: { fintrack: 6, finance: 3, budget: 3, money: 2, expense: 2, 'react native': 3, expo: 3, 'app store': 4, recurring: 2 },
    t: 'FinTrack is offline personal finance for India: accounts, budgets, recurring payments, and the data stays on the phone{fintrack}. Built with React Native and Expo. As of 2026-10 it’s in app-store review{now}. The source is public{ft-src}.' },
  { id: 'documind', route: 'answer', project: 'documind', k: { documind: 6, pan: 4, aadhaar: 4, aadhar: 4, moondream: 4, identity: 3, kyc: 3 },
    t: 'DocuMind (2025) extracts PAN and Aadhaar details with Moondream behind FastAPI{documind}. Identity documents never leave the machine. The source is public{dm-src}.' },
  { id: 'asbl', route: 'answer', k: { asbl: 6, 'current job': 3, 'currently work': 3, 'day job': 3, 'where does he work': 4, 'work now': 2 },
    t: 'Since 2025 he’s been AI Product Engineer at ASBL in Hyderabad{roles}, working on speech pipelines, document extraction and retrieval assistants. The site doesn’t go into more detail than that.' },
  { id: 'delta', route: 'answer', k: { delta: 6, 'delta analytics': 6, founding: 3, crawler: 3, marketplace: 3, 'purchase order': 4, '12 platforms': 3, 'consumer brands': 3, startup: 2 },
    t: 'From 2024 to 2025 he was Founding AI Engineer at Delta Analytics, working on marketplace data for consumer brands in India{roles}: crawlers across 12 platforms, 22 purchase-order extractors in production since January 2025, and an MCP server with OAuth 2.1.' },
  { id: 'affixious', route: 'answer', k: { affixious: 6, noida: 4, 'power bi': 4, powerbi: 4, analyst: 3, 'data analyst': 4, 'route analysis': 4 },
    t: 'From 2023 to 2024 he was a Junior Data Analyst at Affixious in Noida: Power BI, SQL and route analysis{roles}.' },
  { id: 'roles', route: 'answer', k: { experience: 3, roles: 3, job: 2, worked: 2, 'work history': 3, career: 3, cv: 3, resume: 3, company: 2, companies: 2, employer: 2, 'worked at': 3, years: 1, 'where did he work': 4, 'where has he worked': 4, previous: 2, previously: 2, before: 1 },
    t: 'Three roles{roles}: AI Product Engineer at ASBL, Hyderabad (2025–); Founding AI Engineer at Delta Analytics (2024–25); Junior Data Analyst at Affixious, Noida (2023–24).' },
  { id: 'now', route: 'answer', k: { now: 2, currently: 2, 'working on': 3, 'these days': 3, lately: 3, 'right now': 3, 'this month': 2, recent: 2, 'up to': 3 },
    t: 'As of 2026-10{now}: writing an agent harness in plain Python with no framework, speccing maestro’s second router, and getting FinTrack through app-store review.' },
  { id: 'agents', route: 'answer', project: 'maestro', k: { agent: 2, harness: 4, 'agent harness': 5, 'no framework': 3, python: 2, langchain: 3, agentic: 2 },
    t: 'Two threads. He’s writing an agent harness in plain Python with no framework, to learn what the ones he uses are doing{now}. And maestro runs Claude Code, Codex, Gemini and opencode side by side, routing each task by complexity{maestro}.' },
  { id: 'contact', route: 'answer', k: { contact: 4, email: 4, mail: 3, reach: 3, 'get in touch': 4, linkedin: 3, message: 2, talk: 2, connect: 2, social: 3, link: 2 },
    t: 'Email{mail}, GitHub{gh} or LinkedIn{li}. All three are in the title block at the bottom of the sheet{links}.' },
  { id: 'location', route: 'answer', k: { where: 1, based: 3, location: 3, hyderabad: 4, india: 3, city: 3, timezone: 3, 'time zone': 3, ist: 3, 'where does he live': 5, 'where is he': 3 },
    t: 'Hyderabad, India{intro}. The clock in the title block shows his local time (IST).' },
  { id: 'opensource', route: 'answer', k: { github: 3, 'open source': 4, repo: 3, repository: 3, source: 1, public: 2, private: 2, code: 1 },
    t: 'Public source: plumb, Voice-Dub, SyncDrop, FinTrack and DocuMind, all under github.com/abhinay-hat{gh}. maestro and reel-vault are private. Spazeo has a site only{work}.' },
  { id: 'live', route: 'answer', project: 'plumb', k: { live: 2, demo: 4, try: 3, 'try it': 4, deployed: 3, production: 2, 'use it': 3, website: 1 },
    t: 'plumb is live: ask it about a spreadsheet at plumb.iamabhinay.com{plumb-live}. Spazeo has a site at spazeo.io{spazeo-site}. The site lists no other live demos.' },
  { id: 'local', route: 'answer', k: { local: 3, locally: 4, 'local first': 4, privacy: 4, offline: 3, 'on device': 4, gpu: 2, cloud: 2, 'never leave': 4, 'self hosted': 3 },
    t: 'Four projects keep data on the user’s own hardware: Voice-Dub runs on one local GPU{voicedub}, reel-vault is local-first with a local Qwen model{reelvault}, DocuMind never lets identity documents leave the machine{documind}, and FinTrack keeps data on the phone{fintrack}.' },
  { id: 'models', route: 'answer', k: { model: 2, llm: 3, 'open weight': 4, qwen: 3, 'which models': 4, claude: 1, gpt: 2, openai: 2, chatgpt: 2 },
    t: 'The models the site names: open-weight models in plumb; faster-whisper, pyannote, SeamlessM4T v2, XTTS-v2 and LatentSync in Voice-Dub; mlx-whisper and a local Qwen in reel-vault; Qwen in Spazeo; Moondream in DocuMind{work}. Anything else isn’t in the site’s data.' },
  { id: 'stackall', route: 'answer', k: { 'all projects': 4, across: 2, overall: 2, 'every project': 4, 'whole stack': 3 },
    t: 'Every drawing lists its stack under the title{work}. The short version: Python services (FastAPI) for the AI work, React and React Native for interfaces, Swift for the Mac app, TypeScript for maestro.' },
  { id: 'site', route: 'answer', k: { 'this site': 5, 'this page': 5, 'how does this work': 5, 'how was this': 4, chatbot: 3, 'is this ai': 5, 'is this an llm': 5, 'built this': 4, index: 2, keyword: 3, 'this console': 4 },
    t: 'There is no model behind this console. It matches your words against a hand-written index of about three dozen entries, all built from the facts on this sheet. Each entry is tagged answer, ask or refuse, and the trace under every result shows which words matched. If nothing matches, it refuses rather than guess{work}.' },
]

// “What is plumb built with?” and friends resolve through the project entries.
for (const [name] of PROJECT_QS) {
  const e = INDEX.find((x) => x.id === name.toLowerCase().replace('-', ''))
  if (e) e.k[`${name.toLowerCase()} built`] = 6
}

const norm = (s: string) =>
  ' ' + s.toLowerCase().replace(/[’']s\b/g, '').replace(/[^a-z0-9]+/g, ' ').trim() + ' '
const hit = (qn: string, kw: string) => {
  const k = norm(kw).trim()
  return qn.includes(` ${k} `) || qn.includes(` ${k}s `) || qn.includes(` ${k}es `)
}

export type Result = {
  q: string
  route: Route
  entry: Entry | null
  score: number
  runnerUp?: { id: string; score: number }
  tokens: { w: string; hit: boolean }[]
  ms: number
}

export function route(q: string): Result {
  const t0 = performance.now()
  const qn = norm(q)
  const ranked = INDEX.map((e) => {
    const hits = Object.entries(e.k).filter(([kw]) => hit(qn, kw))
    return { e, hits, score: hits.reduce((a, [, w]) => a + w, 0) }
  })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
  // A lone weak keyword (score 1) is not enough evidence: refuse instead.
  const top = ranked[0] && ranked[0].score >= 2 ? ranked[0] : null
  const hitWords = new Set(top?.hits.flatMap(([kw]) => norm(kw).trim().split(' ')) ?? [])
  return {
    q,
    route: top ? top.e.route : 'refuse',
    entry: top?.e ?? null,
    score: top?.score ?? 0,
    runnerUp: ranked[1] ? { id: ranked[1].e.id, score: ranked[1].score } : undefined,
    tokens: qn
      .trim()
      .split(' ')
      .filter(Boolean)
      .map((w) => ({ w, hit: [...hitWords].some((h) => w === h || w === `${h}s` || w === `${h}es`) })),
    ms: performance.now() - t0,
  }
}

export const ENTRY_COUNT = INDEX.length
