# Regression run — after every fix

**Purpose:** Fast, repeatable baseline after each code fix. Run this separately from the full feature suite.

**Environment:** QA/staging only, with dedicated accounts and seeded data. No production/shared data. Keep real batch pulling disabled unless the QA pool is isolated.

## Cases
| # | Requirement | Scenario | Priority |
|---:|---|---|---|
| 1 | A-AUTH-01.R1 | Sign in with username and password: qa signs in and the seller rail appears with the login card hidden. | P0 |
| 2 | A-AUTH-02.R1 | Reject wrong credentials: The card shows «اسم المستخدم أو الباسورد غلط.» and stays visible. | P0 |
| 3 | A-AUTH-03.R1 | Sign out from the avatar menu: After sign-out the login form is visible and the rail is gone. | P0 |
| 4 | A-AUTH-04.R1 | Sign-out clears the device: Only those three crm* keys remain after sign-out. | P0 |
| 5 | A-AUTH-07.R1 | Session survives a reload: Reloading a signed-in tab shows the rail, never the login form. | P0 |
| 6 | A-SHELL-04.R1 | Language switch AR / EN: No Arabic string is left on any seller screen in EN, and no Latin word other than the allow-list in AR. | P1 |
| 7 | A-SHELL-08.R1 | Screen crash recovery: A thrown error in a tab leaves the rail usable and shows the toast. | P1 |
| 8 | S-PIPE-02.R1 | Open batch header and close button: The header reads «سحبة N ليد» and «اقفل السحبة» is visible. | P0 |
| 9 | S-PIPE-03.R1 | Close a batch: After closing, the tab shows the empty state and the next pull is possible. | P0 |
| 10 | S-PIPE-04.R1 | Own leads outside a batch stay visible: A lead added by hand shows in the batch tab with no open batch. | P0 |
| 11 | S-PIPE-06.R1 | Tick «رد» and «مردش» on a row: After undo the attempt is voided, attempt_count is back where it was, and the row is unticked. | P0 |
| 12 | S-LEAD-04.R1 | Result: مهتم ومتابعة (follow-up): Exactly those boxes are visible and no meeting or resale box is. | P0 |
| 13 | S-LEAD-05.R1 | Result: الالتزام بالميتنج: The meeting shows on the calendar at that time and the lead is in the meeting tab. | P0 |
| 14 | S-LEAD-10.R1 | Save a result in one transaction: A failed save leaves the panel open with an error and no half state. | P0 |
| 15 | S-LEAD-14.R1 | Do Not Call from the panel: Ticking shows «اتسجل: DND» and the row chip; unticking removes both. | P0 |
| 16 | S-CAL-01.R1 | Month calendar: The grid renders for the current month with today marked. | P1 |
| 17 | S-NOTIF-01.R1 | Notifications list and badge: The badge number equals the unread items and clears as they are read. | P1 |
| 18 | O-DATA-04.R1 | CSV export: The file starts with EF BB BF and the header contains «العميل» and «التليفون». | P1 |

## Run sequence
1. Authentication, invalid credentials, sign-out cleanup and session restore.
2. Language switch and screen crash recovery.
3. Seller pipeline batch header, close flow, owned-lead visibility and no-answer undo.
4. Follow-up, meeting and result persistence.
5. Calendar/notification baseline.
6. CSV export integrity.

## Result rules
- **PASS:** Acceptance condition met.
- **FAIL:** Wrong UI/state, crash, data loss, duplicate write or unintended side effect.
- **BLOCKED:** Required account/environment/data unavailable; record why.
- Do not declare the fix regression-clear while a P0 case fails.

## Execution log
| Build | Date | Tester | Pass | Fail | Blocked | Overall |
|---|---|---|---:|---:|---:|---|
| — | — | — | — | — | — | Not run |

Add a case here whenever a defect reveals a reusable failure mode.
