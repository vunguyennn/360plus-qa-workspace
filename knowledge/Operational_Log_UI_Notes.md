# Operational Log (Project > Notes) UI notes

## Scope and entry path
Projects > [Project] > Notes > New Note > Operational Log (alongside Standard). Story 162320 (PLUS-6000, R5.0); tasks 162321 Notes List, 162322 Create/Edit, 162323 mockup, 162434/162435 BE. Web; related Mobile story exists.

## Sources
- SOURCE: shared pack `Operational_Log_162320\Operational_Log_162320_Knowledge.md` (snapshot 2026-10-23: 7 tasks, 61 bugs; Vietnamese; sections "Flow va quy tac nghiep vu" and module catalogue), `Test_Cases\TC_OPERATIONAL-LOG-AUTO.md` (tester notes), ADO_Digest rules (161200/161201/163359 for Note Submitted interaction).
- Bug state: DIGEST sync batch 382 (2026-11-13), not read live. NOT RUN against a build.

## Business rules
1. New Note offers Standard and Operational Log; dialog title changes with note type and create/edit; Notes list shows Type after Title and Last Update with date and time (162321, 162434).
2. Info tab: title, note content, Note Template and Warrant (Warrant optional; template and warrant apply to the whole log). Entries, media and revisions live on the Log tab (162322, 162435).
3. Entry: Date and Time default to now; large Note text; existing Collects or new media upload with description; Creator and Date/Time Created set automatically. Editing creates a new revision and keeps the original; several users may add, edit and delete entries in the same log.
4. Creator shows the user's Alias when one exists, else the real name (story 162320, tasks 162661/162664). Notes list columns can also show Full Name, Title, Username, Email, Mobile, Phone.
5. Table view only (Timeline removed from scope). Columns: Date and Time Created, Note, Creator, Collect Name, Collect Type. One row per entry even with several Collects; all Collect names comma-separated and each clickable; types in the same order, repeats kept, no grouping or "+N".
6. Search by Note keyword; filter by Creator, date or date range, has-media; hover on a truncated Note shows full text.
7. Revisions: latest shown by default, previous ones viewable with Creator and time; export Excel and CSV, revisions only when revisions are displayed; every entry/revision keeps all Collect Name/Type pairs in order.

## Messages and validation
Title required; whitespace-only Title rejected with a clear message (TC OPERATIONAL-LOG 8). Delete entry asks for confirmation and updates the paginator (TC 24). Exact texts: take from the build.

## Settings dependencies
Date & Time format and user time zone drive entry timestamps and the Excel "Last Update" (TC 5, 26: restore the setting after the test). Alias set in user profile (restore afterwards).

## Roles and permissions
Project Notes permissions as for Standard Notes. Rule: creating an Operational Log must not raise a Note Submitted alert unless a rule exists (TC 13; bug 163359 expects the alert when a Note Submitted rule with alert action is enabled). Use your own rule and delete it.

## Test data
Prefix `AI_QA_TEST_`; own project only; delete created logs; no real recipients for rule alerts.

## Bug state
DIGEST 2026-11-13: 163741 Active (New Log Entry Date and Time display); 163695 Resolved (DEMO environment cannot create a log); 163321 New [NOTE] (Revisions do not display previous versions before saving; TC 23 says skip that part); 163307 New [NOTE] (Export does not include unsaved entries). Read the discussion of [NOTE] tickets before treating them as defects. Re-read live before use.

## Known pitfalls
Pack says compare with the current story and task text first, not older bug expectations; Alert Details and Alias bugs under the story may concern SRA, not this UI. Tester notes: Creator/Date fields need a measured check against the design (TC 12); recheck 163343 for the Creator column with Alias (TC 35); multi-user editing is OQ-02 in the digest.

## Design reference
Mockup task 162323 (no Figma export in `Figma\`; ADO attachments if needed). Mockup = design intent.

## Test cases
Prefix OPERATIONAL-LOG (`tools\tc_lookup.ps1 OPERATIONAL-LOG-AUTO-NNN`); full pack is large, use `kb_find.sh --body <kw>` then `sed -n`.
