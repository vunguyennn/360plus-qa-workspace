# Project Overview Test Cases

Source: Project_Overview_Test_Cases.xlsx

Supplement: Project Overview(1).docx — Live Map requirements and screenshots; cases 310–341.

Total test cases: 341. Test Case IDs follow TC-PROJECT-OVERVIEW-NNN in document order. Existing test case IDs and blank Auto values are preserved. Tag is @smoke for High/Critical and blank for other priorities. Automation Suitability is not an execution result.

## Project Overview

### Overview Layout and Empty State

#### TC-PROJECT-OVERVIEW-001 — Verify Overview opens in the selected Project

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Project A and B have distinct IDs and names.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Inspect the selected navigation item and breadcrumb.

**Expected Results**

1. Overview is selected.
2. The breadcrumb identifies Project A.
3. Widgets stay scoped to Project A rather than the previously visited Project.

**Note**

Source: Project Overview.docx, Overview and empty state, images 1–2.

#### TC-PROJECT-OVERVIEW-002 — Verify Overview displays the documented widget layout

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Project A contains representative alerts, files, and Collects.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Inspect the top row, middle content, and Insights area.

**Expected Results**

1. Info Alerts is on the left and Action Alerts beside it; Files is at the right of the top row.
2. Live Map and Collects are displayed below.
3. Insights \> Alerts is available further down the page.

**Note**

Source: Project Overview.docx, images 1–3, 35 and 54. The Action Alert prose repeats Info alert is on the left; screenshots place Action Alerts beside Info Alerts.

#### TC-PROJECT-OVERVIEW-003 — Verify Info Alerts displays its empty state

**Priority:** Medium

**Automation Suitability:** Yes

**Auto:** 

**Tag:** 

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Project A has no eligible Info Alerts records.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Inspect Info Alerts.

**Expected Results**

1. The title reads No info alerts.
2. Supporting text reads Info alerts you are a recipient of will appear here. using configured terminology where applicable.
3. No stale records from Project B remain.

**Note**

Source: Project Overview.docx, Overview and empty state, images 1–2.

#### TC-PROJECT-OVERVIEW-004 — Verify Action Alerts displays its empty state

**Priority:** Medium

**Automation Suitability:** Yes

**Auto:** 

**Tag:** 

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Project A has no eligible Action Alerts records.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Inspect Action Alerts.

**Expected Results**

1. The title reads No action alerts.
2. Supporting text reads Action alerts you are a recipient of will appear here. using configured terminology where applicable.
3. No stale records from Project B remain.

**Note**

Source: Project Overview.docx, Overview and empty state, images 1–2.

#### TC-PROJECT-OVERVIEW-005 — Verify Files displays its empty state

**Priority:** Medium

**Automation Suitability:** Yes

**Auto:** 

**Tag:** 

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Project A has no eligible Files records.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Inspect Files.

**Expected Results**

1. The title reads No files.
2. Supporting text reads Get started by uploading a new file. using configured terminology where applicable.
3. No stale records from Project B remain.

**Note**

Source: Project Overview.docx, Overview and empty state, images 1–2.

#### TC-PROJECT-OVERVIEW-006 — Verify Collects displays its empty state

**Priority:** Medium

**Automation Suitability:** Yes

**Auto:** 

**Tag:** 

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Project A has no eligible Collects records.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Inspect Collects.

**Expected Results**

1. The title reads No collects.
2. Supporting text reads Your \[Project singular\] collects will appear here. using configured terminology where applicable.
3. No stale records from Project B remain.

**Note**

Source: Project Overview.docx, Overview and empty state, images 1–2.

#### TC-PROJECT-OVERVIEW-007 — Verify Insights \> Alerts displays its empty state

**Priority:** Medium

**Automation Suitability:** Yes

**Auto:** 

**Tag:** 

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Project A has no eligible Insights \> Alerts records.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Inspect Insights \> Alerts.

**Expected Results**

1. The title reads No insights.
2. Supporting text reads Automate with rules. Then analyze alerts with insightful charts. using configured terminology where applicable.
3. No stale records from Project B remain.

**Note**

Source: Project Overview.docx, Overview and empty state, images 1–2.

#### TC-PROJECT-OVERVIEW-008 — Verify empty Files provides Upload File

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. No files in Project A; upload permission granted.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Click Upload File in the Files empty state.

**Expected Results**

1. The upload dialog opens for Project A.
2. The empty state does not block the supported upload flow.

**Note**

Source: Project Overview.docx, Overview and empty state, images 1–2.

#### TC-PROJECT-OVERVIEW-009 — Verify populated widgets replace empty states

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Project A has one eligible Info Alert, Action Alert, File, and Collect.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Refresh Overview and inspect the four widgets.

**Expected Results**

1. Each available fixture is displayed in its corresponding widget.
2. Its no-data message is removed.
3. Other empty widgets keep their own empty state.

**Note**

Source: Project Overview.docx, Overview and empty state, images 1–2.

#### TC-PROJECT-OVERVIEW-010 — Verify Live Map remains visible when other widgets are empty

**Priority:** Medium

**Automation Suitability:** Yes

**Auto:** 

**Tag:** 

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Project A has no alerts, files, Collects, or Insights.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Scroll to Live Map.

**Expected Results**

1. The map region and documented search/zoom controls remain visible.
2. Empty-state content from other widgets does not cover map controls.

**Note**

Source: Project Overview.docx, images 1–2. Additional Live Map behavior from Project Overview(1).docx is covered in cases 310–341.

### Info Alerts

#### TC-PROJECT-OVERVIEW-011 — Verify Info widget shows only eligible alerts for the current Project

**Priority:** Critical

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Info alerts in A and B; user is a recipient of A alert as shown in the empty-state rule.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Inspect Info Alerts and record all fixture IDs.
4. Open B Overview and compare; return to A.

**Expected Results**

1. Eligible A alerts appear in A.
2. Alerts belonging only to B do not appear in A.

**Note**

Source: Project Overview.docx, Info Alert section, images 3–14. The source uses Collect in the Alert scope bullets; interpreted as Alert records from the section and screenshots. Recipient/access eligibility should follow the approved alert permission rules.

#### TC-PROJECT-OVERVIEW-012 — Verify Info alerts within 14 days are included

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Info alert fixtures aged 1 day and 13 days; all other eligibility identical.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Inspect Info Alerts for both fixtures.

**Expected Results**

1. Both eligible alerts are displayed.

**Note**

Source: Project Overview.docx, Info Alert section, images 3–14. Prepare dated fixtures through an approved QA process; do not modify production timestamps.

#### TC-PROJECT-OVERVIEW-013 — Verify Info alerts older than 14 days are excluded

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Info eligible fixture aged 15 days; recent 1-day control.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Inspect Info Alerts.
4. Search for the old fixture title.

**Expected Results**

1. The 15-day-old alert is excluded.
2. The recent control remains available.
3. Searching does not reintroduce out-of-window records.

**Note**

Source: Project Overview.docx, Info Alert section, images 3–14.

#### TC-PROJECT-OVERVIEW-014 — Verify Info date window runs from today back to 14 days earlier

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Reference date D = current local application/user date at execution. Eligible Alert dates: D, D minus 14 days, D minus 15 days. Avoid crossing midnight during comparison.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Record current date D using the configured application timezone.
4. Inspect Info Alerts for the three known fixture IDs.
5. Refresh and inspect the same IDs.

**Expected Results**

1. Alerts dated today and D minus 14 days are included.
2. The Alert dated D minus 15 days is excluded.
3. The same current-date-based window is applied after refresh.

**Note**

Source: Project Overview.docx, Info Alert section, images 3–14. User clarification: count back 14 days from the current date. This is a display window; no automatic Alert deletion is implied.

#### TC-PROJECT-OVERVIEW-015 — Verify Info Alert three-line presentation

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Known Rule Title, Rule Message, Rule Status, timestamp and leading icon.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Inspect a Info Alert row.

**Expected Results**

1. A leading icon is displayed.
2. Line 1 contains Rule Title, a middle dot, Date, at, and Timestamp.
3. Line 2 displays Rule Message.
4. Line 3 displays Rule Status.
5. All values belong to the same Alert.

**Note**

Source: Project Overview.docx, Info Alert section, images 3–14.

#### TC-PROJECT-OVERVIEW-016 — Verify Info date label for today

**Priority:** Medium

**Automation Suitability:** Partial

**Auto:** 

**Tag:** 

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Eligible fixture created today in the configured user timezone.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Locate the fixture in Info Alerts.
4. Read its Date and Timestamp.

**Expected Results**

1. Date displays Today.
2. Timestamp agrees with the fixture and configured user time format.

**Note**

Source: Project Overview.docx, Info Alert section, images 3–14. Confirm which timestamp drives this relative date; exact month/day formatting and the 7-day transition are not fully specified.

#### TC-PROJECT-OVERVIEW-017 — Verify Info date label for yesterday

**Priority:** Medium

**Automation Suitability:** Partial

**Auto:** 

**Tag:** 

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Eligible fixture created yesterday in the configured user timezone.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Locate the fixture in Info Alerts.
4. Read its Date and Timestamp.

**Expected Results**

1. Date displays Yesterday.
2. Timestamp agrees with the fixture and configured user time format.

**Note**

Source: Project Overview.docx, Info Alert section, images 3–14. Confirm which timestamp drives this relative date; exact month/day formatting and the 7-day transition are not fully specified.

#### TC-PROJECT-OVERVIEW-018 — Verify Info date label for 3 days ago

**Priority:** Medium

**Automation Suitability:** Partial

**Auto:** 

**Tag:** 

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Eligible fixture created 3 days ago in the configured user timezone.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Locate the fixture in Info Alerts.
4. Read its Date and Timestamp.

**Expected Results**

1. Date displays the corresponding weekday name.
2. Timestamp agrees with the fixture and configured user time format.

**Note**

Source: Project Overview.docx, Info Alert section, images 3–14. Confirm which timestamp drives this relative date; exact month/day formatting and the 7-day transition are not fully specified.

#### TC-PROJECT-OVERVIEW-019 — Verify Info date label for 8 days ago

**Priority:** Medium

**Automation Suitability:** Partial

**Auto:** 

**Tag:** 

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Eligible fixture created 8 days ago in the configured user timezone.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Locate the fixture in Info Alerts.
4. Read its Date and Timestamp.

**Expected Results**

1. Date displays month and day.
2. Timestamp agrees with the fixture and configured user time format.

**Note**

Source: Project Overview.docx, Info Alert section, images 3–14. Confirm which timestamp drives this relative date; exact month/day formatting and the 7-day transition are not fully specified.

#### TC-PROJECT-OVERVIEW-020 — Verify Info date labels at the seven-day transition

**Priority:** Medium

**Automation Suitability:** Partial

**Auto:** 

**Tag:** 

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Eligible fixtures aged 6, 7, and 8 local calendar days.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Confirm the approved transition from weekday to month/day.
4. Read each fixture label.

**Expected Results**

1. Each label follows the confirmed seven-day transition.
2. Labels stay correct across a local midnight boundary.

**Note**

Source: Project Overview.docx, Info Alert section, images 3–14. Source says weekday going back 7 days without an explicit inclusive boundary.

#### TC-PROJECT-OVERVIEW-021 — Verify Info alerts are newest first within a status group

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Three eligible Info alerts with distinct timestamps.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Inspect the fixture sequence in Info Alerts.

**Expected Results**

1. Newest appears before intermediate, then oldest.
2. Rows retain their original messages, statuses, and icons.

**Note**

Source: Project Overview.docx, Info Alert section, images 3–14. For Action Alerts, this isolates time ordering from the separate status-group ordering rule.

#### TC-PROJECT-OVERVIEW-022 — Verify Info search by device

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. A Info alert with a unique known device; nonmatching controls.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Click Info widget Search.
4. Enter the known device query.
5. Wait for the widget results.

**Expected Results**

1. The known matching eligible Alert is returned.
2. Nonmatching rows are excluded.
3. The other widgets are not filtered by this widget search.

**Note**

Source: Project Overview.docx, Info Alert section, images 3–14.

#### TC-PROJECT-OVERVIEW-023 — Verify Info search by rule title

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. A Info alert with a unique known rule title; nonmatching controls.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Click Info widget Search.
4. Enter the known rule title query.
5. Wait for the widget results.

**Expected Results**

1. The known matching eligible Alert is returned.
2. Nonmatching rows are excluded.
3. The other widgets are not filtered by this widget search.

**Note**

Source: Project Overview.docx, Info Alert section, images 3–14.

#### TC-PROJECT-OVERVIEW-024 — Verify Info search by trigger

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. A Info alert with a unique known trigger; nonmatching controls.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Click Info widget Search.
4. Enter the known trigger query.
5. Wait for the widget results.

**Expected Results**

1. The known matching eligible Alert is returned.
2. Nonmatching rows are excluded.
3. The other widgets are not filtered by this widget search.

**Note**

Source: Project Overview.docx, Info Alert section, images 3–14.

#### TC-PROJECT-OVERVIEW-025 — Verify Info search by trigger condition

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. A Info alert with a unique known trigger condition; nonmatching controls.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Click Info widget Search.
4. Enter the known trigger condition query.
5. Wait for the widget results.

**Expected Results**

1. The known matching eligible Alert is returned.
2. Nonmatching rows are excluded.
3. The other widgets are not filtered by this widget search.

**Note**

Source: Project Overview.docx, Info Alert section, images 3–14.

#### TC-PROJECT-OVERVIEW-026 — Verify Info unmatched search shows the documented message

**Priority:** Medium

**Automation Suitability:** Yes

**Auto:** 

**Tag:** 

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Query AI\_QA\_TEST\_NO\_ALERT\_MATCH\_\<run ID\>.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Info Search and enter the unmatched query.

**Expected Results**

1. The widget shows No results found.
2. The helper text suggests adjusting search or filter options.
3. Clear Search is displayed and no stale matching row remains.

**Note**

Source: Project Overview.docx, Info Alert section, images 3–14.

#### TC-PROJECT-OVERVIEW-027 — Verify clearing Info search restores its alert list

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Apply an unmatched widget query.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Apply the unmatched query to Info Alerts.
4. Click Clear Search.

**Expected Results**

1. The query clears and the eligible list returns.
2. The other widget lists remain unchanged.

**Note**

Source: Project Overview.docx, Info Alert section, images 3–14.

#### TC-PROJECT-OVERVIEW-028 — Verify Info search is disabled with no eligible data

**Priority:** Medium

**Automation Suitability:** Yes

**Auto:** 

**Tag:** 

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. No eligible Info alerts in A; old records may exist outside 14 days.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Inspect the Info Search icon and attempt to activate it.

**Expected Results**

1. The search icon is grayed out and cannot be used.
2. No editable search state opens for an empty widget.

**Note**

Source: Project Overview.docx, Info Alert section, images 3–14.

#### TC-PROJECT-OVERVIEW-029 — Verify opening a Info Alert navigates to its Project detail

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Known Info Alert ID in A.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Click the fixture in Info Alerts.

**Expected Results**

1. Project \> Alert detail opens for the selected ID.
2. The Project context remains A.

**Note**

Source: Project Overview.docx, Info Alert section, images 3–14.

#### TC-PROJECT-OVERVIEW-030 — Verify Info Alert detail returns to Overview through browser Back

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Open Info Alert from A Overview.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Click a Info Alert from Overview.
4. Use browser Back.

**Expected Results**

1. A Overview is displayed again.
2. The user is not returned to B or to the main Alert Center.

**Note**

Source: Project Overview.docx, Info Alert section, images 3–14.

#### TC-PROJECT-OVERVIEW-031 — Verify Info Alert detail returns to Overview through the Project name in the breadcrumb

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Open Info Alert from A Overview.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Click a Info Alert from Overview.
4. Use the Project name in the breadcrumb.

**Expected Results**

1. A Overview is displayed again.
2. The user is not returned to B or to the main Alert Center.

**Note**

Source: Project Overview.docx, Info Alert section, images 3–14.

### Action Alerts

#### TC-PROJECT-OVERVIEW-032 — Verify Action widget shows only eligible alerts for the current Project

**Priority:** Critical

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Action alerts in A and B; user is a recipient of A alert as shown in the empty-state rule.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Inspect Action Alerts and record all fixture IDs.
4. Open B Overview and compare; return to A.

**Expected Results**

1. Eligible A alerts appear in A.
2. Alerts belonging only to B do not appear in A.

**Note**

Source: Project Overview.docx, Action Alert section, images 3–14. The source uses Collect in the Alert scope bullets; interpreted as Alert records from the section and screenshots. Recipient/access eligibility should follow the approved alert permission rules.

#### TC-PROJECT-OVERVIEW-033 — Verify Action alerts within 14 days are included

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Action alert fixtures aged 1 day and 13 days; all other eligibility identical.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Inspect Action Alerts for both fixtures.

**Expected Results**

1. Both eligible alerts are displayed.

**Note**

Source: Project Overview.docx, Action Alert section, images 3–14. Prepare dated fixtures through an approved QA process; do not modify production timestamps.

#### TC-PROJECT-OVERVIEW-034 — Verify Action alerts older than 14 days are excluded

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Action eligible fixture aged 15 days; recent 1-day control.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Inspect Action Alerts.
4. Search for the old fixture title.

**Expected Results**

1. The 15-day-old alert is excluded.
2. The recent control remains available.
3. Searching does not reintroduce out-of-window records.

**Note**

Source: Project Overview.docx, Action Alert section, images 3–14.

#### TC-PROJECT-OVERVIEW-035 — Verify Action date window runs from today back to 14 days earlier

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Reference date D = current local application/user date at execution. Eligible Alert dates: D, D minus 14 days, D minus 15 days. Avoid crossing midnight during comparison.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Record current date D using the configured application timezone.
4. Inspect Action Alerts for the three known fixture IDs.
5. Refresh and inspect the same IDs.

**Expected Results**

1. Alerts dated today and D minus 14 days are included.
2. The Alert dated D minus 15 days is excluded.
3. The same current-date-based window is applied after refresh.

**Note**

Source: Project Overview.docx, Action Alert section, images 3–14. User clarification: count back 14 days from the current date. This is a display window; no automatic Alert deletion is implied.

#### TC-PROJECT-OVERVIEW-036 — Verify Action Alert three-line presentation

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Known Rule Title, Rule Message, Rule Status, timestamp and leading icon.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Inspect a Action Alert row.

**Expected Results**

1. A leading icon is displayed.
2. Line 1 contains Rule Title, a middle dot, Date, at, and Timestamp.
3. Line 2 displays Rule Message.
4. Line 3 displays Rule Status.
5. All values belong to the same Alert.

**Note**

Source: Project Overview.docx, Action Alert section, images 3–14.

#### TC-PROJECT-OVERVIEW-037 — Verify Action date label for today

**Priority:** Medium

**Automation Suitability:** Partial

**Auto:** 

**Tag:** 

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Eligible fixture created today in the configured user timezone.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Locate the fixture in Action Alerts.
4. Read its Date and Timestamp.

**Expected Results**

1. Date displays Today.
2. Timestamp agrees with the fixture and configured user time format.

**Note**

Source: Project Overview.docx, Action Alert section, images 3–14. Confirm which timestamp drives this relative date; exact month/day formatting and the 7-day transition are not fully specified.

#### TC-PROJECT-OVERVIEW-038 — Verify Action date label for yesterday

**Priority:** Medium

**Automation Suitability:** Partial

**Auto:** 

**Tag:** 

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Eligible fixture created yesterday in the configured user timezone.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Locate the fixture in Action Alerts.
4. Read its Date and Timestamp.

**Expected Results**

1. Date displays Yesterday.
2. Timestamp agrees with the fixture and configured user time format.

**Note**

Source: Project Overview.docx, Action Alert section, images 3–14. Confirm which timestamp drives this relative date; exact month/day formatting and the 7-day transition are not fully specified.

#### TC-PROJECT-OVERVIEW-039 — Verify Action date label for 3 days ago

**Priority:** Medium

**Automation Suitability:** Partial

**Auto:** 

**Tag:** 

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Eligible fixture created 3 days ago in the configured user timezone.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Locate the fixture in Action Alerts.
4. Read its Date and Timestamp.

**Expected Results**

1. Date displays the corresponding weekday name.
2. Timestamp agrees with the fixture and configured user time format.

**Note**

Source: Project Overview.docx, Action Alert section, images 3–14. Confirm which timestamp drives this relative date; exact month/day formatting and the 7-day transition are not fully specified.

#### TC-PROJECT-OVERVIEW-040 — Verify Action date label for 8 days ago

**Priority:** Medium

**Automation Suitability:** Partial

**Auto:** 

**Tag:** 

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Eligible fixture created 8 days ago in the configured user timezone.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Locate the fixture in Action Alerts.
4. Read its Date and Timestamp.

**Expected Results**

1. Date displays month and day.
2. Timestamp agrees with the fixture and configured user time format.

**Note**

Source: Project Overview.docx, Action Alert section, images 3–14. Confirm which timestamp drives this relative date; exact month/day formatting and the 7-day transition are not fully specified.

#### TC-PROJECT-OVERVIEW-041 — Verify Action date labels at the seven-day transition

**Priority:** Medium

**Automation Suitability:** Partial

**Auto:** 

**Tag:** 

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Eligible fixtures aged 6, 7, and 8 local calendar days.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Confirm the approved transition from weekday to month/day.
4. Read each fixture label.

**Expected Results**

1. Each label follows the confirmed seven-day transition.
2. Labels stay correct across a local midnight boundary.

**Note**

Source: Project Overview.docx, Action Alert section, images 3–14. Source says weekday going back 7 days without an explicit inclusive boundary.

#### TC-PROJECT-OVERVIEW-042 — Verify Action alerts are newest first within a status group

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Three eligible Action alerts with distinct timestamps and the same status.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Inspect the fixture sequence in Action Alerts.

**Expected Results**

1. Newest appears before intermediate, then oldest.
2. Rows retain their original messages, statuses, and icons.

**Note**

Source: Project Overview.docx, Action Alert section, images 3–14. For Action Alerts, this isolates time ordering from the separate status-group ordering rule.

#### TC-PROJECT-OVERVIEW-043 — Verify Action search by device

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. A Action alert with a unique known device; nonmatching controls.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Click Action widget Search.
4. Enter the known device query.
5. Wait for the widget results.

**Expected Results**

1. The known matching eligible Alert is returned.
2. Nonmatching rows are excluded.
3. The other widgets are not filtered by this widget search.

**Note**

Source: Project Overview.docx, Action Alert section, images 3–14.

#### TC-PROJECT-OVERVIEW-044 — Verify Action search by rule title

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. A Action alert with a unique known rule title; nonmatching controls.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Click Action widget Search.
4. Enter the known rule title query.
5. Wait for the widget results.

**Expected Results**

1. The known matching eligible Alert is returned.
2. Nonmatching rows are excluded.
3. The other widgets are not filtered by this widget search.

**Note**

Source: Project Overview.docx, Action Alert section, images 3–14.

#### TC-PROJECT-OVERVIEW-045 — Verify Action search by trigger

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. A Action alert with a unique known trigger; nonmatching controls.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Click Action widget Search.
4. Enter the known trigger query.
5. Wait for the widget results.

**Expected Results**

1. The known matching eligible Alert is returned.
2. Nonmatching rows are excluded.
3. The other widgets are not filtered by this widget search.

**Note**

Source: Project Overview.docx, Action Alert section, images 3–14.

#### TC-PROJECT-OVERVIEW-046 — Verify Action search by trigger condition

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. A Action alert with a unique known trigger condition; nonmatching controls.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Click Action widget Search.
4. Enter the known trigger condition query.
5. Wait for the widget results.

**Expected Results**

1. The known matching eligible Alert is returned.
2. Nonmatching rows are excluded.
3. The other widgets are not filtered by this widget search.

**Note**

Source: Project Overview.docx, Action Alert section, images 3–14.

#### TC-PROJECT-OVERVIEW-047 — Verify Action unmatched search shows the documented message

**Priority:** Medium

**Automation Suitability:** Yes

**Auto:** 

**Tag:** 

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Query AI\_QA\_TEST\_NO\_ALERT\_MATCH\_\<run ID\>.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Action Search and enter the unmatched query.

**Expected Results**

1. The widget shows No results found.
2. The helper text suggests adjusting search or filter options.
3. Clear Search is displayed and no stale matching row remains.

**Note**

Source: Project Overview.docx, Action Alert section, images 3–14.

#### TC-PROJECT-OVERVIEW-048 — Verify clearing Action search restores its alert list

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Apply an unmatched widget query.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Apply the unmatched query to Action Alerts.
4. Click Clear Search.

**Expected Results**

1. The query clears and the eligible list returns.
2. The other widget lists remain unchanged.

**Note**

Source: Project Overview.docx, Action Alert section, images 3–14.

#### TC-PROJECT-OVERVIEW-049 — Verify Action search is disabled with no eligible data

**Priority:** Medium

**Automation Suitability:** Yes

**Auto:** 

**Tag:** 

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. No eligible Action alerts in A; old records may exist outside 14 days.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Inspect the Action Search icon and attempt to activate it.

**Expected Results**

1. The search icon is grayed out and cannot be used.
2. No editable search state opens for an empty widget.

**Note**

Source: Project Overview.docx, Action Alert section, images 3–14.

#### TC-PROJECT-OVERVIEW-050 — Verify opening a Action Alert navigates to its Project detail

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Known Action Alert ID in A.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Click the fixture in Action Alerts.

**Expected Results**

1. Project \> Alert detail opens for the selected ID.
2. The Project context remains A.

**Note**

Source: Project Overview.docx, Action Alert section, images 3–14.

#### TC-PROJECT-OVERVIEW-051 — Verify Action Alert detail returns to Overview through browser Back

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Open Action Alert from A Overview.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Click a Action Alert from Overview.
4. Use browser Back.

**Expected Results**

1. A Overview is displayed again.
2. The user is not returned to B or to the main Alert Center.

**Note**

Source: Project Overview.docx, Action Alert section, images 3–14.

#### TC-PROJECT-OVERVIEW-052 — Verify Action Alert detail returns to Overview through the Project name in the breadcrumb

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Open Action Alert from A Overview.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Click a Action Alert from Overview.
4. Use the Project name in the breadcrumb.

**Expected Results**

1. A Overview is displayed again.
2. The user is not returned to B or to the main Alert Center.

**Note**

Source: Project Overview.docx, Action Alert section, images 3–14.

### Action Alert Status Workflow

#### TC-PROJECT-OVERVIEW-053 — Verify Action Alerts groups and time ordering against the approved precedence

**Priority:** High

**Automation Suitability:** Partial

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Unassigned, Assigned, Review, Resolved fixtures with conflicting timestamps across statuses.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Confirm whether status grouping takes precedence over global time ordering.
4. Inspect the mixed-status sequence.

**Expected Results**

1. Status groups follow Unassigned \> Assigned \> configured Review \> Resolved when grouping is the approved rule.
2. Timestamp ordering within groups is newest first.

**Note**

Source: Project Overview.docx, Action Alert status section, images 6–13. The source specifies both newest-first and status ordering without resolving their precedence.

#### TC-PROJECT-OVERVIEW-054 — Verify Assign to Me updates an Unassigned Alert on Overview

