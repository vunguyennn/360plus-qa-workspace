# Case Study — PLUS-5791 Favorites > Rename (CS-004)

## Context
Task 161680 (parent Story 160619). Sources: `Reports\PLUS_5791_Full_Test\`, `Reports\Lessons\Case_Study_PLUS-5791_Rename_Dialog_Alignment.md`, ADO bugs 163112, 163113, 163224, 163228.

## Original Goal
Full QA of right-click Rename (menu, edit, save/cancel, validation, persistence) skipping known bugs.

## Observed Problem
Verified: report first said 17 PASS / 0 FAIL. The user then showed the Rename dialog's Cancel/Save were not right-aligned. I had checked only labels and disabled state through the DOM. Later measurement: field ends 24 px from the dialog edge, Save ends 48 px (the actions row already spans the content and also has 24 px horizontal padding); New Note dialog Save is 24 px — filed as 163228. Also: Rename is a modal dialog while the task text says "in place" (needs clarification); Escape does not close it (existing 163224); 163112 (empty prefill) was Active and skipped, then found Closed yet still reproducing on build 5.0.0.875.

## Root Cause
Verified: UI/UX group treated as covered without a visual/measured check; scaled screenshots hid a 24 px offset.

## Incorrect Approach
Declaring UI coverage from DOM state; 0.6-scale screenshots only; no sibling-dialog comparison.

## Improved Approach
Full-scale/zoom screenshot, `getBoundingClientRect` for dialog/title/field/buttons, compare with a sibling dialog, report px values; otherwise NOT TESTED. Keep skipping only the exact known scenario (163112) and test everything else (menu dismiss, whitespace, Cancel, Enter/Save, special characters, long and duplicate names, persistence, destination).

## Permanent Rule
`.claude/rules/qa-core.md` (layout checks); memory rule ui-layout-check-by-measurement.

## Verification Checklist
- [ ] Layout measured for every dialog touched  - [ ] Known bugs referenced by ID  - [ ] Findings distinguished: new vs existing vs needs clarification

## Sources
Bugs above; build 5.0.0.875 (Avatar > About 2026-10-21).

## Confidence
Verified (measurements and ticket data); the "in place" interpretation is an open question.
