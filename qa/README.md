# Cerebro · QA portfolio case study

**Project role** — Independent project owner and QA tester  
**Product** — Web, installable PWA, iOS and Android game platform  
**Evidence date** — December 21, 2026

## The product

Cerebro brings five games into a mobile-first arena: WordForge (Words), Scrabble Social, Grandline Chess, Whot and Ludo Rush. The project combines solo and friend play with a challenge lobby, chat, tournaments and spectating, an NGN wallet, referrals, and account and admin features. The [product and feedback history](project-history.md) traces how the project grew and what prompted each acceptance check.

## What I tested

I used feedback from building and testing Cerebro to design regression coverage for account setup, mobile layout, game room navigation, turn rules, and payout setup. The project includes an installed iPhone app and a hosted PWA. The evidence log distinguishes my reported hands-on iPhone testing, verified installation and launch checks, and tests run against the web candidate.

| QA example | What the evidence shows |
| --- | --- |
| WordForge and Scrabble invite paths got stuck or asked players to select a game again | Both games keep the selected title and stake in the composer, allow two emails to be queued, and let the player return Home. |
| WordForge and Scrabble gameplay | WordForge counts a valid word once and rejects duplicates. Scrabble scores a legal opening, rejects a start away from the centre, and keeps the next rack private. |
| Chess and Whot solo and friend flows | Chess records a legal opening and a reply, rejects an illegal move, and records resignation. Whot draws a card and verifies private handoff. |
| Ludo match stalled at **8/8 home** | The engine now ends the match for either player at 8/8 and for a four-player seat at 4/4. The rules reject further play. Native settlement still needs a retest. |
| Bank list and holder name were missing | With simulated responses, a bank can be selected, a holder name appears, and editing the account number clears that name. Provider coverage is pending. |
| Mobile signup was clipped or incomplete | The 320px browser check fits the form and exercises validation. A simulated onboarding error also recovers on retry. Physical keyboard and native WebView checks remain open. |
| Registered phone should be editable | Reproduced on both builds. Profile Settings still marks the number read-only. |

The expanded local suite covers **30 checks**, including 24 browser cases and six rules cases. See the [section-by-section report](reports/section-by-section.md) for the outcomes, hosted website smoke check, and physical iPhone evidence. The [initial execution report](reports/2026-12-21.md) records the earlier baseline comparison and builds.

## Review the work

- [Download the Cerebro QA portfolio PDF](reports/Skill-Arena-QA-Case-Study.pdf)
- [Project idea and feedback history](project-history.md)
- [Section-by-section results and iPhone test evidence](reports/section-by-section.md)
- [Test plan and release gates](test-plan.md)
- [Test case catalogue and manual runbook](test-cases.md)
- [Defect reports and feedback traceability](defects.md)
- [Execution and retest report](reports/2026-12-21.md)
- [Resume bullets and portfolio description](portfolio-copy.md)
- [Open defect: registered phone is read-only](https://github.com/pelumis285/skillarena/issues/2)

## Reproduce locally

Use Node 24, the root app, and the repository's locked npm dependencies.

```sh
npm ci
npx playwright install chromium
node --test qa/automation/ludo.test.ts
npm run dev -- --host 127.0.0.1 --port 4173 --strictPort
```

In another terminal, run `node qa/automation/browser.mjs`. Set `QA_URL` for an alternate loopback port, `QA_CHROMIUM` for an installed Chromium executable, or `QA_CASES=AUTH-01,WAL-01` to run selected browser cases. The suite exits with a nonzero status when a case fails. The [report](reports/2026-12-21.md) lists the candidate features absent from the initial public baseline and the known phone edit failure.

The browser suite blocks WebSockets and external requests, uses fixture accounts, and sends no email or funds. The older `scripts/live-e2e.mjs` targets a deployed site by default and uses a legacy demo signup flow. Use the local suite above for this portfolio.
