# Story 162329 (PLUS-6013) Route Enhancements: regression and retest of linked bugs

| Field | Value |
|---|---|
| Date | 2026-11-10, 07:12 to 07:36 CST |
| Build | 5.0.0.1115 (Avatar > About, read at start and again mid-run; unchanged) |
| Environment | https://qaweb360plus.360awareqa.com/ , Chrome (local), viewport 1568x745 |
| Account | ntranhoang.vu@gmail.com (Vu Nguyen Testing' User 23) |
| Requirements | Task 162331 description (17 items; AC empty) + BA decisions in 162331 comments: 11/03 (new route defaults Solid / 4 px / Blue / 0 %; works on Main Map, Project Controller, Project & Subsite Map Elements; old routes open as Draw Manually) and 11/06 (Draw Manually follows streets) |
| Bugs linked to story | 43 (42 Closed, 1 New: 163566). One more Route bug not linked: 163646 (Closed, French tooltips; not retested) |
| Tasks | 162331 Resolved, 162433 Resolved, 162332 Closed |

## 1. Result

| Status | Count |
|---|---|
| PASS (fix still holds) | 30 |
| FAIL (bug still present) | 5 (163566 still New; 163609, 163623, 163651, 163739 were Verified/Closed, now fail again) |
| NOT TESTED | 8 |
| New findings (not in ADO, duplicate search done) | 2 |

No ADO item was created, commented or changed.

## 2. Bugs that still fail on 5.0.0.1115

| Bug | State in ADO | Observed on 1115 (each one rechecked once) | Evidence |
|---|---|---|---|
| 163566 Overview > line color not updated in real time | New | In Overview of AI_QA_TEST_ROUTE_REG_1110_FS: selected Red + Solid. The map kept drawing Amber Dash Dot until Save. After Save it changed to Red. Violates R9 "preview route changes before saving" | evidence\163566_overview_not_live_1115.jpg |
| 163609 Default thickness 5px instead of 4px | Closed (Verified 11/05) | New Route in Manage: Thickness slider value 5, label "5px". Line style Solid, colour Blue and transparency 0 % are correct (D1) | DOM read (slider value 5) |
| 163623 Draw Manually > Edit Route > left-click does not add a point | Closed (Verified 11/06) | Main Map > click DM route > Edit > step Route (banner "Click on the map to add points…"). Two left-clicks on empty map spots: the destination list stayed at 3 rows and no point was added. A right-click shows no menu either | evidence\163623_left_click_no_point_1115.jpg |
| 163739 Draw Manually > Edit Route > route not redrawn after dragging a point (pen tool) | Closed (Verified 11/10) | Edit Route + Edit mode: dragged the last point twice (wait 5–7 s each, then edit-mode Save). The marker moves, but the last segment is drawn as a straight line across buildings, not along streets (D4), and the row still reads "201 S Biscayne Blvd" | evidence\163739_drag_point_straight_line_1115.png |
| 163651 Step 3 Access height ≠ Details/Route steps | Closed (Verified 11/06) | Manage > Map Elements: PASS (611 px on Route and Access). Subsite > Map Elements > + Route: Access step 348 px vs Route step 611 px (the access tree has only one subsite). Fails only in the Project/Subsite context | evidence\163651_subsite_access_348_vs_611_1115.jpg |

## 3. New findings (not filed; duplicate search on Brown, Yellow, palette, Line Color, thickness found nothing)

| ID | Finding | Requirement | Retest |
|---|---|---|---|
| N1 | The Line Color palette now has 17 swatches: Red, Pink, Magenta, Purple, Indigo, Blue, Teal, Green, Lime, Yellow, Amber, Orange, White, Light Gray, Dark Gray, Black, Gray. **Brown is missing** and there is no "Bright Yellow" (Yellow = rgb(234,179,8)). On 1104 there were 11 swatches including Brown rgb(139,69,19). Same palette in New Route, Edit Route and Overview | R11 "Add bright yellow and brown as color options" (162331) | Seen in 3 forms |
| N2 | Draw manually: after the points are drawn, the preview line is 3 px while the Thickness slider shows 5px. The preview only follows the slider after the slider is moved | R9 preview, R12 line weight | 2 times (Manage and Subsite) |

## 4. Bugs re-tested PASS (30)

163556 final destination pin uses theme colour · 163557 / 163600 / 163596 / 163655 / 163671 right-click "Add first / next destination" adds a row (Manage and Main Map) · 163567 one-character name accepted · 163568 Cancel removes the drawing · 163575 is NOT TESTED (see 5) · 163577 rows 56 px high with a 12 px gap, no overlap on hover · 163589 100 % transparency gives stroke-opacity 0 (hidden) · 163597 Draw manually click adds points · 163599 Edit mode shows bounding boxes on points · 163601 double-click finishes drawing · 163612 / 163648 route stays on the map when Edit opens (DOM sampled 0 to 2.5 s) · 163616 right-click in the Route step shows only the route menu · 163617 main map draws Arrows and Dash Dot styles · 163620 Edit shows all 3 points of the DM route · 163622 FS edit shows the start and end point icons (middle point not checked) · 163624 the Access tree in a Subsite shows only "00 API - SV Subsite 1" · 163625 no spinner in the Name field · 163647 the saved colour is kept in Edit (Red) and Overview (Amber ring) · 163653 slider at 0 % with no cut-off (visual) · 163659 / 163732 dragging an FS point in Edit re-routes along the path · 163670 setting "Require Unique Map Element Names" = OFF and the duplicate name "Route" is accepted · 163701 Draw manually follows streets · 163706 Edit > Cancel > Create Route: right-click adds a destination · 163733 colour change in Edit recolours both line and markers · 163734 popup opens again after Save.

## 5. NOT TESTED (8) and why

| Bug | Reason |
|---|---|
| 163575 | Needs "Require Unique Map Element Names" = ON; changing a workspace setting was not authorised |
| 163610 | Needs a route created before PLUS-6015; none identified |
| 163611, 163626 | Pen-tool edit of a destination / direction after moving the last point: partly covered by 163739 (straight segment), not run on their exact steps |
| 163614 | Stepper looked clear of the form in screenshots, but no measurement was taken (rule CS-004) |
| 163618 | Import KML needs a route file |
| 163642 | Needs an Info/Action alert with a route (Alert Center) |
| 163643 | Share Live Link would create a shared link; not run |

## 6. Requirement coverage this run (task 162331 + BA decisions)

| Ref | Requirement | Result |
|---|---|---|
| R1 | Choose method Follow streets / Draw manually | PASS |
| R2 | Street route by address search | PASS (Places suggestions, 2 to 4 s) |
| R3 | Street route by clicking the map | PASS (right-click Add first/next destination) |
| R4 | Ordered list; add, reorder, edit, delete | PASS (add, reorder by drag, edit by drag on map; saved order kept after reopen). Delete row not re-run |
| R5 | Generate along streets | PASS (FS and DM) |
| R6 | Draw manually: add / move / delete points | Add PASS on create; add in Edit FAIL (163623); move in Edit FAIL (163739); delete not run |
| R7 | Customize the path after generation | NOT TESTED as a separate feature (only by moving points) |
| R8 | 7 line styles | PASS (7 buttons, single select, drawn on create, Overview, main map) |
| R9 | Preview before saving | Create/Edit PASS; Overview FAIL (163566); DM thickness preview mismatch (N2) |
| R10 | Save as an editable element | PASS (list, Overview, Edit on main map, Subsite list) |
| R11 | Bright yellow and brown | FAIL (N1) |
| R12 / R13 | Weight 1–20 px, transparency 0–100 % sliders | PASS (live preview 8 px / 30 % gives stroke-width 8, opacity 0.7; persisted) |
| D1 | Defaults Solid / 4 px / Blue / 0 % | FAIL on thickness (163609) |
| D2 | Main Map, Project Controller, Project & Subsite | Main Map PASS, Subsite PASS (except 163651), Project Controller NOT TESTED |
| D3 | Old routes open as Draw Manually | NOT TESTED (163610) |
| D4 | Draw Manually follows streets | PASS on create; FAIL after dragging a point in Edit (163739) |

Still open from earlier runs (need BA, not bugs): after Create no message and no redirect (Q7); Follow streets map does not zoom to the route while creating (Q3).

## 7. Observations

- Main Map: once, after closing a route popup and clicking another route line, the app reloaded to /initial-landing and then opened Manage > Projects. Not reproduced, build unchanged (1115). Not counted as a defect.
- In the Edit Route Access step the saved access radio was not detected as checked by the DOM check (0 checked); Save still worked. Not investigated.
- ADO comments on 163557, 163596, 163597, 163611 and 163648 contain the test account password in plain text (rule: no credentials in tickets). They were not repeated here. Removing them needs your action.

## 8. Test data

| Record | Id | State | Cleanup |
|---|---|---|---|
| AI_QA_TEST_ROUTE_REG_1110_FS (Follow streets, 3 Miami addresses, now Solid / Red / 8 px / 30 %, start point moved) | 29620 | ACTIVE | Kept as repro for 163566; delete after review |
| AI_QA_TEST_ROUTE_REG_1110_DM (Draw manually, 3 points, Arrows / Red / 6 px) | 29621 | ACTIVE | Kept as repro for 163623 / 163739; delete after review |
| AI_QA_TEST_ROUTE_REG_1110_TMP, _SUB | – | never saved (Cancel) | – |

Both routes are logged in Workspace\Test_Data_Ledger.md. No setting changed. The Main Map filter that was ticked during the run was back to its original state at the end (bookmark "Route", Filter 1).

## 2026-11-10 ~07:45 CST: per user request, set State=Active + AssignedTo=Vinh Tran on 163566 (reason Approved), 163609/163623/163651/163739 (reason Regression). Verified by re-read; Priority/Severity/Tags/FoundIn unchanged. No comments added.

## 2026-11-10 ~07:55 CST: retest comments added (build 5.0.0.1115; Steps/Actual/Expected/Environment/Evidence, inline image) on 163566 (c12762526), 163609 (c12762527, no image, DOM value), 163623 (c12762528), 163651 (c12762529), 163739 (c12762530). Verified: images HTTP 200, no password, state Active / Vinh Tran.
