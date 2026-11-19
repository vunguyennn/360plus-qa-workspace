# Export Project Data (story 160235) — QA notes

Sources: suite `Test_Cases\TC_EXPORT-PROJECT-DATA-AUTO.md` (48 cases, 19 Critical, 9 tester notes), rules B006-EXPORT-01..09, B002-REPORT-06, B005-EXPORT-01/02 (`ADO_Digest\Rules_06`), live ADO 2026-11-13. Labels: SOURCE, VERIFIED-ADO, NOT RUN. Downloads need user approval (filename, source, size).

## Rules (SOURCE, ADO)
- Entry: Projects List quick action or project-level Export Project Data action left of the overflow; modal starts on Configure (no Method step) (160236). Permission: Security Roles > Projects > Actions controls it; users without it do not see it (suite 003-005).
- Data Sections: Alerts, Collects, Devices, Files, Map Elements, Members, Notes, Project Details, Reports, Targets and Images, Warrants; at least one required; disabled features hidden. Reports configuration only when Reports is selected; reports requiring a device need one (162036).
- Report dates Project Duration, Last 7, Last 30, Last 90, Custom; at least one format of CSV, Excel, JSON, KML, XML; only supported formats are generated.
- Reference Template pre-populates; changing the current export never edits the template; Save as Template creates a new template of the setup only. Preview: Ready, non-blocking empty/partial warning, or blocking issue (Export disabled); summary cards jump back to the step.
- Package: ZIP with root `manifest.json`, folders `project/`, `devices/` (all fields regardless of visible columns), `files/` (original names), `collects/`, `alerts/` (Info and Action), `map-elements/`; password protection and hashing follow the workspace setting, hashing completes before download (160238-160247).

## Tester notes (unverified)
- 013, 046: delete the template you create; 004, 027, 028: restore role / workspace settings; OQ-01 device filter counts and large export notification (015, 023); OQ-03 formats (018).
- Use a small project with synthetic data; large exports may take long.

## Bug state, VERIFIED-ADO 2026-11-13
- New: 162308 (Select All: a large export does not appear). No Active bug found by keyword. Re-search live before filing.

## Pitfalls
- Verify the ZIP contents by listing and counting, not by file size; compare device rows with the UI (`Compare-ExcelExport.ps1`).
- Time columns in exported reports follow workspace Time Format (162855): see `Reports_Analytics_UI_Notes.md`.

## Design reference (Figma exports, saved 2026-11-13)
- Export configuration and template selection board (one large image, crop to read): `Figma\Export_Project_Data_PLUS-4881\` (160237).
Mockup = design intent: a mismatch is DESIGN_CLARIFICATION unless a written requirement says otherwise (`Visual_Design_Policy.md`); layout claims still need measurement. Index: `Figma_Mockup_Index.md`.

## Knowledge delta 2026-11-17 (build 5.0.0.1160, OBSERVED; CLAR-EPD-001)
SOURCE: `Reports/SpecPacks/Export_Project_Data_SpecPack.md` section 2A (P1-P11); suite `Reports/SpecPacks/EPD_Claude/` (TC-EPD-, 97 cases).
- NEW: all labels use custom names ("Export <Project Singular Name> Data", "<Project Singular Name> Duration", custom section names); icon on all 16 project pages.
- DIFFERS: "Save as template" is on the Preview Reference Template card, not on Configure (task 160236 says Reference Template area). Duplicate name check is inline and case-insensitive.
- NEW: Device Filters required, no default; Custom Range errors "Start date is required." / "The Start Date field must be less than the End Date field.".
- NEW: Preview does not block Log/Alerts/Notes + KML (format matrix still unknown).
- NEW (defect candidates, not filed): Duration tooltip date one day off (2024-01-01 vs 2023-12-31); "1 sections selected"; tooltip copy "we will/it is".
- NEW: Export permission = Project role > Project row > Actions > Custom "Export <Project Singular Name> Data".

## Knowledge delta 2026-11-19 (real export, build 5.0.0.1172; report `Reports\Export_Project_Data_Real_Export_Probe_20261119.md`; status OBSERVED)
- CONFIRMS: Ready banner for a data-bearing section; manifest.json at the root with project, sections and record counts; custom names in the Project Details.csv header; alert date with UTC offset; Hash-Off manifest has no hash fields (bug 162775).
- NEW: ZIP name `yyyy_MM_ddTHH_mm_ss_<user>_Project.zip` (local time); manifest.xml exists; folders are Title Case (Alerts/InfoAlerts, Alerts/ActionAlerts, Notes, Project) and CSV names are `Info Alert List.csv`, `Action Alert List.csv`, `Notes.csv`, `Project Details.csv`; empty list gets a header-only CSV; CSV are UTF-8 with BOM and fully quoted; manifest.json key list in the Spec Pack P14; the setting lives in Settings > Customize > Exports & Downloads.
- DIFFERS: with "Hash & Password Protect files on export and download" Off the package is delivered through Activity (blue "Processing Download", green "Download available in activity feed"), not directly (twice); R17 and bug 161747 say direct download. Candidate regression, not filed. Date cells carry a leading space (Q-016). Preview Warning names Alerts although Info alerts have data (Q-017). R21 lowercase folder names differ from the build (Q-018).
