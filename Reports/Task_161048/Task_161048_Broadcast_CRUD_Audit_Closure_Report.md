# Task 161048 - Broadcast Event CRUD & Audit Log - Closure Report

Date 2026-10-20 | QA https://qaweb360plus.360awareqa.com/ | Account ntranhoang.vu (QA admin) | Real UI execution in Chrome. Evidence: `Task_161048_Evidence/`

## 1. Requirement summary
- [Task 161048](https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/161048) (Resolved): audit logs for Broadcast Event Create, Edit, Permanently Delete; Broadcast Event Response Create; filter by Event Type (Broadcast Event, Broadcast Event Response); columns Username, Event Name, Event Description, Entity Type, Entity Name (Broadcast Unique ID), Additional Information, IP, Session ID, Date/Time. Acceptance Criteria field is empty; no comments or attachments.
- The supplied "Parent Story 161074" is an unrelated closed FEMA POI bug. Real parent: [161047](https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/161047) (Active). BE [161250](https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/161250) Resolved.

## 2. Knowledge reviewed
`F:\Claude\requirement` does not exist; the folder is `F:\Claude\Requirements`. Read `Broadcast Event knowledge.docx` (Tasks 161040 Create/Edit, 161039 List, 161134 Quick Actions, 161135 Click Row, 161136 Follow-up, 161602 History, and others). It has no audit-specific content. Documented: Save as Draft; Edit/Delete only for Draft or Scheduled; Make a Copy creates a draft; History quick action; Title*, Subtitle*, Message*, Category*, Priority* marked required.

## 3. Existing bugs
| Bug | State | Decision |
|---|---|---|
| 162810 Entity Type incorrect name | Closed (not Active) | New records show "Broadcast Event" - verified fixed; legacy Sep-2026 rows still show "Broadcast Project Singular Feg". |
| 163042 Draft re-save generates new ID | Resolved | Verified fixed (re-saves keep one ID, no extra Create). |
| 162067/162153/162172/162174 | Closed | Broadcast Template audit, out of scope; 162172 (three audits instead of one) resembles TC-19. |
No Active or New bugs found, so nothing was excluded.

## 4. Synthetic data (all deleted at end)
| Event ID | Title | Actions | Final |
|---|---|---|---|
| 837 | AI_QA_TEST_AUDIT_161048_DRAFT, then ..._VALIDATION (special chars + ~230 chars) | Create (blank title), edit, refresh, cancel-edit, edit with special chars, History, delete | Deleted 11:59 |
| 838 | Copy of 837 renamed AI_QA_TEST_AUDIT_161048_DELETE | Make a Copy, rename, cancel delete, confirm delete | Deleted 11:57 |
Nothing was sent or scheduled; no recipients selected; no notifications.

## 5. Audit verification
| Event | Action | Expected | Actual | Result |
|---|---|---|---|---|
| 837 | Save draft | Create Record | Create Record, Entity Type Broadcast Event, Entity Name 837, user, time | PASS |
| 837 | Edit x2 | Edit Record | 2 Edit Record rows, "Field(s) Changed: name: a => b" | PASS (values are key-like, see 8) |
| 837 | Cancel edit | none | none | PASS |
| 837 | Delete | Delete Record Permanent | 1 row; earlier rows still present after delete | PASS |
| 838 | Make a Copy + rename | 1 Create + 1 Edit | **2 Create rows** + 1 Edit | FAIL |
| 838 | Delete cancel / confirm | 1 Delete | 1 Delete Record Permanent | PASS |
| any | Filter by Broadcast Event / Response | Entity-type option | Entity Types list (48) has neither | FAIL (TC-21, from 2026-10-20 first run) |

## 6. Failed
- TC-19 Make a Copy writes two Create Record audit rows for the same event 838 (related to Closed 162172).
- TC-21 No Event Type filter option for Broadcast Event / Broadcast Event Response.
- TC-09 Delete confirmation dialog drops `<b>` from the title (shows `...VALIDATION &"' 0123...`) while the list shows it literally.

## 7. New defects
Candidates, not filed in ADO (the required "Found In" build is unknown and I will not guess): TC-19, TC-21, TC-09.

## 8. Needs clarification
- TC-02 Save as Draft accepts an empty Title (*). History and list show blank titles.
- TC-08 A ~230-char title stretches the list row and pushes the other columns out of view.
- TC-13 Drafts show Sent Date and Sent By values.
- Edit audit Additional Information shows key-like values ("1030--1-Name => 5448--1-Name") instead of titles; "examples attached" are missing.

## 9. Blocked / not tested
- TC-23 Edit/Delete of Scheduled or sent events: needs scheduling or sending, not authorized.
- TC-24 Broadcast Event Response Create audit: needs a sent event and a response.
- TC-25 Permissions / restricted user: no account.

## 10. Results
25 test cases: PASS 16, FAIL 3, NEEDS CLARIFICATION 3, BLOCKED 2, NOT TESTED 1.

## 11. Recommendation: NOT READY TO CLOSE
Required filter is missing, the Response audit is unverified, and Make a Copy produces duplicate Create audit rows. Create, Edit and Delete audit for drafts work correctly. Task state in ADO was not changed.
