# Full test plan: every place where the UTC / time zone issue of RCMP can appear (task 163581, PLUS-6334)

| Field | Value |
|---|---|
| Goal | Check every screen, export and message that turns a stored instant into local time, for the two zones of the customer: "(UTC-07:00) Pacific Time (British Columbia)" and "(UTC-06:00) Mountain Time (Alberta)" |
| Customer symptom | Times are shown 1 hour behind (BC as UTC-8, AB as UTC-7). On-prem 4.7.0.7004, Chrome; wants the fix in 5.0 |
| Prepared | 2026-11-10, from: knowledge\UTC_Offset_Display_Locations.md (UI sweep, build 1090), Time_Handling_Notes.md, 360Plus_User_Guide 03/04/07, ADO digest rules (B008, B017, B143–B158, B009/B010 device schedulers), Broadcast_Events_161037 knowledge, and today's acceptance run (Task_163581_Acceptance_2026-11-10.md, build 1115) |
| Related bugs | Active: 163697 (Reports Date Time column), 163741 (Operational Log +1 h). Closed time-zone bugs to re-check: 163699, 163004, 163109, 163161, 163243, 162811, 162865, 162869, 162454, 162455, 162785, 160972, 160981, 162896, 163095, 158910, 162193 |

## 1. Oracle and how to prove a value

**Expected offset (IANA tzdata 2026e):**

| Zone | Before 2025-03-09 | 2025-03-09 → 2025-11-02 | 2025-11-02 → 2026-03-08 | From 2026-03-08 (permanent) |
|---|---|---|---|---|
| BC (America/Vancouver) | -8 | -7 | -8 | -7 |
| AB (America/Edmonton) | -7 | -6 | -7 | -6 |

BA must confirm Q1: is the historical offset wanted for old data? Until then, a value that differs from IANA is reported as FAIL pending BA.

**How to know the true instant (UTC) of a displayed time:**

| Method | When to use |
|---|---|
| M1 Same record, two users | Compare with the BC-user scan of 2026-11-09 (UTC_Offset_Display_Locations.md) or a later scan with another zone. The instant must not change; only the local time and label change |
| M2 Record created now | Create a record (Operational Log entry, Collect note, broadcast draft, map element, test alert if allowed) and compare with the toolbar clock and UTC "now" (`new Date().toISOString()`) |
| M3 Self-consistency | "Reported Ago" vs "Last Report", duration columns, arrival/departure vs stop duration |
| M4 Export with UTC | Compare the CSV/JSON value (UTC or offset) with the screen value. A download needs the user's approval |
| M5 Labels only | Offset label vs date (oracle table). Weakest check; use only when M1–M4 are not possible |

**Evidence for each finding** (Time_Handling_Notes):
- toolbar clock and UTC now
- browser zone (`Intl.DateTimeFormat().resolvedOptions().timeZone`)
- user zone
- workspace default zone and DST setting
- the raw cell text

## 2. Inventory of locations

Status today: from the run of 2026-11-10 on build 1115 with an Alberta user. Pri: 1 = the customer sees it daily (alerts, reports, map); 2 = secondary screens; 3 = rare.

### A. Settings and global display

| # | Location | Source of the time zone | What to check | Today | Pri |
|---|---|---|---|---|---|
| A1 | Account > Preferences > Date & Time (zone list, DST toggle, preview, "Set time zone automatically") | User | Labels BC -07 / AB -06; DST off and locked; preview equals local now; save → effective only after sign-in | PASS (AB) | 1 |
| A2 | Toolbar clock | User (after sign-in) | Local now and offset; abbreviation (shows "MST" for -6) | PASS, abbreviation NEEDS CLARIFICATION | 1 |
| A3 | Workspace Settings > General > Date & Time (Default Time Zone, Respect DST, preview) | Workspace | BC / AB available; preview; **read only** (changing it affects every user) | NOT TESTED | 2 |
| A4 | "Set time zone automatically" (browser zone → app zone, UTC_ZONE_MAP) | Browser | Vancouver → BC, Edmonton → AB; never reset to Pacific Standard Time | NOT TESTED | 2 |
| A5 | Notifications panel, Activity panel, Chat timestamps | User? | Relative labels ("Today / Yesterday"), absolute times | NOT TESTED | 2 |

### B. Alerts

