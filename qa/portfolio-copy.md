# Portfolio and resume copy

## Resume project

**Cerebro | Independent QA and development project**

- Translated player feedback into a risk-based test plan, traceable test cases, defect reports and release criteria for a five-game mobile and web platform.
- Built Playwright regression coverage for signup, password reset, responsive navigation, game setup, private handoff and bank verification using isolated API fixtures.
- Verified Ludo endgame rules with deterministic tests for both players, capture, exact-roll and four-player boundaries. Documented 25 passes and one reproducible failure across 26 local functional checks, plus a hosted-site smoke check and physical iPhone installation evidence.

## Portfolio description

I developed and installed Cerebro on iPhone, then used my hands-on testing and earlier bug reports to build a reproducible QA project. I organized the evidence by game and app section and compared a clean GitHub baseline against a newer working build. My main case study follows a Ludo match that continued after the last token reached home. I verified the winning rule in Node and recorded the separate iPhone, hosted website and live-integration checks.

## Interview example

**Question** — How did you decide a fix was verified?

**Answer** — I wrote down what players observed and checked the exact boundary where the behavior should change. For Ludo, I tested both players going from 7/8 to 8/8, confirmed that the right owner won, and asserted that the engine rejects further rolls and moves. I also tested an overshoot and made sure finishing one house alone does not end a two-house match. I recorded a rules-level pass and kept device settlement as a separate acceptance check.
