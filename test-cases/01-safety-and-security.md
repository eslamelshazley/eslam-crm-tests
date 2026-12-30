# Package 01 — Safety and Security

**Scope:** Seller-facing authentication, session behavior, data exposure, safe rendering, and resilient UI behavior. Backend authorization/RLS penetration testing is not included. **Status:** Not Run.

| ID | Priority | Test case | Steps | Expected result | Status |
|---|---|---|---|---|---|
| SEC-001 | Critical | Reject invalid credentials | Submit unknown username and incorrect password | Login rejected; seller data inaccessible | Not Run |
| SEC-002 | High | Validate empty credentials | Submit with username/password blank | Required-field validation; no login | Not Run |
| SEC-003 | High | Mask password | Type password on login screen | Password remains masked and is not echoed | Not Run |
| SEC-004 | High | Logout | Log in then log out | Login screen shown; seller controls inaccessible | Not Run |
| SEC-005 | High | Back after logout | Log out, use browser Back, revisit protected URL | Protected workspace cannot be used unauthenticated | Not Run |
| SEC-006 | High | Expired/revoked session | Expire QA session and attempt seller action | App handles unauthenticated state; no false save success | Not Run |
| SEC-007 | High | Sensitive data in URL | Navigate tabs/open lead details and inspect URL | No passwords, tokens, or unnecessary customer PII in URL | Not Run |
| SEC-008 | High | Safe error messages | Trigger controlled request failure | No secrets, credentials, or raw stack traces exposed | Not Run |
| SEC-009 | High | Safe rendering of script-like text | Enter literal `<script>alert(1)</script>` in supported QA text field | Text is rendered literally; no script executes | Not Run |
| SEC-010 | High | Special characters | Save Arabic, quotes, ampersands, emoji, multiline notes | Content preserved and safely rendered | Not Run |
| SEC-011 | High | Duplicate-action protection | Double-click Save rapidly | No duplicate or contradictory operation | Not Run |
| SEC-012 | High | Seller data separation | Use two QA sellers with distinct leads | Seller B cannot view seller A's private lead details | Not Run |
| SEC-013 | Medium | Network interruption | Interrupt network during save | Failure/uncertainty reported; no false success | Not Run |
| SEC-014 | Medium | Refresh with valid session | Refresh authenticated workspace | Protected content shown only with valid session | Not Run |
| SEC-015 | Medium | Credential persistence | Inspect QA browser profile after login/logout | Password not persisted in plaintext; logout clears authenticated UI | Not Run |

Use synthetic data only. SEC-009 is a benign rendering check, not an exploit campaign. This package is not a backend security certification.
