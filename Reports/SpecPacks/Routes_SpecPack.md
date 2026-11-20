# Spec Pack: Routes (Manage > Map Elements: list + Create Route wizard)

| Field | Value |
|---|---|
| Owner | Claude (draft for QA review) |
| Reviewer | Vu Nguyen |
| Date | 2026-11-09 |
| Build (Avatar > About) | First scan 5.0.0.1104 (2026-11-09); completion scan 5.0.0.1105 (2026-11-10, Create > Access > Overview, product name in About now "360° Plus 2"). Both logged in Workspace\QA_Build_Version.md. Older notes were taken on 5.0.0.1019 (2026-10-30) |
| Environment | https://qaweb360plus.360awareqa.com/ |
| Account / role used | Vu Nguyen Testing' User 23 (QA workspace); role not verified |
| Related ADO items | Story 162329 (PLUS-6016 Figma), BE task 162433, mockup task 162332, task 162331 (PLUS-6015 Create/Edit Routes) |
| Status | DRAFT v3 (needs review). Rows [UI 1104] / [UI 1105] observed in scans; rows [UI old] come from build 1019 and were NOT re-verified. One test route AI_QA_TEST_ROUTE_SPEC_1110 (id 29587, access 00 API - SV Subsite 1) was created on 1105 with the user's approval and deleted afterwards. Scanned on 1105 across two sessions: list, filter drawer, Import/Export, columns, Quick Actions dialogs, Follow streets and Draw manually Create, Overview, Edit Route (read-only), main map right-click. Still [UI old]: R7 customize path and move/delete drawn points, empty and error states beyond "Name is required." |

Tags: [UI 1104] observed this session · [UI old] observed on 1019, not re-verified · [REQ ADO nnn] from task/story · [GUESS] needs BA.

## 1. Requirement baseline (task 162331 Description list; AC empty)
| ID | Statement | Source | Tag |
|---|---|---|---|
| R1 | Select creation method: Follow streets / Draw manually | ADO 162331 | [REQ ADO 162331] |
| R2 | Create a street route by searching an address | ADO 162331 | [REQ ADO 162331] |
| R3 | Create a street route by selecting a location on the map | ADO 162331 | [REQ ADO 162331] |
| R4 | Ordered route: start plus one or more destinations; add more destinations; view them in an ordered list; reorder, edit, delete | ADO 162331 | [REQ ADO 162331] |
| R5 | Generate a route along streets | ADO 162331 | [REQ ADO 162331] |
| R6 | Create a manual route by clicking points on the map; add / move / delete points | ADO 162331 | [REQ ADO 162331] |
| R7 | Customize the path after it is generated or drawn | ADO 162331 | [REQ ADO 162331] |
| R8 | Line styles: Solid, Dash, Dash Dot, Dotted, Arrows, Cordon Inner, Cordon Outer | ADO 162331 | [REQ ADO 162331] |
| R9 | Preview route changes on the map before saving | ADO 162331 | [REQ ADO 162331] |
| R10 | Save as an editable route map element | ADO 162331 | [REQ ADO 162331] |
| R11 | Bright yellow and brown colours available | ADO 162331 | [REQ ADO 162331] |
| R12 | Line weight slider | ADO 162331 | [REQ ADO 162331] |
| R13 | Transparency slider | ADO 162331 | [REQ ADO 162331] |
| R14 | Step "Access" selects who can see the route (new step 3; no requirement text supplied) | not supplied | [GUESS] |

