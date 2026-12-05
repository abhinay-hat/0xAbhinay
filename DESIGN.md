---
name: Abhinay Padidam · Systems that show their work
description: A one-page drawing set you can interrogate. Two prints of the same sheet (whiteprint, blueprint); coloured pencil marks only the route a question took.
colors:
  whiteprint-paper: "#eef2f4"
  whiteprint-paper-2: "#e3e9ed"
  whiteprint-ink: "#12385c"
  whiteprint-ink-2: "#3f5f7d"
  whiteprint-line: "#12385c"
  whiteprint-rule: "#12385c33"
  whiteprint-grid: "#12385c0f"
  whiteprint-sel: "#c9dcef"
  whiteprint-answer: "#8c5200"
  whiteprint-ask: "#0b7350"
  whiteprint-refuse: "#b8321c"
  whiteprint-wash: "#f9e7c2"
  blueprint-paper: "#0e3557"
  blueprint-paper-2: "#0b2b48"
  blueprint-ink: "#eef4f9"
  blueprint-ink-2: "#b2cbe0"
  blueprint-line: "#e4eef6"
  blueprint-rule: "#eef4f938"
  blueprint-grid: "#eef4f912"
  blueprint-sel: "#2d6596"
  blueprint-answer: "#ffc15a"
  blueprint-ask: "#8ff0c8"
  blueprint-refuse: "#ff9a85"
  blueprint-wash: "#ffc15a24"
  scrim: "#0a1f3366"
typography:
  display:
    fontFamily: "'Big Shoulders Display', 'Arial Narrow', sans-serif"
    fontSize: "clamp(3.4rem, 8.5vw, 6rem)"
    fontWeight: 800
    lineHeight: 0.92
    letterSpacing: "-0.005em"
  headline:
    fontFamily: "'Big Shoulders Display', 'Arial Narrow', sans-serif"
    fontSize: "clamp(2.5rem, 6vw, 4.5rem)"
    fontWeight: 800
    lineHeight: 0.92
    letterSpacing: "-0.005em"
  title:
    fontFamily: "'Big Shoulders Display', 'Arial Narrow', sans-serif"
    fontSize: "clamp(2.6rem, 6vw, 4.25rem)"
    fontWeight: 800
    lineHeight: 0.92
  stamp:
    fontFamily: "'Big Shoulders Display', 'Arial Narrow', sans-serif"
    fontSize: "1.05rem"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "0.08em"
  body:
    fontFamily: "'B612', system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  body-lead:
    fontFamily: "'B612', system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "'B612', system-ui, sans-serif"
    fontSize: "0.8rem"
    fontWeight: 400
    lineHeight: 1.4
  mono:
    fontFamily: "'B612 Mono', ui-monospace, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "0.02em"
  node-title:
    fontFamily: "'B612', system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 700
  node-sub:
    fontFamily: "'B612 Mono', ui-monospace, monospace"
    fontSize: "10.5px"
    fontWeight: 400
rounded:
  hair: "2px"
  tag: "3px"
  sheet: "4px"
  dialog: "6px"
  pill: "999px"
spacing:
  page-pad: "clamp(1rem, 4vw, 3rem)"
  page-max: "82rem"
  section-gap: "clamp(4rem, 9vw, 7rem)"
  sheet-gap: "clamp(3rem, 7vw, 5.5rem)"
  graph-cell: "16px"
