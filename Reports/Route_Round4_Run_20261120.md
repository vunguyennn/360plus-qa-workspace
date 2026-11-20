# TC-ROUTE Round 4 extension - real run 2026-11-20

Build **5.0.0.1190** (Avatar > About; drift from 1183 used on 2026-11-19, logged in `Workspace\QA_Build_Version.md`). Account ntranhoang.vu@gmail.com, QA site. Fixture: route `AI_QA_TEST_ROUTE_DEFAULTS_A` (id 29747) in project `AI_QA_TEST_ROUTE_DEFAULTS_20261119` (27400).
Workbook: `Reports\SpecPacks\GPT\V3.5\ROUTE\360Plus_Routes_Test_Cases_V3_5_Round4_20261120.xlsx` (93 cases = 85 + 8 new; checker 39/39 PASS). Expected Results follow the observed behaviour (CLAR-ROUTE-001), not BA-approved.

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

## NOT TESTED
- Edit Route wizard (main-map popup > Edit Details) with Save of changed destinations or Access: not run this round (wizard path, only the Overview edit was run).
- Security Role / Subsite / SRA visibility of routes, Home widgets, Activity and email/SMS/push: no safe fixture or entry point found; Audit Log not reachable through the command search ("audit": no results).
- Real send to a recipient: nothing to send; Share only grants project access.

## Test data / cleanup
Tag test 3 added then removed; Share then Unshare; Move to the subsite then back; Overview style Dash/Red then Solid/Blue. Route 29747 ends exactly as before. Nothing deleted.