## 2. UI inventory
### 2a. List page Manage > Map Elements (/aware/manage/map-elements)
| ID | Control | Type | data-testid | Default / state | Tag |
|---|---|---|---|---|---|
| U1 | Stat cards: Total 1576, Geofences 404, Routes 286, Points of Interest 687, Overlays 44, Annotations 155 (counts at scan time) | filter cards | manage-map-element-list-header-filter-template-title-all / -geofence / -route / -poi / -overlay / -annotation | All selected | [UI 1104] |
| U2 | Search "Search by map element name or tags" | field | manage-map-element-list-mat-mdc-input-element-input | empty | [UI 1104] |
| U3 | Import/Export menu button (icon next to "+") | button + menu | manage-map-element-list-menu-import-export-menu-button | menu items "Import KML" (manage-map-element-list-import-kml-map-elements-button) and "Export" | [UI 1105] |
| U4 | "+" create menu: Geofence, Point of Interest, Route, Overlay | button + menu | manage-map-element-list-create-map-element-menu-button | | [UI 1104] |
| U5 | Columns: Bulk select, Map Element Name, Tags ("+"), Map Element Type, Access, Created (sorted descending), column chooser | table | manage-map-element-list-check-all-items-checkbox | SUPERSEDED 2026-11-19: "25 per page, 1-25 of 1576" and "Created (sorted descending)" were read on the shared Manage list (remembered view). New project, build 1183: 10 per page, sorted by Map Element Name ascending; see Routes_Defaults_Fresh_Project_Probe_2026-11-19.md | [UI 1104] | Column chooser (Show/Hide Columns): Select All, Map Element Name, Tags, Map Element Type, Access, Created, all checked by default [UI 1105]
| U6 | Row Quick Actions: Move, Share, Tags, Delete | menu | manage-map-element-list-add-move-dialog-button / -share-or-unshare-map-elements-button / -manage-tags-button / -delete-map-elements-button | | [UI 1104] (Route row; no Edit item) |
| U7 | Row name link (opens Overview) | link | manage-map-element-list-a-link | | [UI 1105] |
| U8 | Filter drawer "Filters" (toolbar button Filter): Created = date range "Start date - End date" with calendar; Type chips Geofences, Points of Interest, Route, Overlay, Annotations (map-element-type-filter-chip-listbox; multi select: Route + Geofences selected together); Assignment chips Assigned, Unassigned (assignment-filter-chip-listbox; single select: choosing Unassigned deselects Assigned); group "Clear" links, "Clear All"; toolbar shows "N filters applied"; stat cards and list follow the filters (Route + Geofences: Total 691 = 404 + 287; Unassigned: rows with empty Access) | drawer | main-layout-filter-button, map-element-type-filter-chip-listbox, assignment-filter-chip-listbox | no filter applied | [UI 1105] |

