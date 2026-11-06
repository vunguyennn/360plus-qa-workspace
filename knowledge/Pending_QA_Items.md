# Pending QA items (open work that is not a BA question)

Preflight counts rows with status OPEN. Close a row by setting DONE + date + result. BA questions stay in `Open_BA_Questions.md`; test data cleanup stays in `Workspace\Test_Data_Ledger.md`.

| ID | Added | Item | Why open | Next action | Status |
|---|---|---|---|---|---|
| PQ-01 | 2026-10-30 | Story 161037 F-5: Activity Date and list Sent Date not updated when Complete/Cancel has NO follow-up (rule B002-REACH-04) | Part of the run was on 5.0.0.1016; original bug 163339 is inaccessible (TF401232, deleted or no permission) | Re-run on the current build with a new synthetic event (1 approved recipient, read Review first); then ask the user: comment on an accessible bug or file new (BA-49) | OPEN |
| PQ-02 | 2026-10-30 | Story 161037 F-3: History "Event Sent" Response Rate shows the current value, not the value at activity time (rule B003-HIST-03) | Seen on 1016 (events 2364, 2319); not re-checked on 1019 | Re-run on the current build; search duplicates (BA-48); file only when the user asks | OPEN |
| PQ-03 | 2026-10-30 | Task 162331 candidate bug: Overview does not highlight the saved line colour | Not filed (user decides) | Ask the user / dev; duplicate search before filing | OPEN |
| PQ-04 | 2026-10-30 | Task 162331 candidate bug: main map draws a solid line whatever line style was saved | Not filed; map drawing part is still pending per dev note, may be in progress | Ask the dev whether it is in scope of the pending work | OPEN |
| PQ-05 | 2026-10-30 | Task 162331 requirements 3, 9, 10, 11, 13 NOT TESTED (map selection, manual drawing, points, path customization, preview) | Pending per dev note (Vinh Tran) | Re-test when the dev reports them delivered; verdict stays INCONCLUSIVE until then | OPEN |
| PQ-06 | 2026-10-30 | Route AI_QA_TEST_ROUTE_FS_1030 (map element 29168) left in QA | Kept for the user's review | Delete after the user confirms; update the ledger | OPEN |
| PQ-07 | 2026-11-03 | Broadcast create: all channels off shows no "Enable at least one delivery channel." helper and Next stays enabled (Category/Priority set) | Requirement B002-REACH-06 (ADO 161040); re-checked twice on 5.0.0.1043; Playwright BC-VAL-02 (test.fail); evidence F:\360Plus_Playwright\logs\BC-VAL-02_all_channels_off.png | Live ADO duplicate search, then ask the user whether to file | OPEN |