| # | Location | What to check | Today | Pri |
|---|---|---|---|---|
| B1 | Alert Center > Action Alerts, Info Alerts (Date and Time column) | Label and time (M1) | PASS (Nov 2026) | 1 |
| B2 | Alert detail dialog / Alert map (Last Fix, timeline) | Same instant as the list | NOT TESTED | 1 |
| B3 | Recent Alerts, Project Overview alerts, Dashboard alert widget (163161, 163243) | Same instant as B1; relative day labels | NOT TESTED (dashboard had no data) | 1 |
| B4 | Alert filters: Today / Yesterday / date range | Records near local midnight belong to the right day | NOT TESTED | 1 |
| B5 | Email / SMS alert text (B008: workspace zone and DST, format "hh:mm (UTC offset) Abbr") | Offset and abbreviation for BC / AB. **Needs an authorised send** to the approved QA recipient | NOT TESTED | 1 |
| B6 | Alert exports (Last Fix, 162658) | Offset representation equals the screen (M4) | NOT TESTED | 2 |

### C. Reports & Analytics (and the same reports inside Project)

| # | Report | Data window available in QA | Today | Pri |
|---|---|---|---|---|
| C1 | History | Nov 2026, Oct 2026 | Nov PASS; Oct not read | 1 |
| C2 | Stops (arrival, departure) | Feb 2025 | PASS (winter -7) | 1 |
| C3 | Common Stops | ? | NOT TESTED | 1 |
| C4 | Location Based Services | ? | NOT TESTED | 2 |
| C5 | Alerts report | ? | NOT TESTED | 1 |
| C6 | Events | Jun 2026 | **FAIL** -7 (oracle -6), 163697 | 1 |
| C7 | Logs | Sep–Oct 2026 | **FAIL** -7 (oracle -6), 163697 | 1 |
| C8 | RF Survey (list, Map/Split popup 163087) | Dec 2024 | NOT TESTED (winter, expected -7 AB / -8 BC) | 2 |
| C9 | Live Links | Mar–May 2025 | **FAIL** for DST rows, 163697 | 2 |
| C10 | Chat (BA-30: UTC or user zone?) | ? | NOT TESTED, NEEDS CLARIFICATION | 2 |
| C11 | Collects Summary, Collects Detail | ? | NOT TESTED | 2 |
| C12 | All Events | ? | NOT TESTED | 2 |
| C13 | Report time filters (162988 / 162989) and date ranges that cross 2026-03-08 / 2025-11-02 | Query boundaries vs local time | NOT TESTED | 1 |
| C14 | Exports CSV / Excel / JSON / XML of each report (162193, 162773, 162496, header "Date Range") | Values and offsets equal the screen | NOT TESTED (download needs approval) | 1 |
| C15 | Report Subscriptions (Start Time, Deliver Time, Last Run) | Times shown in which zone; delivery hour | NOT TESTED | 2 |

### D. Map, devices and playback

| # | Location | What to check | Today | Pri |
|---|---|---|---|---|
| D1 | Manage > Devices (Last Report, Reported Ago, Created) | M3 | PASS (Nov) | 1 |
| D2 | Device Overview / Last Report / Device Log | Same instant as D1 and History | NOT TESTED | 1 |
| D3 | Map device popup, breadcrumbs / trail tooltips | Same instant as History | NOT TESTED | 1 |
| D4 | Playback mode (time picker, slider labels, start / end) | Picked local time gives the right points | NOT TESTED | 1 |
| D5 | Device schedulers PR400/450/500 (158613/158614, "Display UTC Time" toggle, 158910) and device configuration (dev comment C5) | UTC vs local labels; local hours shift correctly for BC / AB | NOT TESTED | 2 |
| D6 | Device Forward (guide: always UTC) | Must stay UTC, not affected | NOT TESTED | 3 |

### E. Broadcast Events

| # | Location | What to check | Today | Pri |
|---|---|---|---|---|
| E1 | Send or Schedule > Schedule for Later: default zone (163699, 162811), list labels (162869) | Default = user zone | PASS (AB) | 1 |
| E2 | Scheduled time stored / shown after reopen (162454, 162865), past date gate (162785) | Reopen shows same time and zone; sending time correct. **Draft or Schedule only, no send** | NOT TESTED | 1 |
| E3 | Broadcast list Sent Date, Today / Week filters (163004) | Today membership by local day | Today = 0 (no data) | 1 |
| E4 | Event Details, History rows, response times, Audit Logs (Time_Handling_Notes) | Same clock as header | NOT TESTED | 2 |
| E5 | Response web page / email / SMS times | Needs an authorised send | NOT TESTED | 2 |

### F. Projects and notes

