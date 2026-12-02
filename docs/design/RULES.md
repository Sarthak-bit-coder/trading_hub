# Design rules for the revised Trading Research Academy screens

The Stitch export reads as AI-made. Every revised screen must fix these problems.

## Remove
- Invented jargon and pseudo-precision: "analytical pipeline is calibrated", "Volatility Damping Efficiency 1.68x", "Capacity ceiling ~$25.0M", "Engine tick #892,104 LIVE", "DSR 88.4% SAFE", "optimal recall trigger based on exponential forgetting curves".
- Vanity metrics with no source: retention %, "Paper Sharpe", streak counters, fire emoji, XP.
- An uppercase letter-spaced micro-label on every card. Use at most one small grey label per card, in sentence case.
- A badge or pill on every element. The only badges allowed: SYNTHETIC (amber, `.tag.synthetic`), REAL DATA (green, `.tag.real`), and a plain neutral `.tag` for a single status.
- Features the app does not have: short selling, margin and leverage, Level 2 order book, intraday 5m/15m/1h bars, CRSP data, "clone specification", "export TeX".
- Fake people ("Alex M."), and fake dataset or journal citations.
- Contradictions, for example "100% cash" next to "margin committed 40.8%".
- Wrong breadcrumbs: every screen must show its own path, for example "Practice / Paper trading lab".

## Keep
- Warm neutral background, white panels, 1px hairline borders, deep teal accent `#0d6e6e`, green and red only for profit/loss.
- Inter for all UI text and headings (standard fonts, no serif), JetBrains Mono only for numbers and code. Content sits in card boxes with 1px borders.
- Motion: cards fade and rise once on load, small hover lift; all off under prefers-reduced-motion.
- Honest, plain copy that matches the real app: Lessons 1-20 in Parts 1-5; paper trading is long-only, cash-only and daily; prices are SYNTHETIC unless loaded from Alpha Vantage, Kraken or CoinGecko (REAL DATA).
- Right-aligned numbers in tables, tabular figures.

## Structure
- `base.css` holds every style. Add a class there only if no existing class fits.
- Each page lives in `src/<name>.html`, starts with `<!--HEIGHT:NNNN-->` (the render height) and puts `<!--SIDEBAR:<key>-->` where the sidebar goes. Sidebar keys: home, course, lesson, assessments, glossary, review, study, assist, exposure, risk, orders, pretrade, paper, journal, passport, strategy, backtest, bot, inbox, rjournal, resources, data, settings.
- Do NOT edit base.css, sidebar.html or build.cjs (other agents share them). Put page-only styles in a <style> block in the page head.
- Render with `node build.cjs <name>`, which writes `png/<name>.png`.
- Use `src/home.html` as the reference for tone and density.

## Accessibility floor (added 2026-12-01 after the frontend audit; applies to the app, not the old mock-ups)
- No text under 12px. Body text 14px or more.
- Text contrast at least 4.5:1 against the surface it sits on, in light and dark themes. The muted token is `#6b655e` in light mode. Do not use `--gold` for text.
- A panel that stays dark in both themes uses fixed colours, not `--ink`/`--paper`, which swap in dark mode. Every button inside it sets its own text colour.
- No coloured side stripe on notices or cards: use a full hairline border and a tint.
- Check the landing page and app at 375px: no horizontal scroll, nothing clipped, tap targets at least 24px.
- Headings go in order (h1, h2, h3) with none skipped. Keep the "Skip to content" link first in `app/app.html`.
- Run the detector before merging UI changes: `impeccable detect --json <file or url>`. Inter is the documented font and is ignored in `.impeccable/config.json`.

## Spacing and motion (added 2026-12-01; tokens live at the end of `app/theme.css`)
- Spacing scale: 4, 8, 12, 16, 24, 32, 48 px (`--s1` to `--s7`). A label sits 6px above its control; controls and cards are 16px apart; a button row sits 16px below what it acts on.
- Card grids reflow by content width, never leave one card alone in a row.
- Motion: 120ms for colour and press feedback, 280ms for hover and transform, 500-800ms for entrances (`--t-fast`, `--t-base`, `--t-slow`). Curves: `--ease-out` for hover, `--ease-enter` for entrances.
- Animate opacity, transform and colour only. Page-entrance motion plays on navigation, not on re-render. Everything is off under `prefers-reduced-motion`.
