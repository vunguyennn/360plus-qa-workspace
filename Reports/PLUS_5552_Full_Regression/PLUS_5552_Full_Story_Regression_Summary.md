# PLUS-5552 (Story 161047) Audit Logs > Record Management > Broadcast Events - Full Regression Summary

Date 2026-10-20 (22:10-22:35 ICT) | QA https://qaweb360plus.360awareqa.com/ | QA admin account | Real Chrome UI | Evidence: `Evidence/`

## 1. Story and tasks
[Story 161047](https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/161047) (Active): Workspace Admin can view audit history for Broadcast Event record management. [Task 161048](https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/161048) FE and [Task 161250](https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/161250) BE (both Resolved) share one description:
- R1 audit Broadcast Events **Create, Edit, Permanently Delete**
- R2 audit **Broadcast Event Responses Create**
- R3 filter by Event Type **Broadcast Event, Broadcast Event Response**
- R4 columns Username, Event Name, Event Description, Entity Type (Broadcast Event), Entity Name (Broadcast Unique ID), Additional Information, IP, Session ID, Date/Time ("examples attached" - no attachments exist).
Acceptance Criteria fields are empty; no comments. Send, Follow-up, Cancel and Complete are **not** listed as audited actions, so they are N/A.

## 2. Existing bugs
| Bug | State | Decision |
|---|---|---|
| 163200 Saving a Draft again generates random Name changes | **Active** | SKIPPED_ACTIVE_BUG (no-change re-save; Send also logs a random-name Edit row - same symptom) |
| 163198 Broadcast Event filter missing from Event Name and Entity Types | Resolved | Retested: **partially fixed** (see TC-04) |
| 162810 Incorrect Entity Type name | Closed | New rows correct; legacy Sep rows unchanged |
| 163042 Saving draft again generates new ID | Closed | Not re-run |
| 162172 Broadcast **Template** audit logged three times | Closed | Different entity; related to B3 |
| 65282, 134314 | New | Other audit pages; out of scope |

## 3. Test data
| Event ID | Title | Actions | Final |
|---|---|---|---|
| 919 | AI_QA_TEST_AUDIT_161047_SEND -> _SEND_V2 | Draft 22:18, edit Title/Subtitle/Category/Priority 22:19, Send (email only) 22:21, Acknowledge response 22:27, Follow-up, Complete | Completed |
Reused from earlier today: 852 (send, 3 responses, follow-up, cancel), 865 (Make a Copy, send, complete), 837/838 (draft create/edit/delete). Only vunguyen@appvity.com received notifications.

## 4. Audit verification
| Event | Action | Expected | Actual | Result |
|---|---|---|---|---|
| 919 | Create draft | Create Record, Broadcast Event, 919 | As expected | PASS |
| 919 | Edit Title, Subtitle, Category, Priority | Edit Record listing the changed fields | Only "name: 425--1-Name => 8115--1-Name" | **FAIL (B2)** |
| 919 | Send | not required | Edit Record with random name change | SKIPPED (163200) |
| 919 / 852 | Recipient response (Ack / Need Help) | Broadcast Event Response Create record | **No record** (also none for 852's 3 responses) | **FAIL (B1)** |
| 919 / 852 / 865 | Follow-up, Cancel, Complete | not documented | none | N/A |
| 865 / 838 | Make a Copy | 1 Create Record | **2 Create Record rows** | **FAIL (B3)** |
| 837 / 838 | Permanent delete | Delete Record Permanent | Present; history kept | PASS |

## 5. Passed areas
Navigation and breadcrumb (Audit Logs > Record Management); 9 required columns; Entity Type filter now offers Broadcast Event and filters correctly; filters persist after reload; individual Clear and Clear All; no-results state; search by event ID and by username; default newest-first order; pagination (pages 1-2 contiguous, no duplicates); Create and Permanent Delete audits; Entity Name = Broadcast ID; actor and 24-hour DD-MM-YYYY timestamps.

## 6. New candidate defects (NOT filed - see section 11)
| ID | Task | Title | Severity |
|---|---|---|---|
| B1 | 161250 / 161048 | [Audit Logs > Broadcast Events] Broadcast Event Response submissions are not recorded in Record Management (no Broadcast Event Response entity or rows) | High |
| B2 | 161250 | [Audit Logs > Broadcast Events] Edit Record audit does not record the changed fields (Title, Subtitle, Category, Priority); only an internal "name" key change is shown | Medium |
| B3 | 161250 | [Audit Logs > Broadcast Events] Make a Copy creates two Create Record audit entries for one new event | Low |
| 163198 | 161048 | Failed retest (existing bug): Event Name filter still has no Broadcast option; Entity Types has Broadcast Event but no Broadcast Event Response | - |
Duplicate check: no existing Audit Log bug covers B1, B2 or B3 (searched all bugs titled "Audit Log"). B2 is related to but distinct from 163200 (163200 = unchanged re-save; B2 = real changes not captured).

## 7. Failed test cases
TC-04, TC-05, TC-13, TC-16, TC-19.

## 8. Blocked / not tested / clarification
- NOT TESTED: audit detail view (rows are list-only; no detail dialog was found), permission/role isolation (no restricted account), dark mode/responsive widths.
- NEEDS CLARIFICATION: expected Event Name/Event Description/Additional Information content ("see examples attached" - attachments missing); legacy September rows still show Entity Type "Broadcast Project Singular Feg" and internal Entity Names.

## 9. Results
25 test cases: PASS 13, FAIL 5, SKIPPED_ACTIVE_BUG 2, N/A 1, NOT TESTED 2, NEEDS CLARIFICATION 2.

## 10. Remaining risks
Response auditing absent; edit audits not useful for "what changed"; Active 163200 still open.

## 11. Recommendation: NEW DEFECTS FOUND
Story not ready to close. ADO bug creation requires "Found In"; recent bugs used builds 5.0.0.857-5.0.0.871 and QA redeploys several times a day, so the current build cannot be confirmed from the UI. Bugs B1-B3 are ready to file once the build is supplied. No ADO states were changed.

## Filed 2026-10-21 (build 5.0.0.875, State New, Assigned Vu Nguyen, tags "Vu Nguyen; AI_QA")
| Bug | Title | Parent / Related | Severity |
|---|---|---|---|
| 163228 | Favorites > Rename > Cancel and Save buttons not aligned to right edge of dialog content | 160619 / 161680 | 4 - Low |
| 163229 | Audit Logs > Broadcast Event Response submissions not recorded | 161047 / 161250, 161048 | 2 - High |
| 163230 | Audit Logs > Edit Record audit does not record actual changed fields | 161047 / 161250, 163200 | 3 - Medium |
| 163231 | Audit Logs > Make a Copy creates two Create Record entries | 161047 / 161250 | 3 - Medium |
| 163232 | Operational Logs > Whitespace-only Title shows generic save error | 162320 / 162322 | 4 - Low |
Not filed (already exist): 163219 (no delete confirmation), 163222 (paginator), 163224 (Rename Esc).
Regression candidate (not filed, Closed bug): 163112 - Rename New Name field still empty on 5.0.0.875.
Synthetic data left: Broadcast draft 1936 AI_QA_TEST_AUDIT_RECHECK875_V2 (evidence), event 1937 ..._COPY (Active, sent to vunguyen@appvity.com only).
