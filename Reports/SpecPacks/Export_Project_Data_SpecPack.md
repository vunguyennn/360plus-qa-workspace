# Spec Pack: Projects > [Project] > Export Project Data (Story 160235, PLUS-4881 R5.0)

> Template v2. Built by Claude 2026-11-17 from the local ADO knowledge store (dossiers of story 160235, tasks 160236-160249, 61 bugs; revisions as of the last sync). **No UI scan yet**: every row is `[REQ ADO nnn]` or a bug Expected Result. A UI probe (section 2A) is added only when the QA lead asks for it.
> No passwords, tokens, cookies or `Account\` paths. Figma links are not opened (no export attached).

| Field | Value |
|---|---|
| Owner | Claude (ADO read) |
| Reviewer | Vu Nguyen |
| Date | 2026-11-17 |
| Build (Avatar > About) | 5.0.0.1160 read today on QA (not used for this pack; no UI rows yet) |
| Environment | https://qaweb360plus.360awareqa.com/ |
| Account / role used | none yet (pack from ADO) |
| Related ADO items | Story 160235; Tasks 160236 (Configure), 160237 (mockup), 160238 (Package), 160239-160249 (sections), BE twins 160956-160968; settings Export Templates 160711 (out of scope except Reference Template use); 61 bugs (section 7) |
| Status | Draft from ADO, for review |
| Suggested ID prefix | TC-EPD- |
| Attached files | None. Figma PLUS-4881 export: `Figma\Export_Project_Data_PLUS-4881\` (not attached; mockup = design intent) |

**Tags:** `[REQ ADO nnn]` = task text, AC or bug Expected Result. `[GUESS]` = inference, needs BA.
**Scope:** applies to Plus, Protect, Track, Collect, AFP (story). QA tests 360 Plus only. Settings > Templates > Export Templates management (create/edit/duplicate/delete) is a separate task (160711) and is out of scope; only its use as Reference Template and Save as Template is in scope.

## 1. Requirement baseline
| ID | Statement | Source | Tag |
|---|---|---|---|
| R1 | Projects > List View > Quick Actions menu has a new item "Export Project Data" that opens the workflow for that project; Assign Team and Delete stay unchanged. | 160236 UI/AC | [REQ ADO 160236] |
| R2 | Projects > [Project] shows an icon button "Export Project Data" (hover text "Export Project Data") to the left of the Quick Actions/overflow menu, as a visible action (not only inside the overflow). With a customised Project Singular Name the tooltip reads "Export [Project Singular Name] Data". | 160236; bugs 161555, 161653, 161726 | [REQ ADO 160236, 161726] |
| R3 | The modal title is "Export Project Data"; it opens directly on the Configure step; there is no Method step. Steps: Configure, Formats, Preview. | 160236 AC | [REQ ADO 160236] |
| R4 | Reference Template: optional single select, instruction "Choose a saved export template.", placeholder "Select template", default "No Reference Template"; the list shows all Export Templates the user may use. | 160236; bugs 161582, 161733, 161735 | [REQ ADO 160236, 161733, 161735] |
| R5 | Selecting a Reference Template pre-populates the configuration (sections, reports incl. selected reports, device filter incl. specific devices present in the project, date range, formats). | 160236; bugs 161641, 161828 | [REQ ADO 160236, 161828, 161641] |
| R6 | Changes made in the workflow do not update the selected saved template. | 160236 AC | [REQ ADO 160236] |
| R7 | "Save as Template" (text button in the Reference Template area) is visible only to users permitted to save export templates (same pattern as Device Configs Template permission); it saves the current setup (not exported data) as a NEW template, never updating an existing one; the name must be unique (validation message when the name exists). | 160236; bugs 161569, 161900 | [REQ ADO 160236, 161569, 161900] |
| R8 | Data Sections checkbox group, instruction "Select the data sections to include.", 11 options in alphabetical order: Alerts, Collects, Devices, Files, Map Elements, Members, Notes, Project Details, Reports, Targets and Images, Warrants. Counter "N of 11 selected"; inline actions Select All and None. At least one section is required: Next disabled until one is selected. | 160236; bugs 161582, 161589 | [REQ ADO 160236, 161589] |
| R9 | Report Configuration (below Data Sections) is shown only when Reports is selected. Reports to Include: Alerts, Chat, Collects Detail, Collects Summary, Common Stops, Device Forward, Events, History, Live Links, LBS, Log, RF Survey, Stops (13); counter "N of 13 selected"; Select All, None; at least one report required when Reports is included. | 160236; bug 161665 | [REQ ADO 160236] |
| R10 | Device Filters single select: All devices in this project, Specific devices, No device filter. Specific devices shows "Devices" multi-select (placeholder "Select devices") with a search field; the field shows the count, e.g. "2 devices selected". | 160236; bugs 161848, 161857 | [REQ ADO 160236, 161848, 161857] |
| R11 | Date Range single select: Project Duration (default), Last 7 Days, Last 30 Days, Last 90 Days, Custom Range. Custom Range shows Start Date and End Date with a calendar picker. Project Duration shows an info icon whose tooltip gives the project start and end date (from Customize Project / project dates). | 160236; bugs 161588, 161711, 161745 | [REQ ADO 160236, 161745, 161711] |
| R12 | Configure actions: Cancel closes the workflow without exporting; Next goes to Formats. | 160236 | [REQ ADO 160236] |
| R13 | Formats step: header "Choose export formats", instruction "Select one or more formats. Availability depends on the data included."; group "Common formats" (CSV "Best for data analysis and broad compatibility", Excel "Formatted workbook for review and reporting"); group "Specialized formats" with supporting text "For integrations, GIS, and legacy systems" (JSON "Structured data for systems and integrations", KML "Map data for compatible GIS applications", XML "Structured interchange for legacy systems"). At least one format required: Next disabled until one is selected; no "Select at least one format." text. Actions Cancel, Back, Next. | 160236; bug 161644 | [REQ ADO 160236, 161644] |
| R14 | Formats are generated only where supported by the selected sections/reports; unsupported combinations are not generated. When the selected format is not supported by the configured sections/reports, Preview shows an Error/Blocking banner and Export is disabled. | 160236; bug 161853 | [REQ ADO 160236, 161853] |
| R15 | Preview: validation banner at top; label "Review your configuration before exporting project data." below the banner; summary cards Reference Template, Data Configuration, Report Configuration (only when Reports is included), Formats, Export Package (with package name and delivery behaviour, no Edit). Edit on a card returns to the related step/section. Actions Cancel, Back, Export. | 160236; bugs 161594, 161665, 161865 | [REQ ADO 160236, 161865, 161594] |
| R16 | Banner states: Ready ("Ready to export" / "No issues detected.", Export enabled); Warning/Partial Data (selected items without exportable data, Export enabled; message names only the affected selected sections/reports); Error/Blocking ("Unable to validate export." / "We could not reach the server. Try again.", Export disabled). | 160236; bugs 161591, 161867, 161928 | [REQ ADO 160236, 161867, 161928] |
| R17 | Delivery Behavior tooltip: "After you start the export, we'll prepare the package. Depending on workspace settings, it will either download automatically or appear in Activity when it's ready." When "Hash & Password Protect files on export and download" is Off, export downloads directly (no Activity flow, no "Download available in activity feed" snackbar). | 160236; bug 161747 | [REQ ADO 160236, 161747] |
| R18 | Stepper: later steps are disabled (not clickable) until the required configuration of the current/previous step is complete. | bugs 161584, 161645 | [REQ ADO 161584, 161645] |
| R19 | Export generates a ZIP with root manifest.json (manifest version, export type, timestamp, project metadata, selected template, security metadata incl. password protection and hashing status/algorithm, included sections, paths, record/file counts, report files, totals, geometry source). Password protection and hashing follow the existing workspace behaviour; hashing completes before the ZIP is available; each hash is tied to its file. User is notified when export completes if it cannot download immediately. | 160238 | [REQ ADO 160238] |
| R20 | Datasets are complete regardless of list column visibility (devices, map elements, notes, warrants, targets, alerts, reports, members). | 160238, 160240-160249 | [REQ ADO 160238] |
| R21 | Folders: project/ (Team Name, Project Name, Project Description, Project Number, Field Office, Project Status, Start Date, End Date); devices/ (Device List export structure); map-elements/ (Map Elements List structure, device-processed geometry when available); collects/ (collect media, original names, project-only); files/ (uploaded files, original names and types); notes/; warrants/; targets/ (Targets list + images/ + files/); alerts/ (Info and Action alerts, Alert List column order, Date/Time with UTC offset); reports/ (only selected reports, with date range and device filter applied); members/. | 160239-160249; bugs 161748, 161935, 161943, 161948, 161847 | [REQ ADO 160239-160249] |
| R22 | Exported dates/times follow Settings > General > Date & Time format, incl. Excel header "Export Date/Time"; customised names (Project, Target, Member, Project Singular Name) are used in Configure, Preview and package labels. | bugs 161902, 161737, 161578, 161580, 161581, 161729 | [REQ ADO 161902, 161578] |
| R23 | Permissions: the Export Project Data entry is shown only when the user's role allows the Projects Export Project Data action (Project Actions = All shows it; None or Custom = No hides it). Data sections and reports without View permission are hidden. Missing Target ID permission: report export still succeeds without the Target ID column. | bugs 161904, 162073, 161899, 162267 | [REQ ADO 161904, 162073, 161899, 162267] |
| R24 | Not available in SRA / RF workspaces. | bug 161906 | [REQ ADO 161906] |

### 2A. UI probe 2026-11-17, build 5.0.0.1160 (tag [UI 5.0.0.1160]; CLAR-EPD-001: QA lead asked to answer the open questions from the UI)
Project "00 Vu Web Plus Project 02/03/23 &" (id 15655), QA account with Project Actions = All. Only Cancel was used: no export, no template saved, no role saved.
| ID | Observation |
|---|---|
| P1 | Custom names everywhere: list Quick Actions "Export Project Singular Feg Data", "Assign Team Singular", "Delete"; icon aria-label/tooltip "Export Project Singular Feg Data"; modal title "Export Project Singular Feg Data". |
| P2 | The export icon is on all 16 project pages: Overview, Controller, Devices, Map Elements, Alerts, Collects, Files, Notes, Warrants, Target Plural, Dashboards, Reports, Details, Rules, Members Plural, Offline Maps. |
| P3 | Configure: "Choose a saved export template.", Reference Template = "No Reference Template" (list: 16 templates); "Select the data sections to include.", "0 of 11 selected", Select All, None; 11 sections incl. custom labels "Members Plural", "Project Singular Feg Details", "Target Plural and Images" (none hidden). Reports: 13 listed, "0 of 13 selected" (none hidden). Stepper tabs Formats/Preview disabled until Configure is valid. |
| P4 | Device Filters is required with no default; options "All devices in this Project Singular Feg (372)", "Specific devices", "No device filter". Date Range default "Project Singular Feg Duration"; options + Last 7/30/90 Days, Custom Range. Duration tooltip: "Start Date 2024-01-01" (no End Date) while project Details shows Start Date 2023-12-31 (one day off, defect candidate). |
| P5 | "Save as template" is NOT on Configure; it is a text button in the Reference Template card of Preview. Dialog "Save As Template": field "Template Name*" (no max length), Cancel, Save. Existing name ("SV French" or "sv french") -> "The Template Name is already in use." and Save disabled (case-insensitive). Cancelled. |
| P6 | Custom Range: dates picked from the calendar only (typing ignored); empty -> "Start date is required.", Next disabled; End before Start -> "The Start Date field must be less than the End Date field.", Next disabled; valid range -> Next enabled. End Date calendar does not disable earlier dates. |
| P7 | Report Log + No device filter + KML -> Preview Warning "Some selected items have no exportable data." / "The export can continue, but some selected sections, such as Log in Report Configuration, may be empty."; Export enabled. |
| P8 | Formats: all 5 formats enabled for Log, Alerts and Notes; Alerts + KML and Notes + KML -> "Ready to export / No issues detected."; no blocking combination found. No "Select at least one format." text. |
| P9 | Preview: label "Review your configuration before exporting project data" (no full stop); cards "1 sections selected", "1 reports selected" (plural); Export Package "Project Singular Feg: 00 Vu Web Plus Project 02/03/23 &" with "Export package help" tooltip "After you start the export, we will prepare the package. Depending on workspace settings, it will either download automatically or appear in Activity when it is ready." (task text uses we'll / it's). Edit on Data Configuration returned to Configure but kept the earlier scroll position. |
| P10 | Security Roles: Project role > "Project Plural Singu" row > Actions (All/Custom/None); Custom opens "Project Singular Feg Actions" with one action "Export Project Singular Feg Data" (default No). No separate permission for saving export templates found in Site or Project role tables (Q1 open). |
| P11 | No "Export Report History" screen; bugs 162185/162496 concern the History report inside the export package. |

### 2B. Real export 2026-11-19, build 5.0.0.1172 (tag [UI 5.0.0.1172]; QA lead: "lam buoc 1 va buoc 2")
Full report: `Reports\Export_Project_Data_Real_Export_Probe_20261119.md`. Project "00 Vu Route 2" (id 20086; 2 Notes, 1 Info alert, no Action alert), QA account, sections Alerts + Notes + Project Details (first run) and Project Details (second run), CSV. One package downloaded (2.6 KB), read, deleted; the second package stays in Activity, not downloaded. No template saved, no setting changed.
| ID | Observation |
|---|---|
| P12 | Delivery: after Export the snackbar "Processing Download" (blue) then "Download available in activity feed" (green); an Activity item "Download available" with the file name; no browser download. This happened twice while Settings > Customize > Exports & Downloads "Hash & Password Protect files on export and download" was Off (toggle off, manifest security flags false). R17 and bug 161747 expect a direct download in this state. |
| P13 | File name pattern `yyyy_MM_ddTHH_mm_ss_<user display name>_Project.zip` in workspace local time (UTC-6) while manifest exportedAtUtc is UTC. Not password protected. Root: manifest.json, manifest.xml, folders Alerts (InfoAlerts, ActionAlerts), Notes, Project. Files: Info Alert List.csv (25 columns), Action Alert List.csv (27 columns, header only, recordCount 0), Notes.csv (6 columns), Project Details.csv (8 columns, custom names in the header). All CSV start with a UTF-8 byte order mark and quote every field. |
| P14 | manifest.json keys: manifestVersion "1.0", exportType "project-data-export", exportMethod "custom-selection", exportFormats, exportedAtUtc, security{passwordProtected, hashingEnabled}, project{name, number}, exportTemplate (null without template), includedSections, includedReports, generatedReports, summary{reportsIncluded, reportsGenerated, generatedFiles}, contents[{path, recordCount}]. manifest.xml: Metadata with CreatedDate (MMddyyyy), SourceFiles (5), HashingEnabled, PasswordProtected. recordCount values 1, 0, 2, 1 equal the CSV rows. No hash or algorithm fields with hashing Off (matches bug 162775). |
| P15 | Preview banner: Alerts + Notes + Project Details gave a Warning "Some selected items have no exportable data" naming Alerts although the package holds 1 Info alert (Action alerts are empty); Project Details only gave "Ready to export / No issues detected." |
| P16 | Date cells: Project Details.csv Start Date " 2026-11-04" and Notes.csv Created " 2026-11-18" carry a leading space inside the quotes; Info Alert Date and Time "2026-11-18 22:02 (UTC-6.00) Central Standard Time" has the offset. Setting location: Settings > Customize > Exports & Downloads. |

## 3. Behavior (action -> result)
| ID | Action | Result | Req | Tag |
|---|---|---|---|---|
| B1 | Choose No Reference Template after a template, configure, Next | User can proceed (no template validation failure) | R4 | [REQ ADO 161587, 161823] |
| B2 | Template with Specific devices, device exists in project | Device field shows that device (count) | R5, R10 | [REQ ADO 161641, 161848] |
| B3 | Specific devices + Reports, Export | Export succeeds, report rows only for selected devices; Preview shows only the selected device | R10, R21 | [REQ ADO 161847, 161571] |
| B4 | All Devices + Custom Range, Export | Export request submitted and package generated | R11 | [REQ ADO 162001] |
| B5 | LBS report selected, Export | Validates and generates | R9 | [REQ ADO 161647] |
| B6 | Project with no data, Preview | Warning/Partial Data banner | R16 | [REQ ADO 161591] |
| B7 | Smart Search opened while dialog is open | Dialog stays fully visible (not overlapped) | R3 | [REQ ADO 161723] |
| B8 | Select All sections on a large project, Export | Bug 162308 (New): export does not appear in Activity after waiting | R19 | [REQ ADO 162308] |

## 4. Business logic and rules
| ID | Rule | Source | Tag |
|---|---|---|---|
| L1 | Devices export count equals the number of devices in the project; data matches the project's Device List. | 162043, 161739 | [REQ ADO 162043, 161739] |
| L2 | Alerts export Date/Time includes the UTC offset like the Alert List (example "2026/08/06 03:42 PM (UTC+7:00) Indochina Time"); same offset format as direct Alerts export. | 161935, 162658 | [REQ ADO 161935, 162658] |
| L3 | Report Location column has no extra whitespace (matches Report List export); Device Forward XML tags match Report List export. | 162264, 162516 | [REQ ADO 162264, 162516] |
| L4 | Export Report History Date column follows Date & Time settings with consistent precision and offset. | 162185, 162496 | [REQ ADO 162185, 162496] |
| L5 | Hidden sections per workspace type (templates): Protect hides Collects, Warrants, Collect Details, Collect Summary, RF Survey, LBS; Track hides Collects, Collect Details, Collect Summary, LBS (partial list in bug). | 162093 | [REQ ADO 162093] |

## 5. UX / layout
| ID | Item | Ref | Tag |
|---|---|---|---|
| X1 | Dark Mode: warning banner text readable (dark text) on Formats/Preview | 161743 | [REQ ADO 161743] (no measured baseline) |
| X2 | Icon matches Figma | 161653 | Figma not attached |

## 6. Open questions
| ID | Question | Affects |
|---|---|---|
| Q1 | Which role setting is "permission to save export templates" (Device Configs Template pattern)? Needed for Save as Template visibility tests. | R7 |
| Q2 | Supported format matrix per section/report (e.g. KML for which sections; Files/Collects/Targets media in any format?). | R14 |
| Q3 | Exact manifest.json field names on the build (example in 160238 is illustrative) and the ZIP file name pattern. | R19 |
| Q4 | Expected behaviour for large exports / Select All (bug 162308 New): timing and notification. | B8 |
| Q5 | Custom Range validation: End before Start, future dates, empty dates; Next/Preview state. | R11 |
| Q6 | Save as Template dialog fields and success feedback (name only? description? toast?). | R7 |
| Q7 | Reports that need a device with "No device filter": blocking banner or empty report? | R10 |
| Q8 | Which Data Sections/Reports are hidden in 360 Plus (feature disabled) on the QA workspace. | R8, L5 |
| Q9 | Which Project Detail pages must show the export icon (161653 "applicable pages")? | R2 |
| Q10 | Dark Mode warning text colour / contrast target (161743). | X1 |
| Q11 | Where is the project "Export Report History" view (162185, 162496)? | L4 |

**Status after the real export (build 5.0.0.1172, 2026-11-19, section 2B):**
| Q | Status | Answer |
|---|---|---|
| Q3 / Q-003 | ANSWERED-OBS (Hash Off) | manifest.json keys and ZIP name pattern in P13, P14. Hash-On shape (algorithm key, per-file hash) not observed. |
| Q-016 (new) | OPEN | Leading space in date cells (P16): intended? |
| Q-017 (new) | OPEN | Warning banner names Alerts while Info alerts have data (P15): which wording is expected when only one alert type is empty? |
| Q-018 (new) | OPEN | R21 names lowercase folders; the build uses Title Case (P13). Which spelling is the contract? |
| 161747 | CANDIDATE REGRESSION | Delivery with the hash setting Off goes through Activity (P12), twice. Closed bug; comment on it only if the QA lead asks. |

## 7. Known bugs (all Closed except 162308 New; states as of the last ADO sync, VERIFIED-ADO 2026-11-13)
Closed bugs are regression candidates (not exclusions). 162308 New: skip only its exact scenario (Select All large export to Activity). IDs: 161555, 161569, 161571, 161578, 161580, 161581, 161582, 161584, 161587, 161588, 161589, 161591, 161594, 161641, 161644, 161645, 161647, 161653, 161665, 161711, 161723, 161726, 161729, 161733, 161735, 161737, 161739, 161743, 161745, 161747, 161748, 161823, 161828, 161847, 161848, 161853, 161857, 161865, 161867, 161899, 161900, 161902, 161904, 161906, 161928, 161935, 161943, 161948, 162001, 162043, 162073, 162093, 162185, 162201, 162264, 162267, 162288, 162496, 162516, 162658; New: 162308.

## 10. QA knowledge
| ID | Kind | Content |
|---|---|---|
| K1 | Risk | Data correctness of package (counts, project scoping, customised names, date formats), permissions, reference template pre-population, unsupported formats. |
| K2 | Test data | Use a small synthetic project `AI_QA_TEST_EPD_Project01` (To be prepared) with one record per section; existing QA project "00 Vu Web Plus Project 02/03/23 &" (has devices) for read-only checks. Templates created in tests: `AI_QA_TEST_EPD_Template_<run>`. |
| K3 | Downloads | Every package download needs explicit user approval (filename, source, size). Verify ZIP by listing and counting, not by size. Do not commit exported content. |
| K4 | Recipient | None (no notifications in scope; Activity is in-app). |
| K5 | Setup | Roles: user with Project Actions = All, user with Export not allowed, user without template-save permission; workspace setting "Hash & Password Protect files on export and download" On/Off (restore after). |
| K6 | Cleanup | Delete templates created by tests; restore workspace settings and roles; delete downloaded files. |
| K7 | Out of scope | Settings > Export Templates management (160711); SRA/RF (feature absent by design, one negative check only if an SRA workspace is authorised); Protect/Track/Collect/AFP. |

## Defaults verification 2026-11-19 (rule default-values-fresh-item)
Read on a new project (id 27400), build 5.0.0.1183, wizard closed with Cancel.
- CONFIRMS R4 / P4 / R11: Reference Template = "No Reference Template"; 0 of 11 sections selected and Next disabled; Reports to Include: none of the rows seen (Chat to Stops) ticked, Alerts and History not scrolled into view; Device Filters required with no default ("Device Filters is required."); Date Range = "Project Singular Feg Duration"; Formats step opens with no format ticked and Next disabled.
- NEW: Formats step shows Common formats (CSV, Excel) and Specialized formats (JSON, KML, ...); no format is preselected.
