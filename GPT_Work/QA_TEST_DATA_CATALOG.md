# QA Test Data Catalog — 360° Plus / 360° Aware

**Compiled:** 2026-10-22 (Asia/Saigon)  
**Purpose:** Consolidate synthetic test fixtures and representative input values recorded in historical QA reports. This is a reference catalog, not a claim that any record still exists or that the product was tested during this compilation.

## Safety and reuse rules

- Treat every record ID, status, environment, and cleanup note below as a **historical snapshot**. Recheck the current QA environment before use; do not edit or delete a record based on this file alone.
- New synthetic data should use the prefix `AI_QA_TEST_` and a feature/run suffix. Do not reuse another tester's data or change roles, permissions, or unrelated settings.
- Sending, scheduling, follow-up, SMS, email, push, or any other notification needs explicit authorization and a verified controlled recipient. Recipient addresses, phone numbers, response-link tokens, and credentials are intentionally excluded.
- Preserve evidence before cleanup. Only clean up records created in the current authorized run.
- The prior reports refer to QA project `15655` for Operational Log; the environment and project assignment are dated references, not current access instructions.

## Historical fixtures recorded

### Operational Log / Notes

| Fixture or value | Recorded use | Historical outcome / handling | Source |
|---|---|---|---|
| `AI_QA_TEST_Operational_Log_02` | Log edit, list/search/filter, linked Collects, and revision scenarios; includes `_NoMedia_03`, `_Collect_04`, `_Revision_02` entries in the resolved-bug retest | Another tester added a VideoStream Collect during a full retest. Avoid relying on it for isolated revision checks; current state unknown. | `F:\Claude\Operational_Log_Full_Retest_Report.md`; `F:\Claude\Operational_Log_Resolved_Bugs_Test_Report.md` |
| `AI_QA_TEST_Operational_Log_03` | Fresh log used for revision checks after shared data changed | Created as an isolated alternative in the historical run; current state unknown. | `F:\Claude\Operational_Log_Full_Retest_Report.md` |
| `AI_QA_TEST_REG6000_LOG` | Operational Log regression, 3 entries | Synthetic log left after the run according to the report; verify existence/state before use. | `F:\Claude\Reports\PLUS_6000_Full_Regression\PLUS_6000_Full_Story_Regression_Summary.md` |
| `AI_QA_TEST_Operational_Log_03_EDITED` | Resolved-bug retest; two extra entries; note renamed with `_EDIT_R` suffix | Report says synthetic data was left in project 15655; historical status only. | `F:\Claude\Reports\PLUS_6000_Resolved_Retest\PLUS_6000_Resolved_Bugs_Retest_Summary.md` |
| `AI_QA_TEST_Standard_Note_02_EDIT` | Standard Note edit / Last Update check | Used as a comparison against Operational Log behavior. | `F:\Claude\Operational_Log_Resolved_Bugs_Test_Report.md` |
| `AI_QA_TEST_Image_01.png`, `AI_QA_TEST_Image_02.png` | Image Collect attachment fixtures; reports also use their names as display/file-name comparison values | Both files are present in `F:\Claude\QA_TestData`; each is 70 bytes. Check the actual file before reuse. | `F:\Claude\QA_TestData\AI_QA_TEST_Image_01.png`; `F:\Claude\QA_TestData\AI_QA_TEST_Image_02.png` |
| `AI_QA_TEST_Collect_01` | Short custom Collect display name | Used to check display-name persistence and truncation. | `F:\Claude\Reports\OperationalLog\Failed_Bug_Reports.md` |
| `AI_QA_TEST_Collect_02_With_A_Deliberately_Long_Display_Name_For_Truncation_Check` | Long custom Collect display name | Tested cell truncation/tooltip and whether the display name survives save/reopen; reports record a file-name substitution after reopening. | `F:\Claude\Reports\OperationalLog\Failed_Bug_Reports.md` |
| `AI_QA_TEST_R3_REVISION_AUDIO`; `AI_QA_TEST_R6000_DISPLAY` | Custom Collect display-name persistence across save/reopen | Historical reports record failed persistence; do not treat these as current expected behavior without checking the current bug/requirement. | `F:\Claude\Operational_Log_Resolved_Bugs_Test_Report.md`; `F:\Claude\Reports\PLUS_6000_Resolved_Retest\PLUS_6000_Resolved_Bugs_Retest_Summary.md` |
| `AI_QA_TEST_R3_v2` | Operational Log revision note | Used to check whether the selected revision's note appears. | `F:\Claude\Reports\PLUS_6000_Resolved_Retest\PLUS_6000_Resolved_Bugs_Retest_Summary.md` |

