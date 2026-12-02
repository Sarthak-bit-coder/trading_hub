---
name: Trading Research Academy
description: A calm, evidence-first learning workspace: warm paper, deep teal, hairline borders, mono figures.
colors:
  warm-paper: "#f7f6f3"
  surface-white: "#ffffff"
  ink: "#1c1a17"
  muted-ink: "#6b655e"
  hairline: "#e4e1da"
  deep-teal: "#0d6e6e"
  teal-wash: "#e3f0ef"
  caution-sand: "#e9c98f"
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
    fontWeight: 700
    lineHeight: 1.4
  body:
    fontFamily: "Inter, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif"
    fontSize: "14.5px"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Inter, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif"
    fontSize: "12px"
    fontWeight: 600
    lineHeight: 1.4
  figure:
    fontFamily: "'JetBrains Mono', ui-monospace, Consolas, monospace"
    fontSize: "22px"
    fontWeight: 500
    lineHeight: 1.2
rounded:
  sm: "4px"
  md: "8px"
  lg: "10px"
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
    backgroundColor: "{colors.deep-teal}"
    textColor: "{colors.surface-white}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "8px 14px"
  button-secondary:
    backgroundColor: "{colors.surface-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "8px 14px"
  card:
    backgroundColor: "{colors.surface-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "20px"
  input:
    backgroundColor: "{colors.surface-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "10px 11px"
  pill:
    backgroundColor: "{colors.warm-paper}"
    textColor: "{colors.muted-ink}"
    rounded: "{rounded.sm}"
    padding: "3px 8px"
  notice:
    backgroundColor: "{colors.warm-paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "12px 14px"
---

# Design System: Trading Research Academy

## Overview

**Creative North Star: "The Lab Notebook"**

The interface reads like a careful researcher's notebook: warm paper, ink-dark text, hairline rules, and numbers set in a monospaced face so they can be compared and checked. Nothing is decorative that is not data or structure. The mood is calm and trustworthy: unhurried, never salesy, reassuring to a beginner who is nervous about money and wary of hype.

Density is moderate and consistent. Each page is a short stack of white panels on a warm neutral ground, one idea per panel, with generous gaps between groups and tight gaps inside them. Depth comes from borders and tone, not shadow. Motion is quiet feedback, not performance.

A confirmed rejection from the project rules: no invented jargon, vanity metrics, fake people, badge on every element, or an uppercase micro-label on every card.

**Key Characteristics:**
- Warm neutral ground with white panels and 1px hairline borders; flat at rest.
- One accent, a deep teal, used for actions, selection and progress; red and green only for loss and gain.
- Inter for all UI text, JetBrains Mono for numbers and code, right-aligned tabular figures.
- A 4-to-48px spacing scale applied by rule, not by eye.
- Light and dark themes with the same structure; contrast stays at or above 4.5:1 in both.
- Motion only on opacity, transform and colour, and off under reduced motion.

## Colors

A restrained, warm-neutral palette with a single cool accent. Surfaces are paper-like; the teal is rare enough to mean "do this" or "you are here".

### Primary
- **Deep Teal** (`#0d6e6e` light, `#5fb3ad` dark): primary buttons, links, the active navigation item, focus rings, progress bars. In dark mode its filled surfaces take near-black text (`#0b1f1e`) because white on the lighter teal fails contrast.
- **Teal Wash** (`#e3f0ef` light, `#163331` dark): selected navigation row, the hero panel, "done" step cards, hover tints.

### Secondary
- **Gain Green** (`#1f7a4d` light, `#6fcf9b` dark): profit only.
- **Loss Red** (`#b4372f` light, `#ec8b82` dark): loss, destructive actions and error notices only.

### Tertiary
- **Caution Sand** (`#e9c98f` light, `#a7823f` dark): notice borders and tints for "read this first" messages. It is a fill or border colour, never a text colour: on a light page it fails contrast.

