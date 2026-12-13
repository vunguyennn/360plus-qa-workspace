# QA Runner checkpoint L (2026-12-13 ~12:45; last commit 597429b "Map Cesium Bookmarks pass2 test"; extension tests 267/267)
Supersedes K for state; K/J/D rules unchanged (Codex only, no Claude subagents, Claude merges via runner_merge.sh, check "clean" BEFORE cp, helper tests only as NEW files, commit + push per batch). Vu said "dừng tất cả" at ~12:40: all Codex runs killed, nothing running. agy still failing (headless permission auto-deny): do not use.

## Merged since K Addendum 2
- Team Grid pass3s (2 hints), Encryption Key pass3 (3 text maps, 12 occurrences) -> commit b0addcf.
- No-new-hint batches (test-only files): Broadcast Settings pass3 (5644c7a), Home Page R5.0 pass4 (d6e7576), Map Cesium Bookmarks pass2 (597429b).

## PENDING P2 (P1 done, not hinted)
- a5 interactive-dashboards-pass4 (16 PROBED / 7 NR): `bash knowledge/tools/runner_hints.sh a5 interactive-dashboards-pass4 Interactive_Dashboards_Automation_Test_Cases.xlsx <P1>/inventory.md <P1>/findings.md` (P1 = /f/Claude_codex_work/a5/interactive-dashboards-pass4-P1). Check the workbook exists in Test Cases (Home page file is `R5.0` with a dot, not `R5_0`).

## KILLED mid-run (no result; redo with new id suffix)
a1 export-project-data-pass3, a2 archive-device-log-pass3, a3 user-detail-r50-pass3, a4 anzctc-icon-set-pass2 (all P1, read-only, nothing to restore). Chrome windows 9231-9236 left open (signed in).

## P1 yield notes (skip or redesign)
- Audit Logs Broadcast Events pass3r: 4 PROBED; Audit Logs View Page pass3: 2 PROBED; Map Annotate Pen pass2: 4 PROBED; Push To Talk pass2: 1 PROBED (Settings steps NOT REACHABLE: brief forbids Settings); Workspace Settings pass3r: failed (findings.md missing, script text in report.md, Settings forbidden). Settings-heavy workbooks need a brief that allows opening (not saving) Settings pages, or stay manual.
- Push To Talk probe opened Chat: Chat unread badge 3 -> 2 (not restorable, user-level state only).
- P2 on workbooks whose probed steps are already hinted yields 0 hints (Broadcast Settings, Home R5.0, Map Cesium): only run P2 when P1 has >=5 PROBED steps WITHOUT existing hints.

## Gotcha
`runner_wait.sh mark` right after launching a new run also marks runs that finished meanwhile as handled (a3/a5 P2 were missed once). Before `mark`, list finished logs: `for l in /f/Claude_codex_work/a*/*/run.log; do grep -q "codex-run end" $l && echo $l; done` and process them first.

## Other candidates not yet run
Portal Global Settings pass3 (settings-heavy), Sites Grid, Operational Log, Reports Analytics, Recipient Lists, Media Player (agy failed earlier), REST API (no candidates), Broadcast Event Response (no inventory).
Vu todo: reload unpacked extension, check catalog + arrows on real Chrome.