**Representative non-sensitive values tested:** single-day event-date filter `2026-10-15` (included the entry for Oct 15 and excluded Oct 19); media categories Audio, Image, Video, and Non Media; title inputs with HTML-like text, symbols, emoji, and approximately 350 characters; Collect display names of short and deliberately long lengths. These are historical test inputs, not guaranteed acceptance criteria.

### Broadcast Events and audit history

| Historical ID | Synthetic title / data | Recorded lifecycle | Reuse note |
|---:|---|---|---|
| 832 | `AI_QA_TEST_AUDIT_01` then `_EDIT` | Draft saved, edited, then deleted through the UI; never sent, no recipient/notification. | Report says deleted; historical only. |
| 837 | `AI_QA_TEST_AUDIT_161048_DRAFT`, then `_VALIDATION` | Blank-title validation, edits, refresh/cancel-edit, special-character and ~230-character title, history, delete. | Report says deleted. |
| 838 | Copy of 837 renamed `AI_QA_TEST_AUDIT_161048_DELETE` | Make-a-copy, rename, cancel delete, confirm delete. | Report says deleted. |
| 852 | `AI_QA_TEST_PLUS5818_RESPONSE`, later retitled `_UPDATED` by follow-up | Send, Acknowledge / Need Help response checks, follow-up, another acknowledgement, then Cancel without follow-up; final state reported Canceled. | Notification-bearing history; do not reuse or resend. |
| 865 | `AI_QA_TEST_PLUS5818_COMPLETE` | Copy of 852; send then Complete without follow-up; final state reported Completed. | Notification-bearing history; do not reuse or resend. |
| 919 | `AI_QA_TEST_AUDIT_161047_SEND` → `_SEND_V2` | Draft/edit, email-only send, Acknowledge, follow-up, Complete; final state reported Completed. | Notification-bearing history; do not reuse or resend. |
| 1936 | `AI_QA_TEST_AUDIT_RECHECK875_V2` | Draft left for evidence according to Oct 20 report. | Historical leftover; verify current state; do not overwrite. |
| 1937 | Copy of the above, title suffix `_COPY` | Reported Active after email-only send to a QA-controlled recipient. | Potentially still active; verify current state and authorized recipients before any action. |
| — | `AI_QA_TEST_BE_01` | Used in a follow-up / Activity panel failure scenario. | Sent-event workflow; verify current state before use; do not trigger notifications without authorization. |

The Broadcast reports covered draft create/edit/copy/delete, required-field and long/special-character validation, history/audit visibility, response modes (Acknowledge / Need Help / None), follow-up, cancel, complete, email response pages, scheduled behavior, and manager permissions. Some scenarios were blocked or out of scope. See the source reports for case-by-case statuses. Do not infer that SMS delivery passed: the PLUS-5818 report records SMS as Blocked, while its email scenarios passed.

### Date/time and timezone inputs

- Timezone conversion scenario: configured **UTC−5**, with both **12-hour and 24-hour** display checks. A historical active bug (163109) affected timestamp timezone behavior; recheck its current state before testing that scenario.
- Operational Log event-date boundary: an entry dated **2026-10-15** was compared with an entry dated **2026-10-19**; the date-range filter was tested for **2026-10-15 through 2026-10-15**.
- Reports distinguish event date from created timestamp (historically, an Oct 15 event could show an Oct 19 created time). Use this distinction when designing date-filter/export checks.
- Date/time full-test reports and CSV exports are present, but this catalog does not reproduce every row or export value. Consult the source report and inspect the current fixture before use.

### Other recorded test inputs

