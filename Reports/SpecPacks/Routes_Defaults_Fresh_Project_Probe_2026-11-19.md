# Routes - defaults on a fresh project (probe 2026-11-19, build 5.0.0.1183)

Reason: user review said "25 per page" and "Created descending" (TC-ROUTE-003/004, Spec Pack U5) were wrong; rule default-values-fresh-item.

| Step | Observed |
|---|---|
| Created project `AI_QA_TEST_ROUTE_DEFAULTS_20261119` (id 27400, team 00 Bi Team, number AIQA-RD-1119, status Active) | Projects list 207 -> 208 |
| Project > Map Elements, no elements | Items per page = 10; dropdown options 5, 10, 25, 50, 100, 250; "No map elements" |
| Created route `AI_QA_TEST_ROUTE_DEFAULTS_A` (Dallas, Texas -> Austin, Texas, defaults, access = the project) | List shows 1 - 1 of 1; header "Map Element Name" with an up arrow; Created has no arrow |
| Manage > Map Elements (shared list, 1647 items) | 25 per page, Created with a down arrow - remembered view, not asserted as default |

Not done: sort order with 2 or more elements (only one route created; the arrow on Name is the observed default); clean-profile read of the Manage list.
Test data: project 27400 and route A kept for evidence (ledger).