**Priority:** Critical

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Unassigned Action Alert in A; authorized user and eligible assignee AI\_QA\_TEST\_User\_B.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open the Unassigned Alert from Overview.
4. Click Assign to Me. Complete the existing assignment flow.
5. Return to Overview using the Project breadcrumb.

**Expected Results**

1. The Alert status is Assigned.
2. Its status icon is amber.
3. The matching Overview row reflects Assigned and amber without displaying a stale Unassigned state.

**Note**

Source: Project Overview.docx, Action Alert status section, images 6–13.

#### TC-PROJECT-OVERVIEW-055 — Verify Assign to User updates an Unassigned Alert on Overview

**Priority:** Critical

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Unassigned Action Alert in A; authorized user and eligible assignee AI\_QA\_TEST\_User\_B.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open the Unassigned Alert from Overview.
4. Click Assign to User and select the eligible assignee. Complete the existing assignment flow.
5. Return to Overview using the Project breadcrumb.

**Expected Results**

1. The Alert status is Assigned.
2. Its status icon is amber.
3. The matching Overview row reflects Assigned and amber without displaying a stale Unassigned state.

**Note**

Source: Project Overview.docx, Action Alert status section, images 6–13.

#### TC-PROJECT-OVERVIEW-056 — Verify Review is available only after assignment

**Priority:** Critical

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Additional Review status enabled; an Unassigned Alert and an Assigned Alert.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open the Unassigned fixture and inspect Review availability without bypassing its state.
4. Open the Assigned fixture and inspect the same operation.

**Expected Results**

1. An Unassigned Alert cannot be reviewed.
2. Review is available for an eligible Assigned Alert.

**Note**

Source: Project Overview.docx, Action Alert status section, images 6–13.

#### TC-PROJECT-OVERVIEW-057 — Verify Review status setting enables the configured review workflow

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Settings \> General \> Alerts; Add an additional status for action alerts On; label Review alert.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Confirm the prepared Review setting in the QA workspace.
4. Open an Assigned Action Alert and select Review.
5. Enter a valid AI\_QA\_TEST\_Resolution message and Submit.
6. Return to Overview.

**Expected Results**

1. The Review dialog requires a Resolution Message.
2. The Alert changes to the configured Review status and stays amber.
3. Overview reflects the updated status and color.

**Note**

Source: Project Overview.docx, Action Alert status section, images 6–13.

#### TC-PROJECT-OVERVIEW-058 — Verify disabled Review setting removes the extra Review step

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Additional Action Alert status Off in the prepared QA workspace.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open an Assigned Action Alert.
4. Inspect available workflow actions.

**Expected Results**

1. The extra Review operation is not available when its setting is Off.
2. The normal supported resolve flow remains available.

**Note**

Source: Project Overview.docx, Action Alert status section, images 6–13. Restore the original QA setting after execution; behavior of pre-existing Review records is not defined.

#### TC-PROJECT-OVERVIEW-059 — Verify resolving an Assigned Alert updates Overview to green

**Priority:** Critical

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Action Alert in Assigned; Review setting On if required.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open the fixture from Overview.
4. Click Resolve, enter an AI\_QA\_TEST\_Resolution message, and Submit.
5. Return to Overview.

**Expected Results**

1. The detail status becomes Resolved and green.
2. The same Overview Alert becomes Resolved with green status presentation.

**Note**

Source: Project Overview.docx, Action Alert status section, images 6–13.

#### TC-PROJECT-OVERVIEW-060 — Verify resolving an Review Alert updates Overview to green

**Priority:** Critical

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Action Alert in Review; Review setting On if required.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open the fixture from Overview.
4. Click Resolve, enter an AI\_QA\_TEST\_Resolution message, and Submit.
5. Return to Overview.

**Expected Results**

1. The detail status becomes Resolved and green.
2. The same Overview Alert becomes Resolved with green status presentation.

**Note**

Source: Project Overview.docx, Action Alert status section, images 6–13.

#### TC-PROJECT-OVERVIEW-061 — Verify Review requires a Resolution Message

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Eligible Action Alert for Review.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open the fixture and start the operation.
4. Leave Resolution Message blank and inspect Submit.
5. Enter a valid AI\_QA\_TEST\_Resolution message.

**Expected Results**

1. Submit is disabled while the required message is blank.
2. A valid message enables submission.

**Note**

Source: Project Overview.docx, Action Alert status section, images 6–13. Required field and disabled Submit are shown in images 10 and 12.

#### TC-PROJECT-OVERVIEW-062 — Verify Resolve requires a Resolution Message

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Eligible Action Alert for Resolve.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open the fixture and start the operation.
4. Leave Resolution Message blank and inspect Submit.
5. Enter a valid AI\_QA\_TEST\_Resolution message.

**Expected Results**

1. Submit is disabled while the required message is blank.
2. A valid message enables submission.

**Note**

Source: Project Overview.docx, Action Alert status section, images 6–13. Required field and disabled Submit are shown in images 10 and 12.

#### TC-PROJECT-OVERVIEW-063 — Verify canceled status update leaves Overview unchanged

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Assigned Alert; Review enabled.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open the Alert, click Review, type a message and click Cancel.
4. Return to Overview.

**Expected Results**

1. The Alert remains Assigned and amber.
2. The canceled Review transition is not applied.

**Note**

Source: Project Overview.docx, Action Alert status section, images 6–13.

#### TC-PROJECT-OVERVIEW-064 — Verify Action status changes persist after refresh

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Resolved fixture produced through the documented workflow.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Resolve the fixture, return to Overview, and refresh.

**Expected Results**

1. The same Alert remains Resolved and green.
2. Its identity and message remain associated correctly.

**Note**

Source: Project Overview.docx, Action Alert status section, images 6–13.

### Files Widget and Search

#### TC-PROJECT-OVERVIEW-065 — Verify Files widget lists only the current Project files

**Priority:** Critical

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Files A.txt in A and B.txt in B; known device-origin file in A.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Inspect Files and compare recorded fixture IDs.

**Expected Results**

1. A web-uploaded file and its eligible device-origin file appear in A.
2. A B-only file is absent.

**Note**

Source: Project Overview.docx, Files section, images 14–34.

#### TC-PROJECT-OVERVIEW-066 — Verify file entries display name and metadata

**Priority:** Medium

**Automation Suitability:** Yes

**Auto:** 

**Tag:** 

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Known name, extension, size, and timestamp.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Inspect a Files row.

**Expected Results**

1. The filename and type-specific icon are displayed.
2. The extension/type, size, and timestamp correspond to the file.
3. A row quick-actions control is available.

**Note**

Source: Project Overview.docx, Files section, images 14–34.

#### TC-PROJECT-OVERVIEW-067 — Verify Files search by exact filename

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. AI\_QA\_TEST\_File\_Alpha.txt and nonmatching controls.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Files Search.
4. Enter AI\_QA\_TEST\_File\_Alpha.
5. Wait for results.

**Expected Results**

1. The expected filename match is returned.
2. Nonmatching files are excluded.
3. Alert widget searches and results remain unaffected.

**Note**

Source: Project Overview.docx, Files section, images 14–34.

#### TC-PROJECT-OVERVIEW-068 — Verify Files search by partial filename

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. AI\_QA\_TEST\_File\_Alpha.txt and nonmatching controls.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Files Search.
4. Enter File\_Alpha.
5. Wait for results.

**Expected Results**

1. The expected filename match is returned.
2. Nonmatching files are excluded.
3. Alert widget searches and results remain unaffected.

**Note**

Source: Project Overview.docx, Files section, images 14–34.

#### TC-PROJECT-OVERVIEW-069 — Verify Files no-result search and recovery

**Priority:** Medium

**Automation Suitability:** Yes

**Auto:** 

**Tag:** 

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Query AI\_QA\_TEST\_NO\_FILE\_MATCH\_\<run ID\>.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Search for the unmatched query.
4. Inspect the empty result and click Clear Search.

**Expected Results**

1. No results found and Clear Search are displayed.
2. Clearing restores the eligible file list.

**Note**

Source: Project Overview.docx, Files section, images 14–34.

### File Upload and Validation

#### TC-PROJECT-OVERVIEW-070 — Verify upload entry point opens the documented form

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. User can upload to A.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Click the Files header upload icon.

**Expected Results**

1. The form provides Drop a file to attach, or browse.
2. File Name, Location (Address), Description, Cancel, and Upload are displayed.
3. No Location is selected initially.
4. Upload is disabled before required upload input is complete.

**Note**

Source: Project Overview.docx, Upload File, images 15–22.

#### TC-PROJECT-OVERVIEW-071 — Verify file attachment through browse

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Valid AI\_QA\_TEST\_Attachment.txt.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Upload File.
4. Attach the TXT fixture using browse.
5. Inspect File Name.

**Expected Results**

1. The fixture is selected.
2. File Name is automatically populated from the selected filename.
3. The user can edit the populated name.

**Note**

Source: Project Overview.docx, Upload File, images 15–22. Confirm whether the product intentionally omits the extension from File Name; the source does not define that display detail.

#### TC-PROJECT-OVERVIEW-072 — Verify file attachment through drag and drop

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Valid AI\_QA\_TEST\_Attachment.txt.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Upload File.
4. Attach the TXT fixture using drag and drop.
5. Inspect File Name.

**Expected Results**

1. The fixture is selected.
2. File Name is automatically populated from the selected filename.
3. The user can edit the populated name.

**Note**

Source: Project Overview.docx, Upload File, images 15–22. Confirm whether the product intentionally omits the extension from File Name; the source does not define that display detail.

#### TC-PROJECT-OVERVIEW-073 — Verify editing the auto-populated upload name

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Valid TXT fixture; replacement AI\_QA\_TEST\_Renamed.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Attach the fixture, replace File Name with AI\_QA\_TEST\_Renamed, and Upload.
4. Find the uploaded record.

**Expected Results**

1. The saved display name is AI\_QA\_TEST\_Renamed.
2. The content and file type still match the attached TXT fixture.

**Note**

Source: Project Overview.docx, Upload File, images 15–22.

#### TC-PROJECT-OVERVIEW-074 — Verify blank upload filename blocks upload

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Valid TXT attached.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Upload, attach the file, and clear File Name.
4. Move focus away and inspect Upload.

**Expected Results**

1. File Name is required.
2. Upload cannot succeed with an empty name.

**Note**

Source: Project Overview.docx, Upload File, images 15–22.

#### TC-PROJECT-OVERVIEW-075 — Verify upload filename rejects \\

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Valid TXT; File Name AI\_QA\_TEST\_Bad\\Name.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Upload and attach the fixture.
4. Set File Name to AI\_QA\_TEST\_Bad\\Name and move focus away.
5. Inspect validation and Upload.

**Expected Results**

1. The unsupported-character validation is displayed.
2. The invalid name cannot be uploaded successfully.

**Note**

Source: Project Overview.docx, Upload File, images 15–22. Character set is shown in image 16; exact message punctuation can be verified against the source screenshot.

#### TC-PROJECT-OVERVIEW-076 — Verify upload filename rejects /

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Valid TXT; File Name AI\_QA\_TEST\_Bad/Name.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Upload and attach the fixture.
4. Set File Name to AI\_QA\_TEST\_Bad/Name and move focus away.
5. Inspect validation and Upload.

**Expected Results**

1. The unsupported-character validation is displayed.
2. The invalid name cannot be uploaded successfully.

**Note**

Source: Project Overview.docx, Upload File, images 15–22. Character set is shown in image 16; exact message punctuation can be verified against the source screenshot.

#### TC-PROJECT-OVERVIEW-077 — Verify upload filename rejects :

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Valid TXT; File Name AI\_QA\_TEST\_Bad:Name.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Upload and attach the fixture.
4. Set File Name to AI\_QA\_TEST\_Bad:Name and move focus away.
5. Inspect validation and Upload.

**Expected Results**

1. The unsupported-character validation is displayed.
2. The invalid name cannot be uploaded successfully.

**Note**

Source: Project Overview.docx, Upload File, images 15–22. Character set is shown in image 16; exact message punctuation can be verified against the source screenshot.

#### TC-PROJECT-OVERVIEW-078 — Verify upload filename rejects \*

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Valid TXT; File Name AI\_QA\_TEST\_Bad\*Name.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Upload and attach the fixture.
4. Set File Name to AI\_QA\_TEST\_Bad\*Name and move focus away.
5. Inspect validation and Upload.

**Expected Results**

1. The unsupported-character validation is displayed.
2. The invalid name cannot be uploaded successfully.

**Note**

Source: Project Overview.docx, Upload File, images 15–22. Character set is shown in image 16; exact message punctuation can be verified against the source screenshot.

#### TC-PROJECT-OVERVIEW-079 — Verify upload filename rejects ?

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Valid TXT; File Name AI\_QA\_TEST\_Bad?Name.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Upload and attach the fixture.
4. Set File Name to AI\_QA\_TEST\_Bad?Name and move focus away.
5. Inspect validation and Upload.

**Expected Results**

1. The unsupported-character validation is displayed.
2. The invalid name cannot be uploaded successfully.

**Note**

Source: Project Overview.docx, Upload File, images 15–22. Character set is shown in image 16; exact message punctuation can be verified against the source screenshot.

#### TC-PROJECT-OVERVIEW-080 — Verify upload filename rejects "

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Valid TXT; File Name AI\_QA\_TEST\_Bad"Name.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Upload and attach the fixture.
4. Set File Name to AI\_QA\_TEST\_Bad"Name and move focus away.
5. Inspect validation and Upload.

**Expected Results**

1. The unsupported-character validation is displayed.
2. The invalid name cannot be uploaded successfully.

**Note**

Source: Project Overview.docx, Upload File, images 15–22. Character set is shown in image 16; exact message punctuation can be verified against the source screenshot.

#### TC-PROJECT-OVERVIEW-081 — Verify upload filename rejects \<

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Valid TXT; File Name AI\_QA\_TEST\_Bad\<Name.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Upload and attach the fixture.
4. Set File Name to AI\_QA\_TEST\_Bad\<Name and move focus away.
5. Inspect validation and Upload.

**Expected Results**

1. The unsupported-character validation is displayed.
2. The invalid name cannot be uploaded successfully.

**Note**

Source: Project Overview.docx, Upload File, images 15–22. Character set is shown in image 16; exact message punctuation can be verified against the source screenshot.

#### TC-PROJECT-OVERVIEW-082 — Verify upload filename rejects \>

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Valid TXT; File Name AI\_QA\_TEST\_Bad\>Name.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Upload and attach the fixture.
4. Set File Name to AI\_QA\_TEST\_Bad\>Name and move focus away.
5. Inspect validation and Upload.

**Expected Results**

1. The unsupported-character validation is displayed.
2. The invalid name cannot be uploaded successfully.

**Note**

Source: Project Overview.docx, Upload File, images 15–22. Character set is shown in image 16; exact message punctuation can be verified against the source screenshot.

#### TC-PROJECT-OVERVIEW-083 — Verify upload filename rejects \|

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Valid TXT; File Name AI\_QA\_TEST\_Bad\|Name.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Upload and attach the fixture.
4. Set File Name to AI\_QA\_TEST\_Bad\|Name and move focus away.
5. Inspect validation and Upload.

**Expected Results**

1. The unsupported-character validation is displayed.
2. The invalid name cannot be uploaded successfully.

**Note**

Source: Project Overview.docx, Upload File, images 15–22. Character set is shown in image 16; exact message punctuation can be verified against the source screenshot.

#### TC-PROJECT-OVERVIEW-084 — Verify upload filename rejects +

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Valid TXT; File Name AI\_QA\_TEST\_Bad+Name.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Upload and attach the fixture.
4. Set File Name to AI\_QA\_TEST\_Bad+Name and move focus away.
5. Inspect validation and Upload.

**Expected Results**

1. The unsupported-character validation is displayed.
2. The invalid name cannot be uploaded successfully.

**Note**

Source: Project Overview.docx, Upload File, images 15–22. Character set is shown in image 16; exact message punctuation can be verified against the source screenshot.

#### TC-PROJECT-OVERVIEW-085 — Verify upload filename rejects %

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Valid TXT; File Name AI\_QA\_TEST\_Bad%Name.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Upload and attach the fixture.
4. Set File Name to AI\_QA\_TEST\_Bad%Name and move focus away.
5. Inspect validation and Upload.

**Expected Results**

1. The unsupported-character validation is displayed.
2. The invalid name cannot be uploaded successfully.

**Note**

Source: Project Overview.docx, Upload File, images 15–22. Character set is shown in image 16; exact message punctuation can be verified against the source screenshot.

#### TC-PROJECT-OVERVIEW-086 — Verify upload filename rejects #

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Valid TXT; File Name AI\_QA\_TEST\_Bad#Name.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Upload and attach the fixture.
4. Set File Name to AI\_QA\_TEST\_Bad#Name and move focus away.
5. Inspect validation and Upload.

**Expected Results**

1. The unsupported-character validation is displayed.
2. The invalid name cannot be uploaded successfully.

**Note**

Source: Project Overview.docx, Upload File, images 15–22. Character set is shown in image 16; exact message punctuation can be verified against the source screenshot.

#### TC-PROJECT-OVERVIEW-087 — Verify correcting an invalid upload name clears the error

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Valid TXT; invalid name with \* then AI\_QA\_TEST\_Good\_Name.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Attach the fixture, enter an invalid name and trigger validation.
4. Replace it with AI\_QA\_TEST\_Good\_Name.
5. Upload the fixture.

**Expected Results**

1. The filename validation clears.
2. Upload succeeds with the corrected name.

**Note**

Source: Project Overview.docx, Upload File, images 15–22.

#### TC-PROJECT-OVERVIEW-088 — Verify unsupported upload type shows the documented error

**Priority:** High

**Automation Suitability:** Partial

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Approved inert AI\_QA\_TEST\_Unsupported fixture with a confirmed unsupported extension; e.g. .exe only if confirmed disallowed.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Attach the inert unsupported fixture using the allowed test input mechanism.
4. Supply a valid display name and attempt Upload.

**Expected Results**

1. An Error dialog reports ERROR. File type not allowed.
2. No successful file record is created.

**Note**

Source: Project Overview.docx, Upload File, images 15–22. Do not execute the fixture. Confirm that the chosen extension is outside the approved allowlist; the source gives no specific negative extension.

#### TC-PROJECT-OVERVIEW-089 — Verify malware scanning blocks an approved scanner-test fixture

**Priority:** Critical

**Automation Suitability:** Partial

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Portal Upload Malware Scanning On, preconfigured by an authorized admin; approved harmless malware-signature test fixture; known-clean control.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Confirm the prepared scanning configuration.
4. Upload the approved scanner-test fixture without executing it.
5. Inspect the result and file list.
6. Upload the known-clean supported control.

**Expected Results**

1. Error states The file failed the malware scan and has been blocked.
2. The blocked fixture is not successfully uploaded or downloadable as a project file.
3. The clean control can upload successfully.

**Note**

Source: Project Overview.docx, Upload File, images 15–22. Use an approved inert scanner-test fixture, never live malware. Requires scanner-enabled QA configuration and fixture availability.

#### TC-PROJECT-OVERVIEW-090 — Verify upload spinner disappears after completion

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Valid supported file large enough to observe progress.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Attach and Upload the fixture.
4. Inspect the Files row while upload is active and after success.

**Expected Results**

1. A loading spinner is shown during transfer.
2. The spinner disappears when transfer completes.
3. The completed file row is usable.

**Note**

Source: Project Overview.docx, Upload File, images 15–22.

#### TC-PROJECT-OVERVIEW-091 — Verify Cancel discards a pending upload

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Unique valid filename not yet uploaded.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Upload, attach the unique fixture, then click Cancel.
4. Search Files for the unique name.

**Expected Results**

1. The upload dialog closes.
2. No successful project file was created from the canceled form.

**Note**

Source: Project Overview.docx, Upload File, images 15–22.

#### TC-PROJECT-OVERVIEW-092 — Verify DOCX upload support against the confirmed allowlist

**Priority:** High

**Automation Suitability:** Partial

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Genuine AI\_QA\_TEST\_File.docx.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Confirm DOCX is permitted for upload.
4. Attach and attempt Upload with a valid name.

**Expected Results**

1. Acceptance or rejection follows the confirmed upload allowlist.

**Note**

Source: Project Overview.docx, Upload File, images 15–22. DOCX is referenced by online-preview rules but omitted from the upload and Open in App lists. Confirm before classifying its upload result.

### Supported Upload Formats

#### TC-PROJECT-OVERVIEW-093 — Verify JPG file can be uploaded

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Small valid Images fixture AI\_QA\_TEST\_Upload\_jpg.jpg; unique name; known content/size/hash.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Files \> Upload File.
4. Attach the genuine .jpg fixture, retain a valid unique name and No Location.
5. Click Upload and wait for completion.
6. Locate the saved file and download it for comparison.

**Expected Results**

1. .jpg is accepted as a supported upload type.
2. The saved file belongs to A and shows the correct name/type.
3. The downloaded bytes match the selected fixture.

**Note**

Source: Project Overview.docx, Upload File supported-type list. Use genuinely valid content for each format, not renamed extensions. Encrypted or corrupted variants are outside this positive case.

#### TC-PROJECT-OVERVIEW-094 — Verify JPEG file can be uploaded

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Small valid Images fixture AI\_QA\_TEST\_Upload\_jpeg.jpeg; unique name; known content/size/hash.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Files \> Upload File.
4. Attach the genuine .jpeg fixture, retain a valid unique name and No Location.
5. Click Upload and wait for completion.
6. Locate the saved file and download it for comparison.

**Expected Results**

1. .jpeg is accepted as a supported upload type.
2. The saved file belongs to A and shows the correct name/type.
3. The downloaded bytes match the selected fixture.

**Note**

Source: Project Overview.docx, Upload File supported-type list. Use genuinely valid content for each format, not renamed extensions. Encrypted or corrupted variants are outside this positive case.

#### TC-PROJECT-OVERVIEW-095 — Verify PNG file can be uploaded

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Small valid Images fixture AI\_QA\_TEST\_Upload\_png.png; unique name; known content/size/hash.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Files \> Upload File.
4. Attach the genuine .png fixture, retain a valid unique name and No Location.
5. Click Upload and wait for completion.
6. Locate the saved file and download it for comparison.

**Expected Results**

1. .png is accepted as a supported upload type.
2. The saved file belongs to A and shows the correct name/type.
3. The downloaded bytes match the selected fixture.

**Note**

Source: Project Overview.docx, Upload File supported-type list. Use genuinely valid content for each format, not renamed extensions. Encrypted or corrupted variants are outside this positive case.

#### TC-PROJECT-OVERVIEW-096 — Verify GIF file can be uploaded

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Small valid Images fixture AI\_QA\_TEST\_Upload\_gif.gif; unique name; known content/size/hash.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Files \> Upload File.
4. Attach the genuine .gif fixture, retain a valid unique name and No Location.
5. Click Upload and wait for completion.
6. Locate the saved file and download it for comparison.

**Expected Results**

1. .gif is accepted as a supported upload type.
2. The saved file belongs to A and shows the correct name/type.
3. The downloaded bytes match the selected fixture.

**Note**

Source: Project Overview.docx, Upload File supported-type list. Use genuinely valid content for each format, not renamed extensions. Encrypted or corrupted variants are outside this positive case.

#### TC-PROJECT-OVERVIEW-097 — Verify ICO file can be uploaded

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Small valid Images fixture AI\_QA\_TEST\_Upload\_ico.ico; unique name; known content/size/hash.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Files \> Upload File.
4. Attach the genuine .ico fixture, retain a valid unique name and No Location.
5. Click Upload and wait for completion.
6. Locate the saved file and download it for comparison.

**Expected Results**

1. .ico is accepted as a supported upload type.
2. The saved file belongs to A and shows the correct name/type.
3. The downloaded bytes match the selected fixture.

**Note**

Source: Project Overview.docx, Upload File supported-type list. Use genuinely valid content for each format, not renamed extensions. Encrypted or corrupted variants are outside this positive case.

#### TC-PROJECT-OVERVIEW-098 — Verify SNAG file can be uploaded

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Small valid Images fixture AI\_QA\_TEST\_Upload\_snag.snag; unique name; known content/size/hash.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Files \> Upload File.
4. Attach the genuine .snag fixture, retain a valid unique name and No Location.
5. Click Upload and wait for completion.
6. Locate the saved file and download it for comparison.

**Expected Results**

1. .snag is accepted as a supported upload type.
2. The saved file belongs to A and shows the correct name/type.
3. The downloaded bytes match the selected fixture.

**Note**

Source: Project Overview.docx, Upload File supported-type list. Use genuinely valid content for each format, not renamed extensions. Encrypted or corrupted variants are outside this positive case.

#### TC-PROJECT-OVERVIEW-099 — Verify SNAGX file can be uploaded

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Small valid Images fixture AI\_QA\_TEST\_Upload\_snagx.snagx; unique name; known content/size/hash.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Files \> Upload File.
4. Attach the genuine .snagx fixture, retain a valid unique name and No Location.
5. Click Upload and wait for completion.
6. Locate the saved file and download it for comparison.

**Expected Results**

1. .snagx is accepted as a supported upload type.
2. The saved file belongs to A and shows the correct name/type.
3. The downloaded bytes match the selected fixture.

**Note**

Source: Project Overview.docx, Upload File supported-type list. Use genuinely valid content for each format, not renamed extensions. Encrypted or corrupted variants are outside this positive case.

#### TC-PROJECT-OVERVIEW-100 — Verify TIFF file can be uploaded

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Small valid Images fixture AI\_QA\_TEST\_Upload\_tiff.tiff; unique name; known content/size/hash.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Files \> Upload File.
4. Attach the genuine .tiff fixture, retain a valid unique name and No Location.
5. Click Upload and wait for completion.
6. Locate the saved file and download it for comparison.

**Expected Results**

1. .tiff is accepted as a supported upload type.
2. The saved file belongs to A and shows the correct name/type.
3. The downloaded bytes match the selected fixture.

**Note**

Source: Project Overview.docx, Upload File supported-type list. Use genuinely valid content for each format, not renamed extensions. Encrypted or corrupted variants are outside this positive case.

#### TC-PROJECT-OVERVIEW-101 — Verify SVG file can be uploaded

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Small valid Images fixture AI\_QA\_TEST\_Upload\_svg.svg; unique name; known content/size/hash.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Files \> Upload File.
4. Attach the genuine .svg fixture, retain a valid unique name and No Location.
5. Click Upload and wait for completion.
6. Locate the saved file and download it for comparison.

**Expected Results**

1. .svg is accepted as a supported upload type.
2. The saved file belongs to A and shows the correct name/type.
3. The downloaded bytes match the selected fixture.

**Note**

Source: Project Overview.docx, Upload File supported-type list. Use genuinely valid content for each format, not renamed extensions. Encrypted or corrupted variants are outside this positive case.

#### TC-PROJECT-OVERVIEW-102 — Verify MP3 file can be uploaded

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Small valid Audio fixture AI\_QA\_TEST\_Upload\_mp3.mp3; unique name; known content/size/hash.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Files \> Upload File.
4. Attach the genuine .mp3 fixture, retain a valid unique name and No Location.
5. Click Upload and wait for completion.
6. Locate the saved file and download it for comparison.

**Expected Results**

