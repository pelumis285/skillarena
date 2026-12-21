# Skill Arena defect and feedback register

This register groups repeated reports under stable IDs. It covers the available project feedback, from early native setup to the latest Ludo result. **Local pass** means the cited assertion passed on the December candidate. **Partial** means only an indicated layer passed. **Historical** means a prior report or development check exists and current confirmation remains due. **Open** means the requested behavior is missing or a current check failed. **Enhancement** identifies a product request.

## Reported defects

| ID | Impact | Reported behavior | Current disposition and evidence |
| --- | --- | --- | --- |
| BUG-01 | High | Enter the Arena stalls or returns “Load failed” after choosing avatar and display name | Partial. Simulated 503 and retry pass in AUTH-01. Live account creation pending INT-01. |
| BUG-02 | High | iPhone signup was clipped or zoomed and displayed a shorter, older registration form | Partial. Full registration fields plus the 320px check pass in AUTH-02. Keyboard focus and installed build need INT-10. |
| BUG-03 | High | Existing users could not sign in, registration still used demo verification, and forgot password was missing or failed | Partial. Fixture-based AUTH-01 and AUTH-03 pass. Real inbox, credentials and reset persistence require INT-01. |
| BUG-04 | High | Xcode signing, provisioning, device preparation or locked-device errors blocked installation | Historical. Earlier installations and app launch succeeded on iPhone 11 and 16. Fresh physical install and Android runtime acceptance require INT-10. |
| BUG-05 | High | Solo Ludo continued when a player had 8/8 home | Partial. Shared rules pass LUD-01 through LUD-06. Local candidate calls the shared move engine. Verify the actual final-turn result and ledger via INT-02. |
| BUG-06 | High | A landed-on token stayed out, or the capturing token did not finish its race | Local pass at rules layer in LUD-05. Visible animation and both clients need INT-02. |
| BUG-07 | Medium | Ludo tokens straddled the grid, did not start by the star on the right side, or followed the wrong direction | Historical. Placement, start cell, clockwise path, and clean house track lines remain on INT-02. |
| BUG-08 | Medium | Oversized black dice and central pot covered the track or made rolls hard to read | Historical. Off-track pot, reduced dice and token sizing, readable pips, and throw animation need device inspection in INT-02. |
| BUG-09 | Medium | Ludo computer repeatedly played only one token | Historical. Current engine ranks moves. Compare choices across fixed legal boards in INT-04. |
| BUG-10 | High | WordForge/Scrabble entry asked for the game again, or Invite friend, Friend stake, Open table and Share invite led to a stuck flow | Partial. Local entry, stake, invite queue and closing work in CHL-01 and CHL-02. Test every applicable shortcut and two-user acceptance via INT-03. |
| BUG-11 | High | Scrabble did not play or exposed the next rack too early | Local pass for placing, scoring, result and private handoff in SCR-01 and SCR-02. Paid rack reveal and independent remote sessions need INT-04. |
| BUG-12 | High | Admin tab hidden for the intended admin or taps did not open the dashboard | Partial. ADM-01 confirms the player role does not see the tab. Admin login, tap and data access require INT-07. |
| BUG-13 | High | Lobby stayed in “connecting” and the interface was hard to read | Partial. Composer actions and exit passed with sockets blocked. Reconnect, contrast, chat and cross-session updates need INT-03 and INT-05. |
| BUG-14 | Medium | Profile showed a confusing default handle, with settings scattered across the wallet and profile | Partial. PRO-01 confirms Profile menu and locked fields. Handle, avatar or photo, account facts, menu items and wallet layout need INT-08. |
| BUG-15 | Medium | Registered phone number remains locked after request to make it editable | **Open.** PRO-02 fails on both baseline and candidate. |
| BUG-16 | High | Bank dropdown did not populate or selected account did not resolve a name | Partial. WAL-01 passes with fixtures on both versions. Real bank directory, supported accounts and retry with Paystack test mode need INT-09. |
| BUG-17 | Medium | Play and game screens had inconsistent colors or controls did not fit mobile | Partial. SET-01 through SET-05 pass local navigation and width, and SCR-01 fits the board. Visual contrast and keyboard/device checks need INT-10. |
| BUG-18 | Medium | Previously installed app appeared unchanged after an update or could not be reopened | Historical. Confirm version, fresh assets, launch and update path with INT-10. |

## Improvement requests and acceptance

