# Skill Arena · QA portfolio case study

**Project role** — Independent project owner and QA tester  
**Product** — Web, installable PWA, iOS and Android game platform  
**Evidence date** — December 21, 2026

## What I tested

I used feedback from building and trying Skill Arena to design regression coverage for account setup, mobile layout, game room navigation, turn rules, and payout setup. I compared the committed GitHub baseline with a newer local candidate, then logged each result against its requirement. Browser automation used Playwright with synthetic users and intercepted API responses. Deterministic Node tests checked Ludo game rules without waiting for random rolls.

| QA example | What the evidence shows |
| --- | --- |
| Ludo match stalled at **8/8 home** | The rule tests end the match for either two-house owner at 8/8, check 4/4 in a four-player room, and reject further play. Local UI settlement still needs a targeted device retest. |
| Word games got stuck or asked players to select a game again | In the local candidate, either title opens its own setup, launches the solo path, and opens a challenge with the title and stake carried over. Two email addresses can be queued in the form. |
| Bank list and holder name were missing | With simulated responses, a bank can be selected, a holder name appears, and editing the account number clears that name. Provider coverage is pending. |
| Mobile signup was clipped or incomplete | The 320px browser check fits the form and exercises validation. A simulated onboarding error also recovers on retry. Physical keyboard and native WebView checks remain open. |
| Registered phone should be editable | Reproduced on both builds. Profile Settings still marks the number read-only. |

The current local run recorded **22 passed and 1 failed** across 17 browser cases and 6 rules cases. TypeScript, the web build, and the PWA build passed separately. The [execution report](reports/2026-12-21.md) identifies exactly what was verified and what needs another environment.

## Review the work

- [Download the three-page QA portfolio PDF](reports/Skill-Arena-QA-Case-Study.pdf)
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
