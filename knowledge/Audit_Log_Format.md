# Audit Logs > Record Management > Broadcast Events: expected row format

Source: example workbook "Audit Logs Record Management Broadcast Events - recipient examples.xlsx" supplied by the user (2026-10-29; copy not stored here). Related tasks 161048 / 161250, bugs 163229 (Resolved), 163388, 163389 (New). Wording marked (?) needs BA confirmation.

Columns: Username | Event Name | Event Description | Entity Type | Entity Name | Additional Information | IP Address | Session ID | Date/Time

| Action | Username | Event Name | Entity Type | Entity Name | Additional Information | Session ID |
|---|---|---|---|---|---|---|
| Create event | user email | Create Record | Broadcast Event | event id | event title | UI session id |
| Edit event | user email | Edit Record | Broadcast Event | event id | `Field(s) Changed: [Field]: [Previous] => [New]` (example `Priority: Critical => High`) | UI session id |
| Delete event | user email | Delete Record Permanent | Broadcast Event | event id | event title | UI session id |
| Response by UI user | user email | Create Record | Broadcast Event Response | event id | `[Response] - [Comment]` e.g. `Acknowledge Message - I'm safe` (?) | UI session id |
| Response via email link | recipient email | Create Record | Broadcast Event Response | event id | same | `N/A - Email link submission` |
| Response via SMS link | recipient mobile number | Create Record | Broadcast Event Response | event id | same | `N/A - SMS link submission` |
| Response via push | recipient user email | Create Record | Broadcast Event Response | event id | same | `N/A - Push submission` |

Event Description for Create/Edit/Delete: "Log entry for each time a user creates a new record." / "...edits an existing record." / "...permanently deletes a record."

## Observed on build 5.0.0.942 (email link response, events 2319/2320)
- Username "mobile" (expected recipient email); Session ID empty; Additional Information "Acknowledged Message - " (comment missing; questionnaire rows list only answers).
- Create Record for the Broadcast Event: Additional Information empty (expected title).
- Entity Type filter now offers "Broadcast Event Response" (missing on 875). Not tested: SMS, push, Edit Record, Delete Record Permanent.
- Questionnaire response format is not defined in the example (needs BA).

## ADO expectations (from the ADO digest, 2026-10-29; states re-read on ADO the same day)
| Bug | Expectation | State |
|---|---|---|
| 163466 | Email response: Username = the email address used to respond (not "mobile") | Closed (Verified), Found In 5.0.0.972 |
| 163467 | SMS response: Username = the SMS phone number (copied from 163466) | Closed (Verified) |
| 163468 | Questionnaire response: Additional Information = `[Question] - [Answer] - [Comment]` | Closed |
| 163501 | Edit event: field names Category and Priority with readable text values (not categoryId/priorityId and ids) | Closed (2026-10-30) |
| 163389 | Create Record of a Broadcast Event: Additional Information = event title | Closed (Verified) |
| 163229 | Response submissions are audited; entity type Broadcast Event Response | Closed (Verified) |
| 163230 / 163231 / 163198 / 163042 / 163200 | Edit records the actual changed field(s); Make a Copy creates one Create row; filters; Draft re-save keeps id and name | Closed |
Spec gaps (digest, Batch 034): anonymous actor, session and response format fields beyond the above are not specified in ADO; the Session ID values "N/A - Email link submission" etc. come from the user's example workbook only. My bug 163388 (Username, Session ID, Additional Information) overlapped 163466/163467/163468 and is no longer accessible in ADO (404 on 2026-10-29); re-test these rows on the current build (972 or later) before any new filing.
