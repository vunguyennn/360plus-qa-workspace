# Excel export and report header (360 Plus)

Verified 2026-10-22 on QA build 5.0.0.907 (bug 163174 / PLUS-6200 retest). Reference function: Alert Center > Action Alerts > Export > Excel (confirmed by the user as the correct date-range behavior). Other exports must match it. There is no written requirement; this file is the working expectation.

## Setting
Workspace Settings > Customize > Reports > Exports (`/aware/workspace-settings/customize-reports`).
- Include Header OFF: no header block; row 1 = column headings, then data. File downloads normally (the 400 error seen in build 895 is gone).
- Include Header ON: Custom Text field + 5 toggles (Workspace Name, Report/List Name, Devices, Date Range, Export Date/Time). Click Save; setting persists after reload.
- It is a shared workspace setting: restore it (originally OFF, Custom Text "Testing") after testing.

## Toggle to header-line mapping (verified 2026-10-22, Action Alerts export)
- Each toggle controls only its own line: Workspace Name, Report/List Name, Date Range, Export Date/Time. Custom Text always prints.
- All 5 toggles off with Include Header ON: header = Custom Text only (still a merged row 1, headings in row 2).
- Devices toggle: no `Devices:` line appeared in Action Alerts, Broadcast Events, event Recipients/History, Recipient Lists or Manage > Devices (1534 rows) exports, even with Devices ON. Presumably for device-scoped reports only (not tested). Treat as not applicable to list exports.
- Manage > Devices export prints an empty `Date Range:` (no date filter) like the other non-dated lists.

## File layout when ON
- Row 1 = one merged cell (A1 to last column), multi-line: Custom Text, `Workspace Name:`, `Report/List Name:`, `Date Range:`, `Export Date/Time:`. No Devices line in these list exports.
- Row 2 = column headings, data from row 3. Row count = data + 2 (a trailing empty row can appear).
- Read files with Excel COM (`$ws.Cells.Item(1,1).Text`); parsing the sheet XML by hand scrambles shared/inline strings.

## Date Range value (reference = Action Alerts)
> SUPERSEDED 2026-12-01 (build 5.0.0.1248, Alerts_Settings_SpecPack P43): Action Alerts export Month now prints `Date Range: 2026/11/01 12:00 AM - 2026/11/30 11:59 PM` (workspace format yyyy/MM/dd hh:mm AM/PM, end 11:59 PM, not 22:59); Action Alerts CSV is UTF-8 with the column headings in row 1 (no header block). Table below is the build 907 observation.
Format `dd/MM/yyyy HH:mm - dd/MM/yyyy HH:mm`, workspace time (EST).
| UI preset | Header value |
|---|---|
| Today (Broadcast Events) | 00:00 to 23:59 same day |
| Week | Sunday 00:00 to Saturday 23:59 (e.g. 18/10 - 24/10/2026) |
| Month | 01/mm 00:00 to last day **22:59** (end time is 22:59, not 23:59; same in Action Alerts, so this is the standard) |
| Quarter (Action Alerts) | 01/10 00:00 - 31/12 23:59 |
| Year (Action Alerts) | 01/01 00:00 - 31/12 23:59 |
| Custom Date Range | selected start 00:00 to selected end 23:59 |
| All | `Date Range:` line printed with an EMPTY value |
Lists without a date filter (event Recipients, event History) also print an empty `Date Range:`.
Recipient Lists uses its Created filter (Filter > Created) and prints that range.

Data rows always equal the UI count for the same filter (checked: Broadcast Events Week 72, Month 284, custom 95, All 426; Action Alerts Month 87, Year 812, All 4740; Recipient Lists 9 of 22).

## Report/List Name values
Broadcast Events list = `Broadcast Event`; event Recipients = `Broadcast Recipient Response`; event History = `Broadcast Event History`; Recipient Lists = `Recipient List Template`; Action Alerts = `Action Alert List`. Workspace Name printed: `QA web 360plus` (not cross-checked with a UI label).

## UI notes (not export bugs, unreported)
- Action Alerts Quarter label reads "Oct - Jan 2026" and Year reads "Jan - Jan 2026" while the export range is correct (01/10-31/12, 01/01-31/12).
- Broadcast Events / Action Alerts toolbar: Export icon then CSV / Excel (Broadcast Events and Recipients also JSON); "..." menu has Date Range (calendar picker, click start then end, then OK).

## How to test an export quickly
1. Turn Include Header ON and Save. 2. Export Excel per preset, wait 4-5 s between exports (a click inside a batch can be dropped; check Downloads file count). 3. Open each file with Excel COM, compare row 1 header and row count with the UI. 4. Restore the setting.

Related: skill qa-resolved-bug-retest, report `Reports` (none created), bug 163174.
