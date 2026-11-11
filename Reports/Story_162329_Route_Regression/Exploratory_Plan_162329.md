# Exploratory test plan: Story 162329 (PLUS-6013) Route Enhancements

Goal: find hidden bugs that the bug-by-bug retest of 2026-11-10 (build 5.0.0.1115) could not reach.
Method: session-based exploratory testing. Each charter has a mission, ideas to try, the oracle used to call a bug, a priority and a time box. Record every session in the regression JSON (PASS / FAIL / NOT TESTED) and keep evidence only for failures.

## 0. Before each session

- Read the build from Avatar > About and log it in `Workspace\QA_Build_Version.md`. If the build changed since the last session, re-run the 5 Active bugs first.
- Skip the exact scenarios of the Active bugs: 163566, 163609, 163623, 163651 (Subsite), 163739. Explore around them, but do not re-file them.
- Name all test data `AI_QA_TEST_ROUTE_EXP_<date>_<n>`, use access "00 API - SV Subsite 1", and log the data in `Workspace\Test_Data_Ledger.md`. Keep routes 29620 and 29621 for the developers.
- Oracles, in priority order: task 162331 description, then the BA decisions in its comments (03/11: defaults Solid / 4 px / Blue / 0 %, impact on Main Map, Project Controller and Project & Subsite; old routes open as Draw Manually. 06/11: Draw Manually follows streets). Then Figma (task 162332), then consistency between screens. Where no written rule exists, record the case as NEEDS CLARIFICATION, not FAIL.

## 1. Inputs needed from you (blockers)

| # | Need | Unblocks |
|---|---|---|
| I1 | A route created before PLUS-6015 (name or id) | X10 (D3 / 163610) |
| I2 | A non-admin account with and without map-element permissions (you sign in) | X7 permissions |
| I3 | A KML file with styled routes, or approval to export one of our own routes and re-import it | X8 import/export (163618) |
| I4 | Approval to switch "Require Unique Map Element Names" ON for a short time (restored afterwards) | X6 (163575) |
| I5 | Approval to create one Share Live Link and to use one alert that contains a route | X9 (163643, 163642) |
| I6 | Confirmation whether Track / Protect / AFP workspaces are in scope ("Applicable to Plus, Track, Protect and AFP") | X14 |

## 2. Charters

Priority: P1 = likely to find data loss or broken core flow; P2 = wrong behaviour on a secondary surface; P3 = UI and usability.

