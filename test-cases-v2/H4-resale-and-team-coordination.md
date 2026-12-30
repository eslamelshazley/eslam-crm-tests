# H4 — Resale and team coordination

Units for sale, requests between people, messages to the team.

- Sub-features: 12
- Requirement cases: 16
- Source build: 20261230-0605

## S-RESALE-01 — Resale units list and filter

- Area: S-RESALE — Resale
- Roles: T, H, O
- Existing coverage snapshot: uncovered

### S-RESALE-01.R1 — Resale units list and filter

**Priority:** To be tested (uncovered)  
**Roles:** T, H, O

**Requirement**  
List the units with code, price, size, rooms, finishing and status, newest first.

**Acceptance condition**  
The count in the header matches the rows.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Resale units list and filter.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: List the units with code, price, size, rooms, finishing and status, newest first.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
The count in the header matches the rows.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

### S-RESALE-01.R2 — Resale units list and filter

**Priority:** To be tested (uncovered)  
**Roles:** T, H, O

**Requirement**  
Filter by status without losing the count.

**Acceptance condition**  
Choosing «متاح» shows only available units.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Resale units list and filter.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Filter by status without losing the count.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
Choosing «متاح» shows only available units.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

## S-RESALE-02 — Put a unit up for sale

- Area: S-RESALE — Resale
- Roles: T, H, O
- Existing coverage snapshot: uncovered

### S-RESALE-02.R1 — Put a unit up for sale

**Priority:** To be tested (uncovered)  
**Roles:** T, H, O

**Requirement**  
Save a unit with its required fields and give it the next code (RS-000n).

**Acceptance condition**  
The new unit appears at the top of the list with its code.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Put a unit up for sale.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Save a unit with its required fields and give it the next code (RS-000n).
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
The new unit appears at the top of the list with its code.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

### S-RESALE-02.R2 — Put a unit up for sale

**Priority:** To be tested (uncovered)  
**Roles:** T, H, O

**Requirement**  
Store the unit's photos and show them on its card.

**Acceptance condition**  
Uploaded photos appear on the card in the order added.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Put a unit up for sale.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Store the unit's photos and show them on its card.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
Uploaded photos appear on the card in the order added.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

## S-RESALE-03 — Unit card and interested clients

- Area: S-RESALE — Resale
- Roles: S, T, H, O
- Existing coverage snapshot: uncovered

### S-RESALE-03.R1 — Unit card and interested clients

**Priority:** To be tested (uncovered)  
**Roles:** S, T, H, O

**Requirement**  
Attach a lead to a unit and count it on the card.

**Acceptance condition**  
The card's client count goes up and the lead is listed.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Unit card and interested clients.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Attach a lead to a unit and count it on the card.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
The card's client count goes up and the lead is listed.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

### S-RESALE-03.R2 — Unit card and interested clients

**Priority:** To be tested (uncovered)  
**Roles:** S, T, H, O

**Requirement**  
Ask the unit's seller for approval before showing the owner's number.

**Acceptance condition**  
A pending request is created and the number stays hidden until it is approved.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Unit card and interested clients.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Ask the unit's seller for approval before showing the owner's number.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
A pending request is created and the number stays hidden until it is approved.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

## S-RESALE-04 — Approve a unit contact request

- Area: S-RESALE — Resale
- Roles: T, H, O
- Existing coverage snapshot: uncovered

### S-RESALE-04.R1 — Approve a unit contact request

**Priority:** To be tested (uncovered)  
**Roles:** T, H, O

**Requirement**  
Approve or refuse a pending request and notify the requester.

**Acceptance condition**  
The request leaves «مستنية ردك» and the requester sees the answer.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Approve a unit contact request.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Approve or refuse a pending request and notify the requester.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
The request leaves «مستنية ردك» and the requester sees the answer.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

## S-RESALE-05 — Change a unit's status

- Area: S-RESALE — Resale
- Roles: T, H, O
- Existing coverage snapshot: uncovered

### S-RESALE-05.R1 — Change a unit's status

**Priority:** To be tested (uncovered)  
**Roles:** T, H, O

**Requirement**  
Change a unit's status and keep it in the right filter.

**Acceptance condition**  
A unit set to «متباع» no longer appears under «متاح».

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Change a unit's status.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Change a unit's status and keep it in the right filter.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
A unit set to «متباع» no longer appears under «متاح».

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

## S-RESALE-06 — Unit money fields

