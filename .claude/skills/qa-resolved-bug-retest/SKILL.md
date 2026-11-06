---
name: qa-resolved-bug-retest
description: Retest Resolved Azure DevOps bugs for a story or list of bug IDs by re-executing the original reproduction in the 360 Plus QA UI, verifying the fix, and giving a PASS/FAIL verdict per bug. Use for "retest resolved bugs", "verify fixes for story <ID>", "did bug <ID> get fixed", or after developers move bugs to Resolved.
---

# QA Resolved Bug Retest

1. **Inventory** — list the story's bugs; keep those Resolved NOW; note Active/New (exclude, no retest) and Closed (skip unless a dependency). Use one ADO read with State + Title; verify states today.
2. **Read each bug** — repro steps, actual, expected, developer comments (never only the title). Build a TC per bug: original reproduction, fixed behavior, one negative/boundary, focused regression of the neighbouring feature. Avoid duplicate TCs across bugs.
3. **Execute** in QA with synthetic data (`AI_QA_TEST_`). When original reproduction data does not exist (other environment/account), derive the minimum UI steps and label the assumption.
4. **Verdict** — PASS only when the fix scenarios were executed and passed (never from developer comments). FAIL → keep original Bug ID, evidence screenshot, no new ticket. Closed bug symptom → read its closing comment first (it may have been closed because the requirement changed).
5. **Report** with `qa-report-generator`: Summary, TC table, Bug Retest Summary, Active exclusions, Failed Retests (steps/expected/actual/evidence/recommendation), Blocked/Not Tested.
6. Restore any setting you changed; do not change bug states or create tickets unless asked.

Rule details: `references/resolved-bug-retest-rule.md`. Lesson: `knowledge\case-studies\CS-005`.
