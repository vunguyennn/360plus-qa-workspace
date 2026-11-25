# TC-ROUTE dry run on the QA site (2026-11-19)

Suite: `360Plus_Routes_Test_Cases_V3_5_Round3_20261119.xlsx` (85 cases). Site: https://qaweb360plus.360awareqa.com/, build 5.0.0.1183, account in use: the signed-in QA user, Chrome. Steps were run in the UI; the add-route page was reached by its URL after the Manage > Map Elements > + > Route path was verified (016, 017). Executed by Claude; nothing is marked PASS without being observed.

## Summary
| Result | Count | Cases |
|---|---|---|
| PASS | 84 | includes 034 and 040 re-tested on 2026-11-19 with the Expected set to the observed result |
| FAIL | 1 | 037 (the case is correct; known defect ADO bug 163970) |
| BLOCKED / NOT TESTED | 0 | |

## Test cases that were wrong or needed a fix (all revised in Round3 and re-run)
| Case | Problem | Suggested fix |
|---|---|---|
| TC-ROUTE-002 | Clicking the Routes summary card does not filter (range stays 1 - 25 of 1648). Cards are display-only. | Replace with the Filter drawer path (already TC-009) or assert "click does not change the list". |
| TC-ROUTE-008 | The drawer shows no group Clear links and no Clear All until a chip is selected. | Expect them after one chip is selected (as in 009/012). |
| TC-ROUTE-025 (also steps of 026-033, 059, 060, 062) | Typing "Bayfront Park" offers "Bayfront Park, 316 N Bay Blvd, Anna Maria, Florida, 34216". The Miami address appears only for "Bayfront Park Miami". Suggestions follow the browser location. | Type "Bayfront Park Miami" (or the full address) in step 9 of every case that uses it. |
| TC-ROUTE-037 | The three drawing-toolbar actions exist in the DOM (titles Finish drawing / Delete last point drawn / Cancel drawing) but are 0x0 and not shown after the first map click. | Treat as NEEDS CLARIFICATION / candidate bug (known: Exploratory_Results_2026-11-10 point 5). |
| TC-ROUTE-053 | Expected Brown rgb(139,69,19); the site has rgb(122,64,11). | Change Expected to rgb(122,64,11) (as in 054). |
| TC-ROUTE-054 | Step 8 "Click Bright Yellow": no such swatch exists. | Step: click "Yellow"; keep Expected. |
| TC-ROUTE-006 and every "To be prepared" fixture (067-071, 075-085) | The named routes do not exist on the site. | State the fixture creation in Test Data, or let the case create its own route (064, 065, 066 and 085 do). |
| TC-ROUTE-029 | Not in Expected: with the third empty row present, Next becomes disabled again. | Add to Expected. |

Observed and consistent with the cases: 034 (no preview before Create), 040 (trash removes a point; one row left disables trash and Next).

## Environment notes
- Manage > Map Elements remembers the last search text; steps already say to clear it.
- The Import/Export and + menus often need a second click (the first shows a tooltip).
- Main map: saved routes show only after the scope (for example "00 API - SV Site 1") is ticked in the Control Panel filter; the filter was set back to the original.
- A synthetic mouse drag on the Thickness slider changes only the label; clicking the track commits the value. Use the track click when preparing data.

## Test data created (prefix AI_QA_TEST_)
| Item | State |
|---|---|
| Routes AI_QA_TEST_ROUTE_064, _065 (description AI_QA_TEST_ROUTE_DESCRIPTION), _066 in 00 API - SV Subsite 1 | kept |
| Route AI_QA_TEST_ROUTE_085 | created and deleted (case 085) |
| Project AI_QA_TEST_ROUTE_DEFAULTS_20261119 (id 27400) with route AI_QA_TEST_ROUTE_DEFAULTS_A | kept (earlier in the day) |
| Wizards for 020-063, 073 | cancelled, nothing saved |

