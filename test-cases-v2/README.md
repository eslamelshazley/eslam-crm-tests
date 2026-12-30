# CRM Test Cases — isolated package

Generated from `eslamelshazley/eslam-crm/requirements.json` (build 20261230-0605). This package is separate from the existing `test-cases/` and `tests/` directories; it does not overwrite them.

## Structure
One Markdown file per high-level feature (H1–H8). Each contains feature sections using the exact sub-feature code and name, and individual test cases using the exact requirement ID. Every case preserves the source `must` and `accept` statements, roles and coverage snapshot.

- 8 high-level feature files
- 107 sub-features
- 164 requirement-level test cases

## High-level feature files
- [H1 — Access and the shell](./H1-access-and-the-shell.md) — 16 features, 24 requirements
- [H2 — Working the pipeline](./H2-working-the-pipeline.md) — 33 features, 52 requirements
- [H3 — Calendar and notifications](./H3-calendar-and-notifications.md) — 11 features, 15 requirements
- [H4 — Resale and team coordination](./H4-resale-and-team-coordination.md) — 12 features, 16 requirements
- [H5 — Labels, knowledge and tools](./H5-labels-knowledge-and-tools.md) — 7 features, 11 requirements
- [H6 — Management views and reporting](./H6-management-views-and-reporting.md) — 14 features, 23 requirements
- [H7 — Lead intake and distribution](./H7-lead-intake-and-distribution.md) — 6 features, 10 requirements
- [H8 — People and attendance](./H8-people-and-attendance.md) — 8 features, 13 requirements

## Regression
Run [regression-run.md](./runs/regression-run.md) after every fix. It is a short repeatable baseline, separate from full feature testing.

## Execution safety
Use QA/staging only. Dedicated accounts and isolated data are required for batch pulls, routing, imports, user administration and attendance. Owner-only areas need an owner QA account; source inventory notes those screens were not walked live.
