# QA Runner checkpoint K (2026-12-13 ~00:20, commit after Broadcast Events pass 4; extension tests 251/251)
Supersedes J. Rules in D unchanged (Codex only, no Claude subagents, Claude merges via runner_merge.sh; agy out until ~09:00 12-13).
STATE: Codex "workspace out of credits" (a1 alerts-settings-pass3-P1, a3 team-grid-pass3-P1, a4 subsite-grid-pass3-P1, a5 route-enhancements-pass3-P1; a2 broadcast-events-r50-pass4-P1 not checked). STOP. Wait for Vu to say credits refilled, then relaunch with new id suffix (e.g. pass3r).
Merged this session: Broadcast Events R5.0 pass3r, Manage Devices pass3, Team Details pass4, Broadcast Templates R5.0 pass3b, Main Map pass4, Site Details pass3 (conflict with Main Map block resolved, kept both), DLA R5.0 pass3, Subsite Details pass3b, Broadcast Events pass4.
Pending P1 to relaunch: alerts-settings-pass3 (a1), team-grid-pass3 (a3), subsite-grid-pass3 (a4), route-enhancements-pass3 (a5); a2 broadcast-events-r50-pass4-P1 result to check (findings.md in its dir) then P2 if >=5 PROBED.
Lessons: runner_merge exit/CONFLICTS must be checked BEFORE cp (cp of conflicted file broke every test once). Helpers may overwrite existing test files: copy helper tests only as new files (keep repo version). Old pin tests need the newly hinted step removed from their manual list. Chrome ports die often; relaunch with user-data-dir F:\Claude_codex_work\chrome_profile[_a2.._a5]; sign-in persisted.
Vu todo: reload unpacked extension, check catalog + arrows on real Chrome.

## Addendum 2026-12-13 ~11:45 (credits refilled; agy usable again, Vu asked for 5 Codex + 1 agy)
In flight (all P1, read-only): a1 alerts-settings-pass3s (9231), a2 broadcast-events-r50-pass4r (9233), a3 team-grid-pass3r (9234), a4 subsite-grid-pass3r (9235), a5 route-enhancements-pass3s (9236), agy hydrogen media-player-pass3 (F:\Claude_agy_work\media-player-pass3-P1, port 9232, profile F:\Claude_agy_work\chrome_profile). a1/a5 first tries (…pass3r) failed: Chrome stuck on /initial-landing loading screen (wait ~15 s after launching Chrome before dispatching). Ignore "out of credits" lines in old a*/*/run.log.
Next: on each DONE (runner_wait.sh): P1 with >=5 PROBED -> P2 same agent (runner_hints.sh, agy: runner_hints_agy.sh); else next P1 (candidates: Encryption Key, Broadcast Settings, Workspace Settings, REST API (18 steps, none), Audit Logs Broadcast Events, Broadcast Event Response). Merge: check runner_merge.sh prints "clean" BEFORE cp; copy helper tests only as NEW files (helper may overwrite existing test files); drop newly hinted steps from old pin tests.

## Addendum 2 (2026-12-13 ~12:15, Vu: agents STOPPED, handoff to new chat; extension tests 257/257, last commit "Broadcast Events R5.0 pass 4r hints")
All Codex runs finished; none running. agy failed (headless: command permission auto-denied, no output) - do not use agy until its allow-rule is fixed.
Merged since: Subsite Grid pass3r, Alerts Settings pass3s, Broadcast Events R5.0 pass4r.
PENDING P2 (P1 done, not yet hinted; run `runner_hints.sh <aN> <id> <wb> <P1dir>/inventory.md <P1dir>/findings.md`; P1 dir = F:\Claude_codex_work\aN\<id>-P1):
- a3 team-grid-pass3s (21 PROBED) -> Team_Grid_Automation_Test_Cases.xlsx
- a4 broadcast-settings-pass3 (8) -> Broadcast_Settings_Automation_Test_Cases.xlsx
- a5 encryption-key-pass3 (7) -> Encryption_Key_Test_Cases_ENCKEY.xlsx
P1 to REDO (no probe: Chrome/landing or 0 PROBED): a1 audit-logs-broadcast-events-pass3 (0 PROBED, 4 NR; check why), a2 workspace-settings-pass3 (ECONNREFUSED x8: relaunch port 9233 then redo; new id suffix), a5 route-enhancements-pass3s (2 PROBED, low yield: skip), media-player-pass3 (agy failed).
Other candidates: Audit Logs View Page, Broadcast Event Response, REST API (no candidates).
