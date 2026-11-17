# Routes open questions - UI probe 2026-11-17 (build 5.0.0.1152, QA, read/create only)

Observations only; NOT confirmed defects (BA answers still pending). Test route: `AI_QA_TEST_ROUTE_Q012_<>&"'%/;#@!` (map element 29715, access 00 API - SV Subsite 1).

| Q | Observation on 1152 |
|---|---|
| Q-001 | Access step = searchable tree with single-select radio; Create disabled until one child is chosen (same as 1105). Visibility/permission matrix not observable in UI. |
| Q-003 | Follow streets, 2 destinations: Next enabled, creation map stays at world zoom with no marker/line. After Create, Overview shows a street-following line (blue, 4px). |
| Q-004 | Palette has no RGB(255,255,0). Yellow-family swatches: (234,179,8) and (253,224,71); amber (255,179,15). Saved stroke not compared. |
| Q-005 | Default thickness now 4px (1104: 5px, Figma: 3px); steps "Details"/"Route"/"Access"; placeholder "Enter location or destination"; default colour Blue (37,85,228); Overview section titled "Route Details". |
| Q-007 | After Create the panel closes, page stays on the add map (/aware/map-elements/add), no toast, no redirect; a single marker is shown. Route appears in Manage > Map Elements (Routes 342 -> 343). |
| Q-008 | One completed destination: Next DISABLED (Add Destination enabled). Two completed: Next enabled. |
| Q-010 | List kebab menu: Import KML; Export > CSV, Excel, JSON, XML, KML. No file downloaded/imported (needs explicit permission). |
| Q-012 | 284-char name with `<>&"'%/\;#@!`: accepted at Details (no validation, no maxlength) but POST /odata/SERoutes returned 400 and the UI showed NO message (panel stays open, Create does nothing). Short name with same special chars (33 chars) saved OK (200). Failure threshold between 33 and 284 chars not isolated; cause (length vs backslash) not isolated. |
| Q-013 | Not reproduced: blur before results leaves typed text, Next stays disabled; on refocus suggestions reappeared, no stuck spinner. Selecting "Polo Park" replaced the text with only "Winnipeg, Manitoba". |
| Q-002/Q-006/Q-011 | Not tested this run (Q-006/Q-011 need draw + main-map check). |
| Q-009 | Not tested: no approved recipient (sharing needs explicit yes). |
