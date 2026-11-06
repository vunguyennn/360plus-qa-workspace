# Boundary and negative data (reuse in new tests; prefix every record `AI_QA_TEST_`)

Expected results: write from the requirement when it exists (`ADO_Digest\Rules_08...`); otherwise record observed behavior and mark NEEDS CLARIFICATION (never invent).

| ID | Field / area | Values to try | Expected |
|---|---|---|---|
| TC-NEG-01 | Title | empty; 1 char; very long (300+); only spaces; HTML like `<b>x</b>`; emoji; Vietnamese `Thong bao khan cap - dau tieng Viet` | required label enforced; no layout break; escaped in email and response page |
| TC-NEG-02 | Subtitle/Message tokens | `[category]`, `[priority]`, `[Workspace Name]`, unknown `[foo]` | known tokens replaced (observed on response page), unknown unchanged (needs observation) |
| TC-NEG-03 | PDF | wrong type (.png), 0 KB, very large, two files | PDF only, one file; clear error (needs BA on size limit) |
| TC-NEG-04 | Email recipient | invalid format, duplicate, same email as user | invalid rejected; duplicate not double-counted (Review Total) |
| TC-NEG-05 | Mobile Number | approved number, VoIP, with and without country code | VoIP may be rejected (CS-007) |
| TC-NEG-06 | Schedule | past time (BA-01), now, far future, DST boundary date | past time needs BA; do not use for sends |
| TC-NEG-07 | Questionnaire | no questions, single selection without options (BA-04), required unanswered, 8+ questions, long question text | Next needs at least one question; Submit blocked until required answered |
| TC-NEG-08 | Response | double submit, reopen link after submit, submit after Cancel/Complete | needs observation (NT); original link after Complete shows content only |
| TC-NEG-09 | Filters | clear all, each chip alone, all chips, search with special characters | rules in `ui-filter-chips.md` |
| TC-NEG-10 | Date range | empty list range, Today at midnight rollover, Month end 22:59 header | see Time_Handling_Notes |

Combination plan (pairwise, small): Response Mode (None, Standard, Questionnaire) x channel (Email, SMS, Push) x action (Send, Follow-up, Cancel, Complete) - 36 full combinations; run the pairwise cover of 9 (each mode with each channel and each action once) and log in `Coverage_Matrix_Broadcast.md`. SMS/Push are BLOCKED until a recipient route exists (CS-007).