1. .mp3 is accepted as a supported upload type.
2. The saved file belongs to A and shows the correct name/type.
3. The downloaded bytes match the selected fixture.

**Note**

Source: Project Overview.docx, Upload File supported-type list. Use genuinely valid content for each format, not renamed extensions. Encrypted or corrupted variants are outside this positive case.

#### TC-PROJECT-OVERVIEW-103 — Verify M4A file can be uploaded

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Small valid Audio fixture AI\_QA\_TEST\_Upload\_m4a.m4a; unique name; known content/size/hash.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Files \> Upload File.
4. Attach the genuine .m4a fixture, retain a valid unique name and No Location.
5. Click Upload and wait for completion.
6. Locate the saved file and download it for comparison.

**Expected Results**

1. .m4a is accepted as a supported upload type.
2. The saved file belongs to A and shows the correct name/type.
3. The downloaded bytes match the selected fixture.

**Note**

Source: Project Overview.docx, Upload File supported-type list. Use genuinely valid content for each format, not renamed extensions. Encrypted or corrupted variants are outside this positive case.

#### TC-PROJECT-OVERVIEW-104 — Verify OGG file can be uploaded

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Small valid Audio fixture AI\_QA\_TEST\_Upload\_ogg.ogg; unique name; known content/size/hash.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Files \> Upload File.
4. Attach the genuine .ogg fixture, retain a valid unique name and No Location.
5. Click Upload and wait for completion.
6. Locate the saved file and download it for comparison.

**Expected Results**

1. .ogg is accepted as a supported upload type.
2. The saved file belongs to A and shows the correct name/type.
3. The downloaded bytes match the selected fixture.

**Note**

Source: Project Overview.docx, Upload File supported-type list. Use genuinely valid content for each format, not renamed extensions. Encrypted or corrupted variants are outside this positive case.

#### TC-PROJECT-OVERVIEW-105 — Verify WAV file can be uploaded

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Small valid Audio fixture AI\_QA\_TEST\_Upload\_wav.wav; unique name; known content/size/hash.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Files \> Upload File.
4. Attach the genuine .wav fixture, retain a valid unique name and No Location.
5. Click Upload and wait for completion.
6. Locate the saved file and download it for comparison.

**Expected Results**

1. .wav is accepted as a supported upload type.
2. The saved file belongs to A and shows the correct name/type.
3. The downloaded bytes match the selected fixture.

**Note**

Source: Project Overview.docx, Upload File supported-type list. Use genuinely valid content for each format, not renamed extensions. Encrypted or corrupted variants are outside this positive case.

#### TC-PROJECT-OVERVIEW-106 — Verify MP4 file can be uploaded

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Small valid Video fixture AI\_QA\_TEST\_Upload\_mp4.mp4; unique name; known content/size/hash.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Files \> Upload File.
4. Attach the genuine .mp4 fixture, retain a valid unique name and No Location.
5. Click Upload and wait for completion.
6. Locate the saved file and download it for comparison.

**Expected Results**

1. .mp4 is accepted as a supported upload type.
2. The saved file belongs to A and shows the correct name/type.
3. The downloaded bytes match the selected fixture.

**Note**

Source: Project Overview.docx, Upload File supported-type list. Use genuinely valid content for each format, not renamed extensions. Encrypted or corrupted variants are outside this positive case.

#### TC-PROJECT-OVERVIEW-107 — Verify M4V file can be uploaded

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Small valid Video fixture AI\_QA\_TEST\_Upload\_m4v.m4v; unique name; known content/size/hash.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Files \> Upload File.
4. Attach the genuine .m4v fixture, retain a valid unique name and No Location.
5. Click Upload and wait for completion.
6. Locate the saved file and download it for comparison.

**Expected Results**

1. .m4v is accepted as a supported upload type.
2. The saved file belongs to A and shows the correct name/type.
3. The downloaded bytes match the selected fixture.

**Note**

Source: Project Overview.docx, Upload File supported-type list. Use genuinely valid content for each format, not renamed extensions. Encrypted or corrupted variants are outside this positive case.

#### TC-PROJECT-OVERVIEW-108 — Verify MOV file can be uploaded

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Small valid Video fixture AI\_QA\_TEST\_Upload\_mov.mov; unique name; known content/size/hash.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Files \> Upload File.
4. Attach the genuine .mov fixture, retain a valid unique name and No Location.
5. Click Upload and wait for completion.
6. Locate the saved file and download it for comparison.

**Expected Results**

1. .mov is accepted as a supported upload type.
2. The saved file belongs to A and shows the correct name/type.
3. The downloaded bytes match the selected fixture.

**Note**

Source: Project Overview.docx, Upload File supported-type list. Use genuinely valid content for each format, not renamed extensions. Encrypted or corrupted variants are outside this positive case.

#### TC-PROJECT-OVERVIEW-109 — Verify WMV file can be uploaded

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Small valid Video fixture AI\_QA\_TEST\_Upload\_wmv.wmv; unique name; known content/size/hash.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Files \> Upload File.
4. Attach the genuine .wmv fixture, retain a valid unique name and No Location.
5. Click Upload and wait for completion.
6. Locate the saved file and download it for comparison.

**Expected Results**

1. .wmv is accepted as a supported upload type.
2. The saved file belongs to A and shows the correct name/type.
3. The downloaded bytes match the selected fixture.

**Note**

Source: Project Overview.docx, Upload File supported-type list. Use genuinely valid content for each format, not renamed extensions. Encrypted or corrupted variants are outside this positive case.

#### TC-PROJECT-OVERVIEW-110 — Verify AVI file can be uploaded

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Small valid Video fixture AI\_QA\_TEST\_Upload\_avi.avi; unique name; known content/size/hash.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Files \> Upload File.
4. Attach the genuine .avi fixture, retain a valid unique name and No Location.
5. Click Upload and wait for completion.
6. Locate the saved file and download it for comparison.

**Expected Results**

1. .avi is accepted as a supported upload type.
2. The saved file belongs to A and shows the correct name/type.
3. The downloaded bytes match the selected fixture.

**Note**

Source: Project Overview.docx, Upload File supported-type list. Use genuinely valid content for each format, not renamed extensions. Encrypted or corrupted variants are outside this positive case.

#### TC-PROJECT-OVERVIEW-111 — Verify MPG file can be uploaded

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Small valid Video fixture AI\_QA\_TEST\_Upload\_mpg.mpg; unique name; known content/size/hash.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Files \> Upload File.
4. Attach the genuine .mpg fixture, retain a valid unique name and No Location.
5. Click Upload and wait for completion.
6. Locate the saved file and download it for comparison.

**Expected Results**

1. .mpg is accepted as a supported upload type.
2. The saved file belongs to A and shows the correct name/type.
3. The downloaded bytes match the selected fixture.

**Note**

Source: Project Overview.docx, Upload File supported-type list. Use genuinely valid content for each format, not renamed extensions. Encrypted or corrupted variants are outside this positive case.

#### TC-PROJECT-OVERVIEW-112 — Verify OGV file can be uploaded

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Small valid Video fixture AI\_QA\_TEST\_Upload\_ogv.ogv; unique name; known content/size/hash.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Files \> Upload File.
4. Attach the genuine .ogv fixture, retain a valid unique name and No Location.
5. Click Upload and wait for completion.
6. Locate the saved file and download it for comparison.

**Expected Results**

1. .ogv is accepted as a supported upload type.
2. The saved file belongs to A and shows the correct name/type.
3. The downloaded bytes match the selected fixture.

**Note**

Source: Project Overview.docx, Upload File supported-type list. Use genuinely valid content for each format, not renamed extensions. Encrypted or corrupted variants are outside this positive case.

#### TC-PROJECT-OVERVIEW-113 — Verify 3GP file can be uploaded

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Small valid Video fixture AI\_QA\_TEST\_Upload\_3gp.3gp; unique name; known content/size/hash.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Files \> Upload File.
4. Attach the genuine .3gp fixture, retain a valid unique name and No Location.
5. Click Upload and wait for completion.
6. Locate the saved file and download it for comparison.

**Expected Results**

1. .3gp is accepted as a supported upload type.
2. The saved file belongs to A and shows the correct name/type.
3. The downloaded bytes match the selected fixture.

**Note**

Source: Project Overview.docx, Upload File supported-type list. Use genuinely valid content for each format, not renamed extensions. Encrypted or corrupted variants are outside this positive case.

#### TC-PROJECT-OVERVIEW-114 — Verify 3G2 file can be uploaded

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Small valid Video fixture AI\_QA\_TEST\_Upload\_3g2.3g2; unique name; known content/size/hash.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Files \> Upload File.
4. Attach the genuine .3g2 fixture, retain a valid unique name and No Location.
5. Click Upload and wait for completion.
6. Locate the saved file and download it for comparison.

**Expected Results**

1. .3g2 is accepted as a supported upload type.
2. The saved file belongs to A and shows the correct name/type.
3. The downloaded bytes match the selected fixture.

**Note**

Source: Project Overview.docx, Upload File supported-type list. Use genuinely valid content for each format, not renamed extensions. Encrypted or corrupted variants are outside this positive case.

#### TC-PROJECT-OVERVIEW-115 — Verify PDF file can be uploaded

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Small valid Documents fixture AI\_QA\_TEST\_Upload\_pdf.pdf; unique name; known content/size/hash.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Files \> Upload File.
4. Attach the genuine .pdf fixture, retain a valid unique name and No Location.
5. Click Upload and wait for completion.
6. Locate the saved file and download it for comparison.

**Expected Results**

1. .pdf is accepted as a supported upload type.
2. The saved file belongs to A and shows the correct name/type.
3. The downloaded bytes match the selected fixture.

**Note**

Source: Project Overview.docx, Upload File supported-type list. Use genuinely valid content for each format, not renamed extensions. Encrypted or corrupted variants are outside this positive case.

#### TC-PROJECT-OVERVIEW-116 — Verify DOC file can be uploaded

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Small valid Documents fixture AI\_QA\_TEST\_Upload\_doc.doc; unique name; known content/size/hash.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Files \> Upload File.
4. Attach the genuine .doc fixture, retain a valid unique name and No Location.
5. Click Upload and wait for completion.
6. Locate the saved file and download it for comparison.

**Expected Results**

1. .doc is accepted as a supported upload type.
2. The saved file belongs to A and shows the correct name/type.
3. The downloaded bytes match the selected fixture.

**Note**

Source: Project Overview.docx, Upload File supported-type list. Use genuinely valid content for each format, not renamed extensions. Encrypted or corrupted variants are outside this positive case.

#### TC-PROJECT-OVERVIEW-117 — Verify PPT file can be uploaded

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Small valid Documents fixture AI\_QA\_TEST\_Upload\_ppt.ppt; unique name; known content/size/hash.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Files \> Upload File.
4. Attach the genuine .ppt fixture, retain a valid unique name and No Location.
5. Click Upload and wait for completion.
6. Locate the saved file and download it for comparison.

**Expected Results**

1. .ppt is accepted as a supported upload type.
2. The saved file belongs to A and shows the correct name/type.
3. The downloaded bytes match the selected fixture.

**Note**

Source: Project Overview.docx, Upload File supported-type list. Use genuinely valid content for each format, not renamed extensions. Encrypted or corrupted variants are outside this positive case.

#### TC-PROJECT-OVERVIEW-118 — Verify PPTX file can be uploaded

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Small valid Documents fixture AI\_QA\_TEST\_Upload\_pptx.pptx; unique name; known content/size/hash.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Files \> Upload File.
4. Attach the genuine .pptx fixture, retain a valid unique name and No Location.
5. Click Upload and wait for completion.
6. Locate the saved file and download it for comparison.

**Expected Results**

1. .pptx is accepted as a supported upload type.
2. The saved file belongs to A and shows the correct name/type.
3. The downloaded bytes match the selected fixture.

**Note**

Source: Project Overview.docx, Upload File supported-type list. Use genuinely valid content for each format, not renamed extensions. Encrypted or corrupted variants are outside this positive case.

#### TC-PROJECT-OVERVIEW-119 — Verify PPS file can be uploaded

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Small valid Documents fixture AI\_QA\_TEST\_Upload\_pps.pps; unique name; known content/size/hash.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Files \> Upload File.
4. Attach the genuine .pps fixture, retain a valid unique name and No Location.
5. Click Upload and wait for completion.
6. Locate the saved file and download it for comparison.

**Expected Results**

1. .pps is accepted as a supported upload type.
2. The saved file belongs to A and shows the correct name/type.
3. The downloaded bytes match the selected fixture.

**Note**

Source: Project Overview.docx, Upload File supported-type list. Use genuinely valid content for each format, not renamed extensions. Encrypted or corrupted variants are outside this positive case.

#### TC-PROJECT-OVERVIEW-120 — Verify PPSX file can be uploaded

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Small valid Documents fixture AI\_QA\_TEST\_Upload\_ppsx.ppsx; unique name; known content/size/hash.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Files \> Upload File.
4. Attach the genuine .ppsx fixture, retain a valid unique name and No Location.
5. Click Upload and wait for completion.
6. Locate the saved file and download it for comparison.

**Expected Results**

1. .ppsx is accepted as a supported upload type.
2. The saved file belongs to A and shows the correct name/type.
3. The downloaded bytes match the selected fixture.

**Note**

Source: Project Overview.docx, Upload File supported-type list. Use genuinely valid content for each format, not renamed extensions. Encrypted or corrupted variants are outside this positive case.

#### TC-PROJECT-OVERVIEW-121 — Verify ODT file can be uploaded

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Small valid Documents fixture AI\_QA\_TEST\_Upload\_odt.odt; unique name; known content/size/hash.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Files \> Upload File.
4. Attach the genuine .odt fixture, retain a valid unique name and No Location.
5. Click Upload and wait for completion.
6. Locate the saved file and download it for comparison.

**Expected Results**

1. .odt is accepted as a supported upload type.
2. The saved file belongs to A and shows the correct name/type.
3. The downloaded bytes match the selected fixture.

**Note**

Source: Project Overview.docx, Upload File supported-type list. Use genuinely valid content for each format, not renamed extensions. Encrypted or corrupted variants are outside this positive case.

#### TC-PROJECT-OVERVIEW-122 — Verify XLS file can be uploaded

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Small valid Documents fixture AI\_QA\_TEST\_Upload\_xls.xls; unique name; known content/size/hash.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Files \> Upload File.
4. Attach the genuine .xls fixture, retain a valid unique name and No Location.
5. Click Upload and wait for completion.
6. Locate the saved file and download it for comparison.

**Expected Results**

1. .xls is accepted as a supported upload type.
2. The saved file belongs to A and shows the correct name/type.
3. The downloaded bytes match the selected fixture.

**Note**

Source: Project Overview.docx, Upload File supported-type list. Use genuinely valid content for each format, not renamed extensions. Encrypted or corrupted variants are outside this positive case.

#### TC-PROJECT-OVERVIEW-123 — Verify XLSX file can be uploaded

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Small valid Documents fixture AI\_QA\_TEST\_Upload\_xlsx.xlsx; unique name; known content/size/hash.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Files \> Upload File.
4. Attach the genuine .xlsx fixture, retain a valid unique name and No Location.
5. Click Upload and wait for completion.
6. Locate the saved file and download it for comparison.

**Expected Results**

1. .xlsx is accepted as a supported upload type.
2. The saved file belongs to A and shows the correct name/type.
3. The downloaded bytes match the selected fixture.

**Note**

Source: Project Overview.docx, Upload File supported-type list. Use genuinely valid content for each format, not renamed extensions. Encrypted or corrupted variants are outside this positive case.

#### TC-PROJECT-OVERVIEW-124 — Verify PSD file can be uploaded

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Small valid Documents fixture AI\_QA\_TEST\_Upload\_psd.psd; unique name; known content/size/hash.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Files \> Upload File.
4. Attach the genuine .psd fixture, retain a valid unique name and No Location.
5. Click Upload and wait for completion.
6. Locate the saved file and download it for comparison.

**Expected Results**

1. .psd is accepted as a supported upload type.
2. The saved file belongs to A and shows the correct name/type.
3. The downloaded bytes match the selected fixture.

**Note**

Source: Project Overview.docx, Upload File supported-type list. Use genuinely valid content for each format, not renamed extensions. Encrypted or corrupted variants are outside this positive case.

#### TC-PROJECT-OVERVIEW-125 — Verify TXT file can be uploaded

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Small valid Documents fixture AI\_QA\_TEST\_Upload\_txt.txt; unique name; known content/size/hash.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Files \> Upload File.
4. Attach the genuine .txt fixture, retain a valid unique name and No Location.
5. Click Upload and wait for completion.
6. Locate the saved file and download it for comparison.

**Expected Results**

1. .txt is accepted as a supported upload type.
2. The saved file belongs to A and shows the correct name/type.
3. The downloaded bytes match the selected fixture.

**Note**

Source: Project Overview.docx, Upload File supported-type list. Use genuinely valid content for each format, not renamed extensions. Encrypted or corrupted variants are outside this positive case.

#### TC-PROJECT-OVERVIEW-126 — Verify KML file can be uploaded

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Small valid Documents fixture AI\_QA\_TEST\_Upload\_kml.kml; unique name; known content/size/hash.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Files \> Upload File.
4. Attach the genuine .kml fixture, retain a valid unique name and No Location.
5. Click Upload and wait for completion.
6. Locate the saved file and download it for comparison.

**Expected Results**

1. .kml is accepted as a supported upload type.
2. The saved file belongs to A and shows the correct name/type.
3. The downloaded bytes match the selected fixture.

**Note**

Source: Project Overview.docx, Upload File supported-type list. Use genuinely valid content for each format, not renamed extensions. Encrypted or corrupted variants are outside this positive case.

#### TC-PROJECT-OVERVIEW-127 — Verify XML file can be uploaded

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Small valid Documents fixture AI\_QA\_TEST\_Upload\_xml.xml; unique name; known content/size/hash.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Files \> Upload File.
4. Attach the genuine .xml fixture, retain a valid unique name and No Location.
5. Click Upload and wait for completion.
6. Locate the saved file and download it for comparison.

**Expected Results**

1. .xml is accepted as a supported upload type.
2. The saved file belongs to A and shows the correct name/type.
3. The downloaded bytes match the selected fixture.

**Note**

Source: Project Overview.docx, Upload File supported-type list. Use genuinely valid content for each format, not renamed extensions. Encrypted or corrupted variants are outside this positive case.

#### TC-PROJECT-OVERVIEW-128 — Verify ZIP file can be uploaded

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Small valid Documents fixture AI\_QA\_TEST\_Upload\_zip.zip; unique name; known content/size/hash.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Files \> Upload File.
4. Attach the genuine .zip fixture, retain a valid unique name and No Location.
5. Click Upload and wait for completion.
6. Locate the saved file and download it for comparison.

**Expected Results**

1. .zip is accepted as a supported upload type.
2. The saved file belongs to A and shows the correct name/type.
3. The downloaded bytes match the selected fixture.

**Note**

Source: Project Overview.docx, Upload File supported-type list. Use genuinely valid content for each format, not renamed extensions. Encrypted or corrupted variants are outside this positive case.

#### TC-PROJECT-OVERVIEW-129 — Verify ICS file can be uploaded

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Small valid Documents fixture AI\_QA\_TEST\_Upload\_ics.ics; unique name; known content/size/hash.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Files \> Upload File.
4. Attach the genuine .ics fixture, retain a valid unique name and No Location.
5. Click Upload and wait for completion.
6. Locate the saved file and download it for comparison.

**Expected Results**

1. .ics is accepted as a supported upload type.
2. The saved file belongs to A and shows the correct name/type.
3. The downloaded bytes match the selected fixture.

**Note**

Source: Project Overview.docx, Upload File supported-type list. Use genuinely valid content for each format, not renamed extensions. Encrypted or corrupted variants are outside this positive case.

#### TC-PROJECT-OVERVIEW-130 — Verify EML file can be uploaded

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Small valid Documents fixture AI\_QA\_TEST\_Upload\_eml.eml; unique name; known content/size/hash.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Files \> Upload File.
4. Attach the genuine .eml fixture, retain a valid unique name and No Location.
5. Click Upload and wait for completion.
6. Locate the saved file and download it for comparison.

**Expected Results**

1. .eml is accepted as a supported upload type.
2. The saved file belongs to A and shows the correct name/type.
3. The downloaded bytes match the selected fixture.

**Note**

Source: Project Overview.docx, Upload File supported-type list. Use genuinely valid content for each format, not renamed extensions. Encrypted or corrupted variants are outside this positive case.

#### TC-PROJECT-OVERVIEW-131 — Verify RAR file can be uploaded

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Small valid Documents fixture AI\_QA\_TEST\_Upload\_rar.rar; unique name; known content/size/hash.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Files \> Upload File.
4. Attach the genuine .rar fixture, retain a valid unique name and No Location.
5. Click Upload and wait for completion.
6. Locate the saved file and download it for comparison.

**Expected Results**

1. .rar is accepted as a supported upload type.
2. The saved file belongs to A and shows the correct name/type.
3. The downloaded bytes match the selected fixture.

**Note**

Source: Project Overview.docx, Upload File supported-type list. Use genuinely valid content for each format, not renamed extensions. Encrypted or corrupted variants are outside this positive case.

#### TC-PROJECT-OVERVIEW-132 — Verify MSG file can be uploaded

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Small valid Documents fixture AI\_QA\_TEST\_Upload\_msg.msg; unique name; known content/size/hash.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Files \> Upload File.
4. Attach the genuine .msg fixture, retain a valid unique name and No Location.
5. Click Upload and wait for completion.
6. Locate the saved file and download it for comparison.

**Expected Results**

1. .msg is accepted as a supported upload type.
2. The saved file belongs to A and shows the correct name/type.
3. The downloaded bytes match the selected fixture.

**Note**

Source: Project Overview.docx, Upload File supported-type list. Use genuinely valid content for each format, not renamed extensions. Encrypted or corrupted variants are outside this positive case.

#### TC-PROJECT-OVERVIEW-133 — Verify CSV file can be uploaded

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Small valid Documents fixture AI\_QA\_TEST\_Upload\_csv.csv; unique name; known content/size/hash.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Files \> Upload File.
4. Attach the genuine .csv fixture, retain a valid unique name and No Location.
5. Click Upload and wait for completion.
6. Locate the saved file and download it for comparison.

**Expected Results**

1. .csv is accepted as a supported upload type.
2. The saved file belongs to A and shows the correct name/type.
3. The downloaded bytes match the selected fixture.

**Note**

Source: Project Overview.docx, Upload File supported-type list. Use genuinely valid content for each format, not renamed extensions. Encrypted or corrupted variants are outside this positive case.

#### TC-PROJECT-OVERVIEW-134 — Verify RTF file can be uploaded

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Small valid Documents fixture AI\_QA\_TEST\_Upload\_rtf.rtf; unique name; known content/size/hash.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Files \> Upload File.
4. Attach the genuine .rtf fixture, retain a valid unique name and No Location.
5. Click Upload and wait for completion.
6. Locate the saved file and download it for comparison.

**Expected Results**

1. .rtf is accepted as a supported upload type.
2. The saved file belongs to A and shows the correct name/type.
3. The downloaded bytes match the selected fixture.

**Note**

Source: Project Overview.docx, Upload File supported-type list. Use genuinely valid content for each format, not renamed extensions. Encrypted or corrupted variants are outside this positive case.

### File Location

#### TC-PROJECT-OVERVIEW-135 — Verify Location options and default

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Fresh Upload dialog.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Upload and expand Location (Address).

**Expected Results**

1. No Location, Custom Location, and Current Location are available.
2. No Location is selected by default.

**Note**

Source: Project Overview.docx, Upload/Edit Location, images 19–21 and 32.

#### TC-PROJECT-OVERVIEW-136 — Verify No Location uploads without coordinates

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Valid TXT fixture; No Location.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Upload, attach TXT, keep No Location, and Upload.
4. Open Edit Details for the saved file.

**Expected Results**

1. Upload succeeds without a location requirement.
2. The file remains set to No Location.

**Note**

Source: Project Overview.docx, Upload/Edit Location, images 19–21 and 32.

#### TC-PROJECT-OVERVIEW-137 — Verify Custom Location defaults to Address

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Fresh Upload dialog.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Select Custom Location.

**Expected Results**

1. Address and Latitude/Longitude radio controls appear.
2. Address is selected initially.
3. An address search input is displayed.

**Note**

Source: Project Overview.docx, Upload/Edit Location, images 19–21 and 32.

#### TC-PROJECT-OVERVIEW-138 — Verify a selected custom address is saved with the file

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Valid TXT; approved QA address with known expected coordinates.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Attach TXT and choose Custom Location \> Address.
4. Search for and select the prepared address result.
5. Upload, then reopen Edit Details.

**Expected Results**

1. The chosen address/location is saved with this file.
2. It is not replaced by Current Location or a Project B address.

**Note**

Source: Project Overview.docx, Upload/Edit Location, images 19–21 and 32.

#### TC-PROJECT-OVERVIEW-139 — Verify Latitude Longitude controls and a valid coordinate pair

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Valid TXT; Custom Location; Latitude 10.8, Longitude 106.7.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Select Custom Location \> Latitude/Longitude.
4. Enter the prepared coordinate pair, attach TXT, and Upload.
5. Inspect saved location through Edit Details.

**Expected Results**

1. Latitude and Longitude inputs are displayed.
2. The saved coordinates match the entered pair.

**Note**

Source: Project Overview.docx, Upload/Edit Location, images 19–21 and 32.

#### TC-PROJECT-OVERVIEW-140 — Verify Current Location uses the uploader location

**Priority:** High

**Automation Suitability:** Partial

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Geolocation permission granted; controlled known browser/device location.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Attach TXT and select Current Location.
4. Complete Upload and inspect its saved location.

**Expected Results**

1. The file location matches the current uploader location within the approved geolocation accuracy.
2. It is not the server location, a remote Collect-device location, or a Project B fixture.

**Note**

Source: Project Overview.docx, Upload/Edit Location, images 19–21 and 32. Requires a browser location fixture and granted geolocation permission; choose an approved accuracy tolerance.

#### TC-PROJECT-OVERVIEW-141 — Verify denied geolocation is handled without a fabricated file location

**Priority:** High

**Automation Suitability:** Partial

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Browser geolocation permission denied.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Choose Current Location and attempt to complete a valid upload.
4. Inspect the validation and any saved location.

**Expected Results**

1. The UI handles unavailable location without crashing or fabricating coordinates.
2. Upload availability and fallback follow the confirmed product rule.

**Note**

Source: Project Overview.docx, Upload/Edit Location, images 19–21 and 32. The exact error, whether upload is blocked, and fallback behavior are not specified.

#### TC-PROJECT-OVERVIEW-142 — Verify switching Location modes does not submit stale coordinates

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Valid TXT; select a custom location first.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Attach TXT, select a valid Custom Location, then change to No Location.
4. Upload and inspect saved details.

**Expected Results**

1. No Location is saved.
2. Previously selected custom coordinates are not silently retained.

**Note**

Source: Project Overview.docx, Upload/Edit Location, images 19–21 and 32.

#### TC-PROJECT-OVERVIEW-143 — Verify incomplete custom coordinates follow the approved validation rule

**Priority:** High

