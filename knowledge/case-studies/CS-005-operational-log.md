# Case Study — PLUS-6000 Operational Log (CS-005)

## Context
Story 162320; tasks 162321/162434 (Notes List), 162322/162435 (Create/Edit), 162323 (mockup), 162661/162664 (Alias). Sources: `Reports\PLUS_6000_Resolved_Retest\`, `Reports\PLUS_6000_Full_Regression\`, earlier retest reports in `Reports\` and `F:\Claude\Operational_Log_*`.

## Original Goal
Retest Resolved bugs, then find new defects across Notes List, Create/Edit, table, filters, Collects, revisions, date/time and column configuration, skipping Active bugs.

## Observed Problem (all verified)
- Retest 2026-10-20: 163104 and 163107 passed; 163129, 163167 and 163168 still reproduced.
- Regression pass flagged 163167 as a regression ("user columns missing"). Its closing comment (by the user) said the requirement had been removed from Task 162321 — NOT a defect. The Story 162320 text was outdated. R1 was withdrawn and reports corrected.
- My first "note text not saved" finding was my own mistake (click never focused the editor) and was retracted after checking the editor content.
- Editing a saved entry failed with "Unable to load entry" (one 503 from `GetOperationalLogEntryCollects`, later 200 but still failing; console WebSocket 1006 errors) — environment instability, so BLOCKED, not a confirmed defect.
- Candidates N2 (no delete confirmation, from Figma) and N3 (paginator count) already existed as 163219 and 163222 when searched later; only N1 (whitespace-only title) was filed (163232).

## Root Cause
Requirement drift between story text and tasks; not reading closing comments; acting on a single unconfirmed observation; not searching ADO again at filing time.

## Incorrect Approach
Calling a Closed-bug symptom a regression without reading its closure; trusting a first observation of my own typing; counting backend errors as product defects.

## Improved Approach
Read the bug's comments/state history before "regression" (rules `resolved-bug-retest.md`, `requirements-analysis.md`); verify with DOM/editor state; re-check on the current build and search ADO immediately before filing; source each finding (documented vs judgement). Independent coverage that worked: search variants (case/trim/special), Media/Creator/Date filters and combinations, Clear all, column visibility persistence, hover tooltip, sort, Cancel-discard.

## Permanent Rule
`story-regression.md`, `resolved-bug-retest.md`, `requirements-analysis.md`.

## Verification Checklist
- [ ] Closure comments read  - [ ] Backend/environment errors separated from UI defects  - [ ] Reports updated when a finding is withdrawn

## Sources
Bugs 163104-163107, 163129, 163167, 163168, 163219, 163222, 163232.

## Confidence
Verified.
