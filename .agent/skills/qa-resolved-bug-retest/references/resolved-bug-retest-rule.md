# Rule — Resolved Bug Retest

**Purpose:** verify fixes by re-executing the original defect.
**Trigger:** request to retest Resolved bugs (story/task/bug IDs).

## Mandatory
1. Verify current states first; retest the bugs that are Resolved NOW.
2. Read each bug's repro steps, actual, expected and developer comments (not just the title).
3. Execute the original reproduction in the QA UI; then the fixed behavior, one negative or boundary check, and a focused regression of the neighbouring feature.
4. PASS only when the fix scenarios were executed and passed. Capture evidence for failures.
5. If the defect still reproduces: FAIL, reference the original Bug ID, do NOT create a duplicate; if the bug was Closed, record a regression candidate and read its closing comment first (a Closed bug may have been closed because the requirement changed — see CS-005).
6. Use synthetic data (`AI_QA_TEST_`); restore any setting you changed.

## Prohibited
Passing a bug from developer comments alone; changing bug states; guessing reproduction data that is not available (label assumptions).

Related: CS-005. Playbook: `resolved-bug-retesting.md`.
