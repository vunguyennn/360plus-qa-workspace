# Case Study — Missed dialog button alignment (PLUS-5791 Favorites > Rename)

Date: 2026-10-21 | Task 161680 | QA https://qaweb360plus.360awareqa.com/

## Context (Bối cảnh)
Full QA run of Favorites > Rename. The prompt included a UI/UX group (spacing, alignment, button states). The report showed 17 PASS, 0 FAIL and no UI defects.

## What was missed
The user found that in the Rename dialog, the Cancel and Save buttons are not aligned to the right edge of the dialog content. Measured afterwards on the "Rename "Tags"" dialog (1568 px wide viewport):

| Element | Left | Right | Right inset from dialog edge |
|---|---|---|---|
| Dialog | 603 | 1103 | — |
| New Name field | 627 | 1079 | 24 px |
| Save button | 991 | 1055 | **48 px** |

Root cause: the actions row (`.mat-mdc-dialog-actions ... flex flex-row items-center pb-6 gap-2`) already spans the content area (627–1079) but also has its own `padding: 8px 24px 24px`, so the buttons get a double 24 px inset.

The defect was visible in my own evidence screenshot `TC05_163112_empty_new_name.jpg`.

## Why it was missed
1. Button checks were done through the DOM (label text, `disabled` state) — positions were never compared.
2. No comparison with a sibling dialog to establish the app's normal footer alignment.
3. Screenshots were taken at 0.6 scale; a 24 px offset became ~14 px and was not zoomed.
4. The UI/UX group was treated as covered after checking only label, icon, focus and truncation — layout was implied as tested when it was not.

## Lesson (Bài học)
Functional/DOM checks do not cover visual layout. A UI/UX item is only covered when it is measured or visually inspected at full scale and compared with an established pattern.

## Rule applied from now on (Cách áp dụng)
For every dialog/form touched in a test run:
1. Zoom or full-scale screenshot of the dialog.
2. Measure dialog, title, fields and footer buttons with `getBoundingClientRect`; compare the left inset of title/fields with the right inset of the last button.
3. Compare with at least one sibling dialog of the same type.
4. Report mismatches with px values; if not checked, mark layout NOT TESTED.
5. Add a "Layout measured" line to the report for each dialog.
