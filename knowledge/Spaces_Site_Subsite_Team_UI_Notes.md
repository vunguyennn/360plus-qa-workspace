# Spaces: Sites, Subsites, Teams and their detail pages (UI notes)

## Scope and entry path
Manage > Spaces > Sites / Subsites / Teams (grid) and each record's detail page with tabs. Labels are configurable (Settings > Access Control: Site/Subsite/Team Singular and Plural), so test names can show configured text (the digests write "Team Plural", "Site Singular"). Breadcrumb on details: Home > Spaces > [Plural] > [Name]. Web only.

## Sources
- SOURCE: team test design digests `Test_Cases\TC_SITE-AUTO.md` (202 cases), `TC_SITE-DETAILS-AUTO.md`, `TC_SUBSITE-AUTO.md`, `TC_SUBSITE-DETAILS-AUTO.md`, `TC_TEAM-AUTO.md`, `TC_TEAM-DETAILS-AUTO.md` (case titles + tester notes; read 2026-11-13). Case titles are test intent, not a written requirement.
- ADO state: DIGEST (sync batch 382, 2026-11-13); nothing read live for this note. Module bugs below ID 150000 were not reviewed.
- NOT RUN against a build.

## Business rules
1. Grid: opens without a blocking error; Create button visible; Name column visible; empty state offers a create action (TC SITE 1, 4, 8; TEAM 5, 9, 24).
2. Create dialog: Name required; Save disabled while Name is empty; required-name validation after an empty attempt; whitespace-only name rejected; repeated Save clicks create one record; new record appears without a reload and survives refresh (SITE 46-77; TEAM 53-77).
3. Subsite: a parent Site must be selected and Name filled before Save is enabled (SUBSITE 87, 88, 96, 107, 134).
4. Delete: Site/Subsite use a confirmation dialog (cancel keeps the row; confirm removes the right row; stays deleted after refresh). Team delete needs the typed word "Delete" before Permanently Delete is enabled; bulk delete shows the selected count and clears the selection (TEAM 104-120). Subsite toolbar Delete and bulk confirmation represent the selected rows (SUBSITE 223-226).
5. Filter: Created filter (exact date, inclusive range, End < Start corrected or rejected), Clear All, filter kept through pagination and combined with search (SITE 141-157; TEAM 140-155). Site says the End date is rejected; Team says End earlier than Start is replaced by Start: the two lists differ, ask the BA which is intended.
6. Permissions: view-only user can open the page; no view permission = no navigation and direct URL blocked; no Create permission hides Create; no Delete permission hides Delete (SITE 189-193; SUBSITE 34, 196). Workspace Administrator and Site Administrator get different Subsite controls (SUBSITE 271, 272).
7. Detail tabs (Site, Subsite, Team): Overview/Details (Name required), Devices (create Camera, Smartphone, Smartwatch, Tracker; required fields block Next; duplicate IP camera URL, RTMP serial, tracker serial rejected; RTMP URL generated and read-only; Save and Create Another resets the wizard; counters update), device Quick Actions (Archive needs exact word "Archive", Move, Share/Unshare, Merge, Delete Metadata with a date range, Delete/Restore/Permanently Delete), Subsites or Projects tab, Map Elements (create and move geofence/POI; duplicate name rejected), Rules (SITE-DETAILS/SUBSITE-DETAILS cases). Team Details is a copy of Site Details with Site renamed Team and Subsite renamed Project (BA-22: which cases really apply).

## Messages and validation
Not documented in the digests (only "required Name validation" and the Team delete word "Delete"). Take exact texts from the build, label OBSERVED.

## Settings dependencies
Configured singular/plural names (Unicode names such as "Etablissement" must not break the page); user date format for Created filter; Respect DST not involved.

## Roles and permissions
See rule 6. Security role columns: Sites/Subsites/Teams View, Create, Delete; Devices Create/Share/Archive/Delete for the device tab (SITE-DETAILS 84, 360).

## Test data
Prefix `AI_QA_TEST_` for new Site/Subsite/Team and devices; delete only what this run created; cameras use fake URLs, no real streams; no sends.

## Bug state
DIGEST 2026-11-13: Subsite 160114 New (French Rule List Condition column not translated); 152087 New (Map 3D annotation slow after selecting a project/subsite); 162298 and 162299 Resolved (Push-to-Talk channels Project/Subsite). No Active bug found for Site/Team in the index. Re-read live before use.

## Known pitfalls
Tester notes (unverified until re-tested): Unicode Site name came back with "??" in one run (SITE 68); invalid image type rejected with no message (SITE 82); changing items per page does not reset to page 1 (SITE 173); Quick Actions menu 2 cannot be clicked while menu 1 is open (SITE 105); column menu does not close on outside click or Escape until Cancel/OK (SITE 136, 137); Subsite cases for Unicode/multiple spaces "do not work on the site"; Choose Photo input accepts non-images (SUBSITE-DETAILS 25); geofence resize and route point add fail on detail pages (SUBSITE-DETAILS 700-723); bulk rule activate/delete not allowed (SUBSITE-DETAILS 798, 799; BA-20).

## Design reference
No Figma export for these pages. Layout checks need measurement (CS-004).

## Test cases
Prefixes SITE, SITE-DETAILS, SUBSITE, SUBSITE-DETAILS, TEAM, TEAM-DETAILS (`tools\tc_lookup.ps1 <PREFIX>-AUTO-NNN`). Open BA: BA-20, BA-22 in `Open_BA_Questions.md`.
