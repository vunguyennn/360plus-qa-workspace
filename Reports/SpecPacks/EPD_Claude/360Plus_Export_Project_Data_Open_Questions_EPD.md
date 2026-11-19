ID prefix: TC-EPD-

# Open Questions — Export Project Data (Story 160235)

| Field | Value |
|---|---|
| Spec Pack | `Reports\SpecPacks\Export_Project_Data_SpecPack.md` (built from ADO 2026-11-17: story, 15 tasks, 61 bugs; no UI scan yet) |
| Suite | `Reports\SpecPacks\EPD_Claude\360Plus_Export_Project_Data_Test_Cases_EPD.xlsx` (97 cases, 12 groups) |
| Author | Claude, rules GPT_Rules_V3_5 + Skill V3.5, 2026-11-17 |
| Status | Draft - open questions. Not BA-approved. Execution: Not Run. |

| Q | Question | Affected cases | Answer from the pack | Status |
|---|---|---|---|---|
| Q-001 | Which role setting gives "permission to save export templates" (160236 says it follows the Device Configs Template pattern)? | TC-EPD-014, 015 | Pattern named only; no field name. | OPEN (setup) |
| Q-002 | Supported format matrix per section and report (e.g. KML for which sections; formats for Files/Collects/Targets media). | TC-EPD-040, 087 | 160236 only says unsupported combinations are not generated; 161853 says Preview blocks them. | OPEN |
| Q-003 | manifest.json key names on the build and the ZIP / package name pattern. | TC-EPD-055, 061 | 160238 gives an example only. | OPEN |
| Q-004 | Expected completion time and notification for large exports (bug 162308 New: Select All export does not appear in Activity). | TC-EPD-065 | Known New bug; case Not executable. | OPEN |
| Q-005 | Custom Range validation: End before Start, empty or future dates. | TC-EPD-035 | Not documented. | OPEN |
| Q-006 | Save as Template dialog fields and feedback (name only? description? message text for a duplicate name?). | TC-EPD-016, 017 | 161569: a validation message for duplicate names, text not given. | OPEN |
| Q-007 | Reports that need a device with "No device filter": blocking, warning or empty file? | TC-EPD-036 | Not documented. | OPEN |
| Q-008 | Which Data Sections / Reports are hidden in the 360 Plus QA workspace (162093 lists Protect and Track only). | TC-EPD-095 | Partial (other products). | OPEN |
| Q-009 | Which Project Detail pages must show the export icon (161653 "applicable pages")? | TC-EPD-005 | Not listed. | OPEN |
| Q-010 | Dark Mode warning text colour / contrast target (161743). | TC-EPD-096 | No value. | OPEN |
| Q-011 | Where is the project "Export Report History" view (162185, 162496)? | TC-EPD-097 | Not described. | OPEN (setup) |

Most of these can be answered by a read-only UI probe (Q-001, Q-005, Q-006 up to Cancel, Q-007, Q-008, Q-009, Q-011) or by one approved download (Q-002, Q-003). Q-004 and Q-010 need BA/Dev.

## Counts

| Metric | Count |
|---|---:|
| Active cases | 97 (Critical 2, High 34, Medium 58, Low 3) |
| Group header rows | 12 |
| Planned smoke | 36 |
| Execution-ready smoke | 0 verified (12 Ready for preparation; 24 Setup pending / Not executable) |
| Defined atoms | 90 |
| Needs clarification | 7 (TC-EPD-005, 035, 036, 065, 087, 095, 096) |
| Setup pending | 50 (synthetic project AI_QA_TEST_EPD_Project01 with data, templates, roles, download approval, workspace setting) |
| Not executable | 2 (TC-EPD-065 known bug 162308; TC-EPD-094 SRA/RF other environment) |
| Not covered | Settings > Export Templates management (task 160711, separate pack); Protect/Track/Collect/AFP |
| Validator | `knowledge\tools\check_tc_xlsx.ps1`: 39/39 PASS |

