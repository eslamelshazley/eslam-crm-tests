# H1 — Access and the shell

Signing in, roles, language, and the frame every screen sits in.

- Sub-features: 16
- Requirement cases: 24
- Source build: 20261230-0605

## A-AUTH-01 — Sign in with username and password

- Area: A-AUTH — Access and session
- Roles: S, T, H, O
- Existing coverage snapshot: covered

### A-AUTH-01.R1 — Sign in with username and password

**Priority:** Regression/coverage validation  
**Roles:** S, T, H, O

**Requirement**  
Accept a username and password and sign in through the auth provider, mapping the username to its internal email.

**Acceptance condition**  
qa signs in and the seller rail appears with the login card hidden.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Sign in with username and password.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Accept a username and password and sign in through the auth provider, mapping the username to its internal email.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
qa signs in and the seller rail appears with the login card hidden.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

### A-AUTH-01.R2 — Sign in with username and password

**Priority:** Regression/coverage validation  
**Roles:** S, T, H, O

**Requirement**  
Show the password field masked, with an eye toggle that reveals it.

**Acceptance condition**  
Typing a password shows dots; the eye button shows the text and switches back.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Sign in with username and password.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Show the password field masked, with an eye toggle that reveals it.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
Typing a password shows dots; the eye button shows the text and switches back.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

## A-AUTH-02 — Reject wrong credentials

- Area: A-AUTH — Access and session
- Roles: S, T, H, O
- Existing coverage snapshot: covered

### A-AUTH-02.R1 — Reject wrong credentials

**Priority:** Regression/coverage validation  
**Roles:** S, T, H, O

**Requirement**  
Refuse an unknown username or a wrong password without leaking which one was wrong.

**Acceptance condition**  
The card shows «اسم المستخدم أو الباسورد غلط.» and stays visible.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Reject wrong credentials.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Refuse an unknown username or a wrong password without leaking which one was wrong.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
The card shows «اسم المستخدم أو الباسورد غلط.» and stays visible.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

### A-AUTH-02.R2 — Reject wrong credentials

**Priority:** Regression/coverage validation  
**Roles:** S, T, H, O

**Requirement**  
Refuse a password shorter than 6 characters before calling the server.

**Acceptance condition**  
The message «اكتب اسم المستخدم وباسورد 6 حروف على الأقل.» shows and no request is sent.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Reject wrong credentials.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Refuse a password shorter than 6 characters before calling the server.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
The message «اكتب اسم المستخدم وباسورد 6 حروف على الأقل.» shows and no request is sent.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

## A-AUTH-03 — Sign out from the avatar menu

- Area: A-AUTH — Access and session
- Roles: S, T, H, O
- Existing coverage snapshot: covered

### A-AUTH-03.R1 — Sign out from the avatar menu

**Priority:** Regression/coverage validation  
**Roles:** S, T, H, O

**Requirement**  
Sign the user out of the session when «خروج» is pressed.

**Acceptance condition**  
After sign-out the login form is visible and the rail is gone.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Sign out from the avatar menu.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Sign the user out of the session when «خروج» is pressed.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
After sign-out the login form is visible and the rail is gone.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

## A-AUTH-04 — Sign-out clears the device

- Area: A-AUTH — Access and session
- Roles: S, T, H, O
- Existing coverage snapshot: covered

### A-AUTH-04.R1 — Sign-out clears the device

**Priority:** Regression/coverage validation  
**Roles:** S, T, H, O

**Requirement**  
Remove every localStorage key for the signed-out user except crm_build, crm_lang and crm_theme.

**Acceptance condition**  
Only those three crm* keys remain after sign-out.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Sign-out clears the device.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Remove every localStorage key for the signed-out user except crm_build, crm_lang and crm_theme.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
Only those three crm* keys remain after sign-out.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

### A-AUTH-04.R2 — Sign-out clears the device

**Priority:** Regression/coverage validation  
**Roles:** S, T, H, O

**Requirement**  
Leave both screens empty so a reload cannot repaint the previous user's data.

**Acceptance condition**  
#seller and #owner have zero innerHTML after sign-out and stay empty after reload.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Sign-out clears the device.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Leave both screens empty so a reload cannot repaint the previous user's data.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
#seller and #owner have zero innerHTML after sign-out and stay empty after reload.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

## A-AUTH-05 — Block a disabled account

- Area: A-AUTH — Access and session
- Roles: S, T, H, O
- Existing coverage snapshot: uncovered

### A-AUTH-05.R1 — Block a disabled account

**Priority:** To be tested (uncovered)  
**Roles:** S, T, H, O

**Requirement**  
Sign out a user whose profile has active = false and show the blocked message.

**Acceptance condition**  
An account deactivated by the owner cannot get past the login card.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Block a disabled account.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Sign out a user whose profile has active = false and show the blocked message.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
An account deactivated by the owner cannot get past the login card.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

## A-AUTH-06 — Role decides the screens and the landing tab

