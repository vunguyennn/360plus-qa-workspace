# Operational Log Full Retest Report (Story 162320)
Date 2026-10-19; QA https://qaweb360plus.360awareqa.com/ (project 15655); existing session.

## Summary
- Tasks reviewed 7: 162321, 162322, 162323 (mockup), 162434, 162435, 162661/162664 (Alias, not testable here).
- Existing Active bugs 6 (no New): 163104, 163105, 163106, 163107, 163109, 163129. Their exact scenarios were excluded. 163104 and 163129 were Resolved earlier today and are Active again.
- Scenarios 17: Passed 10, Failed 4, Blocked 1, Not tested 2.
- New unique defects 2; Azure DevOps bugs created 0 (see below).

## Results
| TC | Task | Feature | Scenario | Expected | Actual | Status | Bug |
|---|---|---|---|---|---|---|---|
| TC-01 | 162321 | Notes List | Search by title and by created-by; no-result empty state | Filtered results; "No results found" message | Title search returned 2 matching notes; Created-by search 54 of 67; nonsense term shows "No results found" | PASS | None |
| TC-02 | 162321 | Notes List | Sort by Title ascending/descending and pagination (6-10 of 67) | Sorted order and page navigation work | Both sort directions reorder alphabetically; page 2 shows records 6-10 of 67 | PASS | None |
| TC-03 | 162321 | Notes List | Show/Hide Columns: hide and re-show Note | Column toggles individually | Note hidden and restored correctly | PASS | None |
| TC-04 | 162321 | Notes List | Show/Hide Columns: user-record columns (Full Name, Username, Email, Mobile, Phone) | Available via column visibility controls (story requirement) | Menu offers only Title, Type, Note, Created by, Created, Last Update | FAIL | 163070 (Closed, same issue: possible regression) |
| TC-05 | 162322 | Create Operational Log | Title required validation | "Title is required." and Next disabled | Message shown, Next disabled | PASS | None |
| TC-06 | 162322 | Create Operational Log | Title with HTML-like text, ampersand entity, quotes, % $ # @ ! and emoji | Saved and shown literally | Saved; list shows the text literally (no HTML rendering) | PASS | None |
| TC-07 | 162322 | Create Operational Log | Title of about 350 characters (Standard Note comparison) | Same behavior as Standard Note (reused field) | Operational Log: Next works, Save fails with "Unable to save the operational log. Please try again." and nothing is created. Standard Note with the same title saves (truncated to 200 chars) | FAIL | New defect candidate NEW-1 (Azure DevOps ticket not created, see report) |
| TC-08 | 162322 | Create Operational Log | Cancel without saving (entry dialog) | Entry not added | Cancelled entry left no row | PASS | None |
| TC-09 | 162322 | Operational Log entry | Save an entry with an empty note, no Collect | Not specified | Entry saved as a blank row | NOT TESTED | Clarification: Note not stated as required |
| TC-10 | 162322 | Operational Log entry | Delete an entry | Confirmation as in Figma ("Delete selected operational log <date>?") | Entry removed immediately with no confirmation; removal only persists after Save (Cancel restores it) | FAIL | New defect candidate NEW-2 (Low) |
| TC-11 | 162322 | Operational Log | Search by note text (current text, superseded text, case, special characters) | Matches current text only | Current text found, superseded revision text not found, case-insensitive, special characters give no match without error | PASS | None |
| TC-12 | 162322 | Operational Log | Filters: Creator list; combined Creator + Media Type | Creators selectable; combined filtering | Creator dropdown lists "Vu"; Vu + Video returned no entry, Filters (2) shown | PASS | 163074 Closed (no regression) |
| TC-13 | 162322 | Operational Log | Revisions: selected revision details (fresh log, edited entry) | Date & Time, Creator, Note shown for the selected version | Version list and Date/Creator shown, but Note empty and Date & Time shown without time for every version | FAIL | 163071 (Closed, same symptom: possible regression) |
| TC-14 | 162322 | Operational Log | Info tab: edit Title, save, reload; metadata display | Title persists; creator and created/updated shown read-only | Edited title persisted after reload; Info tab shows Creator, Date & Time Created and Updated | PASS | None |
| TC-15 | 162322 | Notes List | Type column, Last Update, dialog titles | Per PLUS-6001 | Verified in earlier runs (PASS) | PASS | None |
| TC-16 | 162322 | Operational Log | Download All Linked Collects; Excel export cell contents; revisions-only-when-shown export rule | Per requirements 10, 11, 14 | Not executed in this run (CSV earlier included revision columns without revisions being shown) | NOT TESTED | Clarification needed on revision export rule |
| TC-17 | 162661/162664 | User Alias | Alias shown instead of name for Creator | Alias displayed | No designated test user to modify | BLOCKED | Needs QA user authorized for Alias edit |

## Failures
- **Possible regressions of Closed bugs (no new ticket):** 163070 (Show/Hide Columns lacks Full Name, Username, Email, Mobile, Phone) and 163071 (Revisions dialog shows blank Note and date-only Date & Time). Evidence: Operational_Log_Retest_Exports\FAIL_163070_*.jpg, FAIL_163071_*.jpg.
- **NEW-1 (Medium):** Operational Log Title around 350 characters cannot be saved ("Unable to save the operational log. Please try again."); a Standard Note with the same title saves truncated to 200. Evidence NEW_long_title_unable_to_save.jpg.
- **NEW-2 (Low):** Deleting a log entry shows no confirmation, unlike the Figma mockup (Confirm dialog).

## Azure DevOps bug creation
Not done. The Bug form requires the field "Found In" (build number, e.g. 5.0.0.823/825 on existing bugs). The tested build is not shown in the QA UI and I did not guess it. Titles and steps for both bugs are ready (see New Defects sheet); please give the build number and I will create them linked to Story 162320 and Task 162322. Duplicate search found no matching bug.

## Coverage gaps
- User Alias tasks (no authorized user), Excel cell contents / Download All Linked Collects / revisions export rule, permissions, time zone (excluded by 163109).
- Shared test data: another tester added a VideoStream Collect to AI_QA_TEST_Operational_Log_02 during the run, so revision checks used a fresh log (AI_QA_TEST_Operational_Log_03).
- Clarifications: empty entries are allowed; date filter applies to event date while the table shows created date.
