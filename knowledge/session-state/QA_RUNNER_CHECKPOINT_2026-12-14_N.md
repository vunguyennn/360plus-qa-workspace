# QA Runner checkpoint N (2026-12-14 ~11:40; last commit f8b0a37; extension tests 304/304)
Supersedes M for state. Rules in K/D unchanged. NEW RULE (Vu 2026-12-14): every probe at FULL SCREEN (viewport ~1536x728), never shrink; `node knowledge/tools/chrome_maximize.mjs <port>` before launching (runner_probe*.sh do it); rule file `.claude/rules/probe-fullscreen.md`, memory probe-fullscreen-rule.
Vu also allowed (this session) Claude Sonnet medium SUBAGENTS (Agent tool, model sonnet, effort medium, background) as probe/P2 workers, 3 of them, plus Codex (credits back) and 2 agy (hydrogen, neon). Subagents live only inside the Claude session that spawned them: a new chat cannot resume them, so start a new chat only after they finish (or accept losing unfinished P1).

## Merged and pushed this session
Alert Center pass2 (3 hints, e24ed0f), Improved Navigation pass2 (3, c05c2bc), Reports Analytics pass5 fs (1, 1ff22a3), WS General Devices pass2 fs (2, dcb7b79), Team Details pass4 fs (Overview tab, 0c89127), All Dashboard NI pass2 fs (6 texts, f8b0a37). Rule commit bbe7eb9. Test-only/no merge: ws-general-encryption (pass1/pass2: 0 hints, all manual), manage-devices pass2 fs (0 hints), team-grid pass3 fs (nothing new), anzctc, portal-global (Portal not linked), all-dashboard-ni pass1 at 1038px (superseded).
Ledger: Device Forward template list sort "Created: descending" is RESIDUE (Workspace/Test_Data_Ledger.md).

## Running at checkpoint time (results land in these dirs)
- agy hydrogen P2 subsite-grid-pass3-fs-agyH: /f/Claude_agy_work/subsite-grid-pass3-fs-agyH-P2 (offline; merge via runner_merge.sh, then copy hints + test)
- agy neon P1 projects-warrants-pass4-fs-agyN, port 9235: /f/Claude_agy_work/projects-warrants-pass4-fs-agyN-P1
- Codex a1 P1 site-details-pass4-fs, port 9231: /f/Claude_codex_work/a1/site-details-pass4-fs-P1
- Sonnet S1 (id aa597dabd20e84313) P1 team-details-pass5-populated, port 9233: /f/Claude_codex_work/a2/team-details-pass5-populated-S1-P1
- Sonnet S2 (id a1165ac06dae16799) P1 subsite-details-pass4-fs, port 9234: /f/Claude_codex_work/a3/subsite-details-pass4-fs-S2-P1
- Sonnet S3 (id a0b86037a4c358b79) P1 interactive-dashboards-pass5-fs, port 9236: /f/Claude_codex_work/a5/interactive-dashboards-pass5-fs-S3-P1
Done, P2 not yet run: subsite-grid P1 (Codex a1, /f/Claude_codex_work/a1/subsite-grid-pass3-fs-P1: 16 PROBED) -> its P2 is the hydrogen run above.

## How to process a result (worked this session)
1. P1 findings.md: if >=5 PROBED without hints -> P2. Generate the P2 dir offline with `sed '/^cd \/f\/Claude$/,$d' knowledge/tools/runner_hints_agy.sh > $TEMP/hints_gen.sh` then `bash $TEMP/hints_gen.sh agy <id> "<Workbook.xlsx>" <inventory.md> <findings.md>`; append an Addendum (remove newly hinted steps from the OLD test manual list, new test file, hint only single state-independent control, never hard-code ids, no questions) and run it with `bash knowledge/tools/agy-run.sh hydrogen|neon <P2dir> <P2dir>/brief.md <P2dir>/run.log` in background, or give the offline task to an idle Sonnet. Codex: `runner_hints.sh a1 <id> <wb> <inv> <findings>`.
2. Merge: `bash knowledge/tools/runner_merge.sh <P2-dir>` must print "clean"; read `diff <(git show HEAD:Tools/QAChromeExtension/guided-steps.js) /f/Claude_codex_work/_merge/merged.js`; cp merged.js to Tools/QAChromeExtension/guided-steps.js; copy only new test + edited old tests; `node --check`; `grep -c '^<<<<<<<'`=0; full suite in Tools/QAChromeExtension (`node --test --test-isolation=none --test-timeout=15000 tests/*.test.cjs`, expect 0 fail; in the offline copy 2 path tests always fail, that is fine); commit with Co-Authored-By Claude Sonnet 5.5 + push.
3. P1 brief helper (no launch): `sed '/^cd \/f\/Claude$/,$d' knowledge/tools/runner_probe.sh > $TEMP/brief_gen.sh` then `EXTRA="..." bash $TEMP/brief_gen.sh <aN> <port> <id> <inventory> [reference]`.
4. Chrome windows 9231-9236 are open, maximized, signed in (profiles chrome_profile, a2..a5; agy chrome_profile at 9232). If a port is down: start chrome.exe with --remote-debugging-port, --remote-allow-origins=*, --user-data-dir, `cdp.mjs <p> new <url>`, wait ~30 s, then chrome_maximize.mjs.

## Ideas not yet done
Redo at full screen: ws-general-alerts, media-player, broadcast-settings, home, user-detail, operational-log, sites-grid, workspace-settings (merged earlier from 1038px probes). Populated-team/site P1 for the details workbooks (empty team 00sv hid data-driven steps). agy reports-analytics (agy too slow, use Sonnet/Codex). `agy-helpers.md` rule still lists only neon/hydrogen (sonnet slot in agy-run.sh is a one-off).