**Automation Suitability:** Partial

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Latitude supplied and Longitude blank, then the reverse.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Attach TXT; choose Custom Location \> Latitude/Longitude.
4. Attempt submission with each incomplete pair.

**Expected Results**

1. Incomplete custom coordinates are handled according to the approved validation rule.
2. No unintended zero or stale coordinate is saved.

**Note**

Source: Project Overview.docx, Upload/Edit Location, images 19–21 and 32. Required-field behavior and error wording for custom coordinates are not documented.

### Supported File Preview Formats

#### TC-PROJECT-OVERVIEW-144 — Verify JPG file preview

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Project A contains a genuine known-content AI\_QA\_TEST\_Preview.jpg; Valid browser-compatible encoding/content.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Click the .jpg file item in Files.
4. Wait for the File Preview to finish loading.
5. Compare the visible content with the fixture.

**Expected Results**

1. The selected file opens in File Preview.
2. The file identity and displayed content match the selected fixture.
3. The supported content can be viewed without another file being substituted.

**Note**

Source: Project Overview.docx, Preview supported-format list and images 26–31. Upload support and preview support are different allowlists. Use genuine compatible media codecs; failed external viewer setup must not be marked Pass.

#### TC-PROJECT-OVERVIEW-145 — Verify JPEG file preview

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Project A contains a genuine known-content AI\_QA\_TEST\_Preview.jpeg; Valid browser-compatible encoding/content.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Click the .jpeg file item in Files.
4. Wait for the File Preview to finish loading.
5. Compare the visible content with the fixture.

**Expected Results**

1. The selected file opens in File Preview.
2. The file identity and displayed content match the selected fixture.
3. The supported content can be viewed without another file being substituted.

**Note**

Source: Project Overview.docx, Preview supported-format list and images 26–31. Upload support and preview support are different allowlists. Use genuine compatible media codecs; failed external viewer setup must not be marked Pass.

#### TC-PROJECT-OVERVIEW-146 — Verify PNG file preview

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Project A contains a genuine known-content AI\_QA\_TEST\_Preview.png; Valid browser-compatible encoding/content.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Click the .png file item in Files.
4. Wait for the File Preview to finish loading.
5. Compare the visible content with the fixture.

**Expected Results**

1. The selected file opens in File Preview.
2. The file identity and displayed content match the selected fixture.
3. The supported content can be viewed without another file being substituted.

**Note**

Source: Project Overview.docx, Preview supported-format list and images 26–31. Upload support and preview support are different allowlists. Use genuine compatible media codecs; failed external viewer setup must not be marked Pass.

#### TC-PROJECT-OVERVIEW-147 — Verify GIF file preview

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Project A contains a genuine known-content AI\_QA\_TEST\_Preview.gif; Valid browser-compatible encoding/content.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Click the .gif file item in Files.
4. Wait for the File Preview to finish loading.
5. Compare the visible content with the fixture.

**Expected Results**

1. The selected file opens in File Preview.
2. The file identity and displayed content match the selected fixture.
3. The supported content can be viewed without another file being substituted.

**Note**

Source: Project Overview.docx, Preview supported-format list and images 26–31. Upload support and preview support are different allowlists. Use genuine compatible media codecs; failed external viewer setup must not be marked Pass.

#### TC-PROJECT-OVERVIEW-148 — Verify ICO file preview

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Project A contains a genuine known-content AI\_QA\_TEST\_Preview.ico; Valid browser-compatible encoding/content.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Click the .ico file item in Files.
4. Wait for the File Preview to finish loading.
5. Compare the visible content with the fixture.

**Expected Results**

1. The selected file opens in File Preview.
2. The file identity and displayed content match the selected fixture.
3. The supported content can be viewed without another file being substituted.

**Note**

Source: Project Overview.docx, Preview supported-format list and images 26–31. Upload support and preview support are different allowlists. Use genuine compatible media codecs; failed external viewer setup must not be marked Pass.

#### TC-PROJECT-OVERVIEW-149 — Verify MP3 file preview

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Project A contains a genuine known-content AI\_QA\_TEST\_Preview.mp3; Valid browser-compatible encoding/content.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Click the .mp3 file item in Files.
4. Wait for the File Preview to finish loading.
5. Compare the visible content with the fixture.

**Expected Results**

1. The selected file opens in File Preview.
2. The file identity and displayed content match the selected fixture.
3. Playback controls can play the known media content.

**Note**

Source: Project Overview.docx, Preview supported-format list and images 26–31. Upload support and preview support are different allowlists. Use genuine compatible media codecs; failed external viewer setup must not be marked Pass.

#### TC-PROJECT-OVERVIEW-150 — Verify OGG file preview

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Project A contains a genuine known-content AI\_QA\_TEST\_Preview.ogg; Valid browser-compatible encoding/content.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Click the .ogg file item in Files.
4. Wait for the File Preview to finish loading.
5. Compare the visible content with the fixture.

**Expected Results**

1. The selected file opens in File Preview.
2. The file identity and displayed content match the selected fixture.
3. Playback controls can play the known media content.

**Note**

Source: Project Overview.docx, Preview supported-format list and images 26–31. Upload support and preview support are different allowlists. Use genuine compatible media codecs; failed external viewer setup must not be marked Pass.

#### TC-PROJECT-OVERVIEW-151 — Verify WAV file preview

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Project A contains a genuine known-content AI\_QA\_TEST\_Preview.wav; Valid browser-compatible encoding/content.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Click the .wav file item in Files.
4. Wait for the File Preview to finish loading.
5. Compare the visible content with the fixture.

**Expected Results**

1. The selected file opens in File Preview.
2. The file identity and displayed content match the selected fixture.
3. Playback controls can play the known media content.

**Note**

Source: Project Overview.docx, Preview supported-format list and images 26–31. Upload support and preview support are different allowlists. Use genuine compatible media codecs; failed external viewer setup must not be marked Pass.

#### TC-PROJECT-OVERVIEW-152 — Verify MP4 file preview

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Project A contains a genuine known-content AI\_QA\_TEST\_Preview.mp4; Valid browser-compatible encoding/content.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Click the .mp4 file item in Files.
4. Wait for the File Preview to finish loading.
5. Compare the visible content with the fixture.

**Expected Results**

1. The selected file opens in File Preview.
2. The file identity and displayed content match the selected fixture.
3. Playback controls can play the known media content.

**Note**

Source: Project Overview.docx, Preview supported-format list and images 26–31. Upload support and preview support are different allowlists. Use genuine compatible media codecs; failed external viewer setup must not be marked Pass.

#### TC-PROJECT-OVERVIEW-153 — Verify M4V file preview

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Project A contains a genuine known-content AI\_QA\_TEST\_Preview.m4v; Valid browser-compatible encoding/content.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Click the .m4v file item in Files.
4. Wait for the File Preview to finish loading.
5. Compare the visible content with the fixture.

**Expected Results**

1. The selected file opens in File Preview.
2. The file identity and displayed content match the selected fixture.
3. Playback controls can play the known media content.

**Note**

Source: Project Overview.docx, Preview supported-format list and images 26–31. Upload support and preview support are different allowlists. Use genuine compatible media codecs; failed external viewer setup must not be marked Pass.

#### TC-PROJECT-OVERVIEW-154 — Verify OGV file preview

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Project A contains a genuine known-content AI\_QA\_TEST\_Preview.ogv; Valid browser-compatible encoding/content.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Click the .ogv file item in Files.
4. Wait for the File Preview to finish loading.
5. Compare the visible content with the fixture.

**Expected Results**

1. The selected file opens in File Preview.
2. The file identity and displayed content match the selected fixture.
3. Playback controls can play the known media content.

**Note**

Source: Project Overview.docx, Preview supported-format list and images 26–31. Upload support and preview support are different allowlists. Use genuine compatible media codecs; failed external viewer setup must not be marked Pass.

#### TC-PROJECT-OVERVIEW-155 — Verify 3GP file preview

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Project A contains a genuine known-content AI\_QA\_TEST\_Preview.3gp; Valid browser-compatible encoding/content.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Click the .3gp file item in Files.
4. Wait for the File Preview to finish loading.
5. Compare the visible content with the fixture.

**Expected Results**

1. The selected file opens in File Preview.
2. The file identity and displayed content match the selected fixture.
3. Playback controls can play the known media content.

**Note**

Source: Project Overview.docx, Preview supported-format list and images 26–31. Upload support and preview support are different allowlists. Use genuine compatible media codecs; failed external viewer setup must not be marked Pass.

#### TC-PROJECT-OVERVIEW-156 — Verify 3G2 file preview

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Project A contains a genuine known-content AI\_QA\_TEST\_Preview.3g2; Valid browser-compatible encoding/content.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Click the .3g2 file item in Files.
4. Wait for the File Preview to finish loading.
5. Compare the visible content with the fixture.

**Expected Results**

1. The selected file opens in File Preview.
2. The file identity and displayed content match the selected fixture.
3. Playback controls can play the known media content.

**Note**

Source: Project Overview.docx, Preview supported-format list and images 26–31. Upload support and preview support are different allowlists. Use genuine compatible media codecs; failed external viewer setup must not be marked Pass.

#### TC-PROJECT-OVERVIEW-157 — Verify PDF file preview

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Project A contains a genuine known-content AI\_QA\_TEST\_Preview.pdf; Valid browser-compatible encoding/content.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Click the .pdf file item in Files.
4. Wait for the File Preview to finish loading.
5. Compare the visible content with the fixture.

**Expected Results**

1. The selected file opens in File Preview.
2. The file identity and displayed content match the selected fixture.
3. The supported content can be viewed without another file being substituted.

**Note**

Source: Project Overview.docx, Preview supported-format list and images 26–31. Upload support and preview support are different allowlists. Use genuine compatible media codecs; failed external viewer setup must not be marked Pass.

#### TC-PROJECT-OVERVIEW-158 — Verify DOC file preview

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Project A contains a genuine known-content AI\_QA\_TEST\_Preview.doc; Online Document Viewers On and viewer network access available.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Click the .doc file item in Files.
4. Wait for the File Preview to finish loading.
5. Compare the visible content with the fixture.

**Expected Results**

1. The selected file opens in File Preview.
2. The file identity and displayed content match the selected fixture.
3. The supported content can be viewed without another file being substituted.

**Note**

Source: Project Overview.docx, Preview supported-format list and images 26–31. Upload support and preview support are different allowlists. Use genuine compatible media codecs; failed external viewer setup must not be marked Pass.

#### TC-PROJECT-OVERVIEW-159 — Verify PPT file preview

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Project A contains a genuine known-content AI\_QA\_TEST\_Preview.ppt; Online Document Viewers On and viewer network access available.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Click the .ppt file item in Files.
4. Wait for the File Preview to finish loading.
5. Compare the visible content with the fixture.

**Expected Results**

1. The selected file opens in File Preview.
2. The file identity and displayed content match the selected fixture.
3. The supported content can be viewed without another file being substituted.

**Note**

Source: Project Overview.docx, Preview supported-format list and images 26–31. Upload support and preview support are different allowlists. Use genuine compatible media codecs; failed external viewer setup must not be marked Pass.

#### TC-PROJECT-OVERVIEW-160 — Verify PPTX file preview

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Project A contains a genuine known-content AI\_QA\_TEST\_Preview.pptx; Online Document Viewers On and viewer network access available.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Click the .pptx file item in Files.
4. Wait for the File Preview to finish loading.
5. Compare the visible content with the fixture.

**Expected Results**

1. The selected file opens in File Preview.
2. The file identity and displayed content match the selected fixture.
3. The supported content can be viewed without another file being substituted.

**Note**

Source: Project Overview.docx, Preview supported-format list and images 26–31. Upload support and preview support are different allowlists. Use genuine compatible media codecs; failed external viewer setup must not be marked Pass.

#### TC-PROJECT-OVERVIEW-161 — Verify PPS file preview

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Project A contains a genuine known-content AI\_QA\_TEST\_Preview.pps; Online Document Viewers On and viewer network access available.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Click the .pps file item in Files.
4. Wait for the File Preview to finish loading.
5. Compare the visible content with the fixture.

**Expected Results**

1. The selected file opens in File Preview.
2. The file identity and displayed content match the selected fixture.
3. The supported content can be viewed without another file being substituted.

**Note**

Source: Project Overview.docx, Preview supported-format list and images 26–31. Upload support and preview support are different allowlists. Use genuine compatible media codecs; failed external viewer setup must not be marked Pass.

#### TC-PROJECT-OVERVIEW-162 — Verify PPSX file preview

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Project A contains a genuine known-content AI\_QA\_TEST\_Preview.ppsx; Online Document Viewers On and viewer network access available.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Click the .ppsx file item in Files.
4. Wait for the File Preview to finish loading.
5. Compare the visible content with the fixture.

**Expected Results**

1. The selected file opens in File Preview.
2. The file identity and displayed content match the selected fixture.
3. The supported content can be viewed without another file being substituted.

**Note**

Source: Project Overview.docx, Preview supported-format list and images 26–31. Upload support and preview support are different allowlists. Use genuine compatible media codecs; failed external viewer setup must not be marked Pass.

#### TC-PROJECT-OVERVIEW-163 — Verify XLS file preview

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Project A contains a genuine known-content AI\_QA\_TEST\_Preview.xls; Online Document Viewers On and viewer network access available.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Click the .xls file item in Files.
4. Wait for the File Preview to finish loading.
5. Compare the visible content with the fixture.

**Expected Results**

1. The selected file opens in File Preview.
2. The file identity and displayed content match the selected fixture.
3. The supported content can be viewed without another file being substituted.

**Note**

Source: Project Overview.docx, Preview supported-format list and images 26–31. Upload support and preview support are different allowlists. Use genuine compatible media codecs; failed external viewer setup must not be marked Pass.

#### TC-PROJECT-OVERVIEW-164 — Verify XLSX file preview

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Project A contains a genuine known-content AI\_QA\_TEST\_Preview.xlsx; Online Document Viewers On and viewer network access available.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Click the .xlsx file item in Files.
4. Wait for the File Preview to finish loading.
5. Compare the visible content with the fixture.

**Expected Results**

1. The selected file opens in File Preview.
2. The file identity and displayed content match the selected fixture.
3. The supported content can be viewed without another file being substituted.

**Note**

Source: Project Overview.docx, Preview supported-format list and images 26–31. Upload support and preview support are different allowlists. Use genuine compatible media codecs; failed external viewer setup must not be marked Pass.

#### TC-PROJECT-OVERVIEW-165 — Verify TXT file preview

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Project A contains a genuine known-content AI\_QA\_TEST\_Preview.txt; Valid browser-compatible encoding/content.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Click the .txt file item in Files.
4. Wait for the File Preview to finish loading.
5. Compare the visible content with the fixture.

**Expected Results**

1. The selected file opens in File Preview.
2. The file identity and displayed content match the selected fixture.
3. The supported content can be viewed without another file being substituted.

**Note**

Source: Project Overview.docx, Preview supported-format list and images 26–31. Upload support and preview support are different allowlists. Use genuine compatible media codecs; failed external viewer setup must not be marked Pass.

#### TC-PROJECT-OVERVIEW-166 — Verify XML file preview

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Project A contains a genuine known-content AI\_QA\_TEST\_Preview.xml; Valid browser-compatible encoding/content.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Click the .xml file item in Files.
4. Wait for the File Preview to finish loading.
5. Compare the visible content with the fixture.

**Expected Results**

1. The selected file opens in File Preview.
2. The file identity and displayed content match the selected fixture.
3. The supported content can be viewed without another file being substituted.

**Note**

Source: Project Overview.docx, Preview supported-format list and images 26–31. Upload support and preview support are different allowlists. Use genuine compatible media codecs; failed external viewer setup must not be marked Pass.

### File Preview and Toolbar

#### TC-PROJECT-OVERVIEW-167 — Verify ZIP preview provides Download rather than inline archive contents

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Valid ZIP fixture with known archived files.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Click the ZIP file in Files.
4. Inspect the fallback and click Download File.
5. Inspect the downloaded ZIP.

**Expected Results**

1. The preview shows This file doesn’t have a preview we can show you. with Download File.
2. The ZIP is downloaded and contains the complete fixture archive.

**Note**

Source: Project Overview.docx, ZIP preview, image 27. The source lists ZIP among previewable formats but explicitly describes a download-only preview. This case uses that specific behavior.

#### TC-PROJECT-OVERVIEW-168 — Verify device-origin file preview omits unsupported edit

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Known device-origin Stream and Record file in A.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open its quick-actions menu and then Preview.

**Expected Results**

1. The device-origin menu provides Preview, Download, and Delete as shown.
2. The preview identifies the selected file.
3. Web-upload-only Edit Details is not offered for this device-origin file.

**Note**

Source: Project Overview.docx, Quick Action and Preview, images 23 and 26. Source distinguishes device-origin from web-upload menus.

#### TC-PROJECT-OVERVIEW-169 — Verify web-uploaded Office menu provides all documented actions

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Existing authorized .xlsx uploaded on the web.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open the file quick-actions menu.

**Expected Results**

1. Preview, Open in App, Edit Details, Download, and Delete are shown.

**Note**

Source: Project Overview.docx, image 24.

#### TC-PROJECT-OVERVIEW-170 — Verify web-uploaded non-Office menu provides edit without Open in App

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Existing authorized JPG uploaded on the web.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open the JPG quick-actions menu.

**Expected Results**

1. Preview, Edit Details, Download, and Delete are shown.
2. Open in App is absent for the JPG fixture.

**Note**

Source: Project Overview.docx, image 25.

#### TC-PROJECT-OVERVIEW-171 — Verify closing Preview returns to the same Overview

**Priority:** Medium

**Automation Suitability:** Yes

**Auto:** 

**Tag:** 

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Known file in A.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Preview and click its close control.

**Expected Results**

1. Preview closes and A Overview remains.
2. The file list is still scoped to A.

**Note**

Source: Project Overview.docx, images 26–31.

### Online Document Viewers

#### TC-PROJECT-OVERVIEW-172 — Verify DOC preview with Online Document Viewers Off

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Existing .doc file; Settings \> Customize \> Documents \> Online Document Viewers Off.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Confirm the prepared workspace viewer setting.
4. Open the .doc file from Overview.
5. Inspect the fallback and toolbar.

**Expected Results**

1. The message reads This file doesn’t have a preview we can show you.
2. Download remains available so the user can view it locally.
3. For editable web uploads, Edit Details, Download, and Delete remain available.

**Note**

Source: Project Overview.docx, Online Document Viewers, images 28–30. Restore the original viewer setting after testing.

#### TC-PROJECT-OVERVIEW-173 — Verify PPT preview with Online Document Viewers Off

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Existing .ppt file; Settings \> Customize \> Documents \> Online Document Viewers Off.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Confirm the prepared workspace viewer setting.
4. Open the .ppt file from Overview.
5. Inspect the fallback and toolbar.

**Expected Results**

1. The message reads This file doesn’t have a preview we can show you.
2. Download remains available so the user can view it locally.
3. For editable web uploads, Edit Details, Download, and Delete remain available.

**Note**

Source: Project Overview.docx, Online Document Viewers, images 28–30. Restore the original viewer setting after testing.

#### TC-PROJECT-OVERVIEW-174 — Verify PPTX preview with Online Document Viewers Off

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Existing .pptx file; Settings \> Customize \> Documents \> Online Document Viewers Off.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Confirm the prepared workspace viewer setting.
4. Open the .pptx file from Overview.
5. Inspect the fallback and toolbar.

**Expected Results**

1. The message reads This file doesn’t have a preview we can show you.
2. Download remains available so the user can view it locally.
3. For editable web uploads, Edit Details, Download, and Delete remain available.

**Note**

Source: Project Overview.docx, Online Document Viewers, images 28–30. Restore the original viewer setting after testing.

#### TC-PROJECT-OVERVIEW-175 — Verify PPS preview with Online Document Viewers Off

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Existing .pps file; Settings \> Customize \> Documents \> Online Document Viewers Off.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Confirm the prepared workspace viewer setting.
4. Open the .pps file from Overview.
5. Inspect the fallback and toolbar.

**Expected Results**

1. The message reads This file doesn’t have a preview we can show you.
2. Download remains available so the user can view it locally.
3. For editable web uploads, Edit Details, Download, and Delete remain available.

**Note**

Source: Project Overview.docx, Online Document Viewers, images 28–30. Restore the original viewer setting after testing.

#### TC-PROJECT-OVERVIEW-176 — Verify PPSX preview with Online Document Viewers Off

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Existing .ppsx file; Settings \> Customize \> Documents \> Online Document Viewers Off.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Confirm the prepared workspace viewer setting.
4. Open the .ppsx file from Overview.
5. Inspect the fallback and toolbar.

**Expected Results**

1. The message reads This file doesn’t have a preview we can show you.
2. Download remains available so the user can view it locally.
3. For editable web uploads, Edit Details, Download, and Delete remain available.

**Note**

Source: Project Overview.docx, Online Document Viewers, images 28–30. Restore the original viewer setting after testing.

#### TC-PROJECT-OVERVIEW-177 — Verify XLS preview with Online Document Viewers Off

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Existing .xls file; Settings \> Customize \> Documents \> Online Document Viewers Off.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Confirm the prepared workspace viewer setting.
4. Open the .xls file from Overview.
5. Inspect the fallback and toolbar.

**Expected Results**

1. The message reads This file doesn’t have a preview we can show you.
2. Download remains available so the user can view it locally.
3. For editable web uploads, Edit Details, Download, and Delete remain available.

**Note**

Source: Project Overview.docx, Online Document Viewers, images 28–30. Restore the original viewer setting after testing.

#### TC-PROJECT-OVERVIEW-178 — Verify XLSX preview with Online Document Viewers Off

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Existing .xlsx file; Settings \> Customize \> Documents \> Online Document Viewers Off.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Confirm the prepared workspace viewer setting.
4. Open the .xlsx file from Overview.
5. Inspect the fallback and toolbar.

**Expected Results**

1. The message reads This file doesn’t have a preview we can show you.
2. Download remains available so the user can view it locally.
3. For editable web uploads, Edit Details, Download, and Delete remain available.

**Note**

Source: Project Overview.docx, Online Document Viewers, images 28–30. Restore the original viewer setting after testing.

#### TC-PROJECT-OVERVIEW-179 — Verify DOCX preview with Online Document Viewers Off

**Priority:** High

**Automation Suitability:** Partial

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Existing .docx file; Settings \> Customize \> Documents \> Online Document Viewers Off.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Confirm the prepared workspace viewer setting.
4. Open the .docx file from Overview.
5. Inspect the fallback and toolbar.

**Expected Results**

1. The message reads This file doesn’t have a preview we can show you.
2. Download remains available so the user can view it locally.
3. For editable web uploads, Edit Details, Download, and Delete remain available.

**Note**

Source: Project Overview.docx, Online Document Viewers, images 28–30. DOCX preview is explicitly referenced, but a supported existing fixture is required because DOCX upload support is not confirmed.

#### TC-PROJECT-OVERVIEW-180 — Verify re-enabling Online Document Viewers restores Office preview

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Known XLSX; viewer access available; toggle initially Off.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Verify the Office fallback with toggle Off.
4. Enable the prepared QA toggle, reopen the same file, and wait for preview.

**Expected Results**

1. The full supported document content is shown when the online viewer is enabled.
2. Edit, Download, and Delete remain usable for an editable web upload.

**Note**

Source: Project Overview.docx, images 28–30. Viewer availability may depend on external access; distinguish environment failure from a product assertion.

### File Download and Delete

#### TC-PROJECT-OVERVIEW-181 — Verify Download preserves complete file bytes

**Priority:** Critical

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Known file with recorded byte size and cryptographic hash.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Download from the row quick action.
4. Open Preview and download from the toolbar.
5. Compare both downloads with the original fixture.

**Expected Results**

1. Both downloads are nonempty and match the original bytes/hash.
2. The full file content is preserved, not only the preview fragment.

**Note**

Source: Project Overview.docx, Preview and download section.

#### TC-PROJECT-OVERVIEW-182 — Verify row quick action Delete opens confirmation and Cancel preserves the file

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Disposable web-uploaded file A; control file B.1.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Start Delete through the row quick action.
4. Inspect the confirmation and click Cancel.

**Expected Results**

1. The title reads Confirm and text reads Delete selected file(s)?
2. Cancel and Delete are displayed.
3. Cancel preserves both target and control.

**Note**

Source: Project Overview.docx, image 34.

#### TC-PROJECT-OVERVIEW-183 — Verify preview toolbar Delete opens confirmation and Cancel preserves the file

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Disposable web-uploaded file A; control file B.1.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Start Delete through the preview toolbar.
4. Inspect the confirmation and click Cancel.

**Expected Results**

1. The title reads Confirm and text reads Delete selected file(s)?
2. Cancel and Delete are displayed.
3. Cancel preserves both target and control.

**Note**

Source: Project Overview.docx, image 34.

#### TC-PROJECT-OVERVIEW-184 — Verify confirmed file deletion removes only its target

**Priority:** Critical

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Disposable file AI\_QA\_TEST\_Delete.txt and an unrelated control.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open target Delete, verify confirmation, and click Delete.
4. Refresh and search for the target and control.

**Expected Results**

1. The target is removed from A Files.
2. The control remains.
3. The deleted file does not return after refresh.

**Note**

Source: Project Overview.docx, image 34.

### Open in App

#### TC-PROJECT-OVERVIEW-185 — Verify DOC Open in App invokes its Office application

**Priority:** High

**Automation Suitability:** Partial

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Known web-uploaded .doc; compatible Microsoft Office installed; browser external-protocol permission granted.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open .doc quick actions and select Open in App.
4. Allow the approved browser handoff if prompted.
5. Inspect the resulting application/file.

**Expected Results**

1. The corresponding Office app is invoked.
2. It opens the selected file rather than a different file.

**Note**

Source: Project Overview.docx, Open in App section. Requires local Office and external-application observation. If unavailable, record Blocked; never infer successful app launch from a clicked button.

#### TC-PROJECT-OVERVIEW-186 — Verify PPT Open in App invokes its Office application

**Priority:** High

**Automation Suitability:** Partial

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Known web-uploaded .ppt; compatible Microsoft Office installed; browser external-protocol permission granted.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open .ppt quick actions and select Open in App.
4. Allow the approved browser handoff if prompted.
5. Inspect the resulting application/file.

**Expected Results**

1. The corresponding Office app is invoked.
2. It opens the selected file rather than a different file.

**Note**

Source: Project Overview.docx, Open in App section. Requires local Office and external-application observation. If unavailable, record Blocked; never infer successful app launch from a clicked button.

#### TC-PROJECT-OVERVIEW-187 — Verify PPTX Open in App invokes its Office application

**Priority:** High

**Automation Suitability:** Partial

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Known web-uploaded .pptx; compatible Microsoft Office installed; browser external-protocol permission granted.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open .pptx quick actions and select Open in App.
4. Allow the approved browser handoff if prompted.
5. Inspect the resulting application/file.

**Expected Results**

1. The corresponding Office app is invoked.
2. It opens the selected file rather than a different file.

**Note**

Source: Project Overview.docx, Open in App section. Requires local Office and external-application observation. If unavailable, record Blocked; never infer successful app launch from a clicked button.

