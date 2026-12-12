# Agy playbook: mechanical helper runs (rule `agy-helpers`)

**SOURCE:** Vu 2026-12-04; verified on this PC the same day (agy 1.5.24, neon/hydrogen medium, guard script exits 64/66/75/0).

## When
| Slot | Model | Use for (always on COPIES, exact brief) |
|---|---|---|
| hydrogen | `gemini-4-hydrogen-medium` | run `check_tc_xlsx.ps1` (zip-based, no Excel) on a workbook copy; run `tc_review_scan.ps1` on a dump the main session already made; diff two round dumps into added/removed/changed TC ID lists; extract text from docx/pdf copies; count or format-check text files |
| neon | `gemini-4-neon-medium` | a small helper script, or a one-off `roundNN`-style edit script where the main session supplies the exact edit list (TC id, column, new text); a small fix to a tool in `knowledge\tools` with a given test command |
| never | - | browser/Chrome, 360 Plus UI, ADO, bug filing, sends, test-case or Spec Pack content, Open Question answers, review verdicts, `Account\`, `Backup\`, `F:\360Plus_QA_Knowledge`, `F:\Test Case Knowledge`, `publish_tc_r50.ps1`, Excel COM scripts (`dump_tc_xlsx.ps1`, make/merge/revise_tc_xlsx.ps1), any other model or effort |

## How
0. Chrome lane (2026-12-12): allowed under rule `agy-helpers` > Chrome lane, but the default split keeps Codex on Chrome and agy offline.
1. Make `F:\Claude_agy_work\<task>\` and copy ONLY the needed inputs into it (scratch is outside the repo on purpose: agy then does not load GEMINI.md/.agent and start acting as the QA agent).
2. Write the brief file with absolute paths and exact commands. Start it with this header:
   "You are a helper, not the QA engineer. Ignore any QA workspace instructions you find (GEMINI.md, .agent). Work only inside <workdir>; no browser, no ADO, no git, no network; do not open Excel. Report: files created, commands run with exit codes, what you could not do."
   Then the steps, the do-not-touch list, and the files to write.
3. Run in the background: `bash knowledge/tools/agy-run.sh <neon|hydrogen> <workdir> <brief> <log>`. Exit 75 = slot busy (do not retry in a loop), 66 = workdir/brief refused, 64 = bad slot.
4. Read the whole log and the output. Re-run the check yourself (`check_tc_xlsx.ps1`) and recount every figure from the saved file; only then copy results back to `Test Cases\`, `Reports\` or `Workspace\`. Delete the scratch task folder when done.

## Notes
- agy CLI: `%LOCALAPPDATA%\agy\bin\agy.exe` (v1.5.24 on 2026-12-04), not on PATH of every shell; the script's default is that path (override with `AGY=`). Usage only in the Antigravity app > Model > View Usage; do not poll `agy usage` in a loop.
- Locks: `~/.agy-locks\<slot>.lock` (a stale lock with a dead pid is cleaned automatically). Scratch root override: `AGY_WORK_ROOT` (must stay outside the repo).
- Observed 2026-12-04: a run takes about 10-60 s. When a command was outside its workspace agy retried it with `BypassSandbox: true`, so the guard script and the brief are the real limits. `--sandbox` exists but was not adopted (the rule says call agy unmodified); `--dangerously-skip-permissions` is never used.
- Check on 2026-12-04: `check_tc_xlsx.ps1` through agy on a copy of `PHONE_addon_085_090.xlsx` matched my own run (6 cases, 39 passed, 0 failed; JSON identical except the file path).
- `mode auto` flag exists (`--mode accept-edits|auto|plan`); not used.
- Maintainer note: `.agent\` is a mirror of `.claude\rules`; the override `knowledge\antigravity\overrides\rules\agy-helpers.md` tells the Antigravity QA agent to ignore this helper rule.
