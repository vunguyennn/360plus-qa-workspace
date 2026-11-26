---
name: qa-task-acceptance
description: Verify all acceptance criteria of a single Azure DevOps task (and its parent story/BE twin) through real 360 Plus UI testing and give a closure recommendation (READY / NOT READY / INCONCLUSIVE) without changing the task state. Use for "test task <ID>", "can task <ID> be closed", "acceptance test", "closure readiness".
---

# QA Task Acceptance

1. Read the task, parent story and BE/related task once; list acceptance criteria (or Description items when AC is empty — say so). Source priority and conflict handling: `..\qa-story-regression\references\requirements-analysis.md`.
2. Review linked and keyword bugs (fresh states, one broad query). Active bugs that violate a required behavior are closure blockers; skip their exact scenarios (`..\qa-story-regression\references\active-bug-exclusion.md`).
3. Execute each criterion in the UI, plus negative/boundary, persistence and a measured UI/layout check; synthetic data `AI_QA_TEST_`.
4. Record result per criterion and test case; evidence for failures.
5. Recommendation with reasons using `knowledge\templates\closure-checklist.md`: READY only if every criterion is verified and no blocker remains; INCONCLUSIVE if required items are blocked/not tested.
6. Reports via `qa-report-generator`. Never move the task to Closed or edit bug states.
