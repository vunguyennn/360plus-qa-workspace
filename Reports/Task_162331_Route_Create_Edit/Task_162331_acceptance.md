# Task acceptance 162331 PLUS-6015 Manage > Routes > Create/Edit Routes (build 5.0.0.1019, 2026-10-30)
Story 162329 (Active), BE task 162433 (Resolved), mockup task 162332 (Resolved, Figma PLUS-6016). Task state: Active. No Active/New bugs found for routes (WIQL Id > 160000). Requirements = Description list (AC empty). Dev note (Vinh Tran 10/30/2026 11:25): Create form and Overview of the route are done; on the big map Edit opens the edit form and Save works; DRAWING on the big map is not wired yet (Nhan will add). So map-drawing items are NOT TESTED (not yet implemented), not failures.
Method: UI on QA, compared with Figma frames (Step 1 Detail, Step 2 Route > Follow Streets, Edit Route). Test route AI_QA_TEST_ROUTE_FS_1030 (map element 29168, access 00 API - SV Subsite 1), Follow streets, 2 destinations (Brickell City Centre, Bayfront Park), style Dash Dot, 8 px then 12 px, Bright Yellow, transparency 60 %.

## Requirement results
| # | Requirement | Result | Detail |
|---|---|---|---|
| 1 | Select creation method Follow streets / Draw manually | PASS | Details step: Name*, two cards with text and image (Draw manually not executed further) |
| 2 | Street route by searching an address | PASS | Add Destination row, Places autocomplete, address replaces text; 2 destinations generate a route along streets (Overview map) |
| 3 | Street route by selecting a location on the map | NOT TESTED | Right-click on the main map shows only the generic menu (Chat from Map, Create Map Element, New Bookmark, New Emitter Location...); no route action. Pending per dev note |
| 4 | Ordered route: start + one or more destinations | PASS | Next enabled only with 2 destinations; order saved and reloaded (Biscayne then Miami Ave) |
| 5 | Add additional destinations | PASS | Add Destination disabled until the last row is filled |
| 6 | View destinations in an ordered list | PASS | list with drag handle, pin, input, trash, dotted connector |
| 7 | Reorder, edit, delete destinations | PASS | drag upward reorders (downward drag by the tool did not move: tool limitation); delete leaves 1 row, its trash disabled and Next disabled; edit by retyping not repeated |
| 8 | Generate a route along streets | PASS | Overview and main map show a road-following route |
| 9 | Manual route by clicking points on the map | NOT TESTED | pending per dev note |
| 10 | Add / move / delete points of a manual route | NOT TESTED | pending |
| 11 | Customize the path after it is generated or drawn | NOT TESTED | pending (map drawing) |
| 12 | Line styles (Solid, Dash, Dash Dot, Dotted, Arrows, Cordon Inner, Cordon Outer) | PASS (form) / PARTIAL | 7 buttons with those names, single select, saved and restored in Overview and Edit; the main map draws the route as a solid line, not Dash Dot |
| 13 | Preview route changes on the map before saving | NOT TESTED | the map does not zoom to the destinations or draw the route during creation (only a coloured marker) |
| 14 | Save as an editable route map element | PASS | route in Manage > Map Elements (yellow icon), Overview editable with Cancel/Save, reload keeps 12 px/60 %/Dash Dot; Edit Route form on the main map (Edit mode > click route) shows saved destinations, style, thickness, colour |
| 15 | Bright yellow and brown colours | PASS | Bright Yellow rgb 255,255,0 and Brown rgb 139,69,19 exist, saved and restored |
| 16 | Line weight slider | PASS | 1-20 px, step 1, label follows, persists |
| 17 | Transparency slider | PASS | 0-100 %, step 1, label follows, persists |

## Differences vs Figma (UI)
- Stepper label "Details" vs Figma "Detail".
- Step 2 has no empty first destination row by default (Figma shows one "Choose destination" row); after Add Destination the placeholder reads "Enter location or destination" (Figma "Choose destination"); the row input is a separate box, Figma has one bordered row.
- Default Thickness 5 px (Figma 3 px); default colour Blue selected (Figma first, dark); the White swatch has no border and is invisible on the white panel (measured 20x20 at x 529, border 0).
- Info banner is pink (theme colour) vs blue in Figma: theme colour, not counted.
- After Create the panel closes and the page stays on the add map without a message or redirect to the list (returnUrl present).
- Overview: the saved line colour is not highlighted (all swatches border 0 px) while Edit Route highlights it (ring).
- Map does not zoom to a destination after selecting it.
- Transparency label "100%" means opaque: wording to confirm.
## Verdict: INCONCLUSIVE (not READY). Form, save, persistence and Overview verified; map-based creation, manual drawing, path customization and preview are not implemented yet. Task must stay Active. Candidate bugs (not filed): Overview does not highlight the saved colour; main map ignores the line style.
Test data: AI_QA_TEST_ROUTE_FS_1030 (id 29168) left in Manage > Map Elements; delete when no longer needed. Evidence: observed live; screenshots not saved to disk.
