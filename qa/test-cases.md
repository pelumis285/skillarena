# Cerebro test cases

## Automated cases

The browser scripts use isolated synthetic sessions. The [section-by-section report](reports/section-by-section.md) records the observed outcomes. For action-level assertions, see the [Playwright suite](automation/browser.mjs) and [Ludo rule tests](automation/ludo.test.ts).

| ID | Procedure | Expected result |
| --- | --- | --- |
| AUTH-01 | Enter valid player fields, verify with a fixture code, choose an avatar and submit a display name. Return one API error and retry. | Error is visible, player card remains accessible, retry opens the dashboard and submits the selected details. |
| AUTH-02 | At 320px, enter a date of birth for an underage user and review details. | Validation stops progression, and the form fits the viewport. |
| AUTH-03 | Request a reset for a synthetic player. Enter mismatched passwords, then matching passwords. | Mismatch gets feedback. A valid response returns the player to the dashboard. |
| SET-01 to SET-05 | Open Ludo, Chess, Whot, WordForge, and Scrabble respectively. Inspect the solo action, switch to friends, then go Back at 390px. | Correct game setup opens, both modes appear, content fits and Back returns Home. |
| CHL-01 / CHL-02 | Open WordForge or Scrabble, set 2,500 NGN and start an online challenge. Queue two test addresses, close the composer, then go Home. | Title is preselected, stake carried over, both addresses queued, and exit is usable. |
| WRD-01 | Start a solo WordForge round, reveal the rack, and finish the turn. | Match result appears after the round. |
| WRD-02 | Start with a deterministic rack. Submit BE, CAT, BEE, then bee. | Too-short and unavailable-letter submissions are rejected. BEE gets 15 points and one valid word. The duplicate does not change either value. |
| SCR-01 | Start Scrabble solo, count board/rack positions, cover the centre star with a valid word, and finish. | Board has 225 squares and rack has seven tiles, opening word scores, and match result appears. |
| SCR-02 | Start the Scrabble friend table, play an opening word, and reveal the next rack. | Handoff exposes zero letter controls and seven hidden tiles until Reveal is clicked. |
| SCR-03 | Place a dictionary word away from the centre star on a fresh board, then commit. | An opening-square message appears, scores stay at zero, and the current rack remains visible. |
| PRO-01 | Go to Profile, open the hamburger menu and Profile Settings, then go Back. | Email and birthday are read-only. Navigation returns to Profile without overflow. |
| PRO-02 | Open Profile Settings and inspect the registered phone field. | Player can edit the phone. Verify save, validation and reload separately after a fix. |
| ADM-01 | Sign in as a player and inspect navigation. | Admin tab is absent for the player role. |
| WAL-01 | Open withdrawal, choose a Nigerian bank fixture, verify a ten-digit account fixture, then edit the number. | Name appears after verification and clears when the account number changes. |
| LUD-01 / LUD-02 | Set either two-house owner to 7/8 with the last token one step from home. Roll one and move. | Correct owner wins at 8/8. Further rolls and moves are rejected. |
| LUD-03 | Set a four-player owner to 3/4. Roll one and finish. | Correct owner wins at 4/4. Further play is rejected. |
| LUD-04 | Finish the fourth token in the first of two houses. | Owner is at 4/8. The match stays open. |
| LUD-05 | At 7/8, land the last token on an opponent. | Opponent token goes to base and the capturing token finishes the match at 8/8. |
| LUD-06 | At 7/8, roll two when the last token needs one. | Overshoot is rejected and the count stays 7/8. |
| LUD-07 | Use a deterministic roll of six, open the solo board, and select a red token. | Eight tokens are offered, one launches, and the player can roll again. |
| CHS-01 | Launch Chess solo, count board squares, and play e2–e4. | Board has 64 squares. The move list records e4 and a computer response. |
| CHS-02 | Try e2–e5, then resign. | The pawn stays on e2, e5 stays empty, and the result shows a loss after resignation. |
| WHT-01 | Launch Whot solo and draw from the market. | A playable table opens and the player's hand gains a card. |
| WHT-02 | Open a friend table, reveal the first hand, draw, and reveal the next hand. | Cards are concealed until reveal, and the next turn also has a reveal step. |

## Manual and integration runbook

| ID | Run this scenario | Expected result |
| --- | --- | --- |
| INT-01 | Register with a staging mailbox, try incorrect and expired codes, resend, finish onboarding, sign out, sign in with email and username, and reset the password. | Real mail arrives, old or invalid codes fail, valid codes update the correct account, and login uses the current credentials. |
| INT-02 | Try Ludo locally and across two live sessions. Check opposite two-house assignment, clockwise movement, start square, cell centring and exact finish. Use a controlled final-turn fixture for both sides. | Correct placement and visible dice. At 8/8, the winner and loser each get the correct result once. Pot sits off the track. |
| INT-03 | In staged sessions create and post public/private challenges, invite a known username and multiple recipients, share, then accept from a separate session. Retest each old WordForge/Scrabble shortcut where exposed. | Composer opens and closes cleanly. Intended recipient sees the right room and stake and can join. Check invitation recording, link/code usability and actual email delivery separately. |
| INT-04 | Play each game's solo and friends versions. For Scrabble, check a computer reply and rack-reveal offer. For Whot and Chess, make legal moves and exercise an illegal attempt. | Moves follow each game's rules, solo opponents respond, and any agreed reveal fee reconciles to wallet. Identify pass-and-play versus synchronized online turns for each title. |
| INT-05 | Post a message in a live game, observe from a second player and spectator, reconnect, and try another room. | Messages arrive in the intended room, spectators can watch and chat without moving pieces, and reconnect restores the expected view. |
| INT-06 | Create and join a tournament for each title. Run parallel pools, finish one early, spectate the other, finish both, and check advancement and finals. | Correct winners advance once, waiting players can watch, and completion is consistent in independent sessions. |
| INT-07 | Compare admin and player accounts. Open admin at narrow width, check access with the player account, and reconcile counts, deposits, withdrawals, match totals, referrals and revenue against seeded data. | Only authorized users can see admin data. Figures and per-player graphs match fixture records. |
| INT-08 | From Profile, save a picture, switch back to avatar, verify contact details, exercise phone edit after fix, and use Account Facts, referrals, match log, share and sign-out. | Editable fields persist after reload. Email and birthday remain locked. Menu actions return cleanly to Profile or sign-in, and referrals credit once under the intended rules. |
| INT-09 | In Paystack test mode, refresh banks, resolve valid and invalid accounts, save a verified method, review and submit sandbox transactions, cancel or fail a payment, and replay a callback. | Supported Nigerian banks load, names resolve or fail clearly, amounts stay in NGN, and ledger state follows the provider without duplicate credits. |
| INT-10 | Compare browser and installed PWA, then build and install on iPhone 11, iPhone 16 and Android. Exercise safe areas, field focus/keyboard, offline or reconnect, and an update from older assets. | Installed build matches the tested revision, signup stays in frame, controls stay readable and enabled when applicable, and fresh assets appear after update. |
