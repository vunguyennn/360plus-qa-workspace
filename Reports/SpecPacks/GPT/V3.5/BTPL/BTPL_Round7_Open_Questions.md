# TC-BTPL Round 7 - Open Questions (2026-11-22)

Baseline: `TC-BTPL_Broadcast_Templates_V3_5_Round6_20261117.xlsx` (257 cases, identical to `F:\Test Case Knowledge\Settings - Templates - Broadcast Event\Broadcast_Events_Templates_Test_Cases_R5.0.xlsx`). Round 7 adds TC-BTPL-258..316 (59 cases) and keeps every existing case unchanged.
Basis of the new cases: CLAR-BT-002 (QA lead, 2026-11-22: the template dialog and the Alert Center Broadcast Event dialog are the same component) + Events observations on build 1199 (Spec Pack section 11, anchors SC1..SC17). Nothing was run in the browser.

| Q | Question | Status | Affects |
|---|---|---|---|
| Q-040 | Events Review shows inserted tokens literally; TC-BTPL-050..052 expect Review to resolve them. Which is right for the template Review? | OPEN, DIFFERS (existing cases not edited) | TC-BTPL-050, 051, 052, 266 |
| Q-041 | Approved Review instruction text for a Save-only template | OPEN | 262 |
| Q-042 | Do duplicate Single select options persist after Save and reopen? | OPEN (Multi-select persists, Events OQ-51) | 285 |
| Q-043 | Product limits: questions, options, answer length | OPEN (CLAR-005: unknown) | 286 |
| Q-044 | Esc with a question row menu open | OPEN (Events build 1016 closed the whole wizard) | 260 |
| Q-045 | BA/Dev confirmation that Info, Save and the missing Send/Schedule are the only differences from the Event dialog; baseline-only Events checks (labels, search, row menu, Recipients extras, Review reach) | OPEN | 261 and the other baseline-only cases (Basis Need Verification) |

Not covered in this round: list-page matrix of the Templates list (sort per column, paging, combined search/date/sort), sends from a template (Events suite), localisation of the new cases.
