# Case Study - "Test case" request means write the workbook, not run the UI (CS-022)

## Context
Broadcast Events suite, 2026-11-20. The user wrote "mình cần test những case này" while working on a test-case writing task.

## Observed Problem (verified)
I read it as "execute these cases" and created 9 Broadcast Event Drafts in the shared QA workspace. The user stopped me: "mình cần viết test case chứ ko phải bạn test". The data had to be listed and cleaned, and no workbook progress was made.

## Root Cause
The word "test" was taken literally. In a writing task it means "write the cases". Execution creates shared QA data and can send notifications, so a wrong guess has a cost.

## Incorrect Approach
Opening the browser and creating data because the sentence contained "test".

## Improved Approach
Writing or revising cases stays in files (`qa-testcase-author`, rule `tc-option-combinations` 6). Execute only when the user says run / probe / test thật / lấy answer, then use skill `qa-testcase-run` (run cases) or `qa-testcase-author` Phase 3 (probe for Open Questions). If the wording is ambiguous, ask once before touching the UI.

## Permanent Rule
`.claude/rules/tc-option-combinations.md` item 6; skills `qa-testcase-author` and `qa-testcase-run`.

## Verification Checklist
- [ ] Intent classified as write / probe / run before any browser call  - [ ] No QA data created in a write task  - [ ] If data was created by mistake: listed in the ledger and cleaned

## Sources
Memory `test-case-request-means-write-not-run`; CS-019.
