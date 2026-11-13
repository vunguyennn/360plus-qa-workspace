# Coverage matrix: modules beyond Broadcast (2026-11-13)

Cases = team test design (`Test_Cases\TC_*.md`, "Auto" column blank, i.e. none automated). "Executed" counts only what Claude ran and recorded in a report; here it is NT unless a report is named. Open bugs are keyword counts from live ADO on 2026-11-13 (web only, not exhaustive). Broadcast: see `Coverage_Matrix_Broadcast.md`.

| Module | Suite | Cases (Critical) | Note | Open bugs (A/N) | Executed |
|---|---|---|---|---|---|
| Interactive Dashboards | INTERACTIVE-DASHBOARDS-AUTO | 147 (42) | `Interactive_Dashboards_UI_Notes.md` | 1 A | NT |
| Manage Devices | MANAGE-DEVICES-AUTO | 51 (18) | `Manage_Devices_UI_Notes.md` | 2 A, ~7 N | NT |
| Archive Device Log | ARCHIVE-DEVICE-LOG-AUTO | 42 (17) | `Archive_Device_Log_UI_Notes.md` | - | NT |
| Alert Center | ALERT-CENTER-AUTO | 30 (15) | `Alert_Center_UI_Notes.md` | 0 A, ~5 N | NT |
| Workspace Settings | WORKSPACE-SETTINGS-AUTO | 36 (15) | `Workspace_Settings_UI_Notes.md` | 0 A, 3 N | NT |
| Map | MAP-AUTO | 44 (15) | `Map_UI_Notes.md` | 1 A, ~40 N | NT |
| Projects tabs | PROJECTS-TABS-AUTO | 70 (28) | `Projects_Tabs_UI_Notes.md` | 0 A, 3 N | NT |
| Reports & Analytics | REPORTS-ANALYTICS-AUTO | 36 (15) | `Reports_Analytics_UI_Notes.md` | 1 A, 1 N | timezone subset: Task_163581 report |
| Operational Log | OPERATIONAL-LOG-AUTO | 48 (16) | `Operational_Log_UI_Notes.md`, `Operational_Log_162320/` | see snapshot | regression reports exist (PLUS_6000) |
| Routes / Route Enhancements | ROUTE-ENH-AUTO | 10 (6) | `Routes_Map_Elements_UI_Notes.md` | see Defect_Patterns | exploratory 162329 |
| Export Project Data | EXPORT-PROJECT-DATA-AUTO | 48 (19) | `Export_Project_Data_UI_Notes.md` | - | NT |
| Audit View Page / Broadcast | AUDIT-VIEW-PAGE-AUTO, AUDIT-BROADCAST-AUTO | 18 (7), 15 (7) | `Audit_View_Page_UI_Notes.md`, `Audit_Log_Format.md` | 2 N | partial (CS-010) |
| Improved Navigation | IMPROVED-NAV-AUTO | 45 (13) | `Improved_Navigation_UI_Notes.md` | 2 A, 1 R | PLUS-6065 report |
| Portal / Reach Portal | PORTAL-AUTO, REACH-PORTAL-AUTO | 43 (19), 14 (5) | `Portal_Reach_UI_Notes.md` | 3 N | NT (needs Portal access) |
| Push-to-Talk | PTT-AUTO | 22 (11) | `Push_To_Talk_UI_Notes.md` | 1 A, 1 N, 5 R | NT (needs Zello) |
| Pen / ANZCTC icons | PEN-ANNOTATE-AUTO, ANZCTC-ICONS-AUTO | 26 (11), 238 (11) | none | - | NT |
| REST API R5.0 | REST-API-R50-AUTO | 13 (4) | `Shell_UI_REST_API_Notes.md` | 163164 Closed | NT (API level) |
| Note Submitted rule | RULES-NOTE-SUBMITTED-AUTO | 33 (10) | `Note_Submitted_Rule_UI_Notes.md` | - | NT |
| Shell UI | SHELL-UI-AUTO | 48 (18) | `Shell_UI_REST_API_Notes.md` | 163530 Closed | NT |
| Spaces (Site, Subsite, Team, + Details) | SITE/SUBSITE/TEAM(-DETAILS)-AUTO | 3215 (499) | `Spaces_Site_Subsite_Team_UI_Notes.md` | - | NT |

How to use: pick the module row, open its note, then ONE case via `tc_lookup.ps1`. Update "Executed" only from saved reports; never from this table.