components:
  button-primary:
    backgroundColor: "{colors.whiteprint-ink}"
    textColor: "{colors.whiteprint-paper}"
    rounded: "{rounded.sheet}"
    padding: "0 1.4rem"
  tool:
    backgroundColor: "transparent"
    textColor: "{colors.whiteprint-ink}"
    typography: "{typography.mono}"
    rounded: "{rounded.sheet}"
    padding: "0.5rem 0.7rem"
  tool-hover:
    backgroundColor: "{colors.whiteprint-paper-2}"
  chip:
    backgroundColor: "transparent"
    textColor: "{colors.whiteprint-ink}"
    rounded: "{rounded.pill}"
    padding: "0.45rem 0.8rem"
  chip-pressed:
    backgroundColor: "{colors.whiteprint-paper-2}"
  input-ask:
    backgroundColor: "{colors.whiteprint-paper-2}"
    textColor: "{colors.whiteprint-ink}"
    typography: "{typography.body-lead}"
    padding: "0.85rem 1rem"
  answer-card:
    backgroundColor: "{colors.whiteprint-paper-2}"
    rounded: "{rounded.sheet}"
    padding: "1.1rem 1.25rem 1rem"
  stamp-answer:
    textColor: "{colors.whiteprint-answer}"
    typography: "{typography.stamp}"
    rounded: "{rounded.tag}"
    padding: "0.35rem 0.6rem 0.3rem"
  stamp-ask:
    textColor: "{colors.whiteprint-ask}"
  stamp-refuse:
    textColor: "{colors.whiteprint-refuse}"
  stack-tag:
    backgroundColor: "{colors.whiteprint-paper-2}"
    typography: "{typography.mono}"
    rounded: "{rounded.tag}"
    padding: "0.35rem 0.5rem"
  command-menu:
    backgroundColor: "{colors.whiteprint-paper}"
    textColor: "{colors.whiteprint-ink}"
    rounded: "{rounded.dialog}"
    width: "min(36rem, calc(100vw - 2rem))"
---

# Design System: Abhinay Padidam

## Overview

**Creative North Star: "The Drawing Set"**

The site is one engineering drawing set printed two ways. Whiteprint is paper with blue line; blueprint is Prussian blue with white line. Every surface is a sheet element a drafting office would recognise: a sheet frame, section rules, numbered drawings with orthogonal pipes, callouts and dashed boundaries, a revision table, a title block, and a rubber stamp. The page argues by showing: each project is drawn as the system it is and can be run.

Density is technical and calm. Colour is almost absent; the ink does all the work, and the three route pencils (amber, green, red) appear only where a question was routed. Depth is line weight, not shadow. Old public-domain plates sit beside the drawings as prior art, printed in the sheet's own ink.

The source of truth is the CSS custom properties in `src/styles/globals.css` (`--paper`, `--ink`, `--answer` and so on), switched by `data-theme` on `<html>`. The frontmatter lists both prints; code should always use the variables, never the hex.

**Key Characteristics:**
- Two themes, one sheet: identical layout, swapped ground and line.
- Three route colours that mean only answer, ask, refuse.
- Three faces with fixed jobs: lettering, reading, data.
- Live SVG schematics with a lit path and Run/Step.
- Flat; hierarchy comes from 2px / 1px / dashed rules.

## Colors

Monochrome ink on a tinted ground, plus three pencils reserved for routes.

### Primary
- **Drafting Ink** (`--ink`; whiteprint deep navy, blueprint near-white): headings, body text, primary button fill, 2px section rules, table header rules, title-block frame.
- **Line** (`--line`): schematic strokes and arrowheads. Equal to ink on whiteprint; a slightly cooler white on blueprint.

### Neutral
- **Ground** (`--paper`; pale blue-grey / Prussian blue): page, schematic canvas, node fill, command menu.
- **Ground 2** (`--paper-2`): recessed fills: ask input, answer card, pressed chip, hover, stack tags, SQL block, selected command.
- **Second Ink** (`--ink-2`): labels, metadata, nav links, captions, node subtitles, boundary outlines.
- **Rule** (`--rule`, ink at ~20%): every 1px hairline, chip and tool borders, link underlines, the sheet frame.
- **Graph** (`--grid`, ink at ~6–7%): the 16px graph paper, only inside a schematic frame.
- **Selection** (`--sel`): `::selection` only.
- **Scrim** (`#0a1f3366`): command-menu backdrop and its one shadow.

### Route pencils
- **Answer Amber** (`--answer`): the answer route. Stamp, lit path, tally count, trace hits.
- **Ask Green** (`--ask`): the ask-back route.
- **Refuse Red** (`--refuse`): the refuse route.
- **Answer Wash** (`--wash`): fill behind a lit node, a highlighted toy row, a matched trace token.

