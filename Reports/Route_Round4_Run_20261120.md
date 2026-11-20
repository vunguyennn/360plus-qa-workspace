# TC-ROUTE Round 4 extension - real run 2026-11-20

Build **5.0.0.1190** (Avatar > About; drift from 1183 used on 2026-11-19, logged in `Workspace\QA_Build_Version.md`). Account ntranhoang.vu@gmail.com, QA site. Fixture: route `AI_QA_TEST_ROUTE_DEFAULTS_A` (id 29747) in project `AI_QA_TEST_ROUTE_DEFAULTS_20261119` (27400).
Workbook: `Reports\SpecPacks\GPT\V3.5\ROUTE\360Plus_Routes_Test_Cases_V3_5_Round4_20261120.xlsx` (113 cases = 85 + 28 new; checker 39/39 PASS). Expected Results follow the observed behaviour (CLAR-ROUTE-001), not BA-approved.

## Result of the new cases (executed on the site)
| Case | Result | Observed |
|---|---|---|
| TC-ROUTE-086 Tags save/remove | PASS | Tag "test 3" saved, shown in Tags column, still there after reload; removed again, column empty |
| TC-ROUTE-087 Share | PASS | Shared Access lists projects with checkboxes; Share enabled after one project; share badge on the route icon after reload; menu shows Unshare. Share sends no notification. Escape inside the open dropdown closes the whole dialog without sharing |
| TC-ROUTE-088 Unshare | PASS | Badge gone after reload; menu back to Share; no confirmation dialog |
| TC-ROUTE-089 Move | PASS | Route to "00 API - SV Subsite 1": project list shows 0 map elements; Manage > Map Elements shows Access = that subsite |
| TC-ROUTE-090 Overview Access panel + Move back | PASS | Access panel lists the access, kebab menu has Move and Share; Move to the project restored Access |
| TC-ROUTE-091 Overview change needs Save | PASS | After a change Cancel and Save appear; reload without Save discards the change (Solid/Blue again) |
| TC-ROUTE-092 Overview Save persists | PASS | Dash + Red saved, kept after reload, line on map red; restored to Solid + Blue and saved |
| TC-ROUTE-093 Dash drawn dashed? | NEED VERIFICATION | Dash selected after reload, but the line looks solid red at the default zoom (same as 079 for a manual Dash Dot route). Q-021, not claimed as a bug |

Re-check on build 1190: the new project list still shows 10 per page and Name ascending (TC-ROUTE-003/004 unchanged).

## Edit Route wizard (second run, same day, build 1190)
Entry path: main Map > Control Panel filter, tick the project (Spaces > 00 Bi Team > AI_QA_TEST_ROUTE_DEFAULTS_20261119) > zoom to the route (address search "31.5, -97.1", then scroll out) > end marker > popup icon "Edit Details".
| Case | Result | Observed |
|---|---|---|
| TC-ROUTE-094 Edit Route saves name, style, thickness, colour | PASS | Name AI_QA_TEST_ROUTE_DEFAULTS_A_EDIT, Dash Dot, 10px, Orange; Access step shows the project radio checked and Save enabled; after Save the main map draws a thick orange dash-dot line; Overview shows the new name and Orange |
| TC-ROUTE-095 Overview shows the style/thickness saved by Edit Route | NEED VERIFICATION | After the wizard save the Overview Route Details shows Straight / Solid and 4px (checked twice after reload) while the map line is dotted and thick. Defect candidate, Q-022, not claimed as a bug. Restored by renaming, clicking Blue and Save on the Overview (that also saves Solid / 4px): original state confirmed |

Effect on TC-ROUTE-093: on Overview the Dash style saved from the panel itself persisted and the panel showed it; the solid-looking line there stays Q-021.

