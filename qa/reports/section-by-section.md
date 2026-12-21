# Cerebro QA results by section

**Test date:** December 21, 2026  
**Product:** Cerebro, a mobile game app with a companion website  
**Local result:** 25 passed, 1 failed across 20 Playwright and 6 Node cases

The local run uses Chromium at 320px or 390px with synthetic accounts and payment responses. The new gameplay cases cover a limited first move or action in each game. For the earlier GitHub baseline and build details, see the [initial execution report](2026-12-21.md). The owner also reported testing the installed iPhone app across its sections. The historical observations in the [defect register](../defects.md) capture that feedback. Per-case dates, build versions and pass results were not supplied for that hands-on run.

## Website and iPhone evidence

| Surface | Result | Evidence |
| --- | --- | --- |
| [Hosted website](https://pwa-ebon-mu.vercel.app/) | Pass, signed-out smoke | HTTP 200. Chromium rendered the login heading at 390px with equal viewport and page widths and zero uncaught page errors. Read-only navigation with no account or transaction mutations. |
| iPhone 16, earlier distribution | Pass, install and launch | Earlier CoreDevice records confirmed installation and launch of the Ludo update on July 25, 2026. |
| iPhone 11, earlier distribution | Pass, install and launch | Earlier CoreDevice records confirmed installation and launch of the same update on July 25, 2026. |
| iPhone 16, current installed build | Install verified, launch blocked | CoreDevice identified the installed bundle as Cerebrum 1.0, build 1. iOS denied launch for signing or profile trust. The archived July build's profile expired August 1. |
| iOS rebuild for fresh retest | Blocked | Automatic provisioning reported that no Apple account was configured in Xcode and no matching development profile was available. A new signed build must install and open before repeating the iPhone gameplay cases. |
| iPhone 11 and Android, current session | Blocked | The iPhone 11 was unavailable and ADB found no Android devices. |

Cerebro is the owner's project name. The repository's iOS display label is Cerebrum and the hosted page title is SkillArena PWA. The public portfolio links to the existing project repository.

## Games and functions

| Game | Local result | Function or path exercised | Further acceptance |
| --- | --- | --- | --- |
| Ludo Rush | Pass, SET-01 and LUD-01 through LUD-07 | Solo/friends setup and exit, roll six and launch, `rollLudoMatch`, `moveLudoMatch`, 8/8 and 4/4 finish, capture, exact roll and post-finish control rules | Native result screen and one-time settlement, two-device synchronization, placement and turn animation. |
| Grandline Chess | Pass, SET-02 and CHS-01 | Solo/friends setup and exit, 64-square board, `makeMove` records e4 and the computer replies | Checkmate, clocks, draw or resignation and friend session behavior. |
| Whot Arena | Pass, SET-03 and WHT-01 | Solo/friends setup and exit, solo dealing and `applyDraw` through the market control | `applyPlay` special cards, stacked penalties, friend handoff and finish. |
| WordForge | Pass, SET-04, WRD-01 and CHL-01 | Solo/friends setup and exit, rack reveal and solo result, challenge game and stake carryover | Dictionary and score boundaries, invited opponent joins and plays. |
| Scrabble Social | Pass, SET-05, SCR-01, SCR-02 and CHL-02 | Solo/friends setup and exit, opening placement, `commitTurn`, result, hidden handoff and challenge form | Board response quality, cross-device turn support and any paid rack reveal. |

## Accounts, challenges and wallet

| Section | Result | Function or path exercised | Further acceptance |
| --- | --- | --- | --- |
| Registration and onboarding | Pass, AUTH-01 / AUTH-02 | Registration fields, underage validation, 320px fit, `handleRegistrationComplete` and retry after simulated failure | Live verification delivery, duplicate accounts and installed-device keyboard behavior. |
| Password recovery | Pass, AUTH-03 | Reset form mismatch feedback and valid fixture response | Real email, invalid and expired codes, and changed credentials used on subsequent sign-in. |
| Play and Challenges | Partial, CHL-01 / CHL-02 | Correct game and stake, multiple email entries and composer exit | Live post and acceptance, reconnect, usernames, link sharing and delivery. |
| In-game chat and spectators | Not run | Live room integration is listed in INT-05 | Two players and a spectator, message order and isolation. |
| Tournaments | Not run | All-title tournament flows are listed in INT-06 | Concurrent groups, progression, waiting-room viewing and final results. |
| Profile, avatar and referrals | Mixed, PRO-01 / PRO-02 | Settings opens and returns. Email and birthday remain locked. Phone editing failed on both versions. | [BUG-15](https://github.com/pelumis285/skillarena/issues/2), plus photo, sharing, referral credit and history. |
| Wallet and bank setup | Pass with fixtures, WAL-01 | Nigerian bank selection, `resolveBankAccount`, holder display and stale name reset | Paystack sandbox deposits, withdrawals, failure recovery and ledger reconciliation. |
| Admin | Partial, ADM-01 | Player navigation hides Admin | Authorized access and independent checks of transactions, stats and referrals. |

See the [manual runbook](../test-cases.md#manual-and-integration-runbook) for the remaining cases. Physical installation, native launch and game acceptance are tracked separately.
