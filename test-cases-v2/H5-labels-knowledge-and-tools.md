# H5 — Labels, knowledge and tools

Tagging leads, the project reference, the ROI calculator.

- Sub-features: 7
- Requirement cases: 11
- Source build: 20261230-0605

## S-TOOLS-01 — ROI calculator

- Area: S-TOOLS — Tools
- Roles: S, T, H, O
- Existing coverage snapshot: partial

### S-TOOLS-01.R1 — ROI calculator

**Priority:** Regression/coverage validation  
**Roles:** S, T, H, O

**Requirement**  
Compute year value, year ROI, cumulative ROI and average yearly ROI by the formula shown on the screen.

**Acceptance condition**  
3 years, 10% growth and 10,000,000 paid give 13,310,000 at the end and 33.1% cumulative.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: ROI calculator.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Compute year value, year ROI, cumulative ROI and average yearly ROI by the formula shown on the screen.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
3 years, 10% growth and 10,000,000 paid give 13,310,000 at the end and 33.1% cumulative.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

### S-TOOLS-01.R2 — ROI calculator

**Priority:** Regression/coverage validation  
**Roles:** S, T, H, O

**Requirement**  
Let each year take its own rate and keep the whole sheet per user on the device.

**Acceptance condition**  
Changing year 2's rate changes only that year and the total; a reload restores it.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: ROI calculator.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Let each year take its own rate and keep the whole sheet per user on the device.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
Changing year 2's rate changes only that year and the total; a reload restores it.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

## S-KNOW-01 — Knowledge map

- Area: S-KNOW — Knowledge
- Roles: S, T, H, O
- Existing coverage snapshot: uncovered

### S-KNOW-01.R1 — Knowledge map

**Priority:** To be tested (uncovered)  
**Roles:** S, T, H, O

**Requirement**  
Draw the areas and projects as pins inside Egypt and list them under the map.

**Acceptance condition**  
The map shows the pins and the caption counts them.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Knowledge map.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Draw the areas and projects as pins inside Egypt and list them under the map.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
The map shows the pins and the caption counts them.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

### S-KNOW-01.R2 — Knowledge map

**Priority:** To be tested (uncovered)  
**Roles:** S, T, H, O

**Requirement**  
Select an area or project from the list and move the map to it.

**Acceptance condition**  
Pressing a name centres the map on that pin.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Knowledge map.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Select an area or project from the list and move the map to it.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
Pressing a name centres the map on that pin.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

## S-KNOW-02 — Knowledge sections

- Area: S-KNOW — Knowledge
- Roles: S, T, H, O
- Existing coverage snapshot: uncovered

### S-KNOW-02.R1 — Knowledge sections

**Priority:** To be tested (uncovered)  
**Roles:** S, T, H, O

**Requirement**  
Open each knowledge section and its nested level without an error card.

**Acceptance condition**  
Every node in the tree shows a list or an honest empty state.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Knowledge sections.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Open each knowledge section and its nested level without an error card.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
Every node in the tree shows a list or an honest empty state.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

## S-KNOW-03 — Add a map point (managers)

- Area: S-KNOW — Knowledge
- Roles: T, H, O
- Existing coverage snapshot: uncovered

### S-KNOW-03.R1 — Add a map point (managers)

**Priority:** To be tested (uncovered)  
**Roles:** T, H, O

**Requirement**  
Let a manager add a knowledge point with name and coordinates, and refuse it to a seller.

**Acceptance condition**  
The point appears after saving; a seller has no add control.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Add a map point (managers).
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Let a manager add a knowledge point with name and coordinates, and refuse it to a seller.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
The point appears after saving; a seller has no add control.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

## S-LABEL-01 — Label management

- Area: S-LABEL — Labels
- Roles: T, H, O
- Existing coverage snapshot: uncovered

### S-LABEL-01.R1 — Label management

**Priority:** To be tested (uncovered)  
**Roles:** T, H, O

**Requirement**  
Create, rename and delete a label with its kind.

**Acceptance condition**  
A new label appears in every picker; a deleted one disappears from leads.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Label management.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Create, rename and delete a label with its kind.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
A new label appears in every picker; a deleted one disappears from leads.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

### S-LABEL-01.R2 — Label management

**Priority:** To be tested (uncovered)  
**Roles:** T, H, O

**Requirement**  
Show each label's lead count.

**Acceptance condition**  
The count matches the leads carrying it.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Label management.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Show each label's lead count.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
The count matches the leads carrying it.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

## S-LABEL-02 — Assign labels from the labels screen

- Area: S-LABEL — Labels
- Roles: T, H, O
- Existing coverage snapshot: uncovered

### S-LABEL-02.R1 — Assign labels from the labels screen

**Priority:** To be tested (uncovered)  
**Roles:** T, H, O

**Requirement**  
Add and remove a label on chosen leads and repaint their chips.

**Acceptance condition**  
The label's count changes by the number of leads changed.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Assign labels from the labels screen.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Add and remove a label on chosen leads and repaint their chips.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
The label's count changes by the number of leads changed.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

## S-LABEL-03 — Label distribution to sellers

- Area: S-LABEL — Labels
- Roles: T, H, O
- Existing coverage snapshot: uncovered

### S-LABEL-03.R1 — Label distribution to sellers

**Priority:** To be tested (uncovered)  
**Roles:** T, H, O

**Requirement**  
Save a share per seller for a label and route new leads by those shares.

**Acceptance condition**  
With 60/40, ten leads split six and four.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Label distribution to sellers.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Save a share per seller for a label and route new leads by those shares.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
With 60/40, ten leads split six and four.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

### S-LABEL-03.R2 — Label distribution to sellers

**Priority:** To be tested (uncovered)  
**Roles:** T, H, O

**Requirement**  
Refuse shares that do not add up, or renormalise them explicitly.

**Acceptance condition**  
A 100% total is required and the screen says so.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Label distribution to sellers.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Refuse shares that do not add up, or renormalise them explicitly.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
A 100% total is required and the screen says so.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