### Named Rules
**The Pencil Rule.** Amber, green and red mean answer, ask and refuse. Nothing else on the page uses them, so a coloured line always means a route. New UI that needs emphasis uses ink weight, not a route colour.

**The Two Prints Rule.** Never hard-code a theme colour. Both themes are complete sets of the same variable names; anything that only works in one print is broken.

Known exceptions in the build, not rules to copy: the amber second line of the h1, the amber focus ring and input caret, the amber left rule on the SQL block, and the green "Live" status badge. Lit nodes take an 18% wash of their own route pencil (`color-mix` with `--lit`), not the amber wash.

**The Checker's Mark.** The one sanctioned use of amber at rest: numbered callout circles on every drawing are stroked and lettered in `--answer`, like a checker's pencil on a print. Nothing else on a resting drawing is amber.

## Typography

**Display Font:** Big Shoulders Display 800 (fallback Arial Narrow)
**Body Font:** B612 400/700 (fallback system-ui)
**Label/Mono Font:** B612 Mono 400/700 (fallback ui-monospace)

**Character:** Condensed stencil-like lettering for the sheet titles, a cockpit-display face for reading, and its mono twin for anything a machine produced.

### Hierarchy
- **Display** (800, `clamp(3.4rem, 8.5vw, 6rem)`, 0.92, uppercase, balanced): the hero line only.
- **Headline** (800, `clamp(2.5rem, 6vw, 4.5rem)`, 0.92, uppercase): section titles (Eight drawings, Revision history, General notes). Title-block name runs smaller at `clamp(2.25rem, 5vw, 3.5rem)`.
- **Title** (800, `clamp(2.6rem, 6vw, 4.25rem)`, 0.92, case kept): drawing sheet titles, because project names are lowercase (plumb, maestro).
- **Stamp / wordmark** (800, 1.05rem, 0.08em tracking, uppercase): the route stamp. The top-bar name uses 800 1.35rem, 0.01em, uppercase.
- **Body** (400, 1rem, 1.6): default. Lede 1.0625rem; project line 1.125rem at 60ch; answer text 62ch.
- **Label** (400, 0.8rem, 1.4, ink-2): field names, captions, table headers, state readouts.
- **Mono** (400, 0.75rem, 1.4, 0.02em): drawing numbers, years, stack tags, timestamps, SQL (0.8rem), trace, commit hash, tool buttons (0.8rem), citation numbers (700, 0.65rem).
- **In the schematic** (SVG px): node title B612 700 12px; node subtitle Mono 10.5px; callout number and boundary label Mono 700 10px.

### Named Rules
**The Lettering Rule.** Big Shoulders is for headings, the stamp, the wordmark and revision letters. Never for sentences.

**The Data-Only Mono Rule.** B612 Mono is for codes, numbers, timestamps, SQL and the trace. Prose and labels stay in B612, including numbers inside tables (`.num` cells use B612 with tabular figures).

## Layout

One centred column, `max-width: 82rem`, side padding `clamp(1rem, 4vw, 3rem)`. The body carries a 1px rule border with a 0.5rem margin: the page is the sheet. A sticky top bar (paper ground, rule underline) holds the wordmark, section nav, theme toggle and ⌘K button.

- **Hero:** two columns `1.05fr / 1fr`. Left: h1, lede, console. Right: DWG 00, sticky at `top: 5rem`, with a tally line under it.
- **Sections** (Drawings, Revision history, General notes) open with a 2px ink rule and are spaced `clamp(4rem, 9vw, 7rem)` apart. The Drawings head is a grid of heading + 36rem intro, aligned to the baseline.
- **Drawing sheets:** header row, then a grid of text `0.8fr` and drawing `1.6fr`. Even sheets swap sides. A sheet whose pipeline reaches six columns (`h` column ≥ 5) goes **wide**: the drawing takes full width and the text sits above it with its plate in a 24rem column on the right.
- **Schematic orientation:** the drawing renders horizontally when its container is at least 85% of the horizontal drawing's natural width, otherwise it re-lays out vertically from each node's `v` cell. Rendered width is capped at 1.2× natural.
- **Title block footer:** a `1fr / 2.2fr` grid of the site plate and the title-block table.

