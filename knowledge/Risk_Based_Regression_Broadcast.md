# Risk-based regression pack - Broadcast (build-change smoke + deep list)

Sources: `ADO_Digest\Rules_08_Broadcast_Events_360_Reach.md`, `Bugs_Index.md`, `Gaps_Index.md`, session retests. IDs are ADO; re-read states before use. Mark each item P/F/NT in `Coverage_Matrix_Broadcast.md`.

## A. Smoke after every build change (about 10 calls; skill qa-build-smoke)
1. Avatar > About build logged. 2. Broadcast list loads (All range) with cards and counts. 3. New event dialog opens, template list loads, Review shows counts (do not send). 4. Operator details of an existing event shows recipients and responses. 5. Audit log Record Management opens and search by event id works. 6. Avatar > About again if build seems to differ.

## B. Deep list by risk
| Risk | Why | Check | IDs |
|---|---|---|---|
| Audit log content | 8+ defects in the last week; format spec only partly in ADO | Create/Edit/Delete/Response rows vs `Audit_Log_Format.md` (Username, Additional Information, Session ID, field names as text) | 163466, 163467, 163468, 163501, 163229, 163389, 163230, 163231 |
| Count mismatch under filters | Closed but reproduced on 920 | Header Completed/Active vs rows with Category/Priority filter | 162344 |
| Make a Copy | two defects fixed on 942; audit duplicates | Copy keeps channels, mode, recipients? list and cards refresh; one Create audit row | 163340, 163341, 163231 |
| Recipient picker | checkbox state | tick shows in dropdown and list; row click vs checkbox | 163355 |
| Template behaviors | adds recipients; PDF retention on copy; Subtitle conflict | Review counts after template, copy keeps PDF, required fields | 161010, 161244, CS-011 |
| Questionnaire | conditional logic and answers visible | CS-013 checklist; comment in audit (163468) | 161038 family |
| Reach license gating | entry points and scheduled sends after expiry | hide Broadcast when license expired; scheduled event after expiry | 162963, 163398, 163396 |
| Lifecycle | follow-up, cancel, complete | titles/states, activity date, History | 163339 (Activity/Sent date), 163326 (Active) |
| Time | schedule and filters | past time scheduling (BA-01), DST in date filters | 160972, BA-01 |

## C. Do not repeat
Active bugs are excluded for the exact scenario only. Never resend notification-bearing events (ledger).
