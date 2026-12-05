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
  /* the problem it solves, in a few plain words: the home page and Work lead with it */
  problem: string
  line: string
  stack: string[]
  links: Link[]
  status: 'live' | 'source' | 'private' | 'site'
  plate?: { src: string; caption: string; why: string; photo?: boolean; generated?: boolean }
  art?: { src: string; alt: string } // drawn for this site: what the project does
  does: string[] // what it does, checked against the repo
  facts: [string, string][] // label, value
  notYet?: string // limits: what is not built, or not true yet
  spec: Spec
}

export const PROJECTS: Project[] = [
  {
    id: 'plumb',
    no: '01',
    name: 'plumb',
    year: '2026',
    kind: 'Spreadsheet Q&A',
    problem: 'AI that makes up numbers about your data',
    line: 'Ask a spreadsheet a question in English. plumb either runs SQL on DuckDB and shows the query, asks what an unclear term means, or says the columns can’t answer, and every number it writes is checked against the rows that came back.',
    stack: ['FastAPI', 'DuckDB', 'sqlglot', 'React', 'Vega-Lite'],
    links: [
      { label: 'Try plumb', href: 'https://plumb.iamabhinay.com' },
      { label: 'Source', href: 'https://github.com/abhinay-hat/plumb' },
    ],
    status: 'live',
    does: ["Load spreadsheets and every sheet becomes a table in one DuckDB database.", "A planner sends each question down one of five routes: answer, ask back, say what's missing, chat, or a dashboard of several panels.", "Before any SQL runs, a guard parses it with sqlglot and checks it against the schema.", "Every number in the written answer is checked against the returned rows. If one isn't there, the text is replaced.", "Charts come back as Vega-Lite, checked by their own guard, and the SQL is shown under every answer.", "It runs on free model providers (Groq, OpenRouter, Ollama or your own) and moves to the next one when a provider is rate-limited."],
    facts: [["Status", "Live at plumb.iamabhinay.com"], ["Started", "September 2026"], ["Default model", "gpt-oss-20b on Groq"], ["Eval", "27 of 30 test questions took the route they should (20 September 2026, before the October changes)"]],
    plate: {
      src: '/plates/plumb.webp',
      photo: true,
      caption: 'Hollerith punched card, 1895',
      why: 'A census table you could ask questions of, by machine.',
    },
    art: { src: '/art/plumb.webp', alt: 'A spreadsheet sheet feeding a query card through a small mechanical gate, a magnifying glass over one cell, and a bar chart at the end.' },
    spec: {
      alt: 'plumb: a question and the spreadsheet’s schema go to a planner that picks a route. If the data can answer, the SQL passes a guard, runs on DuckDB, and every number in the reply is checked against the returned rows before the answer and its SQL come back. Otherwise plumb asks what a term means or says what is missing. A guard rejection also ends as a refusal.',
      nodes: {
        q: { t: 'Question', s: 'plus the schema', h: [0, 1], v: [0.5, 0], k: 'io', n: 1 },
        pl: { t: 'Planner', s: 'picks the route', h: [1, 1], v: [0.5, 1], n: 2 },
        g: { t: 'Guard', s: 'SQL vs the schema', h: [2, 0], v: [0, 2], n: 3 },
        ak: { t: 'Asks back', s: 'a term is unclear', h: [2, 1], v: [1, 2], k: 'io', route: 'ask' },
        rf: { t: 'Says what’s missing', s: 'columns can’t answer', h: [2, 2], v: [1, 3], k: 'io', route: 'refuse' },
        d: { t: 'DuckDB', s: 'runs the SQL', h: [3, 0], v: [0, 3], k: 'store' },
        c: { t: 'Number check', s: 'every figure in the rows', h: [4, 0], v: [0, 4], n: 4 },
        o: { t: 'Answer + SQL', s: 'the query is shown', h: [5, 0], v: [0, 5], k: 'io', route: 'answer' },
      },
      edges: [['q', 'pl'], ['pl', 'g'], ['pl', 'ak'], ['pl', 'rf'], ['g', 'd'], ['d', 'c'], ['c', 'o']],
      steps: [['q'], ['pl'], ['g', 'ak', 'rf'], ['d'], ['c'], ['o']],
    },
  },
  {
    id: 'voicedub',
    no: '02',
    name: 'Voice-Dub',
    year: '2026',
    kind: 'Dubbing pipeline',
    problem: "Dubbing that loses the speaker's own voice",
    line: 'Dubs a video into English in each speaker’s own cloned voice and resyncs the lips, with open-source models on one local GPU. You check the transcript before translation and voice cloning run.',
    stack: ['faster-whisper', 'pyannote', 'SeamlessM4T v2', 'XTTS-v2', 'LatentSync 1.6', 'Gradio'],
    links: [{ label: 'Source', href: 'https://github.com/abhinay-hat/Voice-Dub' }],
    status: 'source',
    does: ["FFmpeg pulls the audio out of the video.", "faster-whisper large-v3 writes the transcript, pyannote marks who is speaking, and the words are aligned to the timeline.", "You check and correct the transcript in a Gradio app before anything is translated.", "SeamlessM4T v2 translates into English and keeps the version whose length best fits the original timing, within 10%.", "XTTS-v2 clones each speaker's voice from a 6 to 10 second sample and matches the speed to within 5%.", "LatentSync 1.6 redraws the lips to match the new audio, with Wav2Lip as a fallback."],
    facts: [["Runs on", "One local GPU, loading one model at a time (built on an RTX 5090, 32 GB)"], ["Built", "January to February 2026"], ["Licence note", "XTTS-v2 is for non-commercial use only"]],
    notYet: "Speed work, batch runs and polish (phases 9 to 11) are not done.",
    plate: {
      src: '/plates/voicedub.webp',
      caption: 'Edison, Phonograph patent, 1880',
      why: 'The first machine that recorded a voice and played it back.',
    },
    art: { src: '/art/voicedub.webp', alt: 'A film strip with two faces, a sound wave splitting into two speaker tracks, a studio microphone, a pair of lips and a graphics card.' },
    spec: {
      alt: 'Voice-Dub: FFmpeg pulls the audio from a video; faster-whisper and pyannote transcribe it and split it by speaker; you review the transcript; SeamlessM4T v2 translates it to fit the original timing; XTTS-v2 speaks it in each speaker’s cloned voice; the audio is assembled and drift-checked; LatentSync 1.6 resyncs the lips, with Wav2Lip as fallback. All on one local GPU.',
      nodes: {
        in: { t: 'Video', s: 'any language', h: [0, 0], v: [0, 0], k: 'io' },
        a: { t: 'Whisper + pyannote', s: 'words, speakers', h: [1, 0], v: [0, 1], n: 1 },
        r: { t: 'You review', s: 'the transcript', h: [2, 0], v: [0, 2], n: 2 },
        m: { t: 'SeamlessM4T v2', s: 'translate to fit', h: [3, 0], v: [0, 3], n: 3 },
        x: { t: 'XTTS-v2', s: 'each speaker’s voice', h: [4, 0], v: [0, 4], n: 4 },
        as: { t: 'Assembly', s: 'mix, drift check', h: [5, 0], v: [0, 5] },
        l: { t: 'LatentSync 1.6', s: 'lips resynced', h: [6, 0], v: [0, 6], n: 5 },
        out: { t: 'Dubbed video', s: 'English', h: [7, 0], v: [0, 7], k: 'io' },
      },
      edges: [['in', 'a'], ['a', 'r'], ['r', 'm'], ['m', 'x'], ['x', 'as'], ['as', 'l'], ['l', 'out']],
      bounds: [{ l: 'ONE LOCAL GPU', n: ['a', 'r', 'm', 'x', 'as', 'l'] }],
      steps: [['in'], ['a'], ['r'], ['m'], ['x'], ['as'], ['l'], ['out']],
    },
  },
  {
    id: 'maestro',
    no: '03',
    name: 'maestro',
    year: '2026',
    kind: 'Agent workspace',
    problem: 'Coding agents scattered across windows',
    line: 'A command-line tool that opens Claude Code, Codex and other coding agents side by side in panes of one terminal workspace, and shows how much of Claude Code’s context window is in use. Picking the agent by task is designed, not built yet.',
    stack: ['TypeScript', 'Node 22', 'herdr'],
    links: [],
    status: 'private',
    does: ["You name an agent and a task, and maestro opens it in a new pane.", "Claude Code, Codex, Gemini or any other command-line agent run side by side in one terminal workspace.", "Which command each agent runs comes from one config file.", "A context meter shows how full Claude Code's context window is, read from its latest session file."],
    facts: [["Status", "Private"], ["Built", "June 2026"], ["Runs on", "Node 22, inside herdr, a separate terminal app that provides the panes"]],
    notYet: "Picking the agent automatically from the task is designed but not built. Handing a session over when its context fills up is planned.",
    plate: {
      src: '/plates/maestro.webp',
      caption: 'Clausen, switchboard plug patent, 1902',
      why: 'Switchboards routed every call to the right line by hand.',
    },
    art: { src: '/art/maestro.webp', alt: 'A monitor split into four panes, wired by patch cords to a small switchboard, with a gauge dial beside the screen.' },
    spec: {
      alt: 'maestro: you name an agent and a task; the router reads your config and opens a herdr pane; Claude Code, Codex, Gemini or any other command-line agent runs in its pane, side by side; a context meter reads Claude Code’s session file and shows how full its context window is.',
      nodes: {
        y: { t: 'You', s: 'agent + task', h: [0, 1.5], v: [0.5, 0], k: 'io' },
        r: { t: 'Router', s: 'from your config', h: [1, 1.5], v: [0.5, 1], n: 1 },
        p: { t: 'herdr pane', s: 'split and run', h: [2, 1.5], v: [0.5, 2], n: 2 },
        a1: { t: 'Claude Code', s: '', h: [3, 0], v: [0, 4] },
        a2: { t: 'Codex', s: '', h: [3, 1], v: [1, 4] },
        a3: { t: 'Gemini', s: '', h: [3, 2], v: [0, 3] },
        a4: { t: 'Any CLI agent', s: '', h: [3, 3], v: [1, 3] },
        c: { t: 'Context meter', s: 'Claude Code', h: [4, 0], v: [0, 5], k: 'io', n: 3 },
      },
      edges: [['y', 'r'], ['r', 'p'], ['p', 'a1'], ['p', 'a2'], ['p', 'a3'], ['p', 'a4'], ['a1', 'c']],
      bounds: [{ l: 'ONE WORKSPACE', n: ['a1', 'a2', 'a3', 'a4'] }],
      steps: [['y'], ['r'], ['p'], ['a1', 'a2', 'a3', 'a4'], ['c']],
    },
  },
  {
    id: 'reelvault',
    no: '04',
    name: 'reel-vault',
    year: '2026',
    kind: 'Local archive',
    problem: 'Saved reels you never find again',
    line: 'A local-first archive for saved Instagram reels, posts and links, kept in one SQLite file. Whisper and OCR pull out what was said and shown, a local Qwen model writes summaries and tags, and a read-only MCP server lets Claude search it.',
    stack: ['Hono', 'React', 'node:sqlite', 'mlx-whisper', 'Qwen3-4B', 'MCP'],
    links: [{ label: 'Source', href: 'https://github.com/abhinay-hat/reel-vault' }],
    status: 'source',
    does: ["Brings in saved items from Instagram's data export, a share sheet or a bookmarklet.", "Fetches each caption and video, transcribes the speech with mlx-whisper and reads on-screen text with OCR.", "A local Qwen3-4B model writes a summary, a category, tags, names and action items for every item.", "Search everything with SQLite full-text search, or ask a chat page that cites the items it used.", "A read-only MCP server with 7 tools lets Claude search the archive."],
    facts: [["Storage", "One SQLite file"], ["Runs on", "An Apple Silicon Mac for the local models"], ["Started", "May 2026"], ["Licence", "MIT"]],
    notYet: "By default, captions and videos are fetched through Apify, a cloud scraper. Transcription, OCR, tagging and search run on the Mac.",
    plate: {
      src: '/plates/reelvault.webp',
      caption: 'Edison, Kinetoscope patent, 1893',
      why: 'A machine for short loops of film, watched one at a time.',
    },
    art: { src: '/art/reelvault.webp', alt: 'A phone showing a vertical video, a film strip running into an open drawer of index cards, a hanging tag and a magnifying glass.' },
    spec: {
      alt: 'reel-vault: saved items come in from an Instagram data export, the share sheet or a bookmarklet. Captions and video are fetched; mlx-whisper transcribes speech and OCR reads on-screen text; a local Qwen3-4B model writes summaries and tags; everything lands in one SQLite file with full-text search, which serves the web app’s search and chat and a read-only MCP server that Claude uses.',
      nodes: {
        c: { t: 'Saved items', s: 'export, share sheet', h: [0, 0.5], v: [0.5, 0], k: 'io', n: 1 },
        f: { t: 'Fetch', s: 'caption + video', h: [1, 0.5], v: [0.5, 1] },
        w: { t: 'mlx-whisper', s: 'what was said', h: [2, 0], v: [0, 2], n: 2 },
        o: { t: 'OCR', s: 'what was shown', h: [2, 1], v: [1, 2] },
        q: { t: 'Qwen3-4B', s: 'summary, tags', h: [3, 0.5], v: [0.5, 3], n: 3 },
        s: { t: 'SQLite + FTS5', s: 'one file', h: [4, 0.5], v: [0.5, 4], k: 'store', n: 4 },
        ui: { t: 'Search + chat', s: 'web app', h: [5, 1], v: [1, 5], k: 'io' },
        m: { t: 'MCP server', s: 'read-only', h: [5, 0], v: [0, 5] },
        cl: { t: 'Claude', s: 'searches it', h: [6, 0], v: [0, 6], k: 'io' },
      },
      edges: [['c', 'f'], ['f', 'w'], ['f', 'o'], ['w', 'q'], ['o', 'q'], ['q', 's'], ['s', 'm'], ['s', 'ui'], ['m', 'cl']],
      bounds: [{ l: 'ON THE MAC', n: ['w', 'o', 'q', 's', 'm', 'ui'] }],
      steps: [['c'], ['f'], ['w', 'o'], ['q'], ['s'], ['m', 'ui'], ['cl']],
    },
  },
  {
    id: 'spazeo',
    no: '05',
    name: 'Spazeo',
    year: '2026',
    kind: '360° tour platform',
    problem: 'Showing a property without a site visit',
    line: 'A web platform for 360° property tours: upload panoramas, link the rooms with hotspots, and share one link. Qwen models describe each room and stage it with furniture, and photo or video uploads can be rebuilt into a Gaussian-splat 3D scene on a GPU worker.',
    stack: ['Next.js', 'Convex', 'Qwen'],
    links: [{ label: 'spazeo.io', href: 'https://spazeo.io' }],
    status: 'site',
    does: ["Upload 360° panoramas and link the rooms with hotspots into one tour.", "Qwen models describe each room, stage empty rooms with furniture and enhance photos.", "Share the tour as one public link. Visitors can leave their details, and views are counted.", "Photos or a video of a space can go to a GPU worker that rebuilds it as a Gaussian splat you can look around in the browser."],
    facts: [["Status", "Live at spazeo.io"], ["AI", "Qwen models through Alibaba Cloud's DashScope API"], ["3D", "Gaussian splats rendered in the browser with Three.js and Spark"]],
    plate: {
      src: '/plates/spazeo.webp',
      caption: 'Martens, Megaskop panoramic camera, 1845',
      why: 'A camera built to take in a whole room in one sweep.',
    },
    art: { src: '/art/spazeo.webp', alt: 'A 360 degree camera on a tripod in an empty room, a sofa being lowered in, and a floor plan with pins.' },
    spec: {
      alt: 'Spazeo has two paths. Uploaded 360 degree panoramas go to a tour editor, Qwen describes and stages each room, and the tour is shared as one link. Separately, uploaded photos or video go to a GPU worker that rebuilds them as a Gaussian-splat 3D scene.',
      nodes: {
        p: { t: '360° panoramas', s: 'uploaded', h: [0, 0], v: [0, 0], k: 'io' },
        e: { t: 'Tour editor', s: 'rooms linked by hotspots', h: [1, 0], v: [0, 1] },
        q: { t: 'Qwen', s: 'describes, stages rooms', h: [2, 0], v: [0, 2] },
        l: { t: 'Tour link', s: 'one public link', h: [3, 0], v: [0, 3], k: 'io' },
        m: { t: 'Photos or video', s: 'uploaded', h: [0, 1], v: [1, 0], k: 'io' },
        r: { t: 'GPU worker', s: 'reconstruction', h: [1, 1], v: [1, 1] },
        g: { t: 'Gaussian splat', s: '3D viewer', h: [2, 1], v: [1, 2], k: 'io' },
      },
      edges: [['p', 'e'], ['e', 'q'], ['q', 'l'], ['m', 'r'], ['r', 'g']],
      steps: [['p'], ['e'], ['q'], ['l'], ['m'], ['r'], ['g']],
    },
  },
  {
    id: 'syncdrop',
    no: '06',
    name: 'SyncDrop',
    year: '2026',
    kind: 'Sync app',
    problem: 'Backups that depend on remembering',
    line: 'A tray app for macOS, Windows and Linux, plus Android, that syncs the folders you choose to a drive the moment you plug it in, or to a network share or Google Drive. It shows what it will copy before it copies.',
    stack: ['Rust', 'Tauri 2', 'Kotlin'],
    links: [
      { label: 'Source', href: 'https://github.com/abhinay-hat/SyncDrop' },
      { label: 'Releases', href: 'https://github.com/abhinay-hat/SyncDrop/releases/latest' },
    ],
    status: 'source',
    does: ["Pick folders and a target: a USB drive, a network share (SMB) or Google Drive.", "Plug the drive in and SyncDrop spots it within about two seconds, by its volume ID.", "It works out a plan first and shows what will change. A big plan (over 5 GB or 20,000 files by default) waits for you to confirm.", "The Rust copy engine writes each file under a temporary name and then renames it, so an interrupted copy doesn't leave half-written files behind.", "It can keep old versions, leaves a RESTORE.md on the drive, and ejects it so it's safe to unplug."],
    facts: [["Platforms", "macOS, Windows and Linux tray app; Android over USB OTG"], ["Latest release", "v0.1.1, October 2026"], ["Started", "June 2026"]],
    notYet: "The release builds are not code-signed yet, so your system will warn before opening them.",
    plate: {
      src: '/plates/syncdrop.webp',
      photo: true,
      caption: 'Card catalogue drawers',
      why: 'Every folder in its drawer, wherever the cabinet goes.',
    },
    art: { src: '/art/syncdrop.webp', alt: 'A laptop with a pocket drive plugged in, file folders flowing into the drive, and an Android phone on the same drive through an OTG adapter.' },
    spec: {
      alt: 'SyncDrop: a profile names a source folder and a target. A volume watcher spots the drive when it is plugged in; a dry-run plan shows what will change and pauses if it is large; the Rust copy engine writes each file to a temp name and renames it; the target is a USB drive, a network share or Google Drive; a drive is ejected when done so it is safe to unplug.',
      nodes: {
        p: { t: 'Profile', s: 'folder + target', h: [0, 1], v: [0.5, 0], k: 'store' },
        w: { t: 'Volume watcher', s: 'spots the drive', h: [1, 1], v: [0.5, 1], n: 1 },
        pl: { t: 'Plan', s: 'dry run first', h: [2, 1], v: [0.5, 2], n: 2 },
        e: { t: 'Copy engine', s: 'temp file, rename', h: [3, 1], v: [0.5, 3], n: 3 },
        d: { t: 'USB drive', s: '', h: [4, 0], v: [0, 4], k: 'io' },
        n: { t: 'Network share', s: '', h: [4, 1], v: [1, 4], k: 'io' },
        g: { t: 'Google Drive', s: '', h: [4, 2], v: [1, 5], k: 'io' },
        x: { t: 'Safe to unplug', s: 'auto-eject', h: [5, 0], v: [0, 5], k: 'io' },
      },
      edges: [['p', 'w'], ['w', 'pl'], ['pl', 'e'], ['e', 'd'], ['e', 'n'], ['e', 'g'], ['d', 'x']],
      bounds: [{ l: 'DESKTOP OR ANDROID', n: ['p', 'w', 'pl', 'e'] }],
      steps: [['p'], ['w'], ['pl'], ['e'], ['d', 'n', 'g'], ['x']],
    },
  },
  {
    id: 'fintrack',
    no: '07',
    name: 'FinTrack',
    year: '2026',
    kind: 'Mobile app, paused',
    problem: 'Money apps that upload your bank data',
    line: 'An offline personal finance app for India: accounts, monthly budgets, and bank statements imported from CSV or Excel and sorted by rule-based categories. There is no server; the data stays on the phone. Paused since March 2026.',
    stack: ['React Native', 'Expo', 'WatermelonDB'],
    links: [{ label: 'Source', href: 'https://github.com/abhinay-hat/FinTrack' }],
    status: 'source',
    does: ["Accounts, transactions and monthly budgets, stored on the phone in WatermelonDB.", "Import bank statements from CSV or Excel. Columns are detected, with templates for 15 banks.", "A rule-based categoriser knows 500+ Indian merchant keywords and reads UPI references.", "Analytics show where the money went each month.", "Backups are written as an encrypted file (AES-256-GCM)."],
    facts: [["Status", "Paused since March 2026"], ["Server", "None. The data stays on the phone"], ["Started", "March 2026"]],
    notYet: "Recurring transactions exist in the data model but have no screen yet. The app has not been submitted to an app store.",
    plate: {
      src: '/plates/fintrack.webp',
      photo: true,
      caption: 'Pitti family account ledger, 1516',
      why: 'A household’s money, kept in one book that never left the house.',
    },
    art: { src: '/art/fintrack.webp', alt: 'A phone showing a donut chart with a padlock on it, a printed bank statement and a small stack of coins.' },
    spec: {
      alt: 'FinTrack: a bank statement in CSV or Excel is imported with one of 15 bank templates, sorted by a rule-based categorizer that knows 500+ Indian merchant keywords and UPI references, and stored in WatermelonDB on the phone. Budgets and analytics read from it, and backups are written as an encrypted file.',
      nodes: {
        st: { t: 'Bank statement', s: 'CSV or Excel', h: [0, 1], v: [0.5, 0], k: 'io' },
        im: { t: 'Import', s: '15 bank templates', h: [1, 1], v: [0.5, 1], n: 1 },
        ca: { t: 'Categories', s: 'rules, UPI-aware', h: [2, 1], v: [0.5, 2], n: 2 },
        db: { t: 'WatermelonDB', s: 'on the phone', h: [3, 1], v: [0.5, 3], k: 'store', n: 3 },
        bu: { t: 'Budgets', s: 'monthly', h: [4, 0], v: [0, 4] },
        an: { t: 'Analytics', s: '', h: [4, 1], v: [1, 4] },
        bk: { t: 'Backup', s: 'encrypted file', h: [4, 2], v: [0.5, 5], k: 'io' },
      },
      edges: [['st', 'im'], ['im', 'ca'], ['ca', 'db'], ['db', 'bu'], ['db', 'an'], ['db', 'bk']],
      bounds: [{ l: 'THE PHONE', n: ['im', 'ca', 'db', 'bu', 'an', 'bk'] }],
      steps: [['st'], ['im'], ['ca'], ['db'], ['bu', 'an', 'bk']],
    },
  },
  {
    id: 'documind',
    no: '08',
    name: 'DocuMind',
    year: '2025',
    kind: 'ID extraction',
    problem: 'ID cards typed in by hand, or sent to a cloud',
    line: 'Reads PAN and Aadhaar card images with the Moondream vision model running locally behind a FastAPI service, and returns the fields as JSON. The card number gets a format check, and the image goes to a model server on the same machine, not a cloud API.',
    stack: ['FastAPI', 'Moondream', 'Pydantic'],
    links: [{ label: 'Source', href: 'https://github.com/abhinay-hat/DocuMind' }],
    status: 'source',
    does: ["Upload a PAN or Aadhaar card image, one at a time or in a batch.", "FastAPI checks the file type and size, then sends the image with a JSON prompt for that card type.", "Moondream, running in Moondream Station on the same machine, reads the fields.", "The card number gets a format check: PAN is 5 letters, 4 digits and a letter; Aadhaar is 12 digits, with X for masked digits.", "The fields come back as JSON."],
    facts: [["Built", "October 2025"], ["Model", "moondream2 in Moondream Station, on localhost"], ["API", "FastAPI with Pydantic models"]],
    notYet: "The number check matches the format only; it does not verify a checksum.",
    plate: {
      src: '/plates/documind.webp',
      generated: true,
      caption: 'An ID card under a reading lens, drawn for this site',
      why: 'No public-domain plate fits, so this one was generated in the manner of a patent sheet. It is not a real patent.',
    },
    art: { src: '/art/documind.webp', alt: 'A blank identity card under a reading lens on a stand, a laptop, and a card listing fields with a tick.' },
    spec: {
      alt: 'DocuMind: a PAN or Aadhaar card image is uploaded to FastAPI, which checks its type and size, builds a prompt for that card type, and sends it to Moondream Station running moondream2 on localhost. The JSON reply is parsed, the card number is format-checked, and the fields come back as JSON.',
      nodes: {
        i: { t: 'Card image', s: 'PAN or Aadhaar', h: [0, 0], v: [0, 0], k: 'io' },
        f: { t: 'FastAPI', s: 'type + size check', h: [1, 0], v: [0, 1], n: 1 },
        p: { t: 'Prompt', s: 'per card type', h: [2, 0], v: [0, 2] },
        m: { t: 'Moondream', s: 'on localhost', h: [3, 0], v: [0, 3], n: 2 },
        c: { t: 'Format check', s: 'the card number', h: [4, 0], v: [0, 4], n: 3 },
        o: { t: 'Fields', s: 'as JSON', h: [5, 0], v: [0, 5], k: 'io' },
      },
      edges: [['i', 'f'], ['f', 'p'], ['p', 'm'], ['m', 'c'], ['c', 'o']],
      bounds: [{ l: 'THIS MACHINE', n: ['f', 'p', 'm', 'c'] }],
      steps: [['i'], ['f'], ['p'], ['m'], ['c'], ['o']],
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
    years: '2024–',
    title: 'Founding AI Engineer',
    org: 'Delta Analytics',
    site: 'https://deltaanalytics.ai',
    line: 'Marketplace data for consumer brands in India: crawlers across 12 platforms, 22 purchase-order extractors in production since January 2025, an MCP server with OAuth 2.1. I still support it, and I am helping rebuild the platform.',
  },
  {
    rev: 'A',
    years: '2023–24',
    title: 'Junior Data Analyst',
    org: 'Affixious, Noida',
    line: 'Power BI, SQL, route analysis.',
  },
]

export const NOW_DATE = '2026-12'
export const NOW = [
  'Supporting the Delta Analytics rebuild: a new web app, API and crawlers.',
  'Training small open models for phones and laptops, fine-tuned and quantized, to publish on Hugging Face with an eval and a model card.',
  'Writing an agent harness in plain Python with no framework, so every step an agent takes is code I can read and test.',
]

export const EMAIL = 'abhinaypadidam97@gmail.com'
export const LINKS = {
  github: 'https://github.com/abhinay-hat',
  linkedin: 'https://www.linkedin.com/in/abhinay-padidam',
  email: `mailto:${EMAIL}`,
  huggingface: 'https://huggingface.co/PadidamAbhinay',
}

/* Brands I build for and keep running. Checked against each repo; every linked domain answered 200 on 2026-12-05. */
export type Client = { name: string; site?: string; kind: string; since: string; did: string; how?: string; art?: string; via?: string }
export const CLIENTS: Client[] = [
  { name: 'Delta Analytics', site: 'deltaanalytics.ai', kind: 'Marketplace data and automation for consumer brands', since: '2024', art: '/art/bs/delta.webp',
    did: 'I joined as the founding AI engineer: crawlers across 12 marketplaces, purchase-order extraction in production since January 2025, and an MCP server with OAuth 2.1.',
    how: 'Now I support it. I keep the live data and order systems running while we rebuild the platform: a new web app, API, crawlers and marketing site.' },
  { name: 'VPL Agritech', site: 'vplagritech.com', kind: 'My father\'s seed production company', since: '2025', art: '/art/bs/vpl.webp',
    did: 'VPL grows seed with a network of about 300 farmers. I am putting the whole season on one system: sowing, growth checks with geo-tagged field photos, harvest, procurement and payouts, with traceability reports for the seed companies it supplies.',
    how: 'I build and run all four parts: the website, a Flutter app, an Express and Prisma API, and an admin portal for the team.' },
  { name: 'Meenakshi Chikankari', site: 'meenakshichikankari.com', kind: 'Lucknowi chikankari clothing', since: '2026', art: '/art/bs/meenakshi.webp',
    did: 'The store started on React, Supabase and Razorpay, then moved to a custom Shopify theme built around the brand\'s reels and logo.',
    how: 'I look after the theme and fix what the owner flags. Now I am building Meenakshi Studio, an app that makes model photos for new products with an image model.' },
  { name: 'Ditto Studio', kind: 'Branding and design studio, Hyderabad', since: '2025', art: '/art/bs/ditto.webp',
    did: 'Their studio site, first in React, then rebuilt in Vite and TypeScript with GSAP and Matter.js, on Vercel.',
    how: 'I am their development partner: when Ditto designs a site for a client, I build it, ship it and look after it.' },
  { name: 'JeevaCrunch', site: 'jeevacrunch.com', kind: 'Snack brand', since: '2026', art: '/art/bs/jeevacrunch.webp',
    did: 'A custom Shopify theme, Storybook Kitchen, live since May 2026.' },
  { name: 'Asthrix', kind: 'Mobility and rehab devices', since: '2026', art: '/art/bs/asthrix.webp',
    did: 'A marketing and enquiry site in React and TypeScript on Vercel, built so the owner can drop in new product photos.' },
  { name: 'Sitara Indian Cuisine', site: 'sitaraindiancuisine.com', kind: 'Restaurant, Malvern, PA', since: '2026', via: 'Ditto Studio',
    did: 'The restaurant website, built with two other developers.' },
  { name: 'Uttar Dakshin', site: 'uttardakshinnc.com', kind: 'Restaurant, North Carolina', since: '2026', via: 'Ditto Studio', did: 'The restaurant website in React.' },
  { name: 'Triangles Biryani', site: 'trianglesbiryani.com', kind: 'Restaurant, Morrisville, NC', since: '2026', via: 'Ditto Studio', did: 'A one-page restaurant site.' },
  { name: 'Kalpavriksha Insurance', site: 'kalpavrikshainsurance.com', kind: 'Insurance broker', since: '2026', via: 'Ditto Studio', did: 'A marketing site with an enquiry flow.' },
  { name: 'TwinPacs', site: 'twinpacs.com', kind: 'Recruitment agency', since: '2026', via: 'Ditto Studio', did: 'The agency website.' },
]

/* The lab: my own experiments, and what I added on top of other people's projects. */
export type Experiment = { name: string; art: string; kind: string; year: string; status: string; line: string; stack: string[]; link?: Link; base?: Link }
export const EXPERIMENTS: Experiment[] = [
  { name: 'EarlyPlot', art: '/art/lab/earlyplot.webp', kind: 'Land intelligence for India', year: '2026', status: 'Early access',
    line: 'My own startup: a radar for land. It gathers the projects and approvals around a plot (environmental clearance, airport and fire NOCs, building permits, RERA), matched by survey number, and writes land reports that compare two or three plots with a verdict.',
    stack: ['Cloudflare Workers', 'D1'], link: { label: 'earlyplot.com', href: 'https://earlyplot.com' } },
  { name: 'voice-reader', art: '/art/lab/voice-reader.webp', kind: 'Claude Code plugin', year: '2026', status: 'Source',
    line: 'Reads Claude Code replies aloud in an offline Kokoro voice: a short summary or the full reply, one section at a time with the section highlighted. Audio is cached, so nothing is spoken twice from scratch.',
    stack: ['TypeScript', 'Python', 'Kokoro'], link: { label: 'Source', href: 'https://github.com/abhinay-hat/voice-reader' } },
  { name: 'brand-site-skills', art: '/art/lab/brand-site-skills.webp', kind: 'Agent skills', year: '2026', status: 'Source',
    line: 'Two Claude Code skills and a Behance research server. brand-builder runs a taste test, then logo, colour and tagline rounds as live HTML boards, and exports a logo kit. site-builder builds the site from the result and checks it at three widths.',
    stack: ['Node', 'Playwright', 'Python'], link: { label: 'Source', href: 'https://github.com/abhinay-hat/brand-site-skills' } },
  { name: 'AgentLens', art: '/art/lab/agentlens.webp', kind: 'Agent team dashboard', year: '2026', status: 'Private',
    line: 'A live view of Claude Code agent teams at work: a card per agent, a graph of the messages between them, a task board with dependencies, and an activity feed that stays fast past 10,000 events.',
    stack: ['Next.js', 'Fastify', 'React Flow'] },
  { name: 'opsmon', art: '/art/lab/opsmon.webp', kind: 'Machine monitor', year: '2026', status: 'Private',
    line: 'One page for my Mac and my Windows laptop: every agent, worker and service with its CPU and memory, and secrets masked in every command line and log. It works on a phone, over a private network only.',
    stack: ['Node 22', 'No dependencies'] },
  { name: 'win-stats', art: '/art/lab/win-stats.webp', kind: 'Windows tray monitor', year: '2026', status: 'Prototype',
    line: 'A Windows take on the macOS menu-bar app Stats: 13 tray widget types, and real temperatures and voltages read through a LibreHardwareMonitor sidecar.',
    stack: ['Rust', 'Tauri 2', 'C#'] },
]
export const ON_TOP: Experiment[] = [
  { name: 'call-me', art: '/art/lab/call-me.webp', kind: 'Voice calls from Claude Code', year: '2026', status: 'Local changes',
    line: 'I added barge-in, so you can talk over the voice and it stops, and a short sound that covers the wait while the model thinks. My changes are not merged upstream.',
    stack: ['TypeScript', 'Twilio'], base: { label: 'ZeframLou/call-me', href: 'https://github.com/ZeframLou/call-me' } },
  { name: 'cli-continues', art: '/art/lab/cli-continues.webp', kind: 'Resume sessions across coding agents', year: '2026', status: 'Pull request closed',
    line: 'I added a parser for Command Code sessions, with fixtures and tests. The pull requests were closed without merging.',
    stack: ['TypeScript'], base: { label: 'yigitkonur/cli-continues', href: 'https://github.com/yigitkonur/cli-continues' } },
]

/* Own models. Numbers from my own run, October 2026: 150 held-out commands; phone = Realme 3 Pro (Snapdragon 710), 6 threads, CPU only. */
export const MODEL_RUN = {
  line: 'I fine-tuned FunctionGemma 270M with a rank-16 LoRA on a free Colab T4, so it turns spoken phone commands into tool calls. Then I converted it to GGUF and measured eight quantization levels on a Mac and on a 2019 phone.',
  finding: 'On that phone CPU, 4-bit ran no faster than 8-bit and lost accuracy. Q8_0 kept full accuracy at half the size and four times the speed of BF16, so Q8_0 shipped.',
  cols: ['Type', 'Size', 'Commands right', 'Phone, tokens/s'],
  rows: [
    ['BF16', '518 MB', '88.0%', '7.9'],
    ['Q8_0', '278 MB', '88.7%', '32.5', 'shipped'],
    ['Q6_K', '270 MB', '88.0%', '28.8'],
    ['Q5_K_M', '248 MB', '87.3%', '28.0'],
    ['Q4_K_M', '241 MB', '83.3%', '30.5'],
    ['Q4_K_M + imatrix', '241 MB', '88.0%', '30.3'],
    ['IQ4_XS', '230 MB', '88.0%', '32.7'],
    ['Q4_0', '230 MB', '82.7%', '32.8'],
  ],
}
export const MODEL_NEXT = [
  'A Space where anyone can try plumb.',
  'plumb\'s routing eval, published as a dataset.',
  'One fine-tune of a small Qwen model with Unsloth, for a narrow task I can score honestly, with a full model card and quantized builds.',
]

export const byId = (id: string | null) => PROJECTS.find(p => p.id === id)

/* Questions people ask before working with me. Shown on About and sent as FAQPage data. */
export const FAQ: [string, string][] = [
  ['What do you build?', 'AI systems that run a real process end to end: speech and call pipelines, document extraction, questions over spreadsheets, marketplace data crawlers and coding agents. Each one shows its evidence, asks when a request is unclear, and says when the data cannot answer.'],
  ['Can I hire you full-time?', 'Yes, for a product team that ships AI features to real users. Email me the role and the problem it owns.'],
  ['Do you take consulting or freelance work?', 'Yes. Consulting is a few hours a week: reviewing an AI plan, choosing models, fixing a pipeline. Freelance is a fixed project: a site, an app, an agent or a data pipeline, built and kept running.'],
  ['Where are you based?', 'Hyderabad, India (IST). I work remotely, or on site in Hyderabad.'],
  ['How does a project with you start?', 'A short call about the process you want to change, then a written plan that says what the system will and will not do, then working builds you can try as they land, and support after launch.'],
  ['Which tools do you use?', 'Python and TypeScript; FastAPI, Hono and Next.js; Postgres, DuckDB and SQLite; open models run locally or on Hugging Face, and Claude for agents; Vercel and Cloudflare to ship.'],
]
