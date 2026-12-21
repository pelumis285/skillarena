# Portfolio and resume copy

## Resume project

**Cerebro | Independent QA and development project**

- Translated player feedback into a risk-based test plan, traceable test cases, defect reports and release criteria for a five-game mobile and web platform.
- Built Playwright and Node checks for all five games, covering scoring, invalid moves, handoff privacy, match completion, signup, challenge setup and bank verification.
- Recorded 29 passes across 30 local functional checks, reproduced a profile defect, and documented hosted-website and iPhone installation evidence separately.

## Portfolio description

I developed and installed Cerebro on iPhone, then used hands-on testing and earlier bug reports to build a reproducible QA project. The report covers the full product: five games, the challenge lobby, chat, tournaments, profiles, and the Nigerian wallet. Examples include a WordForge duplicate that leaves the word count unchanged, a private Whot and Scrabble handoff, an illegal Chess move, and either Ludo player finishing at 8/8. The results separate local browser and rules tests from hosted and physical-device evidence.

## Interview example

**Question** — How did you decide a fix was verified?

**Answer** — I wrote down what players observed and checked the exact boundary where the behavior should change. For Ludo, I tested both players going from 7/8 to 8/8, confirmed that the right owner won, and asserted that the engine rejects further rolls and moves. I also tested an overshoot and made sure finishing one house alone does not end a two-house match. I recorded a rules-level pass and kept device settlement as a separate acceptance check.
