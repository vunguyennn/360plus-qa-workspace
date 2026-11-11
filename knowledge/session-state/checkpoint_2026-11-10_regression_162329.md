# Checkpoint 2026-11-10 — Regression story 162329 Route Enhancements

Request (user, VN): read story requirements, full regression TC, recheck previously posted bugs (still bug?). No filing asked.
Sources: task 162331 description (17 items, AC empty) + BA decisions 11/03 (default Solid/4px/Blue/0%, impact Main Map, Project Controller, Project & Subsite Map Elements, old routes default Draw Manually) + 11/06 (Draw Manually follows streets).
Existing: Reports\SpecPacks\Routes_SpecPack.md, Reports\Route_Enhancements_TC\Route_Enhancements_Playwright_TC.md (40 TC).
Bugs linked to story: 43 (42 Closed, 163566 New = Overview line colour not live). Unlinked: 163646 Closed (French tooltips Controller Routes).
Tasks: 162331 Resolved, 162433 Resolved, 162332 Closed.
Build: 5.0.0.1115 (read 07:12 CST)
Tab: 1291905805 (ADO then QA).
Test data: AI_QA_TEST_ROUTE_REG_1110_FS created 07:19 CST (FS, Dash Dot, Amber, 8px, 30%)
Next action: read build, create AI_QA_TEST_ROUTE_REG_1110_* routes, retest bugs grouped Create / Edit (main map) / Overview / Project-Subsite / impact.

## Progress 07:33 CST (build 1115)
Routes: FS id 29620 (now Solid/Red/8px/30%, start point dragged), DM id 29621 (Arrows/Red/6px). Main map filter "00 API - SV Site 1" ticked by me -> untick at end.
PASS: 163556,163557?,163567,163568,163577,163589,163596,163597,163600,163601,163612,163614(visual),163616,163617,163620,163622,163624,163625,163647,163648,163655,163659,163671,163701,163706,163733,163734, PQ-03(ring), PQ-04(main map style)
STILL BUG: 163566 (New) Overview not live; 163609 default 5px (D1=4px); 163623 left-click no point in Edit DM; 163739 drag DM point -> straight line + list not updated; 163651 Subsite Access 348 vs 611 (Manage OK)
NEW: Brown + Bright Yellow missing from palette (17 colours, R11); DM preview 3px while slider 5px (x2)
NOT TESTED: 163610,163611,163626,163618,163642,163643,163653,163575/163670 (setting), Controller
Evidence: Reports\Story_162329_Route_Regression\evidence\
Observation: app reloaded to landing once after clicking a route line on main map (not reproduced)

## DONE 07:40 CST: report Reports\Story_162329_Route_Regression\Story_162329_Regression_2026-11-10.md (PASS 30 / FAIL 5 / NT 8 / new 2). Test routes 29620, 29621 kept ACTIVE pending user review. Next: user decides filing/comments + cleanup.

## 2026-11-10 ~07:45 CST: per user request, set State=Active + AssignedTo=Vinh Tran on 163566 (reason Approved), 163609/163623/163651/163739 (reason Regression). Verified by re-read; Priority/Severity/Tags/FoundIn unchanged. No comments added.

## 2026-11-10 ~07:55 CST: retest comments added (build 5.0.0.1115; Steps/Actual/Expected/Environment/Evidence, inline image) on 163566 (c12762526), 163609 (c12762527, no image, DOM value), 163623 (c12762528), 163651 (c12762529), 163739 (c12762530). Verified: images HTTP 200, no password, state Active / Vinh Tran.