### 2b. Create Route page (/aware/map-elements/add?target=route&returnUrl=...; opens map first)
| ID | Control | Type | data-testid | Default / state | Tag |
|---|---|---|---|---|---|
| U10 | Map toolbar: "Create a route" (polyline), edit ("No map elements to edit"), delete ("No map elements to delete") | draw buttons | create-map-element-draw-polyline-btn | The wizard opens only after clicking "Create a route" | [UI 1104] |
| U11 | Map controls: address/lat-lon search "Search by address or lat/lon", zoom + / -, 3D | controls | create-map-element-search-autocomplete / -zoom-in-button / -zoom-out-button / -toggle-3d-button | | [UI 1104] |
| U12 | Draw toolbar actions: "Finish drawing", "Delete last point drawn", "Cancel drawing" | buttons | not recorded | | [UI 1104] (titles read; not exercised) |
| U13 | Panel "New Route" (dock/minimize button), stepper: 1 Details, 2 Route, 3 Access | dialog | route-form-container / -dialog-title / -dock-button / -stepper / -step-1-tab / -step-2-tab / -step-3-tab | Step 2 and 3 tabs disabled until prior step valid | [UI 1104] |
| U14 | Name* | field | route-form-detail-name-input | empty | [UI 1104] |
| U15 | Method radio group: "Follow streets" (text: "Create a route along the actual streets using an address or point on the map.") and "Draw manually" ("Click on the map to draw a custom route."), each with an image | radio cards | route-form-method-follow-streets-card/-radio/-img, route-form-method-draw-manually-card/-radio/-img | Follow streets selected | [UI 1104] |
| U16 | Footer step 1: Cancel, Next | buttons | route-form-cancel-btn, route-form-step-1-next-btn | Next disabled until Name entered | [UI 1104] |
| U17 | Step 2 banner. Follow streets: "Right-click on the map to open the action menu or enter your destination in the field below." Draw manually: "Click on the map to add points. Double-click to place the final point and finish drawing." | banner | route-form-route-info-banner | | [UI 1104] |
| U18 | "Route destinations" list: row = drag handle, pin, input (placeholder "Enter location or destination"), clear X, trash; "+ Add Destination" | list | route-form-destinations-list, route-form-route-add-destination-btn, route-form-destination-row-<id>, -drag-handle-<id> | Follow streets: no row by default; Add Destination enabled | [UI 1104] |
| U19 | Line styles (7 buttons): "Straight / Solid", "Dash", "Dash Dot", "Dotted", "Cordon Inner", "Cordon Outer", "Arrows" | buttons | route-form-line-style-solid-btn / -dashed-btn / -dash_dot-btn / -dotted-btn / -inner_cordon-btn / -outer_cordon-btn / -arrows-btn | Solid highlighted | [UI 1104] |
| U20 | Thickness slider "5px" | range | route-form-thickness-slider | min 1, max 20, step 1, default 5 on 1104; SUPERSEDED 2026-11-19: default 4px on 1160 and 1183 | [UI 1104] [UI 1183] |
| U21 | Line Color palette, 11 swatches: Black rgb(28,28,33), Brown rgb(139,69,19), Red, Pink, Orange, Amber, "Bright Yellow" rgb(234,179,8), Green, Blue rgb(5,126,255), Purple, White rgb(255,255,255) | swatches | route-form-color-<name>-btn | Blue selected | [UI 1104] SUPERSEDED 2026-11-19: 19 swatches on 1160/1183 (Red, Pink, Magenta, Purple, Indigo, Blue, Teal, Green, Lime, Yellow, Light Yellow, Amber, Orange, Brown, White, Light Gray, Dark Gray, Black, Gray), no "Bright Yellow" |
| U22 | Transparency slider "0%" | range | route-form-transparency-slider | min 0, max 100, step 1, default 0 | [UI 1104] VERIFIED on a new route wizard 2026-11-19 (build 1183): 0% |
| U23 | Footer step 2: Cancel, Back, Next | buttons | route-form-step-2-next-btn | Next disabled until the route is valid | [UI 1104] |
| U24 | Step 3 Access: search "Search Site Custom, Subsite Singular, Team Singular, Project Singular Feg"; tree of parent rows (e.g. "00 API - SV Site 1") with expand chevron; expanded parent lists child rows with a radio each (e.g. "00 API - SV Subsite 1", "KV Subsite Check Delete", "Phong Subsite 22"); footer Cancel, Back, Create | tree + radios + buttons | route-form-access-tree, -access-tree-select-search-input, -access-tree-select-tree-list, -access-tree-select-parent-<id>, -access-tree-select-child-<id>, route-form-create-btn | Create disabled with no selection; enabled after one child radio is selected (1105) | [UI 1104] / [UI 1105] |
| U25 | Edit Route form on the main map (/aware/map). Entry points (QA owner): pen tool "Edit mode", or click the route then Edit in its popup. Panel title "Edit Route"; same 3-step wizard as New Route: step 1 Details (Name prefilled, method radio Follow streets selected, Next enabled); step 2 Route (saved destination rows with drag handle, pin, address input, clear X, trash; "+ Add Destination" enabled; banner "Right-click on the map to open the action menu or enter your destination in the field below."; line style, thickness, colour, transparency); step 3 Access (saved access radio checked). Footer: Cancel on every step, Back on steps 2-3, Next on steps 1-2, "Save" on step 3 (enabled). Cancel closes the panel without saving. Read on an existing route, nothing edited | form | route-form-container, route-form-dialog-title, route-form-step-N-tab, route-form-step-1-next-btn, route-form-step-2-next-btn, route-form-back-btn, route-form-cancel-btn, route-form-create-btn (same ids as New Route) | all steps open without edits | [UI 1105] |
| U26 | Route Overview page /aware/manage/map-elements/map-element/<id>/road/overview (opened from the list name link): breadcrumb Manage > Map Elements > <route name>; map card titled with the route name (description shown as subtitle once saved); "Route Details" panel: Name, Description, 7 line-style buttons, Thickness slider (5px), Line Color swatches, Transparency slider (0%), Cancel and Save appear only after a change; "Access" panel lists the access name (00 API - SV Subsite 1) with an actions button; "Files" panel with search, upload icon, empty state "No files" / "Get started by creating a new file." / Upload File | page | map-element-overview-container, -map-panel, -road-panel-main, map-element-road-form-name-input, -description-input, -line-style-<name>-btn, map-element-access-name, -access-actions-button, map-element-file-input-search | Dash Dot highlighted, Blue ring visible on the selected swatch (1105) | [UI 1105] |
| U27 | Overview header "More Actions" menu: only "Favorite" | menu | main-layout-toggle-favorite-button | | [UI 1105] |
| U29 | Row Quick Actions dialogs (list): Move = "Move <route name>", table "Subsite Singular & Project Singular Feg" with Type column, current subsite radio checked, Cancel and Save; Share = "Share Map Elements", section "Shared Access", Cancel, Share (disabled until a selection); Tags = "Tag Map Element", chips of existing tags (multi select), Cancel, Save (disabled until a change); Delete = "Confirm / Delete selected map element?", Cancel, Delete | dialogs | manage-map-element-list-add-move-dialog-button, -share-or-unshare-map-elements-button, -manage-tags-button, -delete-map-elements-button | opened on a test route, closed with Cancel | [UI 1105] |
| U30 | Main map (/aware/map) right-click menu: Chat from Map, Create Map Element > (Annotate, Geofence >, Point of Interest, Route), New Bookmark, New Emitter Location, New Receiver Location, Playback Mode, more items below the fold. Choosing Route opens the New Route wizard (Details, method Follow streets by default, no destination rows). In the Route step, right-click on the map shows "Add first destination" and then "Add next destination" | context menu | not recorded | | [UI 1105] |