- **Favorites rename (PLUS-5791):** `AI_QA_TEST_RENAME_*` title variants were entered for rename and Escape/cancel behavior; the favorite was later removed. An accidental concatenated test string is omitted from the reusable set.
- **Street View / maps:** evidence/report names reference New York City and Greenland scenarios, including availability by map, device popup, Collect popup, and dashboard context. Treat these as location coverage examples, not confirmed reusable data records.
- **SMS invite validation (PLUS-5824):** invalid-looking recipient input `12345` was tried; a number already associated with the QA system blocked registration. These are observations, not sufficient documented validation rules. Exact phone values are omitted.
- **Playback, accuracy bubbles, dashboard and other modules:** report folders exist, but the reviewed summaries did not provide a sufficiently complete named fixture catalog here. Load the matching report before creating/reusing module-specific data.

## What was tested (report-level snapshot)

| Feature family | Recorded coverage | Reported status snapshot |
|---|---|---|
| Operational Log / Story 162320 full retest | Notes list, create/edit, log entries, search, filters/media, revisions, info tab, exports/Collects, permissions and timezone gaps | 17 cases: 10 Pass, 4 Fail, 1 Blocked, 2 Not Tested (2026-10-19) |
| Operational Log resolved-bug retest | 10 resolved-bug scenarios including media filters, date range, created timestamp, exports, display-name persistence | 10 cases: 8 Pass, 2 Fail (2026-10-19) |
| Broadcast audit/CRUD | Create, edit, copy, delete, audit/history, response-audit and field validation | Multiple runs; some event-response/scheduled scenarios Not Tested because they require sends/scheduling |
| Broadcast SMS/email response | Acknowledge, Need Help, follow-up, cancel/complete, response page and email delivery | SMS Blocked in PLUS-5818; email scenarios reported delivered; not current status |
| Date/time, maps, Favorites, Playback, SMS invite | Time formatting/timezone, Street View availability, rename interactions, playback/accuracy, recipient validation | Separate historical report families; check each report for precise per-case status |
| Interactive Dashboards | Requirements/knowledge were indexed, but no product-test dataset or execution report was identified in the reviewed material | No dashboard testing is claimed by this catalog |

## Source files consulted

The folder inventory excluded `F:\Claude\Account`. Source documents were read selectively for documented test inputs and reported lifecycle/status; this is not a line-by-line audit of every report, workbook, evidence image, export, or JSON file.

- `F:\Claude\Operational_Log_Full_Retest_Report.md`
- `F:\Claude\Operational_Log_Resolved_Bugs_Review.md`
- `F:\Claude\Operational_Log_Resolved_Bugs_Test_Report.md`
- `F:\Claude\Reports\OperationalLog\Failed_Bug_Reports.md`
- `F:\Claude\Reports\PLUS_6000_Full_Regression\PLUS_6000_Full_Story_Regression_Summary.md`
- `F:\Claude\Reports\PLUS_6000_Resolved_Retest\PLUS_6000_Resolved_Bugs_Retest_Summary.md`
- `F:\Claude\Reports\PLUS-5207_Resolved_Bug_Retest\Broadcast_Pending_Failures.md`
- `F:\Claude\Reports\Task_161048\Task_161048_Audit_Logs_Closure_Review.md`
- `F:\Claude\Reports\Task_161048\Task_161048_Broadcast_CRUD_Audit_Closure_Report.md`
- `F:\Claude\Reports\PLUS_5552_Full_Regression\PLUS_5552_Full_Story_Regression_Summary.md`
- `F:\Claude\Reports\PLUS_5791_Full_Test\PLUS_5791_Favorites_Rename_QA_Summary.md`
- `F:\Claude\Reports\PLUS_5818\PLUS_5818_SMS_Email_Event_Response_QA_Summary.md`
- `F:\Claude\Reports\PLUS_5824\PLUS_5824_Bug_Reports.md`; `F:\Claude\Reports\PLUS_5824\SMS\PLUS-5824_SMS_Bugs.md`
- `F:\Claude\Reports\Date_Time_Full_Test\Date_Time_Bug_Reports.md`
- `F:\Claude\Reports\StreetView_Map_Toggle_On\StreetView_Map_Summary.md`
- `F:\Claude\Reports\Broadcast_Manager_Permission_Regression\Broadcast_Manager_Permission_Regression.md`
- Files under `F:\Claude\QA_TestData` were inventoried; the two PNG fixtures were visually inspected.

Other report families and work files were inventoried but not fully reviewed. No product tests were run for this catalog, no files outside `F:\Claude\GPT_Work` were modified, and no current record was verified or cleaned up.