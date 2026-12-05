---
name: Abhinay Padidam · Chapters
description: A multi-page portfolio where every project owns one flat colour. Hovering a project floods the screen with its colour from the cursor; clicking carries that flood into the project's page.
colors:
  ink: "#0D0D0D"
  paper: "#F2F2EE"
  bone: "#E6E7E1"
  klein: "#0033B8"     # plumb
  vermilion: "#FF4F1F" # Voice-Dub
  acid: "#E4F33A"      # maestro, and the highlight on dark fields
  green: "#0D5C3A"     # reel-vault
  pink: "#FFB8CC"      # Spazeo
  sky: "#9FD3FF"       # SyncDrop
  violet: "#5B2BD9"    # FinTrack
  # DocuMind uses bone
  # About only: hyd #E3A21A, ASBL #00736A, Delta #6B1D2B, Affixious #46586A, Now = paper
typography:
  display: Big Shoulders Display 700/800/900 (names, headings, nav, buttons)
  text: Big Shoulders Text 400/600 (body, captions)
  mono: Martian Mono 400/600 (system-diagram labels only)
  # fonts are self-hosted through @fontsource and bundled by Vite (src/site/site.css)
---

# Chapters

## World
Each project is a chapter with its own solid colour field (`[data-c=<id>]` in `src/site/site.css`). There are no gradients, shadows or rounded corners, and no accent colour beyond the chapter's own. The project plates (patent and archive drawings, `public/plates/`) blend into the field. A filter plus a blend mode does this: multiply on light fields, an inverted screen on dark ones.

