# QA Runner checkpoint P (2026-12-14 ~13:40; last commit 60fcc08; extension tests 325/325)
Supersedes O for state. Rules unchanged, plus NEW rule one-tab-per-profile (Vu 2026-12-14, `.claude/rules/one-tab-per-profile.md`): each helper Chrome profile uses ONE tab; launchers run `knowledge/tools/chrome_one_tab.mjs <port>` (opens fresh tab, closes the rest, maximizes; ports 9231-9236 only); never close the last tab (it quits Chrome); never run chrome_one_tab on a port in use by a running helper. "How to process a result" in N still applies. No runs are active at this checkpoint.

## Merged and pushed this chat
Sites Grid pass3 fs (a2d4084, 3 hints), Broadcast Settings pass2 fs (4b0048a, 5 step texts), rule commit 60fcc08.
No merge (0 qualifying hints): Home pass2 fs P2 (2 candidates, both compound), WS General Alerts pass2 fs P2 (77 candidates, none qualify), User Detail pass2 fs P2 (26 candidates, compound/record-specific), Workspace Settings pass2 fs P2 (4 candidates, compound/unreachable).

## Result dirs (all processed)
Home P1 /f/Claude_codex_work/a1/home-pass2-fs-P1 -> P2 a1 (0 hints). Broadcast Settings P1 a2/...-S1-P1 -> P2 a2 ...-cx-P2 (merged). Alerts P1 a5/...-S3-P1 -> P2 a5 ...-cx-P2 (0). User Detail P1 a4/user-detail-pass2-fs-cx-P1 -> P2 a4 (0). Workspace Settings P1 a3/workspace-settings-pass2-fs-cx3-P1 (14 PROBED, viewport 1536x730) -> P2 a3 (0).

## State of the environment
- agy quota exhausted ("Individual quota reached", 429) at 13:07, resets about 15:20. Do not retry agy before then; give offline P2 to Codex via `bash $TEMP/hints_codex_gen.sh` (see O for generators; Codex dirs live under /f/Claude_codex_work/<aN>/ because codex-run refuses other workdirs).
- Chrome ports 9231-9234 up, one tab each. 9235 and 9236 are DOWN (closed the last tab): relaunch with chrome.exe --remote-debugging-port=<p> --remote-allow-origins=* --user-data-dir=F:\Claude_codex_work\chrome_profile_a4 (9235) / chrome_profile_a5 (9236) / chrome_profile_a3 (9234), start URL https://qaweb360plus.360awareqa.com/aware/workspace-settings, wait ~35 s, then `node knowledge/tools/chrome_one_tab.mjs <port>`.
- Site root `/` renders blank in some profiles (9231, 9234): use the deep link /aware/workspace-settings.
- Residue (UI only): 9233 tab on Settings after one-tab reset; earlier Teams search "KV Team 1" residue gone with the old tab. Device Forward template sort residue stays in Workspace/Test_Data_Ledger.md.

## Lessons this chat
- Full-screen P2 passes now mostly yield 0 hints: remaining steps are compound, record-specific or state-dependent. More P1/P2 on already-covered workbooks has low value.
- agy hydrogen headless P1 fails on "command permission"; neon P1 produced no findings.md (user-detail): use Codex/Sonnet for browser P1.

## Ideas not yet done
Populated team/site P1 for the Details workbooks (empty team hid data-driven steps); reports-analytics (Codex/Sonnet); a decision on whether to keep running P2 on the remaining workbooks given the 0-hint yield.