## (superseded list, see "STILL NOT TESTED" below)
- Adding, deleting or reordering destinations and changing Access with Save in Edit Route: not run (a new destination changes the street path and the Access change moves the route; moving was covered by 089/090).
- Security Role / Subsite / SRA visibility of routes, Home widgets, Activity and email/SMS/push: no safe fixture or entry point found; Audit Log not reachable through the command search ("audit": no results).
- Real send to a recipient: nothing to send; Share only grants project access.
## Test data / cleanup
Tag test 3 added then removed; Share then Unshare; Move to the subsite then back; Overview style Dash/Red then Solid/Blue. Route 29747 ends exactly as before. Nothing deleted.


## Bug filed: ADO 163978 (case 095)
`Map > Manage Map Element > Routes > Overview > Route Details shows Straight / Solid and 4px after Edit Route saved Dash Dot and 10px`. State New, assigned Vu Nguyen, tag Vu Nguyen, Found In 5.0.0.1190, Priority 2, Severity 3 - Medium, iteration Sprint 255 - 1109, parent story 159975, related 163647 and 163566 (similar areas, different symptoms). Duplicate search (Id above 150000, route/overview/edit/style/thickness keywords) found no same-symptom bug. Evidence: 2 annotated screenshots (Reports\Evidence_095\), uploaded and embedded inline, both load (image content type, size above 100 px); post-save check of fields, relations, QA URL, account, Actual/Expected passed. Note: bug 163970 is now Resolved (Vinh Tran, Found In 1182); not retested here.

## Remaining areas run on 2026-11-20 (build 1190)
| Case | Result | Observed |
|---|---|---|
| TC-ROUTE-096 Edit Route add destination | PASS | Empty third row gates Next; Waco, Texas added and kept after reopen |
| TC-ROUTE-097 reorder by drag | PASS | Order Dallas, Waco, Austin kept after Save; map line straighter |
| TC-ROUTE-098 delete destination | PASS | Back to Dallas and Austin after Save |
| TC-ROUTE-099 Edit Route Access change | PASS | Access = 00 Bi Project 3D on Overview; Move dialog greys the current project |
| TC-ROUTE-100 project Overview widgets | PASS | Info Alerts, Action Alerts, Files, Live Map, Collects; no Map Elements widget |
| TC-ROUTE-101 Rules Route trigger | PASS | "On These Routes" lists Individual Routes: AI_QA_TEST_ROUTE_DEFAULTS_A; draft cancelled, no rule saved |
| TC-ROUTE-102 Security Roles table | PASS | Site Custom Viewer table has a Map Elements row; effect not tested |
Restored: destinations (2), Access (AI_QA_TEST_ROUTE_DEFAULTS_20261119), style Solid, 4px, Blue, name original.

## STILL NOT TESTED
- Effect of the Map Elements permission on a restricted user (no second account); Subsite / SRA visibility of routes.
- Email, SMS and push: a Route-trigger rule needs a device and recipients and would send alerts; not run.
- Audit Log and an Activity feed for routes: no entry point found (command search "audit": no results).
- Real send of any notification.


## Entry points: create, edit, save (third run, 2026-11-20, build 1190)
| Case | Result | Observed |
|---|---|---|
| TC-ROUTE-103 create from Project > Map Elements (Follow streets) | PASS | Add-map address carries accessType project and the project id; Access step shows only that project, preselected, Create enabled; after Create the screen stays on the add map (no message); route listed with the project as Access |
| TC-ROUTE-104 create from Subsite > Map Elements tab (Draw manually) | PASS | Same pattern with accessType Subsite; Access step = "00 API - SV Site 1 > 00 API - SV Subsite 1" preselected; Total 32 to 33 |
| TC-ROUTE-105 create from main-map right-click | PASS | Menu: Create Map Element > Annotate, Geofence, Point of Interest, Route; "Add first destination" and "Add next destination" on the map; Access step is the full tree with nothing selected and Create disabled until a radio is chosen; wizard closes after Create |
| TC-ROUTE-106 empty-list "New Map Element" | PASS | Same four types; Route opens the same add map with the project as access |
| TC-ROUTE-107/108/109 edit + Save on Overview (route from Project list / map right-click / Subsite) | PASS x3 | Name and colour persisted after reload in each; Overview from a list carries returnUrl and the container in the breadcrumb |
| TC-ROUTE-110 duplicate Name | NEED VERIFICATION | No message, Next enabled, second Route with the same Name created (Subsite total 33 to 34). Closed bug 163575 reports the missing message; Q-023 |
| TC-ROUTE-111 one-character Name | NEED VERIFICATION | "A" accepted, Next enabled. Closed bug 163567 reports the missing minimum length of 2; Q-024 |
The "Create a route" link of the add page is the left-toolbar tool (same element), so it is covered by 017/103-105.