| # | Location | What to check | Today | Pri |
|---|---|---|---|---|
| F1 | Project > Notes > Operational Logs: list, New/Edit Date Time, revisions, export (163109, 163741 Active, 163437 / 163454) | Skip the exact 163741 steps; check that display, revisions and export agree | NOT TESTED | 1 |
| F2 | Project Overview (alerts, last activity) | M1 | NOT TESTED | 1 |
| F3 | Project > Devices / Alerts / Reports tabs and "Export Project Data" (162051, 162193) | Same as C and B | NOT TESTED | 2 |
| F4 | Sticky Notes, Collect notes, Files (added date, retention dates 158341 / 158353) | Created / modified times; date-only fields must not shift a day | NOT TESTED | 2 |

### G. Dashboards

| # | Location | What to check | Today | Pri |
|---|---|---|---|---|
| G1 | Interactive dashboards: time range (Last 30 min, Today / Yesterday "by workspace zone", Custom) and widget timestamps | Rolling ranges end now; Today follows the right zone (Q3) | Page had no timestamps | 2 |

### H. Admin, audit and others

| # | Location | What to check | Today | Pri |
|---|---|---|---|---|
| H1 | Audit Logs (Date / Time column and date filters, 160972 DST) | Filter start/end sent as correct UTC; display | NOT TESTED | 2 |
| H2 | License expiry / generated dates (163095) | No day shift | NOT TESTED | 3 |
| H3 | Live Links management (Manage > Live Links: created, expiry) and the shared Live Link page | Expiry in local time; viewer side | NOT TESTED | 2 |
| H4 | Collect / Protect / SRA workspace Date & Time (B017) | Same zone list incl. BC / AB | NOT TESTED | 3 |

**Totals: 46 locations.** Today:
- 7 PASS: A1, A2 (abbreviation question open), B1, C1 (Nov rows only), C2, D1, E1.
- 3 FAIL: C6, C7, C9, all in 163697.
- 36 not covered yet: NOT TESTED, or no data on 2026-11-10 (E3, G1).

## 3. Execution plan

**Phase 0 – setup (once per zone)**
- Read the build.
- Record the original user and workspace settings.
- With your approval, set the user zone. You sign out and in; Claude never types passwords.
- Order: **Alberta** (no change needed if still set), then **British Columbia**, then restore Manitoba.

**Phase 1 – Pri 1, read only, about 2.5 h per zone:**
- A1–A2
- B1–B4
- C1–C7
- C13
- D1–D4
- E1, E3
- F1 (display only), F2

For each location, read at least one row per oracle window that exists in QA data and prove the instant with M1/M3.

**Phase 2 – records created now, about 1 h**

M2 checks: new Operational Log entry, broadcast draft with Schedule for Later, Collect note, map element. Use the `AI_QA_TEST_TZ_` prefix; delete afterwards.

**Phase 3 – needs your approval, about 1 h**
- C14 / B6 / F3 exports (downloads).
- B5 / E5: one alert email/SMS to the approved recipient.
- A4 auto-sync with a browser zone override.
- A3 read only.

**Phase 4 – Pri 2/3 sweep, about 1.5 h**

Remaining rows (C8–C12, C15, D5–D6, E4, F4, G1, H1–H4, A5).

**Phase 5 – report**
- One JSON per zone, then reports with qa-report-generator.
- Failures inside 163697 / 163741 scope go as comments on those bugs.
- Other failures: you decide (comment on 163581 or new bug).

**Total:** about 5 h for Alberta + about 4 h for BC (reusing the method), plus approvals.

## 4. Data to prepare

| Need | Why |
|---|---|
| Records in each oracle window: winter 2024/25, summer 2025, winter 2025/26, 2026-03-08 → 10-31, after 2026-11-01 | Only Stops (Feb 2025), Live Links (Mar–May 2025), Events (Jun 2026), Logs (Sep–Oct 2026), alerts/history (Nov 2026) are known now. Other reports may need a date range set to these windows |
| Records near the transitions (2025-03-09, 2025-11-02, 2026-03-08 09:00–11:00 UTC, 2026-11-01 08:00–10:00 UTC) | Boundary checks |
| One device reporting now (Vu CP00 Tablet A7 reports every few minutes) | M2 / M3 for map, history, playback |

## 5. Open questions (carry over)

| ID | Question |
|---|---|
| Q1 | Historical offsets for BC / AB before 2026-03-08 (IANA) or the fixed new offsets? |
| Q2 | Toolbar abbreviation for AB -6 ("MST"?) and BC -7 |
| Q3 | Which zone drives each place: user, workspace (dashboards Today / Yesterday, email / SMS per B008), or browser? (BA-14) |
| Q4 | Chat Date: UTC or user zone (BA-30)? |
| Q5 | Must the on-prem 4.7.x line get the same fix, and which build does RCMP receive? |
