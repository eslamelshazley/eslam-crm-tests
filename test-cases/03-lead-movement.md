# Package 03 — Lead Movement

**Scope:** Seller-triggered result transitions and pool/ownership outcomes. Team Leader/Owner UI and manual reassignment controls are excluded in this phase.

**Business rules:** Follow, Meeting, and Future keep a lead in the current seller's Private Pool. Every other result returns it to General Pool. Showing is not a separate outcome; it is Meeting and is being removed. Result codes: Follow=`interested`, Meeting=`meeting_set`, Future=`future_potential`.

**Status:** Not Run.

| ID | Priority | Test case | Steps | Expected result | Status |
|---|---|---|---|---|---|
| MOVE-001 | Critical | Follow stays private | Seller A saves Follow on privately assigned QA lead | Lead stays with A in Follow/private view; not General Pool | Not Run |
| MOVE-002 | Critical | Meeting stays private | Seller A saves Meeting with valid details | Lead stays with A in Meeting view | Not Run |
| MOVE-003 | Critical | Future stays private | Seller A saves Future | Lead stays with A in Future view | Not Run |
| MOVE-004 | Critical | New releases lead | Change private lead to New and save | Lead released from A and eligible for General Pool | Not Run |
| MOVE-005 | Critical | Not Interested releases lead | Save Not Interested on private lead | Lead eligible for General Pool | Not Run |
| MOVE-006 | Critical | Wrong Number releases lead | Save Wrong Number on private lead | Lead eligible for General Pool | Not Run |
| MOVE-007 | Critical | Resale releases lead | Save Resale on private lead | Lead eligible for General Pool | Not Run |
| MOVE-008 | High | Follow to Meeting | Change Follow to valid Meeting | Lead stays private to same seller | Not Run |
| MOVE-009 | High | Meeting to Follow | Change Meeting to valid Follow | Lead stays private to same seller | Not Run |
| MOVE-010 | High | Future to Follow | Change Future to Follow | Lead stays private to same seller | Not Run |
| MOVE-011 | High | Follow to Future | Change Follow to Future | Lead stays private to same seller | Not Run |
| MOVE-012 | High | Meeting to Future | Change Meeting to Future | Lead stays private; meeting history follows approved retention policy | Not Run |
| MOVE-013 | High | Future to Meeting | Change Future to valid Meeting | Lead stays private; meeting saved | Not Run |
| MOVE-014 | High | Private lead excluded from another seller's general distribution | Keep lead private to A; inspect B's general distribution | B does not receive A's private lead | Not Run |
| MOVE-015 | High | Verify release from private ownership | Save non-private result on A's private lead | A no longer privately owns it; eligible for General Pool | Not Run |
| MOVE-016 | High | Invalid save does not move lead | Attempt Meeting without required details | Save blocked; previous result and ownership unchanged | Not Run |
| MOVE-017 | High | Failed save does not falsely move lead | Simulate network/request failure during release result save | Failure shown; no false success or partial inconsistent movement | Not Run |
| MOVE-018 | High | Repeated save is consistent | Trigger same result save twice rapidly | One consistent final result/ownership state | Not Run |
| MOVE-019 | High | Showing absent | Open seller result selector | Showing not offered; Meeting is the meeting outcome | Not Run |
| MOVE-020 | High | Legacy Showing handling | If legacy Showing record exists, open and update it | Follows cleanup/migration plan; new Showing cannot be saved | Not Run |
| MOVE-021 | Medium | Private ownership after refresh | Save Follow/Meeting/Future then refresh | Lead remains in same seller's private view | Not Run |
| MOVE-022 | Medium | Released lead leaves private view | Release private lead and refresh seller A's views | No longer shown as active private Follow/Meeting/Future lead | Not Run |
| MOVE-023 | Medium | Call history retained | Change result on QA lead with multiple attempts | Existing attempts are not silently deleted | Not Run |
| MOVE-024 | Medium | Notes/meeting history retained | Change result on QA lead with notes/meeting history | History follows approved retention rules; no unintended deletion | Not Run |

These cases express the supplied business rules and do not assert implementation compliance. Specifically verify routing for `future_potential` before marking MOVE-003 or related cases Passed. Record QA lead reference (no customer PII), seller alias (never password), before/after result, observed pool/owner, timestamp, screenshot, and cleanup.
