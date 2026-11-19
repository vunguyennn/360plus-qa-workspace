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

## Review of all written suites for default values (2026-11-19, build 5.0.0.1183)
Suites checked: ROUTE (Round3), EPD, NSR, DLA, BTPL. Defaults were read on fresh items: project 27400 (Map Elements, Export Project Data, New Rule), New Route wizard, New Broadcast Template dialog (cancelled, not saved), New Site Custom Security Role dialog (cancelled, not saved).

| Suite / case | Claim | Fresh result | Verdict |
|---|---|---|---|
| ROUTE-003 / 004 | Created desc, 25 per page | Name asc, 10 per page | fixed (Round3) |
| ROUTE-049 | Thickness 5px | 4px | fixed |
| ROUTE-052 | 11 swatches incl. Bright Yellow | 19 swatches, no Bright Yellow; Blue selected | fixed |
| ROUTE-001 | Total card initially selected | no selected state visible on any card | assertion removed, Q-018 |
| ROUTE-013 / 041 / 055 / 058 | chooser all checked; Straight / Solid selected; Transparency 0%; 4px, Blue | same | confirmed |
| EPD-008 / 020 / 029 / 032 | No Reference Template; Next disabled with no section; Device Filters required, no default; Date Range = Project Duration | same (0 of 11 selected, no format ticked) | confirmed |
| NSR-001 / 018 | trigger order, no trigger preselected; Title/Subtitle "[EVENT] Alert", Message "[EVENT] alert has been triggered from [ASSET]." | same; Note Templates empty by default | confirmed |
| BTPL-030 / 041 / 053 / 055-062 / 071 / 075 / 216 | Default Template unchecked; Category none; Category -> Priority mapping; channels On; Response Mode Standard Response; columns Name, Description, Created | same (UI label is "Default template", lower-case t) | confirmed (label case differs) |
| DLA-059 | new custom role Devices Archive = None | None (Edit None, Command None, Actions All) | confirmed |

Not re-verified on a fresh item: DLA-039 / 046 (Device Log Status filter defaults to Active; needs a new device with logs), BTPL-184 / 185 / 239 (event/cancel dialog defaults depend on existing events and templates), DLA-001 column order (static).
Q-018: Map Elements summary cards show no selected state; ask BA whether "All" is meant to be highlighted.
