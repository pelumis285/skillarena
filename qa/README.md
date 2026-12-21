# Cerebro · QA portfolio case study

**Project role** — Independent project owner and QA tester  
**Product** — Web, installable PWA, iOS and Android game platform  
**Evidence date** — December 21, 2026

## What I tested

I used feedback from building and testing Cerebro to design regression coverage for account setup, mobile layout, game room navigation, turn rules, and payout setup. The project includes an installed iPhone app and a hosted PWA. The evidence log distinguishes my reported hands-on iPhone testing, verified installation and launch checks, and tests run against the web candidate.

| QA example | What the evidence shows |
| --- | --- |
| Ludo match stalled at **8/8 home** | The rule tests end the match for either two-house owner at 8/8, check 4/4 in a four-player room, and reject further play. Local UI settlement still needs a targeted device retest. |
| Word games got stuck or asked players to select a game again | In the local candidate, either title opens its own setup, launches the solo path, and opens a challenge with the title and stake carried over. Two email addresses can be queued in the form. |
| Bank list and holder name were missing | With simulated responses, a bank can be selected, a holder name appears, and editing the account number clears that name. Provider coverage is pending. |
| Mobile signup was clipped or incomplete | The 320px browser check fits the form and exercises validation. A simulated onboarding error also recovers on retry. Physical keyboard and native WebView checks remain open. |
| Registered phone should be editable | Reproduced on both builds. Profile Settings still marks the number read-only. |

The expanded local run recorded **25 passed and 1 failed** across 20 browser cases and 6 rules cases. The hosted website sign-in smoke check passed separately. The [section-by-section report](reports/section-by-section.md) lists each game, account and wallet feature, and physical phone result. The [initial execution report](reports/2026-12-21.md) records the original baseline comparison and build results.

## Review the work

- [Download the Cerebro QA portfolio PDF](reports/Skill-Arena-QA-Case-Study.pdf)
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