## 3. Behavior
| ID | Action | Result | Req | Tag |
|---|---|---|---|---|
| B1 | Open "+" > Route in the list | Page /aware/map-elements/add?target=route opens on a world map; the wizard panel is NOT shown yet | R1 | [UI 1104] |
| B2 | Click map toolbar "Create a route" | "New Route" panel opens at step 1 | R1 | [UI 1104] |
| B3 | Type a Name | Next becomes enabled (Follow streets selected) | R1 | [UI 1104] |
| B4 | Next on step 1 | Step 2 "Route" opens; Next disabled; Details tab marked done | R1 | [UI 1104] |
| B5 | Follow streets: click Add Destination | A row with placeholder "Enter location or destination" appears; trash disabled; Add Destination disabled until the row is filled | R4 | [UI 1104] |
| B6 | Type an address, wait ~2 s | Suggestion list shows name + address (e.g. "Bayfront Park, 301 S Biscayne Blvd, Miami, Florida, 33131"); selecting it replaces the input text with the street address | R2 | [UI 1104] |
| B7 | Fill two destinations | Next enabled; trash icons active; one dot marker shown on the map | R4 | [UI 1104] |
| B8 | Follow streets after two destinations | The map did NOT zoom to the destinations and NO road-following line was drawn on the creation map (only one marker, placed at the selected address, which is correct); no preview | R5, R9 | [UI 1104] (Q3) |
| B9 | Next on step 2 (valid) | Step 3 Access opens with tree; Create disabled | R10, R14 | [UI 1104] |
| B10 | Draw manually: Next on step 1 | Step 2 shows the manual banner and an empty "Route destinations" list with no Add Destination button | R6 | [UI 1104] |
| B11 | Draw manually: click 2 points, double-click the third | Three rows appear (reverse-geocoded names "Atlantic Ocean", "Arabian Sea", "Indian Ocean"), white dot markers, then a blue polyline joins them after ~3-5 s; Next enabled | R6, R9 | [UI 1104] |
| B12 | Cancel on any step | Panel closes, map shows no leftover marker or line, page stays on the add map, no confirm dialog, nothing saved | | [UI 1104] |
| B13 | Create on step 3 with an access selection (Draw manually route, 3 points, style Dash Dot, access 00 API - SV Subsite 1) | Panel closes, page stays on the add map (returnUrl present), no success message or redirect to the list; the drawn dashed route stays on the map. The route is in Manage > Map Elements: type Route, Access "00 API - SV Subsite 1", blue route icon (1019 note said yellow) | R10 | [UI 1105] |
| B14 | Open the saved route from the list name link | Overview opens (U26); Name, Dash Dot style (highlighted), 5px, Blue (ring visible), 0% restored; Overview map draws the line dash-dot | R8, R10-R13 | [UI 1105] (Edit Route form on the main map not re-checked) |
| B17 | Overview: type a Description, then Save | Cancel and Save appear after the first change; after Save they disappear, the map card shows the description under the title; no toast observed | R10 | [UI 1105] |
| B19 | Delete a route from the list (Quick Actions > Delete) | Confirm dialog, Cancel / Delete; row removed after Delete | R10 | [UI 1105] |
| B20 | Details step: focus Name and leave it empty | Error "Name is required."; Next disabled; Name input has no maxlength attribute | R1 | [UI 1105] |
| B21 | Follow streets: pick two addresses (e.g. 301 S Biscayne Blvd and 701 S Miami Ave, Miami) | Next enabled; the map shows one marker at the first address; the map does NOT zoom and NO route line is drawn on the creation map (also at the Access step) | R5, R9 | [UI 1105] (Q3 reconfirmed) |
| B22 | Follow streets: after Create, open the Overview | The Overview map is zoomed to the destinations and draws the blue route along the streets (Solid, 5 px, Blue) | R5, R10 | [UI 1105] |
| B23 | Address suggestions | The suggestion list ("name + address") appears after about 2 to 4 s; clicking outside before it appears leaves a spinner in the input until the text is retyped | R2 | [UI 1105] |
| B24 | Main map right-click > Create Map Element > Route; right-click in the Route step > "Add first destination" | The first row is filled with the reverse-geocoded address of the clicked point (e.g. "Hem 54/34 Bach Dang") and a blue marker is placed; the next right-click offers "Add next destination" | R3 | [UI 1105] |
| B18 | Draw manually preview and Overview map | The creation map and Overview map draw the style chosen (Dash Dot shown dashed with dots); on 1019 the main map drew a solid line | R8, R9 | [UI 1105] (main map not re-checked) |
| B15 | Move / delete a point of a manual route; edit mode | | R6, R7 | [GUESS] not exercised |
| B16 | Row Quick Actions on a Route: Move, Share, Tags, Delete | menu items only (not executed) | R10 | [UI 1104] |

