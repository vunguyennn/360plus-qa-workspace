# QA Runner dispatch bridge (Claude / Codex / agy share this file)

Purpose: whichever agent is the coordinator (Claude, or Codex / agy when Claude's usage runs out) dispatches QA Runner work the same way. Written 2026-12-16 from the live session. Rule sources: `.claude/rules/codex-helpers.md`, `agy-helpers.md`, `one-tab-per-profile.md`, `probe-fullscreen.md`, `test-data-safety.md`; standing handoff `knowledge/session-state/QA_RUNNER_RESUME.md`; latest `knowledge/session-state/QA_RUNNER_CHECKPOINT_*` (newest letter wins).

Reply to Vu in Vietnamese, short, result first, counts and paths. Never print or write credentials; never type passwords (Vu signs in).

## 0. Roles
- Coordinator (you): reads checkpoint, launches helpers, reads their output, merges, commits, pushes, writes the checkpoint. Thinking (verdicts, merge decisions, PASS/FAIL, ADO) stays with the coordinator.
- Helpers: Codex a1..a5 (`codex-run.sh`, models luna / terra, medium only) and agy slots neon / hydrogen (`agy-run.sh`, medium only; `sonnet` only on Vu's explicit one-off). Helpers do mechanical work from an exact brief in a scratch folder. Max 2 agy at once. Codex up to 5 (one per agent id). Vu's latest staffing request overrides older numbers (2026-12-16: 3 Codex a1,a2,a3 + 2 agy).
- A helper never pushes, runs git, posts, touches ADO, sends, or edits the repo. Only the coordinator copies results back.

## 1. Start of a session (do in order)
1. `ls -t F:/Claude/knowledge/session-state | head`; read the newest `QA_RUNNER_CHECKPOINT_*.md` and `QA_RUNNER_RESUME.md` (this file is the how-to; those are the state).
2. `list_sessions` (Claude only) so two coordinators never run at once. Others: check `ls /f/Claude_codex_work/*/*/run.log /f/Claude_agy_work/*/run.log` for runs without a `run end` line.
3. Check which helper Chrome windows are up: ports 9231 a1, 9232 agy, 9233 a2, 9234 a3, 9235 a4, 9236 a5.
   `curl -s -m 2 http://127.0.0.1:<port>/json | grep -o '"url": "[^"]*"'`
   - Empty = down. Relaunch (PowerShell, profile per port):
     - 9231 `F:\Claude_codex_work\chrome_profile`, 9232 `F:\Claude_agy_work\chrome_profile`, 9233 `...\chrome_profile_a2`, 9234 `...\chrome_profile_a3`, 9235 `...a4`, 9236 `...a5` (a2..a5 under `F:\Claude_codex_work`).
     - `Start-Process "C:\Program Files\Google\Chrome\Application\chrome.exe" -ArgumentList "--remote-debugging-port=<p>","--remote-allow-origins=*","--user-data-dir=<profile>","--no-first-run","https://qaweb360plus.360awareqa.com/"`; wait about 35-60 s.
   - URL `/initial-landing` or `/oauth` after 60 s = not signed in: ask Vu to sign in that port, wait for him. A page on `/aware/...` = signed in. Never sign in yourself.
   - The launcher scripts also run `chrome_one_tab.mjs` (one tab) and the maximize script. Never close the last tab (Chrome quits).
4. Codex CLI health (cheap, only if the last checkpoint says it was blocked): write a brief "Write hello.txt containing ok" in `F:/Claude_codex_work/a3/smoke-<n>/`, run `CODEX_AGENT=a3 bash knowledge/tools/codex-run.sh luna <dir> <dir>/brief.md <dir>/run.log`. It worked on 2026-12-16 (it failed on 2026-12-15 with a package-identity error). Do not retry a failed launch unless a condition changed; use a new run suffix.

## 2. Job types
- P0 inventory (offline): `bash knowledge/tools/runner_inventory.sh <a1..a5> <label> <Workbook.xlsx>...` builds an inventory of a workbook in `F:/Claude_codex_work/<agent>/<label>-P0`. Existing inventories: `F:/Claude_codex_work/_inv/inventory_<Workbook>.md` (reuse them; section 4 is the deduplicated GUIDE-CANDIDATE worklist).
- P1 live read-only DOM probe in a helper Chrome:
  - Codex: `bash knowledge/tools/runner_probe.sh <a1|a2|a3|a4|a5> <port> <id> <inventory.md> [reference-findings.md]` -> `F:/Claude_codex_work/<agent>/<id>-P1`, runs `codex-run.sh terra` in the background.
  - agy: `AGY_SLOT=<hydrogen|neon> bash knowledge/tools/runner_probe_agy.sh agy 9232 <id> <inventory.md> [ref]` -> `F:/Claude_agy_work/<id>-P1`.
  - Optional scope text goes in env `EXTRA="..."`; it is appended to the brief as `## Addendum`. Put the exact scope there: pages, selectors, fixtures to look for, what to record, what to restore.
  - Ids: lowercase, workbook + pass, e.g. `all-dashboard-ni-ah3`. Always a new id/suffix per attempt.
  - Deliverables the helper writes: `findings.md` (facts only: route, label, selector, match count, visible, enabled, rect, screenshot in `shots/`, PROBED or NOT REACHABLE with reason, "viewport WxH" at top, build from Avatar > About) and `report.md` (what it changed and restored; left open: one tab on QA home).
  - Hard limits baked in the brief: read-only; no Save/Create/Delete/Archive/Assign/Send/Import/Export; type only in a search box (clear it); no sign-in or passwords; QA URL only; one tab; maximized window; max 45 min; stop after 2 identical failures per target.
- P2 offline hints + tests (needs at least 5 usable PROBED observations for distinct eligible steps that lack hints; fewer = give the helper the next P1 instead): `bash knowledge/tools/runner_hints.sh <agent> <id> <Workbook.xlsx> <inventory.md> <findings.md>` (Codex) or `runner_hints_agy.sh <agy> <id> ...`. It copies `Tools/QAChromeExtension` and the workbook into `<id>-P2/ext`, writes `BASE_COMMIT`, and the helper edits only `ext/guided-steps.js` and adds new test files. Keep ambiguous targets and state-dependent manual pins manual.
- P3 live overlay / click check: coordinator only, in a Chrome profile that has the QA Runner extension (the helper windows do not load it) and no active Runner draft (do not overwrite a draft in progress; wait or use another profile).
- Offline mechanical extra (agy neon/hydrogen, Codex luna): a hand-written brief on COPIES in the scratch folder (see 3). Example used 2026-12-16: extract fixture/prerequisite steps from a copy of an inventory into `out.md`.

## 3. How to launch a custom offline helper job (exact pattern)
```bash
cd /f/Claude
d=/f/Claude_agy_work/<task>          # Codex: /f/Claude_codex_work/<agent>/<task>
mkdir -p $d && cp <input copies> $d/
cat > $d/brief.md <<'EOB'
# Brief (<helper>, offline, copies only)
<exact files, exact outputs, "no browser, no network, no other files", "facts only, no verdicts; write MISSING if absent", finish with a count>
EOB
( bash knowledge/tools/agy-run.sh <neon|hydrogen> $d $d/brief.md $d/run.log >/dev/null 2>&1 & )
# Codex: ( CODEX_AGENT=<a1..a5> bash knowledge/tools/codex-run.sh <luna|terra> $d $d/brief.md $d/run.log >/dev/null 2>&1 & )
```
Workdir must be under `F:/Claude_agy_work` or `F:/Claude_codex_work` (else exit 66). Exit 75 = slot busy. Never put secrets, `Account\`, `Backup\`, `F:\360Plus_QA_Knowledge`, `F:\Test Case Knowledge`, ADO content or test-case wording in a brief. A launcher that the managed approval review blocks (sharing internal QA material with an external model) = record it as a blocker and do the work yourself; do not retry.

## 4. Choosing what to assign (default order)
1. Unhandled finished outputs and pending P2 from the checkpoint.
2. The next P1 workbook in the checkpoint "Resume" section (as of AH: Dashboard Non-Interactive steps 041-045 fixture/sort prerequisites, Alert Center New Rule > Alert wizard, Interactive Dashboards controls, All Dashboard fixtures). Most other workbooks already have several P1 passes: `ls -d /f/Claude_codex_work/*/*-P1 /f/Claude_agy_work/*-P1`.
3. One workbook per helper, one distinct scratch directory per run, one Chrome port per helper.
4. Codex a1..a5 take Chrome P1 on their own port (a1 9231, a2 9233, a3 9234, a4 9235, a5 9236); agy takes Chrome only on 9232 (one agy Chrome lane). The second agy slot works offline. Default split: Codex holds Chrome, agy offline; swap only if Codex is out of quota.

## 5. Monitoring and reporting (Vietnamese, every delegated batch)
- Right after dispatch list every agent: slot, task, status. Then at least every 2 minutes during a long wait update which are working, finished, blocked.
- Status comes from files, not exit codes: `ls <dir>` for `findings.md` / `report.md` / `out.md`, `tail run.log`, and a `codex-run end=... exit=N` / `agy-run end` line. An exit 0 without the deliverable file = BLOCKED, say so.
- Wait for a finish: `bash knowledge/tools/runner_wait.sh` (blocks until a new finished log; run it in the background, never in the foreground long), after processing run `runner_wait.sh mark`. When a helper finishes, immediately give that slot the next eligible job.
- Findings are OBSERVED-BY-HELPER until the coordinator re-checks key ones. Never count BLOCKED / NOT REACHABLE / NOT TESTED as PASS. Do not invent results.

## 6. Merging a P2 result (coordinator only)
1. `bash knowledge/tools/runner_merge.sh <P2-dir>` must print `clean` (else resolve `F:/Claude_codex_work/_merge/merged.js` by hand).
2. `bash knowledge/tools/runner_merge_check.sh <P2-dir>/ext/guided-steps.js <findings.md>...` : every added selector must appear in findings.
3. Copy `merged.js` to `Tools/QAChromeExtension/guided-steps.js`; `node --check` it; grep for conflict markers (`<<<<<<<`, `>>>>>>>`) = 0.
4. From `Tools/QAChromeExtension`: `node --test --test-isolation=none --test-timeout=15000 tests/*.test.cjs`. Take helper tests as new files; keep existing tests and manual pins.
5. Review the full diff; stage only that batch; commit; `git push` to the upstream (Vu authorized pushes; never force; never skip hooks).

## 7. Checkpoint and commit
- Write `knowledge/session-state/QA_RUNNER_CHECKPOINT_<date>_<next letter>.md`: each agent's assignment, status, verified result or exact blocker, restored state, next jobs, pending logs, Chrome ports state (which are signed in). Preserve earlier checkpoints.
- Commit per finished batch (`git status` first, `git add <paths>`, short message, attribution line the harness gives), then push. Do not commit `Account\`, tokens, or the large unrelated pending files (video, pptx, mp3).
- Long chat (auto-compacted, 30+ tool calls, heavy reads): end with `Gợi ý: nên mở chat mới (lý do: ...). Đã commit: ...; checkpoint: ...`; finish running jobs first, process them, write the checkpoint, then stop and tell Vu: `Chat mới nói: "đọc checkpoint mới nhất rồi làm tiếp điều phối QA Runner".` No nested sessions.

## 8. If Claude is out of usage: how Codex or agy take over as coordinator
- Vu starts the Codex or agy chat and says: `Đọc F:\Claude\knowledge\QA_Runner_Dispatch_Bridge.md rồi làm tiếp điều phối QA Runner, giao việc cho 3 Codex và 2 agy.` (adjust counts).
- The coordinator reads: this file, `QA_RUNNER_RESUME.md`, the newest `QA_RUNNER_CHECKPOINT_*`. Then sections 1, 4, 3/2, 5.
- A Codex/agy coordinator cannot start itself as a helper through the same slot lock: if it is Codex a-N, use the other agent ids for helpers; if it is agy, use the other agy slot plus Codex. Helpers still obey the limits above (medium only, scratch folders, no git for helpers). The coordinator itself may run git for the merge/commit/push step since it is the session Vu authorized.
- Where a rule says "Claude re-checks", the coordinator does that re-check.

## 9. Hard rules (copy of the safety limits)
- Test data prefix `AI_QA_TEST_`; delete only items whose name contains "Vu" (filter first, no bulk delete). Probes are read-only.
- Never use Account\ files, never print credentials, never put passwords in any field or file.
- Never use a helper port other than the one assigned; never touch Vu's main Chrome; never run `chrome_one_tab.mjs` on a port a helper is using now.
- Probe at full screen (viewport about 1536x728); never shrink; record viewport and build (Avatar > About).
- No nested sessions for the coordinator; no polling loops of usage or quota; if quota is out or a launch is refused, do the work yourself or record the blocker; retry only after a changed condition with a new suffix.
- The QA Runner extension code is `Tools/QAChromeExtension`; helpers edit only copies.