- Area: A-AUTH — Access and session
- Roles: S, T, H, O
- Existing coverage snapshot: uncovered

### A-AUTH-06.R1 — Role decides the screens and the landing tab

**Priority:** To be tested (uncovered)  
**Roles:** S, T, H, O

**Requirement**  
Give a seller the 7 seller tabs, a team lead those plus resale and labels, head of sales the 10 management tabs, and the owner all 16.

**Acceptance condition**  
The rail for each role matches the list for that role, with no extra tab.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Role decides the screens and the landing tab.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Give a seller the 7 seller tabs, a team lead those plus resale and labels, head of sales the 10 management tabs, and the owner all 16.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
The rail for each role matches the list for that role, with no extra tab.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

### A-AUTH-06.R2 — Role decides the screens and the landing tab

**Priority:** To be tested (uncovered)  
**Roles:** S, T, H, O

**Requirement**  
Land the user on the tab saved for them, falling back to their role home.

**Acceptance condition**  
Reloading keeps the last tab; a first sign-in opens the pipeline.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Role decides the screens and the landing tab.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Land the user on the tab saved for them, falling back to their role home.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
Reloading keeps the last tab; a first sign-in opens the pipeline.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

## A-AUTH-07 — Session survives a reload

- Area: A-AUTH — Access and session
- Roles: S, T, H, O
- Existing coverage snapshot: uncovered

### A-AUTH-07.R1 — Session survives a reload

**Priority:** To be tested (uncovered)  
**Roles:** S, T, H, O

**Requirement**  
Restore an existing session at boot and skip the login card.

**Acceptance condition**  
Reloading a signed-in tab shows the rail, never the login form.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Session survives a reload.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Restore an existing session at boot and skip the login card.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
Reloading a signed-in tab shows the rail, never the login form.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

### A-AUTH-07.R2 — Session survives a reload

**Priority:** To be tested (uncovered)  
**Roles:** S, T, H, O

**Requirement**  
Fall back to the login card when the boot cannot read the session.

**Acceptance condition**  
With the network blocked at boot the login card appears within ~7 seconds.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Session survives a reload.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Fall back to the login card when the boot cannot read the session.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
With the network blocked at boot the login card appears within ~7 seconds.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

## A-SHELL-01 — Header search

- Area: A-SHELL — App shell
- Roles: S, T, H, O
- Existing coverage snapshot: uncovered

### A-SHELL-01.R1 — Header search

**Priority:** To be tested (uncovered)  
**Roles:** S, T, H, O

**Requirement**  
Search leads across the app as the user types, starting at 2 characters.

**Acceptance condition**  
Typing part of a lead name lists that lead with its phone.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Header search.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Search leads across the app as the user types, starting at 2 characters.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
Typing part of a lead name lists that lead with its phone.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

### A-SHELL-01.R2 — Header search

**Priority:** To be tested (uncovered)  
**Roles:** S, T, H, O

**Requirement**  
Open the picked lead on the tab that owns it and scroll it into view.

**Acceptance condition**  
Choosing a search result opens its panel and marks the matching tab.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Header search.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Open the picked lead on the tab that owns it and scroll it into view.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
Choosing a search result opens its panel and marks the matching tab.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

## A-SHELL-02 — My account

- Area: A-SHELL — App shell
- Roles: S, T, H, O
- Existing coverage snapshot: uncovered

### A-SHELL-02.R1 — My account

**Priority:** To be tested (uncovered)  
**Roles:** S, T, H, O

**Requirement**  
Save a valid phone and email on the profile and reject ones already used by another account.

**Acceptance condition**  
A duplicate phone shows «الرقم ده مستخدم على حساب تاني» and nothing changes.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: My account.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Save a valid phone and email on the profile and reject ones already used by another account.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
A duplicate phone shows «الرقم ده مستخدم على حساب تاني» and nothing changes.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

### A-SHELL-02.R2 — My account

**Priority:** To be tested (uncovered)  
**Roles:** S, T, H, O

**Requirement**  
Normalise an Egyptian mobile number to +20 form before saving.

**Acceptance condition**  
01xxxxxxxxx is stored as +201xxxxxxxxx.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: My account.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Normalise an Egyptian mobile number to +20 form before saving.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
01xxxxxxxxx is stored as +201xxxxxxxxx.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

## A-SHELL-03 — Light and dark theme

- Area: A-SHELL — App shell
- Roles: S, T, H, O
- Existing coverage snapshot: uncovered

### A-SHELL-03.R1 — Light and dark theme

**Priority:** To be tested (uncovered)  
**Roles:** S, T, H, O

**Requirement**  
Apply the stored theme on load without a flash of the other theme.

**Acceptance condition**  
Reloading in dark shows dark from the first frame.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Light and dark theme.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Apply the stored theme on load without a flash of the other theme.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
Reloading in dark shows dark from the first frame.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

