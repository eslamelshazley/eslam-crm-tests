# H2 — Working the pipeline

Drawing a batch, calling a lead, recording a result, following it up.

- Sub-features: 33
- Requirement cases: 52
- Source build: 20261230-0605

## S-PIPE-01 — Pull a batch

- Area: S-PIPE — Seller pipeline
- Roles: S
- Existing coverage snapshot: partial

### S-PIPE-01.R1 — Pull a batch

**Priority:** Regression/coverage validation  
**Roles:** S

**Requirement**  
Draw a batch for the signed-in seller only, and never hand out a lead the pool has blocked.

**Acceptance condition**  
After a pull the seller sees rows in the batch tab and attempt counts start at zero.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Pull a batch.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Draw a batch for the signed-in seller only, and never hand out a lead the pool has blocked.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
After a pull the seller sees rows in the batch tab and attempt counts start at zero.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

### S-PIPE-01.R2 — Pull a batch

**Priority:** Regression/coverage validation  
**Roles:** S

**Requirement**  
Refuse a pull that the server rejects and say so without emptying the screen.

**Acceptance condition**  
A refused pull shows the server message and leaves the list as it was.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Pull a batch.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Refuse a pull that the server rejects and say so without emptying the screen.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
A refused pull shows the server message and leaves the list as it was.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

## S-PIPE-02 — Open batch header and close button

- Area: S-PIPE — Seller pipeline
- Roles: S
- Existing coverage snapshot: covered

### S-PIPE-02.R1 — Open batch header and close button

**Priority:** Regression/coverage validation  
**Roles:** S

**Requirement**  
Show the open batch's lead count and the close button whenever a batch is open.

**Acceptance condition**  
The header reads «سحبة N ليد» and «اقفل السحبة» is visible.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Open batch header and close button.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Show the open batch's lead count and the close button whenever a batch is open.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
The header reads «سحبة N ليد» and «اقفل السحبة» is visible.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

## S-PIPE-03 — Close a batch

- Area: S-PIPE — Seller pipeline
- Roles: S
- Existing coverage snapshot: uncovered

### S-PIPE-03.R1 — Close a batch

**Priority:** To be tested (uncovered)  
**Roles:** S

**Requirement**  
Confirm before closing, then close through close_batch and clear the local batch.

**Acceptance condition**  
After closing, the tab shows the empty state and the next pull is possible.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Close a batch.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Confirm before closing, then close through close_batch and clear the local batch.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
After closing, the tab shows the empty state and the next pull is possible.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

### S-PIPE-03.R2 — Close a batch

**Priority:** To be tested (uncovered)  
**Roles:** S

**Requirement**  
Leave leads that reached a result with the seller.

**Acceptance condition**  
A lead with a saved result is still reachable in its tab after the batch closes.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Close a batch.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Leave leads that reached a result with the seller.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
A lead with a saved result is still reachable in its tab after the batch closes.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

## S-PIPE-04 — Own leads outside a batch stay visible

- Area: S-PIPE — Seller pipeline
- Roles: S
- Existing coverage snapshot: partial

### S-PIPE-04.R1 — Own leads outside a batch stay visible

**Priority:** Regression/coverage validation  
**Roles:** S

**Requirement**  
Union the open batch's leads with every lead owned by the seller, newest first, capped at 300.

**Acceptance condition**  
A lead added by hand shows in the batch tab with no open batch.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Own leads outside a batch stay visible.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Union the open batch's leads with every lead owned by the seller, newest first, capped at 300.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
A lead added by hand shows in the batch tab with no open batch.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

## S-PIPE-05 — Lead row anatomy

- Area: S-PIPE — Seller pipeline
- Roles: S
- Existing coverage snapshot: partial

### S-PIPE-05.R1 — Lead row anatomy

**Priority:** Regression/coverage validation  
**Roles:** S

**Requirement**  
Show the DND chip on a blocked lead and the status chip otherwise.

**Acceptance condition**  
A lead with DND ticked shows the chip with its reason in the row.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Lead row anatomy.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Show the DND chip on a blocked lead and the status chip otherwise.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
A lead with DND ticked shows the chip with its reason in the row.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

