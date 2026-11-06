# Case Study - Audit log: a record exists is not the same as the format is correct (CS-010)

## Context
Bug 163229 (Broadcast Event Response not recorded in audit log), Resolved. Retest 2026-10-26 on build 5.0.0.942.

## Observed Problem (verified)
First retest returned PASS because a "Create Record / Broadcast Event Response" row existed and the Entity Types filter listed it. The user then supplied the example workbook; comparing column by column showed Username "mobile" (expected recipient email), Session ID empty (expected "N/A - Email link submission"), Additional Information "Acknowledged Message - " (expected "[Response] - [Comment]", comment missing; questionnaire rows lack the comment) and an empty Additional Information on the Broadcast Event Create Record row. New bugs 163388 and 163389 were filed (user request).

## Root Cause
The retest compared against the bug text (record missing), not against the sample/format that the tasks (161048/161250) describe.

## Incorrect Approach
PASS on existence; not asking for or looking for a format sample; testing only the email channel but writing a general verdict.

## Improved Approach
For audit/export/report features: obtain the sample or spec first, compare every column, test each channel (email, SMS, push, UI user), test Create/Edit/Delete, and state untested channels as NOT TESTED. Format reference: `knowledge\Audit_Log_Format.md`.

## Permanent Rule
`qa-core.md` "Verification gates - Spec before PASS".

## Verification Checklist
- [ ] Sample/spec located  - [ ] Every column compared  - [ ] Each channel listed as tested or NOT TESTED  - [ ] Create, Edit, Delete rows checked

## Sources
Events 2319 (email, no comment), 2320 (questionnaire with comment); bugs 163229, 163388, 163389; build 5.0.0.942.

## Confidence
Verified (observed). Wording "Acknowledge" vs "Acknowledged" and questionnaire format need BA confirmation.

## Postscript 2026-10-29
ADO shows the same defects tracked by the team as 163466 (email Username), 163467 (SMS), 163468 (questionnaire comment) and 163501 (Edit field text), all Closed or Resolved; 163229 and 163389 Closed (Verified). Bug 163388 is no longer accessible. See CS-016 and Audit_Log_Format.md.
