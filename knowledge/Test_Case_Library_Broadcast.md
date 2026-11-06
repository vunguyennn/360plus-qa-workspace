# Test case library - Broadcast (stable IDs, reuse in every report)

Source: CS-010, CS-011, CS-013 and `Reports\Broadcast_Full_Regression\cases.txt` (Q-01..Q-09 etc). Status columns are NOT stored here (see Coverage_Matrix_Broadcast.md). Reports must use these IDs and add new ones at the end.

## Template and send safety (TC-SEND)
| ID | Case | Expected |
|---|---|---|
| TC-SEND-01 | Pick a template, open Recipients and Review | Review Total equals the recipients you chose; if larger, remove template rows (CS-011) before Send |
| TC-SEND-02 | Email-only send | Push 0, SMS 0, Email 1, "All 1 recipients" |
| TC-SEND-03 | Mobile Number field with approved number | Accepted or VoIP warning; record, do not force (CS-007) |
| TC-SEND-04 | Schedule with a past time | needs BA (BA-01); do not use for sends |

## Questionnaire (TC-QST)
| ID | Case | Expected |
|---|---|---|
| TC-QST-01 | Template "Vu - Question Easy - PDF" sets mode, step, 8 questions, PDF | as CS-013 |
| TC-QST-02 | Response page initial state | Q1, Q7, Q8 visible; Submit disabled; Q1 Required; tokens replaced |
| TC-QST-03 | Q1=Yes | Q2 and Q4 shown, Q3 hidden; Submit disabled until Q4 answered |
| TC-QST-04 | Q4=Yes | Q5 required shown, Q6 hidden |
| TC-QST-05 | Q1=No | Q3 shown, Q2/Q4 hidden; Submit enabled |
| TC-QST-06 | Submit with Multi-select and Short text and comment | success; operator view columns hold each answer and comment |
| TC-QST-07 | Reopen link after submit | needs observation (NT) |
| TC-QST-08 | PDF link in email and page | downloads (NT) |
| TC-QST-09 | Follow-up/Cancel keeps Questionnaire mode locked | PASS (920) |

## Audit log format (TC-AUD) - compare with `Audit_Log_Format.md`
| ID | Case |
|---|---|
| TC-AUD-01 | Create event row: title in Additional Information |
| TC-AUD-02 | Edit event row: `Field(s) Changed: [Field]: [Previous] => [New]` |
| TC-AUD-03 | Delete event permanent row |
| TC-AUD-04 | Response by email link: Username recipient email, `[Response] - [Comment]`, Session ID `N/A - Email link submission` |
| TC-AUD-05 | Response by SMS link (mobile number, `N/A - SMS link submission`) |
| TC-AUD-06 | Response by push (user email, `N/A - Push submission`) |
| TC-AUD-07 | Response by UI user (user email, session id) |
| TC-AUD-08 | Entity Types filter lists Broadcast Event and Broadcast Event Response |
| TC-AUD-09 | Questionnaire response row content and comment (needs BA-06) |

## Operator
| ID | Case |
|---|---|
| TC-OPR-01 | Responded counts and chip, list Responded column |
| TC-OPR-02 | Questionnaire answers visible per recipient (columns) |
| TC-OPR-03 | Make a Copy: channels and Response Mode copied, list and cards refresh without reload (163340, 163341) |

## Added 2026-10-29 (areas from the ADO digest; statuses in Coverage_Matrix_Broadcast.md)
| ID | Case | Notes |
|---|---|---|
| TC-SMK-01..06 | Build smoke (skill qa-build-smoke) | build, list, new dialog+templates, details, audit search |
| TC-ROLE-01.. | Role x action matrix | see Role_Action_Matrix.md |
| TC-TIME-01.. | Schedule, date range, audit Date/Time, DST | see Time_Handling_Notes.md |
| TC-RESP-01.. | Viewport classes 600/960/1280/1440/1600 | see Responsive_Breakpoints.md |
| TC-EXP-01 | Export header on/off and Date Range (all list exports) | tools\Compare-ExcelExport.ps1 |
| TC-EXP-02 | Export row count equals UI count (recipients, history, list) | same |
| TC-NEG-01..10 | Boundary and negative data | Boundary_Negative_Data.md |
| TC-AUD-10 | Edit event row shows Category and Priority as text, not ids (163501) | Closed in ADO (2026-10-30) |
| TC-AUD-11 | Questionnaire row `[Question] - [Answer] - [Comment]` (163468) | closed in ADO, re-test on current build |
