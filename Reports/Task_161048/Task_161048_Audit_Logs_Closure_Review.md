# Task 161048 - Audit Logs > Record Management > Broadcast Events - Closure Review

Test date: 2026-10-20 | Env: https://qaweb360plus.360awareqa.com/ | Account: QA admin (ntranhoang.vu) | Method: real UI execution in Chrome

## 1. Requirement Summary (source: ADO Task 161048 / BE 161250 / Story 161047)
- [Task 161048](https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/161048) - State **Resolved** (not Closed). Acceptance Criteria field is empty; requirements come from the Description. No comments, no attachments (the "examples attached" referenced in the description are not present).
- R1 audit logs for Broadcast Event Create, Edit, Permanently Delete. R2 audit log for Broadcast Event Response Create. R3 filter by Event Type: Broadcast Event, Broadcast Event Response. R4 columns: Username, Event Name, Event Description, Entity Type (=Broadcast Event), Entity Name (=Broadcast Unique ID), Additional Information, IP Address, Session ID, Date/Time.
- Work item correction: the supplied parent **161074 is an unrelated Closed bug** (FEMA POI Rule). The real parent Story is [161047](https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/161047) (Active). BE task [161250](https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/161250) is Resolved.

## 2. Existing bugs
| Bug | State | Note |
|---|---|---|
| [162810](https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162810) Entity Type incorrect name | **Closed** (not Active as stated) | New records show "Broadcast Event" - verified fixed. Historical Sep-2026 rows still show Entity Type "Broadcast Project Singular Feg" / Entity Name "Broadcast Event" (legacy data, not re-created). |
| [163042](https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/163042) Saving draft again generates new Broadcast ID | Resolved | Verified: re-saving a draft produced no new ID and no extra Create audit. |
| 162067, 162153, 162172, 162174 (Broadcast Templates audit) | Closed | Different feature (Workspace Settings templates), out of scope. |

## 3. Test Execution Summary
Total requirements 4 (+ story-level scope) | Test cases 15 | PASS 10 | FAIL 1 | NEEDS CLARIFICATION 1 | NOT TESTED 3 | BLOCKED 0 | Known-bug scenarios 0.
Synthetic data: draft "AI_QA_TEST_AUDIT_01" saved (Broadcast ID 832), edited to "..._EDIT", then deleted via UI. Never sent; no recipients, no notifications.

## 4. Failed Scenarios
- **TC-08 (R3) FAIL** - Record Management > Filter > Entity Types lists 48 values (Alert ... Workspace Setting); none is "Broadcast Event" or "Broadcast Event Response". Event Name filter only has generic values (Create Record, Edit Record, Delete Record Permanent...). The required "filter by Event Type: Broadcast Event, Broadcast Event Response" is not available. Searching "Broadcast Event" works as a workaround, but is not the specified filter. No matching ADO bug found.

## 5. New Defects
- Candidate (not yet filed): "[Audit Logs > Broadcast Events] Entity Types filter has no Broadcast Event / Broadcast Event Response option". Not created in ADO because the required "Found In" build number is unknown (same blocker as earlier runs). Link to Story 161047 and Task 161048 once provided.

## 6. Blocked / Not Tested / Needs Clarification
- TC-11 Broadcast Event Response Create audit - NOT TESTED (needs a sent event and a recipient response; sending is outside the safe-data rules for this run).
- TC-13 permission / restricted-user access - NOT TESTED (no restricted account supplied).
- TC-14 date-range validation, pagination beyond page 1, record detail view - NOT TESTED.
- TC-03b NEEDS CLARIFICATION - Edit audit Additional Information reads "Field(s) Changed: name: 3974--1-Name => 4243--1-Name"; values look like internal keys rather than the title entered. Spec defers to "examples attached", which are missing.

## 7. Regression
Neighbouring Record Management behavior (View Page audit rows, search, Date/Time ascending sort, 12-hour timestamps) worked. Entity Name for broadcasts is the numeric Broadcast ID (e.g. 832) per requirement.

## 8. Acceptance Criteria Coverage
No formal AC in ADO; Description items R1 verified (Create/Edit/Permanent Delete all logged), R2 not verified, R3 failed, R4 verified except Additional Information format.

## 9. Remaining Risks
Response audit unverified; missing filter; legacy rows with wrong Entity Type; unrelated KML error dialog seen on Manage > Projects (not part of this task).

## 10. Final Recommendation: NOT READY TO CLOSE
Required Event Type filter is missing and the Response audit is unverified. Task state in ADO is left unchanged.
