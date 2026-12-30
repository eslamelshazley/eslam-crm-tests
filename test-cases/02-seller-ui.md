# Package 02 — Seller UI

**Scope:** Seller role only: navigation, lead list/details, result forms, calendar, notifications, and seller tools. Owner and Team Leader UI are excluded. **Status:** Not Run.

| ID | Priority | Test case | Steps | Expected result | Status |
|---|---|---|---|---|---|
| SELL-001 | Critical | Seller login/workspace | Log in with valid QA seller | Seller workspace and seller navigation load | Not Run |
| SELL-002 | High | Main-tab navigation | Open every visible seller tab | Correct section and active-tab state | Not Run |
| SELL-003 | High | Lead sub-tabs | Open Batch, Campaign, Follow, Meeting, Future/Long-term, Done where available | Correct leads or valid empty state | Not Run |
| SELL-004 | High | Open/close lead details | Open, close, then open another lead | Correct details; no stale data | Not Run |
| SELL-005 | High | Lead identity | Open known QA lead | Name, phone, project match selected record | Not Run |
| SELL-006 | High | New result form | Select New | Only relevant fields appear | Not Run |
| SELL-007 | High | Not Interested form | Select Not Interested | Correct fields; irrelevant fields hidden | Not Run |
| SELL-008 | High | Follow form | Select Follow | Callback and applicable note fields appear | Not Run |
| SELL-009 | High | Meeting form | Select Meeting | Meeting date/time and applicable notes appear | Not Run |
| SELL-010 | High | Future form | Select Future | Future-related fields appear; irrelevant fields hidden | Not Run |
| SELL-011 | High | Resale form | Select Resale | Resale-specific fields appear | Not Run |
| SELL-012 | High | Save Follow | Save valid callback and note; reopen lead | Success shown; result/callback persist | Not Run |
| SELL-013 | High | Save Meeting | Save valid meeting date/time and note | Meeting persists in appropriate seller view | Not Run |
| SELL-014 | High | Save Future | Save Future with required data | Future result and note persist | Not Run |
| SELL-015 | High | Meeting validation | Save Meeting with required details blank | Save blocked; no partial result | Not Run |
| SELL-016 | High | Callback validation | Test missing/invalid/past callback values against product rules | Invalid values rejected; valid values save | Not Run |
| SELL-017 | High | Arabic/multiline notes | Save and reopen multiline Arabic note | Note preserved accurately | Not Run |
| SELL-018 | High | DND enable/disable | Toggle DND on disposable QA lead and verify after reopen | State/reason persist both ways | Not Run |
| SELL-019 | High | Batch content | Open Batch with QA leads | Correct leads, counts, and state | Not Run |
| SELL-020 | Medium | Add seller lead | Create disposable lead through seller UI | Validation works; created once and listed | Not Run |
| SELL-021 | Medium | Search/filter | Search by QA name/phone then clear | Matching leads shown; clear restores list | Not Run |
| SELL-022 | Medium | Calendar navigation | Navigate dates/months | Appointments and dates render correctly | Not Run |
| SELL-023 | Medium | Open lead from calendar | Select QA appointment | Correct linked lead opens | Not Run |
| SELL-024 | Medium | Notifications | Open notifications and use read controls | Read/unread state behaves consistently | Not Run |
| SELL-025 | Medium | Refresh persistence | Save result, refresh, reopen lead | Saved data remains | Not Run |
| SELL-026 | Medium | Responsive layout | Test supported desktop/mobile widths | Controls usable; no critical clipping/overlap | Not Run |
| SELL-027 | Medium | Empty states | Open tab with no matching QA records | Clear empty state; no stale rows | Not Run |
| SELL-028 | Medium | Rapid tab switching | Switch tabs quickly | Last selected tab remains; stale responses do not overwrite | Not Run |

Use a dedicated QA seller and disposable leads for write operations. Do not change DND or save outcomes on real customer records. Reconcile expected form fields with approved requirements before marking Passed.