## 4. Business logic
| ID | Rule | Tag |
|---|---|---|
| L1 | Follow streets: Next requires two destinations; deleting down to one row disables its trash and Next | [UI old] (two-destination enablement seen on 1104) |
| L2 | Add Destination is disabled until the last row is filled | [UI 1104] |
| L3 | Line style is single select | [UI 1105] for Dash Dot selection and Assignment chips (single select); synthetic JS clicks on chips do not register, use real clicks |
| L4 | Bright Yellow rgb 255,255,0 and Brown rgb 139,69,19 (1019). On 1104 the "Bright Yellow" swatch reads rgb(234,179,8): swatch fill vs saved stroke not compared | [UI old] / Q4 |
| L5 | Access step controls who sees the route; Create needs at least one selection | [GUESS] Q1 |

## 5. UX / layout
No measured values on 1104. Figma frames (task 162332): stepper "Detail", destination placeholder "Choose destination", default Thickness 3 px, first swatch dark. Observed 1104: stepper "Details", placeholder "Enter location or destination", default 5 px, Blue. Treat as design clarification (Q5), not bugs.

## 6. Open questions
| ID | Question | Affects |
|---|---|---|
| Q1 | What does step 3 "Access" control, and is selecting at least one item mandatory? | U24, B9, R14 |
| Q2 | ANSWERED by observation on 1105: R3 is delivered via main map right-click > Create Map Element > Route and "Add first/next destination" (B24); BA to confirm it is the intended UX (R3) | R3 |
| Q3 | Follow streets creation: should the map zoom to the destinations and draw the route preview before Create? On 1104 one marker at the address, no zoom and no line | B8, R5, R9 |
| Q4 | Is the colour label "Bright Yellow" meant to be rgb(255,255,0) (requirement) or rgb(234,179,8) (swatch on 1104)? | U21, R11 |
| Q5 | Confirm the approved labels/defaults (Details vs Detail, placeholder, 5 px vs 3 px, default colour) - OBSERVED 2026-11-19 build 1183: "Details", placeholder "Enter location or destination", 4px, Blue; not BA-approved | Section 5 |
| Q6 | Is the Edit/delete-point behaviour of a manual route delivered, and where (creation map toolbar "edit" says "No map elements to edit")? | R6, R7 |
| Q7 | Where does the user land after Create (1019: stays on the add map without a message)? | B13 |

## 7. Known bugs / exclusions
No Active/New route bugs found in 1019 (WIQL Id > 160000). Candidate bugs on 1019 (not filed): Overview does not highlight the saved line colour; main map draws a solid line for any saved style. Not re-checked on 1104. PQ in Pending_QA_Items.md.

