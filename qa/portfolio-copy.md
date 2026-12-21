# Portfolio and resume copy

## Resume project

**Skill Arena | Independent QA and development project**

- Translated player feedback into a risk-based test plan, traceable test cases, defect reports and release criteria for a five-game mobile and web platform.
- Built Playwright regression coverage for signup, password reset, responsive navigation, game setup, private handoff and bank verification using isolated API fixtures.
- Verified Ludo endgame rules with deterministic tests for both players, capture, exact-roll and four-player boundaries. Documented 22 passes and one reproducible defect across 23 local functional checks.

## Portfolio description

I developed Skill Arena as an independent project and used it to practice software QA on a product I know well. I turned repeated playtest feedback into reproducible tests and compared a clean GitHub baseline against a newer working build. My main case study follows a Ludo match that continued after the last token reached home. I paired deterministic rules checks with a plan to retest the actual result screen and settlement on mobile. I also isolated external dependencies with browser fixtures and reported where live email, payment-provider and multiplayer evidence was still needed.

## Interview example

**Question** — How did you decide a fix was verified?

**Answer** — I wrote down what players observed and checked the exact boundary where the behavior should change. For Ludo, I tested both players going from 7/8 to 8/8, confirmed that the right owner won, and asserted that the engine rejects further rolls and moves. I also tested an overshoot and made sure finishing one house alone does not end a two-house match. I recorded a rules-level pass and kept device settlement as a separate acceptance check.