### S-PIPE-05.R2 — Lead row anatomy

**Priority:** Regression/coverage validation  
**Roles:** S

**Requirement**  
Show the CIL chip in a different state before and after the CIL is sent.

**Acceptance condition**  
A lead that needs CIL shows the chip unmarked, then marked once sent.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Lead row anatomy.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Show the CIL chip in a different state before and after the CIL is sent.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
A lead that needs CIL shows the chip unmarked, then marked once sent.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

## S-PIPE-06 — Tick «رد» and «مردش» on a row

- Area: S-PIPE — Seller pipeline
- Roles: S
- Existing coverage snapshot: uncovered

### S-PIPE-06.R1 — Tick «رد» and «مردش» on a row

**Priority:** To be tested (uncovered)  
**Roles:** S

**Requirement**  
Ticking «مردش» record a no_answer attempt and untick it if the undo is used within 8 seconds.

**Acceptance condition**  
After undo the attempt is voided, attempt_count is back where it was, and the row is unticked.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Tick «رد» and «مردش» on a row.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Ticking «مردش» record a no_answer attempt and untick it if the undo is used within 8 seconds.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
After undo the attempt is voided, attempt_count is back where it was, and the row is unticked.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

### S-PIPE-06.R2 — Tick «رد» and «مردش» on a row

**Priority:** To be tested (uncovered)  
**Roles:** S

**Requirement**  
Refuse a second «مردش» on a lead that already has one recorded.

**Acceptance condition**  
The second tick is reverted with «مردش متسجل على العميل ده خلاص».

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Tick «رد» and «مردش» on a row.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Refuse a second «مردش» on a lead that already has one recorded.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
The second tick is reverted with «مردش متسجل على العميل ده خلاص».

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

### S-PIPE-06.R3 — Tick «رد» and «مردش» on a row

**Priority:** To be tested (uncovered)  
**Roles:** S

**Requirement**  
Keep the undo to the caller's own attempt within two minutes.

**Acceptance condition**  
A call on another seller's attempt is refused and an old one is refused.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Tick «رد» and «مردش» on a row.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Keep the undo to the caller's own attempt within two minutes.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
A call on another seller's attempt is refused and an old one is refused.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

## S-PIPE-07 — Search inside a lead list

- Area: S-PIPE — Seller pipeline
- Roles: S
- Existing coverage snapshot: uncovered

### S-PIPE-07.R1 — Search inside a lead list

**Priority:** To be tested (uncovered)  
**Roles:** S

**Requirement**  
Filter the visible rows on name, phone and project, case- and space-insensitive.

**Acceptance condition**  
Typing a phone fragment leaves only rows carrying it, and the count matches.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Search inside a lead list.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Filter the visible rows on name, phone and project, case- and space-insensitive.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
Typing a phone fragment leaves only rows carrying it, and the count matches.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

## S-PIPE-08 — Filter a lead list by label

- Area: S-PIPE — Seller pipeline
- Roles: S
- Existing coverage snapshot: uncovered

### S-PIPE-08.R1 — Filter a lead list by label

**Priority:** To be tested (uncovered)  
**Roles:** S

**Requirement**  
Show the label picker only when the list has labels, and filter to the chosen one.

**Acceptance condition**  
Picking a label leaves only its leads; «كل الليبلز» restores all rows.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Filter a lead list by label.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Show the label picker only when the list has labels, and filter to the chosen one.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
Picking a label leaves only its leads; «كل الليبلز» restores all rows.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

## S-PIPE-09 — Campaign leads tab

- Area: S-PIPE — Seller pipeline
- Roles: S
- Existing coverage snapshot: uncovered

### S-PIPE-09.R1 — Campaign leads tab

**Priority:** To be tested (uncovered)  
**Roles:** S

**Requirement**  
List the seller's leads that carry any campaign-kind label, showing which campaign.

**Acceptance condition**  
A lead labelled to a campaign appears in the tab without an open batch.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Campaign leads tab.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: List the seller's leads that carry any campaign-kind label, showing which campaign.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
A lead labelled to a campaign appears in the tab without an open batch.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

