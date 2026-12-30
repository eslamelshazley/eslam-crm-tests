# H3 — Calendar and notifications

What is due and when, and how the app tells you about it.

- Sub-features: 11
- Requirement cases: 15
- Source build: 20261230-0605

## S-CAL-01 — Month calendar

- Area: S-CAL — Calendar
- Roles: S, T, H, O
- Existing coverage snapshot: partial

### S-CAL-01.R1 — Month calendar

**Priority:** Regression/coverage validation  
**Roles:** S, T, H, O

**Requirement**  
Draw the month grid with a dot per event and a legend for meeting and follow-up.

**Acceptance condition**  
The grid renders for the current month with today marked.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Month calendar.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Draw the month grid with a dot per event and a legend for meeting and follow-up.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
The grid renders for the current month with today marked.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

### S-CAL-01.R2 — Month calendar

**Priority:** Regression/coverage validation  
**Roles:** S, T, H, O

**Requirement**  
Load only the events inside the visible range.

**Acceptance condition**  
Events from the next month do not appear in this one.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Month calendar.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Load only the events inside the visible range.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
Events from the next month do not appear in this one.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

## S-CAL-02 — Week view

- Area: S-CAL — Calendar
- Roles: S, T, H, O
- Existing coverage snapshot: uncovered

### S-CAL-02.R1 — Week view

**Priority:** To be tested (uncovered)  
**Roles:** S, T, H, O

**Requirement**  
Switch between month and week without losing the selected day.

**Acceptance condition**  
Both views show the same events for the same days.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Week view.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Switch between month and week without losing the selected day.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
Both views show the same events for the same days.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

## S-CAL-03 — Open a lead from the calendar

- Area: S-CAL — Calendar
- Roles: S
- Existing coverage snapshot: covered

### S-CAL-03.R1 — Open a lead from the calendar

**Priority:** Regression/coverage validation  
**Roles:** S

**Requirement**  
Open the lead behind a calendar event and land on the tab that owns it.

**Acceptance condition**  
The panel opens and the follow or meeting tab is marked on.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Open a lead from the calendar.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Open the lead behind a calendar event and land on the tab that owns it.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
The panel opens and the follow or meeting tab is marked on.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

## S-CAL-04 — Move between months and weeks

- Area: S-CAL — Calendar
- Roles: S, T, H, O
- Existing coverage snapshot: uncovered

### S-CAL-04.R1 — Move between months and weeks

**Priority:** To be tested (uncovered)  
**Roles:** S, T, H, O

**Requirement**  
Step one month or one week per press, keeping the view.

**Acceptance condition**  
The title changes and the grid reloads that range.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Move between months and weeks.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Step one month or one week per press, keeping the view.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
The title changes and the grid reloads that range.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

## S-CAL-05 — Calendar for a chosen seller

- Area: S-CAL — Calendar
- Roles: T, H, O
- Existing coverage snapshot: uncovered

### S-CAL-05.R1 — Calendar for a chosen seller

**Priority:** To be tested (uncovered)  
**Roles:** T, H, O

**Requirement**  
Show a team lead their team plus themselves and let an owner or head of sales pick any seller.

**Acceptance condition**  
Picking a seller leaves only their events on the grid.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Calendar for a chosen seller.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Show a team lead their team plus themselves and let an owner or head of sales pick any seller.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
Picking a seller leaves only their events on the grid.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

## S-CAL-06 — Meeting summary in the day list

- Area: S-CAL — Calendar
- Roles: S, T, H, O
- Existing coverage snapshot: uncovered

### S-CAL-06.R1 — Meeting summary in the day list

**Priority:** To be tested (uncovered)  
**Roles:** S, T, H, O

**Requirement**  
Render the saved meeting details under the event with a held/not-held chip.

**Acceptance condition**  
A meeting with feedback shows that line; an empty one shows no summary.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Meeting summary in the day list.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Render the saved meeting details under the event with a held/not-held chip.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
A meeting with feedback shows that line; an empty one shows no summary.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

## S-NOTIF-01 — Notifications list and badge

- Area: S-NOTIF — Notifications and reminders
- Roles: S, T, H, O
- Existing coverage snapshot: uncovered

