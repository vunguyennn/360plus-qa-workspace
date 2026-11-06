# Case Study — Duplicate Testing of Active Bugs (CS-001)

## Context
Story-level regression runs (PLUS-6000 Operational Log, PLUS-5552 Audit Logs, PLUS-5791 Rename). Sources: user-provided seed; `Reports\Operational_Log_Bug_Triage\Bug_Triage_Summary.md`; `Reports\PLUS_5552_Full_Regression\`.

## Original Goal
Find new defects without re-reporting or re-testing known ones.

## Observed Problem
Known bugs are easy to rediscover. Verified examples: an earlier triage run found all 4 "new" failures were already existing bugs (163107, 163104, 163106, 163129) — 0 new tickets. Prompt-listed bug states were stale: in the PLUS-5552 run 162810 and 163042 were Closed and 163198 Resolved, not Active; in PLUS-6000, 163167/163168 changed state between runs.

## Root Cause
Verified: bug states change daily and the prompt lists are snapshots. User-provided: workflows risked repeating Active-bug scenarios.

## Incorrect Approach
Trusting listed states; reproducing a known bug to "confirm"; skipping an entire feature because one scenario has a bug; filing a ticket before searching.

## Improved Approach
1. Query ADO for linked + keyword-matched bugs and read current State.
2. Build the exclusion matrix; skip only exact scenarios as SKIPPED_ACTIVE_BUG.
3. Test independent scenarios (e.g. in Rename, keep testing menu, validation, persistence while skipping the empty-prefill case).
4. Search again before filing (e.g. 163219/163222/163224 already existed when I found delete-confirmation, paginator and Escape issues — not filed).

## Permanent Rule
`.claude/skills/qa-story-regression/references/active-bug-exclusion.md`

## Verification Checklist
- [ ] Current states read today  - [ ] Matrix saved in the report  - [ ] No SKIPPED counted as PASS  - [ ] Duplicate search before every filing

## Sources
Reports above; bugs 163200, 163198, 163219, 163222, 163224 (states verified 2026-10-20/21).

## Confidence
Verified (session evidence) + User-provided (history before this project folder).

