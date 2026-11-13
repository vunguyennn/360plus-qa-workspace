# Reports & Analytics — QA notes (Chat, Device Forward, Split View, breadcrumbs, exports)

Sources: suite `Test_Cases\TC_REPORTS-ANALYTICS-AUTO.md` (36 cases, 15 Critical, 6 tester notes), `ADO_Digest\Rules_06_Reports_and_Exports.md` (269 rules, grep by ID), live ADO read 2026-11-13. Labels: SOURCE, VERIFIED-ADO, NOT RUN. Related: `Excel_Export_Header.md`, `Time_Handling_Notes.md`, `UTC_Offset_Display_Locations.md`, `UI_Filter_Chips.md`, `Compare-ExcelExport.ps1` in tools.

## Rules (SOURCE, rule id / ADO)
- **Presentation and time** (162855): reports apply the workspace Time Format independent of the personal clock, keep on-screen precision and underlying values, and respect time zone and DST. Formatted export timestamps carry hours/minutes/seconds in the workspace format; supported formats vary by report (CSV, Excel, JSON, XML, KML).
- **Device Forward report** (157778): run from Reports & Analytics or from a Project (project sees only its devices); only devices that have forwards, one row per forward, up to 5 per device (a comment says active devices only: confirm). CSV/Excel/JSON/XML export, Favorite, Delivery Method chips Email / RemoteServer / WebService, device-name search; columns depend on the transport.
- **Common Stops and Stops** (163558, 163560): Common Stops columns Device Name, Location, Arrival, Departure, Duration, Address, Prox Name/Location/Arrival/Departure/Duration/Distance, Model. Stops defaults: All Devices, no date range, duration from 5 minutes, speed below 2, stop for 1 minute, speed above 2 in workspace units.
- **Export Project Data** (160236-160247): see `Test_Cases\TC_EXPORT-PROJECT-DATA-AUTO.md`; 11 sections, ZIP with `manifest.json`, date ranges Project Duration / Last 7 / 30 / 90 / Custom, at least one format.
- **Date presets**: preset groups are single select by exception (`UI_Filter_Chips.md`); suite 035 checks that "Previous X Days" includes today and 036 that the group is single select.
- **Export header**: Include Header is a shared workspace setting; restore it (see `Excel_Export_Header.md`).

## Tester notes from the suite (unverified)
- OQ-01 Chat report columns (002); OQ-02 columns per delivery method (010); OQ-03 breadcrumb large data set (031, measure it); 020 Split View layout and dark mode need a measured check; 034 render speed parity: measure, do not eyeball.
- Security cases (003, 007, 013) need dedicated custom roles; do not edit predefined roles.

## Bug state, VERIFIED-ADO 2026-11-13 (keyword match, not exhaustive; web only)
- **Active**: 163772 (Reports > Time Filter returns no data for users in Pacific/Central time zones).
- **New**: 163757 (Reports > Export > Mountain Time (Alberta) exported date/time uses a fixed offset).
- **Resolved** (retest on current build before relying): 163697 (Reports date/time column shows an incorrect UTC offset; it was Active on 2026-11-10), 163588 and 163778 (Collects List/Split view thumbnails and live collect).
- Older New items outside this area mentioning Reports: 150188 (user report export slow), 150881 (custom role with Dashboard and Reports permission only).
- Timezone family: the same symptom shows in several reports. Use `Defect_Patterns.md` before filing and always search live ADO for duplicates.

## Pitfalls
- Time zone matters for every claim: record the user and workspace time zone and the build next to each result.
- Export vs UI: compare column by column with `Compare-ExcelExport.ps1`; a file that exists is not a correct file (CS-010).
- Large-data and speed cases are measurements: report numbers and the data size, not impressions.

## Design reference (Figma exports, saved 2026-11-13)
- Geospatial filter / Search This Area: `Figma\Geospatial_Reports_PLUS-4658\` (158157).
Mockup = design intent: a mismatch is DESIGN_CLARIFICATION unless a written requirement says otherwise (`Visual_Design_Policy.md`); layout claims still need measurement. Index: `Figma_Mockup_Index.md`.