## 8. Coverage checklist
Display, default, valid/invalid input, boundary (thickness 1/20, transparency 0/100, Name required), required vs optional (Name, destinations, Access), permission, empty state (no destinations), error state (not scanned), save then reopen (old), cancel without saving (done), effect on other screens (list count, Overview, main map: old), notification: none.

## 9. Test case candidates (not written; wait for review and Q answers)
Groups: List display and filter cards; Create menu; Details step; Follow streets destinations; Draw manually; Line style/thickness/colour/transparency; Access step; Cancel; Save and reopen (re-scan needed); Quick Actions.

## Update 2026-11-10 (build 5.0.0.1105)
- Build changed from 1104 to 1105 between sessions; the user was not asked and the completion scan was done on 1105 (default "re-test on the new build").
- Candidate bug from 1019 "Overview does not highlight the saved line colour": the selected Blue swatch shows a ring in Overview on 1105 (computed border 0 px, ring is visible in the zoomed image). Not reproduced for Blue; other colours not checked. "Main map ignores the line style": Overview and creation maps draw Dash Dot; the main map was not re-checked.
- Q7 partly answered by observation: after Create the app stays on the add map without a message (same as 1019); needs BA confirmation that this is intended.
- Delete (list > row Quick Actions > Delete): confirm dialog "Confirm / Delete selected map element?" with Cancel and Delete; after Delete the row disappears and the search shows "No results found" (B19, [UI 1105]).
- Edit Route on the main map scanned on 1105 (U25): my 3 own click attempts did not open it; the QA owner opened the popup and Edit, then I read the three steps and cancelled without saving. Not edited: no change to any existing route.
- Search pitfall confirmed: the Map Elements search box keeps the previous text (doubled query); clear it (X) before typing.
- Test data: AI_QA_TEST_ROUTE_SPEC_1110 (id 29587) was DELETED at the end of the scan (user asked to do all); nothing left in QA.

## Scan notes (2026-11-09)
Read-only; typed throwaway names (AI_QA_TEST_ROUTE_SPEC_1109, AI_QA_TEST_ROUTE_SPEC_DM_1109) in the wizard and cancelled; nothing saved. Not scanned on 1104: Create (step 3 selection), Overview, Edit Route form, filter drawer, import/export menu, empty/error states.

## Update 2026-11-10, second scan (build 5.0.0.1105): list, Follow streets, main map
- Scanned: list stat cards, Filter drawer (type multi select, assignment single select), Import/Export menu, column chooser, row Quick Actions dialogs (Move, Share, Tags, Delete), New Route Follow streets validation and Create (Overview), main map right-click and in-wizard right-click (R3), Edit Route (read-only, U25).
- Changes since the 1019 notes: R3 (street route by selecting a location on the map) is now implemented; R6, R7, R9 (draw manually, preview of the drawn line, finish/delete last point/cancel drawing) are implemented for Draw manually; Follow streets still shows no zoom and no line during creation (Q3); line style is drawn on the creation map and Overview.
- Open or unchanged: no success message or redirect after Create (Q7); R7 customize path after drawing and "move/delete a drawn point" were not exercised (Q6); Q1 (Access purpose) and Q4-Q5 unchanged.
- Test data: AI_QA_TEST_ROUTE_SPEC_FS_1110 (id 29589, Follow streets, 2 destinations, access 00 API - SV Subsite 1) created and DELETED after Overview, Move/Share/Tags dialog checks (all closed with Cancel); AI_QA_TEST_ROUTE_SPEC_RC_1110 was only typed in the wizard and cancelled (never saved). Search "AI_QA_TEST_ROUTE_SPEC" returns No results.

## Defaults verification 2026-11-19 (rule default-values-fresh-item)
Read on a new project (AI_QA_TEST_ROUTE_DEFAULTS_20261119, id 27400) and a new route wizard, build 5.0.0.1183; evidence Routes_Defaults_Fresh_Project_Probe_2026-11-19.md.
| Default | Value | Status |
|---|---|---|
| Project > Map Elements Items per page | 10 (options 5, 10, 25, 50, 100, 250) | OBSERVED (U5 superseded) |
| Default sort | Map Element Name ascending; Created has no arrow | OBSERVED (U5 superseded) |
| Column chooser | all six options checked | CONFIRMS U5 |
| Summary cards | display-only: no selected state, not focusable, click changes nothing (DOM + click verified) | DIFFERS from U1 "All/Total selected"; Q-018 answered-observed |
| New Route wizard | route method "Follow streets" selected; Name empty, Next disabled; Thickness 4px; Line Color Blue; Transparency 0%; line style Straight / Solid; 19 colour swatches | DIFFERS from U20 (5px) and U21 (11 swatches, Bright Yellow) |
The shared Manage > Map Elements list keeps earlier page-size and sort choices (it showed 25 and Created descending); it is not a source for defaults.

