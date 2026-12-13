# QA Runner checkpoint M (2026-12-13 ~21:55; last commit 256e369 "WS General Alerts pass1 hints"; extension tests 291/291)
Supersedes L for state. Rules in K/D unchanged. STOP: all 5 Codex agents hit "workspace out of credits" at 21:53. Wait for Vu to say credits refilled, then relaunch with new id suffix. agy (hydrogen reports-analytics-agy-pass4-P1) may still be running (separate account; ends by itself, 90 min cap) - check `/f/Claude_agy_work/reports-analytics-agy-pass4-P1/run.log` for "agy-run end", then `findings.md` (may be missing).

## Merged since L (all committed + pushed)
Interactive Dashboards pass4 (1 hint), User Detail R5.0 pass3b (Live Links), Workspace Settings pass3t (3 panels; pin test cleaned), Recipient Lists pass1 (Show/Hide Columns), All Dashboard pass1 (column chooser), Sites Grid pass3 (row menu), WS General Alerts pass1 (2 nav links + 3 status cards). Test-only batches (no new hints): Broadcast Settings pass3, Home R5.0 pass4, Map Cesium pass2, Operational Log pass4, Projects/Warrants pass3, Archive Device Log agy-sonnet, Media Player pass3b.
NOT merged (conflict with deliberate manual pins, reverted): Main Map pass5 ("Open Control Panel"/"Open Filter" are state-dependent toggles), Shell Help Misc pass4 ("Open the dashboard" first row is ambiguous).

## Relaunch list (no result, redo with new suffix; Chrome windows 9231-9236 + agy 9232 left open, signed in)
- a1 alert-center-pass2 (P1, killed by credits; no findings.md)
- a2 all-dashboard-ni-pass1 (P1, no findings.md)
- a4 improved-navigation-pass2 (P1, no findings.md)
- a3 ws-general-devices-pass1 (P1; 3611 candidate lines, large) and a5 ws-general-encryption-pass1 (P1) just launched, failed at once.
Pending P2: none. P1 not probe-able: Broadcast Event Response (needs emailed response link; only /security landing), KMI Plus and "map element test case" (Runner rejects format).
Inventories for the new workbooks: /f/Claude_codex_work/_inv/inventory_*.md (copied). Settings-style P1 needs EXTRA="Clarification: 'no settings' means never change or Save..." env in runner_probe.sh.

## agy changes (Vu 2026-12-13)
- Fixed agy headless permission: ~/.gemini/antigravity-cli/settings.json now has permissions.allow command(node), command(node *), command(C:\Program Files\nodejs\node.exe *) (backup settings.json.bak_20261213). Tested OK.
- agy-run.sh has a 3rd slot `sonnet` = claude-sonnet-5-5-medium (Vu explicit one-off, 2026-12-13); runner_probe_agy.sh honours AGY_SLOT. Rule file agy-helpers.md still says neon/hydrogen only: update it if Vu wants sonnet permanent. Uncommitted: agy-run.sh, runner_probe_agy.sh, runner_hints_agy.sh.
- agy sonnet P1 (archive-device-log) worked; it needs sandbox bypass for the CDP port (observed).

## Lessons
- P2 gives 0 hints when probed steps already have hints or targets are record-specific; only worthwhile for NEW workbooks (inventory not yet hinted) - recent hits came from new workbooks.
- Before `runner_wait.sh mark`, process finished logs; several P2 results were found only by manual scan.
- Opening many tabs in a Chrome retry loop leaves dozens of tabs: use one `cdp.mjs new` then poll tabs only.
- Vu: when chat gets long/auto-compacts, stop and give a handoff prompt (memory handoff-on-long-chat).

## Addendum (2026-12-13 ~22:05, Vu: "agy làm xong rồi ghi checkpoint và đưa handoff")
agy hydrogen reports-analytics-agy-pass4-P1 ended exit=3 after ~85 min (tool task hit 1198 s, no findings.md/report.md written; left 2 QA tabs open on port 9232, closed by Claude). Result: NOTHING usable, redo later (agy is slow on big Reports pages; prefer Codex or sonnet slot). No agent is running now (Codex out of credits since 21:53; agy done). Last commit before this addendum: ead6d4d; extension tests 291/291.
