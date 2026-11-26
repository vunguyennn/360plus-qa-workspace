---
name: qa-broadcast-e2e
description: End-to-end QA of 360 Plus Broadcast Events — create synthetic events, send to approved QA recipients only, verify delivery in Outlook/RingCentral, the email/SMS response webpage, follow-up, cancel, complete, Activity panel and audit logs. Use for Broadcast Event, response page, SMS/email link, PLUS-5818, audit-log lifecycle testing.
---

# QA Broadcast E2E

Safety first: follow always-on rule `test-data-safety`. Notifications go only to approved recipients from `Account\` fixtures, never print fixture secrets, and only when the request authorizes sending.

1. **Channels** — RingCentral inbox readable, Outlook signed in (the user signs in; Claude never enters passwords). If a domain is permission-blocked, ask the user to allow it.
2. **Event** — `AI_QA_TEST_<TASK>_`; one approved recipient. Direct mobile entry can be rejected (VoIP); user/role/AD-group choices can fan out to many devices or people. Read the **Review step counts** (Total / Push / Email / SMS) — if they exceed the recipients you chose, do not send (CS-007). Email-only to the approved address is the safe fallback.
3. **Send** — check sender list/status; find the message in Outlook by title; click the link button (it opens a new tab; opening it via script can give a blank page).
4. **Response page** — title/state, content, category icon, response controls; submit Acknowledge / Need Help (+ comment, special characters); verify in event details (recipient, response, comment, counts).
5. **Lifecycle** — follow-up to original recipients; Cancel (no follow-up); Complete (no follow-up). Use separate events for Cancel and Complete (Make a Copy loses recipients/channels: set them again). After each action open the ORIGINAL and the latest link; compare titles/content/eligibility.
6. **Activity panel** — only if a user recipient is approved; verify heading and event title separately; click-through target.
7. **Audit logs** — expected audited actions come from the task text only; search the audit by event ID; compare rows with the actions performed.
8. Clean up your drafts; record events, times, recipients; report via `qa-report-generator`.

Lesson: `knowledge\case-studies\CS-006, CS-007`; requirements: `Requirements\Broadcast Event knowledge.docx`.

## Additions (2026-10-29)
- **Templates**: choose the template in the Details step (88+ options; select via DOM `mat-option` text), then override Title/Subtitle with the `AI_QA_TEST_` prefix. The template may add recipients (CS-011): at Recipients select all, untick your own row, Remove selected; Review must show Total = your recipients. Push/SMS switches can be turned off to keep Email only.
- **Questionnaire response page**: only unconditional questions show at first; a Single Selection answer reveals/hides conditional questions live; required questions keep Submit disabled. Operator view shows answers as columns (Question 1..N) next to Response, Response Time and Additional Comments (CS-013).
- **Audit logs**: compare Broadcast Event and Broadcast Event Response rows with the example format in `knowledge\Audit_Log_Format.md` column by column (CS-010). Search the audit log by event id; sidebar can be collapsed and Event Description hidden so Additional Information and Session ID are visible.
- Screenshot only at Review, the response page after submit, the operator view and the audit rows; read everything else from the DOM.
- Fast path: JS recipes (verified V / unverified U) in `scripts\browser-snippets.md`; coverage and case IDs in `knowledge\Coverage_Matrix_Broadcast.md` and `Test_Case_Library_Broadcast.md`; update `Workspace\Test_Data_Ledger.md` and `Run_Log.md` at the end.
