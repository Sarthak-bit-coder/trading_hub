# Trading Research Academy — `trading_hub`

A free learning and research workspace for beginners: a 10-stage course, a paper-trading lab and a backtesting lab in one browser app. It is not a broker, signal service, financial adviser or automatic trading system. No broker account is connected, no real money moves, and nothing here promises a return.

Live site: <https://tradinghub-zeta.vercel.app>

## Run it locally

You need [Node.js](https://nodejs.org) 20 or newer (tested on 24). There is no install step: the app has no npm dependencies.

```bash
node app/server.js
```

Open <http://127.0.0.1:8000> for the home page and <http://127.0.0.1:8000/app> for the app. Stop it with Ctrl+C. To use another port, set `PORT`: `PORT=8010 node app/server.js` (PowerShell: `$env:PORT = 8010; node app/server.js`).

With no setup at all the app already works in the browser: lessons, Python exercises, paper trading with typed prices, and the backtest lab with SYNTHETIC data or your own CSV. Crypto prices and daily bars from Kraken, CoinPaprika and Frankfurter need no key.

### Optional: real market data and accounts

Copy `.env.example` to `.env` and fill in what you want. `.env` is git-ignored; never commit it or paste keys into the browser.

- `ALPHA_VANTAGE_API_KEY`, `TIINGO_API_KEY`, `FINNHUB_API_KEY`, `COINGECKO_DEMO_API_KEY` turn on those data sources. They stay on the server.
- `SUPABASE_URL` and `SUPABASE_PUBLISHABLE_KEY` turn on sign-in and progress sync. Use the publishable key only, never the service-role key.
- With Supabase on, the keyed data sources need a signed-in user whose id or email is in `DATA_USER_IDS` or `DATA_USER_EMAILS`, because the free provider plans are for personal use. Without Supabase they are open to anyone who can reach your local server.

Restart the server after editing `.env`. [docs/DEPLOY.md](docs/DEPLOY.md) covers Vercel and Supabase.

## What is in the app

- **Dashboard:** where you left off, the 10-stage path, items due for review, your last paper trade and your last backtest.
- **Course:** 45 lessons across 10 stages and five goal tracks, each lesson with a quiz, assignment and mastery checkpoint. Every lesson sits after the lessons it needs (checked by `app/tests/prereqs.test.cjs`). Lessons 1 to 20 are the original course; every lesson in Parts 2 to 8 shows a DRAFT banner until the course owner reviews it. See [docs/CURRICULUM_MAP.md](docs/CURRICULUM_MAP.md).
- **Python exercises:** code blocks that start with `# exercise` run in the browser (Pyodide, standard library only, 10 second limit, vendored in `app/vendor/pyodide`).
- **Glossary, review notebook** with spaced reviews after 1, 3, 7, 14, 30 and 60 days, **study planner**, and **learning assist** (local text matching; no AI model is connected).
- **Paper trading:** a chart, an order ticket with a plain-English preview, positions, fills and an account tab. Fills are simulated. Every price shows its source and time.
- **Practice tools:** order practice, risk calculators (sizing, exposure, pre-trade checklist) and a trading journal.
- **Backtest lab:** seven long-only rules (SMA crossover, RSI(2) pullback, Donchian breakout, time-series momentum, 200-day trend filter, MACD cross, Bollinger re-entry), SYNTHETIC data, CSV import, or daily bars from Alpha Vantage, Tiingo, Kraken or CoinGecko. Replay mode, experiment history, and results in plain English with a "what this does not prove" box.
- **Data explorer, strategy library, resource library, research inbox.**

Progress, notes and journal entries stay in your browser unless you sign in. Imported bars stay in memory for the page session.

## Project map

- `app/` the static app: `app.html` (the app), `home.html` (landing page), `views.js` and `app.js` (pages and state), `dashboard.js`, `lab.js`, `paper.js`, `backtest/` (engine, rules, UI), `content/` (lessons as Markdown), `server.js` (local server), `vendor/` (Lightweight Charts, KaTeX, Pyodide, Supabase client).
- `api/` and `server/` the market-data routes and guard, shared by the local server and the Vercel functions.
- `supabase/` the database migration and its tests.
- `scripts/browser-check.cjs` a real-browser check (reduced motion, phone layout). See Tests.
- `docs/`, `DESIGN.md`, `PRODUCT.md`, `AUDIT.md` design system, product brief, curriculum map and the latest audit.

## CSV format for the backtest lab

Required headers (case-insensitive):

```csv
timestamp,open,high,low,close,volume
2024-01-02,100,102,99,101,123456
```

`date`, `datetime`, or `time` may replace `timestamp`; volume is optional. Date-only daily rows are interpreted as UTC. Intraday date-times must include `Z` or an explicit `±HH:MM` offset. Rows are sorted chronologically; duplicate timestamps, invalid OHLC bounds, nonnumeric values, and timezone-ambiguous intraday timestamps are rejected. Files are limited to 15 MB. No tradable bars are forward-filled.

The import form records symbol, venue, timeframe, chart timezone, provider/source, currency, adjustment policy, retrieval time, usage-rights attestation, coverage, volume availability, and candidate intraday gaps. These fields are user-supplied; the app does not certify provider coverage, licensing, adjustments, or calendar suitability. Raw data is not persisted or uploaded. A SHA-256 hash of normalized bars is included in experiment exports; the original CSV is not embedded.

## Current backtest rule and fill model

The engine runs seven long-only rules (listed above). The fill model below is written for the simple-moving-average crossover; the other rules use the same next-bar-open fills, fees and slippage:

1. At a completed bar close, if the prior close is at/below the prior SMA and the current close is above the current SMA, create a buy signal.
2. Execute the signal at the next bar's open, with the configured adverse slippage.
3. If a position is open and the completed close crosses below the SMA, create an exit signal and execute it at the next bar's open.
4. Allocate a configured percentage of current cash. Fractional shares are allowed in this research model; no margin or short selling is modeled.
5. Charge the configured fee and slippage basis points on each fill. The comparison benchmark buys the same allocation at the first bar's open and marks it at the last bar's close under the same fee/slippage settings.

There are no stop/target orders, so the engine makes no claim about within-bar ordering. A signal on the last bar remains unfilled. Open positions are marked to the last close and reported separately; they are not presented as closed trades. Results include a trade ledger, gross/net P&L, fees, win rate, average win/loss, expectancy, profit factor, drawdown, equity curve, buy-and-hold comparison, and a doubled-fee/slippage sensitivity. Undefined ratios and zero-trade samples are labeled rather than fabricated.

The first run exposes fixed chronological 60/20/20 exploration partitions and marks the holdout consumed. Each partition starts a separate account and its own indicator warmup; this is a coarse check, not a statistical validation protocol. No optimizer or AI-generated executable strategy code is included. Experiment records store rule/settings versions and the normalized-data hash.

### Asset support matrix

| Asset | Status | Payoff / price units and quantity | Margin | Events and limits |
| --- | --- | --- | --- | --- |
| U.S. stocks / ETFs | Data-dependent, basic long-only slice implemented | Simplified linear USD/share, fractional shares | None modeled | Corporate actions, dividends, splits, delistings, point-in-time universe, market sessions, tick/lot increments, borrow, and shorting are not modeled. |
| Individual bonds | Not implemented | Clean/dirty price, accrued interest, face value and day-count not modeled | None | Coupon schedules, calls, redemption and defaults not modeled; yield series cannot be used as dollar prices. |
| Bond ETFs | Not implemented in the backtest adapter | Not enabled as equity-like shares | None | Fund distributions and corporate actions are not modeled. |
| Listed options | Blocked / not implemented | No contract-level payoff, option chain or multiplier handling | None | Expiry, exercise, assignment, settlement and corporate adjustments are absent. Underlying candles are not option history. |
| Spot crypto | Daily bars (Kraken, CoinGecko), long-only slice | USD per coin, fractional | None modeled | Venue fees, custody, minimums and continuous sessions are not modeled. |
| Perpetuals | Blocked | Payoff/mark/index units not modeled | None | Funding history, maintenance tiers and venue-specific liquidation absent. |
| Forex | Not implemented | Pair orientation, pip units and bid/ask not modeled | None | Financing and session calendars absent. Currency conversion is unavailable. |
| Futures | Blocked | Contract multiplier, tick value, expiry/roll and settlement absent | None | Contract-specific margin/liquidation and rolls not modeled; continuous series are not executable contract history. |

U.S. stocks, ETFs and spot crypto can run, from an imported CSV, SYNTHETIC sample data, or daily bars fetched through the app server. Data licenses and provider terms are the user's responsibility: the free plans of Tiingo and Finnhub are for personal use, which is why keyed sources are limited to the site owner on the public site.

## AI and privacy status

No model provider is configured. “Learning assist” performs local text matching against the supplied Part 1 lesson and stores questions only when you choose to save them. It does not simulate AI responses, fetch web research, inspect video, or read personal journals. The optional memory note is local and user-controlled. No credentials or account balances are in client code. A model adapter, server-side credentials, token/cost limit, and timeout are not implemented.

Progress, notes, journal entries, questionnaires, inbox items, and experiment metadata live in browser local storage. Imported bars remain in memory for the current page session. Browser data can be cleared by the browser/device; use Settings to export or restore a JSON backup. CSV exports guard spreadsheet formula prefixes. Signing in (optional) syncs this state to your own row in the `user_state` table, protected by row level security.

## Resource review status

Newly added records were checked on 2026-11-05 using the linked publisher/regulator/course page or paper abstract/metadata. The IBKR YouTube entry is **metadata/description reviewed only**; no transcript or audiovisual content was reviewed, and no timestamps are claimed. Academic articles are not reproduced here; links lead to their publishers/repositories. Course-carried references remain separately labeled with their original verification notes.

## Tests and CI

```bash
node --test
```

This finds and runs every `*.test.cjs` file (about 100 tests, a few seconds). It includes a test that runs every Python exercise in the vendored Pyodide. GitHub Actions runs the same command on every pull request and on pushes to `main` (`.github/workflows/test.yml`).

The tests cover the backtest engine and rules, calculators, the market-data routes and guard, paper-ledger maths, the stage map and dashboard, lesson content structure, motion helpers and the lab helpers.

A separate real-browser check needs Chrome or Edge, so it is not part of CI. Start the app, then run it:

```bash
PORT=8000 node app/server.js
node scripts/browser-check.cjs http://127.0.0.1:8000 docs/screens/redesign-gaps
```

It switches `prefers-reduced-motion` on and off and checks that the page entrance, sidebar transition and chart draw-in are off when it is set, measures sideways scroll at 375px on the main pages, and saves screenshots. It needs Node 22 or newer.
