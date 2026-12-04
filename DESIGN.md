---
name: Abhinay Padidam — Personal site
description: Paper-and-ink personal site for a Product AI Engineer. Signature: Hollerith punch card encoding the name.
colors:
  paper: "#F7F6F1"
  ink: "#1B1C19"
  muted: "#5E605A"
  accent: "#1E5E3F"
  rule: "#DAD8CF"
  paper-dark: "#121411"
  ink-dark: "#E6E4DC"
  muted-dark: "#9EA097"
  accent-dark: "#86C29E"
  rule-dark: "#2B2E29"
typography:
  text:
    fontFamily: "Source Serif 4, Georgia, serif"
    fontSize: "1.125rem"
    lineHeight: 1.6
  display:
    fontFamily: "Source Serif 4, Georgia, serif"
    fontSize: "clamp(2.25rem, 7vw, 3.75rem)"
    fontWeight: 500
    lineHeight: 1.05
    letterSpacing: "-0.025em"
  meta:
    fontFamily: "IBM Plex Mono, ui-monospace, monospace"
    fontSize: "0.8125rem"
spacing:
  shell: "76rem"
  column: "46rem"
  date-column: "4.5rem"
  gutter: "1rem (mobile) / 1.5rem"
components:
  punch-card:
    hole: "9×14px, radius 1px"
    encoding: "Hollerith, src/punch.ts"
---

# Design System

Full brand rules live in `brand/BRAND.md`. This file is the build-facing summary.

- **Thesis:** "Systems that show their work." The punch card is the thesis made visual: a mark you can decode.
- **Ground:** paper, never pure white. Ink text. One green, links only.
- **Type:** Source Serif 4 for everything read; IBM Plex Mono for dates, stacks, card rows. Nothing else.
- **Layout (2026-12-05 revamp):** 76rem shell. Masthead = name in big serif, then thesis + punch card, then a proof row of four numbers already stated on the page. Below: sticky numbered index (01–04) beside a 46rem reading column; work rows are year · name · line. Hairlines, no cards.
- **Live signals:** top bar with Hyderabad time and build date; colophon shows the commit and page load time.
- **Motion:** holes punch in on load; nothing else moves. Off under reduced motion.
- **Dark:** follows OS, no toggle.

## Don'ts

No gradients, glass, cards, bento, icon rows, CTAs, particles, 3D, typing effects, Inter/Space Grotesk/JetBrains Mono, decorative random punch holes. History: the dark green Jacquard coming-soon page (2026-10-12) was retired 2026-10-13 — near-black + single green read as second-wave AI slop.
