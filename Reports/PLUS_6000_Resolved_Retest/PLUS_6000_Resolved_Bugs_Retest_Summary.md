# Story 162320 (PLUS-6000 Operational Log) - Resolved Bugs Retest Summary

Date 2026-10-20 | QA https://qaweb360plus.360awareqa.com/ | Project 15655 | Account QA admin | Real Chrome UI execution | Evidence: `PLUS_6000_Resolved_Bugs_Evidence/`

## 1. Story information
[Story 162320](https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162320). Local folders `F:\Claude\requirement`, `user guide`, `figma` do not exist under those names; `F:\Claude\Requirements`, `Guides`, `Figma` exist and were not needed beyond earlier reads.

## 2. Resolved bug inventory (verified in ADO today)
| Bug | Title | State | Retest |
|---|---|---|---|
| 163104 | Last Update blank or missing time after editing a Note | Resolved | Yes |
| 163107 | Empty Collect cells do not show em dash | Resolved | Yes |
| 163129 | Custom Collect display name replaced after save/reopen | Resolved | Yes |
| 163167 | Show/Hide Columns missing Full Name, Username, Email, Mobile, Phone | Resolved | Yes |
| 163168 | Revisions dialog displays blank Notes and date-only values | Resolved | Yes |
The board's 162942, 163069, 163070, 163071, 163073, 163074, 163080, 163081, 163108, 163110, 163111 are Closed. 163070 and 163071 were Closed when listed but 163167 and 163168 now cover the same symptoms.

## 3. Active bug exclusions
163105 (Collect names not individually clickable), 163106 (columns/Collect details clipped), 163109 (timestamps ignore UTC-5). Not retested; the date/time zone scenario is excluded because of 163109.

## 4. Test execution summary
11 test cases: PASS 6, FAIL 3, BLOCKED 0, NOT TESTED 2. Bugs: PASS 2, FAIL 3.

## 5. Passed bugs
- 163104: Standard Note and Operational Log Last Update now show date and time (20-10-2026 15:28 after editing a synthetic note).
- 163107: a new entry with no Collects shows an em dash in Collect Name and Collect Type.

## 6. Failed bugs
- **163167** Show/Hide Columns still offers only Title, Type, Note, Created by, Created, Last Update. Evidence: Bug_163167_Failed.jpg.
- **163129** Entered display name AI_QA_TEST_R6000_DISPLAY shows correctly before saving; after saving the log and reopening, Collect Name shows "\". Evidence: Bug_163129_Failed.jpg.
- **163168** Revisions dialog: switching versions works and shows date and time, but the Note field is blank even for the latest version of an entry whose note is AI_QA_TEST_R3_v2. Evidence: Bug_163168_Failed_NoteBlank_Latest.jpg.

## 7. Blocked / not tested
Date/time zone and 12/24-hour checks (Active 163109 excluded); 163129 negative/boundary variants (long names, special characters).

## 8. Regression findings
New-entry Date & Time defaults to the current time (matches 163069). Observation: a Creator reads "Vu Nguyen Testing' User 23" before saving but "Vu" after saving and reopening; the note text typed into a new entry was not saved in my attempt (unconfirmed). Time shown 24-hour (15:28) in Notes while other pages showed 12-hour earlier; not analysed.

## 9. Remaining risks
Three Resolved bugs are not fixed; Active 163105/163106/163109 remain.

## 10. Final QA recommendation: FAIL
Return 163129, 163167 and 163168 to development. No ADO states or tickets were changed. Synthetic data left in project 15655 (log AI_QA_TEST_Operational_Log_03_EDITED with two extra entries, standard note renamed ..._EDIT_R).
