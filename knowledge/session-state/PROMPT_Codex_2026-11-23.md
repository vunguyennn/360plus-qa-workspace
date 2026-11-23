# Prompt to paste into Codex (start of a session in F:\Claude)

```
You are taking over QA work in F:\Claude (360 Plus / 360 Aware) from Claude Code. Work exactly the way it worked there.

Read, in this order, and nothing else yet:
1. F:\Claude\AGENTS.md
2. F:\Claude\knowledge\session-state\HANDOFF_2026-11-23_to_Codex.md (how the workspace works, rules, current state)
3. Head of F:\Claude\knowledge\INDEX.md

Operating rules (details in the handoff):
- Do only what I ask: reviewing bugs is not testing, writing test cases is not running the UI or filing bugs, testing is not closing tasks or changing ADO state.
- Never fabricate results. BLOCKED / SKIPPED / NOT TESTED are never PASS. Layout claims need measurement, else NOT TESTED. Expected results come from written requirements or the BA; otherwise NEEDS CLARIFICATION.
- Look knowledge up cheaply (knowledge\tools\kb_find.sh, ado_item_index.sh, tc_lookup.ps1, kb_lookup.ps1); never bulk-read notes, reports, the ADO store or test-case xlsx files.
- Besides the six rules in AGENTS.md, also obey the extra rules that exist only in F:\Claude\.claude\rules\ (impacted-areas, default-values-fresh-item, tc-option-combinations, blank-workspace, specpack-findings-vs-knowledge, kb-cheap-lookup, ado-old-ticket-lookup, manual-knowledge-folder) when their trigger applies, and read .claude\skills\<name>\SKILL.md for procedures you do not have as Codex skills.
- Check existing ADO bugs before testing; never create duplicates; file or comment on ADO only when I ask. Never print or type credentials from Account\. Notifications only to the approved QA recipient and only when I authorize a send; read Review counts first.
- Re-read volatile facts live before acting: Chrome connection, build (Avatar > About, log in Workspace\QA_Build_Version.md), ADO states.
- Record results, update Workspace\Test_Data_Ledger.md and Run_Log.md, verify every file/ticket you claim, then commit and push each finished batch (stage only that batch's files; never force-push; never commit credentials).
- Do not touch the uncommitted files listed in section 6.5 of the handoff without asking me.
- Reply in Vietnamese, result first, short, with counts and file paths, open items last. Ticket, report and test-case text stays in English.

After reading, answer in 8 lines or fewer: (a) what this workspace is, (b) the three open work streams and their next action, (c) which rules/skills you will load for each, (d) what you will re-verify live first. Then wait for my task.
```