## Pages
| Page | File | Idea |
|---|---|---|
| Home | `index.html` + `src/site/home.js` | A wall of the eight project names. Hovering a name floods its colour from the cursor; clicking navigates inside that flood. While nobody points at a name, the stage walks through the eight drawings on its own (3.4 s each), underlines the matching name and shows it in the readout. The drawing has its own grid cell (`.stage`): right of the names on wide screens, under them below 900px, so it never sits on the words. |
| Work | `work.html` + `src/site/work.js` | Eight colour bands. The hovered band grows (grid rows) and shows its first line and plate. |
| Project | `/project/<id>` (built from `project.html`) + `src/site/project.js` | Full-screen sections: cover (with the disclosed drawing), the line, What it does (`does`), a stepped system diagram from `spec`, Built with plus facts, links and Limits (`facts`, `notYet`), Before this (the history plate), then prev/next in their own colours. Every `does`/`facts`/`notYet` entry is checked against the project's repo. |
| About | `about.html` + `src/site/about.js` | The home wall again, for him: Hyderabad, the three roles, Now, Contact, with the time in Hyderabad, and a Hyderabad screen (Charminar, Golconda, City of Pearls, City of Nizams, HITEC City, biryani and Irani chai). Each word floods its own colour (About-only colours, never a project's), shows its own drawing (`public/art/about/`), and opens a screen below in that colour. Idle, the stage walks through the six drawings like Home. The build stamp sits in the last screen. |
| Lab | `lab.html` + `src/site/lab.js` | Paper field. Experiments (`EXPERIMENTS`), Built on top (`ON_TOP`: only what he added to someone else's repo, credited), and Own models on ink (`MODEL_RUN` quantization table, `MODEL_NEXT` Hugging Face plan). Quant names set in mono: the display face draws `_` as a gap. |

| Backstage | `backstage.html` + `src/site/backstage.js` | Clients, on its own page: the tech behind small brands. Bone field: what I take on, the clients (`CLIENTS`, direct first with a drawing and a "how" line, then the sites made through Ditto Studio), and an email button on ink. A client gets a link only if its domain answers. |

All facts come from `src/data.ts`.

## Name
Always the full name, Abhinay Reddy Padidam, in visible text, titles and the share image. Structured data lists Abhinay Padidam and Abhinay Reddy as alternate names.

## Drawings on colour
On neutral fields (bone, paper, ink) a drawing dissolves into the page. On a coloured field it never takes the colour: it sits on its own paper card with an ink border (`site.css`, `--pcard`). Every drawing has its own space in the layout: project covers, Lab and Backstage rows put it in a column of its own, never behind text.

## Voice: a problem solver, not a learner
Lead with the problem, then the system that solves it. Every project has a `problem` line in data.ts (home, Work and the project page show it). Avoid "to learn", "experiments", "small tools": say what each thing fixes.

## Home page
The wall (name, the eight projects, the drawing tour) stays the first screen. Below it, one section per page of the site, each in its own field: Problems I solve (the problem in big type → the system that solves it; pointing at a row floods it in that project's colour), Backstage (every brand as one run of names), From the Lab (EarlyPlot and the FunctionGemma result), Now, Figures (latest three; the section is left out until one is published), and a Let's build band in Klein blue. All of it is written into the HTML at build from data.ts.

## Figures (the blog)
Named and numbered like patent drawings (FIG. 01 is the oldest), and figures as in numbers: each post is one real problem, the system built for it, and what was measured. "Field notes" was dropped because at least six AI-engineer blogs already use it. URLs stay /notes.
`notes/<slug>.md` with front matter (title, date, summary, tags, draft). `fieldnotes.ts` renders them; `seo.ts` builds `/notes`, `/notes/<slug>`, `/notes/feed.xml` (RSS), BlogPosting and Blog JSON-LD, and adds posts to the sitemap. `draft: true` notes show only in dev (marked Draft) and are never built. The module is not called notes.ts because Vite's dev server would serve it at /notes.

## Phone menu
Below 700px the nav keeps AP, Menu and Let's build; Menu opens the full list in a native popover (Escape and a tap outside close it). Built in site.js from the page's own nav, so crawlers still read the links.

## Let's build page
`/build` (build.html) is the one place to work with him: three ways in, how it starts, what is behind it (counted from data.ts), the FAQ, and how to reach him. Nav, home, the About wall and every footer link there.

## Search and AI crawlers
`seo.ts` (a Vite plugin) gives every page its own title, description, canonical, Open Graph image (`public/og.png`) and JSON-LD (Person with offers, WebSite, the page, plus ItemList, FAQPage or SoftwareSourceCode). It writes the lists into the HTML using the same templates the page scripts use (`src/site/views.js`), emits `/project/<id>` static pages, `sitemap.xml` and `robots.txt` (AI crawlers allowed), and adds the footer to inner pages. Old `/project?p=<id>` links redirect (vercel.json).

## Motion
- Flood: a WAAPI `clip-path: circle()` grows from the pointer, or from the element's centre on keyboard. Duration is 560 to 720 ms.
- Page change: a cross-document View Transition (`@view-transition { navigation: auto }`). The new page rises with `clip-path: inset`, and the project name morphs between pages (`view-transition-name: p-<id>`).
- Entry scripts carry `blocking="render"`; a small plugin in `vite.config.ts` restores it after Vite rewrites the tag. This keeps the title in place before the transition takes its snapshot.
- Easing: `cubic-bezier(.23,1,.32,1)` for UI and `cubic-bezier(.65,0,.35,1)` for on-screen moves. Hover effects are gated to `(hover:hover) and (pointer:fine)`. Reduced motion keeps the fades and drops movement.

## Touch
- Every tap target is at least 44×44 px on touch screens (`pointer:coarse` rules in `site.css` and each page). The phone nav fits on one row from 320 to 430 px; Home is hidden there because the AP mark goes home.
- Home and About share `wall()` in `site.js`. Pressing a word floods its colour from the finger. Sliding across the names runs through the colours (`touch-action:none` on the name list), and the last one stays when you lift. A tap without sliding opens the project.
- Work: on phones the bands stack. The band crossing the middle of the screen swells and colours the nav bar, and each band's drawing opens once as it comes up the screen.
- Diagrams: wide screens use each node's `h` position, phones its `v` position; every `v` layout is at most two columns so it fits a phone.
- The nav turns solid (its screen's colour) once the page scrolls, so text never runs under it.
- Project: swipe the cover or claim sideways to turn the chapter. The counter at the bottom right has prev / next arrows. Tapping a diagram box jumps to its step. Supported Android devices give a 6 ms vibration on each change.

## Images
- `public/plates/`: real prior art (patents and archive photos), with captions.
- `public/art/`: drawings generated with Magnific in a patent-drawing style: one cover per project, plus `lab/` (Lab hero, models, each experiment), `backstage.webp`, `bs/` (one per direct client) and `hyd/` (the six Hyderabad items). They are disclosed on each project page; see `public/art/CREDITS.md`.

## Icon
`public/favicon.svg`, `favicon.ico` (16/32/48), `apple-touch-icon.png`, `icon-192/512.png`, `icon-maskable-512.png`, `site.webmanifest`. The mark is AP outlined from Big Shoulders Display 900 on ink, over a strip of the eight project colours in chapter order; at 16px it is the letters only.

## Rules
The contact call to action is "Let's build" (never "Hire me"); its three ways are On your team, As an advisor, On a project. No em dashes in UI text. No invented metrics, clients or testimonials, and no portrait. Images are the plates and the disclosed cover drawings only. Arrows appear only on external links and on prev/next.
