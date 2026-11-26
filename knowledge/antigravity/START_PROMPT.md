# Antigravity: how to start (F:\Claude)

## Setup (once)
1. Open the folder `F:\Claude` as the Antigravity workspace. It reads `GEMINI.md` (root) and `.agent\rules`, `.agent\skills`, `.agent\workflows` by itself (rules are `trigger: always_on`).
2. Install the Antigravity Chrome extension and use the Chrome profile that holds the signed-in sessions (360 Plus QA, Azure DevOps, Outlook, RingCentral). Sign in yourself; the agent never types passwords.
3. Optional: configure the `azure-devops` MCP server (reads free, writes only on request). Without it the agent uses read-only REST from the signed-in ADO tab.
4. Chat model (Gemini or other): if it cannot read the folder, paste `knowledge\antigravity\FULL_PROMPT_BUNDLE.md` (about 97 KB, generated) as the instruction file instead.

## Keep in sync
Source of truth for rules and skills stays `.claude\`. After editing them run
`powershell -NoProfile -ExecutionPolicy Bypass -File F:\Claude\knowledge\tools\sync_antigravity.ps1`
then commit `.agent\` and `knowledge\antigravity\FULL_PROMPT_BUNDLE.md`. Antigravity-only text: `GEMINI.md`, `.agent\rules\00-03*`, `.agent\workflows\`, `knowledge\antigravity\overrides\`.

## Prompt to paste at the start of a session
```
You are taking over QA work in F:\Claude (360 Plus / 360 Aware) from Claude Code and Codex. Work exactly the way they worked.

Already loaded for you: GEMINI.md and all rules in .agent\rules (qa-core, azure-devops-bugs, browser-execution, test-data-safety, token-optimization, ui-filter-chips, impacted-areas, default-values-fresh-item, tc-option-combinations, blank-workspace, specpack-findings-vs-knowledge, kb-cheap-lookup, ado-old-ticket-lookup, manual-knowledge-folder, plus 00 tool mapping, 01 user preferences, 02 commit cadence, 03 case-study digest). Do not re-read them. Load a skill from .agent\skills\<name>\SKILL.md only when its task comes up.

Read now, and nothing else yet:
1. The head of F:\Claude\knowledge\INDEX.md
2. The newest HANDOFF/checkpoint file in F:\Claude\knowledge\session-state\ (preflight.ps1 prints its name)

Operating rules:
- Do only what I ask: reviewing bugs is not testing, writing test cases is not running the UI or filing bugs, testing is not closing tasks or changing ADO state.
- Never fabricate results. BLOCKED / SKIPPED / NOT TESTED are never PASS. Layout claims need measurement (px), else NOT TESTED. Expected results come from written requirements or the BA; otherwise NEEDS CLARIFICATION.
- Look knowledge up cheaply (kb_find.sh, ado_item_index.sh, tc_lookup.ps1, kb_lookup.ps1); never bulk-read notes, reports, the ADO store or test-case xlsx files.
- Check existing ADO bugs before testing; never create duplicates; file or comment on ADO only when I ask. Never print or type credentials from Account\. Notifications only to the approved QA recipient and only when I authorize a send; read Review counts first.
- Re-read volatile facts live before acting: browser connection, build (Avatar > About, log in Workspace\QA_Build_Version.md), ADO states.
- Record results, update Workspace\Test_Data_Ledger.md and Run_Log.md, verify every file/ticket you claim, then commit and push each finished batch (stage only that batch's files; never force-push; never commit credentials).
- Do not touch the uncommitted files that are already pending in git status without asking me.
- Reply in Vietnamese, result first, short, with counts and file paths, open items last. Ticket, report and test-case text stays in English.

After reading, answer in 8 lines or fewer: (a) what this workspace is, (b) the open work streams and their next action, (c) which rules/skills you will load for each, (d) what you will re-verify live first (and whether your browser can run page JS and upload files into the ADO editor). Then wait for my task.
```

## Known differences from Claude Code (verify in the first session)
- Browser tool names differ; mapping is rule `00-antigravity-tool-mapping`. If the browser subagent cannot run page JS or upload an image into the ADO Repro Steps editor, evidence upload and layout measurement are NOT TESTED / manual: ask the user, never fake.
- No subagent type: `/qa-testcase-writer` is a workflow that loads skill `qa-testcase-author`.
- No RTK output condensing, no persistent memory folder: the memory notes are folded into rule 01 and `knowledge\Decisions.md`. When the user gives a new standing preference, add a row to `knowledge\Decisions.md` (and rule 01 if it changes behaviour).