### Neutral
- **Warm Paper** (`#f7f6f3` light, `#121413` dark): the page ground and the top-level background.
- **Surface White** (`#ffffff` light, `#1a1d1c` dark): cards, panels, inputs, sidebar.
- **Ink** (`#1c1a17` light, `#eceae5` dark): primary text.
- **Muted Ink** (`#6b655e` light, `#a19c94` dark): secondary text, captions, placeholders. Measured 5.33:1 on Warm Paper and 4.93:1 on Teal Wash.
- **Hairline** (`#e4e1da` light, `#2c302e` dark): every border and divider.

### Named Rules
**The One Voice Rule.** Deep Teal marks the next action or the current place. If everything is teal, nothing is.

**The Red-Means-Loss Rule.** Red and green carry money meaning only. Never use them for decoration, status chips or brand colour.

**The Panel Ink Rule.** A panel that stays dark in both themes uses fixed colours, not Ink and Surface White, which swap in dark mode.

## Typography

**Display and Body Font:** Inter (with system-ui, Segoe UI, Roboto fallbacks), self-hosted as a variable font.
**Figure and Code Font:** JetBrains Mono (400 and 500), self-hosted.

**Character:** a plain humanist sans for everything you read, paired with a mono for everything you compute. The pairing says "text explains, numbers are evidence".

### Hierarchy
- **Display** (700, `clamp(27px, 3.4vw, 42px)`, 1.15, tight tracking): page titles only. The landing hero goes up to 60px.
- **Title** (700, 15px, 1.4): card and panel headings, step titles.
- **Body** (400, 14.5px, 1.55): lessons, descriptions, form text. Cap lines at 62ch; paragraphs and list items are capped to that measure in the app.
- **Label** (600, 12px, 1.4): form labels, button text, chip text. Never uppercase, never letter-spaced.
- **Figure** (500, 22px mono): headline metrics. Smaller figures in tables are 12px mono, right-aligned with tabular figures.

### Named Rules
**The Twelve-Pixel Floor Rule.** No text is smaller than 12px, anywhere, in either theme.

**The Mono-For-Numbers Rule.** Prices, quantities, percentages and dates are mono; sentences are Inter.

## Layout

A fixed 252px sidebar (collapsing to an off-canvas menu under 700px) beside a single scrolling content column. Pages are a stack of white panels on the warm ground. Card grids reflow by the content column's width, not the window's: three across at about 760px of content, two with the odd third spanning the row at about 520px, one below that. A card is never left alone in a row. Stat trios stay three across down to 480px.

Spacing is a scale, not ad hoc: 4, 8, 12, 16, 24, 32, 48px. By rule: a label sits 6px above its control; controls in a form row and sibling cards are 16px apart; a button row sits 16px below the content it acts on; section titles open 32px above and sit 12px above their content; the page head sits 24px above the first panel. Tight inside groups, generous between them.

Tables keep numbers right-aligned. The app works at 375px wide without horizontal scroll, and touch targets reach 44px on coarse pointers.

## Elevation & Depth

Flat by default. Depth is conveyed by a 1px hairline border and the step from Warm Paper to Surface White. Shadow appears only as a response to state.

### Shadow Vocabulary
- **Lift** (`box-shadow: 0 8px 24px rgb(0 0 0 / .06)`): hover on actionable cards (first steps, resources, lesson rows), together with a 2px rise and a teal-tinted border.
- **Nav on scroll** (`box-shadow: 0 8px 24px -12px rgba(28, 26, 23, .18)`): the landing page's sticky bar once the page scrolls.
- **Focus ring** (`outline: 2px solid` Deep Teal, 2px offset): every focusable control; inputs also get a soft 3px teal glow.

### Named Rules
**The Flat-By-Default Rule.** Panels have no resting shadow. If you reach for a shadow to separate two things, use a border or a tone step instead.

## Shapes