| ID | Pri | Time | Mission | Ideas to try | Oracle / bug if |
|---|---|---|---|---|---|
| X1 | P1 | 60' | Destination list CRUD at the edges (R4) | Delete the first, middle and last rows; delete down to 1 row (Next must be disabled); clear X vs trash; edit a row by typing without choosing a suggestion, then Next; the same address twice in a row; 10 and then 26+ destinations (Google Directions allows at most 25 waypoints); an address on another continent or in the ocean (no route possible); reorder, then check arrow direction and saved order after reopen; quick double-click on Add Destination | List, markers and line must agree. No silent failure: the user is told when no route exists. Saved order equals displayed order |
| X2 | P1 | 45' | Switching method and going Back in the wizard | Draw FS destinations → Back → switch to Draw manually → Next (do the old markers or rows remain?); the reverse; Edit an existing FS route and switch to DM, then Save and reopen; Back from Access to Route and change style, then Create | No leftover markers or lines, no lost or duplicated points. Saved method equals the chosen method (OQ-RT-04: ask BA if switching is allowed) |
| X3 | P1 | 45' | Draw manually toolbar and point editing (R6, R7) | "Delete last point drawn", "Cancel drawing", "Finish drawing"; double-click as the first action (route with 1 point?); double-click on an existing point; delete a point in Edit (trash on the row, and Delete mode on the map); move the first or a middle point (163739 covers only the last point); customise the path between points (R7: is there a way at all?) | R6: add, move and delete must work in Create and in Edit. A minimum of 2 points must be enforced. R7 has no visible feature → NEEDS CLARIFICATION |
| X4 | P1 | 60' | Style matrix on every surface (R8, R11–R13, D2) | 7 styles × 3 colours × thickness 1 / 20 × transparency 0 / 50 / 100. Check each saved route on the creation preview, Overview, Main Map, Subsite map, Project > Controller, Live Link and Alert map. Check that Cordon Inner/Outer flip when the order is reversed; Arrows point in travel direction after a reorder; dash pattern scales with thickness | The same route looks the same on every surface (historic bug 80507, 163643). N1 (Brown / Bright Yellow missing) and N2 (3 px preview) will reappear here: attach them, do not double count |
| X5 | P1 | 45' | Persistence, cancel and concurrency | Edit → change everything → Cancel (fully reverted on map and in DB?); Save without changes; F5 in the middle of the wizard and of Edit; browser Back during the wizard; minimise or dock the panel and continue; open the same route in two tabs, save in both (last write wins, or a warning?); press Enter on Name; double-click Create quickly (duplicate route?) | No duplicate records, no half-saved route, Cancel restores the original. The list "Routes" stat card count changes by exactly 1 |
| X6 | P2 | 30' | Name validation | Spaces only; leading and trailing spaces; 1, 2, 255, 1000 characters (Name has no maxlength); emoji, Vietnamese and French accents; HTML like `<b>x</b>` and `<img src=x>` (shown as text everywhere: list, popup, breadcrumb, tooltip); duplicate names with the setting ON (I4), including a case-only difference and trailing spaces | Required and unique rules from Settings are applied the same in Create, Edit and Overview. No HTML rendering. No server error on long names |
| X7 | P2 | 45' | Access and permissions | Create from Manage, Site, Subsite, Team and Project (the tree must be filtered to the context, 163624); search in the access tree; change Access in Edit and in Overview; Move / Share / Tags quick actions on a route, then edit it; non-admin users (I2) can or cannot create, edit and delete; a user without access must not see the route on the map | The route appears only to users and spaces with access. Every entry point is consistent |
| X8 | P2 | 45' | Import, export and list integration | Export routes (KML or Excel) and check that style, thickness, transparency and colour are in the file; re-import (163618); list filters (Type = Route, Assignment), search, tags, sort by Created; delete from the list → gone from Main Map and the Subsite map; Favorite; Files upload on Overview | Stat cards and list update at once (ui-filter-chips rule). Imported route looks the same as the original |
| X9 | P2 | 30' | Live Link, Alert and Playback | Live Link with a styled route (163643); an alert map with a route (device marker colour, 163642); Playback mode with routes visible | Same look as Main Map; no colour taken over from the route |
| X10 | P1 | 30' | Legacy routes (D3, 163610) | Open an old route (I1) in Edit: method = Draw Manually, all points kept, colour kept (also a colour that is no longer in the palette, such as Brown or the old yellow); Save without changes and compare before/after; open it in Overview | Old routes keep their shape and colour after Edit/Save. A colour that is not in the palette must not be silently replaced |
| X11 | P2 | 45' | Main Map edit-mode interaction | Edit mode with several routes and geofences on screen (only the edited route should be editable?); Delete mode on a route; editing route A while popup B is open; open Edit twice; zoom and pan during Edit; a route at 100 % transparency (can it still be clicked and edited?); reproduce the one-off reload to /initial-landing (click a route line right after closing a popup) and capture console errors | No unrelated element changes; no crash or reload; console free of errors |
| X12 | P3 | 30' | Layout and theme (measured) | Viewports 1366x768 and 1280x720, browser zoom 125 %; panel scroll with 10+ destinations; stepper vs form (163614, measure); White and Light Gray swatch visibility on white; selected ring on every swatch; theme colour used for pins and buttons (163556) on two different themes | Measured values only (CS-004). Differences from Figma without a rule → DESIGN_CLARIFICATION |
| X13 | P3 | 30' | Localization | French (history: 163646) and any other enabled language: wizard, banners, swatch tooltips, line-style tooltips, context menu ("Add first destination"), validation messages; long French labels overflow | All new strings translated; nothing cut off |
| X14 | P2 | 30' | Product variants (I6) | Repeat X4 and X5 quickly in a Track, Protect or AFP workspace if available | Same behaviour as Plus |
| X15 | P2 | 30' | Robustness of Google services | DevTools offline or slow 3G during address search and route generation; Google Places returns no result; very fast typing | A clear message, no endless spinner (B23: spinner stays if you click outside), no broken route saved |
| X16 | P3 | 20' | Audit and activity | After create, edit, move and delete of a route, check Audit Log / Activity for entries and readable values | Expected behaviour is not written → NEEDS CLARIFICATION if there are no entries |

Total time is about 10.5 hours. Suggested order: X1, X2, X3, X5, X10 (P1, data loss risk), then X4, X7, X8, X11, then the rest.

## 3. Heuristics to keep in mind

- **CRUD on every object** (route, destination, point, style, access), each on every entry point (Manage, Main Map, Site/Subsite/Team/Project, Controller).
- **Interrupt** (Cancel, Back, F5, close tab, network loss) at every step.
- **Boundaries** (0/1/max points, 1/20 px, 0/100 %, name length).
- **Consistency** of the same route across all surfaces and after reload.
- **Order sensitivity** (reorder affects direction, arrows and cordon side).
- **Time** (Google latency, double clicks, two tabs).

## 4. Reporting

- One JSON per session, then a report with qa-report-generator (xlsx + md) in `Reports\Story_162329_Route_Regression\`.
- For every failure: retry once, check my own interaction, search ADO (New/Active/Resolved/Closed) before calling it new. File bugs only when you ask.
- Open questions go to the BA list:
  - OQ-RT-01 Cordon definition
  - OQ-RT-02 slider bounds
  - OQ-RT-03 Directions failure and waypoint limit
  - OQ-RT-04 method switching
  - OQ-RT-05 message after Create
  - OQ-RT-06 Live Link scope
  - New: R7 "customize path" UI; whether Brown and Bright Yellow were removed on purpose (N1)
