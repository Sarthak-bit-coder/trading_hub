---
name: Trading Research Academy
description: A calm, family-friendly learning workspace: warm paper, one ink-blue accent, rounded shapes, mono figures.
colors:
  warm-paper: "#faf6ef"
  surface: "#fffdf9"
  ink: "#2a2622"
  muted-ink: "#6b6258"
  hairline: "#e9e0d2"
  ink-blue: "#3b5ba9"
  blue-wash: "#e8edf8"
  caution-amber: "#d9a84a"
  loss-red: "#b4372f"
  gain-green: "#1f7a4d"
typography:
  display:
    fontFamily: "Inter, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif"
    fontSize: "clamp(27px, 3.4vw, 42px)"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Inter, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif"
    fontSize: "15px"
    fontWeight: 600
    lineHeight: 1.4
  body:
    fontFamily: "Inter, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif"
    fontSize: "14.5px"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Inter, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif"
    fontSize: "13px"
    fontWeight: 600
    lineHeight: 1.4
  figure:
    fontFamily: "'JetBrains Mono', ui-monospace, Consolas, monospace"
    fontSize: "22px"
    fontWeight: 500
    lineHeight: 1.2
rounded:
  sm: "8px"
  md: "12px"
  lg: "16px"
  full: "999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "24px"
  xxl: "32px"
  xxxl: "48px"
components:
  button-primary:
    backgroundColor: "{colors.ink-blue}"
    textColor: "#ffffff"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "10px 16px"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "10px 16px"
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "20px"
  resume-panel:
    backgroundColor: "{colors.blue-wash}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "20px"
  stage-row:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "14px"
    padding: "14px 16px"
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "10px 11px"
  pill:
    backgroundColor: "{colors.warm-paper}"
    textColor: "{colors.muted-ink}"
    rounded: "{rounded.full}"
    padding: "3px 10px"
  notice:
    backgroundColor: "{colors.warm-paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "12px 14px"
---

# Design System: Trading Research Academy

## Overview

**Creative North Star: "The Study Desk"**

The interface reads like a tidy desk at a family kitchen table: warm paper, soft rounded shapes, plain words and numbers set in a monospaced face so they can be compared and checked. Nothing is decorative that is not data or structure. The mood is calm, friendly and unhurried: reassuring to a beginner (or a parent and child learning together) who is nervous about money and wary of hype.

Density is moderate and consistent. Each page is a short stack of panels on a warm ground, one idea per panel, with generous gaps between groups and tight gaps inside them. Depth comes from a hairline border and a tone step, not shadow. Motion is quiet feedback, not performance.

A confirmed rejection from the project rules: no invented jargon, vanity metrics, fake people, streaks, XP, emoji, badge on every element, or an all-caps label.

**Key Characteristics:**
- Warm paper ground, off-white panels, 1px warm hairline borders; flat at rest.
- One accent, an ink blue, used for actions, selection and progress. Green and red appear only for gain and loss, always with a + or − sign.
- Rounded shapes everywhere: 16px panels, 12px controls, full pills.
- Inter for all UI text, JetBrains Mono for numbers and code (tabular figures).
- A collapsible sidebar (icon rail on desktop) and a bottom tab bar on phones.
- Light and dark themes with the same structure; text contrast is at or above 4.5:1 in both (measured below).
- Motion is a 260ms fade-and-rise on page open, smooth sidebar and tab changes, and charts that draw in once. All of it is off under reduced motion.

## Colors

A warm, restrained palette with a single cool accent. Surfaces are paper-like; the blue is rare enough to mean "do this" or "you are here". Contrast ratios below were computed from the hex values (WCAG relative luminance).

### Primary
- **Ink Blue** (`#3b5ba9` light, `#9db4ee` dark): primary buttons, links, the active navigation item, focus rings, progress bars, selected tabs. White on Ink Blue is 6.45:1. In dark mode its filled surfaces take near-black text (`#16182a`, 8.51:1).
- **Blue Wash** (`#e8edf8` light, `#272d44` dark): the resume panel, the selected navigation row, the current stage, hover tints. Ink Blue on Blue Wash is 5.50:1 (light) and 6.60:1 (dark).

### Secondary
- **Gain Green** (`#1f7a4d` light, `#72d09f` dark): gains only. 5.23:1 on the panel colour in light, 8.55:1 in dark.
- **Loss Red** (`#b4372f` light, `#f0958c` dark): losses and destructive actions only. 5.86:1 on the panel colour in light, 7.14:1 in dark.

