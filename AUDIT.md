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
| Landing page at `/` | **Broken on live** | `vercel.json`, `app/home.html` | See fix #2 |

## Mobile and accessibility (heuristic only)

At 375 px, `#home`, `#course`, `#login`, `#backtest` and `#paper` have no horizontal overflow. No image is missing `alt`. Every input has a label. No link or button lacks a name. 1–2 tap targets per page are under 24 px. Contrast, keyboard focus and screen-reader behaviour were not tested.

## Top 10 fixes, ranked by impact

1. **Keyed market routes open to the public when auth is off.** `server/guard.js:57` checks the owner allowlist only if both Supabase vars are set. The live site has none set. If the owner adds an Alpha Vantage or Tiingo key in Vercel now, every visitor can spend that quota and see data that the providers' free terms make personal-use only. Fix: on Vercel (`process.env.VERCEL`), refuse keyed routes unless Supabase is configured. Add a test.
2. **`/` serves the app, not the landing page.** Live `/`, `/app` and `/index.html` return identical bytes; `/home.html` differs. Vercel serves the static `app/index.html` before the `/ → /home.html` rewrite, so the landing page is reachable only at `/home.html`. Local `app/server.js` does the opposite, so local and live disagree. Fix: rename `index.html` (for example to `app.html`) and update both routers.
3. **Raw vs adjusted prices are not labelled.** Alpha Vantage uses `TIME_SERIES_DAILY` and Tiingo maps `close` (`server/market.js:68,79`); both are unadjusted. The UI shows provider and fetch time but never raw/adjusted. A split will look like a crash in returns and backtests. Fix in Phase 2.
4. **Parts 2–5 are live, unreviewed, and not labelled DRAFT.** They were written by agents. Some topics (RAPM, memecoin rotation, Cornish-Fisher VaR) are far above a complete beginner. Some lines cite the internal file `resources-notes.md` instead of a primary source (for example `part-5-discipline.md:141,231`). Lines 139 and 217 of Part 5 disagree on whether "RN 26-10" or SR-FINRA-2025-017 is the controlling source. Fix: show a DRAFT banner on Parts 2–5 until you review them, and replace internal citations.
5. **Backtest lab copy promises data the live site cannot load.** It says it loads Alpha Vantage, Tiingo and CoinGecko data and that keys "stay in .env". On live, none is configured; the user only learns this from an error. Fix: drive the source list from `/api/market/status` and hide or label unconfigured sources.
6. **Holdout is not held out (prior audit B5, still open).** The first run shows all three partitions and sets one global `state.testConsumed` (`app/backtest/ui.js:32`). Fix: lock the test split per dataset hash behind an explicit "reveal" action. Phase 3 territory.
7. **Sign in / Create account are dead ends on live.** The landing page and app header advertise accounts that cannot be created. Fix: hide the buttons when `/api/config` returns `auth:false`, or configure Supabase. Configuring Supabase is your decision (rule 6).
8. **README is stale.** It lists 2 of 9 test files and says Parts 2–5 are awaiting material. Fix: one test command (`node --test app/tests/*.cjs app/backtest/*.test.cjs`) and the current course status.
9. **CSP allows `'unsafe-inline'` scripts.** There are about 37 inline `onclick` handlers across `app/*.js`. It is low risk while there is no user-generated HTML, but it blocks a strict CSP. Fix: event delegation, then drop `'unsafe-inline'`.
10. **CSV importer gaps (prior audit B13).** There is no delimiter choice, no Adj Close mapping, and no ragged-row message. Yahoo-style CSVs silently use unadjusted `Close`. Fix alongside #3.

Known shortcut (documented, not ranked): rate limits in `server/guard.js` are in memory per instance, so they are best-effort on Vercel.