**Breakpoints**
- **≤ 960px:** hero, sheet bodies, the toy, the title block and the section head collapse to one column; the hero drawing stops being sticky; even sheets no longer swap.
- **≤ 640px:** the sheet frame and body margin go; top nav and `.hide-sm` text hide (tools become icon-only); the revision table moves its Work column under the role; the title block becomes two columns with Contact and Build full width; wide-sheet plates drop below the text; sheet metadata wraps to its own line; the ask input drops to 1rem.

## Elevation & Depth

Flat. Depth is carried by line weight and recessed fills, the way a drawing does it: 2px ink for major divisions (section rules, console top, title-block frame, stamp border), 1px ink for sub-heads (sheet header, table header), 1px rule for everything else, dashed rule for "provisional or outside" (system boundaries, the synthetic toy frame, the empty answer, the source list divider). `--paper-2` reads as a recessed well.

### Shadow Vocabulary
- **Dialog lift** (`box-shadow: 0 18px 50px -12px #0a1f3366`): the command menu only, over a `#0a1f3366` backdrop.

### Named Rules
**The Line-Weight Rule.** Hierarchy is 2px ink > 1px ink > 1px rule > dashed rule. Add a shadow only to something that floats above the sheet, and only the command menu does.

## Shapes

Rectilinear with small, functional radii. Hairline corners: 2px on citation boxes, 3px on stamps, status badges, stack tags and `kbd`, 4px on buttons, tools, cards, the schematic frame and the toy, 6px on the command menu. Chips are full pills (999px), the only round control. The ask input rounds only its top corners and sits on a 2px ink underline, like a form field on a sheet.

**The schematic drawing system** (`src/schematic.tsx`):
- **Process node:** square-cornered box, `--line` stroke 1.2, paper fill, bold title and mono subtitle, text wrapped to the box.
- **I/O node** (`k: 'io'`): same box with 11-unit rounded corners, for inputs and outputs.
- **Store node** (`k: 'store'`): box with a second rule 5 units below the top edge, for an index, table or disk.
- **Callout:** a numbered circle (r 9, paper fill, line stroke, Mono 700 10px) sitting on the node's top-left corner. Callouts number the stages the prose refers to.
- **Boundary:** dashed rectangle (`5 4`, ink-2) around a group of nodes, labelled in Mono 700 10px with 0.06em tracking. Horizontal drawings label it on the top edge, right-aligned; vertical drawings label it rotated on the left edge.
- **Pipe:** orthogonal only. Straight when aligned, otherwise a bus with two right-angle bends at the midpoint. Each ends 3 units short in a filled triangular arrowhead.
- **Ground:** 16px graph paper in `--grid`, only inside the schematic frame. A caption bar under it (1px rule) holds the drawing label and controls.

## Components

### Buttons
- **Primary (Ask):** ink fill, paper text, B612 700, `0 1.4rem` padding, 4px radius, stretches to the input's height. Only one on the page.
- **Tool:** transparent, 1px rule border, Mono 0.8rem, `0.5rem 0.7rem`, 4px radius, leading Phosphor icon at 1em (14px bold in drawing controls). Used for theme, ⌘K, Run, Step, Clear, Copy address.
- **Hover** (fine pointers only): border goes to ink, fill to `--paper-2`, 160ms.
- **Active:** `scale(0.97)` with `--ease-out`, 160ms.
- **Focus:** 2px outline, 3px offset.

