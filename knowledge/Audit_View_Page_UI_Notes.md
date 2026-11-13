# Audit Logs > View Page (stories 160224 / 161047) — QA notes

Sources: suites `Test_Cases\TC_AUDIT-VIEW-PAGE-AUTO.md` (18 cases, 7 Critical) and `TC_AUDIT-BROADCAST-AUTO.md` (15 cases, 7 Critical); format reference `Audit_Log_Format.md` (Broadcast rows); live ADO 2026-11-13. Labels: SOURCE, VERIFIED-ADO, NOT RUN.

## Rules (from the suite design, SOURCE)
- Portal Reports panel has an "Audit Page Views for" drop-down: None (no View Page records), Workspace Admins Only, All Users (001-004). It is a shared setting: restore it.
- A View Page record has defined fields (006), appears in All Events and Record Management with the filters (009), and exactly one record is created per visit to a main-menu page (010); refreshing All Events must not add extra View Home or duplicates (017, OQ-02).
- Opening a shared Live Link is recorded (016): never share real locations. Non-Plus workspaces need their own workspaces (018).
- French Audit Log translates View Page and Page in list and filters (162209).
- Broadcast audit rows (Create/Edit/Delete/Response, actor, Additional Information): see `Audit_Log_Format.md` and the Broadcast notes; BA-05, BA-07, BA-15 are open.

## Bug state, VERIFIED-ADO 2026-11-13
- New: 161704 (View Page: Create Task List page not recorded), 160504 (Annotation creation writes duplicate audit records). The Broadcast audit family (163229, 163389, 163466, 163467, 163468, 163501, 163230, 163231) is Closed per the digest: retest on the current build before relying on it.

## Pitfalls
- Settings changes need restoring; View Page volume can be large, so filter by user and time.
- Time columns follow the time zone rules in `Time_Handling_Notes.md`.