#### TC-PROJECT-OVERVIEW-188 — Verify PPS Open in App invokes its Office application

**Priority:** High

**Automation Suitability:** Partial

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Known web-uploaded .pps; compatible Microsoft Office installed; browser external-protocol permission granted.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open .pps quick actions and select Open in App.
4. Allow the approved browser handoff if prompted.
5. Inspect the resulting application/file.

**Expected Results**

1. The corresponding Office app is invoked.
2. It opens the selected file rather than a different file.

**Note**

Source: Project Overview.docx, Open in App section. Requires local Office and external-application observation. If unavailable, record Blocked; never infer successful app launch from a clicked button.

#### TC-PROJECT-OVERVIEW-189 — Verify PPSX Open in App invokes its Office application

**Priority:** High

**Automation Suitability:** Partial

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Known web-uploaded .ppsx; compatible Microsoft Office installed; browser external-protocol permission granted.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open .ppsx quick actions and select Open in App.
4. Allow the approved browser handoff if prompted.
5. Inspect the resulting application/file.

**Expected Results**

1. The corresponding Office app is invoked.
2. It opens the selected file rather than a different file.

**Note**

Source: Project Overview.docx, Open in App section. Requires local Office and external-application observation. If unavailable, record Blocked; never infer successful app launch from a clicked button.

#### TC-PROJECT-OVERVIEW-190 — Verify XLS Open in App invokes its Office application

**Priority:** High

**Automation Suitability:** Partial

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Known web-uploaded .xls; compatible Microsoft Office installed; browser external-protocol permission granted.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open .xls quick actions and select Open in App.
4. Allow the approved browser handoff if prompted.
5. Inspect the resulting application/file.

**Expected Results**

1. The corresponding Office app is invoked.
2. It opens the selected file rather than a different file.

**Note**

Source: Project Overview.docx, Open in App section. Requires local Office and external-application observation. If unavailable, record Blocked; never infer successful app launch from a clicked button.

#### TC-PROJECT-OVERVIEW-191 — Verify XLSX Open in App invokes its Office application

**Priority:** High

**Automation Suitability:** Partial

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Known web-uploaded .xlsx; compatible Microsoft Office installed; browser external-protocol permission granted.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open .xlsx quick actions and select Open in App.
4. Allow the approved browser handoff if prompted.
5. Inspect the resulting application/file.

**Expected Results**

1. The corresponding Office app is invoked.
2. It opens the selected file rather than a different file.

**Note**

Source: Project Overview.docx, Open in App section. Requires local Office and external-application observation. If unavailable, record Blocked; never infer successful app launch from a clicked button.

#### TC-PROJECT-OVERVIEW-192 — Verify missing Word application displays the documented error

**Priority:** High

**Automation Suitability:** Partial

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. DOC fixture; Word absent or browser handoff blocked in an approved QA environment.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Click Open in App for the DOC fixture.
4. Inspect the app-launch result.

**Expected Results**

1. An error states Microsoft Word cannot be opened. It may not be installed, or the browser may have blocked it.
2. Overview remains usable.

**Note**

Source: Project Overview.docx, Open in App section. The source defines the Word error text; other Office app wording requires confirmation.

### Edit File Details

#### TC-PROJECT-OVERVIEW-193 — Verify Edit Details opens the saved file fields

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Editable web-uploaded fixture with known Name, Description and Location.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Choose Edit Details from its menu.

**Expected Results**

1. The form shows the saved File Name, Location (Address), and Description.
2. Save and Cancel are available.

**Note**

Source: Project Overview.docx, Edit File, images 32–33.

#### TC-PROJECT-OVERVIEW-194 — Verify updating file Name and Description persists

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Editable web fixture; Name AI\_QA\_TEST\_Updated; multiline description.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Edit Details, change Name and Description, and Save.
4. Refresh Overview, find the renamed file, and reopen Edit Details.

**Expected Results**

1. The name and description changes persist.
2. The file ID, original content, and file type remain unchanged.

**Note**

Source: Project Overview.docx, Edit File, images 32–33.

#### TC-PROJECT-OVERVIEW-195 — Verify clearing File Name shows the documented required error

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Editable web file.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Edit Details and clear File Name.
4. Move focus away.

**Expected Results**

1. File Name is required. is displayed.
2. Save is disabled.

**Note**

Source: Project Overview.docx, Edit File, images 32–33.

#### TC-PROJECT-OVERVIEW-196 — Verify correcting empty File Name re-enables Save

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Editable web file.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Clear Name and trigger required validation.
4. Enter AI\_QA\_TEST\_Corrected.

**Expected Results**

1. The required message clears.
2. Save becomes available for the valid changed name.

**Note**

Source: Project Overview.docx, Edit File, images 32–33.

#### TC-PROJECT-OVERVIEW-197 — Verify editing Location to No Location

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Editable file; prepared No Location fixture.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Edit Details.
4. Select No Location.
5. Save, refresh, and reopen details.

**Expected Results**

1. The saved file uses No Location.
2. Location data matches the selected mode without retaining stale coordinates from another mode.

**Note**

Source: Project Overview.docx, Edit File, images 32–33.

#### TC-PROJECT-OVERVIEW-198 — Verify editing Location to Custom Location

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Editable file; prepared valid custom address/coordinates fixture.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Edit Details.
4. Select Custom Location and enter/select a valid custom location.
5. Save, refresh, and reopen details.

**Expected Results**

1. The saved file uses Custom Location.
2. Location data matches the selected mode without retaining stale coordinates from another mode.

**Note**

Source: Project Overview.docx, Edit File, images 32–33.

#### TC-PROJECT-OVERVIEW-199 — Verify editing Location to Current Location

**Priority:** High

**Automation Suitability:** Partial

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Editable file; prepared granted geolocation with known position fixture.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Edit Details.
4. Select Current Location.
5. Save, refresh, and reopen details.

**Expected Results**

1. The saved file uses Current Location.
2. Location data matches the selected mode without retaining stale coordinates from another mode.

**Note**

Source: Project Overview.docx, Edit File, images 32–33. Requires controlled geolocation and approved accuracy tolerance.

#### TC-PROJECT-OVERVIEW-200 — Verify Cancel discards pending file detail changes

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Editable fixture with known original fields.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Change Name, Description and Location, then click Cancel.
4. Reopen details.

**Expected Results**

1. Original values remain.
2. The canceled values are not saved.

**Note**

Source: Project Overview.docx, Edit File, images 32–33.

### Collects Widget

#### TC-PROJECT-OVERVIEW-201 — Verify Collects widget shows only the selected Project Collects

**Priority:** Critical

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Photo, Audio and Video fixtures in A; matching media in B.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Inspect all A Collect tiles, scrolling through the list.
4. Compare exact IDs with the prepared fixtures.

**Expected Results**

1. Every eligible A fixture is accessible.
2. B-only Collects are absent.

**Note**

Source: Project Overview.docx, Collect section, images 35–40.

#### TC-PROJECT-OVERVIEW-202 — Verify completed Collects are newest first

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Three completed Collects with different creation times; no live stream.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Inspect their order from top to bottom.

**Expected Results**

1. Newest creation time comes first, then intermediate and oldest.
2. The timestamp on each tile matches its own creation time.

**Note**

Source: Project Overview.docx, Collect section, images 35–40.

#### TC-PROJECT-OVERVIEW-203 — Verify Collects initial four-tile layout and internal scrolling

**Priority:** Medium

**Automation Suitability:** Yes

**Auto:** 

**Tag:** 

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. At least seven completed Collect fixtures at the source desktop viewport.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Inspect the initial visible tiles.
4. Scroll inside Collects to reach the remaining fixtures.

**Expected Results**

1. Four tiles are initially presented as shown in the source layout.
2. Remaining Collects can be reached by internal scrolling.
3. No duplicate or missing tile is introduced.

**Note**

Source: Project Overview.docx, Collect section, images 35–40. Use the source-supported desktop layout; behavior at other viewport sizes is not specified.

#### TC-PROJECT-OVERVIEW-204 — Verify SOS Collect displays the SOS indicator

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. A known Collect generated by the prepared device SOS workflow; ordinary control.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Locate both Collect tiles.

**Expected Results**

1. The SOS Collect displays SOS.
2. The ordinary control does not incorrectly receive the SOS label.

**Note**

Source: Project Overview.docx, Collect section, images 35–40.

#### TC-PROJECT-OVERVIEW-205 — Verify completed Collect hover reveals Quick Actions

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Completed media fixture in A.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Hover the tile and open Quick Actions.

**Expected Results**

1. Share Live Link, Download and Delete are available as shown.
2. Actions target that tile.

**Note**

Source: Project Overview.docx, Collect section, images 35–40.

#### TC-PROJECT-OVERVIEW-206 — Verify completed Collect Download returns its full media

**Priority:** Critical

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Completed Audio or Video with known expected media length/content.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Use tile Quick Actions \> Download.
4. Open and inspect the downloaded media.

**Expected Results**

1. The downloaded file is the selected Collect.
2. The expected media content is complete and playable.

**Note**

Source: Project Overview.docx, Collect section, images 35–40. Additional regression derived from the displayed Download action.

#### TC-PROJECT-OVERVIEW-207 — Verify deleting a completed Collect preserves other tiles

**Priority:** Critical

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Disposable completed Collect A1 and control A2.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Start Delete on A1 and complete the product confirmation.
4. Refresh Overview and inspect A1 and A2.

**Expected Results**

1. A1 is removed.
2. A2 remains.
3. The widget no longer exposes stale actions for A1.

**Note**

Source: Project Overview.docx, Collect section, images 35–40. The document shows Delete but does not specify the Collect-specific confirmation wording; do not reuse File confirmation text without observation.

#### TC-PROJECT-OVERVIEW-208 — Verify canceling Collect deletion leaves media intact

**Priority:** High

**Automation Suitability:** Partial

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Disposable completed Collect in A.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Start Delete and cancel its confirmation if presented.
4. Refresh and inspect the tile and its playback.

**Expected Results**

1. The canceled Collect remains available and playable.

**Note**

Source: Project Overview.docx, Collect section, images 35–40. Confirm the existing Collect delete confirmation flow before automating Cancel.

### Live Collect Lifecycle

#### TC-PROJECT-OVERVIEW-209 — Verify live Audio appears first and announces its start

**Priority:** Critical

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Prepared synthetic device belonging to A; completed Collects already displayed.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Start a permitted live Audio Collect from the prepared device.
4. Observe the widget without refreshing.

**Expected Results**

1. The live tile appears at the beginning of Collects.
2. Live is displayed and a start snackbar identifies the source device.
3. The existing completed Collects remain accessible.

**Note**

Source: Project Overview.docx, Live Collects, images 36–39.

#### TC-PROJECT-OVERVIEW-210 — Verify live Audio supports mute and unmute

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Active Audio stream; Video fixture includes audio.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Use the live tile sound control to mute, then unmute.
4. Inspect audio behavior and icon state.

**Expected Results**

1. Mute suppresses stream audio and updates its icon.
2. Unmute restores audio while the stream is active.
3. Unsupported completed-media actions such as Download and Delete are not available on the live tile.

**Note**

Source: Project Overview.docx, Live Collects, images 36–39. The source says live tiles only allow mute/unmute; device name and Share Live Link are available in the expanded live view.

#### TC-PROJECT-OVERVIEW-211 — Verify opening live Audio shows its device and sharing control

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Active Audio from AI\_QA\_TEST\_Device\_A.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Click the live tile.

**Expected Results**

1. The expanded view displays AI\_QA\_TEST\_Device\_A.
2. A Share Live Link control is available.
3. The view still represents the selected live stream.

**Note**

Source: Project Overview.docx, Live Collects, images 36–39.

#### TC-PROJECT-OVERVIEW-212 — Verify Audio stream interruption displays connectivity feedback

**Priority:** Critical

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Active synthetic Audio stream; approved device network interruption procedure.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Interrupt the source device network while the stream is active.
4. Wait for connectivity loss to be detected.

**Expected Results**

1. The tile displays Device has lost connectivity. Stream is temporarily unavailable.
2. The disconnected stream does not appear to keep playing stale frames as current live content.

**Note**

Source: Project Overview.docx, Live Collects, images 36–39.

#### TC-PROJECT-OVERVIEW-213 — Verify Audio stream resumes after connectivity returns

**Priority:** Critical

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Interrupted Audio stream that remains active on the source device.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Restore the source network.
4. Wait for the stream to reconnect and observe Overview.

**Expected Results**

1. The stream continues showing live media.
2. The temporary connectivity message clears.
3. The source device and Collect identity remain correct.

**Note**

Source: Project Overview.docx, Live Collects, images 36–39.

#### TC-PROJECT-OVERVIEW-214 — Verify ending Audio stream displays stop feedback

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Active synthetic Audio stream.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. End the stream through the supported source control.
4. Observe the live tile and snackbar.

**Expected Results**

1. The tile displays Stream has been stopped.
2. The stop snackbar identifies the device/media.
3. Stopped media is not presented as actively streaming.

**Note**

Source: Project Overview.docx, Live Collects, images 36–39. The screenshot retains a Live badge during its stopped placeholder; permanent tile replacement/retention after stop requires the applicable retention rules.

#### TC-PROJECT-OVERVIEW-215 — Verify live Video appears first and announces its start

**Priority:** Critical

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Prepared synthetic device belonging to A; completed Collects already displayed.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Start a permitted live Video Collect from the prepared device.
4. Observe the widget without refreshing.

**Expected Results**

1. The live tile appears at the beginning of Collects.
2. Live is displayed and a start snackbar identifies the source device.
3. The existing completed Collects remain accessible.

**Note**

Source: Project Overview.docx, Live Collects, images 36–39.

#### TC-PROJECT-OVERVIEW-216 — Verify live Video supports mute and unmute

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Active Video stream; Video fixture includes audio.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Use the live tile sound control to mute, then unmute.
4. Inspect audio behavior and icon state.

**Expected Results**

1. Mute suppresses stream audio and updates its icon.
2. Unmute restores audio while the stream is active.
3. Unsupported completed-media actions such as Download and Delete are not available on the live tile.

**Note**

Source: Project Overview.docx, Live Collects, images 36–39. The source says live tiles only allow mute/unmute; device name and Share Live Link are available in the expanded live view.

#### TC-PROJECT-OVERVIEW-217 — Verify opening live Video shows its device and sharing control

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Active Video from AI\_QA\_TEST\_Device\_A.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Click the live tile.

**Expected Results**

1. The expanded view displays AI\_QA\_TEST\_Device\_A.
2. A Share Live Link control is available.
3. The view still represents the selected live stream.

**Note**

Source: Project Overview.docx, Live Collects, images 36–39.

#### TC-PROJECT-OVERVIEW-218 — Verify Video stream interruption displays connectivity feedback

**Priority:** Critical

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Active synthetic Video stream; approved device network interruption procedure.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Interrupt the source device network while the stream is active.
4. Wait for connectivity loss to be detected.

**Expected Results**

1. The tile displays Device has lost connectivity. Stream is temporarily unavailable.
2. The disconnected stream does not appear to keep playing stale frames as current live content.

**Note**

Source: Project Overview.docx, Live Collects, images 36–39.

#### TC-PROJECT-OVERVIEW-219 — Verify Video stream resumes after connectivity returns

**Priority:** Critical

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Interrupted Video stream that remains active on the source device.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Restore the source network.
4. Wait for the stream to reconnect and observe Overview.

**Expected Results**

1. The stream continues showing live media.
2. The temporary connectivity message clears.
3. The source device and Collect identity remain correct.

**Note**

Source: Project Overview.docx, Live Collects, images 36–39.

#### TC-PROJECT-OVERVIEW-220 — Verify ending Video stream displays stop feedback

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Active synthetic Video stream.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. End the stream through the supported source control.
4. Observe the live tile and snackbar.

**Expected Results**

1. The tile displays Stream has been stopped.
2. The stop snackbar identifies the device/media.
3. Stopped media is not presented as actively streaming.

**Note**

Source: Project Overview.docx, Live Collects, images 36–39. The screenshot retains a Live badge during its stopped placeholder; permanent tile replacement/retention after stop requires the applicable retention rules.

### Live Link Recipients

#### TC-PROJECT-OVERVIEW-221 — Verify Share Live Link opens the documented recipient form

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Use only controlled QA recipients: an owned QA mailbox, a controlled SMS test number, AI\_QA\_TEST\_User\_A and AI\_QA\_TEST\_Group\_A. Record target Collect ID. No production recipient is used. Fresh dialog.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Share Live Link for the known Project A Collect.
4. Inspect fields, tabs, and actions.

**Expected Results**

1. Recipients, Permissions, and Preview are displayed.
2. Mobile Number with country code, Email Address, User or AD Group, Recipients, and Include Map are displayed.
3. Cancel and Share are available; Share is disabled with no committed recipients.

**Note**

Source: Project Overview.docx, Share Live Link, images 40–53.

#### TC-PROJECT-OVERVIEW-222 — Verify empty Recipients blocks Share and Permissions

**Priority:** Critical

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Use only controlled QA recipients: an owned QA mailbox, a controlled SMS test number, AI\_QA\_TEST\_User\_A and AI\_QA\_TEST\_Group\_A. Record target Collect ID. No production recipient is used. No recipient chips.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Share Live Link for the known Project A Collect.
4. Enter no recipient.
5. Inspect Share and attempt to open Permissions.

**Expected Results**

1. Share is disabled.
2. Permissions cannot be entered without at least one committed recipient.
3. Uncommitted text is not counted as a recipient.

**Note**

Source: Project Overview.docx, Share Live Link, images 40–53.

#### TC-PROJECT-OVERVIEW-223 — Verify selecting a workspace User adds its recipient chip

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Use only controlled QA recipients: an owned QA mailbox, a controlled SMS test number, AI\_QA\_TEST\_User\_A and AI\_QA\_TEST\_Group\_A. Record target Collect ID. No production recipient is used. Prepared AI\_QA\_TEST\_User\_A in the current workspace.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Share Live Link for the known Project A Collect.
4. Search its name in User or AD Group.
5. Select the matching User.

**Expected Results**

1. The correct workspace result can be selected.
2. A chip for that identity appears in Recipients.
3. Share and Permissions become available.

**Note**

Source: Project Overview.docx, Share Live Link, images 40–53.

#### TC-PROJECT-OVERVIEW-224 — Verify selecting a workspace AD Group adds its recipient chip

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Use only controlled QA recipients: an owned QA mailbox, a controlled SMS test number, AI\_QA\_TEST\_User\_A and AI\_QA\_TEST\_Group\_A. Record target Collect ID. No production recipient is used. Prepared AI\_QA\_TEST\_Group\_A in the current workspace.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Share Live Link for the known Project A Collect.
4. Search its name in User or AD Group.
5. Select the matching AD Group.

**Expected Results**

1. The correct workspace result can be selected.
2. A chip for that identity appears in Recipients.
3. Share and Permissions become available.

**Note**

Source: Project Overview.docx, Share Live Link, images 40–53.

#### TC-PROJECT-OVERVIEW-225 — Verify User or AD Group search stays within the current workspace

**Priority:** Critical

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Use only controlled QA recipients: an owned QA mailbox, a controlled SMS test number, AI\_QA\_TEST\_User\_A and AI\_QA\_TEST\_Group\_A. Record target Collect ID. No production recipient is used. Prepared eligible identities in A workspace and an other-workspace-only identity.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Share Live Link for the known Project A Collect.
4. Search for current-workspace fixtures, then the other-workspace-only name.

**Expected Results**

1. Eligible current-workspace Users and AD Groups can be found.
2. The other-workspace-only identity cannot be added through the result list.

**Note**

Source: Project Overview.docx, Share Live Link, images 40–53. The source says all workspace Users/AD Groups; use an admin fixture to avoid unspecified restricted-user trimming.

#### TC-PROJECT-OVERVIEW-226 — Verify unknown User or AD Group shows validation

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Use only controlled QA recipients: an owned QA mailbox, a controlled SMS test number, AI\_QA\_TEST\_User\_A and AI\_QA\_TEST\_Group\_A. Record target Collect ID. No production recipient is used. Query AI\_QA\_TEST\_UNKNOWN\_PERSON\_\<run ID\>.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Share Live Link for the known Project A Collect.
4. Enter the unmatched identity and move focus away.

**Expected Results**

1. The message reads The User Or AD Group does not exist.
2. No recipient chip is created for the unknown text.
3. Share remains disabled if there are no other recipients.

**Note**

Source: Project Overview.docx, Share Live Link, images 40–53.

#### TC-PROJECT-OVERVIEW-227 — Verify one valid email is committed on Enter

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Use only controlled QA recipients: an owned QA mailbox, a controlled SMS test number, AI\_QA\_TEST\_User\_A and AI\_QA\_TEST\_Group\_A. Record target Collect ID. No production recipient is used. One controlled valid QA email.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Share Live Link for the known Project A Collect.
4. Enter the prepared valid email.
5. Press Enter.

**Expected Results**

1. The email appears as a committed Recipients chip.
2. Share is enabled with the valid recipient.

**Note**

Source: Project Overview.docx, Share Live Link, images 40–53.

#### TC-PROJECT-OVERVIEW-228 — Verify one valid email is committed on blur

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Use only controlled QA recipients: an owned QA mailbox, a controlled SMS test number, AI\_QA\_TEST\_User\_A and AI\_QA\_TEST\_Group\_A. Record target Collect ID. No production recipient is used. One controlled valid QA email.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Share Live Link for the known Project A Collect.
4. Enter the prepared valid email.
5. Click outside the field.

**Expected Results**

1. The email appears as a committed Recipients chip.
2. Share is enabled with the valid recipient.

**Note**

Source: Project Overview.docx, Share Live Link, images 40–53.

#### TC-PROJECT-OVERVIEW-229 — Verify invalid email is rejected

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Use only controlled QA recipients: an owned QA mailbox, a controlled SMS test number, AI\_QA\_TEST\_User\_A and AI\_QA\_TEST\_Group\_A. Record target Collect ID. No production recipient is used. Invalid email AI\_QA\_TEST\_bad without @ and domain.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Share Live Link for the known Project A Collect.
4. Enter the invalid email and press Enter, then blur.

**Expected Results**

1. Invalid email address. is displayed.
2. The invalid address is not added to Recipients.
3. Share stays disabled when no valid recipient exists.

**Note**

Source: Project Overview.docx, Share Live Link, images 40–53.

#### TC-PROJECT-OVERVIEW-230 — Verify exactly ten comma-separated emails can be added at once

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Use only controlled QA recipients: an owned QA mailbox, a controlled SMS test number, AI\_QA\_TEST\_User\_A and AI\_QA\_TEST\_Group\_A. Record target Collect ID. No production recipient is used. Ten distinct owned QA mailbox aliases separated by commas.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Share Live Link for the known Project A Collect.
4. Enter the ten-email batch.
5. Press Enter or move focus outside.

**Expected Results**

1. All ten addresses appear as recipient chips.
2. No more-than-ten error is displayed.

**Note**

Source: Project Overview.docx, Share Live Link, images 40–53. Use controlled delivery aliases; do not send to generated unowned addresses.

#### TC-PROJECT-OVERVIEW-231 — Verify more than ten emails in one batch shows the limit error

**Priority:** High

**Automation Suitability:** Partial

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Use only controlled QA recipients: an owned QA mailbox, a controlled SMS test number, AI\_QA\_TEST\_User\_A and AI\_QA\_TEST\_Group\_A. Record target Collect ID. No production recipient is used. Eleven controlled distinct QA mailbox aliases.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Share Live Link for the known Project A Collect.
4. Enter the eleven-email batch and commit it.

**Expected Results**

1. The field shows You entered more than 10 email addresses.
2. No silent successful acceptance of an eleven-address batch occurs.

**Note**

Source: Project Overview.docx, Share Live Link, images 40–53. The document does not specify whether a rejected batch adds zero or up to ten addresses; record behavior and confirm before asserting all-or-nothing processing.

#### TC-PROJECT-OVERVIEW-232 — Verify removing the last recipient disables Share and Permissions

**Priority:** Critical

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Use only controlled QA recipients: an owned QA mailbox, a controlled SMS test number, AI\_QA\_TEST\_User\_A and AI\_QA\_TEST\_Group\_A. Record target Collect ID. No production recipient is used. One controlled committed recipient.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Share Live Link for the known Project A Collect.
4. Add one recipient chip.
5. Remove it through the chip remove control.

**Expected Results**

1. Recipients becomes empty.
2. Share is disabled again and Permissions is unavailable.

**Note**

Source: Project Overview.docx, Share Live Link, images 40–53.

#### TC-PROJECT-OVERVIEW-233 — Verify recipients of different supported types can coexist

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Use only controlled QA recipients: an owned QA mailbox, a controlled SMS test number, AI\_QA\_TEST\_User\_A and AI\_QA\_TEST\_Group\_A. Record target Collect ID. No production recipient is used. Controlled User, AD Group, email, and valid mobile fixture.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Share Live Link for the known Project A Collect.
4. Add one recipient of each supported type.
5. Inspect the recipient chips.

**Expected Results**

1. All four identities are represented correctly.
2. Adding one type does not replace the other committed recipient types.

**Note**

Source: Project Overview.docx, Share Live Link, images 40–53.

#### TC-PROJECT-OVERVIEW-234 — Verify sharing directly from Recipients does not require visiting later steps

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Use only controlled QA recipients: an owned QA mailbox, a controlled SMS test number, AI\_QA\_TEST\_User\_A and AI\_QA\_TEST\_Group\_A. Record target Collect ID. No production recipient is used. One controlled recipient; valid prepared default Permissions and expiry.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Share Live Link for the known Project A Collect.
4. Commit the recipient.
5. Click Share without opening Permissions or Preview.

**Expected Results**

1. Sharing can complete and closes the dialog.
2. The created link targets the chosen Collect.

**Note**

Source: Project Overview.docx, Share Live Link, images 40–53. Sending must use controlled recipients; verify delivery/link through the available QA notification channel. If delivery cannot be observed, do not mark end-to-end delivery Pass.

#### TC-PROJECT-OVERVIEW-235 — Verify Cancel does not send the prepared live link

**Priority:** High

**Automation Suitability:** Partial

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Use only controlled QA recipients: an owned QA mailbox, a controlled SMS test number, AI\_QA\_TEST\_User\_A and AI\_QA\_TEST\_Group\_A. Record target Collect ID. No production recipient is used. Known baseline notification count for the controlled recipient.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Share Live Link for the known Project A Collect.
4. Add the controlled recipient, then click Cancel.
5. Inspect the controlled delivery channel within the normal verification window.

**Expected Results**

1. The dialog closes.
2. No notification or link is sent from the canceled form.

**Note**

Source: Project Overview.docx, Share Live Link, images 40–53. Requires observable controlled notification channel and an approved delivery timeout.

### Live Link SMS Validation

#### TC-PROJECT-OVERVIEW-236 — Verify Warning SMS validation on Enter

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Use only controlled QA recipients: an owned QA mailbox, a controlled SMS test number, AI\_QA\_TEST\_User\_A and AI\_QA\_TEST\_Group\_A. Record target Collect ID. No production recipient is used. Prepared workspace SMS validation Warning; controlled invalid-format input 222 with country code +1.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Share Live Link for the known Project A Collect.
4. Confirm the prepared SMS validation mode.
5. Enter 222 in Mobile Number.
6. Press Enter.
7. Inspect field feedback and Recipients.

