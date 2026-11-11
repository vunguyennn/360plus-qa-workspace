# UTC / time zone location sweep: Mountain Time (Alberta), results

| Field | Value |
|---|---|
| Date | 2026-11-10, 07:40 to 07:55 (UTC-6) = 13:40 to 13:55 UTC |
| Build | 5.0.0.1115 (Avatar > About) |
| Environment | https://qaweb360plus.360awareqa.com/, Chrome on Windows, browser zone Asia/Saigon |
| Account | ntranhoang.vu@gmail.com (Vu Nguyen Testing' User 23) |
| User zone | "(UTC-06:00) Mountain Time (Alberta)", set by the user before the run; DST toggle off and locked |
| Workspace default | "(UTC-06:00) Mountain Time (Alberta)", Respect Daylight Saving Time ON (read only, not changed) |
| Plan | UTC_Locations_Full_Test_Plan.md (46 locations); oracle IANA tzdata 2026e |
| Related | 163581 (Resolved), 163697 (Active, Reports Date Time column), 163741 (Active, Operational Log) |

## 1. Summary

**Recommendation for 163581: NOT READY.**

Two separate time-zone defects are still present:
1. **On screen (frontend):** report timestamps in every **summer / DST** period before 2026-11-01 are shown **1 hour behind**, with label UTC-7. This is the customer's symptom and the scope of 163697 (Active).
2. **In exports (backend, new finding):** export files use a **fixed UTC-6** for Alberta. Timestamps in every **winter** period before 2026-03-08 come out **1 hour ahead**; the example below also moves to the next day.

Result: for every date before November 2026 the screen and the export disagree by 1 hour. They match only from 2026-11-01 onward.

| Status | Count |
|---|---|
| PASS | 17 |
| FAIL | 7: C3, C5, C6, C7, C9 in 163697 scope; TZ-N1 exports (C14, also seen in C2); TZ-N2 Playback (candidate) |
| Not verifiable (time shown without offset, no reference instant) | 6 |
| NOT TESTED / BLOCKED / no data | 16 |
| **Total locations** | **46** |
| NEEDS CLARIFICATION (separate questions, section 3) | 3 |

No ADO item was created or changed. No setting was changed in this run, and nothing was sent.

## 2. Defects

| ID | Pri | Finding | Evidence |
|---|---|---|---|
| **TZ-N1** | P1 | **Exports use a fixed UTC-6 for Alberta.** Stops report row 1: the screen shows "2025-02-18, 11:59:43 PM (UTC-7.00) Mountain Time (Alberta)", which is correct (IANA, winter -7). The JSON export shows "2025-02-19 12:59:43 AM (UTC-6.00) Alberta Standard Time": 1 hour ahead and on the next day. Logs export for 2026-10-21 shows "02:13:21 AM (UTC-6.00)" (correct), while the screen shows "1:13:21 AM (UTC-7.00)". Screen and export never agree for dates before 2026-11-01. Matches the backend change in the 163581 comment of 2026-11-04 (fixed offsets for the new Windows IDs). The time-zone name also differs: "Alberta Standard Time" in the export vs "Mountain Time (Alberta)" on screen. | evidence\Stops_Report_export_excerpt.json, evidence\Logs_Report_export_excerpt.json (full files in the user's Downloads: Stops_Report.json, Logs_Report.json) |
| 163697 (Active) | P1 | **Screen: summer / DST timestamps before 2026-11-01 are 1 hour behind, labelled UTC-7** (expected UTC-6). Reports affected: Logs (Sep–Oct 2026), Events (Jun 2026), Alerts (2026-07-01 12:13:23 AM), Common Stops (Mar–Apr 2025, e.g. 2025-04-14 4:12:03 AM), Live Links (Mar–May 2025, e.g. 2025-05-09 3:09:57 AM). Winter rows (Stops, LBS, Common Stops, Alerts in Feb 2025; RF Survey Dec 2024) are correct at -7. Rows from November 2026 are correct at -6. Rule seen: the screen uses -7 for every date before 2026-11-01 and ignores DST. | evidence\Logs_Oct2026_UTC-7_expected-6.jpg; cell values above |
| **TZ-N2** | P2, candidate | **Playback default "To" is 1 hour ahead of now.** Device "Vu CP00 Tablet A7 2": To = "2026-11-10 8:46 AM" at 7:46 AM Alberta (13:46 UTC), the same minute + 60. Reproduced 2 times. From = "2026-11-04 9:08 PM". There is no written rule for the default To; ask BA/dev whether "now + 1 h" is intended. | evidence\Playback_To_default_plus1h.jpg |

## 3. NEEDS CLARIFICATION

1. **Four different names for the same zone:**
   - "Mountain Time (Alberta)" in Preferences, lists and reports
   - "MST" on the toolbar (MST usually means UTC-7)
   - "Mountain Daylight Time" in the Workspace preview
   - "Alberta Standard Time" in exports
2. **DST setting differs between levels.** The user-level DST toggle is locked OFF for Alberta, but the workspace default (Alberta) has "Respect Daylight Saving Time" ON. Which one should apply for email/SMS (B008 uses the workspace settings)?
3. **Times shown without any offset label:** Chat, Collects Detail, Device Forward (the guide says Device Forward is UTC), Project dashboard files/collects, Notes, Broadcast list Sent Date. Which zone does each use (BA-30, BA-14)?

## 4. Results by location (Alberta)

| # | Location | Result | Value seen |
|---|---|---|---|
| A1 | Preferences: list, DST toggle, preview, persistence | PASS | Single "(UTC-06:00) Mountain Time (Alberta)"; toggle off and locked; preview equals now |
| A2 | Toolbar clock | PASS (+ name question) | "7:40:43 (UTC-6.00) MST" at 13:40:44 UTC |
| A3 | Workspace Date & Time (read only) | PASS (+ name question) | "2026-11-10 7:53:14 AM (UTC-6.00) Mountain Daylight Time" at 13:53:14 UTC |
| A4 | Set time zone automatically | NOT TESTED | Would change the user setting to the browser zone (Asia/Saigon) |
| A5 | Activity / notifications panel | Not verifiable | Weekday labels only; file name "2026_11_06T01_35…" labelled Friday, consistent with Alberta |
| B1 | Info / Action Alerts list | PASS | Nov 2026, -6; same instants as the BC scan of 2026-11-09 |
| B2 | Alert detail (FEMA alert) | PASS | Effective 6:56 PM, Expiration 7:41 PM vs list 6:57 PM |
| B3 | Recent alerts / Home / Project Overview alerts | Not verifiable | Home shows only "Collects Today" counters; no alert widget data |
| B4 | Alert Today / date filters | NOT TESTED | Info Alerts offers only Month / All |
| B5 | Email / SMS alert text | BLOCKED | No send; the Broadcast Review count earlier was 15 for 1 chosen user (CS-007) |
| B6 | Alert export | NOT TESTED | Time |
| C1 | History | PASS | "2026-11-10, 7:34:19 AM (UTC-6.00)" = now |
| C2 | Stops | PASS on screen; **export FAIL (TZ-N1)** | Screen Feb 2025 -7; export -6 +1 h |
| C3 | Common Stops | Feb PASS; **Mar–Apr 2025 FAIL (163697)** | -7 instead of -6 |
| C4 | Location Based Services | PASS | Feb 2025 -7 |
| C5 | Alerts report | Feb PASS; **Jul 2026 FAIL (163697)** | -7 instead of -6 |
| C6 | Events | **FAIL (163697)** | Jun 2026 -7 |
| C7 | Logs | **FAIL (163697)**; export correct for 2026 | Sep–Oct 2026 -7 on screen, -6 in export |
| C8 | RF Survey | PASS | Dec 2024 -7 |
| C9 | Live Links report | Pre-DST rows PASS; **DST rows FAIL (163697)** | 2025-05-09 -7 instead of -6 |
| C10 | Chat | Not verifiable | "2026-11-03 12:06 AM", no offset |
| C11 | Collects Detail / Summary | Not verifiable / no data | "2026-11-09 8:27 PM"; Summary 0 rows |
| C12 | All Events | PASS | Own page view "2026-11-10 7:43 AM" at 7:44 (M2) |
| C13 | Date filters across 2025-11-02 / 2026-03-08 | NOT TESTED | Time |
| C14 | Exports | **FAIL (TZ-N1)** | See section 2 |
| C15 | Report Subscriptions | NOT TESTED | Time |
| D1 | Devices list Last Report / Reported Ago | PASS | "2026-11-10 - 07:44:22 AM" |
| D2 | Device overview / Collects | PASS (consistent) | Latest Collect 2026-11-04 10:09 PM in both places; Log tab empty |
| D3 | Map device popup | PASS | Relative "0m 13s" only |
| D4 | Playback | **FAIL candidate (TZ-N2)** | To = now + 1 h |
| D5 | Device schedulers / config | NOT TESTED | Time |
| D6 | Device Forward | Not verifiable | "2026-10-20 12:44 AM", no offset |
| E1 | Schedule for Later default zone (163699) | PASS | Alberta default; labels BC -07 / AB -06 |
| E2 | Scheduled time after reopen | NOT TESTED | Would need a saved schedule |
| E3 | Broadcast list Today / Week | PASS (no data today) | Today 0; Week Sent Date "2026-11-09 10:18 PM" |
| E4–E5 | Event history / response page | NOT TESTED / BLOCKED (send) | — |
| F1 | Operational Logs | NOT TESTED | 163741 Active; existing notes show times without offset |
| F2 | Project dashboard | Not verifiable | Files "2026-10-21 9:27 PM", no offset |
| F3–F4 | Project export, notes / files | NOT TESTED | — |
| G1 | Dashboards | No data | Only the toolbar clock |
| H1 | Audit / All Events | PASS | See C12 |
| H2 | License dates | NOT TESTED | — |
| H3 | Manage > Live Links | PASS | Date-only; Created 2026-11-09 matches the alert |
| H4 | Collect / Protect workspace | NOT TESTED | — |

## 5. Next steps

1. Ask the BA: Q1 (historical offsets) and the zone-name / DST questions (section 3).
2. Comment on 163697 with the per-report rows and the "-7 before 2026-11-01" rule.
3. File TZ-N1 (export fixed offset) as a new bug, or comment it on 163581 (backend change). Decide whether TZ-N2 is a bug after asking the dev. Claude acts only on your instruction.
4. Continue the not-tested rows when allowed:
   - C13 date filters
   - E2 saved schedule
   - B5 / E5 one send, once the recipient count is fixed
   - A4 auto-sync with a browser zone override
   - then repeat for British Columbia

## 6. Data

No records were created. Exports were downloaded to the user's Downloads folder: Logs_Report.json (6,521 rows) and Stops_Report.json. Copies are in the session scratchpad; excerpts are in evidence\. The user zone stays Alberta, as set by the user.

## 7. Filing (2026-11-10, on the user's request)
- TZ-N1 filed as **Bug 163757** (New, assigned Vu Nguyen for review). Verified after save: fields, 2 inline images (HTTP 200), JSON export attached, links parent 161510 and related 163581 / 163697 / 160463 / 160892.
- Skipped because a bug already exists: screen offset failures (163697 Active); TZ-N2 Playback "To" + 1 h (matches the symptom of 160869, Closed: "Playback > Full History > 'To' Time Does Not Use User's DST Time Zone"). No comment was added.
