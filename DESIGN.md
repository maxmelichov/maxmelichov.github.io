---
name: Maxim Melichov
description: A VU meter bridge whose channels are real BlueTTS voices, with the work set as channel strips below it.
colors:
  ivory: "#f1e9d4"
  ivory-deep: "#e6dcc2"
  meter-face: "#f6efdc"
  ink: "#141210"
  ink-muted: "#4a4237"
  strip-black: "#121314"
  steel: "#26282a"
  steel-light: "#393c3f"
  walnut: "#5b3a22"
  walnut-dark: "#3c2615"
  peak-red: "#c8261b"
typography:
  display:
    fontFamily: "Big Shoulders Display, Arial Narrow, sans-serif"
    fontSize: "clamp(3.25rem, 9.5vw, 6rem)"
    fontWeight: 800
    lineHeight: 0.86
    letterSpacing: "0.005em"
  headline:
    fontFamily: "Big Shoulders Display, Arial Narrow, sans-serif"
    fontSize: "clamp(2.25rem, 5vw, 3.75rem)"
    fontWeight: 800
    lineHeight: 0.95
    letterSpacing: "0.01em"
  title:
    fontFamily: "Big Shoulders Display, Arial Narrow, sans-serif"
    fontSize: "2rem"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "0.01em"
  figure:
    fontFamily: "Big Shoulders Display, Arial Narrow, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 700
    lineHeight: 1
    fontFeature: "\"tnum\" 1"
  body:
    fontFamily: "Archivo, Noto Sans Hebrew, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.55
    fontFeature: "\"tnum\" 1"
  body-small:
    fontFamily: "Archivo, Noto Sans Hebrew, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.35
  label:
    fontFamily: "Big Shoulders Display, Arial Narrow, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "0.06em"
rounded:
  strip: "2px"
  face: "3px"
  channel: "4px"
  row: "6px"
  frame: "10px"
spacing:
  gutter: "clamp(16px, 4vw, 56px)"
  max-width: "1280px"
  bridge-gap: "clamp(6px, 1vw, 12px)"
  row: "22px"
  row-tight: "18px"
  block: "clamp(64px, 9vw, 112px)"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.ivory}"
    typography: "{typography.label}"
    rounded: "{rounded.face}"
    padding: "0 22px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.steel-light}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.face}"
    padding: "0 22px"
    height: "48px"
  button-ghost-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.ivory}"
  strip-label:
    backgroundColor: "{colors.strip-black}"
    textColor: "{colors.meter-face}"
    rounded: "{rounded.strip}"
    padding: "6px 10px"
  strip-number:
    backgroundColor: "{colors.strip-black}"
    textColor: "{colors.meter-face}"
    typography: "{typography.label}"
    rounded: "{rounded.strip}"
    padding: "5px 8px 4px"
  scribble-strip:
    backgroundColor: "{colors.strip-black}"
    textColor: "{colors.meter-face}"
    rounded: "{rounded.strip}"
    padding: "14px 18px"
  meter-face:
    backgroundColor: "{colors.meter-face}"
    textColor: "{colors.ink}"
    rounded: "{rounded.face}"
  bridge-frame:
    backgroundColor: "{colors.walnut}"
    rounded: "{rounded.frame}"
    padding: "clamp(10px, 1.6vw, 18px)"
---

# Design System: Maxim Melichov

## Overview

**Creative North Star: "The VU Meter Bridge"**

The site is a piece of studio hardware set on ivory paper. At the top sits a walnut-framed bridge of analog VU meters on a steel-charcoal deck; each meter is a channel that plays a real BlueTTS voice, and its needle follows the actual signal with VU ballistics. Everything below the bridge borrows the console's logic: lists are channel strips with a black numbered label, a name in tall condensed caps, one line of function, one real figure, and links.

The world is light and printed, not a dark dev-portfolio. Ivory ground and ink-black type carry the page; walnut, steel and strip-black belong to the hardware and appear only where the hardware does (the bridge, the strip labels, the scribble strip). Red is a signal, not decoration: it marks the scale past 0 VU and the lamp of the channel playing now.

Density is that of a spec sheet: hairline ink rules between rows, heavy rules under section heads, tabular numerals everywhere, and generous vertical air between blocks.

**Key Characteristics:**
- Ivory paper ground with ink-black type and rules.
- Hardware materials (walnut, steel, strip-black) confined to the instrument and its labels.
- Peak red reserved for over-0 VU and the live channel.
- Tall condensed caps for names, headings, numbers and labels; a sturdy grotesk for reading.
- Lists set as numbered channel strips, each carrying one real number.
- Needles move with the audio (second-order ballistics, about 300 ms rise, slight overshoot); one power-on sweep at load, skipped under reduced motion.

## Colors

