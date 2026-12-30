# H7 — Lead intake and distribution

Getting leads in and handing them to sellers.

- Sub-features: 6
- Requirement cases: 10
- Source build: 20261230-0605

## O-IMPORT-01 — Import list details

- Area: O-IMPORT — Import and add client
- Roles: O
- Existing coverage snapshot: uncovered

### O-IMPORT-01.R1 — Import list details

**Priority:** To be tested (uncovered)  
**Roles:** O

**Requirement**  
Save a list with name, vendor, optional price and kind, and attach the chosen labels to its leads.

**Acceptance condition**  
Imported leads show the list's labels.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Import list details.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Save a list with name, vendor, optional price and kind, and attach the chosen labels to its leads.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
Imported leads show the list's labels.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

### O-IMPORT-01.R2 — Import list details

**Priority:** To be tested (uncovered)  
**Roles:** O

**Requirement**  
Let a new label be created from the import form without leaving it.

**Acceptance condition**  
A label created there is ticked and applied to this import.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Import list details.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Let a new label be created from the import form without leaving it.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
A label created there is ticked and applied to this import.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

## O-IMPORT-02 — Excel or CSV upload with column mapping

- Area: O-IMPORT — Import and add client
- Roles: O
- Existing coverage snapshot: uncovered

### O-IMPORT-02.R1 — Excel or CSV upload with column mapping

**Priority:** To be tested (uncovered)  
**Roles:** O

**Requirement**  
Read xlsx, xls and csv, offer the sheets, and map every column to a field or to Ignore.

**Acceptance condition**  
A three-column sheet maps to name, phone and project and imports those only.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Excel or CSV upload with column mapping.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Read xlsx, xls and csv, offer the sheets, and map every column to a field or to Ignore.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
A three-column sheet maps to name, phone and project and imports those only.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

### O-IMPORT-02.R2 — Excel or CSV upload with column mapping

**Priority:** To be tested (uncovered)  
**Roles:** O

**Requirement**  
Refuse an import with no phone column mapped.

**Acceptance condition**  
«ظبط عمود الموبايل الأول» shows and nothing is written.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Excel or CSV upload with column mapping.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Refuse an import with no phone column mapped.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
«ظبط عمود الموبايل الأول» shows and nothing is written.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

## O-IMPORT-03 — Paste rows and drop duplicates

- Area: O-IMPORT — Import and add client
- Roles: O
- Existing coverage snapshot: uncovered

### O-IMPORT-03.R1 — Paste rows and drop duplicates

**Priority:** To be tested (uncovered)  
**Roles:** O

**Requirement**  
Accept pasted lines with comma-separated fields and import them under the same rules.

**Acceptance condition**  
A pasted row becomes a lead with its mapped fields.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Paste rows and drop duplicates.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Accept pasted lines with comma-separated fields and import them under the same rules.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
A pasted row becomes a lead with its mapped fields.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

### O-IMPORT-03.R2 — Paste rows and drop duplicates

**Priority:** To be tested (uncovered)  
**Roles:** O

**Requirement**  
Skip phones already in the database or on the suppression list and report the counts.

**Acceptance condition**  
Re-importing the same file adds nothing and says so.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Paste rows and drop duplicates.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Skip phones already in the database or on the suppression list and report the counts.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
Re-importing the same file adds nothing and says so.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

## O-IMPORT-04 — Owner adds a client by hand

- Area: O-IMPORT — Import and add client
- Roles: O
- Existing coverage snapshot: uncovered

### O-IMPORT-04.R1 — Owner adds a client by hand

**Priority:** To be tested (uncovered)  
**Roles:** O

**Requirement**  
Create a lead with an assigned seller and labels from the owner form.

**Acceptance condition**  
The lead shows in the chosen seller's pipeline immediately.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Owner adds a client by hand.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Create a lead with an assigned seller and labels from the owner form.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
The lead shows in the chosen seller's pipeline immediately.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

## O-DIST-01 — Pick leads to distribute

- Area: O-DIST — Distribution
- Roles: O
- Existing coverage snapshot: uncovered

### O-DIST-01.R1 — Pick leads to distribute

**Priority:** To be tested (uncovered)  
**Roles:** O

**Requirement**  
List unassigned leads in buckets with a count per bucket and select all or some.

**Acceptance condition**  
The selected count equals the ticks; «اختار الكل» ticks the visible bucket.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Pick leads to distribute.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: List unassigned leads in buckets with a count per bucket and select all or some.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
The selected count equals the ticks; «اختار الكل» ticks the visible bucket.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

## O-DIST-02 — Route to a seller or return to the pool

- Area: O-DIST — Distribution
- Roles: O
- Existing coverage snapshot: uncovered

### O-DIST-02.R1 — Route to a seller or return to the pool

**Priority:** To be tested (uncovered)  
**Roles:** O

**Requirement**  
Assign the selected leads to the chosen seller in one action.

**Acceptance condition**  
The seller sees them at their next load and the unassigned count drops.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Route to a seller or return to the pool.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Assign the selected leads to the chosen seller in one action.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
The seller sees them at their next load and the unassigned count drops.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

### O-DIST-02.R2 — Route to a seller or return to the pool

**Priority:** To be tested (uncovered)  
**Roles:** O

**Requirement**  
Return selected leads to the pool, clearing the owner and notifying the previous seller.

**Acceptance condition**  
A returned lead shows as unassigned and the seller gets the «ليد اتسحب منك» notification.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Route to a seller or return to the pool.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Return selected leads to the pool, clearing the owner and notifying the previous seller.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
A returned lead shows as unassigned and the seller gets the «ليد اتسحب منك» notification.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