**Expected Results**

1. A warning about the invalid mobile number is displayed.
2. The input can still be committed to Recipients.

**Note**

Source: Project Overview.docx, SMS validation, images 43–47. This case checks validation only; do not send a notification to the invalid-format fixture.

#### TC-PROJECT-OVERVIEW-237 — Verify Warning SMS validation on blur

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Use only controlled QA recipients: an owned QA mailbox, a controlled SMS test number, AI\_QA\_TEST\_User\_A and AI\_QA\_TEST\_Group\_A. Record target Collect ID. No production recipient is used. Prepared workspace SMS validation Warning; controlled invalid-format input 222 with country code +1.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Share Live Link for the known Project A Collect.
4. Confirm the prepared SMS validation mode.
5. Enter 222 in Mobile Number.
6. Click outside the field.
7. Inspect field feedback and Recipients.

**Expected Results**

1. A warning about the invalid mobile number is displayed.
2. The input can still be committed to Recipients.

**Note**

Source: Project Overview.docx, SMS validation, images 43–47. This case checks validation only; do not send a notification to the invalid-format fixture.

#### TC-PROJECT-OVERVIEW-238 — Verify Strict SMS validation on Enter

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Use only controlled QA recipients: an owned QA mailbox, a controlled SMS test number, AI\_QA\_TEST\_User\_A and AI\_QA\_TEST\_Group\_A. Record target Collect ID. No production recipient is used. Prepared workspace SMS validation Strict; controlled invalid-format input 222 with country code +1.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Share Live Link for the known Project A Collect.
4. Confirm the prepared SMS validation mode.
5. Enter 222 in Mobile Number.
6. Press Enter.
7. Inspect field feedback and Recipients.

**Expected Results**

1. An error about the invalid mobile number is displayed.
2. The input is not committed to Recipients.
3. Share stays disabled if there are no other valid recipients.

**Note**

Source: Project Overview.docx, SMS validation, images 43–47. This case checks validation only; do not send a notification to the invalid-format fixture.

#### TC-PROJECT-OVERVIEW-239 — Verify Strict SMS validation on blur

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Use only controlled QA recipients: an owned QA mailbox, a controlled SMS test number, AI\_QA\_TEST\_User\_A and AI\_QA\_TEST\_Group\_A. Record target Collect ID. No production recipient is used. Prepared workspace SMS validation Strict; controlled invalid-format input 222 with country code +1.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Share Live Link for the known Project A Collect.
4. Confirm the prepared SMS validation mode.
5. Enter 222 in Mobile Number.
6. Click outside the field.
7. Inspect field feedback and Recipients.

**Expected Results**

1. An error about the invalid mobile number is displayed.
2. The input is not committed to Recipients.
3. Share stays disabled if there are no other valid recipients.

**Note**

Source: Project Overview.docx, SMS validation, images 43–47. This case checks validation only; do not send a notification to the invalid-format fixture.

#### TC-PROJECT-OVERVIEW-240 — Verify Disabled SMS validation on Enter

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Use only controlled QA recipients: an owned QA mailbox, a controlled SMS test number, AI\_QA\_TEST\_User\_A and AI\_QA\_TEST\_Group\_A. Record target Collect ID. No production recipient is used. Prepared workspace SMS validation Disabled; controlled invalid-format input 222 with country code +1.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Share Live Link for the known Project A Collect.
4. Confirm the prepared SMS validation mode.
5. Enter 222 in Mobile Number.
6. Press Enter.
7. Inspect field feedback and Recipients.

**Expected Results**

1. No mobile-validation warning or error is shown.
2. The input is committed to Recipients.

**Note**

Source: Project Overview.docx, SMS validation, images 43–47. This case checks validation only; do not send a notification to the invalid-format fixture.

#### TC-PROJECT-OVERVIEW-241 — Verify Disabled SMS validation on blur

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Use only controlled QA recipients: an owned QA mailbox, a controlled SMS test number, AI\_QA\_TEST\_User\_A and AI\_QA\_TEST\_Group\_A. Record target Collect ID. No production recipient is used. Prepared workspace SMS validation Disabled; controlled invalid-format input 222 with country code +1.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Share Live Link for the known Project A Collect.
4. Confirm the prepared SMS validation mode.
5. Enter 222 in Mobile Number.
6. Click outside the field.
7. Inspect field feedback and Recipients.

**Expected Results**

1. No mobile-validation warning or error is shown.
2. The input is committed to Recipients.

**Note**

Source: Project Overview.docx, SMS validation, images 43–47. This case checks validation only; do not send a notification to the invalid-format fixture.

#### TC-PROJECT-OVERVIEW-242 — Verify Strict accepts a valid controlled mobile number

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Use only controlled QA recipients: an owned QA mailbox, a controlled SMS test number, AI\_QA\_TEST\_User\_A and AI\_QA\_TEST\_Group\_A. Record target Collect ID. No production recipient is used. SMS validation Strict; controlled valid mobile fixture matching its selected country code.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Share Live Link for the known Project A Collect.
4. Enter the valid controlled mobile and commit.

**Expected Results**

1. The number appears in Recipients.
2. The invalid-mobile error is absent.
3. Share is enabled with this valid recipient.

**Note**

Source: Project Overview.docx, SMS validation, images 43–47.

#### TC-PROJECT-OVERVIEW-243 — Verify landline classification follows Warning and Strict modes

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Use only controlled QA recipients: an owned QA mailbox, a controlled SMS test number, AI\_QA\_TEST\_User\_A and AI\_QA\_TEST\_Group\_A. Record target Collect ID. No production recipient is used. Prepared controlled number classified as landline; test Warning, then Strict.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Share Live Link for the known Project A Collect.
4. In Warning mode, enter and commit the landline fixture.
5. In a fresh dialog under Strict, repeat the same input.

**Expected Results**

1. Warning displays the documented invalid-mobile/type-is-landline warning and permits commitment.
2. Strict displays an error and prevents commitment.

**Note**

Source: Project Overview.docx, SMS validation, images 43–47. Use a known test fixture recognized by the configured phone validator, not an arbitrary real subscriber.

#### TC-PROJECT-OVERVIEW-244 — Verify ten comma-separated mobile numbers can be committed

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Use only controlled QA recipients: an owned QA mailbox, a controlled SMS test number, AI\_QA\_TEST\_User\_A and AI\_QA\_TEST\_Group\_A. Record target Collect ID. No production recipient is used. Ten controlled valid mobile fixtures and compatible country codes.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Share Live Link for the known Project A Collect.
4. Enter the ten-number comma-separated batch and commit.

**Expected Results**

1. Ten corresponding recipients are added.
2. No more-than-ten error is displayed.

**Note**

Source: Project Overview.docx, SMS validation, images 43–47.

#### TC-PROJECT-OVERVIEW-245 — Verify more than ten mobile numbers shows the limit error

**Priority:** High

**Automation Suitability:** Partial

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Use only controlled QA recipients: an owned QA mailbox, a controlled SMS test number, AI\_QA\_TEST\_User\_A and AI\_QA\_TEST\_Group\_A. Record target Collect ID. No production recipient is used. Eleven controlled valid mobile fixtures.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Share Live Link for the known Project A Collect.
4. Enter and commit the eleven-number batch.

**Expected Results**

1. The field shows You entered more than 10 mobile numbers.
2. An eleven-number batch is not silently treated as an unrestricted valid batch.

**Note**

Source: Project Overview.docx, SMS validation, images 43–47. All-or-nothing versus partial acceptance requires confirmation; this case asserts the documented limit feedback.

### Live Link Permissions and PIN

#### TC-PROJECT-OVERVIEW-246 — Verify Permissions offers Anyone and PIN access

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Use only controlled QA recipients: an owned QA mailbox, a controlled SMS test number, AI\_QA\_TEST\_User\_A and AI\_QA\_TEST\_Group\_A. Record target Collect ID. No production recipient is used. One committed controlled recipient.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Share Live Link for the known Project A Collect.
4. Commit one controlled recipient and open Permissions.
5. Inspect Who can view this live link?

**Expected Results**

1. Anyone with the live link and Only people with the PIN radio options are displayed.
2. Only one permission option can be selected.

**Note**

Source: Project Overview.docx, Permissions, images 48–50.

#### TC-PROJECT-OVERVIEW-247 — Verify Anyone link from email opens without a PIN

**Priority:** Critical

**Automation Suitability:** Partial

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Use only controlled QA recipients: an owned QA mailbox, a controlled SMS test number, AI\_QA\_TEST\_User\_A and AI\_QA\_TEST\_Group\_A. Record target Collect ID. No production recipient is used. Controlled email recipient; Collect with available content.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Share Live Link for the known Project A Collect.
4. Commit one controlled recipient and open Permissions.
5. Select Anyone with the live link and Share.
6. Open the delivered email link in a recipient context without a workspace login.

**Expected Results**

1. The intended Collect can be viewed without entering a PIN.
2. The shared view does not expose unrelated Project content.

**Note**

Source: Project Overview.docx, Permissions, images 48–50. Requires a controlled observable delivery channel and a separate recipient browser context.

#### TC-PROJECT-OVERVIEW-248 — Verify Anyone link from SMS opens without a PIN

**Priority:** Critical

**Automation Suitability:** Partial

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Use only controlled QA recipients: an owned QA mailbox, a controlled SMS test number, AI\_QA\_TEST\_User\_A and AI\_QA\_TEST\_Group\_A. Record target Collect ID. No production recipient is used. Controlled SMS recipient; Collect with available content.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Share Live Link for the known Project A Collect.
4. Commit one controlled recipient and open Permissions.
5. Select Anyone with the live link and Share.
6. Open the delivered SMS link in a recipient context without a workspace login.

**Expected Results**

1. The intended Collect can be viewed without entering a PIN.
2. The shared view does not expose unrelated Project content.

**Note**

Source: Project Overview.docx, Permissions, images 48–50. Requires a controlled observable delivery channel and a separate recipient browser context.

#### TC-PROJECT-OVERVIEW-249 — Verify choosing PIN displays its required numeric input

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Use only controlled QA recipients: an owned QA mailbox, a controlled SMS test number, AI\_QA\_TEST\_User\_A and AI\_QA\_TEST\_Group\_A. Record target Collect ID. No production recipient is used. Only people with the PIN.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Share Live Link for the known Project A Collect.
4. Commit one controlled recipient and open Permissions.
5. Select Only people with the PIN and inspect the input.

**Expected Results**

1. A PIN field appears with 4-digit PIN required.
2. Share is disabled while the PIN is blank.

**Note**

Source: Project Overview.docx, Permissions, images 48–50.

#### TC-PROJECT-OVERVIEW-250 — Verify invalid PIN 1 cannot authorize sharing

**Priority:** Critical

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Use only controlled QA recipients: an owned QA mailbox, a controlled SMS test number, AI\_QA\_TEST\_User\_A and AI\_QA\_TEST\_Group\_A. Record target Collect ID. No production recipient is used. PIN input 1.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Share Live Link for the known Project A Collect.
4. Commit one controlled recipient and open Permissions.
5. Select Only people with the PIN.
6. Enter 1 and inspect the accepted field value and Share.

**Expected Results**

1. The form does not accept an invalid PIN as a complete authorization value.
2. Share is enabled only if the actual stored field value consists of exactly four digits.

**Note**

Source: Project Overview.docx, Permissions, images 48–50. For overlength input, truncation to four digits is allowed; inspect the actual field value instead of assuming a five-character value was retained.

#### TC-PROJECT-OVERVIEW-251 — Verify invalid PIN 123 cannot authorize sharing

**Priority:** Critical

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Use only controlled QA recipients: an owned QA mailbox, a controlled SMS test number, AI\_QA\_TEST\_User\_A and AI\_QA\_TEST\_Group\_A. Record target Collect ID. No production recipient is used. PIN input 123.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Share Live Link for the known Project A Collect.
4. Commit one controlled recipient and open Permissions.
5. Select Only people with the PIN.
6. Enter 123 and inspect the accepted field value and Share.

**Expected Results**

1. The form does not accept an invalid PIN as a complete authorization value.
2. Share is enabled only if the actual stored field value consists of exactly four digits.

**Note**

Source: Project Overview.docx, Permissions, images 48–50. For overlength input, truncation to four digits is allowed; inspect the actual field value instead of assuming a five-character value was retained.

#### TC-PROJECT-OVERVIEW-252 — Verify invalid PIN 12345 cannot authorize sharing

**Priority:** Critical

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Use only controlled QA recipients: an owned QA mailbox, a controlled SMS test number, AI\_QA\_TEST\_User\_A and AI\_QA\_TEST\_Group\_A. Record target Collect ID. No production recipient is used. PIN input 12345.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Share Live Link for the known Project A Collect.
4. Commit one controlled recipient and open Permissions.
5. Select Only people with the PIN.
6. Enter 12345 and inspect the accepted field value and Share.

**Expected Results**

1. The form does not accept an invalid PIN as a complete authorization value.
2. Share is enabled only if the actual stored field value consists of exactly four digits.

**Note**

Source: Project Overview.docx, Permissions, images 48–50. For overlength input, truncation to four digits is allowed; inspect the actual field value instead of assuming a five-character value was retained.

#### TC-PROJECT-OVERVIEW-253 — Verify invalid PIN AB12 cannot authorize sharing

**Priority:** Critical

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Use only controlled QA recipients: an owned QA mailbox, a controlled SMS test number, AI\_QA\_TEST\_User\_A and AI\_QA\_TEST\_Group\_A. Record target Collect ID. No production recipient is used. PIN input AB12.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Share Live Link for the known Project A Collect.
4. Commit one controlled recipient and open Permissions.
5. Select Only people with the PIN.
6. Enter AB12 and inspect the accepted field value and Share.

**Expected Results**

1. The form does not accept an invalid PIN as a complete authorization value.
2. Share is enabled only if the actual stored field value consists of exactly four digits.

**Note**

Source: Project Overview.docx, Permissions, images 48–50. For overlength input, truncation to four digits is allowed; inspect the actual field value instead of assuming a five-character value was retained.

#### TC-PROJECT-OVERVIEW-254 — Verify four-digit PIN 1234 enables sharing

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Use only controlled QA recipients: an owned QA mailbox, a controlled SMS test number, AI\_QA\_TEST\_User\_A and AI\_QA\_TEST\_Group\_A. Record target Collect ID. No production recipient is used. PIN 1234.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Share Live Link for the known Project A Collect.
4. Commit one controlled recipient and open Permissions.
5. Select Only people with the PIN.
6. Enter 1234.

**Expected Results**

1. The four-digit PIN is accepted.
2. Share is enabled with a committed recipient and valid expiry.
3. Any leading zero is preserved.

**Note**

Source: Project Overview.docx, Permissions, images 48–50.

#### TC-PROJECT-OVERVIEW-255 — Verify four-digit PIN 0123 enables sharing

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Use only controlled QA recipients: an owned QA mailbox, a controlled SMS test number, AI\_QA\_TEST\_User\_A and AI\_QA\_TEST\_Group\_A. Record target Collect ID. No production recipient is used. PIN 0123.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Share Live Link for the known Project A Collect.
4. Commit one controlled recipient and open Permissions.
5. Select Only people with the PIN.
6. Enter 0123.

**Expected Results**

1. The four-digit PIN is accepted.
2. Share is enabled with a committed recipient and valid expiry.
3. Any leading zero is preserved.

**Note**

Source: Project Overview.docx, Permissions, images 48–50.

#### TC-PROJECT-OVERVIEW-256 — Verify removing one digit from a valid PIN disables Share

**Priority:** Critical

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Use only controlled QA recipients: an owned QA mailbox, a controlled SMS test number, AI\_QA\_TEST\_User\_A and AI\_QA\_TEST\_Group\_A. Record target Collect ID. No production recipient is used. Valid 1234 then 123.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Share Live Link for the known Project A Collect.
4. Commit one controlled recipient and open Permissions.
5. Choose PIN, enter 1234, then remove the final digit.

**Expected Results**

1. The field is incomplete and Share becomes disabled.

**Note**

Source: Project Overview.docx, Permissions, images 48–50.

#### TC-PROJECT-OVERVIEW-257 — Verify PIN link from email requires the correct PIN

**Priority:** Critical

**Automation Suitability:** Partial

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Use only controlled QA recipients: an owned QA mailbox, a controlled SMS test number, AI\_QA\_TEST\_User\_A and AI\_QA\_TEST\_Group\_A. Record target Collect ID. No production recipient is used. Controlled email recipient; PIN 1234.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Share Live Link for the known Project A Collect.
4. Commit one controlled recipient and open Permissions.
5. Choose PIN 1234 and Share.
6. Open the delivered email link in a separate recipient context.
7. Attempt to view before entering a PIN, then enter wrong PIN 9999, then correct PIN 1234.

**Expected Results**

1. Collect content is gated before a correct PIN is supplied.
2. Wrong PIN does not reveal the protected media.
3. Correct PIN allows access to the intended Collect.

**Note**

Source: Project Overview.docx, Permissions, images 48–50. Requires observable controlled delivery and a separate recipient context; wrong-PIN wording is not specified.

#### TC-PROJECT-OVERVIEW-258 — Verify PIN link from SMS requires the correct PIN

**Priority:** Critical

**Automation Suitability:** Partial

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Use only controlled QA recipients: an owned QA mailbox, a controlled SMS test number, AI\_QA\_TEST\_User\_A and AI\_QA\_TEST\_Group\_A. Record target Collect ID. No production recipient is used. Controlled SMS recipient; PIN 1234.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Share Live Link for the known Project A Collect.
4. Commit one controlled recipient and open Permissions.
5. Choose PIN 1234 and Share.
6. Open the delivered SMS link in a separate recipient context.
7. Attempt to view before entering a PIN, then enter wrong PIN 9999, then correct PIN 1234.

**Expected Results**

1. Collect content is gated before a correct PIN is supplied.
2. Wrong PIN does not reveal the protected media.
3. Correct PIN allows access to the intended Collect.

**Note**

Source: Project Overview.docx, Permissions, images 48–50. Requires observable controlled delivery and a separate recipient context; wrong-PIN wording is not specified.

#### TC-PROJECT-OVERVIEW-259 — Verify switching back to Anyone removes the incomplete PIN blocker

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Use only controlled QA recipients: an owned QA mailbox, a controlled SMS test number, AI\_QA\_TEST\_User\_A and AI\_QA\_TEST\_Group\_A. Record target Collect ID. No production recipient is used. One controlled recipient.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Share Live Link for the known Project A Collect.
4. Commit one controlled recipient and open Permissions.
5. Select PIN and enter only 123.
6. Switch to Anyone with the live link.

**Expected Results**

1. The incomplete hidden PIN no longer blocks the Anyone flow.
2. Share is available when other required data is valid.

**Note**

Source: Project Overview.docx, Permissions, images 48–50.

### Live Link Expiry and Preview

#### TC-PROJECT-OVERVIEW-260 — Verify expiry provides values one through thirty and the documented units

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Use only controlled QA recipients: an owned QA mailbox, a controlled SMS test number, AI\_QA\_TEST\_User\_A and AI\_QA\_TEST\_Group\_A. Record target Collect ID. No production recipient is used. Committed controlled recipient.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Share Live Link for the known Project A Collect.
4. Commit one controlled recipient and open Permissions.
5. Open the expiry numeric list and scroll through its options.
6. Open the unit list.

**Expected Results**

1. The numeric choices contain every integer from 1 through 30.
2. Minutes, Hours, and Days are available.

**Note**

Source: Project Overview.docx, Expiry and Preview, images 51–53.

#### TC-PROJECT-OVERVIEW-261 — Verify expiry selection 1 Minutes

**Priority:** Medium

**Automation Suitability:** Yes

**Auto:** 

**Tag:** 

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Use only controlled QA recipients: an owned QA mailbox, a controlled SMS test number, AI\_QA\_TEST\_User\_A and AI\_QA\_TEST\_Group\_A. Record target Collect ID. No production recipient is used. Expiry 1 Minutes.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Share Live Link for the known Project A Collect.
4. Commit one controlled recipient and open Permissions.
5. Select 1 and Minutes.
6. Leave and return to Permissions before sharing.

**Expected Results**

1. The selected expiry remains 1 Minutes.
2. The valid expiry does not block Share.

**Note**

Source: Project Overview.docx, Expiry and Preview, images 51–53.

#### TC-PROJECT-OVERVIEW-262 — Verify expiry selection 1 Hours

**Priority:** Medium

**Automation Suitability:** Yes

**Auto:** 

**Tag:** 

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Use only controlled QA recipients: an owned QA mailbox, a controlled SMS test number, AI\_QA\_TEST\_User\_A and AI\_QA\_TEST\_Group\_A. Record target Collect ID. No production recipient is used. Expiry 1 Hours.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Share Live Link for the known Project A Collect.
4. Commit one controlled recipient and open Permissions.
5. Select 1 and Hours.
6. Leave and return to Permissions before sharing.

**Expected Results**

1. The selected expiry remains 1 Hours.
2. The valid expiry does not block Share.

**Note**

Source: Project Overview.docx, Expiry and Preview, images 51–53.

#### TC-PROJECT-OVERVIEW-263 — Verify expiry selection 1 Days

**Priority:** Medium

**Automation Suitability:** Yes

**Auto:** 

**Tag:** 

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Use only controlled QA recipients: an owned QA mailbox, a controlled SMS test number, AI\_QA\_TEST\_User\_A and AI\_QA\_TEST\_Group\_A. Record target Collect ID. No production recipient is used. Expiry 1 Days.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Share Live Link for the known Project A Collect.
4. Commit one controlled recipient and open Permissions.
5. Select 1 and Days.
6. Leave and return to Permissions before sharing.

**Expected Results**

1. The selected expiry remains 1 Days.
2. The valid expiry does not block Share.

**Note**

Source: Project Overview.docx, Expiry and Preview, images 51–53.

#### TC-PROJECT-OVERVIEW-264 — Verify expiry selection 30 Minutes

**Priority:** Medium

**Automation Suitability:** Yes

**Auto:** 

**Tag:** 

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Use only controlled QA recipients: an owned QA mailbox, a controlled SMS test number, AI\_QA\_TEST\_User\_A and AI\_QA\_TEST\_Group\_A. Record target Collect ID. No production recipient is used. Expiry 30 Minutes.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Share Live Link for the known Project A Collect.
4. Commit one controlled recipient and open Permissions.
5. Select 30 and Minutes.
6. Leave and return to Permissions before sharing.

**Expected Results**

1. The selected expiry remains 30 Minutes.
2. The valid expiry does not block Share.

**Note**

Source: Project Overview.docx, Expiry and Preview, images 51–53.

#### TC-PROJECT-OVERVIEW-265 — Verify expiry selection 30 Hours

**Priority:** Medium

**Automation Suitability:** Yes

**Auto:** 

**Tag:** 

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Use only controlled QA recipients: an owned QA mailbox, a controlled SMS test number, AI\_QA\_TEST\_User\_A and AI\_QA\_TEST\_Group\_A. Record target Collect ID. No production recipient is used. Expiry 30 Hours.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Share Live Link for the known Project A Collect.
4. Commit one controlled recipient and open Permissions.
5. Select 30 and Hours.
6. Leave and return to Permissions before sharing.

**Expected Results**

1. The selected expiry remains 30 Hours.
2. The valid expiry does not block Share.

**Note**

Source: Project Overview.docx, Expiry and Preview, images 51–53.

#### TC-PROJECT-OVERVIEW-266 — Verify expiry selection 30 Days

**Priority:** Medium

**Automation Suitability:** Yes

**Auto:** 

**Tag:** 

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Use only controlled QA recipients: an owned QA mailbox, a controlled SMS test number, AI\_QA\_TEST\_User\_A and AI\_QA\_TEST\_Group\_A. Record target Collect ID. No production recipient is used. Expiry 30 Days.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Share Live Link for the known Project A Collect.
4. Commit one controlled recipient and open Permissions.
5. Select 30 and Days.
6. Leave and return to Permissions before sharing.

**Expected Results**

1. The selected expiry remains 30 Days.
2. The valid expiry does not block Share.

**Note**

Source: Project Overview.docx, Expiry and Preview, images 51–53.

#### TC-PROJECT-OVERVIEW-267 — Verify an expired link blocks Collect viewing

**Priority:** Critical

**Automation Suitability:** Partial

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Use only controlled QA recipients: an owned QA mailbox, a controlled SMS test number, AI\_QA\_TEST\_User\_A and AI\_QA\_TEST\_Group\_A. Record target Collect ID. No production recipient is used. Controlled recipient; expiry 1 Minute; record the server-acknowledged share time.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Share Live Link for the known Project A Collect.
4. Commit one controlled recipient and open Permissions.
5. Set Anyone and expiry 1 Minute, then Share.
6. Verify the delivered link works before expiry.
7. After expiry and the approved clock tolerance, reopen the same link.

**Expected Results**

1. The expired link cannot display the Collect content.
2. It shows the inactive/expired feedback; the source screenshot reads Live Link is no longer active.

**Note**

Source: Project Overview.docx, Expiry and Preview, images 51–53. Confirm which server timestamp starts expiry and allowable clock tolerance. No production clock manipulation.

#### TC-PROJECT-OVERVIEW-268 — Verify Preview displays the selected Collect before sharing

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Use only controlled QA recipients: an owned QA mailbox, a controlled SMS test number, AI\_QA\_TEST\_User\_A and AI\_QA\_TEST\_Group\_A. Record target Collect ID. No production recipient is used. Known Collect A1 and unrelated A2.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Share Live Link for the known Project A Collect.
4. Commit one controlled recipient and open Permissions.
5. Open Preview after supplying valid recipients/permissions.
6. Inspect displayed media.

**Expected Results**

1. The selected A1 media is shown.
2. A2 is not substituted.
3. The user can preview before final Share.

**Note**

Source: Project Overview.docx, Expiry and Preview, images 51–53.

#### TC-PROJECT-OVERVIEW-269 — Verify Back navigation retains valid share inputs

**Priority:** Medium

**Automation Suitability:** Yes

**Auto:** 

**Tag:** 

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Use only controlled QA recipients: an owned QA mailbox, a controlled SMS test number, AI\_QA\_TEST\_User\_A and AI\_QA\_TEST\_Group\_A. Record target Collect ID. No production recipient is used. One committed recipient; PIN 1234; expiry 7 Hours.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Share Live Link for the known Project A Collect.
4. Commit one controlled recipient and open Permissions.
5. Set PIN and expiry, then open Preview.
6. Use Back to return through Permissions to Recipients.
7. Revisit Permissions.

**Expected Results**

1. The committed recipients remain.
2. PIN permission and expiry selections remain associated with this share flow.

**Note**

Source: Project Overview.docx, Expiry and Preview, images 51–53. Additional wizard regression derived from the displayed Back control.

### Live Link Include Map

#### TC-PROJECT-OVERVIEW-270 — Verify shared email link includes the map

**Priority:** High