A paper-and-hardware palette: warm ivory and near-black ink for the page, wood and dark steel for the instrument, and a single red that means signal.

### Primary
- **Meter Ink** (ink): body text, headings, scale arcs, needles, rules, focus outlines, and the primary button fill.

### Secondary
- **Peak Red** (peak-red): the meter scale from 0 to +3 VU (heavier arc stroke, ticks and numerals) and the lamp of the playing channel, with a soft glow. Also the favicon's over-0 arc.

### Tertiary
- **Walnut** (walnut) and **Walnut Dark** (walnut-dark): the bridge frame only, a vertical gradient (from #6a4429 through walnut to walnut-dark) under a fine wood-grain noise; walnut also colors the scrollbar thumb.
- **Steel** (steel): the deck the meters sit on, inside the walnut frame.
- **Strip Black** (strip-black): channel strip labels, the scribble strip, and the numbered badges on project rows.

### Neutral
- **Meter Ivory** (ivory): the page ground, theme color, and text on dark fills.
- **Ivory Deep** (ivory-deep): scrollbar track; a recessed paper tone.
- **Meter Face** (meter-face): the meter dial (in a radial gradient from #efe4c6 to #fbf6ea) and light text on strip-black.
- **Muted Ink** (ink-muted): roles, metadata, figure captions, footnotes.
- **Steel Light** (steel-light): primary button hover.

### Named Rules
**The Peak Rule.** Red appears only on the meter scale past 0 VU and on the channel playing now. Nothing else on the page is red: no links, no headings, no hover states.

**The Hardware Boundary Rule.** Walnut and steel belong to the instrument. Strip-black may leave the bridge only as a channel-strip label (numbered badge, strip, scribble strip); it never becomes a section background.

## Typography

**Display Font:** Big Shoulders Display (with Arial Narrow, sans-serif), self-hosted variable woff2
**Body Font:** Archivo (with Noto Sans Hebrew, sans-serif), self-hosted variable woff2
**Script fallback:** Noto Sans Hebrew 400–600 for Hebrew and Yiddish text, set right-to-left in the scribble strip

**Character:** Tall condensed caps with flared numerals read like engraved panel legends; Archivo is plain and sturdy for the sentences beside them. `tabular-nums` is set on the body, so every figure lines up.

### Hierarchy
- **Display** (800, clamp(3.25rem, 9.5vw, 6rem), 0.86, uppercase): the name in the masthead only.
- **Headline** (800, clamp(2.25rem, 5vw, 3.75rem), 0.95, uppercase): section heads, over a 3px ink rule. A sub-head step (clamp(1.75rem, 3.4vw, 2.5rem), 2px rule) is used for a second head inside a block.
- **Title** (800, 2rem, 1, uppercase): project names in channel strips.
- **Figure** (700, 2.25rem, 1): the one real number per strip; competition placements use 800 at 2.5rem (2rem on phones) with a small muted denominator.
- **Body** (400, 1.0625rem, 1.55): reading text, held to 58–70ch. Ledes and contact text step up to 1.125rem; the fast-version line under the name is 500 at clamp(1.125rem, 1.8vw, 1.375rem), 36ch.
- **Body small** (0.9375rem): roles, metadata, captions, in muted ink.
- **Label** (700, 1.25rem, 0.06em, uppercase): profile links, buttons, strip numbers, dates in the log. Channel names on the strips are 600 at 1.0625rem.
- **Paper titles** use Archivo 600 at clamp(1.25rem, 2.2vw, 1.625rem), underlined, since they are titles of record rather than legends.

### Named Rules
**The Legend Rule.** Condensed caps are for names, numbers, dates and labels, never for sentences. Any sentence is Archivo in sentence case.

**The Tabular Rule.** Numerals are always tabular; figures in strips are real benchmark values with a short plain caption.

## Layout

A single centered column, max 1280px, with a fluid gutter of clamp(16px, 4vw, 56px). The masthead is a two-column grid: name, fast-version line and role on the left; a right-aligned stack of profile links on the right, bottom-aligned. The bridge spans the full column; its four meters sit in an equal four-column grid with clamp(6px, 1vw, 12px) gaps, and a full-width scribble strip under them shows the playing sentence and its gloss.

Blocks are separated by clamp(64px, 9vw, 112px). Project strips use a four-track grid (56px number, 1.7fr body, 1fr figure, 0.8fr right-aligned links), 22px vertical padding, and a 1px ink rule below each row. Work and competitions share a split block (1.25fr / 1fr); log rows use a 96px date track (112px for competition placements).

Responsive behavior keeps order and re-counts the module: at 900px strips collapse to a 40px number track plus one content column (figure and links stack under the body) and the split block becomes one column; at 640px the masthead stacks, links run in a wrapping row, the bridge drops to two meters per row, and date tracks narrow to 76px / 92px.

## Elevation & Depth

The page itself is flat: depth comes from ink rules and type weight. Only the instrument has physical depth, and it is modelled as an object: a cast shadow under the walnut frame, an inset shadow making each meter face a recessed window, a glass highlight gradient over the dial, and a glow on the live lamp.

### Shadow Vocabulary
- **Frame cast** (`box-shadow: 0 18px 40px -18px rgba(40, 24, 10, 0.55), 0 2px 0 rgba(255,255,255,0.08) inset`): the walnut bridge frame only.
- **Meter well** (`box-shadow: 0 0 0 1px #0b0b0b, 0 3px 6px rgba(0,0,0,0.45) inset`): the recessed meter face; on hover an extra `0 0 0 3px rgba(246,239,220,0.35)` ring is added.
- **Strip edge** (`box-shadow: 0 0 0 1px #000`): a hairline black edge on strip labels, badges and the scribble strip.
- **Live lamp** (`box-shadow: 0 0 8px 1px rgba(200,38,27,0.7)`): the playing channel's lamp.

### Named Rules
**The Object Depth Rule.** Shadows describe the hardware, not the layout. Paper-side content (strips, papers, log, buttons) never takes a shadow.

## Shapes

Corners are small and machined, growing with the size of the part: 2px for strip labels and badges, 3px for meter faces and buttons, 4px for the channel focus shape, 6px for the steel deck, 10px for the walnut frame. Lines are the other half of the form language: 3px ink under section heads, 2px under sub-heads, 1px between rows. The meter dial is a voltage-linear arc (crowded on the left like a real VU scale) with major and minor ticks, a black base band, and a pivoting needle.

## Components

### Buttons
Solid, labelled like panel switches.
- **Shape:** machined corner (3px), 48px minimum height, 2px border.
- **Primary:** ink fill with ivory label type (display 700, 1.25rem, 0.06em, uppercase), 0 22px padding.
- **Hover / Focus:** primary shifts to steel-light; color transitions run 160ms on cubic-bezier(0.16, 1, 0.3, 1). Focus is a 3px ink outline at 3px offset.
- **Ghost:** transparent with an ink border and ink label; fills with ink and turns the label ivory on hover.

### Links
Inline links are underlined at 1px with a 0.22em offset and thicken to 2px on hover. Profile links in the masthead are display caps with no underline and a 2px ink bottom border on hover.

### Channel Strips (project rows)
- **Number:** a strip-black badge with meter-face numerals (01–07), hairline black edge.
- **Name:** title caps; one plain sentence of function below.
- **Figure:** one real number in figure type with a muted caption; left empty rather than invented when there is no number.
- **Links:** short verbs (Code, Weights, Live demo), weight 600, right-aligned on desktop.

### VU Meter Channel (signature)
Each meter is a `button` with `aria-pressed`. The face is an SVG dial on the meter-face gradient behind a glass highlight; below it a strip-black label carries the number, language and voice name, and a lamp (dark red #3a1512 when off, peak red with glow when playing; the name turns white). The needle is driven by an AnalyserNode RMS level referenced to -16 dBFS = 0 VU, through a second-order filter (natural frequency 13.5, damping 0.8). On load all needles lean to 0 VU together and fall back; under reduced motion needles jump to the target with no motion. Focus is a 3px meter-face outline at 4px offset, legible on the steel deck.

### Scribble Strip
A strip-black panel (min height 84px) under the meters. Idle, it reads "Press a channel to hear it" in display caps (#d9cfb6). Playing, it shows the sentence in Archivo 500 (right-to-left in Noto Sans Hebrew for Hebrew and Yiddish) and an English gloss in #b9af97. It is an `aria-live` region.

## Do's and Don'ts

### Do:
- **Do** keep the page on Meter Ivory with ink type and ink rules; let the bridge be the only object with material and depth.
- **Do** reserve Peak Red for the scale past 0 VU and the live channel's lamp.
- **Do** set lists as numbered channel strips: number, name, one-line function, one real number, links.
- **Do** use condensed caps for names, numbers, dates and labels, and Archivo for every sentence.
- **Do** keep numerals tabular and figures real; leave the figure slot empty rather than invent one.
- **Do** keep the needle tied to the real audio signal with VU ballistics, and honor reduced motion.
- **Do** collapse grids by re-counting the module (4 to 2 meters, 4 tracks to 2) while keeping order.

### Don't:
- **Don't** use red for links, hovers, headings or emphasis; it stops meaning "signal".
- **Don't** spread walnut or steel beyond the instrument, or use strip-black as a section background.
- **Don't** put shadows on paper-side content such as rows, papers, or buttons.
- **Don't** set sentences in condensed caps or add a small label above a heading.
- **Don't** make the meters decorative animation; a needle that moves without audio (other than the single power-on sweep) breaks the instrument.
