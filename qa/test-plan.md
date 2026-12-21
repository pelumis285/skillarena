# Skill Arena QA test plan

## Objective

Catch regressions in the steps that let a player create an account, start or join a game, complete a match, and manage a wallet. Confirm that the important actions fit on a mobile screen and remain reachable through errors and back navigation.

## Scope and priorities

| Priority | Coverage | Method |
| --- | --- | --- |
| P0 | Signup, access to the arena, Ludo settlement, incorrect wallet movement, server-side role enforcement | Browser, rules tests, staged integration and manual |
| P1 | All five setup flows, challenges and invite acceptance, mobile layout, online turns, chat, tournaments, payment setup | Browser and staged two-session or device testing |
| P2 | Copy and theme consistency, avatar and cover presentation, referral sharing, navigation polish | Exploratory and visual checks |

Use the [test cases](test-cases.md) for steps and expected outcomes. Each case has an ID that appears in the [defect register](defects.md) or [run report](reports/2026-12-21.md). Priorities in the defect register reflect user impact rather than the state of a fix.

## Environments and test data

| Environment | Use |
| --- | --- |
| Clean checkout of GitHub baseline | Compare exposed behavior with the local candidate |
| Local Vite and Chromium | Browser flows at 320 and 390 CSS pixels, deterministic API fixtures, isolated contexts |
| Node 24 | Ludo rule and boundary assertions with synthetic players and zero stakes |
| Staging web and PWA | Separate test users and inboxes, disposable data, cold start and reconnect, service-worker refresh |
| iPhone 11 and 16, Android phone or emulator | Verify a named build, native fit, keyboard and safe areas, sign-in, share sheet, multiplayer smoke |
| Paystack test mode and test backend | Nigeria-only bank directory and account resolution. Sandbox-only deposits, withdrawal paths, callbacks and reconciliation using provider-issued fixtures |

For integration runs, create two disposable players and a separately provisioned admin. For tournament advancement, use eight participants across two four-player pools or four across two two-player matches. Use zero-stake rooms or isolated test credits. Record exactly which build, device, browser, API mode, and account role were used. Save redacted evidence only.

## Execution and release gates

1. Run TypeScript and both builds. Execute the rules and browser suites against the intended release revision.
2. Smoke-test account setup, login and recovery against the staging server, then test two separate sessions joining one live room.
3. Retest the fixed defect at the original reproduction steps, check one adjacent failure path, and record the result by case ID.
4. Verify payment behavior against sandbox statements and app ledger entries, including repeat callbacks and failed or cancelled operations.
5. Sign off a surface only when its P0 and P1 scenarios pass or an owner explicitly accepts a documented deferral. Match the tested commit and configuration to the build being distributed.

Use **Pass**, **Fail**, **Blocked**, and **Not run**. Mark fixture and rules passes with their environment. Installation and launch are deployment smoke evidence. Historical observations need a dated rerun for a new release.
