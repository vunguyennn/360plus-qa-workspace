# QA Runner checkpoint D (2026-12-12, after commit 412849a; extension tests 134/134)
Read checkpoint B for the loop, C for context; this file overrides them. Standing orders unchanged: keep a1..a4 (Codex, ports 9231/9233/9234/9235) busy over all workbooks, no waiting for Vu; stop an agent only on quota-out/refusal. Vu logged in a fresh Codex account 2026-12-12 (a1..a4 OK). Vu also allowed ONE Claude subagent (Agent tool, model sonnet, offline P2 only): dir prep with `knowledge/tools/runner_hints_claude.sh sub <id> <wb.xlsx> <inventory> <findings>` -> `F:\Claude_claude_work\<id>-P2`, then spawn Agent (sonnet, background) with the brief.
HARD RULE learned: `runner_merge.sh` prints "CONFLICTS" but exits 0. Always check its output; conflicts so far were always two adjacent forStep lookup lines or two adjacent const blocks: keep both (sed delete marker lines), `node --check`, grep -c '^<<<<<<<' must be 0.

## Merged since C (all pushed)
Shell Help Misc, Main Map, Home Page, User Detail, KML Network Links, Device Log Archive R5.0, Recipient Lists, All Dashboard (adds XPath support in the target resolver), Interactive Dashboards R5.0 (2 hints), Broadcast Templates R5.0 (2 hints). Reach Portal: no hints (all NOT REACHABLE), nothing merged. Broadcast_Event_Response: public response page needs a link, probes reach only /projects: keep manual.

## In flight (results land in dirs; process them: P1 -> runner_hints.sh, P2 -> merge)
- a1 `a1\team-details-pass2-P1` (then P2 inv `inv2\inventory_Team_Details_Automation_Test_Cases.md`)
- a2 `a2\broadcast-events-r50-P1` (inv `F:\Claude_agy_work\inv4-P0\inventory_Broadcast_Events_Test_Cases_R5_0.md`)
- a3 `a3\subsite-details-pass2-P1` (then P2, inv `inv2\inventory_Subsite_Details_Test_Cases_Grouped.md`)
- a4 `a4\anzctc-icon-set-P2` (P1 done, findings in `a4\anzctc-icon-set-P1`)
- agy idle (offline only); Claude subagent idle.

## Not started
Broadcast_Events_Automation (done earlier), Workspace Settings_* dup workbooks (Alerts/Devices/Encryption/Media = same content as ALSET/DEVSET etc; check catalog), Main_Map more probing (only 5 hints for 1635 candidates), Device_Log_Archive R5.0 more, Alert Center wizard (typed fixture), User test case / map element test case (not Runner format, need conversion), REST_API (manual), Reach Portal (blocked). P3: catalog/index.json for finished workbooks + packaged xlsx + tests, Vu reloads extension, live arrow checks in main Chrome; update qa_runner_queue.json (stale since 16:25).

## Residue
Probes only left View Page audit lines and closed tabs; Recipient Lists and Route probes: see earlier checkpoints. Nothing else changed in the app.

## UPDATE after commit 1b5c553 (tests 137/137) — handoff point
Merged since the list above: ANZCTC Icon Set (3 hints, 438 occurrences).
In flight now: a1 `a1\team-details-pass2-P1` (then P2); a2 `a2\main-map-pass2-P1` (then P2, inv `F:\Claude_agy_work\inv3-P0\inventory_Main_Map_Test_Cases_V3_5.md`); a3 `a3\subsite-details-pass2-P2` (merge; BASE_COMMIT in dir, inv2 inventory); a4 `a4\workspace-settings-pass2-P1` (then P2, inv `a2\settings-P0\inventory_Workspace_Settings_Automation_Test_Cases.md`). Claude Sonnet subagent `F:\Claude_claude_work\broadcast-events-r50-P2` (offline P2; the old chat that spawned it will be gone, so read its report.md there when done, then merge with runner_merge.sh, review the diff, copy its tests/broadcast_events_r50_hints.test.cjs). Idle: agy.