## S-PIPE-10 — Future interest tab

- Area: S-PIPE — Seller pipeline
- Roles: S
- Existing coverage snapshot: partial

### S-PIPE-10.R1 — Future interest tab

**Priority:** Regression/coverage validation  
**Roles:** S

**Requirement**  
Open the tab without an error card and list only the seller's future-interest leads.

**Acceptance condition**  
The tab shows its empty state or its rows, never an error.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Future interest tab.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Open the tab without an error card and list only the seller's future-interest leads.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
The tab shows its empty state or its rows, never an error.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

### S-PIPE-10.R2 — Future interest tab

**Priority:** Regression/coverage validation  
**Roles:** S

**Requirement**  
Save a note on a future-interest lead and keep it after a reload.

**Acceptance condition**  
The note typed in the row is there when the tab is reopened.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Future interest tab.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Save a note on a future-interest lead and keep it after a reload.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
The note typed in the row is there when the tab is reopened.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

## S-PIPE-11 — Follow-up tab

- Area: S-PIPE — Seller pipeline
- Roles: S
- Existing coverage snapshot: partial

### S-PIPE-11.R1 — Follow-up tab

**Priority:** Regression/coverage validation  
**Roles:** S

**Requirement**  
List the seller's leads whose result is interested, ordered by callback time.

**Acceptance condition**  
A lead saved as interested with a callback appears in the tab in time order.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Follow-up tab.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: List the seller's leads whose result is interested, ordered by callback time.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
A lead saved as interested with a callback appears in the tab in time order.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

### S-PIPE-11.R2 — Follow-up tab

**Priority:** Regression/coverage validation  
**Roles:** S

**Requirement**  
Open without an error card when the seller has no follow-ups.

**Acceptance condition**  
An empty account shows the empty message, not an error.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Follow-up tab.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Open without an error card when the seller has no follow-ups.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
An empty account shows the empty message, not an error.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

## S-PIPE-12 — Meeting tab

- Area: S-PIPE — Seller pipeline
- Roles: S
- Existing coverage snapshot: partial

### S-PIPE-12.R1 — Meeting tab

**Priority:** Regression/coverage validation  
**Roles:** S

**Requirement**  
List only the seller's meeting-committed leads, ordered by the meeting time, unknown times last.

**Acceptance condition**  
A meeting lead appears once, in time order.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Meeting tab.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: List only the seller's meeting-committed leads, ordered by the meeting time, unknown times last.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
A meeting lead appears once, in time order.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

## S-PIPE-13 — Held-meetings tab

- Area: S-PIPE — Seller pipeline
- Roles: S
- Existing coverage snapshot: uncovered

### S-PIPE-13.R1 — Held-meetings tab

**Priority:** To be tested (uncovered)  
**Roles:** S

**Requirement**  
List the seller's meetings with held = true, newest first, one row per lead.

**Acceptance condition**  
A meeting marked held shows in the tab with its details and result.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Held-meetings tab.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: List the seller's meetings with held = true, newest first, one row per lead.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
A meeting marked held shows in the tab with its details and result.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

## S-PIPE-14 — Add a client from the pipeline

- Area: S-PIPE — Seller pipeline
- Roles: S, T, H, O
- Existing coverage snapshot: covered

### S-PIPE-14.R1 — Add a client from the pipeline

**Priority:** Regression/coverage validation  
**Roles:** S, T, H, O

**Requirement**  
Create a lead from the popup with name and phone required, and put it in the list at once.

**Acceptance condition**  
The new lead's row is visible without a reload and its panel opens.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Add a client from the pipeline.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Create a lead from the popup with name and phone required, and put it in the list at once.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
The new lead's row is visible without a reload and its panel opens.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

### S-PIPE-14.R2 — Add a client from the pipeline

**Priority:** Regression/coverage validation  
**Roles:** S, T, H, O

**Requirement**  
Refuse a phone that already exists and say «موجود بالفعل».

**Acceptance condition**  
Re-adding the same phone keeps the popup open with that message and creates nothing.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Add a client from the pipeline.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Refuse a phone that already exists and say «موجود بالفعل».
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
Re-adding the same phone keeps the popup open with that message and creates nothing.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