### Tertiary
- **Caution Amber** (`#d9a84a` light, `#c79a46` dark): notice borders and tints for "read this first" messages, the stale-data marker and the DRAFT banner. It is a fill or border colour, never a text colour.

### Neutral
- **Warm Paper** (`#faf6ef` light, `#1c1916` dark): the page ground.
- **Surface** (`#fffdf9` light, `#25211d` dark): cards, panels, inputs, sidebar.
- **Ink** (`#2a2622` light, `#f2ede5` dark): primary text. 14.78:1 on Surface in light, 13.71:1 in dark.
- **Muted Ink** (`#6b6258` light, `#b4aa9d` dark): secondary text, captions, placeholders. 5.55:1 on Warm Paper in light, 7.65:1 in dark.
- **Hairline** (`#e9e0d2` light, `#39332c` dark): every border and divider.

### Named Rules
**The One Voice Rule.** Ink Blue marks the next action or the current place. If everything is blue, nothing is.

**The Red-Means-Loss Rule.** Red and green carry money meaning only, and always with a sign (+ or −). Never use them for decoration, status chips, errors that are not about money, or brand colour.

**The Warm-Not-Cream Rule.** The ground is warm because the brief asked for a calm, family-friendly feel. It is paired with a real blue accent, not a second beige. The design hook flags cream grounds; this one is recorded as intended in `.impeccable/config.json`.

## Typography

**Display and Body Font:** Inter (with system-ui, Segoe UI, Roboto fallbacks), self-hosted as a variable font.
**Figure and Code Font:** JetBrains Mono (400 and 500), self-hosted.

**Character:** a plain humanist sans for everything you read, paired with a mono for everything you compute. The pairing says "text explains, numbers are evidence".

### Hierarchy
- **Display** (700, `clamp(27px, 3.4vw, 42px)`, 1.15, tight tracking): page titles only. Headings use `text-wrap: balance`.
- **Title** (600, 15px, 1.4): card and panel headings.
- **Body** (400, 14.5px, 1.55): lessons, descriptions, form text. Cap lines at 62ch.
- **Label** (600, 13px, 1.4): form labels, button text, tab text. Never uppercase, never letter-spaced. Group titles in the sidebar are 12px, 600, sentence case.
- **Figure** (500, 22px mono): headline metrics. Smaller figures use the `.fig` class: mono with tabular numerals, right-aligned in tables.

### Named Rules
**The Twelve-Pixel Floor Rule.** No text is smaller than 12px, anywhere, in either theme.

**The Mono-For-Numbers Rule.** Prices, quantities, percentages and dates are mono; sentences are Inter.

## Layout

A 248px sidebar (220px under 1000px) beside a single scrolling content column. The menu button collapses the sidebar to a 68px icon rail; the choice is remembered. Under 700px the sidebar becomes a slide-over opened from a bottom tab bar of five items (Dashboard, Course, Paper, Backtest, Menu). The sidebar has three groups (Learn, Practice, Research) with Settings pinned at the bottom and a quiet "More tools" disclosure for the rest.

Pages are a stack of panels on the warm ground. The dashboard is two columns (the resume panel and 10-stage path beside review, last paper trade and last backtest) and one column under 900px. The paper and backtest labs use three columns: watchlist (220px), a large chart with tabs below it, and the ticket or settings (300px). At 1100px the watchlist drops under the chart, and under 760px the labs stack: chart, ticket or settings, then watchlist.

Spacing is a scale, not ad hoc: 4, 8, 12, 16, 24, 32, 48px. A label sits 6px above its control; sibling cards and form rows are 16px apart; section titles open generously above and sit tight on their content. Tables keep numbers right-aligned. The app works at 375px wide without horizontal scroll, and touch targets reach 44px on coarse pointers (40px minimum on small buttons).

## Elevation & Depth

Flat by default. Depth is conveyed by a 1px warm hairline border and the step from Warm Paper to Surface. Shadow appears only as a response to state.

### Shadow Vocabulary
- **Lift** (`box-shadow: 0 8px 24px rgb(0 0 0 / .06)`): hover on actionable cards (resources, lesson rows), together with a 2px rise.
- **Focus ring** (`outline: 2px solid` Ink Blue, 2px offset): every focusable control, via `:focus-visible`.

### Named Rules
**The Flat-By-Default Rule.** Panels have no resting shadow (`--shadow: none`). If you reach for a shadow to separate two things, use a border or a tone step instead.

