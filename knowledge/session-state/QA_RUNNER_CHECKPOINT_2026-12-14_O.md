# QA Runner checkpoint O (2026-12-14 ~12:00; last hint commit 0a4c719; extension tests 314/314)
Supersedes N for state. Rules unchanged (probe-fullscreen, runner_merge "clean", full suite, commit+push with Co-Authored-By Claude Sonnet 5.5, no force-push). "How to process a result" in N still applies.
Vu (12:00): a NEW chat is taking over; this chat stops assigning work. The new chat processes the result dirs below. Sonnet subagents of the old chat cannot be resumed, but they write their files into the dirs, so just read the dirs.

## Merged and pushed this chat
Subsite Grid pass3 fs (e159483, 1 hint), Projects/Warrants pass4 fs (681c2e5, 7 texts), Interactive Dashboards pass5 fs (327749e, 1 hint), WS General Media Player pass4 fs (0a4c719, 4 texts). Subsite Details pass4 (cb951a8) came from the previous coordinator.
No merge (0 qualifying hints): site-details pass6 P2 (Codex a1), operational-log pass5 P2.

## Results waiting to be processed (read findings.md / report.md; >=5 PROBED without hint -> P2)
- Codex a1 P1 home-pass2-fs DONE: /f/Claude_codex_work/a1/home-pass2-fs-P1 (viewport 1536x730) -> needs P2 (workbook Home_Page R5.0: check `ls "Test Cases"`; inventory /f/Claude_codex_work/_inv/inventory_Home_Page_Test_Cases_R5_0.md).
- Sonnet P2 sites-grid-pass3-fs-S2 DONE, NOT MERGED YET: /f/Claude_agy_work/sites-grid-pass3-fs-S2-P2 (3 new hints: Open Quick Actions for row 1., Select Photo., Select Select All.; gated SITE-AUTO- on /aware/manage/sites; new test sites_grid_pass3_fs_hints.test.cjs, no old test edited). Merge first: runner_merge.sh must print clean, cp merged.js, copy the new test, full suite, commit+push.
- Sonnet P1 broadcast-settings-pass2-fs-S1 DONE (43 PROBED, 21 NOT REACHABLE; sort of Broadcast Templates restored to Created descending, a mistakenly ticked Recipient Lists row unticked): /f/Claude_codex_work/a2/broadcast-settings-pass2-fs-S1-P1 -> needs P2 (workbook Broadcast_Settings_Automation_Test_Cases.xlsx, inventory /f/Claude_codex_work/_inv/inventory_Broadcast_Settings_Automation_Test_Cases.md)
- Sonnet P1 ws-general-alerts-pass2-fs-S3 DONE (14 groups PROBED, 7 NOT REACHABLE: Status Label (toggle Off), FX alerts, Resolve Alert, downloads, Audit Logs): /f/Claude_codex_work/a5/ws-general-alerts-pass2-fs-S3-P1 -> needs P2 (workbook Workspace_Settings_General_Alerts: ls Test Cases). Chrome 9236 EXITED (ECONNREFUSED): relaunch with --remote-debugging-port=9236 --remote-allow-origins=* --user-data-dir=F:\Claude_codex_work\chrome_profile_a5 before any new probe. Residue: none saved.
- agy neon P1 user-detail-pass2-fs-agyN (port 9235): /f/Claude_agy_work/user-detail-pass2-fs-agyN-P1 (still running at checkpoint time)
- agy hydrogen P1 workspace-settings-pass2-fs-agyH (port 9232): /f/Claude_agy_work/workspace-settings-pass2-fs-agyH-P1 (run.log had only the start line after 15 min: probably stuck or permission-denied like media-player; do not loop retries, give the work to Sonnet/Codex if empty)
Generators: P1 brief `sed '/^cd \/f\/Claude$/,$d' knowledge/tools/runner_probe.sh > $TEMP/brief_gen.sh`; P2 offline dir `sed '/^cd \/f\/Claude$/,$d' knowledge/tools/runner_hints_agy.sh > $TEMP/hints_gen.sh` then `bash $TEMP/hints_gen.sh agy <id> "<Workbook.xlsx>" <inventory> <findings>` and append the Addendum (copy it from /f/Claude_agy_work/sites-grid-pass3-fs-S2-P2/brief.md). For Codex P2 use `sed '18,$d' knowledge/tools/runner_hints.sh`, append Addendum, then launch `CODEX_AGENT=a1 bash knowledge/tools/codex-run.sh terra <dir> <dir>/brief.md <dir>/run.log`.

## Lessons this chat
- Windows 9231/9232/9233/9234/9236 each have an OLD first tab with viewport ~1038px; `cdp.mjs new <url>` tabs have 1536x730. Helpers must open their own tab (briefs now say so). Chrome 9231 root URL `/` renders blank in its profile: use deep link https://qaweb360plus.360awareqa.com/aware/workspace-settings (loads in ~15 s).
- Chrome 9235 (profile chrome_profile_a4) had died; restarted with `--remote-debugging-port=9235 --remote-allow-origins=* --user-data-dir=F:\Claude_codex_work\chrome_profile_a4`.
- Do not give a workbook to two helpers at once (media-player was duplicated once and stopped).
- agy hydrogen P1 (browser) fails headless with "command permission" auto-denied (media-player 11:37); neon P1 works. agy hydrogen offline P2 works.
- Site-details (29 PROBED) and operational-log yielded 0 hints: many steps are row-shared, compound or pinned manual.
- Residue (UI only): port 9233 old tab left at Reports > All Events; Manage > Teams search box still "KV Team 1" in that old tab.

## Ideas not yet done
Redo at full screen: user-detail (running), operational-log done, sites-grid (P2 running), broadcast-settings, ws-general-alerts (running), home (P1 done), workspace-settings (running). Populated team/site P1 for the details workbooks. Reports-analytics (use Sonnet/Codex).