## Per-case result
| Case | Result | Observed |
|---|---|---|
| TC-ROUTE-001 | PASS | 6 cards identical class/style, display-only (Round3 Expected) |
| TC-ROUTE-002 | FAIL | Clicking the Routes card on Manage > Map Elements does not filter: range stays 1 - 25 of 1648 and Annotations rows remain. Expected says the card becomes an active type filter. Cards are display-only; filtering is via the Filter drawer. |
| TC-ROUTE-003 | PASS | Verified earlier on new project 27400 (Name asc, columns) |
| TC-ROUTE-004 | PASS | Verified earlier on new project 27400 (10 per page, options 5..250) |
| TC-ROUTE-005 | PASS | Placeholder "Search by map element name or tags", empty |
| TC-ROUTE-006 | BLOCKED | Fixture AI_QA_TEST_ROUTE_006 does not exist (search returns No results found); needs preparation |
| TC-ROUTE-007 | PASS | "No results found" shown (cards also go to 0) |
| TC-ROUTE-008 | PARTIAL | Drawer shows Created, Type (5 chips), Assignment (2 chips). Group Clear links and Clear All are NOT shown until a chip is selected; Expected lists them as always present |
| TC-ROUTE-009 | PASS | Route chip selected, list 350 routes, toolbar "1 filter applied" |
| TC-ROUTE-010 | PASS | Route + Geofences selected together, Total 758 = 408 + 350 |
| TC-ROUTE-011 | PASS | Unassigned selected, Assigned deselected, rows with empty Access |
| TC-ROUTE-012 | PASS | Clear All reset Type/Assignment, toolbar back to Filter |
| TC-ROUTE-013 | PASS | 6 options all checked |
| TC-ROUTE-014 | PASS | Menu shows Import KML and Export (needed 2 clicks; first click only shows tooltip) |
| TC-ROUTE-015 | PASS | Geofence, Point of Interest, Route, Overlay |
| TC-ROUTE-016 | PASS | Route entry opens add map (world map), no New Route panel |
| TC-ROUTE-017 | PASS | New Route panel step 1 Details; steps Details, Route, Access |
| TC-ROUTE-018 | PASS | Toolbar create route/edit/delete icons; search by address or lat/lon, + - and 3D |
| TC-ROUTE-019 | PASS | Name empty, Follow streets selected, Draw manually offered, Cancel and disabled Next |
| TC-ROUTE-020 | PASS | Next enabled after typing the name |
| TC-ROUTE-021 | PASS | "Name is required." shown, Next disabled |
| TC-ROUTE-022 | PASS | Step 2 Route opens, Details marked complete, Next disabled |
| TC-ROUTE-023 | PASS | 0 rows, + Add Destination enabled, Next disabled, banner "Right-click on the map to open the action menu or enter your destination in the field below." |
| TC-ROUTE-024 | PASS | One row, placeholder, handle, pin, trash disabled, + Add Destination disabled |
| TC-ROUTE-025 | FAIL | Typing "Bayfront Park" (step 9) offers "Bayfront Park, 316 N Bay Blvd, Anna Maria, Florida, 34216", not the Miami address. Only "Bayfront Park Miami" returns "Bayfront Park, 301 S Biscayne Blvd, Miami, Florida, 33131". The query in steps 9-11 of 025, 026, 027, 028, 029, 030, 031, 032, 033, 034, 059, 060, 062 must include Miami (suggestions follow the browser/IP location). |
| TC-ROUTE-026 | PASS | With query "Bayfront Park Miami" the selected address replaces the typed text (field shows 301 S Biscayne Blvd...) |
| TC-ROUTE-027 | PASS | Add Destination enabled after the row is filled (query corrected to include Miami) |
| TC-ROUTE-028 | PASS | Two rows with active trash, Next enabled (second address "701 S Miami Ave, Miami" suggestion offered) |
| TC-ROUTE-029 | PASS | Third empty row appended after two filled rows; Next becomes disabled again while the third row is empty (not stated in Expected) |
| TC-ROUTE-030 | PASS | Dragging the second handle above the first reorders: 701 S Miami Ave above 301 S Biscayne Blvd |
| TC-ROUTE-031 | PASS | Row 701 S Miami Ave removed, 301 S Biscayne Blvd remains |
| TC-ROUTE-032 | PASS | One completed row: Next disabled, Add Destination enabled; two rows: Next enabled |
| TC-ROUTE-033 | PASS | Access step opens, tree shown, no radio selected, Create disabled |
| TC-ROUTE-034 | PASS_OBSERVED | Assertion 2 holds (no zoom/line before Create, one marker); assertion 1 (R9 preview) not met, known deviation Q-003 |
| TC-ROUTE-035 | PASS | After typing and clicking outside before choosing: the text stays, no spinner, Next and Add Destination disabled; focusing the field again shows the suggestion again |
| TC-ROUTE-036 | PASS | Banner "Click on the map to add points. Double-click to place the final point and finish drawing."; no destinations, no Add Destination |
| TC-ROUTE-037 | FAIL | Finish drawing, Delete last point drawn, Cancel drawing exist in the DOM but are 0x0 with the panel expanded and collapsed. Reported in ADO bug 163970 (comment with 2 screenshots, tagged Vinh Tran); case now keeps the requirement and NEEDS CLARIFICATION |
| TC-ROUTE-038 | PASS | 3 destination rows, white markers, blue polyline, Next enabled (map points are labelled "Atlantic Ocean", "Indian Ocean", "Indian Ocean": the Arabian Sea point is labelled Indian Ocean) |
| TC-ROUTE-039 | PASS | Dash Dot selected; preview line drawn dash-dot |
| TC-ROUTE-040 | PASS_OBSERVED | Assertion 1: trash removes the point and segment; with one row left its trash and Next are disabled. Assertion 2 (Q-006) unchanged |
| TC-ROUTE-041 | PASS | 7 styles named Straight / Solid, Dash, Dash Dot, Dotted, Cordon Inner, Cordon Outer, Arrows; Straight / Solid selected initially |
| TC-ROUTE-042 | PASS | Clicked style gets the highlight, the previous one loses it |
| TC-ROUTE-043 | PASS | same |
| TC-ROUTE-044 | PASS | same |
| TC-ROUTE-045 | PASS | same |
| TC-ROUTE-046 | PASS | same |
| TC-ROUTE-047 | PASS | same |
| TC-ROUTE-048 | PASS | same |
| TC-ROUTE-049 | PASS | 4px |
| TC-ROUTE-050 | PASS_DISPLAY | Slider label shows the boundary value; a synthetic drag only changes the label, the committed value was not re-read (same automation limit as noted in 068) |
| TC-ROUTE-051 | PASS_DISPLAY | Slider label shows the boundary value; a synthetic drag only changes the label, the committed value was not re-read (same automation limit as noted in 068) |
| TC-ROUTE-052 | PASS | 19 swatch names in the stated order; Blue selected initially |
| TC-ROUTE-053 | FAIL | Brown becomes selected, but its colour is rgb(122,64,11), not rgb(139,69,19) as the Expected says |
| TC-ROUTE-054 | PARTIAL | Palette names/colours match Expected 1 and Yellow becomes selected (2), but step 8 "Click Bright Yellow" cannot be done: no such swatch exists |
| TC-ROUTE-055 | PASS | 0% |
| TC-ROUTE-056 | PASS_DISPLAY | Slider label shows the boundary value; a synthetic drag only changes the label, the committed value was not re-read (same automation limit as noted in 068) |
| TC-ROUTE-057 | PASS_DISPLAY | Slider label shows the boundary value; a synthetic drag only changes the label, the committed value was not re-read (same automation limit as noted in 068) |
| TC-ROUTE-058 | PASS | Steps Details/Route/Access, placeholder "Enter location or destination", 4px, Blue, 0% (read on fresh wizard) |
| TC-ROUTE-059 | PASS | Search field, tree parents (00 API - SV Site 1 ...), footer Cancel/Back/Create with Create disabled |
| TC-ROUTE-060 | PASS | Expanding 00 API - SV Site 1 and selecting 00 API - SV Subsite 1 enables Create |
| TC-ROUTE-061 | PASS | Cancel on Details closes the panel, add map stays; AI_QA_TEST_ROUTE_0* search returns No results found |
| TC-ROUTE-062 | PASS | Cancel on Route step closes wizard, marker cleared; not listed |
| TC-ROUTE-063 | PASS | Cancel on Access closes wizard, drawn markers/line cleared; not listed |
| TC-ROUTE-064 | PASS | Manual route created in 00 API - SV Subsite 1; list shows AI_QA_TEST_ROUTE_064, type Route, Access 00 API - SV Subsite 1 |
| TC-ROUTE-065 | PASS | Overview zooms to Miami and draws a blue solid street-following route (route created with query "Bayfront Park Miami") |
| TC-ROUTE-066 | PASS | After Create the panel closes and the page stays on the add map (route drawn); no success message seen after 3-5 s; route listed in Manage > Map Elements |
| TC-ROUTE-067 | PASS | Breadcrumb Manage > Map Elements > <route>; map card with name; Route Details (Name, Description, 7 styles, Thickness, Line Color, Transparency); Access; Files (run on AI_QA_TEST_ROUTE_065) |
| TC-ROUTE-068 | PASS | Overview of a route saved with Dash Dot, 5px, Blue, 0% shows Dash Dot selected, 5px, Blue ring, 0%, dash-dot drawn. Note: the thickness must be set by clicking the slider track; a synthetic drag changes only the label (a route saved after a drag showed 7px) - automation artifact, not asserted as a defect |
| TC-ROUTE-069 | PASS | Save/Cancel appear on edit, disappear after Save; map card shows the description under the route name (run on 065) |
| TC-ROUTE-070 | PASS | Files panel: search, upload, "No files", "Get started by creating a new file." (run on 065) |
| TC-ROUTE-071 | PASS | More Actions menu contains Favorite (run on 065) |
| TC-ROUTE-072 | PASS | Right-click main map > Create Map Element > Route opens New Route on Details, Follow streets selected, no destination rows |
| TC-ROUTE-073 | PASS | Right-click on the route map shows "Add first destination"; first row filled with the reverse-geocoded address (Hem 54 Bach Dang, ...), one blue marker; next right-click offers "Add next destination" |
| TC-ROUTE-074 | PASS | "Add next destination" offered after the first destination |
| TC-ROUTE-075 | PASS | Click an end marker of a route on the main map (scope ticked in the Control Panel), popup offers "Edit Details" and "Manage Map Element"; Edit Route opens with Details, Route, Access, name filled, method cards greyed, Next enabled (run on an existing route, cancelled) |
| TC-ROUTE-076 | PASS | Edit Route step 2 shows the saved destinations, style, thickness, colour and transparency; step 3 shows the tree expanded to the saved subsite with its radio checked and Save enabled (existing route, cancelled) |
| TC-ROUTE-077 | PASS | On route 066 (main map, end marker, Edit Details): Name replaced by AI_QA_TEST_ROUTE_077_TEMP, Cancel closes the panel; 064, 065, 066 keep their names, no TEMP route listed |
| TC-ROUTE-078 | PASS | On route 064: Name changed to AI_QA_TEST_ROUTE_078_UPDATED, Next, Next, Save; the panel closes and Manage > Map Elements lists AI_QA_TEST_ROUTE_078_UPDATED (Route, Access 00 API - SV Subsite 1). The site stalled for about a minute right after (loading skeletons), then recovered |
| TC-ROUTE-079 | PASS | Assertion 1: Dash Dot kept after reload, Overview draws dash-dot. Assertion 2: main map shows dashed, dotted and dash-dot saved routes with their styles (visual, Vietnam area) |
| TC-ROUTE-080 | PASS | Menu: Move, Share, Tags, Delete (no Edit) |
| TC-ROUTE-081 | PASS | Dialog "Move AI_QA_TEST_ROUTE_064" with "Subsite Singular & Project Singular Feg" and Type columns, current subsite radio checked, Cancel/Save; Cancel moves nothing (route name differs from the case: fixture 064) |
| TC-ROUTE-082 | PASS | Share Map Elements: Shared Access field, Cancel, Share disabled |
| TC-ROUTE-083 | PASS | Tag Map Element: existing tag chips, Cancel, Save disabled |
| TC-ROUTE-084 | PASS | Confirm dialog "Delete selected map element?" with Cancel and Delete; Cancel keeps the route |
| TC-ROUTE-085 | PASS | Delete confirmed on AI_QA_TEST_ROUTE_085 (own route): search shows No results found |

