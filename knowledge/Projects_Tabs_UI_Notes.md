# Projects tabs (Warrants, Files, Notes, Rules, Targets) — QA notes

Sources: suite `Test_Cases\TC_PROJECTS-TABS-AUTO.md` (70 cases, 28 Critical, 11 tester notes), `ADO_Digest\Rules_05_Alerts_and_Rules.md`, `Rules_09_Other_Features.md` (grep by ID), live ADO read 2026-11-13. Labels: SOURCE, VERIFIED-ADO, NOT RUN. Operational Log: see `Operational_Log_162320\`. Project list and overview cases: `Test_Cases\TC_PROJECT.md`, `TC_PROJECT-OVERVIEW.md`.

## Rules (SOURCE, rule id / ADO)
- **Rules > Proximity** (159009, 148877, 154749): radius follows workspace Distance Units; metric 20/30/40/50/100/150/200/400/800 m, 1/2/3/5/10 km; imperial adds 50/100/150/200/300/500 ft beside the existing mile values. Within Proximity Duration appears only for Within Proximity, right of the radius (Any, 30 s, 1-5, 10, 15, 20, 30 min). On These Geofences/POIs lists start with All, then an Individual separator.
- **Replicate Rule** (153743, 153744): the menu and toolbar option must not appear in Subsite Rules or Project Rules (it lives elsewhere); suite 055-057 check entry points, dialog and result.
- **Rule actions** (138069, 144790, 144791, 144793): Trigger Device is mutually exclusive with explicit target devices; auto-assignee, Task List and task notifications only for NOT STARTED or IN PROGRESS.
- **Upload drop zone** (137806): the whole upload dialog is the drop target with a tinted overlay.
- **Warrants / Targets / Files**: the written rules are mostly in the suite itself (overlapping warrants keep the device active, DST switch and adjust checkboxes, warrant time zone, Targets field, prompt when assigning a target with an active warrant, File Templates, fillable vs non-fillable PDFs, form instances, File Tags, keyword search in file content, Customize Targets naming, tabbed Target dialog). Digest grep by ID did not return dedicated rule lines for them: treat the suite text and the task as the source and mark gaps NEEDS BA CONFIRMATION (see OQ-01..OQ-04 below).

## Tester notes from the suite (unverified)
- OQ-02 overlapping warrant (001); OQ-04 prompts when assigning a target with active warrants (019, 020); OQ-03 PDF form panels and Location (034); OQ-01 keyword search in file content (043, 044), tied to an Active story.
- Restore after testing: DST switch Off (009), target naming (018, 060), proximity units (053). A 20 m proximity trigger (054) needs a real device. Warrant expiry changes can deactivate a device: use only your own test device.
- BA-16..BA-19 in `Open_BA_Questions.md` cover project list sorting, overview alert ordering, DOCX preview and Live Link recipient limits.

## Bug state, VERIFIED-ADO 2026-11-13 (keyword match, not exhaustive; web only)
- New: 150893 (custom role with Create Devices permission cannot use Warrant), 155868 (warrant details closed then clicked), 157609 (warrant recipients stale after deleting a user).
- No Active or Resolved bug found with these keywords above Id 150000. Rule-side bugs are listed under `Alert_Center_UI_Notes.md` (157001, 157445).
- Re-read state and search duplicates live before filing.

## Pitfalls
- Warrant dates depend on time zone and DST: record the project time zone and use `Time_Handling_Notes.md`.
- Files created by test must use `AI_QA_TEST_` and be deleted by you; never touch other testers' project files.
- Search in file content can lag indexing: wait and re-check before calling it a defect.

## Design reference (Figma exports, saved 2026-11-13)
- Targets create/edit: `Figma\Target_Improvements_PLUS-4579\` (158111). Notes > Insert Collect link: `Figma\Notes_Link_to_Collect_PLUS-4688\` (158113, 158203).
Mockup = design intent: a mismatch is DESIGN_CLARIFICATION unless a written requirement says otherwise (`Visual_Design_Policy.md`); layout claims still need measurement. Index: `Figma_Mockup_Index.md`.