**Automation Suitability:** Partial

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Use only controlled QA recipients: an owned QA mailbox, a controlled SMS test number, AI\_QA\_TEST\_User\_A and AI\_QA\_TEST\_Group\_A. Record target Collect ID. No production recipient is used. Controlled email recipient; Include Map On; Collect with known permitted location.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Share Live Link for the known Project A Collect.
4. Add the controlled email recipient.
5. Set Include Map On and complete Share.
6. Open the delivered link in its recipient view.

**Expected Results**

1. The shared view includes the selected Collect and its map.
2. Unrelated Project locations are not exposed.

**Note**

Source: Project Overview.docx, Include Map section. Requires controlled delivery and recipient-view verification.

#### TC-PROJECT-OVERVIEW-271 — Verify shared email link excludes the map

**Priority:** High

**Automation Suitability:** Partial

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Use only controlled QA recipients: an owned QA mailbox, a controlled SMS test number, AI\_QA\_TEST\_User\_A and AI\_QA\_TEST\_Group\_A. Record target Collect ID. No production recipient is used. Controlled email recipient; Include Map Off; Collect with known permitted location.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open Share Live Link for the known Project A Collect.
4. Add the controlled email recipient.
5. Set Include Map Off and complete Share.
6. Open the delivered link in its recipient view.

**Expected Results**

1. The shared view shows the selected Collect without a map.

**Note**

Source: Project Overview.docx, Include Map section. Requires controlled delivery and recipient-view verification.

### Insights Alerts

#### TC-PROJECT-OVERVIEW-272 — Verify Insights has both chart types and time windows

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Project A with eligible alert history.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Scroll to Insights \> Alerts and inspect the controls.

**Expected Results**

1. Line Chart and Advanced Pie Chart selectors are available.
2. 3 Months and 12 Months selectors are available.

**Note**

Source: Project Overview.docx, Insights Alerts section, images 54–58.

#### TC-PROJECT-OVERVIEW-273 — Verify Line Chart renders for 3 Months

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Known eligible alert dataset covering 3 Months; expected condition totals precomputed from approved records.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Select Line Chart and 3 Months.
4. Wait for rendering and compare with the prepared aggregate.

**Expected Results**

1. The Line Chart uses the 3 Months dataset.
2. Condition counts correspond to eligible Project A alerts in that window.
3. There is no stale data from the previously selected chart or window.

**Note**

Source: Project Overview.docx, Insights Alerts section, images 54–58.

#### TC-PROJECT-OVERVIEW-274 — Verify Line Chart renders for 12 Months

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Known eligible alert dataset covering 12 Months; expected condition totals precomputed from approved records.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Select Line Chart and 12 Months.
4. Wait for rendering and compare with the prepared aggregate.

**Expected Results**

1. The Line Chart uses the 12 Months dataset.
2. Condition counts correspond to eligible Project A alerts in that window.
3. There is no stale data from the previously selected chart or window.

**Note**

Source: Project Overview.docx, Insights Alerts section, images 54–58.

#### TC-PROJECT-OVERVIEW-275 — Verify Advanced Pie Chart renders for 3 Months

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Known eligible alert dataset covering 3 Months; expected condition totals precomputed from approved records.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Select Advanced Pie Chart and 3 Months.
4. Wait for rendering and compare with the prepared aggregate.

**Expected Results**

1. The Advanced Pie Chart uses the 3 Months dataset.
2. Condition counts correspond to eligible Project A alerts in that window.
3. There is no stale data from the previously selected chart or window.

**Note**

Source: Project Overview.docx, Insights Alerts section, images 54–58.

#### TC-PROJECT-OVERVIEW-276 — Verify Advanced Pie Chart renders for 12 Months

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Known eligible alert dataset covering 12 Months; expected condition totals precomputed from approved records.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Select Advanced Pie Chart and 12 Months.
4. Wait for rendering and compare with the prepared aggregate.

**Expected Results**

1. The Advanced Pie Chart uses the 12 Months dataset.
2. Condition counts correspond to eligible Project A alerts in that window.
3. There is no stale data from the previously selected chart or window.

**Note**

Source: Project Overview.docx, Insights Alerts section, images 54–58.

#### TC-PROJECT-OVERVIEW-277 — Verify Insights excludes other Projects

**Priority:** Critical

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Same trigger condition used in A and B; distinct known counts in the selected period.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Select a time window and compare displayed counts with A records.
4. Switch chart type and repeat.

**Expected Results**

1. Only A eligible counts contribute to both charts.
2. B-only alerts do not increase the totals.

**Note**

Source: Project Overview.docx, Insights Alerts section, images 54–58.

#### TC-PROJECT-OVERVIEW-278 — Verify Device Specific rule alerts do not contribute to Insights

**Priority:** Critical

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. A has project-rule alerts plus Device Specific rule alerts of the same condition in the selected period.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Record expected counts excluding Device Specific rules.
4. Inspect Line and Pie charts.

**Expected Results**

1. Device Specific rule alert records are excluded.
2. Eligible project-rule counts remain.

**Note**

Source: Project Overview.docx, Insights Alerts section, images 54–58. Confirm the product rule metadata used to identify Device Specific; this is not a blanket exclusion of every alert associated with a device.

#### TC-PROJECT-OVERVIEW-279 — Verify legend entries use Trigger Condition

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Eligible conditions SOS, Missed Check-in, and Video Started (Stream and Record).

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Inspect legend and hover each series/segment.

**Expected Results**

1. Legend labels identify Trigger Condition.
2. The legend is not grouped by Rule Title or Device Name.
3. Series/segments map to their condition.

**Note**

Source: Project Overview.docx, Insights Alerts section, images 54–58.

#### TC-PROJECT-OVERVIEW-280 — Verify never-used conditions are absent from the legend

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. One condition used in eligible A alerts; a second condition never used in A.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Inspect the selected window and its legend.

**Expected Results**

1. The used condition appears.
2. The never-used condition does not appear merely because it exists in configuration.

**Note**

Source: Project Overview.docx, Insights Alerts section, images 54–58.

#### TC-PROJECT-OVERVIEW-281 — Verify previously used condition with zero counts in the selected period follows the approved rule

**Priority:** Medium

**Automation Suitability:** Partial

**Auto:** 

**Tag:** 

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Condition used historically in A but not in the selected period.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Confirm whether used means ever used or used within the current window.
4. Select the window and inspect its legend.

**Expected Results**

1. Legend inclusion follows the confirmed used-condition definition.

**Note**

Source: Project Overview.docx, Insights Alerts section, images 54–58. The document does not define whether zero-count historical conditions remain in the legend.

#### TC-PROJECT-OVERVIEW-282 — Verify the chart uses the documented twelve-color palette

**Priority:** Medium

**Automation Suitability:** Yes

**Auto:** 

**Tag:** 

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Twelve eligible conditions with nonzero counts in the selected window.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Inspect series/segments and legend colors for both chart types.

**Expected Results**

1. The chart uses the documented 12-color palette.
2. Each visible legend entry matches its series/segment color.
3. Palette mapping is consistent for the same rendered data.

**Note**

Source: Project Overview.docx, Insights Alerts section, images 54–58. Exact color values are not specified; compare with approved UI tokens or the reference screenshots.

#### TC-PROJECT-OVERVIEW-283 — Verify more than twelve conditions remain distinguishable under the approved palette rule

**Priority:** Medium

**Automation Suitability:** Partial

**Auto:** 

**Tag:** 

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Thirteen eligible trigger conditions.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Confirm the approved behavior when condition count exceeds 12 colors.
4. Inspect both chart types and their legends.

**Expected Results**

1. Every eligible condition remains represented.
2. Color reuse/grouping follows the approved policy.

**Note**

Source: Project Overview.docx, Insights Alerts section, images 54–58. The source defines 12 colors but no overflow mapping; confirm rather than assume unique colors for 13 conditions.

#### TC-PROJECT-OVERVIEW-284 — Verify Panther Insights only uses Alert Chime Fault or System

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. 360 Panther workspace with eligible history for its supported trigger conditions.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open a Panther Project Overview and inspect Insights legend for each chart type.

**Expected Results**

1. Only Alert, Chime, Fault, or System are used as Panther trigger conditions.
2. Only conditions actually used appear under the approved legend rule.

**Note**

Source: Project Overview.docx, Insights Alerts section, images 54–58. Requires a prepared Panther workspace.

#### TC-PROJECT-OVERVIEW-285 — Verify Plus Track Collect and Protect use their available trigger conditions

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Prepared workspace variants with eligible SOS, Missed Check-in, and Video Started (Stream and Record) history where supported.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Open each prepared variant Project and inspect Insights legend and counts.

**Expected Results**

1. Each variant reflects its supported used trigger conditions.
2. The Panther-only four-condition restriction is not incorrectly applied to these variants.

**Note**

Source: Project Overview.docx, Insights Alerts section, images 54–58. Prepare supported condition fixtures per variant; no unsupported condition is required to exist.

#### TC-PROJECT-OVERVIEW-286 — Verify three-month chart aggregates completed weeks on the documented Monday reporting cycle

**Priority:** Critical

**Automation Suitability:** Partial

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Reference week and approved timezone; known counts through the preceding Sunday; expected weekly aggregates.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Select 3 Months \> Line Chart.
4. Inspect the completed-week buckets and compare with the prepared Sunday cutoff.
5. Observe the Monday reporting update using approved fixtures or an approved QA schedule.

**Expected Results**

1. A completed week contributes through its Sunday cutoff.
2. The completed-week aggregate becomes reportable in the next Monday cycle.
3. Counts match eligible records for the completed week.

**Note**

Source: Project Overview.docx, Insights Alerts section, images 54–58. The screenshots label points with Sundays while prose says drawn Mondays. Confirm bucket label date, week start, timezone, and refresh schedule before automated exact-date assertions.

#### TC-PROJECT-OVERVIEW-287 — Verify current-week alerts are deferred to the next weekly report

**Priority:** High

**Automation Suitability:** Partial

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. One eligible alert created during the current incomplete week; completed-week control.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Select 3 Months before the next weekly reporting cycle.
4. Compare counts with and without the current-week fixture.
5. Observe the next completed-week reporting cycle through an approved fixture process.

**Expected Results**

1. The current incomplete-week alert is not added prematurely.
2. It contributes after its week completes and the following reporting cycle occurs.
3. The completed-week control remains counted.

**Note**

Source: Project Overview.docx, Insights Alerts section, images 54–58. Requires a controlled reporting-cycle fixture or a scheduled observation; do not mark Pass from static chart appearance.

#### TC-PROJECT-OVERVIEW-288 — Verify twelve-month view includes the previous twelve completed months

**Priority:** Critical

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Reference current month M; eligible history in M, M-1 through M-12, and M-13; known monthly counts.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Select 12 Months \> Line Chart.
4. Read all monthly buckets and compare each known count.

**Expected Results**

1. Buckets cover M-12 through M-1, excluding the current incomplete month M.
2. M-13 is outside the window.
3. Each completed month uses its own eligible Project Alert count.

**Note**

Source: Project Overview.docx, Insights Alerts section, images 54–58.

#### TC-PROJECT-OVERVIEW-289 — Verify alerts from the current month enter Insights after month completion

**Priority:** High

**Automation Suitability:** Partial

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Eligible current-month fixture and known previous-month control.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Inspect 12 Months in the current month.
4. Using an approved month-boundary fixture process, inspect after the month completes and its report is generated.

**Expected Results**

1. The incomplete current month is initially excluded.
2. After completion, that month enters the window and the oldest completed month drops out.

**Note**

Source: Project Overview.docx, Insights Alerts section, images 54–58. Month-boundary observation/fixture process is required; exact generation latency is not specified.

#### TC-PROJECT-OVERVIEW-290 — Verify three-month start boundary against the confirmed window definition

**Priority:** Medium

**Automation Suitability:** Partial

**Auto:** 

**Tag:** 

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Fixtures around the earliest weekly bucket: just before, on, and after the proposed start boundary.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Confirm whether 3 Months is rolling-calendar, complete-month, or a fixed count of weekly buckets.
4. Select 3 Months and compare boundary inclusion.

**Expected Results**

1. Only buckets in the confirmed three-month window contribute.

**Note**

Source: Project Overview.docx, Insights Alerts section, images 54–58. The source defines weekly reporting but not the exact three-month start calculation.

#### TC-PROJECT-OVERVIEW-291 — Verify Pie totals match eligible condition counts

**Priority:** Critical

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Known nonzero counts for multiple conditions in a completed reporting period.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Select the applicable window and Advanced Pie Chart.
4. Compare Total, condition counts, and percentages with the prepared aggregate.

**Expected Results**

1. Total equals the sum of included eligible condition counts.
2. Each condition count is accurate.
3. Percentages correspond to count/total using the approved rounding.

**Note**

Source: Project Overview.docx, Insights Alerts section, images 54–58. Exact decimal precision is not defined; allow only the approved rounding difference.

#### TC-PROJECT-OVERVIEW-292 — Verify Line and Pie represent the same selected dataset

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Known eligible dataset and one selected time window.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Record Line chart condition totals across the window.
4. Switch to Advanced Pie Chart without changing the time window.

**Expected Results**

1. Pie uses the same eligible condition dataset and total.
2. Changing visualization does not change Project scope or time selection.

**Note**

Source: Project Overview.docx, Insights Alerts section, images 54–58.

#### TC-PROJECT-OVERVIEW-293 — Verify chart hover identifies the correct condition bucket and count

**Priority:** Medium

**Automation Suitability:** Yes

**Auto:** 

**Tag:** 

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. At least two overlapping series with known different counts.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Hover each fixture point or segment and compare the tooltip.

**Expected Results**

1. The tooltip identifies the associated condition and accurate count.
2. Line tooltips correspond to the intended reporting bucket.

**Note**

Source: Project Overview.docx, Insights Alerts section, images 54–58. Additional regression derived from the reference tooltip/legend presentation.

#### TC-PROJECT-OVERVIEW-294 — Verify Insights remains independent of the fourteen-day alert widgets

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Eligible completed-period project-rule Alert older than 14 days but within the selected Insights window.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Confirm the fixture is absent from Info/Action Alerts because it is outside the current-date window.
4. Select the applicable Insights period and inspect its condition aggregate.

**Expected Results**

1. The old Alert does not appear in the 14-day alert widget.
2. It still contributes to Insights when its completed reporting period is in range.
3. The Overview alert widget cutoff is not incorrectly applied to analytics.

**Note**

Source: Project Overview.docx, Insights Alerts section, images 54–58.

### Requirement Clarifications

#### TC-PROJECT-OVERVIEW-295 — Confirm Action Alert status and time ordering precedence

**Priority:** Medium

**Automation Suitability:** Partial

**Auto:** 

**Tag:** 

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Mixed statuses with timestamps conflicting with status grouping.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Obtain BA confirmation of primary status-versus-time ordering.

**Expected Results**

1. The approved primary and secondary ordering are recorded before automating the mixed-status case.

**Note**

Source: Project Overview.docx, source conflicts and omissions. This complements, and does not replace, the timestamp-only and state-transition cases.

#### TC-PROJECT-OVERVIEW-296 — Confirm upload preview and Open in App handling for DOCX

**Priority:** Medium

**Automation Suitability:** Partial

**Auto:** 

**Tag:** 

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Genuine DOCX fixture.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Confirm upload support, preview behavior with online viewers On/Off, and Open in App visibility.

**Expected Results**

1. The three separate DOCX capabilities are explicitly documented.

**Note**

Source: Project Overview.docx, source conflicts and omissions. DOCX appears only in the viewer-Off note; do not silently infer it belongs to all file allowlists.

#### TC-PROJECT-OVERVIEW-297 — Confirm recipient batch handling after exceeding ten entries

**Priority:** Medium

**Automation Suitability:** Partial

**Auto:** 

**Tag:** 

**Test Data**

Use isolated AI\_QA\_TEST\_ fixtures and record exact IDs. Project B is a separate accessible control Project. Reset changed fixtures before each case. Eleven emails or eleven mobile numbers.

**Test Steps**

1. Sign in to the QA workspace with the permissions needed for this scenario.
2. Open Spaces \> Projects \> AI\_QA\_TEST\_Project\_A \> Overview and wait for the widgets to load.
3. Confirm whether the rejected batch adds none, adds a limited subset, or requires correction.

**Expected Results**

1. The approved recipient chips and Share state after limit errors are defined.

**Note**

Source: Project Overview.docx, source conflicts and omissions. The source specifies the errors but not partial-batch semantics.

### Favorite

#### TC-PROJECT-OVERVIEW-298 — Verify Project Overview quick actions displays Favorite for the current Project

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI_QA_TEST_ fixtures in the QA workspace. Sign in as a user permitted to view the target Project and use the action being tested. Record Project IDs and restore changed favorite states after each case. Project A is not favorited; Project A and Project B have distinct names and IDs.

**Test Steps**

1. Open Spaces > Projects > Project A > Overview.
2. Confirm the breadcrumb identifies Project A.
3. Open the three-dot menu in the page header.

**Expected Results**

1. Favorite appears with the outline star icon.
2. The action targets the currently opened Project A.

**Note**

Source: user-provided image.png and requested Project Overview additions. Favorite behavior follows the Project List reference, applied to the individual Project.

#### TC-PROJECT-OVERVIEW-299 — Verify Favorite adds the current Project to the top toolbar

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI_QA_TEST_ fixtures in the QA workspace. Sign in as a user permitted to view the target Project and use the action being tested. Record Project IDs and restore changed favorite states after each case. Project A is not favorited. Record existing toolbar shortcuts, including the Project List shortcut if present.

**Test Steps**

1. Open Project A > Overview and open the page-header three-dot menu.
2. Click Favorite.
3. Inspect the top favorites toolbar; open its overflow menu if the shortcut is not directly visible.

**Expected Results**

1. A shortcut identifying Project A is added to the favorites toolbar or its overflow.
2. Existing shortcuts remain available.
3. Project A Overview remains open and usable.

**Note**

Source: user-provided image.png and requested Project Overview additions. Favorite behavior follows the Project List reference, applied to the individual Project.

#### TC-PROJECT-OVERVIEW-300 — Verify Favorite changes to Unfavorite on Project Overview

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI_QA_TEST_ fixtures in the QA workspace. Sign in as a user permitted to view the target Project and use the action being tested. Record Project IDs and restore changed favorite states after each case. Project A has just been favorited from its Overview.

**Test Steps**

1. Open Project A > Overview.
2. Open the page-header three-dot menu.

**Expected Results**

1. The action reads Unfavorite with a filled star.
2. Favorite is not offered for the same Project in this state.

**Note**

Source: user-provided image.png and requested Project Overview additions. Favorite behavior follows the Project List reference, applied to the individual Project.

#### TC-PROJECT-OVERVIEW-301 — Verify the Project favorite opens the correct Project Overview from another page

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI_QA_TEST_ fixtures in the QA workspace. Sign in as a user permitted to view the target Project and use the action being tested. Record Project IDs and restore changed favorite states after each case. Project A is favorited; Project B is a separate accessible Project.

**Test Steps**

1. Navigate from Project A to Home.
2. Click the Project A shortcut in the favorites toolbar or its overflow.
3. Check the selected navigation item, breadcrumb, and Project ID.
4. Open Project B > Overview, then click the Project A favorite again.

**Expected Results**

1. Both shortcut clicks open Project A > Overview.
2. Overview is selected and the breadcrumb and Project ID identify Project A.
3. The destination is the individual Project A, not Project List or the previously visited Project B.

**Note**

Source: user-provided image.png and requested Project Overview additions. Favorite behavior follows the Project List reference, applied to the individual Project.

#### TC-PROJECT-OVERVIEW-302 — Verify Unfavorite removes only the current Project shortcut

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI_QA_TEST_ fixtures in the QA workspace. Sign in as a user permitted to view the target Project and use the action being tested. Record Project IDs and restore changed favorite states after each case. Project A and Project B are favorited; a Project List favorite also exists.

**Test Steps**

1. Open Project A > Overview.
2. Open the page-header menu and click Unfavorite.
3. Inspect the favorites toolbar and overflow.
4. Reopen the Project A page-header menu.

**Expected Results**

1. The Project A shortcut is removed.
2. Project B and Project List shortcuts remain available.
3. The Project A action changes back to Favorite.

**Note**

Source: user-provided image.png and requested Project Overview additions. Favorite behavior follows the Project List reference, applied to the individual Project.

#### TC-PROJECT-OVERVIEW-303 — Verify repeated Project Favorite toggles do not duplicate the shortcut

**Priority:** Medium

**Automation Suitability:** Yes

**Auto:** 

**Tag:** 

**Test Data**

Use isolated AI_QA_TEST_ fixtures in the QA workspace. Sign in as a user permitted to view the target Project and use the action being tested. Record Project IDs and restore changed favorite states after each case. Project A is initially not favorited.

**Test Steps**

1. Open Project A > Overview.
2. Use the page-header menu to Favorite Project A, then Unfavorite it, then Favorite it again.
3. Count Project A shortcuts across the visible toolbar and overflow.
4. Reopen the page-header menu.

**Expected Results**

1. Exactly one shortcut exists for Project A.
2. The page-header action shows Unfavorite.

**Note**

Source: user-provided image.png and requested Project Overview additions. Favorite behavior follows the Project List reference, applied to the individual Project.

#### TC-PROJECT-OVERVIEW-304 — Verify Project favorite persistence after refresh against the approved rule

**Priority:** Medium

**Automation Suitability:** Partial

**Auto:** 

**Tag:** 

**Test Data**

Use isolated AI_QA_TEST_ fixtures in the QA workspace. Sign in as a user permitted to view the target Project and use the action being tested. Record Project IDs and restore changed favorite states after each case. Project A is favorited by the current user. Obtain the approved favorite persistence rule before execution.

**Test Steps**

1. Open Project A > Overview and confirm it is favorited.
2. Refresh the browser and inspect the favorites toolbar, overflow, and page-header menu.
3. Compare the state with the approved persistence rule; if the shortcut is retained, navigate to Home and use it.

**Expected Results**

1. Favorite state after refresh matches the approved persistence rule.
2. The toolbar and page-header action are consistent.
3. Any retained Project A shortcut opens Project A > Overview.

**Note**

Source: user-provided image.png and requested Project Overview additions. Favorite behavior follows the Project List reference, applied to the individual Project. The screenshot does not establish persistence after refresh. Confirm this rule before automating, as in the Project List reference.


### Copy Project Password

#### TC-PROJECT-OVERVIEW-305 — Verify Copy Project Password uses the configured Project singular label

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI_QA_TEST_ fixtures in the QA workspace. Sign in as a user permitted to view the target Project and use the action being tested. Record Project IDs and restore changed favorite states after each case. Project A has a saved password. Source configuration: Project singular label = Project 1.

**Test Steps**

1. Open Project A > Overview.
2. Open the page-header three-dot menu.
3. Inspect the copy-password action.

**Expected Results**

1. The source configuration displays Copy Project 1 Password.
2. For another configured Project singular label, the action uses Copy [Project singular] Password.
3. The action is available to the prepared authorized user.

**Note**

Source: user-provided image.png, Project Overview page-header menu.

#### TC-PROJECT-OVERVIEW-306 — Verify copied system-generated password matches the password in Project Details

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI_QA_TEST_ fixtures in the QA workspace. Sign in as a user permitted to view the target Project and use the action being tested. Record Project IDs and restore changed favorite states after each case. Project A uses System Generated password. The authorized user can reveal its saved password in Project > Settings > Details. Enable clipboard access in the QA browser.

**Test Steps**

1. Open Project A > Settings > Details and confirm the Project name and ID.
2. Locate the [Project singular] Password field; use the visibility control if necessary and read its actual saved value as expectedPassword.
3. Return to Project A > Overview and confirm the same Project ID.
4. Open the page-header menu and click Copy [Project singular] Password.
5. Read the clipboard or paste it into an isolated local test input, then compare it exactly with expectedPassword.
6. Clear the temporary clipboard/input after verification.

**Expected Results**

1. The clipboard contains exactly the saved password read from Project A Details.
2. Character case, digits, and length match without added spaces or line breaks.
3. The copied value is the actual password, not masking characters or the field label.

**Note**

Source: user-provided image.png and explicit requirement to obtain the expected password from Project Details. Use synthetic QA credentials; keep password values out of test logs and reports.

#### TC-PROJECT-OVERVIEW-307 — Verify copied custom password matches the password in Project Details

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI_QA_TEST_ fixtures in the QA workspace. Sign in as a user permitted to view the target Project and use the action being tested. Record Project IDs and restore changed favorite states after each case. Project A uses a valid saved Custom Password containing mixed case, digits, and supported special characters. The authorized user can reveal the password in Details. Enable clipboard access in the QA browser.

**Test Steps**

1. Open Project A > Settings > Details and confirm the Project ID.
2. Reveal and read the saved [Project singular] Password field as expectedPassword; use this saved field value as the comparison source.
3. Return to Project A > Overview.
4. Select Copy [Project singular] Password from the page-header menu.
5. Read the clipboard or paste into an isolated local test input and compare character for character with expectedPassword.
6. Clear the temporary clipboard/input after verification.

**Expected Results**

1. The copied value exactly matches the saved custom password shown in Project A Details.
2. Supported special characters and character case are preserved.

**Note**

Source: user request and image.png. Custom Password is an existing Project creation option. Use synthetic QA credentials; keep password values out of test logs and reports.

#### TC-PROJECT-OVERVIEW-308 — Verify Copy Password follows the current Project after switching Projects

**Priority:** Critical

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI_QA_TEST_ fixtures in the QA workspace. Sign in as a user permitted to view the target Project and use the action being tested. Record Project IDs and restore changed favorite states after each case. Project A and Project B have distinct saved passwords and IDs. The authorized user can reveal both passwords in Details. Enable clipboard access in the QA browser.

**Test Steps**

1. Open Project A > Settings > Details; confirm its ID and read the revealed saved password as expectedA.
2. Open Project B > Settings > Details; confirm its ID and read the revealed saved password as expectedB.
3. Open Project A > Overview, copy its password, and compare the clipboard with expectedA.
4. Open Project B > Overview, copy its password, and compare the clipboard with expectedB.
5. Return to Project A > Overview, copy again, and compare with expectedA.
6. Clear the temporary clipboard/input after verification.

**Expected Results**

1. Each copy returns the saved password of the Project currently identified by the Overview breadcrumb and ID.
2. Copying Project B replaces the previously copied Project A value.
3. Returning to Project A copies its own password again; no previous-Project password is reused.

**Note**

Source: user requirement that Copy Password returns the correct Project password, verified against Project Details. Additional regression for Project context. Use synthetic QA credentials; keep password values out of test logs and reports.

#### TC-PROJECT-OVERVIEW-309 — Verify Copy Password returns the actual password when the Details field is masked

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI_QA_TEST_ fixtures in the QA workspace. Sign in as a user permitted to view the target Project and use the action being tested. Record Project IDs and restore changed favorite states after each case. Project A has a saved password; the authorized user can toggle its visibility in Details. Enable clipboard access in the QA browser.

**Test Steps**

1. Open Project A > Settings > Details and confirm its ID.
2. Reveal the password and read the saved field value as expectedPassword.
3. Hide the password again using the visibility control and confirm the field is masked.
4. Return to Project A > Overview and click Copy [Project singular] Password.
5. Read the clipboard or paste into an isolated local test input and compare with expectedPassword.
6. Clear the temporary clipboard/input after verification.

**Expected Results**