## Final re-test of the open deviations (2026-11-19, build 5.0.0.1183)
| Topic | Observed | Status |
|---|---|---|
| R9 / Q-003 preview before Create | Follow streets: after one or two destinations the creation map stays at the world view with one marker; no zoom, no line (also on the Access step); the line is drawn after Create on Overview | OBSERVED; TC-ROUTE-034 Expected set to this; R9 not met, not filed |
| R6 / Q-006 add and move points | New Route wizard (Draw manually): trash removes a point; marker drag only pans the map; click after finishing adds no point. Edit Route (saved manual route, Route step): marker drag moves the point, a click on the map appends a row; Cancel saves nothing | OBSERVED; TC-ROUTE-040 Expected set to this |
| U12 draw toolbar actions | Finish drawing, Delete last point drawn, Cancel drawing exist in the page but are 0x0, panel expanded and collapsed | ADO bug 163970 (Active); TC-ROUTE-037 keeps the requirement and fails until fixed |

## Round 4 extension probe (2026-11-20, build 5.0.0.1190)
P-R4: Tags save/remove, Share/Unshare (badge, no notification), Move to a subsite and back, Overview Route Details needs Save (Cancel/Save appear after a change; unsaved discarded on reload), Dash+Red persisted; Dash on a Follow streets route looks solid on the map (Q-021 open, NEED VERIFICATION). Details: Reports\Route_Round4_Run_20261120.md. Knowledge delta: NEW 7, CONFIRMS 1 (defaults 10/Name asc on 1190), DIFFERS 0.

P-R4b (2026-11-20, build 1190): Edit Route wizard saves name, Dash Dot, 10px, Orange (map line thick orange dash-dot; Overview shows name and Orange). Overview Route Details then shows Straight / Solid and 4px instead of the saved style and thickness (Q-022 open, NEED VERIFICATION). Entry: Control Panel filter > end marker > Edit Details. Knowledge delta: NEW 2.

P-R4c (2026-11-20, build 1190): Edit Route add/reorder/delete destinations and Access change persist; Project Overview has no Map Elements widget; Rules Route trigger lists the project route under On These Routes; Security Roles table has a Map Elements row. Bug 163978 filed for Q-022. Knowledge delta: NEW 6, CONFIRMS 0, DIFFERS 0.

P-R4d (2026-11-20, build 1190): create entry points Project / Subsite / map right-click / empty list scope the Access step differently (Project and Subsite preselect their own container, map right-click shows the full tree and wizard closes after Create, the add page keeps the drawing); Overview edit+Save works for routes from every entry; duplicate Name and one-character Name accepted (Q-023, Q-024, related closed bugs 163575, 163567). Knowledge delta: NEW 5, CONFIRMS 1, DIFFERS 0.

P-R4e (2026-11-20, build 1190): QA lead answers: duplicate route names allowed because workspace setting Require Unique Map Element Names is OFF (Settings > General > Naming Convention); one-character Name is valid (bug 163567 Expected). Manage Map Element icon of the map popup opens the Overview in a dialog. Q-025: main map and the dialog still show Edit Route's orange dash-dot after an Overview save to Blue/Solid. Knowledge delta: NEW 3, DIFFERS 1 (Q-023/Q-024 earlier read as defects, now ANSWERED-CLAR).

P-R4f: QA lead requirement CLAR-ROUTE-002: an edit on any Route surface must be reflected correctly on all others; Q-025 closed as duplicate of known bug (163978). Knowledge delta: NEW 1.

P-R4g: QA lead: Dash on a Follow streets route is drawn dashed (Q-021 answered); build 1190 draws it solid on the Overview map (TC-ROUTE-093 FAIL, no bug filed). Knowledge delta: DIFFERS 1.