## S-LEAD-01 — Open and collapse the lead panel

- Area: S-LEAD — Lead panel and results
- Roles: S
- Existing coverage snapshot: covered

### S-LEAD-01.R1 — Open and collapse the lead panel

**Priority:** Regression/coverage validation  
**Roles:** S

**Requirement**  
Open one panel at a time and paint the boxes for the lead's stored result.

**Acceptance condition**  
Opening a second lead closes the first and shows the second's own fields.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Open and collapse the lead panel.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Open one panel at a time and paint the boxes for the lead's stored result.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
Opening a second lead closes the first and shows the second's own fields.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

## S-LEAD-02 — Result: جديد

- Area: S-LEAD — Lead panel and results
- Roles: S
- Existing coverage snapshot: covered

### S-LEAD-02.R1 — Result: جديد

**Priority:** Regression/coverage validation  
**Roles:** S

**Requirement**  
Show only the note box and the DND tick for «جديد».

**Acceptance condition**  
Budget, payment, type, area, CIL, callback and meeting boxes are hidden.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Result: جديد.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Show only the note box and the DND tick for «جديد».
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
Budget, payment, type, area, CIL, callback and meeting boxes are hidden.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

## S-LEAD-03 — Result: مش مهتم

- Area: S-LEAD — Lead panel and results
- Roles: S
- Existing coverage snapshot: partial

### S-LEAD-03.R1 — Result: مش مهتم

**Priority:** Regression/coverage validation  
**Roles:** S

**Requirement**  
Show the note box only, and set is_dnc with the status name as the reason on save.

**Acceptance condition**  
After saving, the row carries the DND chip and the lead is excluded from pulls.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Result: مش مهتم.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Show the note box only, and set is_dnc with the status name as the reason on save.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
After saving, the row carries the DND chip and the lead is excluded from pulls.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

## S-LEAD-04 — Result: مهتم ومتابعة (follow-up)

- Area: S-LEAD — Lead panel and results
- Roles: S
- Existing coverage snapshot: covered

### S-LEAD-04.R1 — Result: مهتم ومتابعة (follow-up)

**Priority:** Regression/coverage validation  
**Roles:** S

**Requirement**  
Show budget, payment, type, area, CIL, note and the next-call time for this result.

**Acceptance condition**  
Exactly those boxes are visible and no meeting or resale box is.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Result: مهتم ومتابعة (follow-up).
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Show budget, payment, type, area, CIL, note and the next-call time for this result.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
Exactly those boxes are visible and no meeting or resale box is.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

### S-LEAD-04.R2 — Result: مهتم ومتابعة (follow-up)

**Priority:** Regression/coverage validation  
**Roles:** S

**Requirement**  
Refuse the save when the next-call time is empty.

**Acceptance condition**  
«حدد معاد المكالمة الجاية الأول» shows and nothing is written.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Result: مهتم ومتابعة (follow-up).
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Refuse the save when the next-call time is empty.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
«حدد معاد المكالمة الجاية الأول» shows and nothing is written.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

## S-LEAD-05 — Result: الالتزام بالميتنج

- Area: S-LEAD — Lead panel and results
- Roles: S
- Existing coverage snapshot: covered

### S-LEAD-05.R1 — Result: الالتزام بالميتنج

**Priority:** Regression/coverage validation  
**Roles:** S

**Requirement**  
Require the meeting time and create the meeting row in the same save.

**Acceptance condition**  
The meeting shows on the calendar at that time and the lead is in the meeting tab.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Result: الالتزام بالميتنج.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Require the meeting time and create the meeting row in the same save.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
The meeting shows on the calendar at that time and the lead is in the meeting tab.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

### S-LEAD-05.R2 — Result: الالتزام بالميتنج

**Priority:** Regression/coverage validation  
**Roles:** S

**Requirement**  
Keep the meeting details box visible for a held meeting.

**Acceptance condition**  
After «الميتنج تم» the box stays and its fields become editable.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Result: الالتزام بالميتنج.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Keep the meeting details box visible for a held meeting.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
After «الميتنج تم» the box stays and its fields become editable.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

