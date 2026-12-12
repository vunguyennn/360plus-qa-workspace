# QA Runner checkpoint B (2026-12-12, after commit "Archive Device Log hints"; extension tests 95/95)
Read first: QA_RUNNER_MASTER_PLAN.md (roles, P0-P4), this file overrides its queue status. Standing order from Vu: keep a1-a4 (Codex) + agy busy across ALL 36 workbooks in `Test Cases\`, assign the next task as soon as an agent finishes, never wait for Vu; stop an agent only on quota-out/refusal.

## Loop (per finished run)
1. `bash knowledge/tools/runner_wait.sh` (background, its own call) returns the next finished run; list RUNNING logs: `for l in /f/Claude_codex_work/a*/*/run.log /f/Claude_agy_work/*/run.log; do grep -q "run end" $l || echo RUNNING $l; done`.
2. P1 result (findings.md + report.md): read probed/NR counts and any "changed/restored" lines (note residue), then `runner_hints.sh <agent> <id> <Workbook.xlsx> <inventory.md> <findings.md>` (agy: `runner_hints_agy.sh`, `AGY_SLOT=hydrogen` if neon fails).
3. P2 result: `runner_merge.sh <P2-dir>` (3-way vs BASE_COMMIT; if CONFLICTS, keep both adjacent lookup lines, strip markers with sed, `node --check`), `runner_merge_check.sh merged.js <findings...>`, copy merged.js to guided-steps.js + the helper's new tests/*.cjs, CHECK the test has no read of inventory.md/findings.md (helper scratch), run full suite, check no hard-coded record ids, commit only Tools/QAChromeExtension, push.
4. Dispatch next, then `runner_wait.sh mark` (own call), then `runner_wait.sh` in background (own call).
Probe dispatch: `EXTRA="..." bash knowledge/tools/runner_probe.sh <a1..a4> <port 9231/9233/9234/9235> <id> <inventory.md> <reference findings.md>`. Inventories: `F:\Claude_codex_work\{inv2,a2\settings-P0,a3\broadcast-map-P0,a4\reports-misc-P0}\inventory_<Workbook>.md`.
agy: offline work only (Chrome probes by agy failed twice: Team_Details); slot neon once failed "empty conversation id" (retry on hydrogen worked).

## Merged into guided-steps.js (committed, pushed)
Manage Devices/Rules(2 in catalog), Alert Center, Navigation, Sites Grid, Subsite Grid, Team Grid, Workspace Settings, Reports Analytics(4), Projects/Warrants/Files/Notes/Rules/Targets, Broadcast Events, Alerts Settings, Export Project Data, Site Details (2 passes), Interactive Dashboards, Operational Log, Broadcast Settings, Portal Global Settings (1 hint), Map Annotate Pen, Audit Logs Broadcast Events, Map Cesium Bookmarks, Archive Device Log.

## In flight at checkpoint (results land in the dirs below; the next session processes them)
- a1 `F:\Claude_codex_work\a1\subsite-details-P1` -> then P2 hints (inventory inv2\inventory_Subsite_Details_Test_Cases_Grouped.md)
- a2 `a2\encryption-key-P2` -> merge (ENCKEY hints)
- a3 `a3\team-details-P1` -> then P2 (inv2\inventory_Team_Details_Automation_Test_Cases.md)
- a4 `a4\route-enhancements-P1` -> then P2
- agy `F:\Claude_agy_work\coverage` (offline coverage report coverage.md/json over 36 workbooks) -> read it, use it to pick the next workbooks

## Still to do (no run yet)
Media_Player (MEDIA), Push_To_Talk_Zello, Shell_Help_Search_Dashboards_Misc, ANZCTC_Icon_Set, Reach_Portal_Licensing, Manage_Devices rest (needs smartphone app >=4.7), Reports_Analytics more probing, Subsite_Details P2, Team_Details P2, Alert Center wizard (typed fixture; Claude/Vu), Workspace_Settings unprobed; `User test case.xlsx` + `map element test case.xlsx` not Runner format (conversion); Broadcast_Event_Response + REST_API manual.
Then P3: add finished workbooks to catalog/index.json (+packaged xlsx, tests), Vu reloads extension, Claude live-checks arrows in main Chrome; update qa_runner_queue.json (stale).

## Notes for Vu / residue
- Interactive_Dashboards probe added a "Recently Visited" entry (Home shows testnn55), not restorable.
- Portal probe: opened Playback by mistake, map center moved (23.4,93.3 z3 -> 0,0 z2), not verified restored. Cesium probe: exited playback, view looks same, numeric center not measured.
- Archive probe typed "Smartphone Test" in device search then cleared (verified). Operational log Notes sort changed then restored. Site Details device category filter changed then restored to All.
- Open: case 020 mentions Rule Subtitle absent in filter drawer (ask BA); QA_Build_Version.md has ~145 stray lines from commit ba14949; add residue lines to Workspace\Test_Data_Ledger.md.
