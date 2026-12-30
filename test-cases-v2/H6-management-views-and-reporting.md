# H6 — Management views and reporting

The pipeline, the numbers and the data table for managers.

- Sub-features: 14
- Requirement cases: 23
- Source build: 20261230-0605

## O-PIPE-01 — Batch screen for managers

- Area: O-PIPE — Pipeline screens for managers
- Roles: T, H, O
- Existing coverage snapshot: uncovered

### O-PIPE-01.R1 — Batch screen for managers

**Priority:** To be tested (uncovered)  
**Roles:** T, H, O

**Requirement**  
List the batches in scope (team for a team lead, company for head of sales and owner) with size and state.

**Acceptance condition**  
A new pull appears with its size and its seller.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Batch screen for managers.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: List the batches in scope (team for a team lead, company for head of sales and owner) with size and state.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
A new pull appears with its size and its seller.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

## O-PIPE-02 — Follow-up screen for managers

- Area: O-PIPE — Pipeline screens for managers
- Roles: T, H, O
- Existing coverage snapshot: uncovered

### O-PIPE-02.R1 — Follow-up screen for managers

**Priority:** To be tested (uncovered)  
**Roles:** T, H, O

**Requirement**  
List interested leads in scope with callback time, seller and a late flag.

**Acceptance condition**  
A callback in the past shows as late.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Follow-up screen for managers.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: List interested leads in scope with callback time, seller and a late flag.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
A callback in the past shows as late.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

## O-PIPE-03 — Meeting screen for managers

- Area: O-PIPE — Pipeline screens for managers
- Roles: T, H, O
- Existing coverage snapshot: uncovered

### O-PIPE-03.R1 — Meeting screen for managers

**Priority:** To be tested (uncovered)  
**Roles:** T, H, O

**Requirement**  
List meetings in scope with time, seller and held state.

**Acceptance condition**  
A held meeting is marked and a past unheld one shows as late.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Meeting screen for managers.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: List meetings in scope with time, seller and held state.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
A held meeting is marked and a past unheld one shows as late.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

## O-PIPE-04 — Held-meetings screen for managers

- Area: O-PIPE — Pipeline screens for managers
- Roles: T, H, O
- Existing coverage snapshot: uncovered

### O-PIPE-04.R1 — Held-meetings screen for managers

**Priority:** To be tested (uncovered)  
**Roles:** T, H, O

**Requirement**  
List held meetings in scope newest first with the seller and details.

**Acceptance condition**  
A newly held meeting appears at the top for the manager.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Held-meetings screen for managers.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: List held meetings in scope newest first with the seller and details.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
A newly held meeting appears at the top for the manager.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

## O-PIPE-05 — Campaign screen for managers

- Area: O-PIPE — Pipeline screens for managers
- Roles: T, H, O
- Existing coverage snapshot: uncovered

### O-PIPE-05.R1 — Campaign screen for managers

**Priority:** To be tested (uncovered)  
**Roles:** T, H, O

**Requirement**  
Upload or paste a campaign list into a new or existing campaign label, dropping duplicates and blocked numbers.

**Acceptance condition**  
A pasted list creates leads under that campaign and reports what was dropped.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Campaign screen for managers.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Upload or paste a campaign list into a new or existing campaign label, dropping duplicates and blocked numbers.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
A pasted list creates leads under that campaign and reports what was dropped.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

### O-PIPE-05.R2 — Campaign screen for managers

**Priority:** To be tested (uncovered)  
**Roles:** T, H, O

**Requirement**  
Turn automatic routing on for a campaign and route new leads to its sellers.

**Acceptance condition**  
With auto on, a new campaign lead is assigned to a seller without a manual step.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Campaign screen for managers.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Turn automatic routing on for a campaign and route new leads to its sellers.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
With auto on, a new campaign lead is assigned to a seller without a manual step.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

## O-PIPE-06 — Future-interest screen for managers

- Area: O-PIPE — Pipeline screens for managers
- Roles: T, H, O
- Existing coverage snapshot: uncovered

### O-PIPE-06.R1 — Future-interest screen for managers

