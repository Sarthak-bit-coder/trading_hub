# Audit: 2026-12-01 (Phase 0 of the TradingHub master plan)

Scope: the repo at `main` (`eacb83f`) and the live site https://tradinghub-zeta.vercel.app. This PR fixes nothing. It records what exists and ranks the fixes.

## How this was checked

- `node --check` on every JS file in `app/`, `app/backtest/`, `app/charts/`, `server/`, `api/`: all pass.
- `node --test app/tests/*.cjs app/backtest/*.test.cjs`: **71 / 71 pass** (Node 24.15).
- Live site probed with `curl` (routes, headers, `/api/config`, `/api/market/status`). Five app views opened in a browser at 375 px width.
- Not checked: colour contrast, keyboard focus order, screen readers, Supabase RLS tests (`supabase/tests/`, need Docker), real provider calls with keys.

## The plan's starting point is out of date

The master plan says Parts 2–5 are "Awaiting material" and the only data source is CSV. The repo is further along:

| Plan assumes | Repo / live site actually has |
| --- | --- |
| Only Part 1 lessons | 20 lessons in `app/content/part-1.md` … `part-5-discipline.md`, all registered in `app/views.js:5-9` and served live. None is labelled DRAFT. |
| CSV import only | Server-side market proxy `server/market.js` with Alpha Vantage, Tiingo, Finnhub, CoinGecko (keyed) and Kraken, CoinPaprika, Frankfurter (keyless), file + memory cache, stale fallback, cross-provider check. |
| One SMA strategy | Strategy registry in `app/backtest/strategies.js` (SMA cross, RSI-2, Donchian, TS momentum, 200-day trend, MACD, Bollinger), metrics with seeded Monte Carlo (`app/backtest/metrics.js`). |
| No accounts | Supabase auth + owner-only `user_state` table (`app/auth.js`, `supabase/migrations/`). Not configured on the live site. |
| PDT rule needs updating | `part-5-discipline.md:139-217` already covers the FINRA Rule 4210 change. |

`README.md` is stale: it says Parts 2–5 are awaiting material and lists 2 of the 9 test files.

## How deployment works

- `vercel.json` has no build step. It serves `app/` as static files (`outputDirectory: "app"`) and runs two functions: `api/config.js` and `api/market/[...path].js`.
- Both functions reuse the code in `server/` (`market.js`, `guard.js`, `config.js`). `app/server.js` is the **local-only** Node server. It binds to 127.0.0.1, uses the same `server/` handlers and copies the `vercel.json` routes. Vercel never runs `app/server.js`.
- Security headers (CSP, HSTS, X-Frame-Options DENY, nosniff) are set in `vercel.json` and are present on the live responses.
- Env vars (all optional): market keys, `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY`, `DATA_USER_EMAILS`/`DATA_USER_IDS`. See `.env.example` and `docs/DEPLOY.md`.

Live state on 2026-12-01: `/api/config` → `{"auth":false}`. `/api/market/status` → no keyed provider configured; Kraken, Frankfurter and CoinPaprika work.

## What Sign in / Create account do today

On the live site, Supabase is not configured. The buttons open the `#login` / `#signup` forms (`app/auth.js:78-91`), which show "Accounts are not connected on this server yet. Everything still saves in this browser." Submitting returns that same message (`app/auth.js:124,133`). No account is created and nothing leaves the browser. All progress lives in `localStorage`.

When Supabase is configured, they do email/password and Google/GitHub sign-in, and sync a validated copy of local progress to the owner-only `user_state` row.

## Secrets and exposure

