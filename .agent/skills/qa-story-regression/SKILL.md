---
name: qa-story-regression
description: Full QA regression of a 360 Plus story and its tasks to find NEW, unreported bugs — reviews Active bugs first, builds an exclusion matrix, maps requirements, executes UI tests, checks duplicates, writes reports. Use for "full regression", "test story <ID>", "find new bugs in <feature>", "exclude active bugs", or any story-level QA run, even without the word regression.
---

# QA Story Regression

Scope check first: only run this when the user asked to TEST a story. Reviewing bugs alone, writing test cases, or analyzing requirements do not execute UI tests, file tickets, or change data.

## Procedure
1. **Prepare** — verify Chrome (skill `qa-chrome-troubleshooting` if tools fail); read the build from Avatar > About; load or create a checkpoint (`knowledge\session-state\`).
2. **Read once** — story + every linked task (FE/BE/mockup; Alias or related tasks only if they affect the story). Acceptance Criteria are often empty; then the Description items are the requirements — say so. Read `references/requirements-analysis.md` for source priority and conflicts.
3. **Review bugs BEFORE testing** — linked + keyword bugs (one broad WIQL, ID floor, return `ID|State|title`), read repro of Active/New, build the exclusion matrix per `references/active-bug-exclusion.md`. Re-verify states: prompt lists are only hints.
4. **Coverage matrix** — requirement → scenario → existing bug → TEST / SKIPPED_ACTIVE_BUG / BLOCKED / NEEDS CLARIFICATION.
5. **Test data** — `AI_QA_TEST_<TASK>_` records, one project, reuse (see rule `test-data-safety`).
6. **Execute** by navigation group; record each result immediately in one structured list; measured layout checks for every dialog touched; evidence for failures only.
7. **Failures** — retry once, check my own interaction first, search ADO for duplicates (Active/New/Resolved/Closed), read closing comments of Closed bugs before calling a regression. Classify: existing / failed Resolved fix / regression candidate / new.
8. **Reports** — use skill `qa-report-generator`. File bugs only if asked (skill `qa-azure-bug-filing`).
9. **Close out** — coverage gaps, remaining risks, recommendation; never claim the story is bug-free; never change ADO state.

Rule details: `references/story-regression-rule.md`. Lessons: `knowledge\case-studies\CS-001, CS-005, CS-006`.