**Priority:** To be tested (uncovered)  
**Roles:** T, H, O

**Requirement**  
List future-interest leads in scope and let a manager change their status, date and note.

**Acceptance condition**  
A lead moved to interested appears in the seller's follow-up tab.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Future-interest screen for managers.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: List future-interest leads in scope and let a manager change their status, date and note.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
A lead moved to interested appears in the seller's follow-up tab.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

## O-OVER-01 — Overview screen

- Area: O-OVER — Owner overview
- Roles: O
- Existing coverage snapshot: uncovered

### O-OVER-01.R1 — Overview screen

**Priority:** To be tested (uncovered)  
**Roles:** O

**Requirement**  
Show pool count, weekly attempts, qualified count and weekly meetings.

**Acceptance condition**  
The pool count equals the unassigned, non-blocked leads.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Overview screen.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Show pool count, weekly attempts, qualified count and weekly meetings.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
The pool count equals the unassigned, non-blocked leads.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

### O-OVER-01.R2 — Overview screen

**Priority:** To be tested (uncovered)  
**Roles:** O

**Requirement**  
List the five newest leads with a way into the data screen.

**Acceptance condition**  
The list matches the newest leads by entry time.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Overview screen.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: List the five newest leads with a way into the data screen.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
The list matches the newest leads by entry time.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

## O-KPI-01 — KPI range and seller filter

- Area: O-KPI — KPI
- Roles: H, O
- Existing coverage snapshot: uncovered

### O-KPI-01.R1 — KPI range and seller filter

**Priority:** To be tested (uncovered)  
**Roles:** H, O

**Requirement**  
Filter by today, 7 days, 30 days or a custom from/to range, inclusive of both days.

**Acceptance condition**  
A one-day range counts only that day's batches and calls.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: KPI range and seller filter.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Filter by today, 7 days, 30 days or a custom from/to range, inclusive of both days.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
A one-day range counts only that day's batches and calls.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

### O-KPI-01.R2 — KPI range and seller filter

**Priority:** To be tested (uncovered)  
**Roles:** H, O

**Requirement**  
Count a lead once even when it was pulled more than once.

**Acceptance condition**  
Two batches holding the same lead add one to the lead total, not two.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: KPI range and seller filter.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Count a lead once even when it was pulled more than once.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
Two batches holding the same lead add one to the lead total, not two.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

## O-KPI-02 — Per-seller KPI table

- Area: O-KPI — KPI
- Roles: H, O
- Existing coverage snapshot: uncovered

### O-KPI-02.R1 — Per-seller KPI table

**Priority:** To be tested (uncovered)  
**Roles:** H, O

**Requirement**  
Show batches, distinct leads, answered, follow-ups and meetings per seller and in total.

**Acceptance condition**  
The total row equals the sum of the rows.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Per-seller KPI table.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Show batches, distinct leads, answered, follow-ups and meetings per seller and in total.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
The total row equals the sum of the rows.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

### O-KPI-02.R2 — Per-seller KPI table

**Priority:** To be tested (uncovered)  
**Roles:** H, O

**Requirement**  
Leave voided attempts out of every count.

**Acceptance condition**  
An undone «مردش» does not raise the answered or calls figure.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Per-seller KPI table.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Leave voided attempts out of every count.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
An undone «مردش» does not raise the answered or calls figure.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

## O-DATA-01 — Data table with database filters

- Area: O-DATA — Data table and CSV
- Roles: H, O
- Existing coverage snapshot: uncovered

### O-DATA-01.R1 — Data table with database filters

**Priority:** To be tested (uncovered)  
**Roles:** H, O

**Requirement**  
Apply every visible filter in the query and report the true result count.

**Acceptance condition**  
A seller filter leaves only that seller's leads and the count agrees.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Data table with database filters.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Apply every visible filter in the query and report the true result count.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
A seller filter leaves only that seller's leads and the count agrees.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

### O-DATA-01.R2 — Data table with database filters

**Priority:** To be tested (uncovered)  
**Roles:** H, O

**Requirement**  
Combine filters rather than replacing one with another.