Observation not turned into a case (Q-025, unexplained): at about 03:02 the fixture Route 29747 (set back to Blue, Straight / Solid, 4px) showed Orange and a thick dash-dot line on both the main map and the Overview, i.e. the Dash Dot / 10px / Orange saved earlier by Edit Route. A Move to the Subsite and back (from the Overview Access panel and from the list) did not reproduce it, so the cause is unknown. It was set back to Blue and verified after reload. Worth a retest by the team: repeated Edit Route saves after an Overview Save.

Mistake and fix: during a Move-back, the Move dialog had not applied my search text yet and my click picked the first project in the list, so the fixture Route was briefly in another team's project (the project whose name is a string of special characters). It was moved back to AI_QA_TEST_ROUTE_DEFAULTS_20261119 and the Access panel was verified. No other data of that project was touched.

## Test data (this run)
Created and deleted: AI_QA_TEST_ROUTE_ENTRY_PROJ_E, _MAP_E, _SUBSITE (x2, one duplicate by design). Wizards cancelled: name-length probe. The empty-list probe moved the fixture Route to the Subsite and back. Fixture AI_QA_TEST_ROUTE_DEFAULTS_A ends in project 27400, Blue, Straight / Solid, 4px, two destinations.


## Answers from the QA lead and the last probe (2026-11-20, CLAR-ROUTE-002)
- TC-ROUTE-110 (duplicate Name): ANSWERED. The workspace setting Settings > General > Naming Convention > "Require Unique Map Element Names" is OFF, so duplicates are allowed. Case rewritten as Defined (Q-023 closed). Behaviour with the setting ON is NOT TESTED (shared workspace setting, not changed).
- TC-ROUTE-111 (one-character Name): ANSWERED. Bug 163567 Expected Result says the name must not require at least 2 characters, so one character is valid. Case rewritten as Defined (Q-024 closed). My earlier wording "missing minimum length" was wrong.
- TC-ROUTE-112 (Manage Map Element icon): PASS. The second icon of the main-map route popup opens the Route Overview in a dialog over the map (address stays the main Map; close button); closing it returns to the map with the popup open.
- TC-ROUTE-113 (NEED VERIFICATION, Q-025): after the Overview was saved with Blue / Solid, the standalone Overview shows Blue / Solid, but the main map still draws a thick orange dash-dot line (with a thin blue line beneath) and the route dialog shows the route in orange (the values saved earlier by Edit Route). Reproduced at about 03:02 and 03:15. Likely the same root cause as ADO bug 163978 (Overview and Edit Route keep different style data); not added to the bug, waiting for the QA lead.
## NOT TESTED (still)
- Unique-name behaviour with Require Unique Map Element Names ON; permissions for restricted users; Subsite/SRA visibility; email/SMS/push; Audit Log and Activity.


## Update (QA lead, 2026-11-20)
TC-ROUTE-113 / Q-025 is a duplicate of an existing bug (linked to 163978); no new bug. Requirement: when a Route is edited on any surface, all other surfaces must show the correct saved values. TC-ROUTE-095 and 113 now keep that Expected Result as Defined and FAIL on build 1190 (known defect), like TC-ROUTE-037. Remaining NEED VERIFICATION: TC-ROUTE-093 only.


TC-ROUTE-093 answered by the QA lead: Dash on a Follow streets Route is drawn dashed (Q-021 closed). Case rewritten as Defined and FAILS on build 1190 (line looked solid, one observation); no ADO bug filed yet. No case is left in NEED VERIFICATION in the Round 4 extension.

