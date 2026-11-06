# PLUS-6000 (Story 162320) Full Story Regression - Summary

Date 2026-10-20 (21:45-22:00 ICT) | QA https://qaweb360plus.360awareqa.com/ | Project 15655 | QA admin account | Real Chrome UI | Evidence: `Evidence/`

## 1. Story summary
[Story 162320](https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162320): structured operational logs; Alias shown for entry and revision Creator; Notes list user columns (Full Name, Title, Username, Email, Mobile, Phone) via column visibility; Table view only. Acceptance Criteria field is empty, so the requirements come from the Description fields.

## 2. Tasks reviewed (7)
162321 Notes List, 162434 Notes List BE, 162322 Operational Logs Create/Edit, 162435 Create/Edit BE, 162323 Mockup, 162661 / 162664 User Alias. Local folders `requirement`, `user guide`, `figma` do not exist under those names; prior reads of `Requirements`/`Guides` reused.

## 3. Bugs excluded or not re-run
| Bug | State | Skipped scenario |
|---|---|---|
| 163105 | Active | Clicking individual Collect names |
| 163106 | Active | Column/Collect clipping |
| 163109 | Active | Timezone (UTC-5) conversion, 12/24-hour checks |
| 163129 | Resolved (failed retest today) | Custom Collect display name after reopen |
| 163168 | Resolved (failed retest today) | Revision Note blank ("Unable to load revisions" banner also seen) |
Unlinked mobile bugs 163147/163148 (Android/iOS) are out of web scope. All other Notes/Operational Log bugs are Closed.

## 4. Execution summary
30 test cases: PASS 20, FAIL 3, BLOCKED 2, NOT TESTED 2, SKIPPED_ACTIVE_BUG 2 (covering 5 bugs); 3 NEEDS CLARIFICATION observations listed separately.

## 5. Passed areas
New Note submenu (Standard / Operational Log) and dialog titles; Type column placement; empty-note entry allowed; Note with special chars, Vietnamese and emoji saved and shown; long note truncated with full text on hover; Date & Time defaults to current time; keyword search (case-insensitive, trimmed, special characters, no-results state, Clear filters); Media Type filter (Image -> 0, Non Media -> all, single-select); Creator filter lists Alias "Vu"; date-range filter (excluding and same-day inclusive ranges); combined Creator + Media + Date + search; Clear all resets filters and search; Cancel discards unsaved entry deletions; Notes list sort asc/desc, search, column visibility persists across reload; Alias "Vu" shown as entry Creator.

## 6. New candidate defects (not filed - Azure DevOps requires "Found In" build, unknown)
| ID | Task | Title | Severity |
|---|---|---|---|
| N1 | 162322 | [Operational Log] Whitespace-only Title passes Next and Save shows generic "Unable to save the operational log. Please try again." instead of a Title validation message; the stale error remains after correcting the title | Low |
| N2 | 162322 | [Operational Log] Deleting a log entry removes it immediately with no confirmation (also reported in the 2026-10-19 run as NEW-2, still unfiled) | Low |
| N3 | 162322 | [Operational Log] After deleting an entry, the paginator still shows "1 - 3 of 3" with 2 rows | Low |
| R1 | 162321 | WITHDRAWN - not a defect. 163167 was closed because the user-column requirement was removed from Task 162321 (comment by Vu Nguyen, 2026-10-20). Story 162320 Description still lists the columns: documentation discrepancy to correct. | n/a |
Earlier unfiled candidate NEW-1 (Title ~350 chars -> generic save error) was not re-executed.

## 7. Failed test cases
TC-03 (N1), TC-20 (N2), TC-21 (N3). TC-27 reclassified NEEDS CLARIFICATION (requirement removed from 162321, story text not updated).

## 8. Blocked / not tested
- BLOCKED TC-17/18 Edit existing entry (and revision creation): "Unable to load entry." on every entry, in both a new and an older log, even after Retry. First attempt returned HTTP 503 from GetOperationalLogEntryCollects; later attempts returned 200 but the dialog still failed. The console showed repeated WebSocket 1006 disconnects, so the environment looks unstable. Retest when QA is stable; if it still fails, file as a regression of entry editing.
- NOT TESTED: Excel/CSV export (downloads not authorised in this prompt), permissions/roles (no restricted account), Collect attach on a new entry (163105/163106/163129 overlap), browser zoom/responsive.

## 9. Needs clarification
Entry Date & Time Created changes from the entry time (21:47) to the log save time (21:48) after saving; entry order flips from newest-first before save to oldest-first after reopen; the Notes list "Created by" shows the real name while the log shows the Alias.

## 10. Remaining risks
Entry editing / revisions unverified today; Active 163105, 163106, 163109 and unfixed 163129, 163168 remain; Story 162320 Description is out of date on user columns.

## 11. Recommendation: NEW DEFECTS FOUND (testing incomplete)
Story is not ready: file N1-N3 (N1/N3 are UX observations without a written requirement; N2 is based on the Figma mockup - confirm with BA) once the build number is known, and re-run entry editing when the QA backend is stable. No ADO items were created or changed.

Synthetic data: log AI_QA_TEST_REG6000_LOG (3 entries) in project 15655; Notes list columns restored.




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
