# TC-BTPL Round 8 - Open Questions (2026-11-22)

Baseline: Round 6 (257 cases) + Round 7 add-on (59 cases, now rebuilt inside Round 8). Round 8 = 388 cases: TC-BTPL-001..257 (20 revised, see BTPL_Round8_revisions.txt), 258..316 shared dialog (Round 7, wording fixed to the real labels: Short Text, Single Selection, Multi-Select, "Add Question"), 317..321 tokens stay unresolved, 322..388 Broadcasts list (layout, search, sort, paging, Created filter, columns and selection, row actions, combined controls).
Evidence: UI probe on build 5.0.0.1199 (Reports\Broadcast_Templates_List_And_Dialog_Probe_20261122.md). Statements: CLAR-BT-002 (same component), CLAR-BT-003 (tokens stay in a template, applied when an Event is created).

| Q | Question | Status |
|---|---|---|
| Q-040 | Review resolves tokens? | ANSWERED-OBS: unresolved (TC-BTPL-050..052 revised; 266 resolved) |
| Q-041 | Review instruction text | ANSWERED-OBS: same as Events (262 resolved) |
| Q-042 | Duplicate Single Selection options persist after Save? | OPEN (285) |
| Q-043 | Questionnaire limits | OPEN (286) |
| Q-044 | Esc with a row menu open | ANSWERED-OBS: closes the dialog (260 resolved) |
| Q-045 | Template dialog differs from the Event dialog only by Info, Save and no Send/Schedule? | PARTLY (data-testid prefix shared); baseline-only cases stay Need Verification |
| Q-046 | Same-day tie-break when sorting | OPEN (348; TC-BTPL-202 kept as Need Verification) |
| Q-047 | End date earlier than Start date | OPEN (365; TC-BTPL-201 kept as Need Verification) |
| Q-048 | Sorting keeps the current page; intended? | OPEN (344) |
| Q-049 | Search or sort with a hidden column | OPEN (335, 349) |
| Q-050 | Factory default sort and page size | OPEN (351); needs a profile that never changed them |
| Q-051 | Created group Clear link; Show/Hide Cancel after a change | OPEN (368, 377) |
| Q-052 | Make a Copy naming: first copy "(1)", later copies | OPEN (384; TC-BTPL-023 revised, TC-BTPL-203 kept as Need Verification) |
| Q-053 | At which step an Event applies the template tokens | OPEN (321) |

Not covered: Favorite toggle, empty-workspace state, French and Dark Mode of the new cases, Created filter End-only entry (the calendar does not allow typing), live probing of the combined four-way filter case, sends.
