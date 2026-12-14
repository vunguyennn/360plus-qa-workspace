# QA Runner checkpoint T (2026-12-14 ~22:35; extension tests 357/357)
Supersedes S for state. Batch: 3 Codex + 2 Sonnet P1 full-screen probes, agy P2 offline. No runs active; nothing unmerged.

## Results
- Export Project Data fs: Codex a1 P1 (7 PROBED, 7 NOT REACHABLE) + agy P2 -> 1 hint merged (`Open Preview`, project-export-data-formats-next-button, step 5 of EXPORT-PROJECT-DATA-AUTO-020), commit e080411.
- Encryption Key ENCKEY fs: Codex a3 P1 (13 PROBED, 4 NR) + agy P2 -> 0 hints. WEAK probe: the helper read "no settings" as "do not expand the Encryption Key panel"; Settings > General panels (expand/collapse is not a change) were never opened. Redo with an explicit addendum (expanding mat-expansion-panel is allowed, Cancel/Esc after).
- Manage Devices fs: Codex a2 P1 INVALID: port 9233 profile (chrome_profile_a2) landed on the identity-service consent page (HTTP 504), no controls inspected. agy P2 stopped. Needs Vu to sign in/consent in the 9233 window, then rerun `runner_probe.sh a2 9233 manage-devices-fs <inv>`.
- Broadcast Event Response fs: Sonnet a4 P1: all 11 worklist rows NOT REACHABLE (start in Outlook or on a tokenised response link). No P2 needed; workbook stays manual for those steps.
- Interactive Dashboards fs: Sonnet a5 P1 (findings.md transcribed by coordinator, the subagent could not write files: tell Sonnet briefs to return text) + agy P2 -> 0 hints (AI_QA_TEST_ID_Base/Empty dashboards do not exist; compound/record-specific steps). agy's regression test not merged (no behaviour change).

## Lessons
- Sonnet subagents (Agent tool) are refused Write for report files: put "return findings.md content as text" in the brief or let the coordinator write it.
- Check P1 findings before launching agy P2: a 504/consent P1 or an all-NOT-REACHABLE P1 gives nothing to build (I wasted two agy launches and killed them).
- A stray row-menu click on a4 opened Manage User in a second tab (closed, no edit).

## Environment
ALL STOPPED at Vu request (22:40): helper Chrome 9231, 9233-9236 closed (9232 never used), no codex/agy/Sonnet runs active. Relaunch: chrome.exe --remote-debugging-port=<p> --remote-allow-origins=* --user-data-dir=F:\Claude_codex_work\chrome_profile[_a2|_a3|_a4|_a5] (9231=chrome_profile, 9233=a2, 9234=a3, 9235=a4, 9236=a5) with start URL https://qaweb360plus.360awareqa.com/aware/workspace-settings, wait ~35 s, then chrome_one_tab.mjs <port>; 9233 needs Vu to sign in/consent first. Residue: none new (Scope device ticked but never applied; list search cleared; Grid/List restored).

## Next (if Vu wants)
Manage Devices rerun after sign-in at 9233; ENCKEY rerun with addendum; Encryption Key (second workbook: Workspace_Settings_General_Encryption_Key_Test_Cases, inventory in _inv) not probed; real-page check of Team Test and Overview hints.