### S-NOTIF-01.R1 — Notifications list and badge

**Priority:** To be tested (uncovered)  
**Roles:** S, T, H, O

**Requirement**  
List the user's notifications newest first with an unread count on the rail and the bell.

**Acceptance condition**  
The badge number equals the unread items and clears as they are read.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Notifications list and badge.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: List the user's notifications newest first with an unread count on the rail and the bell.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
The badge number equals the unread items and clears as they are read.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

### S-NOTIF-01.R2 — Notifications list and badge

**Priority:** To be tested (uncovered)  
**Roles:** S, T, H, O

**Requirement**  
Route a notification to its screen: request, broadcast, calendar or the list.

**Acceptance condition**  
Tapping a request notification opens the requests tab.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Notifications list and badge.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Route a notification to its screen: request, broadcast, calendar or the list.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
Tapping a request notification opens the requests tab.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

## S-NOTIF-02 — Mark all read

- Area: S-NOTIF — Notifications and reminders
- Roles: S, T, H, O
- Existing coverage snapshot: uncovered

### S-NOTIF-02.R1 — Mark all read

**Priority:** To be tested (uncovered)  
**Roles:** S, T, H, O

**Requirement**  
Mark every notification read and drop the badge.

**Acceptance condition**  
After the press the badge is gone and no item is unread.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Mark all read.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Mark every notification read and drop the badge.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
After the press the badge is gone and no item is unread.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

## S-NOTIF-03 — Per-event notification settings

- Area: S-NOTIF — Notifications and reminders
- Roles: S, T, H, O
- Existing coverage snapshot: uncovered

### S-NOTIF-03.R1 — Per-event notification settings

**Priority:** To be tested (uncovered)  
**Roles:** S, T, H, O

**Requirement**  
Show only the events the role can receive, with defaults per role.

**Acceptance condition**  
A seller sees 8 events, the owner sees the owner set.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Per-event notification settings.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Show only the events the role can receive, with defaults per role.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
A seller sees 8 events, the owner sees the owner set.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

### S-NOTIF-03.R2 — Per-event notification settings

**Priority:** To be tested (uncovered)  
**Roles:** S, T, H, O

**Requirement**  
Save each switch immediately and revert it if the save fails.

**Acceptance condition**  
A failed save shows an error and the switch returns to its old state.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Per-event notification settings.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Save each switch immediately and revert it if the save fails.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
A failed save shows an error and the switch returns to its old state.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

## S-NOTIF-04 — Turn on phone notifications

- Area: S-NOTIF — Notifications and reminders
- Roles: S, T, H, O
- Existing coverage snapshot: uncovered

### S-NOTIF-04.R1 — Turn on phone notifications

**Priority:** To be tested (uncovered)  
**Roles:** S, T, H, O

**Requirement**  
Register a push subscription with the server key and save it for the user.

**Acceptance condition**  
The screen reports the device is subscribed.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Turn on phone notifications.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Register a push subscription with the server key and save it for the user.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
The screen reports the device is subscribed.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

### S-NOTIF-04.R2 — Turn on phone notifications

**Priority:** To be tested (uncovered)  
**Roles:** S, T, H, O

**Requirement**  
Explain the unsupported-browser, denied-permission and not-configured cases instead of failing silently.

**Acceptance condition**  
Each case shows its own message.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Turn on phone notifications.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Explain the unsupported-browser, denied-permission and not-configured cases instead of failing silently.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
Each case shows its own message.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

## S-NOTIF-05 — Due reminders

- Area: S-NOTIF — Notifications and reminders
- Roles: S, T, H, O
- Existing coverage snapshot: uncovered

### S-NOTIF-05.R1 — Due reminders

**Priority:** To be tested (uncovered)  
**Roles:** S, T, H, O

**Requirement**  
Pop a reminder at the event time, once per event, with snooze and dismiss.

**Acceptance condition**  
A snoozed reminder returns at the snooze time and a dismissed one does not.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Due reminders.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Pop a reminder at the event time, once per event, with snooze and dismiss.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
A snoozed reminder returns at the snooze time and a dismissed one does not.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