- No keys or secrets in tracked files. `.env` is git-ignored. `.env.example` has empty placeholders only.
- `/.env`, `/server/market.js`, `/materials/…` return 404 on the live site, because only `app/` is published.
- Provider error messages are scrubbed of keys (`server/market.js:41-45`, tested in `market.test.cjs`). Tiingo's key goes in a header, not the URL.
- **Latent risk (fix #1 below):** keyed routes are open to everyone whenever Supabase is not configured.

## Feature status

"Works" means a test covers it or it was used in the browser in this audit. "Partial" means it works with a known gap. "Not verified" means neither.

| Feature | Status | Where | Evidence |
| --- | --- | --- | --- |
| Lesson reader, Parts 1–5 (20 lessons) | Works | `app/views.js`, `app/content/*.md` | Opened `#course` live |
| Part 1 quizzes, assessment shuffle | Works | `app/app.js`, `app/math.js` | `calculations.test.cjs`, `assessment.test.cjs` |
| Quizzes for Parts 2–5 | Not verified | `app/content/part-*.md` | — |
| Flashcards, spaced review, study planner, glossary | Not verified | `app/views.js`, `app/app.js` | — |
| Learning assist (local text match) | Not verified | `app/views.js` | — |
| Exposure / sizing / VaR / vol-target calculators | Works | `app/math.js` | `calculations.test.cjs` |
| Progress save, backup export/restore, migration | Works | `app/math.js` | `calculations.test.cjs` |
| CSV import + validation | Partial | `app/backtest/engine.js` | `engine.test.cjs`; no delimiter choice or Adj Close mapping |
| Backtest engine (next-bar fills, costs, no future fill) | Works | `app/backtest/engine.js`, `strategies.js` | `engine.test.cjs`, `rules.test.cjs`, `advanced.test.cjs` |
| Metrics + seeded Monte Carlo | Works | `app/backtest/metrics.js` | `advanced.test.cjs` |
| Synthetic data | Works | `app/backtest/synthetic.js` | `synthetic.test.cjs` |
| 60/20/20 partitions + holdout | Partial | `app/backtest/ui.js:10,23,32` | Holdout shown on first run; one global `testConsumed` flag |
| Market proxy, provider mapping, cache, stale fallback | Works | `server/market.js` | `market.test.cjs` (mocked fetch) |
| Real provider calls with keys | Not verified | `server/market.js` | No keys in this environment |
| Access guard + rate limit | Works | `server/guard.js` | `guard.test.cjs` |
| Paper order lab, integer-cent ledger | Works | `app/paper.js`, `app/math.js` | `paper.test.cjs`; opened `#paper` live |
| Journal, passport, strategy worksheet, research inbox | Not verified | `app/app.js`, `app/views.js` | — |
| Curated resources | Not verified | `app/data/research-resources.json` | — |
| Supabase auth + sync | Not verified | `app/auth.js`, `supabase/` | Off on live; RLS tests never run (`docs/DEPLOY.md`) |
| Landing page at `/` | Fixed in code, verified locally; live check pending the Vercel preview | `vercel.json`, `app/home.html`, `app/app.html` | `app/tests/routes.test.cjs`; opened locally |

## Mobile and accessibility (heuristic only)

At 375 px, `#home`, `#course`, `#login`, `#backtest` and `#paper` have no horizontal overflow. No image is missing `alt`. Every input has a label. No link or button lacks a name. 1–2 tap targets per page are under 24 px. Contrast, keyboard focus and screen-reader behaviour were not tested.

## Top 10 fixes, ranked by impact

1. **Keyed market routes open to the public when auth is off.** `server/guard.js:57` checks the owner allowlist only if both Supabase vars are set. The live site has none set. If the owner adds an Alpha Vantage or Tiingo key in Vercel now, every visitor can spend that quota and see data that the providers' free terms make personal-use only. Fix: on Vercel (`process.env.VERCEL`), refuse keyed routes unless Supabase is configured. Add a test.
2. **`/` served the app, not the landing page.** *Fixed in code 2026-12-01, verified locally only; confirm on the Vercel preview.* Vercel serves a static `app/index.html` before the `/ → /home.html` rewrite. The app page is now `app/app.html`, so the rewrite applies. `/index.html` redirects to `/app`. `app/tests/routes.test.cjs` fails if an `app/index.html` comes back. The cause (static file beats rewrite) is inferred from the live responses, not proven.
3. **Raw vs adjusted prices are not labelled.** Alpha Vantage uses `TIME_SERIES_DAILY` and Tiingo maps `close` (`server/market.js:68,79`); both are unadjusted. The UI shows provider and fetch time but never raw/adjusted. A split will look like a crash in returns and backtests. Fix in Phase 2.
4. **Parts 2–5 are live, unreviewed, and not labelled DRAFT.** They were written by agents. Some topics (RAPM, memecoin rotation, Cornish-Fisher VaR) are far above a complete beginner. Some lines cite the internal file `resources-notes.md` instead of a primary source (for example `part-5-discipline.md:141,231`). Lines 139 and 217 of Part 5 disagree on whether "RN 26-10" or SR-FINRA-2025-017 is the controlling source. Fix: show a DRAFT banner on Parts 2–5 until you review them, and replace internal citations.
5. **Backtest lab copy promises data the live site cannot load.** It says it loads Alpha Vantage, Tiingo and CoinGecko data and that keys "stay in .env". On live, none is configured; the user only learns this from an error. Fix: drive the source list from `/api/market/status` and hide or label unconfigured sources.
6. **Holdout is not held out (prior audit B5, still open).** The first run shows all three partitions and sets one global `state.testConsumed` (`app/backtest/ui.js:32`). Fix: lock the test split per dataset hash behind an explicit "reveal" action. Phase 3 territory.
7. **Sign in / Create account are dead ends on live.** The landing page and app header advertise accounts that cannot be created. Fix: hide the buttons when `/api/config` returns `auth:false`, or configure Supabase. Configuring Supabase is your decision (rule 6).
8. **README is stale.** It lists 2 of 9 test files and says Parts 2–5 are awaiting material. Fix: one test command (`node --test app/tests/*.cjs app/backtest/*.test.cjs`) and the current course status.
9. **CSP allows `'unsafe-inline'` scripts.** There are about 37 inline `onclick` handlers across `app/*.js`. It is low risk while there is no user-generated HTML, but it blocks a strict CSP. Fix: event delegation, then drop `'unsafe-inline'`.
10. **CSV importer gaps (prior audit B13).** There is no delimiter choice, no Adj Close mapping, and no ragged-row message. Yahoo-style CSVs silently use unadjusted `Close`. Fix alongside #3.

Known shortcut (documented, not ranked): rate limits in `server/guard.js` are in memory per instance, so they are best-effort on Vercel.

## Update 2026-12-01: frontend and design audit

Scope: `app/home.html` (landing), `app/app.html` (app shell), `app/styles.css`, `app/theme.css`, and the views they render. Tools: the Impeccable detector on source files, and on the rendered landing page plus 24 app views (every `data-view` and the login and signup pages) at 1280 px and 375 px, plus checks in the browser pane. Not covered: Lighthouse, screen readers, real touch gestures, rendered dark mode, keyboard focus rings (the pane does not show them for scripted focus; CSS review only found no `outline:none` on links or buttons).

| # | Dimension | Before | After | Key finding |
| --- | --- | --- | --- | --- |
| 1 | Accessibility | 2 | 3 | Landing button text was invisible; text under 12 px; muted text 4.46:1; no skip link |
| 2 | Performance | 2 | 2 | Not changed. 31 requests, 19 blocking scripts, about 1.2 MB before compression |
| 3 | Theming | 3 | 3 | Token system and dark theme exist; a few hard-coded colours broke contrast |
| 4 | Responsive | 3 | 3 | App fits at 375 px; landing nav and footer overflowed (fixed) |
| 5 | Implementation integrity | 3 | 3 | Coherent system; Inter is a documented project choice; skipped headings and nested cards remain |
| | **Total** | **13/20** | **14/20** | |

Scores are my judgement from the evidence above, not a tool output.

**Fixed in this PR**
- **Invisible landing button (P1).** "Create a free account" in the dark call-to-action panel inherited light text on a white button, 1.1:1. Also pinned that panel to a fixed dark colour, because `--ink` flips light in dark mode.
- **Hero card text (P1).** `.hero-card span` was `#c6d0c3` on the light green card, 1.4:1. Now uses `--muted`.
- **Hypothetical label (P2).** Gold text on a light page. Now `--muted`.
- **Muted text (P2).** `--muted` darkened from `#77716a` to `#6b655e` (4.46:1 → 5.33:1 on the page background, 4.93:1 on the green card), in the app and the landing page. The "waiting" status text went from 3.79:1 to 5.48:1.
- **Tiny text (P2).** Every 9, 10 and 11 px text declaration in `styles.css` and `theme.css` is now 12 px. This also cleared a cramped-padding finding.
- **Side stripe (P3).** `.notice` used a 3 px coloured left border; now a full hairline border.
- **Mobile landing (P2).** Brand text wrapped to three lines, "Open the app" clipped, and the footer touched both edges at 375 px. Fixed.
- **Skip link (P2).** Added "Skip to content". It focuses the page content with a click handler instead of a `#app` link, because the app routes on the URL hash. The Course map headings no longer jump from h1 to h3.
- **Overflowing figures (P2).** On the exposure view, bold dollar amounts overflowed their result cells (fixed 3–5 columns). The grid now fits as many 120 px cells as will fit.
- **Landing hero text (P1 on mobile).** The hero paragraph touched both screen edges at 375 px; the hero now has side padding.
- **Cramped badges (P3).** Pills, status tags and the nav counter had 6 px side padding around 12 px text; now 8 px.
- **Old URL.** `/index.html` redirects to `/app` so bookmarks keep working.
- **Wrapping (P3).** `text-wrap: balance` on headings and `pretty` on paragraphs to remove one-word last lines; notice and card text capped at 75 ch.

**Left standing**
- **Inter (suppressed).** The detector flags it as overused. `docs/design/RULES.md` specifies Inter, so I added a narrow ignore in `.impeccable/config.json` with that reason. It is a documented project choice, not something decided in this session. Say if you want a different face.
- **Skipped heading levels (P3).** Six views go from h1 straight to h3: exposure, glossary, orders, settings, sizing and study. Cards use h3 under the page h1. Fix by moving card titles to h2 per view.
- **Nested cards (P2).** A card inside a card on the backtesting lab, exposure and pre-trade views. A layout change, not a quick fix.
- **Long lines (P2).** 17 paragraphs across the sweep run past 80 characters (91–134). I capped notices and card paragraphs at 75 ch, but some views still exceed it.
- **Toast at the screen edge (P3).** The "Loaded 720 real bars" toast sits flush against the left edge. This was the "text bleeding to the viewport edge" finding on the backtesting lab.
- **One-word last line on the landing page (P3).** "equity." sits alone at desktop width.
- **Performance (P2).** All five lesson files (about 230 KB) are fetched at start, and KaTeX (270 KB), charts (194 KB) and Supabase (108 KB) load on every page. Lazy-load them.
- **Keyboard focus, screen readers, dark-mode rendering, touch gestures: not verified.**
- `docs/design/*.png` and `base.css` still show the older mock-ups with small text; they were not regenerated.

The sweep covered the landing page and 24 app views at two widths. Lesson pages other than lesson 1, and any state reached by clicking (open modals, results after a backtest run, the paper order ticket), were not scanned.

## Second pass, 2026-12-01: score 14 to 17

Everything listed as "left standing" above was worked through, except where noted. Method as before, plus a script that computed text contrast for every visible text element in light and dark themes (12 light views, 5 dark views after the final fix).

| # | Dimension | First pass | Now | Evidence |
| --- | --- | --- | --- | --- |
| 1 | Accessibility | 3 | 4 | Contrast scan clean in light and dark; explicit focus rings; skip link; heading order fixed on every view; 44 px targets on touch screens |
| 2 | Performance | 2 | 3 | Home screen went from 31 requests and about 1.2 MB to 27 and about 740 KB. KaTeX, the price-chart library and Supabase now load only when needed. 14 scripts still load up front |
| 3 | Theming | 3 | 3 | Dark mode is now verified. 117 hard-coded hex colours remain in the old `styles.css` and `theme.css`, beside 253 token uses |
| 4 | Responsive | 3 | 3 | No findings at 375 px across 24 views. Touch gestures (chart pan and pinch) were not tested, so no higher |
| 5 | Implementation integrity | 3 | 4 | Detector sweep of the landing page and 24 views at two widths: no findings except one toast overlap |
| | **Total** | **14/20** | **17/20** | Good |

Scores are my judgement from the evidence above.

**Fixed**
- **Toast had no CSS (P1).** Every "Saved" or "Loaded 720 bars" message was plain text at the bottom of the page and never went away. It is now a fixed bottom notice that fades in and out.
- **Dark-mode buttons (P1).** White text on the dark-theme teal was 2.46:1. Primary buttons and the logo mark now use dark text (about 7:1). The red danger button keeps white text.
- **Heading order (P3).** Card titles on 16 templates moved from h3 to h2, so no view skips a level.
- **Long lines (P2).** Paragraphs and list items are capped at 62 ch; all 17 long-line findings are gone.
- **Nested cards (P2).** The "Load real market data" block, the backtest result tiles and in-card notices are now tinted blocks, not second cards.
- **Focus and touch (P2).** Explicit `:focus-visible` outline on links, buttons, summaries and focusable elements; 44 px minimum height for main controls when the pointer is coarse.
- **Performance (P2).** New `loadScripts` helper. KaTeX loads when a lesson with maths opens; the chart library loads on the backtesting lab; Supabase loads only when accounts are configured. Checked: a Part 2 lesson renders 25 maths nodes with no raw `$` left, and the backtesting charts draw.
- **Landing page (P3).** The one-word last line is gone.

**Still open**
- **Toast over a button on a phone.** While visible (2.4 s), the toast can cover a button at 375 px. Expected for a toast; not changed.
- **Performance.** 14 scripts still block parsing, and all five lesson files (about 230 KB) are fetched at start because the course map needs their titles. A lesson index file would fix that.
- **Theming.** Replace the 117 hard-coded colours with tokens, as the old styles are touched.
- **Not verified:** screen readers, a real keyboard walk-through (focus rings are CSS only), touch gestures, Lighthouse, dark mode on views not listed above.
- **Noise.** Signed out, the backtesting lab and paper lab request Finnhub quotes that the server refuses (401 locally, 403 on the live site). The screen shows "—" correctly, but the console fills with errors.

## Third pass, 2026-12-01: layout, motion and audit

**Layout (PR 27).** Looked at about 20 views at 800 px and 375 px. Found labels touching inputs (paper lab, exposure, sizing), stacked buttons with no gap, cards left alone in a row at mid widths, chips jammed against titles, and a breadcrumb wrapping beside the buttons on phones. Added one spacing scale (4 / 8 / 12 / 16 / 24 / 32 / 48) with rules in `app/theme.css`, and card grids that reflow by content width.

**Motion (this PR).** Timings and curves were read from the live CSS of linear.app and stripe.com: 120 ms colour and press feedback, about 280 ms ease-out for hover and transform changes, 500 to 800 ms strong ease-out for entrances, only opacity, transform and colour animated, reduced motion respected.
- Views fade up in a short stagger when you navigate, not when a click re-renders the page (a `data-enter` flag on `#app` is set only when the URL hash changes).
- Buttons lift 1 px on hover and press in; actionable cards (first steps, resources, lesson rows) lift 2 px with a border tint; progress bars grow in on navigation; charts fade in; switching theme fades colours over 350 ms instead of snapping.
- Landing page: staggered hero entrance, nav shadow once you scroll, shared easing curve.
- Everything above is switched off under `prefers-reduced-motion`.

**Audit result.** Detector over the landing page and 24 app views at 1280 px and 375 px: one finding (the toast overlapping a button while it is visible at 375 px). Source files: none. Tests: 83 pass.

Scores stay at **17/20**. The spacing and motion work improves polish but does not move a rubric line: touch gestures, screen readers, a real keyboard walk-through and Lighthouse are still not verified, and 117 hard-coded colours remain.

**Not verified in this pass:** frame rate of the animations on a low-end device, dark mode after the spacing change, the Vercel deployment.