| ID | Requested change | Acceptance and status |
| --- | --- | --- |
| REQ-01 | Mobile conversion, Android Studio and Xcode builds, downloadable friend beta, separate free-hosted PWA | PWA build passes. Store or beta delivery and clean device run need INT-10. |
| REQ-02 | Two opposite Ludo houses per owner in two-player games, one house each in four-player games, player avatars and visible counters | LUD-01 through LUD-04 confirm the token totals. Seat positions and placement need INT-02. |
| REQ-03 | Solo and friends setup for Ludo, Whot and Grandline Chess with readable copy and strong computer play | SET-01 through SET-03 pass local entry checks. Opponent strength, legal play and independent sessions need INT-04. |
| REQ-04 | Direct WordForge/Scrabble quick play, solo play, stake controls, challenge post and share, username or referral email invitations and selectable headcount | Local solo and form checks pass. Current word games are two-seat. Selectable match headcount is **open**. Actual post, username acceptance and delivery need INT-03. |
| REQ-05 | Redesign the Play page, in-game screens and room setup. Keep the board main, avatars visible, actions simple, and visible opponent labels clear | Setup and Scrabble size checks pass locally. Ludo, Whot and Scrabble visual acceptance on phones needs INT-10. |
| REQ-06 | In-game chat, spectator chat, comments and support | Live flows need INT-05. Verify whether “support” has a separate interaction before labeling it delivered. |
| REQ-07 | All-game tournaments with concurrent pools, advancement, spectators and waiting players watching other tables | Tournament paths exist. All-title parallel rounds and progression need INT-06. |
| REQ-08 | Durable player database and admin overview for accounts, balances, deposits, withdrawals, win/loss, profit and referrals | SQLite and admin code exist. Persistence after restart and financial/statistical reconciliation need INT-07 and INT-09. |
| REQ-09 | Profile referral rewards, account facts, match log, photo/avatar, share and sign-out in a profile menu. Keep email and birthday locked | PRO-01 passes narrow navigation and read-only fields. Profile changes, reward credit and persistence need INT-08. Phone edit is BUG-15. |
| REQ-10 | Nigeria-first NGN wallet, simplified dashboard, payout-method management, Paystack deposits and withdrawals, account-holder verification | WAL-01 covers simulated verification. End-to-end Nigerian payment coverage is pending INT-09. |
| REQ-11 | Optional Scrabble opponent offer to see letters in exchange for wallet credit | SCR-02 verifies ordinary rack privacy. Offer acceptance, decline, correct recipient and one-time wallet credit need INT-04. |

## Detailed bug reports

### BUG-05 · Ludo continues after 8/8 home

**Priority** P0 · **Severity** High · **Observed** Historical app playtest

1. Start a two-player Ludo match and advance either owner to 7/8 home.
2. Roll the exact number to finish the last token and tap it.
3. Observe the match once the final move has settled.

**Expected** The match ends, dice and moves stop, and the owner who cleared both houses wins. The opponent receives a loss. **Reported actual** The home counter reached 8/8 while the match continued. **Implementation review** The committed local handler set a winner inside a React updater and consumed it outside. The local candidate resolves the move before setting state. **Retest** LUD-01 to LUD-06 pass from deterministic fixtures. Device and settlement retest remains INT-02.

### BUG-15 · Registered phone number cannot be edited

**Priority** P1 · **Severity** Medium · **Observed** Chromium at 390px, both versions, fixture player

[GitHub issue #2](https://github.com/pelumis285/skillarena/issues/2) tracks the fix and retest.

1. Sign in, open Profile, then open its hamburger menu.
2. Select Profile Settings and try to edit Registered phone number.

**Expected** The player can change the number and receive validation or confirmation. **Actual** The input is read-only. **Evidence** PRO-02 fails with `isEditable() = false`. The profile UI still passes the stored phone through when saving settings. **Retest after fix** PRO-02 plus save, invalid phone, reload and untouched locked fields in INT-08.

### BUG-01 · Player card submission does not finish onboarding

**Priority** P0 · **Severity** High · **Observed** Historical device report with a live error

1. Create an account and complete email verification.
2. Choose a display name and avatar, then tap Enter the Arena.
3. If a request fails, retry from the same screen.

**Expected** A valid submission reaches the dashboard. A transient failure shows feedback and allows retry. **Reported actual** “Load failed” and setup did not advance. **Retest** AUTH-01 verifies simulated error, retry, selected avatar and display name payload. INT-01 is required for live verification.

### BUG-16 · Nigerian bank selection and name verification are unavailable

**Priority** P1 · **Severity** High · **Observed** Historical withdrawal playtest

1. Open Wallet, Withdraw, then Withdrawal details.
2. Select a Nigerian bank and enter a ten-digit account number.
3. Verify the account, then change the number or bank.

**Expected** Supported banks load, a successful check returns the holder, and edited details invalidate the previous name. **Reported actual** Banks were missing or verification did not produce the holder. **Retest** WAL-01 passes for the simulated directory and name lookup, including clearing a name after editing the number. INT-09 remains the provider retest.
