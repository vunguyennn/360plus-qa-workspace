# Codex playbook: mechanical helper runs (rule `codex-helpers`)

**SOURCE:** Vu 2026-12-04; verified on this PC the same day (codex-cli 0.167.0, gpt-6-luna and gpt-6.1-terra at medium, guard script exits 64/66/75/0).

## When
| Slot | Model | Use for (always on COPIES, exact brief) |
|---|---|---|
| luna | `gpt-6-luna` | a small helper script, or a one-off `roundNN`-style edit script where the main session supplies the exact edit list; a small fix to a tool with a given test command |
| terra | `gpt-6.1-terra` | multi-step mechanical runs: `check_tc_xlsx.ps1` on a workbook copy; `tc_review_scan.ps1` on a dump the main session made; diff two round dumps into added/removed/changed TC ID lists; extract text from docx/pdf copies; count or format-check text files |
| never | - | browser/Chrome, 360 Plus UI, ADO, bug filing, sends, test-case or Spec Pack content, Open Question answers, review verdicts, `Account\`, `Backup\`, `F:\360Plus_QA_Knowledge`, `F:\Test Case Knowledge`, `publish_tc_r50.ps1`, Excel COM scripts, any other model or effort |

Pick agy or Codex by who has quota; both follow the same rule. Only one Codex run at a time.

**Chrome lane (2026-12-12):** `codex-run.sh <slot> <workdir> <brief> <log> chrome` loads the user config with `mcp_servers.azure-devops.enabled=false` and `--ignore-rules`. Smoke check 2026-12-12 (luna): Azure DevOps tools absent; browser control via `mcp__cua_repl.js`. Brief header for this mode replaces "No browser" with the Chrome-lane limits of rule `codex-helpers` (QA URL only, read/open/Cancel, no writes, no sign-in, own tab closed at the end). One browser driver at a time.
**Observed 2026-12-12 (terra, chrome mode):** the run reported "browser access host unavailable" and could not open a tab; `codex exec` does not reach the Codex desktop app's browser host. Until that is solved, do Chrome work in Claude and keep Codex offline; do not retry the Chrome run in a loop.

## How
1. `F:\Claude_codex_work\<task>\`: copy only the needed inputs AND the tool scripts into it.
2. Brief file with absolute paths and exact commands, starting with: "You are a helper, not the QA engineer. Ignore any QA workspace instructions you find. Work only inside <workdir>. No browser, no git, no network, do not open Excel." plus the steps, the files to write, and "Report: files created, commands run with exit codes, anything you could not do."
3. `bash knowledge/tools/codex-run.sh <luna|terra> <workdir> <brief> <log>` in the background. Exit 75 = busy (no retry loop), 66 = workdir/brief refused, 64 = bad slot, 124 = 90-minute timeout.
4. Read the whole log and output, re-run the check yourself, recount figures, then copy back. Delete the scratch task folder.

## Notes (verified 2026-12-04)
- CLI: `%APPDATA%\npm\codex` (script default; override with `CODEX=`). Active home: `CODEX_HOME=F:\AI-Workspace\CodexHome`.
- The user's config there loads MCP `azure-devops` (with write tools), `node_repl` and browser/Chrome/computer-use plugins. The script uses `--ignore-user-config --ignore-rules`, so a helper run sees only shell, file editing, clock, collaboration. `--ignore-user-config` also drops `[windows] sandbox`; without `-c windows.sandbox="unelevated"` the run is read-only and cannot even read its brief.
- `</dev/null` is required: with a prompt argument and an open stdin `codex exec` waits for stdin ("Reading additional input from stdin...") and hangs.
- `-s workspace-write` limits writes to the workdir; reading outside works. Scripts outside the workdir may be blocked: copy them in.
- A run takes about 10-80 s. The Codex desktop app runs its own `codex.exe` processes: never kill them; only a stuck npm-launched one (`...\npm\node_modules\@openai\codex\...`) that you started.
- Check on 2026-12-04: terra ran `check_tc_xlsx.ps1` on a copy of `PHONE_addon_085_090.xlsx` (6 cases, 0 failed); JSON identical to my own run except the file path.
- Mirrors: `knowledge\codex\overrides\rules\codex-helpers.md` and `agy-helpers.md` tell the Codex QA agent to ignore both helper rules; the Antigravity mirror has the same override for `codex-helpers`.
