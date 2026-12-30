# CRM tests

End-to-end and security tests for the CRM at https://eslam-crm.vercel.app.
They live here, on their own, so anyone can add cases without touching the app repo.

## Run

```bash
npm install
npx playwright install chromium   # first time only
cp .env.example .env              # fill in the account
npx playwright test
```

`E2E_BASE_URL` points the run somewhere else (a preview deploy, a local server).
Results land in `e2e-report/` — html for reading, results.json for a machine.

## Adding a case

Any file named `*.spec.ts` anywhere under this folder runs. Put a new case in
`tests/`, or in your own folder if it is a new area.

Import the shared helpers from the root:

```ts
import { login, openLead, pickResult, expectFieldSet } from '../helpers';
import { EXPECTED } from '../expectations';
```

`helpers.ts` has the boring parts (sign in, open a lead, pick a result, read back
which fields are showing, assert a field set, expect a toast, switch language).
`expectations.ts` is the one place the expected field sets live, one entry per result.

Two rules that keep the suite usable by everyone:
- Never write to a lead the test account does not own. Use `expectOwnLead` first.
- Put the account back the way you found it when a case changes something.

## Credentials

Never commit `.env`. It is gitignored, and `.env.example` shows the shape.