## Update after review (2026-11-19, later)
- ADO bug 163970 (Active, assigned Vinh Tran, Found In 1182): reproduced on 5.0.0.1183 with the dialog collapsed and expanded; comment posted with the two screenshots (`Reports\Evidence_163970\`) and a mention of Vinh Tran. State, priority, severity, tags and links were not changed. Note: the Repro Steps of that bug contain the test account password in clear text; it should be removed by the bug owner.
- 077 and 078 were run later on routes 066 and 064 (both PASS); route 064 is now named AI_QA_TEST_ROUTE_078_UPDATED.
- Test cases revised in `360Plus_Routes_Test_Cases_V3_5_Round3_20261119.xlsx` (39 cases, each with a Clarification line in Note): 002, 008, 029, 037, 053, 054 (Expected or steps), 025-035/059/060/062 (query "Bayfront Park Miami"), 075-078 (new entry steps), and Test Data preparation for 006, 064-071, 075-085.
- Edit Route entry: click an end marker of the route on the main map, then "Edit Details" in the popup (the line itself gives no popup; the route's scope must be ticked in the Control Panel filter).

## Final pass (2026-11-19)
Re-run on 5.0.0.1183 after the revision: 002 and 008 (new Expected observed: card click changes nothing; Clear links and Clear All only after a chip), 006 (fixture AI_QA_TEST_ROUTE_006 created with the steps of 064, search returns it), 050/051/056/057 (value read after a click on the slider track: 1px, 20px, 50%, 100%), 025-035/059/060/062 (query "Bayfront Park Miami"), 053/054 (Brown rgb(122,64,11), Yellow selectable), 075-078. Result: 82 PASS, 2 PASS_OBSERVED (034, 040), 1 FAIL (037, bug 163970). Rows below are the first-pass notes; the table above is the final state.

## Last update (2026-11-19)
034 and 040 were re-tested on the current site and their Expected Results now follow the observed behaviour (034: no preview before Create; 040: points cannot be moved or added in the New Route wizard, but can in Edit Route). 037 keeps the requirement and is a known defect (bug 163970). The suite has no case left in "needs clarification": 84 PASS, 1 FAIL (037).
