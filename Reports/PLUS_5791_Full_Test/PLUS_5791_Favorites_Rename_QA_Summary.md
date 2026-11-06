# PLUS-5791 Favorites > Rename - QA Summary

Date 2026-10-21 (09:39-09:47 ICT) | QA https://qaweb360plus.360awareqa.com/ (build 5.0.0.875 per Avatar > About, checked 10:20) | QA admin account | Real Chrome UI | Evidence: `Evidence/`

## 1. Task summary
[Task 161680](https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/161680) (Resolved), parent [Story 160619](https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/160619) (Active).

## 2. Requirements reviewed
Description only (Acceptance Criteria empty, no attachments): "Ability to rename a favorite." Right Click Menu, label "[Edit Icon] Rename", visible on right-click of a favorite, "allows the user to edit the favorite label in place". One comment points to a Figma link (not accessible here). No validation, length, duplicate or keyboard rules are documented. Local folders `requirement`, `user guide`, `figma` do not exist under those names; nothing Favorites-specific found in `Requirements`.

## 3. Existing bugs
| Bug | State | Decision |
|---|---|---|
| 163112 New Name field not prepopulated with current label | **Active** | SKIPPED_ACTIVE_BUG (TC-05); observed empty field once while opening the dialog, not re-tested further |
| 163113 Submitting Rename reloads page without updating label | Resolved | **Retested - PASS** (label updates immediately, no page reload) |
| 162352 Push-to-Talk favorites | Resolved | Unrelated |
All other Favorites bugs are Closed.

## 4. Execution summary
26 test cases: PASS 17, FAIL 1, SKIPPED_ACTIVE_BUG 1, NEEDS CLARIFICATION 5, NOT TESTED 2. (TC-26 added 2026-10-21 after the user found a layout defect missed in the first pass.)

## 5. Passed
Right-click shows a single "Rename" item with edit icon; clicking outside closes the menu without action; dialog title shows the current label; input focused; Save disabled when empty or whitespace-only; Cancel discards; Enter and Save both commit; label updates without reload (163113); special characters, Vietnamese and emoji stored literally; leading/trailing spaces trimmed; name persists after reload and navigation; favorite still opens Audit Logs > Record Management; page menu still shows Unfavorite; other favorites unchanged.

## 6. Failed
- **TC-26** Rename dialog: Cancel/Save are not aligned to the right edge of the content. Measured on Rename "Tags" (1568 px viewport): dialog 603-1103, New Name field ends at 1079 (24 px inset), Save ends at 1055 (**48 px** inset). The actions row spans the content area and also has padding 8px 24px 24px, so the buttons get a double 24 px inset. Sibling dialog New Note: Save inset 24 px. Evidence: TC26_Rename_dialog_buttons_misaligned.png, TC26_sibling_NewNote_dialog_reference.jpg.

## 7. Skipped
TC-05 (163112).

## 8. New defects
1 new defect (not filed yet): [Favorites > Rename] Cancel and Save buttons are not aligned to the right edge of the Rename dialog content (TC-26). Duplicate search in ADO could not run (Chrome JS permission denied on ADO this session); Found In = 5.0.0.875. Lesson: F:\Claude\Reports\Lessons\Case_Study_PLUS-5791_Rename_Dialog_Alignment.md

## 9. Needs clarification / not tested
- TC-04 Rename opens a **modal dialog** ("New Name"), while the task says "edit the favorite label **in place**". Check against the Figma link in the task comment.
- TC-10 Escape does not close the Rename dialog (typing then continued in the open dialog).
- TC-16 No maximum length: a 157-character name is accepted; the toolbar truncates with "..." and shows no tooltip with the full name.
- TC-17 Duplicate names allowed (two "Map" favorites, distinguishable only by icon).
- TC-22 After reload the renamed favorite moved from the last to the first toolbar position.
- NOT TESTED: rename from other favorite surfaces (overflow / Recently Visited) and other favorite types; permissions (no second account).

## 10. Acceptance criteria coverage
"Ability to rename a favorite": verified end to end (PASS). "[Edit Icon] Rename on right click": PASS. "Edit in place": NEEDS CLARIFICATION. Current-label prefill: open via 163112.

## 11. Remaining risks
163112 still Active; interaction model (modal vs inline) unconfirmed.

## 12. Closure recommendation: NOT READY TO CLOSE
Active bug 163112 and new layout defect TC-26 affects the Rename experience; 163113 is fixed and can be closed after review. No ADO items created or changed.

## Test data
Added "Record Management" page as a favorite, renamed through AI_QA_TEST_RENAME_* values (and an accidental "SHOULD_NOT_SAVEAI_QA_TEST_RENAME_BASIC" while testing Escape), then **removed** it (Unfavorite). No other user's favorites were modified.




## Filed 2026-10-21 (build 5.0.0.875, State New, Assigned Vu Nguyen, tags "Vu Nguyen; AI_QA")
| Bug | Title | Parent / Related | Severity |
|---|---|---|---|
| 163228 | Favorites > Rename > Cancel and Save buttons not aligned to right edge of dialog content | 160619 / 161680 | 4 - Low |
| 163229 | Audit Logs > Broadcast Event Response submissions not recorded | 161047 / 161250, 161048 | 2 - High |
| 163230 | Audit Logs > Edit Record audit does not record actual changed fields | 161047 / 161250, 163200 | 3 - Medium |
| 163231 | Audit Logs > Make a Copy creates two Create Record entries | 161047 / 161250 | 3 - Medium |
| 163232 | Operational Logs > Whitespace-only Title shows generic save error | 162320 / 162322 | 4 - Low |
Not filed (already exist): 163219 (no delete confirmation), 163222 (paginator), 163224 (Rename Esc).
Regression candidate (not filed, Closed bug): 163112 - Rename New Name field still empty on 5.0.0.875.
Synthetic data left: Broadcast draft 1936 AI_QA_TEST_AUDIT_RECHECK875_V2 (evidence), event 1937 ..._COPY (Active, sent to vunguyen@appvity.com only).