## S-LEAD-06 — Result: اهتمام مستقبلي

- Area: S-LEAD — Lead panel and results
- Roles: S
- Existing coverage snapshot: covered

### S-LEAD-06.R1 — Result: اهتمام مستقبلي

**Priority:** Regression/coverage validation  
**Roles:** S

**Requirement**  
Show the note box only and keep the lead reachable with no open batch.

**Acceptance condition**  
The lead appears in «اهتمام مستقبلي» after saving.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Result: اهتمام مستقبلي.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Show the note box only and keep the lead reachable with no open batch.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
The lead appears in «اهتمام مستقبلي» after saving.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

## S-LEAD-07 — Result: ريسيل

- Area: S-LEAD — Lead panel and results
- Roles: S, T, H, O
- Existing coverage snapshot: partial

### S-LEAD-07.R1 — Result: ريسيل

**Priority:** Regression/coverage validation  
**Roles:** S, T, H, O

**Requirement**  
Show the «حط وحدة جديدة» button for this result and open the unit form after saving.

**Acceptance condition**  
Saving with this result opens the resale form with the lead attached.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Result: ريسيل.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Show the «حط وحدة جديدة» button for this result and open the unit form after saving.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
Saving with this result opens the resale form with the lead attached.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

## S-LEAD-08 — Result: رقم غلط

- Area: S-LEAD — Lead panel and results
- Roles: S
- Existing coverage snapshot: covered

### S-LEAD-08.R1 — Result: رقم غلط

**Priority:** Regression/coverage validation  
**Roles:** S

**Requirement**  
Show the note box only for «رقم غلط».

**Acceptance condition**  
No rich box, callback or meeting box is visible.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Result: رقم غلط.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Show the note box only for «رقم غلط».
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
No rich box, callback or meeting box is visible.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

## S-LEAD-09 — Result: بروكر

- Area: S-LEAD — Lead panel and results
- Roles: S
- Existing coverage snapshot: uncovered

### S-LEAD-09.R1 — Result: بروكر

**Priority:** To be tested (uncovered)  
**Roles:** S

**Requirement**  
Offer «بروكر» in the result picker and set DND with the status name as the reason on save.

**Acceptance condition**  
A broker lead shows the DND chip and leaves the pool.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Result: بروكر.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Offer «بروكر» in the result picker and set DND with the status name as the reason on save.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
A broker lead shows the DND chip and leaves the pool.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

## S-LEAD-10 — Save a result in one transaction

- Area: S-LEAD — Lead panel and results
- Roles: S
- Existing coverage snapshot: covered

### S-LEAD-10.R1 — Save a result in one transaction

**Priority:** Regression/coverage validation  
**Roles:** S

**Requirement**  
Write status, attempt and meeting atomically; a failure writes nothing.

**Acceptance condition**  
A failed save leaves the panel open with an error and no half state.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Save a result in one transaction.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Write status, attempt and meeting atomically; a failure writes nothing.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
A failed save leaves the panel open with an error and no half state.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

### S-LEAD-10.R2 — Save a result in one transaction

**Priority:** Regression/coverage validation  
**Roles:** S

**Requirement**  
Close the panel and toast «اتسجل» after a successful save.

**Acceptance condition**  
The panel is gone and the row shows the new status.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Save a result in one transaction.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Close the panel and toast «اتسجل» after a successful save.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
The panel is gone and the row shows the new status.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

## S-LEAD-11 — Budget, payment and down-payment fields

- Area: S-LEAD — Lead panel and results
- Roles: S
- Existing coverage snapshot: partial

### S-LEAD-11.R1 — Budget, payment and down-payment fields

**Priority:** Regression/coverage validation  
**Roles:** S

**Requirement**  
Show the down-payment picker only for تقسيط, and its free-text box only for «أخرى».

**Acceptance condition**  
Switching payment to cash hides and clears the down payment.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Budget, payment and down-payment fields.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Show the down-payment picker only for تقسيط, and its free-text box only for «أخرى».
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
Switching payment to cash hides and clears the down payment.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

