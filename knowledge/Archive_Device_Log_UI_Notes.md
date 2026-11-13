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