## Shapes

Rounded and consistent: 16px on panels and cards, 14px on stage rows, 12px on buttons, inputs and tab rows, 999px on pills and range buttons. Borders are always 1px Hairline. Inner blocks follow the concentric rule: a radius inside a panel is smaller than the panel's by roughly its padding step. Notices use a full hairline border and a tint, never a coloured stripe down one side. Icons are 20px line icons (stroke 1.8, round caps), never emoji.

## Components

### Buttons
- **Shape:** rounded rectangle (12px), 13px label at 600 weight, no uppercase.
- **Primary:** Ink Blue fill with white text, `10px 16px` padding (40px minimum height at the small size). In dark mode: light blue fill with near-black text.
- **Hover / Focus / Press:** rises 1px on hover, returns and compresses to 98% on press (120ms, ease-out), 2px blue focus ring.
- **Secondary:** Surface fill, Hairline border, Ink text. **Danger:** Loss Red fill with white text.

### Panels and the resume panel
- **Panel:** 16px radius, Surface fill, 1px Hairline, 20px padding. A tinted block inside a panel uses a tone fill and no second border.
- **Resume panel:** Blue Wash fill, no border, the one place on the dashboard that says "continue here".

### Stage rows
The 10-stage path on the dashboard and course map: a numbered circle, the stage title, "x of y lessons mastered" in mono figures and a thin progress bar. The current stage has an Ink Blue border and Blue Wash fill; a stage with no lessons has a dashed border and says "No lessons yet".

### Tabs and range buttons
- **Tabs:** an underlined tablist (`role=tablist`), 44px tall targets, the selected tab in Ink Blue with a 2px underline; panels fade in over 200ms.
- **Range buttons (1M, 3M, 6M, 1Y, All):** full pills, Blue Wash when pressed.

### Chips
- **Pill and status tags:** 12px, Hairline border, full radius, Muted Ink text. SYNTHETIC (amber) and REAL DATA (green) are the only coloured tags.

### Inputs / Fields
- **Style:** Surface, 1px Hairline, 12px radius, `10px 11px` padding. The label is 12px to 13px, 600, 6px above the control.
- **Focus:** border turns Ink Blue with the focus ring.
- **Error / Disabled:** errors use a notice below the form, never a coloured border alone.

### Navigation
- **Sidebar:** 14px items with 20px line icons, 12px rounded rows, tooltips (the `title` attribute) when collapsed. The active item takes a Blue Wash row with Ink Blue 600-weight text.
- **Bottom tab bar (phones):** icon over a 12px label, 48px tall targets, the active tab on a Blue Wash pill.

### Notices, the draft banner and the stale marker
A tinted block with a Caution Amber border, 16px radius and `12px 14px` padding, filling its container. The DRAFT banner on unreviewed lessons uses this notice. A stale price or dataset shows an inline amber marker with a plain sentence.

### Honesty blocks
- **In plain English:** a panel that restates a backtest result or an order preview in one short paragraph with the real figures.
- **What this does not prove:** a panel with three or four plain bullets, on both labs.

### Python exercise block
An editable mono textarea, Run and Reset buttons, and an output block with a Hairline border (amber border on error).

## Do's and Don'ts

### Do:
- **Do** put numbers in JetBrains Mono, right-aligned in tables, each with its source and time where it is data.
- **Do** sign every gain and loss (+ or −) and colour it with Gain Green or Loss Red.
- **Do** keep panels flat with a 1px Hairline; let hover, press and focus supply the only depth.
- **Do** use the 4 / 8 / 12 / 16 / 24 / 32 / 48px spacing scale and the label-above-control rule.
- **Do** keep every text at 12px or larger and at 4.5:1 contrast or better, in light and dark.
- **Do** animate only opacity, transform, clip-path and colour: 120ms feedback, 200 to 300ms for page, sidebar and tab changes, 700ms for the one-time chart draw-in.
- **Do** switch every animation off under `prefers-reduced-motion`.

### Don't:
- **Don't** use a coloured side stripe on a notice or card; use a full border and a tint.
- **Don't** use Caution Amber as a text colour.
- **Don't** put a badge, pill, all-caps label, emoji or eyebrow label on every card.
- **Don't** invent metrics, streaks, XP, fake people or precision the data does not have.
- **Don't** nest a bordered card inside a card.
- **Don't** use red or green for anything that is not loss or gain.
- **Don't** leave a lone card in a row at any width.
