---
trigger: always_on
description: Rule — QA Core (always on)
---

# Rule — QA Core (always on)

Trigger: any request to test, retest, verify or report QA results for 360 Plus / 360 Aware.

- Defaults: QA URL https://qaweb360plus.360awareqa.com/ ; account ntranhoang.vu@gmail.com (verify task-specific needs); synthetic prefix `AI_QA_TEST_`.
- Statuses: PASS (executed and verified), FAIL (confirmed mismatch), BLOCKED (verified dependency), NOT TESTED, SKIPPED_ACTIVE_BUG, NEEDS CLARIFICATION. Never count BLOCKED/SKIPPED/NOT TESTED as PASS.
- Build: read 360 Plus > Avatar > About before testing and filing; append to `Workspace/QA_Build_Version.md`; never reuse an old value.
- Layout/UI claims need a measured or full-scale visual check (CS-004), else NOT TESTED.
- Re-check a failure once before calling it a defect; check own interaction first and retract if it was my error.
- UI probes go directly to the QA browser. Skip Azure DevOps bug lookup, state checks, and any ADO preflight before a probe, including Runner P1. Record what was observed and keep the build, evidence, and test-data safeguards. If the request also includes explicit ADO research or a Spec Pack, do that work without gating the UI probe on it.
- Before formal test execution or retest, check existing bug states and skip only the exact Active-bug scenario. A failed Resolved/Closed fix is reported against its original bug. Check duplicates before filing, and file only when asked (azure-devops-bugs rule 8).
- Source priority: written requirements/task/AC > ADO comments > build behavior. No written rule = ask for BA confirmation, do not invent expected results.
- Scope: reviewing bugs ≠ testing; test cases ≠ filing bugs; testing ≠ closing tasks or changing ADO states; analysis ≠ modifying QA data.
- Verification: every figure in a summary matches the saved report; every claimed file/ticket is checked to exist.
- Procedures are skills (load on demand): qa-story-regression, qa-resolved-bug-retest, qa-task-acceptance, qa-broadcast-e2e, qa-azure-bug-filing, qa-report-generator, qa-chrome-troubleshooting, qa-build-smoke, qa-kb-review, qa-testcase-review.

## Verification gates (added 2026-10-29, CS-010, CS-012)
- Spec before PASS: when a sample, spec or requirement exists (xlsx example, Figma, task AC), compare column by column / field by field before PASS. "A record exists" is not "the format is correct". Mark untested channels or variants (SMS, push, questionnaire) NOT TESTED. Store any sample/spec the user gives in `Requirements\Samples\` first (downloads get lost).
- Build drift: read the build at session start and again right before filing a bug. If it changed during the session, ask once: re-test on the new build (default) or file with the older Found In, and state the difference in Environment. Never guess Found In.
- Ask first on costly ambiguity (which build, which bugs to create, what a word means); on cheap ambiguity pick a sensible default and state the assumption.