**Acceptance condition**  
Seller plus DND shows only that seller's blocked leads.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Data table with database filters.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Combine filters rather than replacing one with another.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
Seller plus DND shows only that seller's blocked leads.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

## O-DATA-02 — Saved filters

- Area: O-DATA — Data table and CSV
- Roles: H, O
- Existing coverage snapshot: uncovered

### O-DATA-02.R1 — Saved filters

**Priority:** To be tested (uncovered)  
**Roles:** H, O

**Requirement**  
Save the current filter set with a name and reapply it exactly.

**Acceptance condition**  
Applying a saved set restores the same rows as when it was saved.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Saved filters.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Save the current filter set with a name and reapply it exactly.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
Applying a saved set restores the same rows as when it was saved.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

### O-DATA-02.R2 — Saved filters

**Priority:** To be tested (uncovered)  
**Roles:** H, O

**Requirement**  
Clear all filters in one press.

**Acceptance condition**  
«مسح الفلاتر» returns the unfiltered table.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Saved filters.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Clear all filters in one press.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
«مسح الفلاتر» returns the unfiltered table.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

## O-DATA-03 — Columns, sorting and paging

- Area: O-DATA — Data table and CSV
- Roles: H, O
- Existing coverage snapshot: uncovered

### O-DATA-03.R1 — Columns, sorting and paging

**Priority:** To be tested (uncovered)  
**Roles:** H, O

**Requirement**  
Sort by any sortable column in both directions and page without losing the sort.

**Acceptance condition**  
Sorting by last call then paging keeps the order.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Columns, sorting and paging.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Sort by any sortable column in both directions and page without losing the sort.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
Sorting by last call then paging keeps the order.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

### O-DATA-03.R2 — Columns, sorting and paging

**Priority:** To be tested (uncovered)  
**Roles:** H, O

**Requirement**  
Remember the chosen columns per user.

**Acceptance condition**  
A reload keeps the column set.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Columns, sorting and paging.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Remember the chosen columns per user.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
A reload keeps the column set.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

## O-DATA-04 — CSV export

- Area: O-DATA — Data table and CSV
- Roles: H, O
- Existing coverage snapshot: covered

### O-DATA-04.R1 — CSV export

**Priority:** Regression/coverage validation  
**Roles:** H, O

**Requirement**  
Export the current filter as crm-leads-YYYY-MM-DD.csv with a UTF-8 BOM and the Arabic header row.

**Acceptance condition**  
The file starts with EF BB BF and the header contains «العميل» and «التليفون».

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: CSV export.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Export the current filter as crm-leads-YYYY-MM-DD.csv with a UTF-8 BOM and the Arabic header row.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
The file starts with EF BB BF and the header contains «العميل» and «التليفون».

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

### O-DATA-04.R2 — CSV export

**Priority:** Regression/coverage validation  
**Roles:** H, O

**Requirement**  
Neutralise any cell that starts with = + - @ or a tab, except plain numbers.

**Acceptance condition**  
A name beginning with = is written so it cannot run as a formula.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: CSV export.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Neutralise any cell that starts with = + - @ or a tab, except plain numbers.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
A name beginning with = is written so it cannot run as a formula.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

### O-DATA-04.R3 — CSV export

**Priority:** Regression/coverage validation  
**Roles:** H, O

**Requirement**  
Leave voided attempts out of the exported counts.

**Acceptance condition**  
The attempts column matches the panel's count.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: CSV export.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Leave voided attempts out of the exported counts.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
The attempts column matches the panel's count.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

## O-DATA-05 — Label a lead from the data table

- Area: O-DATA — Data table and CSV
- Roles: H, O
- Existing coverage snapshot: uncovered

### O-DATA-05.R1 — Label a lead from the data table

**Priority:** To be tested (uncovered)  
**Roles:** H, O

**Requirement**  
Add a label to a lead from the data row and repaint the row.

**Acceptance condition**  
The chosen label appears on the row without a reload.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Label a lead from the data table.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Add a label to a lead from the data row and repaint the row.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
The chosen label appears on the row without a reload.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

