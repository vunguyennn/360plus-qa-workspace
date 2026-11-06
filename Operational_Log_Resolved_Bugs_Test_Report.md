# Operational Log - Resolved Bugs Test Report

## Test Summary
- Story 162320 - Operational Log; QA https://qaweb360plus.360awareqa.com/ (project Plural Singu, project 15655); account ntranhoang.vu@gmail.com session (existing); 2026-10-19
- Resolved bugs tested: 10 (162942, 163069, 163073, 163080, 163081, 163104, 163108, 163110, 163111, 163129). Bug states were read from Azure DevOps earlier in this session (10 Resolved, 3 Closed, 4 Active).
- Total test cases: 10. Passed 8, Failed 2, Blocked 0, Not tested 0
- Test data: log AI_QA_TEST_Operational_Log_02 (entries ..._NoMedia_03, ..._Collect_04, ..._Revision_02), note AI_QA_TEST_Standard_Note_02_EDIT, Collects AI_QA_TEST_Image_01/02

## Detailed Results
| TC ID | Bug ID | Scenario | Expected | Actual | Status | Evidence/Notes |
|---|---|---|---|---|---|---|
| TC-162942-01 | 162942 | Create/Edit Note: spacing above note text | Appropriate top spacing above the note text | New Note dialog: gap Title to editor toolbar about 20 px, note text sits clearly below toolbar; no clipping. No numeric spec/mockup detail available, visual check only | PASS | Visual/relative check; Figma mockup too small to measure |
| TC-163069-01 | 163069 | Add log entry: Date & Time default | Defaults to current date/time | Dialog opened with 19-10-2026 7:19 PM, equal to the app clock | PASS |  |
| TC-163073-01 | 163073 | Filter: date range control and filtering | Date range control exists and filters | Date Range control present; range 15-10-2026..15-10-2026 returned only the entry with event date 15-10 and excluded the 19-10 entry | PASS |  |
| TC-163080-01 | 163080 | Has Media Audio excludes entry without media | Entry without media excluded | Audio filter: "No matching operational log" (no-media and image entries excluded). Image filter showed only the image entry | PASS | Negative check done |
| TC-163108-01 | 163108 | Has Media: without-media option | A without-media choice | Chip "Non Media" exists; selecting it shows only the entry without Collects | PASS |  |
| TC-163081-01 | 163081 | Table column Date & Time Created | Auto-assigned created value shown, separate from event time | Header is "Date & Time Created"; entry whose event date was set to 15-10-2026 shows created 19-10-2026 7:19 PM | PASS |  |
| TC-163104-01 | 163104 | Last Update after editing Standard Note and Operational Log | Date and time shown for both | Standard Note edited: Last Update 10/19/2026 (no longer blank, but date only). Operational Log: 10/19/2026 (date only). Time missing for both | FAIL | Evidence FAIL_163104_last_update_date_only.png; same defect as bug 163104 (partly fixed: no longer blank) |
| TC-163110-01 | 163110 | CSV export includes Collect Type | Every Collect name and its type in order | CSV has "Collect Type" column: "Photo, Photo" for the two-Collect entry (repeat kept) | PASS | Observation: CSV says Photo, UI says Image |
| TC-163111-01 | 163111 | Export menu offers Excel | Excel available | Menu: Export to Excel, Export to CSV, Download All Linked Collects; the Excel file downloaded (2.9 KB) | PASS | Excel contents not opened cell by cell |
| TC-163129-01 | 163129 | Custom Collect display name persists after save and reopen | Display name unchanged | Add from Collects, name AI_QA_TEST_R3_REVISION_AUDIO shown in table before saving; after saving the log and reopening it shows AI_QA_TEST_Image_02 (file name) | FAIL | Evidence FAIL_163129_display_name_replaced_after_reopen.jpg; reproduced twice (also earlier run) |

## Failed Bugs
- **163104** - Last Update shows the date only (10/19/2026) after editing a Standard Note and an Operational Log; expected date and time. Steps: create/edit and save a Standard Note, open Notes list, read Last Update. Evidence: Operational_Log_Retest_Exports\FAIL_163104_last_update_date_only.png. Matches the original Resolved bug (failed retest; Standard Note no longer blank).
- **163129** - custom Collect display name replaced by the file name after saving and reopening. Steps: Log > Add log entry > Add collect > Add from Collects > select Collect > Display Name AI_QA_TEST_R3_REVISION_AUDIO > Insert > Save entry > Save log > reopen Log tab. Evidence: Operational_Log_Retest_Exports\FAIL_163129_display_name_replaced_after_reopen.jpg. Failed retest of the same bug.

## Blocked / Not Tested
None.

## Regression Findings
- No new unique defects. Existing Active bugs still visible: Collect Name truncated with "..." (163106), empty Collect cells for entries without Collects (163107).
- CSV export labels image Collects as "Photo" while the UI says "Image" (minor inconsistency, not filed).
- Date range filter applies to the event date, not the created date shown in the table (ambiguity).
- Duplicate check: both failures match their own Resolved bugs; no new tickets created or needed.

Exports inspected are saved in Reports\Operational_Log_Retest_Exports.