## A-SHELL-04 — Language switch AR / EN

- Area: A-SHELL — App shell
- Roles: S, T, H, O
- Existing coverage snapshot: covered

### A-SHELL-04.R1 — Language switch AR / EN

**Priority:** Regression/coverage validation  
**Roles:** S, T, H, O

**Requirement**  
Switch every visible label, placeholder, aria-label and title through the dictionary without a reload.

**Acceptance condition**  
No Arabic string is left on any seller screen in EN, and no Latin word other than the allow-list in AR.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Language switch AR / EN.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Switch every visible label, placeholder, aria-label and title through the dictionary without a reload.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
No Arabic string is left on any seller screen in EN, and no Latin word other than the allow-list in AR.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

### A-SHELL-04.R2 — Language switch AR / EN

**Priority:** Regression/coverage validation  
**Roles:** S, T, H, O

**Requirement**  
Remember the choice per device and boot in it.

**Acceptance condition**  
A reload after switching opens in the chosen language and direction.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Language switch AR / EN.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Remember the choice per device and boot in it.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
A reload after switching opens in the chosen language and direction.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

## A-SHELL-05 — Language coverage outside the seller screens

- Area: A-SHELL — App shell
- Roles: T, H, O
- Existing coverage snapshot: uncovered

### A-SHELL-05.R1 — Language coverage outside the seller screens

**Priority:** To be tested (uncovered)  
**Roles:** T, H, O

**Requirement**  
Cover every management screen in the dictionary, including table headers and empty states.

**Acceptance condition**  
The 08-language leak check passes on each owner screen in both languages.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Language coverage outside the seller screens.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Cover every management screen in the dictionary, including table headers and empty states.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
The 08-language leak check passes on each owner screen in both languages.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

## A-SHELL-06 — Install as a home-screen app

- Area: A-SHELL — App shell
- Roles: S, T, H, O
- Existing coverage snapshot: uncovered

### A-SHELL-06.R1 — Install as a home-screen app

**Priority:** To be tested (uncovered)  
**Roles:** S, T, H, O

**Requirement**  
Offer the install prompt where the browser supports it and hide the row once installed.

**Acceptance condition**  
The install row disappears when the app runs standalone.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Install as a home-screen app.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Offer the install prompt where the browser supports it and hide the row once installed.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
The install row disappears when the app runs standalone.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

## A-SHELL-07 — Update to a new build by itself

- Area: A-SHELL — App shell
- Roles: S, T, H, O
- Existing coverage snapshot: uncovered

### A-SHELL-07.R1 — Update to a new build by itself

**Priority:** To be tested (uncovered)  
**Roles:** S, T, H, O

**Requirement**  
Reload once when CRM_BUILD differs from the stored build, and once when a new worker activates.

**Acceptance condition**  
Opening the app after a deploy shows the new build number without a manual refresh.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Update to a new build by itself.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Reload once when CRM_BUILD differs from the stored build, and once when a new worker activates.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
Opening the app after a deploy shows the new build number without a manual refresh.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

## A-SHELL-08 — Screen crash recovery

- Area: A-SHELL — App shell
- Roles: S, T, H, O
- Existing coverage snapshot: uncovered

### A-SHELL-08.R1 — Screen crash recovery

**Priority:** To be tested (uncovered)  
**Roles:** S, T, H, O

**Requirement**  
Catch a screen-level failure, tell the user, and land them on the pipeline tab.

**Acceptance condition**  
A thrown error in a tab leaves the rail usable and shows the toast.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Screen crash recovery.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Catch a screen-level failure, tell the user, and land them on the pipeline tab.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
A thrown error in a tab leaves the rail usable and shows the toast.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

## A-SHELL-09 — Drafts never lose typed work

- Area: A-SHELL — App shell
- Roles: S, T, H, O
- Existing coverage snapshot: uncovered

### A-SHELL-09.R1 — Drafts never lose typed work

**Priority:** To be tested (uncovered)  
**Roles:** S, T, H, O

**Requirement**  
Store a draft per user, screen and field as it is typed, and restore it on redraw.

**Acceptance condition**  
A note typed on one lead is still there after opening another lead and coming back.

**Preconditions**
1. Use QA/staging and a dedicated account with an allowed role.
2. Prepare unique test data and record the initial state.
3. Ensure the test does not mutate shared or production data.

**Steps**
1. Sign in with an applicable role.
2. Navigate to the feature: Drafts never lose typed work.
3. Prepare the minimum data/state needed for this requirement.
4. Execute: Store a draft per user, screen and field as it is typed, and restore it on redraw.
5. Observe the UI and resulting state; reload/reopen if persistence is part of the acceptance condition.
6. Verify the expected result and confirm unrelated records are unchanged.

**Expected result**  
A note typed on one lead is still there after opening another lead and coming back.

**Evidence:** screenshot/recording, test data IDs, before/after state.  
**Execution status:** Not run  
**Actual result / defect:** —

---

