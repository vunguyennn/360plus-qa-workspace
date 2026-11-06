# Case Study — PLUS-5552 Broadcast Audit Logs (CS-006)

## Context
Story 161047; FE Task 161048, BE Task 161250 (identical description). Prompt gave "Story 161074" — that ID is an unrelated closed bug; the real parent is 161047. Sources: `Reports\Task_161048\`, `Reports\PLUS_5552_Full_Regression\`.

## Original Goal
Verify audit logs for Broadcast Event Create/Edit/Permanent Delete and Response Create, filter by event type, columns.

## Observed Problem (verified)
- Documented auditable actions are Create, Edit, Permanent Delete and Response Create. Send, Follow-up, Cancel, Complete are NOT documented as audited — their absence is not a defect.
- Create/Delete audits worked; the Edit audit shows only an internal "name" key change, not the edited fields; Make a Copy logged two Create rows; recipient responses created no audit row and no "Broadcast Event Response" entity type exists; Entity Types filter gained "Broadcast Event" but Event Name has no broadcast option (163198 failed retest).
- 163200 (Active) covers random name changes on unchanged re-save — skipped; "Send" also logs a random-name Edit (same symptom).
- Prompt states were stale: 162810 and 163042 Closed.

## Root Cause
Requirement gaps (examples "attached" never existed) and assuming all lifecycle actions are auditable.

## Incorrect Approach
Reporting missing audit rows for undocumented actions; re-saving drafts to rediscover 163200; assuming audit content format without examples.

## Improved Approach
Derive the auditable list from the task text; create synthetic events (`AI_QA_TEST_AUDIT_161047_*`), do independent actions (edit with real changes, copy, respond), search the audit by event ID / "Broadcast Event", compare rows with the action performed; mark content format NEEDS CLARIFICATION.

## Permanent Rule
`story-regression.md`, `requirements-analysis.md`, `active-bug-exclusion.md`.

## Verification Checklist
- [ ] Each assertion maps to a documented action  - [ ] Events and times recorded in Test Data  - [ ] 163200-type scenarios skipped

## Sources
Bugs 163198, 163200, 162810, 163042; filed 163229, 163230, 163231.

## Confidence
Verified.
