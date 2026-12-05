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
  # DocuMind uses bone, like About
typography:
  display: Big Shoulders Display 700/800/900 (names, headings, nav, buttons)
  text: Big Shoulders Text 400/600 (body, captions)
  mono: Martian Mono 400/600 (system-diagram labels only)
---

# Chapters

## World
Each project is a chapter with its own solid colour field (`[data-c=<id>]` in `src/site/site.css`). There are no gradients, shadows or rounded corners, and no accent colour beyond the chapter's own. The project plates (patent and archive drawings, `public/plates/`) blend into the field. A filter plus a blend mode does this: multiply on light fields, an inverted screen on dark ones.

## Pages
| Page | File | Idea |
|---|---|---|
| Home | `index.html` + `src/site/home.js` | A wall of the eight project names. Hovering a name floods its colour from the cursor; clicking navigates inside that flood. |
| Work | `work.html` + `src/site/work.js` | Eight colour bands. The hovered band grows (grid rows) and shows its first line and plate. |
| Project | `project.html?p=<id>` + `src/site/project.js` | Full-screen sections: cover, claim, plate, stack and links, a stepped system diagram from `spec`, then prev/next in their own colours. |
| About | `about.html` + `src/site/about.js` | Name, the three roles, Now, and contact. The page snap-scrolls between screens; the build stamp sits in the last screen. |

All facts come from `src/data.ts`.

## Motion
- Flood: a WAAPI `clip-path: circle()` grows from the pointer, or from the element's centre on keyboard. Duration is 560 to 720 ms.
- Page change: a cross-document View Transition (`@view-transition { navigation: auto }`). The new page rises with `clip-path: inset`, and the project name morphs between pages (`view-transition-name: p-<id>`).
- Entry scripts carry `blocking="render"`; a small plugin in `vite.config.ts` restores it after Vite rewrites the tag. This keeps the title in place before the transition takes its snapshot.
- Easing: `cubic-bezier(.23,1,.32,1)` for UI and `cubic-bezier(.65,0,.35,1)` for on-screen moves. Hover effects are gated to `(hover:hover) and (pointer:fine)`. Reduced motion keeps the fades and drops movement.

## Rules
No em dashes in UI text. No invented metrics, clients or testimonials, and no portrait. Images are plates only. Arrows appear only on external links and on prev/next.
