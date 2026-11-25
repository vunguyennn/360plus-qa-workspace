# Archive Device Log UI notes

## Scope and entry path
Manage > Devices > [Device] > Log tab (Archive/Restore of log entries) plus Workspace Settings > Security Roles > Archive Records. Stories/tasks 160254 (security), 160255 (audit), 160256 (mockup, Figma `Figma\Device_Log_Archive_PLUS-5011\`), 160257 (log + export). Web.

## Sources
- SOURCE: ADO_Digest rules B004-SEC-03 (160254), B022-AUDIT-01 (160255), B022-EXPORT-01 and B022-LOG-01/02/03 (160257); `Test_Cases\TC_ARCHIVE-DEVICE-LOG-AUTO.md` (38 cases, read 2026-11-13).
- Bug state DIGEST sync batch 382 (2026-11-13); no open bug found by title. NOT RUN.

## Business rules
1. Security Roles: an Archive column; predefined roles have Devices / Archive = All and cannot be changed; a new custom role defaults to None; Custom opens the "Archive Records" dialog with per-record-type Yes/No (Device Log Entries listed). One permission covers archive, view archived and restore (160254; TC 1-5).
2. Archive moves a Device Log entry Active -> Archived, keeps the original content, and keeps status as separate metadata (160257 LOG-01). Archived entries are hidden by default (LOG-02; TC 10).
3. Users with permission get a Status column, a Status filter Active/Archived below Direction (clearing it includes both) and Quick Actions: Archive on Active rows, Restore on Archived rows; toolbar bulk archive/restore with a confirmation that summarizes changed items and ignored ones already in the target state; Undo from the toast reverses the action (LOG-03; TC 8, 12, 18-26).
4. Users without permission see no Status column, no Quick Actions and no archived entries (TC 9).
5. Search covers archived entries only when Archived is selected or Status is cleared (LOG-02).
6. Export: sanitized exports contain Active entries only; a user with Archive Records may include Archived when Status includes Archived; without permission archived entries and the Status column are excluded, also in Reports & Analytics Logs (160257 EXPORT-01; TC 33-36).
7. Audit: Archive and Restore create Audit Trails > Record Management rows: single "Archived/Restored device log entry. Log ID: [ID] - [Description]"; bulk "Archived/Restored [N] device log entries" (160255 AUDIT-01; TC 37, 38).

## Messages and validation
Single/bulk audit wording above (approved dataset text). Confirmation and toast texts: take from the build. Toast disappears after about 4-5 seconds (TC 27).

## Settings dependencies
Security role Archive column; export date handling and column format are OQ-02 in the digest; Date & Time format for exports.

## Roles and permissions
See rules 1, 4, 6. Custom role used in tests must be deleted afterwards.

## Test data
Test device with log activity (TC 30 needs real activity); restore archived entries after tests; delete the temporary custom role.

## Bug state
DIGEST 2026-11-13: no open bug by title in the index. Re-read live before use.

## Known pitfalls
Digest open questions: OQ-01 export without permission, OQ-02 export columns/date filter, OQ-03 Undo in audit (final committed state), OQ-04 Reports & Analytics exclusion, OQ-05 Archive shows "All" when every record type is allowed.

## Design reference
Figma: `Figma\Device_Log_Archive_PLUS-5011\` (6 images). Mockup = design intent.

## Test cases
Prefix ARCHIVE-DEVICE-LOG (`tools\tc_lookup.ps1 ARCHIVE-DEVICE-LOG-AUTO-NNN`).

## Observed findings 2026-11-17 (builds 5.0.0.1156 and 5.0.0.1160)
SOURCE: Spec Pack `Reports/SpecPacks/Archive_Device_Log_SpecPack.md` sections 2A-2E; status OBSERVED (QA lead allowed observed behaviour as expected, CLAR-003; not BA-approved).
- NEW: privileged grid has NO Status column (1156, 1160); archived rows are italic grey only. Requirement 160257 still asks for it (deviation kept, no bug, build declared final).
- NEW: single Archive/Restore from the row menu has no confirm; only toolbar bulk actions confirm. Toasts show only the Undo icon.
- NEW: no Undo after the toast closes (~6 s incl. API); recovery is row menu > Restore.
- NEW: Select All = current page only, cleared on paging; Select All during a reload briefly shows the previous view's count (risk), then 0.
- NEW: empty state "Clear Filters" clears all filters including Status (both states listed).
- NEW: Excel export after clearing Date Range: "Date Range:" blank, all rows of the remaining filters; privileged export has Status column (Direction, Type, Status, Created, Description), user with Archive = None has none.
- NEW: Reports > Logs shows archived entries to privileged users (no marker); its Device Select is multi-select and persists between visits (restore it after tests).
- NEW: Record Management has no Category/Module column; Entity Types filter now defaults to All (DIFFERS from the 1156 note "Broadcast Event" default; SUPERSEDED 2026-11-17).
- NEW: predefined roles (Site Custom Admin/Viewer, first in each section, system description) show Archive = All disabled; clicking opens a read-only Archive Records dialog (Device Log Entries = Yes, Close only).
- NEW: Create or Delete cascade Archive to All; Edit alone does not. New Site Custom role Devices defaults: View All, Edit None, Command None, Actions All, Archive None.
- NEW: Members > Add Users shows the permission table only after a Role is chosen; order View, Edit, Create, Command, Actions, Archive, Delete.
- Test suite: `Reports/SpecPacks/DLA_Claude/360Plus_Device_Log_Archive_Test_Cases_DLA.xlsx` (TC-DLA-, 103 cases).

## Knowledge delta 2026-11-25 (TC-DLA round 4, build 5.0.0.1211; SOURCE: Archive_Device_Log_SpecPack.md 2F, status OBSERVED)
- CONFIRMS: no Status column in the Device Log grid for a user with Archive Records; archived rows are italic grey only (P2). Tooltips "Bulk Select" / "Log Select" (P1). Mixed bulk Archive dialog wording and Undo reverts only the changed row (P3, P4).
- NEW: mixed bulk Archive gives toast "Device log archived." (one changed entry). Grid shows only the time in Created; the date is a group header yyyy/MM/dd, while exports use "yyyy-MM-dd hh:mm:ss AM/PM" (P6). Date Range group has its own "Clear" link once a range is set (P8). Inactive device logs archive/restore normally (P7).
- DIFFERS: the TC-DLA-002 expectation "grid has a Status column" (from requirement 160257) is SUPERSEDED 2026-11-25 by the build behaviour per CLAR-002; also TC-DLA-087 "export format matches grid format" SUPERSEDED (values compared, formats differ).

## Knowledge delta 2026-11-25 (ADO bug 161681 read live; SOURCE: Archive_Device_Log_SpecPack.md A13 and 2R, status OBSERVED + APPROVED-BY-BA direction in the ticket)
- DIFFERS: the "no Status column" reading as a deviation from requirement 160257 (C1, Q9, CLAR-002) is SUPERSEDED 2026-11-25: BA direction in bug 161681 (Gregory Herboek 2026-09-14, approved by Dave Novak; Logan Herrera 2026-10-02) removes the Status column and the status chips on every screen size and keeps the Status filter.
- NEW: bug 161681 is Closed/Verified on build 5.0.0.724 (2026-10-13, parent 159975). The column header row may stay on desktop only; observed on 5.0.0.1211 it is shown from an inner width of 1280 px and not below (the ticket's QA note said 960 px). Archived rows are gray italic rgb(122, 124, 133), contrast 4.16:1 on white (WCAG AA 4.5:1; Q-018). Checkboxes and row action keep normal colours. Left menu hidden at phone and tablet widths.
- CONFIRMS: compact flat rows with date headings on phone and tablet; Created time and Description kept.
