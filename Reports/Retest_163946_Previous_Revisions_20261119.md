# Retest Bug 163946 (PLUS-6425) Log > Toggle for Show Revision

- Date: 2026-11-19 · Build: 5.0.0.1182 (Found In 5.0.0.1167) · Bug state when retested: Resolved/Fixed (rev 5, 2026-11-19 08:49Z)
- Env: QA https://qaweb360plus.360awareqa.com/ · Chrome · account Vu Nguyen Testing' User 23 (shows alias "Cyclone" after save)
- Project: 00 Vu Route 2 (id 20086) · test note title ends `AI_QA_TEST_REV_163946` (left in QA; entry "AI_QA_TEST_REV A v2")
- Source of expected: bug Repro Steps (no AC) + Figma mockup PLUS-6000 (Log Tab, Previous Revisions checked/unchecked). Expected not approved by BA where marked.

| # | Check | Result | Evidence |
|---|---|---|---|
| 1 | Checkbox "Previous Revisions" on Log tab, bottom-left, default unchecked | PASS | new and saved note |
| 2 | Reopen note: checkbox back to unchecked | PASS | observed |
| 3 | Unchecked: no Entry Type column; checked: Entry Type is last column, values Current / Previous Revision | PASS | screenshot |
| 4 | Previous Revision rows shown as additional rows under their Current entry (grey text, no "..." menu) | PASS (matches mockup; spec silent) | screenshot |
| 5 | Export unchecked (CSV): 5 columns, no Entry Type, no Revision columns | PASS | OperationalLog_2026-11-19T03_21_32.csv |
| 6 | Export checked (CSV and Excel): adds Entry Type, includes revision row, none of the 5 removed Revision columns | PASS | ...T03_22_26.csv, ...T03_22_58.xlsx |
| 7 | Table Note of Previous Revision rows = note of previous version | FAIL | table: both Previous Revision rows have empty Note; export row shows "AI_QA_TEST_REV A v1" |
| 8 | Table equals export (requirement: export matches table) | FAIL | table 3 rows (Current dated 03:19, 2 revisions dated 03:19, notes blank); CSV/Excel 2 rows (Current 03:22 "v2", Previous 03:19 "v1") |
| 9 | Row menu > Revisions dialog consistent with table | FAIL (related) | dialog shows "Versions (0)" and empty form while table lists 2 Previous Revisions |
| 10 | Empty state with checkbox checked | OBSERVED differs from mockup | real UI: "No operational logs", no column headers; mockup shows headers incl. Entry Type |
| 11 | Sort order, date format, Collect None label vs mockup | NOT TESTED / needs BA | only entries without Collect created; no media/Collect entries tested |

Other observations: edit of an entry before the note is saved creates no revision (Revisions menu item disabled until the note is saved); Creator shows real name before save and alias after save.

NOT TESTED: entries with Collects/media, multiple pages, search/filter with checkbox checked, Edit dialog of existing note with many revisions (>2), alias on revision rows, date format preference.

Verdict: **FAIL (keep bug 163946; Resolved fix not accepted)** because #7, #8, #9. No ticket or comment created, state unchanged.