- Area: S-RESALE — Resale
- Roles: T, H, O
- Existing coverage snapshot: uncovered

### S-RESALE-06.R1 — Unit money fields

**Priority:** To be tested (uncovered)  
**Roles:** T, H, O

**Requirement**  
Derive the remaining amount from price and down payment and show it in the card.

**Acceptance condition**  
Changing the price changes the remaining amount with no manual edit.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Unit money fields.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Derive the remaining amount from price and down payment and show it in the card.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
Changing the price changes the remaining amount with no manual edit.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

## S-REQ-01 — Requests screen

- Area: S-REQ — Requests
- Roles: S, T, H, O
- Existing coverage snapshot: uncovered

### S-REQ-01.R1 — Requests screen

**Priority:** To be tested (uncovered)  
**Roles:** S, T, H, O

**Requirement**  
Show three lists with their counts and an honest empty state for each.

**Acceptance condition**  
A user with no requests sees three empty messages.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Requests screen.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Show three lists with their counts and an honest empty state for each.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
A user with no requests sees three empty messages.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

## S-REQ-02 — Approve or refuse a request

- Area: S-REQ — Requests
- Roles: T, H, O
- Existing coverage snapshot: uncovered

### S-REQ-02.R1 — Approve or refuse a request

**Priority:** To be tested (uncovered)  
**Roles:** T, H, O

**Requirement**  
Record the decision with its author and time, and hide the buttons afterwards.

**Acceptance condition**  
An answered request shows who answered and no longer offers the buttons.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Approve or refuse a request.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Record the decision with its author and time, and hide the buttons afterwards.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
An answered request shows who answered and no longer offers the buttons.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

## S-REQ-03 — Requests badge and popup

- Area: S-REQ — Requests
- Roles: S, T, H, O
- Existing coverage snapshot: uncovered

### S-REQ-03.R1 — Requests badge and popup

**Priority:** To be tested (uncovered)  
**Roles:** S, T, H, O

**Requirement**  
Badge the requests tab with the pending count and show the popup once per session.

**Acceptance condition**  
The badge equals the pending requests; the popup does not repeat after dismissal.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Requests badge and popup.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Badge the requests tab with the pending count and show the popup once per session.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
The badge equals the pending requests; the popup does not repeat after dismissal.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

## S-BCAST-01 — Send a broadcast

- Area: S-BCAST — Broadcasts
- Roles: T, H, O
- Existing coverage snapshot: uncovered

### S-BCAST-01.R1 — Send a broadcast

**Priority:** To be tested (uncovered)  
**Roles:** T, H, O

**Requirement**  
Send to the whole team or to the picked people, refusing an empty message or empty pick.

**Acceptance condition**  
«اكتب الرسالة الأول» and «اختار حد على الأقل» show instead of sending.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Send a broadcast.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Send to the whole team or to the picked people, refusing an empty message or empty pick.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
«اكتب الرسالة الأول» and «اختار حد على الأقل» show instead of sending.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

### S-BCAST-01.R2 — Send a broadcast

**Priority:** To be tested (uncovered)  
**Roles:** T, H, O

**Requirement**  
Record one recipient row per person for read tracking.

**Acceptance condition**  
Each recipient sees it once and the sender's list counts them.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Send a broadcast.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Record one recipient row per person for read tracking.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
Each recipient sees it once and the sender's list counts them.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

## S-BCAST-02 — Broadcast history and read receipts

- Area: S-BCAST — Broadcasts
- Roles: T, H, O
- Existing coverage snapshot: uncovered

### S-BCAST-02.R1 — Broadcast history and read receipts

**Priority:** To be tested (uncovered)  
**Roles:** T, H, O

**Requirement**  
Show the sender each broadcast and which recipients have read it.

**Acceptance condition**  
A recipient who opens the message appears as read.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Broadcast history and read receipts.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Show the sender each broadcast and which recipients have read it.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
A recipient who opens the message appears as read.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

## S-BCAST-03 — Broadcast badge

- Area: S-BCAST — Broadcasts
- Roles: S, T, H, O
- Existing coverage snapshot: uncovered

### S-BCAST-03.R1 — Broadcast badge

**Priority:** To be tested (uncovered)  
**Roles:** S, T, H, O

**Requirement**  
Badge the broadcasts tab with the unread count for this user.

**Acceptance condition**  
Reading the broadcast removes the badge.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Broadcast badge.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Badge the broadcasts tab with the unread count for this user.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
Reading the broadcast removes the badge.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

