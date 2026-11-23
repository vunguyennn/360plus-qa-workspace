# Handoff 2026-11-23 - Claude Code -> Codex: how this workspace works and where work stands

Audience: Codex (main agent in `F:\Claude`). Read this file after `F:\Claude\AGENTS.md`. Everything marked VOLATILE must be re-read live before you act on it (build, ADO states, Chrome connection, test-data state).
Earlier, narrower handoffs (still valid for their topic): `HANDOFF_2026-11-21_Broadcast_Events_to_Codex.md` (Broadcast Events test-case suite), `HANDOFF_2026-11-03_to_Codex.md` (first migration).

## 1. What this workspace is
QA workspace for **360 Plus / 360 Aware** (Appvity). The user (QA, Vietnamese speaker) asks for one of: test / retest / regression, write test cases or a Spec Pack, file or comment ADO bugs, build reports, maintain the knowledge base. You act as a Senior QA Engineer: **do only what was asked, never fabricate results, never mark BLOCKED/SKIPPED/NOT TESTED as PASS.**

| Item | Value |
|---|---|
| QA URL | https://qaweb360plus.360awareqa.com/ (shared workspace) |
| Blank workspace (empty states, factory defaults) | https://vublankv40.360awareqa.com/ (rule `blank-workspace`) |
| ADO | https://appvity.visualstudio.com/ project "360 Aware Web Project" |
| Synthetic data prefix | `AI_QA_TEST_` |
| Accounts | `Account\` holds credentials: never print, copy, write or type them. If a sign-in page appears, ask the user to sign in |
| Build | read Avatar > About before testing and again before filing; log it in `Workspace\QA_Build_Version.md` (latest logged: 5.0.0.1208, 2026-11-23) |
| Reply style | Vietnamese, result first, short, counts + file paths, open items last. Ticket / report / test-case text in English |

## 2. How I (Claude Code) work: the loop to copy
1. **Understand the request narrowly.** Reviewing bugs is not testing; test cases are not bug filing; testing is not closing tasks or changing ADO state. "Viet/update test case" = write the workbook, do NOT open the browser or create data unless the user says "chay / test that / probe".
2. **Look up, do not bulk-read.** `bash knowledge/tools/kb_find.sh <kw>` (then `--body <kw>`), `sed -n` only the hit section; old ADO items via `bash knowledge/tools/ado_item_index.sh`; one test case via `knowledge\tools\tc_lookup.ps1 <ID>` (never open the xlsx); ADO dossiers via `kb_lookup.ps1`. `knowledge\INDEX.md` maps intent -> skill -> rule -> case study.
3. **Impacted areas first** for any function: `knowledge\360Plus_Impacted_Areas_Map.md` (every surface that shows or consumes it: config, lists, filters, details, Home widgets, Activity, email/SMS/push, roles, workspace scope). A surface not covered is stated as NOT TESTED, never skipped silently.
4. **Check existing ADO bugs BEFORE testing** (New/Active/Resolved/Closed) and exclude only the exact Active-bug scenario.
5. **Execute in the user's local signed-in Chrome** (reuse authenticated tabs, close tabs you opened; prefer DOM text / counts to screenshots; measure layout with getBoundingClientRect, else NOT TESTED). A failure is re-checked once, and my own interaction error is retracted before calling it a defect.
6. **Record as you go** (results, build, test data) -> report -> verify that every claimed file/ticket exists and every figure matches the saved report.
7. **Commit + push after every finished batch** (global rule, user-authorized): stage only that unit's files, short message, never force-push or amend, never commit `Account\`/tokens/passwords.
8. After a Spec Pack or a probe round: **Knowledge delta** (CONFIRMS / NEW / DIFFERS vs existing notes), update the module note, `kb_find.sh --build`, commit `KB_Headings.tsv` with the batch.

Source priority: written requirement / task AC > ADO comments > build behaviour. No written rule = `NEEDS CLARIFICATION` + ask BA, never an invented Expected. Observed is not approved.

## 3. Differences between Claude Code config and Codex config (read this)
| Topic | Claude Code side | Codex side (`AGENTS.md`) |
|---|---|---|
| Entry file | `CLAUDE.md` | `AGENTS.md` (do not edit unless the user asks) |
| Rules | `.claude\rules\*.md` (**14 files**) | `agents\rules\*.md` (only 6) |
| Skills | `.claude\skills\` (12, incl. `qa-testcase-author`, `ado-sync`, `qa-ado-old-ticket-lookup`) + agent `.claude\agents\qa-testcase-writer.md` | `F:\AI-Workspace\CodexHome\skills` (9) |
| Browser | Claude in Chrome (`mcp__claude-in-chrome__*`) | Codex Chrome extension |
| ADO | read-only REST through the signed-in ADO tab | `azure-devops` MCP server |

**Rules that exist only in `.claude\rules\` and are NOT in `AGENTS.md`: you must still obey them, open the file when its trigger applies:**
`impacted-areas` (above, step 3) · `kb-cheap-lookup` · `ado-old-ticket-lookup` · `manual-knowledge-folder` (`F:\Test Case Knowledge`, sync changed files only with `knowledge\tools\manual_kb_sync.sh`) · `specpack-findings-vs-knowledge` (step 8) · `default-values-fresh-item` (read a DEFAULT only on a newly created item, never from a worn-in list) · `tc-option-combinations` (every option value x every action; round-trip cases; real-send cases per Response Mode) · `blank-workspace`.
Skill procedures you do not have as Codex skills can be read as plain files: `.claude\skills\<name>\SKILL.md` (notably `qa-testcase-author` for writing a suite, `qa-azure-bug-filing\references\azure-devops-bugs-full.md` before any ADO write). Suggest to the user that these be ported; do not edit `AGENTS.md` or `agents\rules\` yourself.

## 4. Non-negotiables (short form; full text in the rule files)
- No duplicate ADO bugs. A failed Resolved/Closed fix = comment on the original bug; new bugs only if the user asks (then link Related to the original). A failure found while testing does NOT authorize filing.
- Bug body order: Steps / Actual (measured) / Expected (source or "needs BA confirmation") / Environment (QA URL, account, build from About, browser, viewport if layout) / Evidence (uploaded + inline, annotated with box/arrow + label; a local path is not evidence). State New, assigned Vu Nguyen (vunguyen@appvity.com), tag `Vu Nguyen` only (never `AI_QA`), no credentials line. Never change State/Reason/Priority/Severity of existing bugs. Reload and verify after saving.
- Notifications: only to the approved QA recipient(s), only when the request authorizes a send; read the Review step counts first (templates can add recipients; Total must equal what you chose). "Send Now" is not undoable.
- Only create/modify/delete `AI_QA_TEST_` records you created; log them in `Workspace\Test_Data_Ledger.md`; one line per task in `Workspace\Run_Log.md`; restore any setting you changed.
- Build drift: if the build changed during the session, ask once (default: re-test on the new build); never guess Found In.
- Filter chips: group with exactly 2 chips = single select, more than 2 = multi select (date-range presets single select); read `knowledge\UI_Filter_Chips.md` before judging a filter panel.
- Figma differences without an approved baseline = DESIGN_CLARIFICATION, not a bug (`knowledge\Visual_Design_Policy.md`).
- Do not ask the user things the task text or notes already answer; on cheap ambiguity pick a default and state it; on costly ambiguity ask once.

## 5. Folder map
| Folder / file | Use |
|---|---|
| `Requirements\`, `Guides\`, `Figma\` | source material (user-given samples go to `Requirements\Samples\` first) |
| `Reports\` | all outputs: retest/regression reports, Spec Packs (`Reports\SpecPacks\`), evidence (`Evidence_*`), test-case drafts (`Reports\Broadcast_Events_TC\`, `Reports\SpecPacks\GPT\V3.5\BTPL\`) |
| `Test Cases\` | the team's automation test-case workbooks (read one case via `tc_lookup.ps1`) |
| `knowledge\` | `INDEX.md`, module notes (`*_UI_Notes.md`), `case-studies\` (CS-001..020), `session-state\` (checkpoints + handoffs), `tools\` (scripts), `ADO_Digest\`, `Manual_Knowledge\`, `Mistake_Log.md`, `Decisions.md`, `Open_BA_Questions.md`, `Pending_QA_Items.md` |
| `Workspace\` | `QA_Build_Version.md`, `Run_Log.md`, `Test_Data_Ledger.md`, `Workspaces.txt` |
| `GPT_Work\`, `GPT_Project\` | earlier GPT-era references (test data catalog `GPT_Work\QA_TEST_DATA_CATALOG.md`: historical fixtures, do not reuse or resend) |
| `F:\360Plus_QA_Knowledge` | machine-extracted ADO store (reference only, never list or bulk-read) |

Start-of-session: "chay preflight" = `knowledge\tools\preflight.ps1` (offer once at the start of a QA task). Long tasks: checkpoint in `knowledge\session-state\` (template `_template.md`); after a break read the newest checkpoint and re-verify volatile facts.

## 6. Where work stands (as of 2026-11-23, build 5.0.0.1208)
Recent commits (newest first): `4f2c57e` close-readiness retest 163897/163946/164020/164021 · `b170d91` + `807365b` bug 163946 retest rounds 1-2 (build 1204) · `4e32ff9` Spec Packs Broadcast Events + Broadcast Templates consolidated (build 1199) · `5b638a0` TC-BTPL Round 10 (probe, 13 Need Verification cases resolved, 6 remain) · `830c72c` TC-BTPL Round 9 (blank-workspace rule, CS-020).

### 6.1 Operational Log close-readiness (latest task, DONE, report committed)
Report: `Reports\Retest_Close_Readiness_163897_163946_164020_164021_20261123.md`; evidence: `Reports\Evidence_164021\` (CSV + XLSX exports). Verdicts on 1208: task 163897 READY (behaviour; editor height not measured) · bug 163946 READY (tested scope) · bug 164020 READY (core repro) · bug **164021 NOT READY** (CSV has valid UTF-8 but no BOM, so Excel shows mojibake for the em dash; Date & Time cells in CSV start with a space).
No ADO state or comment was changed. **Open decisions for the user:** (a) comment on 164021 with the CSV finding? (b) before closing 163946 check 163965, 163966, 163971 in ADO (could not be read through REST in that session). Test notes `AI_QA_TEST_OpLog_163946` (project AI_QA_TEST_ROUTE_DEFAULTS_20261119) and `AI_QA_TEST_OpLog_164020_164021` (project 15655) are KEPT for re-test; delete when 164021 is closed (ledger rows exist).

### 6.2 Broadcast Events test-case suite (source of truth = txt, workbook generated)
Details in `HANDOFF_2026-11-21_Broadcast_Events_to_Codex.md`: 506 cases / 25 sheets, source `Reports\Broadcast_Events_TC\broadcast_events_tc.txt`, build with `knowledge\tools\make_tc_xlsx.ps1`, plan `Reports\SpecPacks\Broadcast_Events_Full_Suite_Plan_20261120.md`. Spec traceability table: `Reports\SpecPacks\Broadcast_Events_Spec_Traceability_20261121.md` (rows marked `P`, `OQ / P`, `CHUA LIEN KET` are not finished). Still open: traceability for wizard (161040), Questionnaire (162077), Follow-Up/Complete/Cancel (161136/161134/161135), Quick Actions, Make a Copy, Access; 25 cases with `NEEDS CLARIFICATION`. One ADO bug filed on request: 163996. New cases are appended at the end of the txt (IDs follow file order).

### 6.3 Broadcast Templates suite (TC-BTPL, V3.5 format)
Latest committed workbook: `Reports\SpecPacks\GPT\V3.5\BTPL\TC-BTPL_Broadcast_Templates_V3_5_Round10_20261122.xlsx` (392 cases; 6 Need Verification remain). Probes ran on the blank workspace (rule `blank-workspace`, CS-020). Format policy: `Reports\SpecPacks\GPT\V3.5\GPT_Rules_V3_5.md` + skill `qa-testcase-author`. The Spec Packs: `Reports\SpecPacks\Broadcast_Events_SpecPack.md`, `Broadcast_Templates_SpecPack.md`.

### 6.4 Other open items
`knowledge\Pending_QA_Items.md` (PQ-01.. rows with status OPEN; e.g. PQ-01/02 Story 161037 re-runs, PQ-07 all-channels-off helper text) · `knowledge\Open_BA_Questions.md` · `Workspace\Test_Data_Ledger.md` rows marked TEMPORARY / KEPT (check they are cleaned before any new send).

### 6.5 Working tree at handoff time (NOT part of any finished unit; do not stage blindly)
`M Reports/Route_Changes_For_Automation_20261120.xlsx` · `D ...BTPL/TC-BTPL_Broadcast_Templates_V3_5_Round10_20261122.xlsx` (deleted locally, still in git) · `?? Reports/SpecPacks/Broadcast_Events_SpecPack.docx` · `?? ...BTPL/Broadcast_Events_Templates_Test_Cases_R5.0.xlsx`. These look like the user's own edits/renames. Ask the user before committing, restoring or deleting them.

## 7. Mistakes already made (do not repeat; see `knowledge\Mistake_Log.md`)
- Writing Expected from what the build does instead of the spec; asking the QA lead things the task text answers; running/sending when only "write test cases" was asked.
- Taking a "default" from a worn-in list (remembered page size/sort) instead of a fresh `AI_QA_TEST_` item.
- Trusting a stale probe (a list not refreshed gave a false search result): re-check before writing it as a fact.
- Claiming a file/ticket/figure without re-opening it. Counting NOT TESTED as PASS.
- Sending a notification without reading Review counts (template added 21 recipients, CS-011).

## 8. First 5 minutes for Codex
1. Read `AGENTS.md`, this file, `knowledge\INDEX.md` (head only).
2. `bash knowledge/tools/kb_find.sh <topic>` for whatever the user asks; open only the hit section.
3. VOLATILE re-reads: Chrome connectivity, Avatar > About build, ADO states of the items in scope.
4. Do exactly the request, record, verify, commit + push the batch.
5. Reply in Vietnamese, result first.
