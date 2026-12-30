# H8 — People and attendance

Accounts, roles, the org chart and the working day.

- Sub-features: 8
- Requirement cases: 13
- Source build: 20261230-0605

## O-USERS-01 — Users list and new user

- Area: O-USERS — Users and org chart
- Roles: O
- Existing coverage snapshot: uncovered

### O-USERS-01.R1 — Users list and new user

**Priority:** To be tested (uncovered)  
**Roles:** O

**Requirement**  
Create an account with a unique username, a password of at least 6 characters and a role.

**Acceptance condition**  
The new user signs in and sees their role's screens.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Users list and new user.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Create an account with a unique username, a password of at least 6 characters and a role.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
The new user signs in and sees their role's screens.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

### O-USERS-01.R2 — Users list and new user

**Priority:** To be tested (uncovered)  
**Roles:** O

**Requirement**  
Refuse a username that already exists and say which one.

**Acceptance condition**  
A duplicate username is refused with a clear message.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Users list and new user.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Refuse a username that already exists and say which one.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
A duplicate username is refused with a clear message.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

## O-USERS-02 — Edit a user, disable, reset password, change phone

- Area: O-USERS — Users and org chart
- Roles: O
- Existing coverage snapshot: uncovered

### O-USERS-02.R1 — Edit a user, disable, reset password, change phone

**Priority:** To be tested (uncovered)  
**Roles:** O

**Requirement**  
Save name, role and N+1 manager, and keep a history of phone changes.

**Acceptance condition**  
The user's role changes their screens at next sign-in.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Edit a user, disable, reset password, change phone.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Save name, role and N+1 manager, and keep a history of phone changes.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
The user's role changes their screens at next sign-in.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

### O-USERS-02.R2 — Edit a user, disable, reset password, change phone

**Priority:** To be tested (uncovered)  
**Roles:** O

**Requirement**  
Set a new password and a new phone for a user, refusing one already in use.

**Acceptance condition**  
The new password signs in; a taken phone is refused by name.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Edit a user, disable, reset password, change phone.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Set a new password and a new phone for a user, refusing one already in use.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
The new password signs in; a taken phone is refused by name.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

## O-USERS-03 — Delete an account

- Area: O-USERS — Users and org chart
- Roles: O
- Existing coverage snapshot: uncovered

### O-USERS-03.R1 — Delete an account

**Priority:** To be tested (uncovered)  
**Roles:** O

**Requirement**  
Delete a non-owner account other than the caller's own, and refuse those two cases.

**Acceptance condition**  
A deleted user cannot sign in; the delete button is absent on the owner's own row.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Delete an account.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Delete a non-owner account other than the caller's own, and refuse those two cases.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
A deleted user cannot sign in; the delete button is absent on the owner's own row.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

## O-USERS-04 — Org chart

- Area: O-USERS — Users and org chart
- Roles: O
- Existing coverage snapshot: uncovered

### O-USERS-04.R1 — Org chart

**Priority:** To be tested (uncovered)  
**Roles:** O

**Requirement**  
Draw every user under their manager and save a manager change made on the chart.

**Acceptance condition**  
A dragged user appears under the new manager after a reload.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Org chart.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Draw every user under their manager and save a manager change made on the chart.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
A dragged user appears under the new manager after a reload.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

## O-ATT-01 — Attendance log

- Area: O-ATT — Attendance
- Roles: O
- Existing coverage snapshot: uncovered

### O-ATT-01.R1 — Attendance log

**Priority:** To be tested (uncovered)  
**Roles:** O

**Requirement**  
List check-in and check-out per user for a range or a day, in Cairo time, with lateness and early-leave minutes.

**Acceptance condition**  
A 09:15 check-in against 09:00 work hours shows 15 minutes late.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Attendance log.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: List check-in and check-out per user for a range or a day, in Cairo time, with lateness and early-leave minutes.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
A 09:15 check-in against 09:00 work hours shows 15 minutes late.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

### O-ATT-01.R2 — Attendance log

**Priority:** To be tested (uncovered)  
**Roles:** O

**Requirement**  
Show the last movement per seller.

**Acceptance condition**  
Each seller's latest punch appears in the last-movement list.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Attendance log.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Show the last movement per seller.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
Each seller's latest punch appears in the last-movement list.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

## O-ATT-02 — Office locations (geofence)

- Area: O-ATT — Attendance
- Roles: O
- Existing coverage snapshot: uncovered

### O-ATT-02.R1 — Office locations (geofence)

**Priority:** To be tested (uncovered)  
**Roles:** O

**Requirement**  
Create, edit, pause and delete an office point with its radius.

**Acceptance condition**  
A paused point stops accepting punches.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Office locations (geofence).
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Create, edit, pause and delete an office point with its radius.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
A paused point stops accepting punches.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

### O-ATT-02.R2 — Office locations (geofence)

**Priority:** To be tested (uncovered)  
**Roles:** O

**Requirement**  
Refuse a punch outside every active radius and say how far the user is.

**Acceptance condition**  
A punch 2 km away is refused with the distance and the radius.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Office locations (geofence).
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Refuse a punch outside every active radius and say how far the user is.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
A punch 2 km away is refused with the distance and the radius.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

## O-ATT-03 — Work hours

- Area: O-ATT — Attendance
- Roles: O
- Existing coverage snapshot: uncovered

### O-ATT-03.R1 — Work hours

**Priority:** To be tested (uncovered)  
**Roles:** O

**Requirement**  
Save the work start and end times and use them for lateness and early leave.

**Acceptance condition**  
Moving the start to 10:00 makes a 09:15 check-in on time.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Work hours.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Save the work start and end times and use them for lateness and early leave.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
Moving the start to 10:00 makes a 09:15 check-in on time.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

## S-ATT-01 — Punch in and out from the site

- Area: O-ATT — Attendance
- Roles: S, T, H
- Existing coverage snapshot: uncovered

### S-ATT-01.R1 — Punch in and out from the site

**Priority:** To be tested (uncovered)  
**Roles:** S, T, H

**Requirement**  
Record check-in then check-out once each per day, with the distance from the office.

**Acceptance condition**  
The button reads «تسجيل حضور», then «تسجيل انصراف», then the time and disabled.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Punch in and out from the site.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Record check-in then check-out once each per day, with the distance from the office.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
The button reads «تسجيل حضور», then «تسجيل انصراف», then the time and disabled.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

### S-ATT-01.R2 — Punch in and out from the site

**Priority:** To be tested (uncovered)  
**Roles:** S, T, H

**Requirement**  
Refuse a second check-in, a check-out without a check-in, and a punch with no location.

**Acceptance condition**  
Each case shows its own message and writes nothing.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Punch in and out from the site.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Refuse a second check-in, a check-out without a check-in, and a punch with no location.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
Each case shows its own message and writes nothing.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