### S-LEAD-11.R2 — Budget, payment and down-payment fields

**Priority:** Regression/coverage validation  
**Roles:** S

**Requirement**  
Store and repaint the chosen band, payment and down payment.

**Acceptance condition**  
Reopening the lead shows the same values.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Budget, payment and down-payment fields.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Store and repaint the chosen band, payment and down payment.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
Reopening the lead shows the same values.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

## S-LEAD-12 — CIL question, mail text and proof

- Area: S-LEAD — Lead panel and results
- Roles: S
- Existing coverage snapshot: uncovered

### S-LEAD-12.R1 — CIL question, mail text and proof

**Priority:** To be tested (uncovered)  
**Roles:** S

**Requirement**  
Record the yes/no answer per lead and keep it after a reload.

**Acceptance condition**  
Reopening the lead shows the same answer selected.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: CIL question, mail text and proof.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Record the yes/no answer per lead and keep it after a reload.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
Reopening the lead shows the same answer selected.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

### S-LEAD-12.R2 — CIL question, mail text and proof

**Priority:** To be tested (uncovered)  
**Roles:** S

**Requirement**  
On yes, offer the prefilled CIL mail, a photo and a sent button, and mark the row chip once sent.

**Acceptance condition**  
After «CIL اتبعت» the row shows a marked CIL chip and the photo thumbnail opens.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: CIL question, mail text and proof.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: On yes, offer the prefilled CIL mail, a photo and a sent button, and mark the row chip once sent.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
After «CIL اتبعت» the row shows a marked CIL chip and the photo thumbnail opens.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

## S-LEAD-13 — Call history

- Area: S-LEAD — Lead panel and results
- Roles: S
- Existing coverage snapshot: uncovered

### S-LEAD-13.R1 — Call history

**Priority:** To be tested (uncovered)  
**Roles:** S

**Requirement**  
List the lead's attempts newest first and exclude voided attempts from both list and count.

**Acceptance condition**  
An undone «مردش» is absent from the list and from the count.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Call history.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: List the lead's attempts newest first and exclude voided attempts from both list and count.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
An undone «مردش» is absent from the list and from the count.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

## S-LEAD-14 — Do Not Call from the panel

- Area: S-LEAD — Lead panel and results
- Roles: S
- Existing coverage snapshot: covered

### S-LEAD-14.R1 — Do Not Call from the panel

**Priority:** Regression/coverage validation  
**Roles:** S

**Requirement**  
Save the DND change immediately and revert the tick if the save fails.

**Acceptance condition**  
Ticking shows «اتسجل: DND» and the row chip; unticking removes both.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Do Not Call from the panel.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Save the DND change immediately and revert the tick if the save fails.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
Ticking shows «اتسجل: DND» and the row chip; unticking removes both.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

### S-LEAD-14.R2 — Do Not Call from the panel

**Priority:** Regression/coverage validation  
**Roles:** S

**Requirement**  
Keep the lead out of future pulls while it is blocked.

**Acceptance condition**  
A blocked lead is never handed to a seller.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Do Not Call from the panel.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Keep the lead out of future pulls while it is blocked.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
A blocked lead is never handed to a seller.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

## S-LEAD-15 — Call button

- Area: S-LEAD — Lead panel and results
- Roles: S
- Existing coverage snapshot: uncovered

### S-LEAD-15.R1 — Call button

**Priority:** To be tested (uncovered)  
**Roles:** S

**Requirement**  
Open a tel: link with the lead's +20 number.

**Acceptance condition**  
Pressing the button starts a call to that number on a phone.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Call button.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Open a tel: link with the lead's +20 number.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
Pressing the button starts a call to that number on a phone.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

### S-LEAD-15.R2 — Call button

**Priority:** To be tested (uncovered)  
**Roles:** S

**Requirement**  
Record the channel as call when the button is used.

**Acceptance condition**  
The saved attempt carries channel = call.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Call button.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Record the channel as call when the button is used.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
The saved attempt carries channel = call.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

## S-LEAD-16 — WhatsApp button

- Area: S-LEAD — Lead panel and results
- Roles: S
- Existing coverage snapshot: uncovered