## Round 2 answers — UI probe 2026-11-17, build 5.0.0.1160 (CLAR-EPD-001; Spec Pack section 2A, P1-P11)

| Q | Status | Answer | Cases |
|---|---|---|---|
| Q-001 | OPEN (partly) | Export permission = Project role > Project row > Actions (All, or Custom with "Export Project Singular Feg Data" Yes/No). No separate template-save permission found. | 014, 015 |
| Q-002 | OPEN | All 5 formats stay enabled; Log/Alerts/Notes + KML not blocked on Preview. Which files are generated needs one ZIP download. | 040, 087 |
| Q-003 | OPEN | Export Package card shows "<Project Singular Name>: <project name>"; manifest needs one ZIP download. | 055, 061 |
| Q-004 | OPEN | Known New bug 162308; BA/Dev. | 065 |
| Q-005 | ANSWERED-OBS | "Start date is required." / "The Start Date field must be less than the End Date field."; Next disabled; calendar only. | 035 |
| Q-006 | ANSWERED-OBS | "Save as template" on Preview; dialog "Save As Template" with "Template Name*"; duplicate -> "The Template Name is already in use.", Save disabled, case-insensitive. | 014-018 |
| Q-007 | ANSWERED-OBS | Warning banner naming Log; Export enabled. | 036 |
| Q-008 | ANSWERED-OBS | Nothing hidden in 360 Plus QA (11 sections, 13 reports). | 095 |
| Q-009 | ANSWERED-OBS | Icon on all 16 project pages. | 005 |
| Q-010 | OPEN | Needs a contrast target (BA/design). | 096 |
| Q-011 | ANSWERED-OBS | Refers to the History report inside the package. | 097 |
| Q-012 NEW | OPEN (defect candidate) | Duration tooltip Start Date 2024-01-01 vs project 2023-12-31; no End Date shown. | 034 |
| Q-013 NEW | OPEN | Cards say "1 sections selected" / "1 reports selected". | 047 |
| Q-014 NEW | OPEN (copy deviation) | Tooltip "we will ... it is" vs task "we'll ... it's". | 058 |
| Q-015 NEW | OPEN | Edit on Data Configuration keeps the old scroll position. | 052 |

Counts after round 2: 97 cases, 7 NEED VERIFICATION (TC-EPD-034, 047, 052, 058, 065, 087, 096); validator 39/39 PASS. Data touched: none saved (all dialogs cancelled). To finish Q-002/Q-003 one ZIP download of project "00 Vu Web Plus Project 02/03/23 &" (Project Details + Notes + one report, CSV + KML) is needed, with your approval.

## Round 3: real export 2026-11-19 (build 5.0.0.1172)
Report `Reports\Export_Project_Data_Real_Export_Probe_20261119.md`. Q-003 (manifest key names, ZIP name) is answered for the Hash-Off shape (P13, P14); the Hash-On shape stays open. New questions:

| Q | Question | Affected cases | Answer | Status |
|---|---|---|---|---|
| Q-016 | Leading space in date cells of Project Details.csv and Notes.csv (" 2026-11-04")? | TC-EPD-108 | Observed in the real export (P16); bug 162264 only covered Report Location. | OPEN (BA) |
| Q-017 | Which Preview banner when one selected alert type has no data but the other has? | TC-EPD-110 | Build shows Warning naming Alerts although 1 Info alert exists (P15). | OPEN (BA) |
| Q-018 | Folder names: lowercase in R21 or Title Case as built? | TC-EPD-099 and cases 066-078 | Build uses Title Case (P13). | OPEN (BA) |

Suite now 110 cases (13 new, TC-EPD-098 to 110, group "Package structure observed on build 1172"); validator 39/39. Case TC-EPD-060 (hash setting Off, direct download) FAILED twice: delivery went through Activity (P12); candidate regression of Closed bug 161747, not filed.
