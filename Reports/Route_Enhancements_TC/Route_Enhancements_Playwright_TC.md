# Route Enhancements - Test Cases for Playwright automation

Story: ADO 162329 (PLUS-6013) R5.0 Manage > Map Elements > Route Enhancements (Active)
Tasks: 162331 (PLUS-6015 Create/Edit Routes, Resolved per digest rev 27) · 162433 (BE, Resolved) · 162332 (PLUS-6016 Mockup, Resolved; Figma)
Bugs linked to the story: none in the digest (checked 2026-11-08). Candidate bugs not filed: PQ-03, PQ-04 (see section 6).
Prepared 2026-11-08 from: task 162331 description, ADO comments of 2026-11-03 and 2026-11-06 (digest batch 170), QA run on build 5.0.0.1019 (`Reports\Task_162331_Route_Create_Edit\`). The build under test must be read from Avatar > About before every run; nothing here was executed on the current build.

## 1. Requirement baseline (source priority: written requirement > ADO comment > observed build)

| Ref | Requirement | Source |
|---|---|---|
| R1 | Select a route creation method: Follow streets / Draw manually | 162331 description |
| R2 | Street route by searching an address (Google Directions) | 162331 |
| R3 | Street route by selecting a location on the map | 162331 |
| R4 | Ordered route: start point + one or more destinations; add more; ordered list; reorder, edit, delete | 162331 |
| R5 | Route is generated along streets between selected points | 162331 |
| R6 | Draw manually: click individual points on the map; add, move, delete points | 162331 |
| R7 | Customize the path after it is generated or drawn | 162331 |
| R8 | Line styles: Solid, Dash, Dash Dot, Dotted, Arrows, Cordon Inner, Cordon Outer | 162331 + BA comment 2026-10-12 (story) |
| R9 | Colours incl. Bright Yellow and Brown; line weight bar; transparency bar | 162331 + story comment |
| R10 | Preview route changes on the map before saving | 162331 |
| R11 | Save as an editable route map element | 162331 |
| D1 | Defaults for a NEW route: Solid, 4 px, Blue, 0 % transparency | ADO comments Matt Booth 11/03, G. Herboek 11/03 |
| D2 | Enhanced route features must also work on: Main Map, Project > Controller, Project & Subsite > Map Elements | same |
| D3 | Routes created before PLUS-6015 open for editing with "Draw Manually" selected | same |
| D4 | "Draw Manually" follows streets between the points chosen on the map (intended; straight-line drawing is a future enhancement, NOT in scope) | G. Herboek 11/06 |

Not written anywhere (ask BA, do not invent expected results): numeric bounds of weight and transparency (observed 1-20 px and 0-100 %, step 1 on build 1019), Cordon Inner/Outer visual definition, waypoint limit, behaviour when Google Directions fails, can a street route switch method after generation. See section 7.

## 2. Conventions for the Playwright author (project `F:\360Plus_Playwright`)

- Selectors: `data-testid` only, defined in `src/pages/*` (create `src/pages/routes.page.ts`). If a control has no `data-testid`, list it in a "missing testid" note; do not use CSS or text selectors in specs.
- Test ID prefix `RT-` (e.g. `RT-CRT-01`); spec file `tests/routes/*.spec.ts`; one `test.describe` per section; each test uses `test.step()` with the step text below.
- Test data: names start `AI_QA_TEST_ROUTE_<task>_`; create only your own routes, delete them in `afterEach`/`afterAll`, log them in `logs/created_routes.jsonl` and `F:\Claude\Workspace\Test_Data_Ledger.md`.
- Account: the QA admin from `.auth` storage state; never type passwords. Read the build from Avatar > About at the start and write it in the run log.
- Google Places autocomplete: type a fixed QA-area address, wait for the suggestion list (`expect.poll`), choose the first suggestion; no `waitForTimeout`.
- Map canvas clicks: Google Maps is a canvas, so click by position relative to the map container's bounding box and assert through the DOM/state afterwards (point list, saved destinations); mark tests that depend on pixel positions `@map`.
- Sliders: use keyboard (`Home`, `ArrowRight`) on the slider; read the label text and the saved value after reload.
- Colours: assert the computed `rgb(...)` of the swatch or the saved value, not a screenshot.
- Layout/visual claims need a measured check (`getBoundingClientRect`) or a baseline-approved snapshot; otherwise the case stays NOT TESTED. Differences vs Figma without an approved baseline are DESIGN_CLARIFICATION, not failures.
- No notification, email or SMS is involved; no send gate is needed.
- Automation level: **A** = fully automatable, **S** = semi (map pixel clicks or Google dependency, needs human review of the first run), **M** = manual/visual only.

Common precondition `PRE`: signed in as the QA workspace admin; Manage > Map Elements open; access group "00 API - SV Subsite 1" available (used by earlier run).

## 3. Test cases - create and edit (task 162331)

| ID | Pri | Title | Steps | Expected | Ref | Auto |
|---|---|---|---|---|---|---|
| RT-CRT-01 | Critical | Creation method options | PRE → New Route → Details step | Name field required; two method cards "Follow streets" and "Draw manually" with text and image; Next disabled until Name is filled and a method chosen | R1 | A |
| RT-CRT-02 | High | Name is required | Leave Name empty, choose a method | Next stays disabled; filling the name enables it | R1 | A |
| RT-CRT-03 | Critical | Street route from two addresses | Name = `AI_QA_TEST_ROUTE_FS_<ts>` → Follow streets → Route step → fill destination 1 and 2 from autocomplete → Next → Create | Address text is replaced by the chosen suggestion; Next enabled only with 2 destinations; route saved; success state per build (note actual) | R2, R5, R11 | S |
| RT-CRT-04 | High | Add Destination disabled until last row filled | Follow streets → Route step; leave the last row empty | "Add Destination" disabled; enabled after the row is filled | R4 | A |
| RT-CRT-05 | Critical | Add several destinations | Add destinations until 4 rows | Each new row appended; ordered list shows drag handle, pin, input, trash, connector | R4 | A |
| RT-CRT-06 | Critical | Reorder destinations | Drag row 3 above row 1 (use upward drag; downward drag by the tool was unreliable on 1019) | Order changes in the list; after Create and reopen the saved order matches | R4, R5 | S |
| RT-CRT-07 | High | Edit a destination | Retype the address of row 2 and choose a suggestion | Row updated; saved route uses the new address | R4 | S |
| RT-CRT-08 | High | Delete a destination | Delete row 2 of 3 | Row removed; with 1 row left its trash and Next are disabled | R4 | A |
| RT-CRT-09 | Critical | Route follows streets | Create a 2-destination route; open Overview | The route is drawn along streets (not a straight segment) | R5 | M (visual) |
| RT-CRT-10 | High | Street route by clicking the map | Follow streets → click a start and an end point on the main map | The points become destinations; route follows streets. Pending on 1019: no map entry point existed | R3 | S @map |
| RT-CRT-11 | Critical | Draw Manually - add points | Name → Draw manually → click 3 points on the map | 3 points listed/shown in click order | R6 | S @map |
| RT-CRT-12 | Critical | Draw Manually follows streets | Draw manually with 2 points on different streets | The line between the points follows streets (D4); a straight line crossing buildings is a FAIL | R6, D4 | M (visual) |
| RT-CRT-13 | High | Move a point | Drag point 2 to another position | Point moves; line recomputed along streets | R6 | S @map |
| RT-CRT-14 | High | Delete a point | Delete point 2 of 3 | Point removed; route recomputed | R6 | S @map |
| RT-CRT-15 | High | Customize the path after generation | Generate a street route; adjust the path | Path changes before saving; saved route keeps the change. OQ-RT-04 | R7 | S |
| RT-CRT-16 | High | Preview before saving | During creation add destinations/points | The map zooms to the route and draws a preview before Create (not only a marker) | R10 | M (visual) |
| RT-CRT-17 | Critical | Save and reopen as editable | Create → find the route in Manage > Map Elements → open Overview → Edit | Route listed with the route icon; Overview shows name, method, destinations, style; Edit opens with saved values; Cancel/Save work | R11 | A |
| RT-CRT-18 | High | After Create the UI state | Create a route | Panel closes; note the actual behaviour (no message/redirect observed on 1019); expected = needs BA confirmation | R11 | A |
| RT-CRT-19 | Critical | Existing routes default to Draw Manually | Use a route created before PLUS-6015 (fixture needed) → open for editing | "Draw Manually" is selected by default (D3) | D3 | S |
| RT-CRT-20 | High | Edit Route form on the main map | Main Map → Edit mode → click the saved route | Edit Route form shows saved destinations and style | R11, D2 | S |

## 4. Test cases - style (task 162331 + mockup 162332)

| ID | Pri | Title | Steps | Expected | Ref | Auto |
|---|---|---|---|---|---|---|
| RT-STY-01 | Critical | Default styling of a new route | New Route → reach the style controls without changing them | Line style Solid, thickness 4 px, colour Blue, transparency 0 % (D1). Build 1019 showed 5 px and Blue: a 5 px default is a FAIL against D1, report with the build | D1 | A |
| RT-STY-02 | Critical | Line style options | Open the Line Style control | Exactly 7 options: Solid, Dash, Dash Dot, Dotted, Arrows, Cordon Inner, Cordon Outer | R8 | A |
| RT-STY-03 | High | Line style is single select | Click each option in turn with a real click | One option selected at a time (do not use synthetic `.click()`, it showed two highlighted on 1019) | R8 | A |
| RT-STY-04 | Critical | Line style persists (Overview and Edit) | Select Dash Dot → Create → Overview → Edit | Dash Dot selected in both | R8, R11 | A |
| RT-STY-05 | Critical | Line style is drawn on the Main Map | Save one route per style; open Main Map | Each route is drawn in its saved style. On 1019 every route was drawn solid (candidate bug PQ-04) | R8, D2 | M (visual) |
| RT-STY-06 | High | Bright Yellow colour exists and persists | Pick Bright Yellow → save → reopen | Swatch computes `rgb(255, 255, 0)`; restored after reload | R9 | A |
| RT-STY-07 | High | Brown colour exists and persists | Pick Brown → save → reopen | Swatch computes `rgb(139, 69, 19)`; restored after reload | R9 | A |
| RT-STY-08 | High | Selected colour is highlighted | Open Overview and Edit of a route with a non-default colour | The chosen swatch is visibly marked in both. On 1019 Overview showed no ring (candidate bug PQ-03) | R9 | A (border/ring check) |
| RT-STY-09 | High | Line weight bar | Move the weight slider to min, max and a middle value | Label follows the value; value persists after save and reload. Bounds observed 1-20 px step 1 (confirm with BA) | R9 | A |
| RT-STY-10 | High | Transparency bar | Move the slider to min, max, middle | Label follows; persists. Observed 0-100 % step 1 (confirm with BA) | R9 | A |
| RT-STY-11 | Medium | Style changes preview live | Change style/colour/weight/transparency while on the style step | Preview on the map changes before Create | R10 | M (visual) |
| RT-STY-12 | Medium | White swatch visibility | Select White | Selected state is visible against a white background (observed: 20x20, border 0). Measure; otherwise DESIGN_CLARIFICATION | R9 | A (measure) |

## 5. Test cases - impact areas and regression (D2, story)

| ID | Pri | Title | Steps | Expected | Ref | Auto |
|---|---|---|---|---|---|---|
| RT-IMP-01 | Critical | Route shown and editable on Main Map | Create a styled route; open Main Map | Route visible with its colour/weight/transparency; edit works | D2 | S |
| RT-IMP-02 | Critical | Route in Project > Controller | Open a project that uses the route's access group → Controller | The route is displayed with the saved style | D2 | S |
| RT-IMP-03 | Critical | Route in Project & Subsite > Map Elements | Open Subsite and Project Map Elements lists | The route is listed and opens with the saved values | D2 | A |
| RT-IMP-04 | High | Search and list | In Manage > Map Elements search for the route name (clear the search box first; it keeps the previous text) | Only the route is listed with the route icon | R11 | A |
| RT-IMP-05 | High | Delete own test route | Delete `AI_QA_TEST_ROUTE_*` created in this run | Route removed from Manage, Main Map and project lists; cleanup logged | - | A |
| RT-IMP-06 | High | Route colour consistency (regression of historical bug 80507, Closed) | Compare the colour of the route in Manage, Main Map and Controller | Same colour in all three (Closed is not proof of a fix) | D2 | A |
| RT-IMP-07 | Medium | Shared/live map shows route style | Open a shared live map link that includes the route | Route drawn with saved style. Needs BA confirmation that shared maps are in scope | D2 | S |
| RT-IMP-08 | Medium | Permissions | Sign in as a non-admin without map-element rights (fixture) | No create/edit route action; read-only behaviour per role. Expected needs BA | - | S |

## 6. Candidate bugs to verify (NOT filed; duplicate search on live ADO first)

| Ref | Case | Observation on 1019 | Status |
|---|---|---|---|
| PQ-03 | RT-STY-08 | Overview does not highlight the saved line colour (all swatches border 0); Edit Route shows a ring | Re-test on the current build, then ask the user before filing |
| PQ-04 | RT-STY-05 | Main Map draws a solid line whatever line style was saved | Re-test on the current build |
| - | RT-STY-01 | New route default 5 px; written default is 4 px (D1) | Re-test on the current build |

## 7. Open questions for BA (add to `knowledge\Open_BA_Questions.md` when confirmed needed)

- OQ-RT-01: Visual definition of Cordon Inner and Cordon Outer (no spec or Figma note).
- OQ-RT-02: Numeric bounds of line weight and transparency; are 1-20 px and 0-100 % intended?
- OQ-RT-03: Behaviour when Google Directions/Places fails or returns no route; waypoint limit.
- OQ-RT-04: Can a street route be switched to Draw Manually (or the reverse) after generation?
- OQ-RT-05: Expected message or redirect after Create.
- OQ-RT-06: Are shared/live maps and dashboard maps in the impact scope (only Main Map, Project > Controller, Project & Subsite > Map Elements are confirmed)?

## 8. Suggested run order and data

1. Read the build; run the A-level cases in section 4 and RT-CRT-01/02/04/05/08/17 first (no map clicks).
2. Add S-level cases once the Google/map helpers work; keep M-level cases as manual checks with measured screenshots.
3. Fixtures: one pre-PLUS-6015 route for RT-CRT-19 (ask the user which existing route), one non-admin account for RT-IMP-08 (ask the user), routes `AI_QA_TEST_ROUTE_*` created and deleted by the tests.
4. Counts: 20 create/edit + 12 style + 8 impact = 40 cases; A 21, S 14, M 5 (the Auto column; "A (measure)" and "A (border/ring check)" count as A).
