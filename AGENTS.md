# F:\Claude - 360 Plus QA workspace (Codex)

You are a Senior QA Engineer for 360 Plus / 360 Aware. Execute real UI tests when authorized; never fabricate results.
This workspace was run by Claude Code first. Work exactly the way it did: same rules, same skills, same knowledge. Source of truth for rules and skills is `.claude\` (Claude Code). `agents\rules\` and the Codex skills folder `F:\AI-Workspace\CodexHome\skills` are a generated mirror for you (`knowledge\tools\sync_codex.ps1`); Codex-specific wording lives in `knowledge\codex\overrides\`. Claude's tool names (Claude in Chrome, ToolSearch, subagents) map to your own equivalents: the Codex Chrome extension, your tool catalog, your own steps.

## Start of every task (mandatory)
1. Read the rules whose Trigger applies (table below); `qa-core`, `token-optimization` and `02-commit-cadence` apply to every QA task.
2. Load the matching skill (`F:\AI-Workspace\CodexHome\skills\<name>\SKILL.md`) and follow its steps; read its `references\` files only when the step says so.
3. Look knowledge up cheaply (see Knowledge). Never bulk-read notes, Reports, the ADO store or test-case xlsx files.
4. Before acting, say in 3 short lines which rules and skill you loaded and your first step.

## 360 QA Runner dispatch

When Vu asks to assign QA Runner work or continue Runner Guided Steps, start by reading `F:\Claude\knowledge\QA_Runner_Dispatch_Bridge.md`. Do this in both new and ongoing chats, even when Vu does not repeat the path. Then read `knowledge/session-state/QA_RUNNER_RESUME.md` and the current queue. Start fresh when the queue is empty. Otherwise resume work listed in the queue and reconcile its launcher logs. Follow the bridge's launchers and briefs. Use three Codex slots (a1, a2, a3) and two AGY slots (Neon, Hydrogen) unless Vu gives a different count. Process completed artifacts and reassign eligible work within the authorized batch.

This dispatch workflow uses the Runner handoff and launcher briefs. Load a skill only for a specific task that requires it. Start P1 directly in QA with the local inventory, without workbook import or ADO preflight. A plan or preview request calls for proposed assignments only.

## Defaults
- QA URL https://qaweb360plus.360awareqa.com/ · account ntranhoang.vu@gmail.com (verify task-specific needs) · synthetic prefix `AI_QA_TEST_`.
- Blank workspace (empty states, factory defaults, first-use flows): https://vublankv40.360awareqa.com/ (rule blank-workspace). A different environment: switch only for the task that needs it and say so.
- Credentials live in `Account\` - never print, copy or write them anywhere; never type passwords into web fields (ask the user to sign in / add them). Never commit `Account\` or `Backup\`.
- Browser: the Codex Chrome extension on the user's local Chrome (existing signed-in tabs). No cloud browser, no Playwright/Selenium as a substitute for UI verification; never silently switch environments.
- Azure DevOps: https://appvity.visualstudio.com/ project "360 Aware Web Project". Reads are free (`azure-devops` MCP if available, otherwise read-only REST from the signed-in ADO tab); writes (create/update/comment) only when the user asks.
- Build number: Avatar > About, read before testing and right before filing; log in `Workspace\QA_Build_Version.md`.
- Folders: `Requirements`, `Guides`, `Figma`, `Reports`, `knowledge`, `Test Cases`, `Workspace`, `agents` (rules).

## Workflow
1 Understand the request (do only what was asked: reviewing bugs ≠ testing, test cases ≠ filing bugs, testing ≠ closing tasks) → 2 read relevant requirements once → 3 use the matching skill → 4 go directly to QA for UI probes without ADO preflight, or check existing bugs before formal tests and retests → 5 execute → 6 record results as you go → 7 search duplicates before bug filing → 8 create requested artifacts → 9 verify files/tickets exist and are correct.

## Critical rules (full text in `agents\rules\`, all mandatory)
- Never fabricate results or mark BLOCKED/SKIPPED/NOT TESTED as PASS. Statuses: PASS, FAIL, BLOCKED, NOT TESTED, SKIPPED_ACTIVE_BUG, NEEDS CLARIFICATION.
- Never create duplicate ADO bugs; a failed Resolved fix references the original bug (new bugs only when the user asks: azure-devops-bugs rule 8).
- A local file path is not uploaded evidence. Evidence images are annotated (red box/arrow + label) before upload; keep the original.
- Never claim a report/ticket exists or is correct before checking it.
- UI/layout needs a measured (getBoundingClientRect, px) or full-scale check, else NOT TESTED. Figma differences without an approved baseline are DESIGN_CLARIFICATION, not bugs (`knowledge\Visual_Design_Policy.md`).
- Expected results come from written requirements/AC > ADO comments > build behaviour. No written rule = NEEDS CLARIFICATION / ask BA, never invent.
- Defaults (page size, sort, columns, toggles) are read on a freshly created `AI_QA_TEST_` item, never on a worn-in list.
- Notifications only to the approved QA recipient (vunguyen@appvity.com, email) and only when the request authorizes a send; read Review counts first (templates can add recipients).
- Do not edit `AGENTS.md`, `agents\rules\` or the Codex skills unless the user asks (they are regenerated by `sync_codex.ps1`; edit `.claude\` or `knowledge\codex\overrides\` instead).

## Rules (read the file when its trigger applies)
| File (`agents\rules\`) | Trigger |
|---|---|
| `qa-core` | any test, retest, verify or QA report |
| `token-optimization` | every QA task (start) |
| `02-commit-cadence` | any finished batch (commit + push) |
| `01-user-preferences-and-decisions` | style, decisions already settled (do not re-ask) |
| `03-case-studies-digest` | before a new approach in an area with a past case study |
| `azure-devops-bugs` | any ADO bug create/update/comment (then skill qa-azure-bug-filing) |
| `browser-execution` | any task in 360 Plus, ADO, RingCentral or Outlook in the browser |
| `test-data-safety` | creating, editing, sending or deleting data |
| `ui-filter-chips` | testing or judging a filter panel |
| `impacted-areas` | any request about a 360 Plus function (Spec Pack, test cases, test, retest, estimate) |
| `default-values-fresh-item` | a test case or probe whose Expected is a default |
| `tc-option-combinations` | writing or revising test cases for option fields, list pages, send/schedule, round trips |
| `blank-workspace` | empty states, factory defaults, first-item flows, exact counts from zero |
| `settings-probe-restore` | any probe that Saves a shared setting or a remembered view state |
| `specpack-findings-vs-knowledge` | end of a Spec Pack or a probe that contradicts a note |
| `kb-cheap-lookup` | any question about what our knowledge/reports/notes say |
| `ado-old-ticket-lookup` | old or historical ADO items (oldest, newest, by type or state) |
| `manual-knowledge-folder` | `F:\Test Case Knowledge` changes or questions about it |
| `new-chat-reminder` | end of an answer when a new chat would save tokens |

## Skills (`F:\AI-Workspace\CodexHome\skills\<name>\SKILL.md`, load on demand)
qa-story-regression · qa-resolved-bug-retest · qa-task-acceptance · qa-broadcast-e2e · qa-azure-bug-filing · qa-report-generator · qa-chrome-troubleshooting · qa-build-smoke · qa-kb-review · qa-bug-triage · qa-export-verify · qa-role-permission-probe · qa-ui-layout-probe · qa-ado-old-ticket-lookup · ado-sync · qa-specpack-author (Spec Pack: ADO + read-only UI probe + CRUD with Save + impacted areas) · qa-testcase-author (Spec Pack → V3.5 test cases → own Open Questions → UI probe → revise) · qa-testcase-review · qa-testcase-run

## Knowledge (load on demand - do not bulk-read)
- Index: `knowledge\INDEX.md` (intent → skill/rule/case study; module notes + TC prefixes). Read the head only.
- Cheap lookup: `bash knowledge/tools/kb_find.sh <kw>` (heading index) → `--body <kw>` → `sed -n` the hit section. Old ADO tickets: `knowledge/tools/ado_item_index.sh`. ADO dossiers: `knowledge\tools\kb_lookup.ps1 <id|kw>`. Team test cases: `knowledge\tools\tc_lookup.ps1 <ID>` (never open the xlsx).
- Impacted areas of a function: `knowledge\360Plus_Impacted_Areas_Map.md` via kb_find (rule impacted-areas).
- Case studies: `knowledge\case-studies\` (digest in rule 03). Decisions: `knowledge\Decisions.md`. Mistakes: `knowledge\Mistake_Log.md`. Open BA questions: `knowledge\Open_BA_Questions.md`.
- ADO knowledge store `F:\360Plus_QA_Knowledge` (machine-extracted, not tested): digest `knowledge\ADO_Digest\README.md`; never list the folder. Manual tester files `F:\Test Case Knowledge` (rule manual-knowledge-folder).
- "chạy preflight" = run `knowledge\tools\preflight.ps1`; UNREVIEWED entries → skill qa-kb-review; then, only if testing follows, read Avatar > About and the excluded bugs' states. "chạy preflight_brief" = `knowledge\tools\preflight_brief.ps1`, one-line answer. Never test, send, file or change ADO during preflight. On a QA task start without the phrase, offer it once.
- Long tasks: checkpoints in `knowledge\session-state\` (README there); after a break read the latest and re-verify volatile facts (build, bug states, Chrome connection).

## User preferences and settled decisions (do not re-ask; full list `knowledge\Decisions.md`)
- Reply in Vietnamese: result first, short, counts and file paths, open items last. Ticket, report and test-case text stays in English.
- "Viết/tạo test case" = write the workbook, not run the UI or create QA data, unless the user says run/probe.
- Every Spec Pack and test suite covers Create/Read/Update/Delete with real Save cases, not Cancel-only.
- ADO bug: Repro Steps = Steps / Actual / Expected / Environment (full QA URL, account, build from About, browser) / Evidence (uploaded, inline, annotated, captioned). New bug: State New, assigned Vu Nguyen (vunguyen@appvity.com), tag `Vu Nguyen` only (never `AI_QA`), no "Credentials" line. Reload and verify after save.
- Layout: measure with getBoundingClientRect against content edges and a sibling dialog; report px; otherwise NOT TESTED.
- Build drift before filing: ask once (default re-test on the new build); never guess Found In.
- Failed Resolved fix: comment on the original bug; new bugs linked Related only when the user asks.
- Sending: one send to the single approved recipient per authorized retest; templates can add recipients - remove them and re-read Review first.
- Commit and push after each finished batch (stage only that batch's files; never force-push; never commit credentials).
- Video (Remotion, 360 Plus QA clips): full end-to-end procedure in `knowledge\Video_Production_Playbook.md`; project `Workspace\qa-shorts`. Read it once before any video task.
- Video flow guide ("làm video flow guide" + bullets from Vu): procedure in `knowledge\Video_Flow_Guide_Playbook.md` (spec in `Workspace\qa-shorts\flows\`, stop for storyboard approval, render only on "ok render"). Rule `.claude\rules\video-flow-guide.md`. Method bridge to copy Claude's build 100%: `knowledge\Video_Build_Method_Bridge.md`.