### Chips
- **Style:** pill, 1px rule border, transparent, 0.875rem B612, `0.45rem 0.8rem`, left-aligned text.
- **State:** `aria-pressed="true"` gets an ink border and `--paper-2` fill (the toy's chosen question). Follow-up chips lead with a bend-down-right arrow.

### Console
The hero's question box, under a 2px ink rule. A label with a `/` kbd hint (pressing `/` anywhere focuses it); the input (paper-2 well, rule border, 2px ink underline, 1.125rem); the Ask button; a live preview line ("would route to *answer*", the route word in its pencil); preset chips. The answer area holds 9rem: empty, it is a dashed-left note saying there is no model; filled, it is the **answer card** (paper-2, rule border, 4px radius): stamp plus the question in italics, the answer at 62ch with boxed superscript mono citation numbers, follow-up chips, a numbered source list under a dashed rule, an "Open drawing" link, and the **trace**: the question's words in mono, matched words boxed in amber on wash, then the score and time. Asking lights DWG 00 beside it and adds `?q=` to the URL.

### Stamp
A rubber stamp naming the route: Big Shoulders 800 uppercase, 2px `currentColor` border, 3px radius, rotated −2°, coloured by route, led by a bold seal-check / seal-question / prohibit icon. It is the only rotated element.

### Drawing sheet
An `article` per project. Header: `DWG 0n` in mono, the title, `kind · year` label pushed right, and a status badge (0.75rem, rule border, 3px radius); 1px ink rule under it. (The build also puts a decorative 1.75rem Phosphor glyph before each title; that is not part of the system.) Body: the project line, mono stack tags on `--paper-2`, bold links with an up-right arrow (or "Repo is private"), the prior-art plate, and the schematic with Run/Step.

Every drawing frame carries zone references: 1 to 4 along the top and A to C down the left, in 9px mono `--ink-2`, `aria-hidden`. The canvas padding leaves room for them.

### Run / Step and the lit path
**Run** steps through `spec.steps` every 650ms and turns into Pause (`aria-pressed`). **Step** advances one stage and wraps back to idle after the last. A polite live readout says `idle` or `stage n of N`. Once anything is lit, unlit nodes and pipes fade to 0.32 opacity; lit nodes take a 2px `--lit` stroke over an 18% `--lit` wash; lit pipes take a 2.2px `--lit` stroke, a lit arrowhead, and draw themselves in. `--lit` is set by `data-tone` (answer / ask / refuse), so a routed path wears its route's pencil. A route lights the shared trunk (nodes with no `route`) plus that route's branch. DWG 00 has no controls: the console lights it. The plumb sheet is lit by its toy.

### Plates
Public-domain prior art, 4:3 `object-fit: cover` (3:2 for the title-block site plate), rule border, paper-2 behind, with a "Prior art:" caption (ink-2, strong title in ink, 44ch). The image is reprinted in the sheet's ink by CSS filter:

| Print | Line drawings / patents | Photographs (`data-photo`) |
|---|---|---|
| Whiteprint | grayscale, sepia, hue-rotate 175°, saturate 1.6, contrast 1.05; `multiply` → blue line on paper | same as line drawings |
| Blueprint | grayscale, **invert**, contrast 1.15, brightness 1.1; `screen` → white line on Prussian | cyanotype, not negative: grayscale, sepia, hue-rotate 175°, saturate 1.4, brightness 0.9, contrast 1.1; `screen` |

Every shipped raster in `public/plates/` has a `.webp.json` provenance file and a line in `CREDITS.md`.

A plate with no fitting public-domain source may be generated (DocuMind, Magnific) only if its caption leads with "Not prior art:" and says it was generated. Its exact prompt is embedded in its `.webp.json` sidecar and it is listed in CREDITS.md. Never caption a generated plate as a real record.

### Plumb toy
Under the plumb sheet, in a dashed 4px frame because it is synthetic: a mono 4-row sheet table (numbers in B612 tabular figures, right-aligned), "Ask the sheet" chips, and an output with a stamp, the SQL in a mono paper-2 block, the result, follow-up chips and Clear. Chosen rows get the wash. A note says the routes are hand-written.

### Tables: index and revision history
Full width, collapsed. Header cells are 0.8rem B612 in ink-2 over a 1px ink rule; rows sit on 1px rules. The drawing index lists number (mono), title link (bold), kind, status. The revision table puts the revision letter in Big Shoulders 800 1.75rem in a 3rem column, years in mono, role in bold with the organisation under it in ink-2, and work at 48ch.

Revision letters sit in a drafting delta: an outlined triangle (1.5px `--ink`, 2rem wide) with the letter in Big Shoulders inside. The title block's top cell also lists Sheet `1 of 1`, Scale `NTS` and the drawing range, in mono.

### Title block
The footer, as a drawing's title block: a grid framed in 2px ink, cells divided by 1px rules, each cell a label over its content. Row one spans all columns (Drawn by, the name as a headline, the role) on a 1px ink rule. Then Location (pin, city, live IST clock in mono), Elsewhere, Contact (email and Copy address, whose label changes to "Copied" for 1.8s), and Build (commit hash linked, build time, plate credits, llms.txt). The Hyderabad site plate sits to its left.

### Command menu
Native `<dialog>` opened with `showModal()` by ⌘K / Ctrl K or the top-bar button: `min(36rem, 100vw − 2rem)` wide, 12vh from the top, 1px ink border, 6px radius, dialog lift shadow. A borderless 1.05rem input over a rule, then a list (max 55vh) of commands with a label hint on the right; the selected row gets `--paper-2`. Arrow keys move, Enter runs, a click on the backdrop closes. Typing anything appends "Ask: '…'" which sends it to the console.

### Navigation and links
Top-bar nav is 0.875rem ink-2 links, ink on hover. Body links underline at 1px in `--rule`, offset 0.2em, going to `currentColor` on hover. Icons are Phosphor at 1em, regular weight; bold only for route icons and drawing controls.

### Motion
- **Easing:** `--ease-out` `cubic-bezier(0.23, 1, 0.32, 1)` for things arriving; `--ease-in-out` `cubic-bezier(0.77, 0, 0.175, 1)` for the path draw.
- **Durations:** press feedback 160ms; schematic stroke, fill and dimming 200ms; stamp press-in 200ms (from 1.12 scale); answer card lands in 220ms and the toy output in 200ms (6px rise and fade); lit pipe draws in 420ms; Run advances a stage every 650ms.
- **Scroll-driven draw:** where `animation-timeline: view()` is supported and motion is allowed, each sheet's unlit pipes draw in as the sheet scrolls through `entry 10%` to `cover 40%`.
- **Reduced motion:** smooth scrolling is off, the lit-path draw, stamp, answer-card and toy-output animations are off, the scroll-driven draw never starts, Run behaves as Step (no autoplay), and scrolling to a new answer is instant.
- **⌘K has no animation**, on purpose: it opens and closes instantly because it is used too often to animate.

## Do's and Don'ts

### Do:
- **Do** use the CSS variables (`--paper`, `--ink`, `--rule`, `--answer` …) for every colour, so both prints work.
- **Do** keep amber, green and red for the answer, ask and refuse routes only (The Pencil Rule).
- **Do** draw any system as a schematic: orthogonal pipes, square process nodes, rounded I/O, double-ruled stores, numbered callouts, dashed boundaries, with Run/Step.
- **Do** build hierarchy from rules: 2px ink, 1px ink, 1px rule, dashed.
- **Do** print every plate through the theme filter, mark photographs with `data-photo`, and ship each raster with its provenance file and credit line.
- **Do** give every animation a reduced-motion path, and keep durations between 160ms and 420ms.

### Don't:
- **Don't** use a route colour for emphasis, status, links or decoration.
- **Don't** set sentences in Big Shoulders or prose in B612 Mono.
- **Don't** add shadows or gradients; the command menu's lift is the only shadow.
- **Don't** put graph paper anywhere outside a schematic frame.
- **Don't** invert photographs in blueprint; only line drawings print as negatives.
- **Don't** animate the command menu.
- **Don't** add a third theme or a theme-only colour.