Gently rounded and consistent: 10px on cards and panels, 8px on buttons and inputs, 4px on pills and status tags. Borders are always 1px Hairline. There are no pill-shaped buttons, no circular icon buttons beyond the theme toggle, and no clipped or angled shapes. Notices use a full hairline border and a tint, never a coloured stripe down one side.

## Components

### Buttons
- **Shape:** softly rounded rectangle (8px), 14px label at 600 weight, no uppercase.
- **Primary:** Deep Teal fill with white text, `8px 14px` padding (`5px 10px` at 13px for the small size). In dark mode: lighter teal fill with near-black text.
- **Hover / Focus / Press:** rises 1px on hover, returns and compresses to 98% on press (120ms, ease-out), 2px teal focus ring.
- **Secondary:** Surface White fill, Hairline border, Ink text. **Danger:** Loss Red fill with white text.
- **Text button:** teal 13px label, no border, for low-weight actions such as "Mark complete when you finish".

### Chips
- **Pill and status tags:** 12px mono, Hairline border, 4px radius, Muted Ink text, `3px 8px` padding. Only these tags are allowed: SYNTHETIC (amber), REAL DATA (green), and a plain neutral tag for a single status.

### Cards / Containers
- **Corner Style:** 10px.
- **Background:** Surface White on Warm Paper; Teal Wash for the hero and completed steps.
- **Shadow Strategy:** none at rest; the Lift shadow only on actionable cards (see Elevation).
- **Border:** 1px Hairline.
- **Internal Padding:** 20px (16px on phones). A tinted block inside a card (result tiles, in-card notices) uses a tone fill and no border, never a second bordered card.

### Inputs / Fields
- **Style:** Surface White, 1px Hairline, 8px radius, `10px 11px` padding. The label is 12px, 600, 6px above the control; all controls in a form row share one width.
- **Focus:** border turns Deep Teal with a 3px teal glow (about 14% opacity).
- **Error / Disabled:** errors use a Loss Red notice below the form, never red field borders alone.

### Navigation
- **Style:** 14px Inter in the sidebar, 12px collapsible group labels. Hover fades in a tone (120ms). The active item takes a Teal Wash row with teal 600-weight text; a count badge in mono sits right-aligned.
- **Mobile:** the sidebar becomes an off-canvas menu behind a top-bar button; the breadcrumb truncates with an ellipsis rather than wrapping.

### Step Cards
The numbered "first session" cards: a small mono index, a 15px title and one line of body, then an action row. They rise 2px with a teal-tinted border on hover and take a Teal Wash fill when marked done.

### Notices
A tinted block with a Caution Sand border, 10px radius and `12px 14px` padding, filling the width of its container (not capped at the text measure). Warnings that carry loss or risk use Loss Red tint instead.

## Do's and Don'ts

### Do:
- **Do** put numbers in JetBrains Mono, right-aligned in tables, each with its source and time where it is data.
- **Do** keep panels flat with a 1px Hairline; let hover, press and focus supply the only depth.
- **Do** use the 4 / 8 / 12 / 16 / 24 / 32 / 48px spacing scale and the label-above-control rule.
- **Do** keep every text at 12px or larger and at 4.5:1 contrast or better, in light and dark.
- **Do** animate only opacity, transform and colour, with 120ms feedback, 280ms hover and 500 to 800ms entrances, and let entrances play on navigation only.
- **Do** switch every animation off under `prefers-reduced-motion`.

### Don't:
- **Don't** use a coloured side stripe on a notice or card; use a full border and a tint.
- **Don't** use Caution Sand as a text colour.
- **Don't** put a badge, pill or uppercase letter-spaced micro-label on every card.
- **Don't** invent metrics, streaks, XP, fake people or precision the data does not have.
- **Don't** nest a bordered card inside a card.
- **Don't** use red or green for anything that is not loss or gain.
- **Don't** leave a lone card in a row at any width.
