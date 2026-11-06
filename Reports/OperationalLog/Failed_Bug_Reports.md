# Confirmed Bugs - Operational Log (QA, 2026-10-19, updated after retest)

Retraction: BUG-02 from the first run (search matched superseded text) was a test error. The entry edit had not been saved, so the list still held the old text. After saving, search behaves correctly (SF-01, SF-02 now PASS).

## BUG-01 - Collect Name / Collect Type cells empty instead of an em dash when an entry has no Collects
- **Requirement:** PLUS-6003 13.4
- **Preconditions:** Operational Log with an entry that has no Collects
- **Steps:** Notes > Edit AI_QA_TEST_Operational_Log_02 > Log tab (also on a newly added entry)
- **Actual:** Both cells blank
- **Expected:** Both cells show an em dash
- **Severity:** Low
- **Evidence:** evidence\FAIL_collect_columns_blank.jpg

## BUG-03 - Last Update shows date only, no time
- **Requirement:** PLUS-6001 UI #2 (Last Update = Date & Time the note was last edited)
- **Preconditions:** Any Operational Log edited and saved
- **Steps:** Edit AI_QA_TEST_Operational_Log_02, change/add an entry, Save the log; view the Notes list
- **Actual:** Last Update = 10/19/2026 (no time; format differs from Created, 19-10-2026)
- **Expected:** Date and time
- **Severity:** Low
- **Evidence:** evidence\FAIL_last_update_date_only.png

## BUG-04 - Collect Name is truncated, and shows file name instead of display name after reload
- **Requirement:** PLUS-6003 13.1, 13.3 (full names in table, never truncated)
- **Preconditions:** Entry with 2 uploaded Collects, 2nd display name 79 characters
- **Steps:** Upload Collects AI_QA_TEST_Image_01/02.png with display names AI_QA_TEST_Collect_01 and AI_QA_TEST_Collect_02_With_A_Deliberately_Long_Display_Name_For_Truncation_Check; save entry; view Collect Name. Then Save log and reopen the Log tab.
- **Actual:** Before save the cell is cut with "..." (full text only in a hover tooltip). After reopening, the cell shows the file names (AI_QA_TEST_Image_01, AI_QA_TEST_Image_02), not the display names
- **Expected:** Full Collect names, never truncated, consistent before and after save
- **Severity:** Medium
- **Evidence:** evidence\FAIL_collect_name_truncated.png, evidence\INFO_collect_name_hover.jpg, evidence\INFO_collect_names_after_save.jpg
