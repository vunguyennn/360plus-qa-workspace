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