1. The clipboard contains the actual saved password read from Project A Details.
2. Masking the Details field does not cause the copied value to be empty or replaced by masking characters.

**Note**

Source: image.png password visibility control and requested copy-to-Details comparison. Additional regression. Use synthetic QA credentials; keep password values out of test logs and reports.


### Live Map Display and Navigation

#### TC-PROJECT-OVERVIEW-310 — Verify Live Map displays the documented controls

**Priority:** Medium

**Automation Suitability:** Yes

**Auto:** 

**Tag:** 

**Test Data**

Use isolated AI_QA_TEST_ fixtures and a user with the permissions required by the scenario. Record fixture IDs and restore any modified settings. Project A is accessible and contains mapped fixtures.

**Test Steps**

1. Open Spaces > Projects > Project A > Overview in the QA workspace.
2. Open Project A > Overview and scroll to Live Map.
3. Inspect the title and map controls.

**Expected Results**

1. Live Map displays a map canvas, Share Live Link icon, search field, and zoom + and - controls.
2. The search placeholder reads Search by address or lat/lon.
3. The depicted layer and 3D controls are visible; their additional behavior is outside this update.

**Note**

Source: Project Overview(1).docx, Live Map, image 59.

#### TC-PROJECT-OVERVIEW-311 — Verify Live Map displays all eligible Project devices at their recorded locations

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI_QA_TEST_ fixtures and a user with the permissions required by the scenario. Record fixture IDs and restore any modified settings. Project A has three permitted devices with valid known coordinates in different map areas. Record IDs and coordinates.

**Test Steps**

1. Open Spaces > Projects > Project A > Overview in the QA workspace.
2. Open Project A > Overview > Live Map.
3. Pan and zoom as needed to inspect each prepared device location.
4. Compare each represented device with the fixture inventory.

**Expected Results**

1. Every prepared Project A device with valid location data is represented at its recorded location.
2. Devices outside the initial viewport can be found by navigating the map.

**Note**

Source: Project Overview(1).docx, Live Map, image 59.

#### TC-PROJECT-OVERVIEW-312 — Verify Live Map displays Project POI Geofence and Route elements

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI_QA_TEST_ fixtures and a user with the permissions required by the scenario. Record fixture IDs and restore any modified settings. Project A contains a named POI, Geofence, and Route with known saved geometry.

**Test Steps**

1. Open Spaces > Projects > Project A > Overview in the QA workspace.
2. Open Project A > Overview > Live Map.
3. Navigate to each prepared element location.
4. Compare the rendered POI position, Geofence area, and Route path with their saved geometry.

**Expected Results**

1. All three prepared map elements are represented.
2. The POI position, Geofence area, and Route path correspond to the correct saved elements.

**Note**

Source: Project Overview(1).docx, Live Map, images 59 and 61–63.

#### TC-PROJECT-OVERVIEW-313 — Verify Live Map does not include devices or elements belonging only to another Project

**Priority:** Critical

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI_QA_TEST_ fixtures and a user with the permissions required by the scenario. Record fixture IDs and restore any modified settings. Projects A and B have distinct device and map-element fixtures at known locations; no fixture is shared between the Projects.

**Test Steps**

1. Open Spaces > Projects > Project A > Overview in the QA workspace.
2. Open Project A > Overview > Live Map.
3. Inspect the locations of A fixtures and the known locations of B-only fixtures.
4. Click the available A markers to verify identity.

**Expected Results**

1. Project A fixtures are represented.
2. B-only devices and map elements are not exposed in Project A Live Map.

**Note**

Source: Project Overview(1).docx, Live Map Project context; additional scope regression.

#### TC-PROJECT-OVERVIEW-314 — Verify switching Projects updates Live Map content

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI_QA_TEST_ fixtures and a user with the permissions required by the scenario. Record fixture IDs and restore any modified settings. Projects A and B have distinct devices, POIs, Geofences, and Routes with known positions.

**Test Steps**

1. Open Spaces > Projects > Project A > Overview in the QA workspace.
2. Open A Overview and inspect Live Map fixtures.
3. Open B Overview and inspect Live Map fixtures.
4. Return to A Overview and inspect again.

**Expected Results**

1. The displayed fixtures match the currently opened Project at each step.
2. Previous-Project-only content is not retained after navigation.

**Note**

Source: Project Overview(1).docx, Live Map Project context; additional navigation regression.

#### TC-PROJECT-OVERVIEW-315 — Verify Live Map zoom in

**Priority:** Medium

**Automation Suitability:** Yes

**Auto:** 

**Tag:** 

**Test Data**

Use isolated AI_QA_TEST_ fixtures and a user with the permissions required by the scenario. Record fixture IDs and restore any modified settings. Start at an intermediate zoom level where the requested zoom is possible; one known device and one POI are present.

**Test Steps**

1. Open Spaces > Projects > Project A > Overview in the QA workspace.
2. Open Project A > Overview > Live Map and note the current extent.
3. Click the + control.
4. Inspect the new extent and fixture positions.

**Expected Results**

1. The map shows a smaller geographic area with more detail.
2. Device and element positions remain aligned to their geographic locations.

**Note**

Source: Project Overview(1).docx, Live Map, image 59.

#### TC-PROJECT-OVERVIEW-316 — Verify Live Map zoom out

**Priority:** Medium

**Automation Suitability:** Yes

**Auto:** 

**Tag:** 

**Test Data**

Use isolated AI_QA_TEST_ fixtures and a user with the permissions required by the scenario. Record fixture IDs and restore any modified settings. Start at an intermediate zoom level where the requested zoom is possible; one known device and one POI are present.

**Test Steps**

1. Open Spaces > Projects > Project A > Overview in the QA workspace.
2. Open Project A > Overview > Live Map and note the current extent.
3. Click the - control.
4. Inspect the new extent and fixture positions.

**Expected Results**

1. The map shows a larger geographic area with less detail.
2. Device and element positions remain aligned to their geographic locations.

**Note**

Source: Project Overview(1).docx, Live Map, image 59.


### Live Map Popups

#### TC-PROJECT-OVERVIEW-317 — Verify clicking a device opens its matching popup

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI_QA_TEST_ fixtures and a user with the permissions required by the scenario. Record fixture IDs and restore any modified settings. Device A1 has known name, coordinates, address, and supported telemetry values.

**Test Steps**

1. Open Spaces > Projects > Project A > Overview in the QA workspace.
2. Open Project A > Overview > Live Map.
3. Click Device A1.
4. Compare the popup with the prepared device record.

**Expected Results**

1. The popup identifies Device A1 and its location.
2. Displayed address, coordinates, location age, and available telemetry belong to Device A1.
3. The popup includes the depicted close control; values unsupported by the fixture are not required to be fabricated.

**Note**

Source: Project Overview(1).docx, Live Map, image 60.

#### TC-PROJECT-OVERVIEW-318 — Verify clicking a POI opens its matching popup

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI_QA_TEST_ fixtures and a user with the permissions required by the scenario. Record fixture IDs and restore any modified settings. Project A contains a permitted POI with a unique known name and geometry.

**Test Steps**

1. Open Spaces > Projects > Project A > Overview in the QA workspace.
2. Open Project A > Overview > Live Map.
3. Navigate to and click the prepared POI.
4. Compare the popup with the saved element.

**Expected Results**

1. The popup displays the POI name and its available address and coordinate information.
2. The popup belongs to the selected element and shows a close control.

**Note**

Source: Project Overview(1).docx, Live Map, image 61.

#### TC-PROJECT-OVERVIEW-319 — Verify clicking a Geofence opens its matching popup

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI_QA_TEST_ fixtures and a user with the permissions required by the scenario. Record fixture IDs and restore any modified settings. Project A contains a permitted Geofence with a unique known name and geometry.

**Test Steps**

1. Open Spaces > Projects > Project A > Overview in the QA workspace.
2. Open Project A > Overview > Live Map.
3. Navigate to and click the prepared Geofence.
4. Compare the popup with the saved element.

**Expected Results**

1. The popup displays the selected Geofence name.
2. The popup belongs to the selected element and shows a close control.

**Note**

Source: Project Overview(1).docx, Live Map, image 62.

#### TC-PROJECT-OVERVIEW-320 — Verify clicking a Route opens its matching popup

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI_QA_TEST_ fixtures and a user with the permissions required by the scenario. Record fixture IDs and restore any modified settings. Project A contains a permitted Route with a unique known name and geometry.

**Test Steps**

1. Open Spaces > Projects > Project A > Overview in the QA workspace.
2. Open Project A > Overview > Live Map.
3. Navigate to and click the prepared Route.
4. Compare the popup with the saved element.

**Expected Results**

1. The popup displays the selected Route name.
2. The popup belongs to the selected element and shows a close control.

**Note**

Source: Project Overview(1).docx, Live Map, image 63 The source prose says Router; the screenshot identifies a Route..

#### TC-PROJECT-OVERVIEW-321 — Verify closing a Live Map popup preserves its map item

**Priority:** Medium

**Automation Suitability:** Yes

**Auto:** 

**Tag:** 

**Test Data**

Use isolated AI_QA_TEST_ fixtures and a user with the permissions required by the scenario. Record fixture IDs and restore any modified settings. Run for a device, POI, Geofence, and Route in Project A.

**Test Steps**

1. Open Spaces > Projects > Project A > Overview in the QA workspace.
2. Open a popup for the fixture.
3. Click its X close control.
4. Click the same map item again.

**Expected Results**

1. The popup closes without removing the device or element.
2. The same map item can be opened again and shows its correct details.

**Note**

Source: Project Overview(1).docx, Live Map, images 60–63; additional close-control regression.

#### TC-PROJECT-OVERVIEW-322 — Verify Live Map popup details follow the selected item

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI_QA_TEST_ fixtures and a user with the permissions required by the scenario. Record fixture IDs and restore any modified settings. Project A contains two devices and POI, Geofence, and Route fixtures with distinct names.

**Test Steps**

1. Open Spaces > Projects > Project A > Overview in the QA workspace.
2. Open the first device popup.
3. Click the second device, then the POI, Geofence, and Route in sequence.
4. Check the popup opened for each selection.

**Expected Results**

1. Each newly opened popup identifies the item just selected.
2. Details from the previously selected item are not substituted.

**Note**

Source: Project Overview(1).docx, Live Map, images 60–63; additional selection regression.


### Live Map Search

#### TC-PROJECT-OVERVIEW-323 — Verify address search returns selectable matching results

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI_QA_TEST_ fixtures and a user with the permissions required by the scenario. Record fixture IDs and restore any modified settings. Map address lookup is configured. Use a known resolvable address; include the source example Hà Nội.

**Test Steps**

1. Open Spaces > Projects > Project A > Overview in the QA workspace.
2. Open Project A > Overview > Live Map.
3. Enter the address in Search by address or lat/lon.
4. Wait for results; submit with Enter if required by the control.
5. Inspect the result list.

**Expected Results**

1. Matching address results are displayed and can be selected.
2. The source accented-address example is accepted.

**Note**

Source: Project Overview(1).docx, Live Map, image 64.

#### TC-PROJECT-OVERVIEW-324 — Verify selecting an address zooms to it and places a location marker

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI_QA_TEST_ fixtures and a user with the permissions required by the scenario. Record fixture IDs and restore any modified settings. Use a known address with verified coordinates, away from the initial map center.

**Test Steps**

1. Open Spaces > Projects > Project A > Overview in the QA workspace.
2. Search for the prepared address in Live Map.
3. Select the matching result.
4. Inspect the map center, location marker, and search-location popup.

**Expected Results**

1. The map moves and zooms to the selected address.
2. A POI-style location marker identifies that location.
3. The shown location name/address and coordinates correspond to the selected result.

**Note**

Source: Project Overview(1).docx, Live Map, image 64. A search marker is not evidence of a newly saved Project POI..

#### TC-PROJECT-OVERVIEW-325 — Verify latitude and longitude search locates the entered position

**Priority:** Medium

**Automation Suitability:** Yes

**Auto:** 

**Tag:** 

**Test Data**

Use isolated AI_QA_TEST_ fixtures and a user with the permissions required by the scenario. Record fixture IDs and restore any modified settings. Use a valid latitude/longitude pair in a format accepted by the configured map provider.

**Test Steps**

1. Open Spaces > Projects > Project A > Overview in the QA workspace.
2. Open Project A > Overview > Live Map.
3. Enter the prepared coordinates into Search by address or lat/lon.
4. Select the matching location result or submit the coordinate query as supported.
5. Compare the resulting position with the input coordinates.

**Expected Results**

1. The map locates the entered coordinates and marks that position.
2. Latitude and longitude are not swapped.

**Note**

Source: Project Overview(1).docx, Live Map, image 59 search placeholder; test derived from the advertised lat/lon input.

#### TC-PROJECT-OVERVIEW-326 — Verify unmatched address search does not select an unrelated location

**Priority:** Medium

**Automation Suitability:** Yes

**Auto:** 

**Tag:** 

**Test Data**

Use isolated AI_QA_TEST_ fixtures and a user with the permissions required by the scenario. Record fixture IDs and restore any modified settings. Use a deliberately nonexistent address query with no results from the configured provider.

**Test Steps**

1. Open Spaces > Projects > Project A > Overview in the QA workspace.
2. Open Live Map and record the current view.
3. Enter the unmatched query and wait for the lookup to complete.
4. Inspect results and map selection.

**Expected Results**

1. No unrelated result is represented as a successful match.
2. The map does not place a new success marker at an arbitrary location.
3. Search remains usable for a subsequent valid query.

**Note**

Source: Project Overview(1).docx, Live Map search; additional negative regression. Exact no-result wording is not specified..

#### TC-PROJECT-OVERVIEW-327 — Verify clearing address search allows a new location search

**Priority:** Medium

**Automation Suitability:** Yes

**Auto:** 

**Tag:** 

**Test Data**

Use isolated AI_QA_TEST_ fixtures and a user with the permissions required by the scenario. Record fixture IDs and restore any modified settings. Prepare two distinct resolvable addresses.

**Test Steps**

1. Open Spaces > Projects > Project A > Overview in the QA workspace.
2. Search and select the first address.
3. Click X in the search input.
4. Enter and select the second address.

**Expected Results**

1. X clears the input query.
2. The second search returns its own results and selecting one focuses its matching location.

**Note**

Source: Project Overview(1).docx, Live Map, image 64; additional regression. Clearing the query does not imply a required map-center reset..


### Live Map Share Live Link

#### TC-PROJECT-OVERVIEW-328 — Verify Live Map Share Live Link opens the shared recipient workflow

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI_QA_TEST_ fixtures and a user with the permissions required by the scenario. Record fixture IDs and restore any modified settings. Project A has mapped data and the user has sharing permission.

**Test Steps**

1. Open Spaces > Projects > Project A > Overview in the QA workspace.
2. Open Project A > Overview > Live Map.
3. Click the chain-link button inside the map widget, not a device popup or Collect.
4. Inspect the opened sharing dialog.

**Expected Results**

1. The Share Live Link dialog opens from the Live Map context.
2. Recipients, Permissions, and Preview steps and supported recipient inputs follow the Collect sharing workflow.
3. The dialog is associated with Project A Live Map.

**Note**

Source: Project Overview(1).docx, Live Map share requirement, image 59; shared dialog reference TC-PROJECT-OVERVIEW-221. Include Map visibility/default for a map-origin link is not specified and is not asserted..

#### TC-PROJECT-OVERVIEW-329 — Verify Live Map sharing requires a committed recipient

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI_QA_TEST_ fixtures and a user with the permissions required by the scenario. Record fixture IDs and restore any modified settings. Open a fresh Live Map sharing dialog.

**Test Steps**

1. Open Spaces > Projects > Project A > Overview in the QA workspace.
2. Inspect Share and Permissions with no recipients.
3. Enter a valid email without committing it.
4. Commit the email with Enter, then remove its recipient chip.

**Expected Results**

1. Share and Permissions are unavailable while there are no committed recipients.
2. Committing a valid recipient enables the recipient prerequisite.
3. Removing the last recipient disables Share and Permissions again.

**Note**

Source: Project Overview(1).docx, Live Map share requirement; shared rules in cases 222 and 232.

#### TC-PROJECT-OVERVIEW-330 — Verify Live Map sharing accepts all supported recipient types

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI_QA_TEST_ fixtures and a user with the permissions required by the scenario. Record fixture IDs and restore any modified settings. Controlled QA email and mobile number; eligible QA User and AD Group in the current workspace; a known other-workspace-only identity.

**Test Steps**

1. Open Spaces > Projects > Project A > Overview in the QA workspace.
2. Open Live Map Share Live Link.
3. Commit the valid email and mobile number using Enter or blur.
4. Search for and select the eligible User and AD Group.
5. Search for the other-workspace-only identity.

**Expected Results**

1. All four supported recipient types can coexist as the correct committed recipients.
2. The other-workspace-only identity is not selectable as a current-workspace search result.

**Note**

Source: Project Overview(1).docx, Live Map share requirement; shared rules in cases 223–225, 227–228, 233 and 242.

#### TC-PROJECT-OVERVIEW-331 — Verify Live Map sharing rejects invalid email and unknown User or AD Group

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI_QA_TEST_ fixtures and a user with the permissions required by the scenario. Record fixture IDs and restore any modified settings. Run independently with an invalid email and an unknown User or AD Group; begin each run with no recipients.

**Test Steps**

1. Open Spaces > Projects > Project A > Overview in the QA workspace.
2. Open Live Map Share Live Link.
3. Attempt to commit the invalid email.
4. In a fresh dialog, search and attempt to add the unknown User or AD Group.

**Expected Results**

1. Invalid email shows Invalid email address. and is not committed.
2. Unknown identity shows The User Or AD Group does not exist. and is not committed.
3. Share remains disabled with no valid recipients.

**Note**

Source: Project Overview(1).docx, Live Map share requirement; shared rules in cases 226 and 229.

#### TC-PROJECT-OVERVIEW-332 — Verify Live Map sharing applies ten-recipient input batch limits

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI_QA_TEST_ fixtures and a user with the permissions required by the scenario. Record fixture IDs and restore any modified settings. Controlled QA sets of 10 and 11 unique valid emails, and 10 and 11 valid mobile numbers. Do not send these boundary-test inputs.

**Test Steps**

1. Open Spaces > Projects > Project A > Overview in the QA workspace.
2. Open a fresh Live Map share dialog for each email/mobile batch.
3. Commit ten comma-separated entries and inspect recipient chips.
4. In a fresh dialog, attempt eleven entries of the same type.

**Expected Results**

1. A batch of ten valid entries is accepted.
2. Eleven emails show You entered more than 10 email addresses.; eleven numbers show You entered more than 10 mobile numbers.
3. An eleven-entry batch is not silently accepted as an unrestricted valid batch.

**Note**

Source: Project Overview(1).docx, Live Map share requirement; shared rules in cases 230–231 and 244–245. Partial-batch semantics remain subject to existing clarification case 297..

#### TC-PROJECT-OVERVIEW-333 — Verify Live Map sharing follows configured SMS validation mode

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI_QA_TEST_ fixtures and a user with the permissions required by the scenario. Record fixture IDs and restore any modified settings. Isolated QA workspace; record original SMS validation setting. Use one valid controlled mobile number and one invalid number.

**Test Steps**

1. Open Spaces > Projects > Project A > Overview in the QA workspace.
2. For Warning, Strict, and Disabled, open a fresh Live Map sharing dialog under that setting.
3. Attempt to commit the invalid number using Enter, then repeat using blur.
4. In Strict mode, commit the valid controlled number.
5. Restore the original SMS validation setting.

**Expected Results**

1. Warning displays a warning but allows the invalid number to be committed.
2. Strict rejects the invalid number and leaves Share disabled if no valid recipients exist; the valid number is accepted.
3. Disabled adds the input without a mobile-validation warning.

**Note**

Source: Project Overview(1).docx, Live Map share requirement; shared rules in cases 236–242.

#### TC-PROJECT-OVERVIEW-334 — Verify canceling Live Map sharing sends no link

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI_QA_TEST_ fixtures and a user with the permissions required by the scenario. Record fixture IDs and restore any modified settings. Use a controlled QA recipient and observable notification inbox.

**Test Steps**

1. Open Spaces > Projects > Project A > Overview in the QA workspace.
2. Open Live Map Share Live Link and commit the QA recipient.
3. Click Cancel.
4. Inspect the dialog state and controlled notification inbox.

**Expected Results**

1. The dialog closes.
2. No link notification is sent by the canceled operation.

**Note**

Source: Project Overview(1).docx, Live Map share requirement; shared rule in case 235.

#### TC-PROJECT-OVERVIEW-335 — Verify Live Map can be shared directly from Recipients

**Priority:** High

**Automation Suitability:** Partial

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI_QA_TEST_ fixtures and a user with the permissions required by the scenario. Record fixture IDs and restore any modified settings. Use a controlled QA recipient. Project A contains recognizable mapped fixtures.

**Test Steps**

1. Open Spaces > Projects > Project A > Overview in the QA workspace.
2. Open Share Live Link from Project A Live Map.
3. Commit a valid recipient.
4. Click Share from Recipients without visiting Permissions or Preview.
5. Open the delivered link using the access conditions configured for it.

**Expected Results**

1. The share operation completes and closes the dialog.
2. The delivered link belongs to the selected Project A Live Map sharing operation.

**Note**

Source: Project Overview(1).docx, Live Map share requirement; shared direct-share rule in case 234.

#### TC-PROJECT-OVERVIEW-336 — Verify Live Map PIN input requires exactly four digits

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI_QA_TEST_ fixtures and a user with the permissions required by the scenario. Record fixture IDs and restore any modified settings. One valid committed QA recipient. Test blank, 1, 123, 12345, AB12, 1234, and 0123.

**Test Steps**

1. Open Spaces > Projects > Project A > Overview in the QA workspace.
2. Open Live Map Share Live Link > Permissions.
3. Select Only people with the PIN.
4. Test each prepared input independently, checking the actual field value and Share state.
5. From a valid four-digit PIN, remove one digit.
6. Switch to Anyone with the live link.

**Expected Results**

1. Only an actual field value consisting of exactly four digits satisfies PIN validation.
2. Blank or incomplete PIN blocks Share; nonnumeric or overlength input is rejected or constrained without accepting an invalid stored PIN.
3. Leading zero is retained for 0123.
4. Switching to Anyone removes the incomplete-PIN blocker when other required inputs are valid.

**Note**

Source: Project Overview(1).docx, Live Map share requirement; shared rules in cases 246 and 249–259.

#### TC-PROJECT-OVERVIEW-337 — Verify Anyone Live Map link opens the intended map from email and SMS

**Priority:** Critical

**Automation Suitability:** Partial

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI_QA_TEST_ fixtures and a user with the permissions required by the scenario. Record fixture IDs and restore any modified settings. Controlled QA email and mobile recipients; Project A has recognizable mapped fixtures; Project B has distinct unshared fixtures.

**Test Steps**

1. Open Spaces > Projects > Project A > Overview in the QA workspace.
2. Open Share Live Link from Project A Live Map.
3. Add the controlled recipients and choose Anyone with the live link.
4. Share and open each delivered link in a fresh recipient browser session.
5. Compare the target map with the Project A sharing context.

**Expected Results**

1. Each delivered link opens the intended shared map without a PIN prompt.
2. The link does not substitute a previously selected Collect or Project B map.
3. Unshared Project B-only content is not exposed.

**Note**

Source: Project Overview(1).docx, Live Map share requirement; shared Anyone rules in cases 247–248. Exact map-item inclusion options are not specified..

#### TC-PROJECT-OVERVIEW-338 — Verify PIN-protected Live Map link requires the correct PIN

**Priority:** Critical

**Automation Suitability:** Partial

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI_QA_TEST_ fixtures and a user with the permissions required by the scenario. Record fixture IDs and restore any modified settings. Controlled QA email and SMS recipients; valid PIN 0123; Project A has recognizable mapped fixtures.

**Test Steps**

1. Open Spaces > Projects > Project A > Overview in the QA workspace.
2. Create a Live Map share using Only people with the PIN and PIN 0123.
3. Open each delivered email/SMS link in a fresh recipient session.
4. Attempt access with no PIN and an incorrect PIN.
5. Enter the correct PIN.

**Expected Results**

1. Protected map content is not displayed before successful PIN validation.
2. An incorrect PIN does not reveal the map content.
3. The correct PIN, including its leading zero, grants access to the intended shared map.

**Note**

Source: Project Overview(1).docx, Live Map share requirement; shared PIN access rules in cases 257–258.

#### TC-PROJECT-OVERVIEW-339 — Verify Live Map link expiry choices and boundary selections

**Priority:** Medium

**Automation Suitability:** Yes

**Auto:** 

**Tag:** 

**Test Data**

Use isolated AI_QA_TEST_ fixtures and a user with the permissions required by the scenario. Record fixture IDs and restore any modified settings. One valid controlled recipient; open the Permissions step.

**Test Steps**

1. Open Spaces > Projects > Project A > Overview in the QA workspace.
2. Inspect expiry value and unit options.
3. Select 1 and 30 with each of Minutes, Hours, and Days.
4. Inspect each selection and whether valid expiry permits sharing.

**Expected Results**

1. Values 1 through 30 and units Minutes, Hours, and Days are available.
2. Each tested combination remains selected and does not block otherwise valid sharing.

**Note**

Source: Project Overview(1).docx, Live Map share requirement; shared rules in cases 260–266.

#### TC-PROJECT-OVERVIEW-340 — Verify an expired Live Map link blocks map access

**Priority:** Critical

**Automation Suitability:** Partial

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI_QA_TEST_ fixtures and a user with the permissions required by the scenario. Record fixture IDs and restore any modified settings. Controlled QA recipient; a one-minute Live Map link; record its creation time and applicable expiry. Use the approved timing tolerance.

**Test Steps**

1. Open Spaces > Projects > Project A > Overview in the QA workspace.
2. Create and deliver the one-minute Live Map link.
3. Verify access before expiry.
4. After expiry, open the link in a fresh recipient session.

**Expected Results**

1. The valid link permits access under its configured permission conditions.
2. After expiry, the link blocks shared map content and shows inactive/expired feedback.

**Note**

Source: Project Overview(1).docx, Live Map share requirement; shared expiry rule in case 267.

#### TC-PROJECT-OVERVIEW-341 — Verify Live Map preview and Back navigation retain the share context

**Priority:** High

**Automation Suitability:** Yes

**Auto:** 

**Tag:** @smoke

**Test Data**

Use isolated AI_QA_TEST_ fixtures and a user with the permissions required by the scenario. Record fixture IDs and restore any modified settings. Project A contains recognizable mapped fixtures; one committed QA recipient; PIN access and a valid expiry selected.

**Test Steps**

1. Open Spaces > Projects > Project A > Overview in the QA workspace.
2. Open Share Live Link from Project A Live Map and configure the prepared inputs.
3. Open Preview and inspect the proposed shared content.
4. Navigate back through Permissions and Recipients.

**Expected Results**

1. Preview represents the current Live Map share context, not a previously selected Collect or another Project.
2. Committed recipients, PIN permission, and expiry selections are retained.

**Note**

Source: Project Overview(1).docx, Live Map share requirement; shared workflow in cases 268–269. Exact Live Map preview layout is not defined..

