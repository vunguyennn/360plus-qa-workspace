# Story 162329 Route Enhancements: exploratory run results

| Field | Value |
|---|---|
| Date | 2026-11-10, 07:46 to 08:16 CST |
| Build | 5.0.0.1115 (Avatar > About, read at start) |
| Environment | https://qaweb360plus.360awareqa.com/, Chrome on Windows, viewport 1568x745 |
| Account | ntranhoang.vu@gmail.com |
| Plan | Exploratory_Plan_162329.md (charters X1 to X16) |
| Inputs from the user | Old route = "Route 21" (id 14559, created 2023-07-13). KML: allowed to export our own routes and import them again |

## 1. Summary

| Item | Count |
|---|---|
| New defects found (not in ADO; duplicate search done) | 5 (N3 to N7). N1 and N2 come from the regression run of the same day |
| Closed bug that fails again | 1 (163610, legacy route opens as Follow Streets) |
| NEEDS CLARIFICATION | 5 |
| Charters | X1, X2, X3, X5, X6, X8, X10 run; X4 partly run; X7, X9, X13 and X14 BLOCKED; X11, X12, X15 and X16 NOT TESTED |

No ADO item was created or changed in this run.

## 2. Defects

| ID | Pri | Finding | Steps (short) | Evidence |
|---|---|---|---|---|
| N3 | P1 | **Data loss.** A Follow streets route with many destinations is saved with only part of its destinations and **without Access**. 28 destinations added → 15 saved, no access (id 29625). 29 added → 25 saved, no access (id 29622). 12 → 12 saved with access (id 29626); 2 points → OK. Counts were checked in two ways: markers in Overview and the "destinations" field of the KML export. No error message is shown. Network trace for the 12-destination route: POST SERoutes → one POST SERouteDestination per destination, one after the other → POST SE.MoveEntitySecurityGroup (the access step). With a long list the chain stops before it finishes. | Manage > Map Elements > + Route > Create a route > Name > Follow streets > right-click "Add next destination" 28 times > Next > Access 00 API - SV Subsite 1 (radio checked, screenshot) > Create (single click) | evidence\EXP_N3_list_no_access_29622_29625.jpg, EXP_N3_overview_29622_access_empty.jpg |
| N4 | P2 | Draw manually: a double-click as the **first** action on the map adds 1 point and ends the drawing. After that, clicks on the map add nothing. The only row's trash is disabled, Draw manually has no "Add Destination", and Next stays disabled. Clearing the row with X leaves an empty row. The user is stuck and can only use Back or Cancel. Reproduced 2 times. | New Route > Draw manually > Next > double-click on the map | evidence\EXP_N4_dm_doubleclick_first_deadend.jpg |
| N5 | P2 | Name has no max length. A 312-character name passes validation, but Create sends POST SERoutes → **400**. The dialog stays open and **no error message** is shown. Reproduced 2 times. The same route saves fine with a 48-character name. | New Route > Name = 312 characters > draw 2 points > Access > Create | evidence\EXP_N5_long_name_create_400_no_message.jpg |
| N6 | P2 | The route **Name loses characters outside Latin-1**. "Été Việt" is saved as "Été Vi?t". Renaming in Overview to "Tiếng Việt 中文 Été" gives "Ti?ng Vi?t ?? Été" after reload. Seen in Create and in the Overview Save. Destination addresses with Vietnamese characters are kept correctly (Route 21). | Create or Overview > Name with Vietnamese/Chinese characters > Save > reload | evidence\EXP_N6_unicode_name_question_marks.jpg (route 29628) |
| N7 | P3 | KML export has no line colour. Every route is written with `styleUrl #blue`, including the Black route. ExtendedData has lineOpacity, lineStyle, lineWidth, method and destinations, but no colour. On re-import, style, width and opacity are kept (Cordon Outer / 20 / 50 %), but the colour becomes the one "Marker Color" picked in the import dialog (Blue). That dropdown has 16 colours (no Gray and no Brown), while the route form has 17. | Export > KML of AI_QA_TEST_ROUTE_EXP_1110_X3 (Black) > Import KML | file kml\EXP_X3_reimport.kml; imported route 29629 |
| 163610 | (Closed) | Route 21 (created 2023) opens in Edit Route with method **Follow Streets**. BA decision 11/03: old routes should default to Draw Manually. Checked 2 times; nothing was saved. | Main Map > Route 21 > Edit | evidence\163610_route21_opens_follow_streets_1115.jpg |

## 3. NEEDS CLARIFICATION (no written rule)

1. **Address not found.** Typing an address that has no suggestion shows no "No results" message, and the text is silently cleared when the field loses focus.
2. **Duplicate destination.** The same address can be used for two destinations in a row; Next is enabled and the route has zero length.
3. **Switching method.** Back → change method → Next clears all destinations without a confirmation, and switching back does not restore them.
4. **Spaces-only name.** Next is disabled but no message is shown (an empty name does show "Name is required.").
5. **Draw toolbar.** The draw-toolbar actions (Finish drawing / Delete last point drawn / Cancel drawing) are always hidden. Other controls cover them: trash on a row, double-click, Cancel.

Observation: the Overview page sometimes opens scrolled down to Files.

## 4. Passed in this run

- **Rows:** delete the middle and first row; with 1 row left, Next and its trash are disabled and the preview is cleared.
- **Many destinations:** 29 destinations are routed with no limit error.
- **Double-click Create:** creates exactly one record (2 tries).
- **Point editing while drawing:** delete a point with trash, then keep drawing. Dragging the **first** point updates its address and re-routes along streets; 163739 happens only in Edit.
- **Style:** Cordon Outer / 20 px / Black / 50 % shows in the preview (stroke 10, opacity 0.5) and is kept in Overview.
- **Name with HTML:** `<b>` is shown as text, not rendered.
- **KML export:** respects the list filter (7 placemarks).
- **Import:** keeps style, width and opacity (163618 scope).

## 5. Not covered

| Charter | Status | Reason |
|---|---|---|
| X7 permissions (non-admin), X9 Live Link and Alert, X14 Track/Protect/AFP | BLOCKED | Inputs I2, I5 and I6 not provided |
| X13 French | BLOCKED | Needs a change to the account language (account setting) |
| 163575 (setting ON) | BLOCKED | Changing the workspace setting was not approved |
| X4 Main Map, Controller and Live Link per style; Arrows/Cordon direction after reorder | NOT TESTED | Time |
| X11 edit mode with several elements (edit-mode boxes appeared on another route's point while editing a different route: not explored), click on a 100 % transparent route | NOT TESTED | Time |
| X12 other viewports, X15 offline / slow network, X16 audit log | NOT TESTED | Tools and time |

## 6. Test data (all ACTIVE, access 00 API - SV Subsite 1 unless noted)

29622 EXP_1 (no access, N3) · 29623 EXP_2 · 29624 EXP_3 · 29625 EXP_4 (no access, N3) · 29626 EXP_5 · 29627 EXP_1110_X3 · 29628 EXP_1110_H (unicode name, N6) · 29629 EXP_1110_IMP (imported). All are logged in Workspace\Test_Data_Ledger.md. 29622, 29625, 29628 and 29629 are useful as repro cases.

Route 21 was only opened and cancelled, never saved.

The exported file "map elements (2).kml" is in your Downloads folder.
