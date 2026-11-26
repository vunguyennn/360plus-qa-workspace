---
trigger: always_on
description: Rule — Test Data Safety
---

# Rule — Test Data Safety

**Purpose:** protect real data and real recipients.
**Trigger:** any test that creates, edits, sends or deletes data.

## Mandatory
- Prefix new synthetic records `AI_QA_TEST_` (use a task suffix, e.g. `AI_QA_TEST_AUDIT_161047_`).
- Modify/delete only records created in this run; never other users' records; do not change unrelated workspace settings or security roles; restore settings you changed (e.g. Time Format).
- Preserve failure evidence before cleanup; list test data and cleanup status in the report.
- Notifications (SMS/Email/Push) only to verified controlled QA recipients named in `Account/` fixtures and only when the current request authorizes sending. A request to test or retest a flow that needs a send ("test luôn", a retest of a send/response bug) authorizes ONE send to the single approved recipient; anything wider (more recipients, SMS, follow-ups to others) needs an explicit yes. Before sending, read the Review step recipient/channel counts; if the count is larger than the recipients you chose, do NOT send (see CS-007). Prefer a single approved recipient.
- Do not spam other testers: the QA workspace is shared and other testers' events can reach the same phone/mailbox.

## Prohibited
Sending to customers or unverified recipients; deleting history/audit data; printing credentials from `Account/` anywhere.

Related: CS-007.

## Templates add recipients (added 2026-10-29, CS-011)
- A Broadcast template can add recipients (observed: template "Vu - Question Easy - PDF" added 21 recipients on top of the 1 chosen; Review showed Total 22). Always read the Review counts after choosing a template. Remove the extra rows on the Recipients step (select all, untick your own row, Remove selected) and re-read Review: Total must equal the recipients you chose before Send.
- Draft/Cancel without saving is safe; "Send Now" is not undoable.
