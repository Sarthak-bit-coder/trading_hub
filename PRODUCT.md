# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Complete beginners to markets and trading. Two audiences, both confirmed:
- Adults teaching themselves, who find the public site and want to learn how markets and trading really work before risking any money.
- Friends and classmates the owner coaches directly, using the app alongside that guidance.

The job in both cases: understand a concept, practise it with simulated money, then test an idea against history and see honestly whether it held up.

## Product Purpose

Trading Research Academy ("tradinghub") is a free education and paper-trading app. It teaches how positions, orders, risk, markets and automated systems work (20 lessons in 5 parts), and lets the learner practise in a paper-trading lab and test ideas in a backtesting lab. Success is a learner who can explain why a result might be luck, not one who made a profit.

It is not a broker, signal service, financial adviser or automatic trading system. No real money, no broker connection, no promised returns.

## Positioning

Learn, then test yourself, in one place. The course, the backtesting lab and the paper ledger are connected: a concept in a lesson can be tried in the paper lab and checked against history in the backtester, with assumptions (fees, slippage, data source, adjustment) shown and the ledger reconciling to the cent. A typical trading-education site or paper-trading app offers one of these, not the loop.

## Operating Context

- Public site on Vercel at tradinghub-zeta.vercel.app, with a landing page at `/` and the app at `/app`. Anyone can use it.
- Progress, notes and journal live in the browser's local storage. Accounts (Supabase) exist in code but are not configured on the live site.
- Data sources: user CSV import, synthetic seeded data, and free-tier market-data providers called server-side only. Keyed providers are personal-use only, so they stay limited to the site owner.
- The owner works in small PRs and reviews lesson content by hand.

## Capabilities and Constraints

- Real today: lessons with quizzes and flashcards, glossary, study planner, local-text learning assist (no AI), exposure and risk-sizing calculators, order practice, pre-trade checklist, paper-trading lab with an integer-cent ledger, backtesting lab (7 strategy rules, fees and slippage, 60/20/20 partitions, seeded Monte Carlo), historical data explorer, journal, resource library.
- No real-money execution, no broker credentials, no API keys in client code.
- Every number shown needs a source and a timestamp. Stale or missing data shows a warning, never a $0 price.
- Lesson content the AI drafted must be labelled DRAFT with primary sources (SEC, FINRA, Investor.gov, Federal Reserve, FRED) until the owner reviews it.
- Undecided: whether real prices may ever be shown to the public (needs a licensed data source, probably paid); whether to move the current Part 2 (quant strategies) later in the curriculum; whether accounts are switched on.

## Brand Commitments

Name: Trading Research Academy. Voice: plain, honest, hedged where the evidence is hedged. Copy states limits ("simulation is not evidence of live profitability"). Inter is the documented UI face, JetBrains Mono for numbers, deep teal accent, warm neutral background (`docs/design/RULES.md`).

## Evidence on Hand

- 20 lessons in `app/content/`, written by AI agents and not yet reviewed by the owner.
- Curated resource library with metadata-check dates (`app/data/research-resources.json`).
- 83 automated tests; an audit history in `AUDIT.md`.
- No user testimonials, learner counts, outcomes data or press. Do not invent them.

## Product Principles

1. Honesty over persuasion: show assumptions and what a result does not prove; never imply profit.
2. Learn, practise, test: each feature should connect to the other two.
3. Every number earns its place with a source, a time and a warning when stale.
4. Beginner first: plain words, one idea at a time, nothing that needs prior market knowledge.
5. Safe by construction: no real money, no broker, no secrets in the browser.

## Accessibility & Inclusion

The site is public, so accessibility is a requirement: WCAG AA contrast in light and dark themes, keyboard focus on every control, reduced-motion respected, usable at 375 px width.