### S-LEAD-16.R1 — WhatsApp button

**Priority:** To be tested (uncovered)  
**Roles:** S

**Requirement**  
Open wa.me for the lead's number in a new tab.

**Acceptance condition**  
WhatsApp opens on that contact.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: WhatsApp button.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Open wa.me for the lead's number in a new tab.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
WhatsApp opens on that contact.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

### S-LEAD-16.R2 — WhatsApp button

**Priority:** To be tested (uncovered)  
**Roles:** S

**Requirement**  
Record the channel as whatsapp when the button is used.

**Acceptance condition**  
The saved attempt carries channel = whatsapp.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: WhatsApp button.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Record the channel as whatsapp when the button is used.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
The saved attempt carries channel = whatsapp.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

## S-LEAD-17 — Meeting details

- Area: S-LEAD — Lead panel and results
- Roles: S
- Existing coverage snapshot: uncovered

### S-LEAD-17.R1 — Meeting details

**Priority:** To be tested (uncovered)  
**Roles:** S

**Requirement**  
Keep the detail fields locked until «الميتنج تم» is ticked.

**Acceptance condition**  
Before the tick the fields are hidden with the locked message; after it they open.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Meeting details.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Keep the detail fields locked until «الميتنج تم» is ticked.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
Before the tick the fields are hidden with the locked message; after it they open.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

### S-LEAD-17.R2 — Meeting details

**Priority:** To be tested (uncovered)  
**Roles:** S

**Requirement**  
Save the details onto the meeting and show them in the calendar day list.

**Acceptance condition**  
A saved feedback line appears in the day's event summary.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Meeting details.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Save the details onto the meeting and show them in the calendar day list.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
A saved feedback line appears in the day's event summary.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

## S-LEAD-18 — Roleplay on a follow-up

- Area: S-LEAD — Lead panel and results
- Roles: S, T, H, O
- Existing coverage snapshot: uncovered

### S-LEAD-18.R1 — Roleplay on a follow-up

**Priority:** To be tested (uncovered)  
**Roles:** S, T, H, O

**Requirement**  
Save a developer roleplay per lead and author, and a shared one naming the other agent.

**Acceptance condition**  
The other agent sees the shared roleplay under «رول بلاي مشترك معاك».

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Roleplay on a follow-up.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Save a developer roleplay per lead and author, and a shared one naming the other agent.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
The other agent sees the shared roleplay under «رول بلاي مشترك معاك».

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

### S-LEAD-18.R2 — Roleplay on a follow-up

**Priority:** To be tested (uncovered)  
**Roles:** S, T, H, O

**Requirement**  
Let the author or a manager delete a roleplay, leaving the lead and the other roleplays untouched.

**Acceptance condition**  
After delete the item is gone for both sides and the lead is unchanged.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Roleplay on a follow-up.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Let the author or a manager delete a roleplay, leaving the lead and the other roleplays untouched.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
After delete the item is gone for both sides and the lead is unchanged.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

## S-LEAD-19 — Labels on a lead (managers only)

- Area: S-LEAD — Lead panel and results
- Roles: T, H, O
- Existing coverage snapshot: uncovered

### S-LEAD-19.R1 — Labels on a lead (managers only)

**Priority:** To be tested (uncovered)  
**Roles:** T, H, O

**Requirement**  
Let a boss add and remove labels on any visible lead and repaint its chips.

**Acceptance condition**  
The new chips show on the row without a reload.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Labels on a lead (managers only).
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Let a boss add and remove labels on any visible lead and repaint its chips.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
The new chips show on the row without a reload.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

### S-LEAD-19.R2 — Labels on a lead (managers only)

**Priority:** To be tested (uncovered)  
**Roles:** T, H, O

**Requirement**  
Refuse label editing for a seller with «تعديل ليبلز الليد لصاحب الشركة والتيم ليدر بس».

**Acceptance condition**  
A seller sees no add button and the refusal if forced.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Labels on a lead (managers only).
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Refuse label editing for a seller with «تعديل ليبلز الليد لصاحب الشركة والتيم ليدر بس».
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
A seller sees no add button and the refusal if forced.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

