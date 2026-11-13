# Rule to test-case coverage (K5, heuristic, 2026-11-13)

Method: each ADO digest rule (`ADO_Digest\Rules_*.md`) is matched to team test cases (`Test_Cases\cache\cases.tsv`) by shared rare words (idf weighted, ratio of the rule's words found in the best case). COVERED >= 0.50, WEAK >= 0.28, GAP below (GAP % is an upper bound: wording differences hide real coverage). This finds likely gaps and candidates, it does not prove that a rule is or is not tested: check the candidate case with `tools\tc_lookup.ps1 <ID>`. Bug-derived rules (ids B1xx-16xxxx) describe an expected fix, not a requirement. Full list: `Test_Cases\Rule_TC_Map.tsv`; rerun `tools\rule_tc_match.sh`.

| Module | Rules | COVERED | WEAK | GAP | GAP % |
|---|---|---|---|---|---|
| **Total** | 1515 | 116 | 561 | 838 | 55% |
| 01_Navigation_and_Common_UI | 125 | 12 | 55 | 58 | 46% |
| 02_Security_Roles_and_Permissions | 139 | 8 | 50 | 81 | 58% |
| 03_Interactive_Dashboards | 171 | 8 | 68 | 95 | 55% |
| 04_Maps_and_Collects | 196 | 16 | 100 | 80 | 40% |
| 05_Alerts_and_Rules | 139 | 20 | 53 | 66 | 47% |
| 06_Reports_and_Exports | 315 | 13 | 95 | 207 | 65% |
| 07_Devices_and_Integrations | 230 | 20 | 73 | 137 | 59% |
| 08_Broadcast_Events_360_Reach | 79 | 12 | 40 | 27 | 34% |
| 09_Other_Features | 121 | 7 | 27 | 87 | 71% |

## Requirement rules from ADO items 150000 and above with no matching test case (GAP, up to 80, by module)

| Rule | ADO | Module | Best candidate | Ratio | Rule text |
|---|---|---|---|---|---|
| B017-UI-01 | 157632 | 01 | SHELL-UI-AUTO-012 | 0.27 | What’s New widget resource variants -> Title What’s New in [Product Name], static bullet resources. Plus/A |
| B172-FAVORITE-RENAME | 161680 | 01 | TC-PROJECT-013 | 0.27 | Right-click an existing Favorite -> Offer Rename action and edit favorite label in place. |
| B002-TIME-02 | 162854 | 01 | WORKSPACE-SETTINGS-AUTO-006 | 0.25 | Apply workspace format outside reports -> Use 1–12 with AM/PM or 00–23 without AM/PM in identified display |
| B152-OPLOG-COLLECT-PAIRS | 162435 | 01 | OPERATIONAL-LOG-AUTO-028 | 0.24 | An Operational Log entry/revision has multiple attached or linked Collects. -> Use one table row per entry wit |
| B014-NAV-01 | 160232 | 01 | IMPROVED-NAV-AUTO-001 | 0.20 | Approved flat primary navigation -> Primary destinations are peers in continuous single-level rail, with no se |
| B002-TIME-03 | 162854 | 01 | EXPORT-PROJECT-DATA-AUTO-009 | 0.16 | Determine supported surfaces -> Affected inventory includes Collects, Chat, device popups/logs/files, Project  |
| B140-NOTE-IDENTITY | 160610 | 01 | INTERACTIVE-DASHBOARDS-AUTO-129 | 0.16 | A surveillance user views Sticky Note properties. -> Display the user's alias when available instead of creato |
| B004-NAV-04 | 159212 | 01 | IMPROVED-NAV-AUTO-001 | 0.13 | Legacy preset sunset planning -> Retain Alert Center and Dashboards & Reports presets for backward compatibili |
| B026-AV-02 | 157007 | 02 | TC-PROJECT-OVERVIEW-089 | 0.28 | Malware-scanner label updates -> Use Upload Malware Scanning;Enable Malware Scanner;Malware Scanner Executable |
| B038-MGMT-01 | 161208 | 02 | BROADCAST-SETTINGS-AUTO-191 | 0.28 | Configure who can manage Broadcast Events -> Show Broadcast Event Management expansion panel only with a valid |
| B003-SEC-01 | 161683 | 02 | INTERACTIVE-DASHBOARDS-AUTO-146 | 0.27 | Configure dashboard availability -> Personal is creator-only subject to permissions; Assigned can target one o |
| B011-SEC-05 | 157638 | 02 | WORKSPACE-SETTINGS-AUTO-013 | 0.27 | Full Name field control in Device Access -> Add alphabetic Full Name field under Fields, View Yes/No single-se |
| B002-SEC-01 | 163127 | 02 | IMPROVED-NAV-AUTO-032 | 0.26 | Verification enabled and recipient email domain matches configured trusted domain -> Skip email verification f |
| B003-SEC-02 | 161683 | 02 | INTERACTIVE-DASHBOARDS-AUTO-141 | 0.26 | Edit assignments after creation -> Dashboards list > Quick Actions > Edit exposes Assignments for Assigned das |
| B011-SEC-07 | 154635 | 02 | ALERT-CENTER-AUTO-019 | 0.26 | Action Alert status visibility by hierarchy role -> View selector cumulative ordered Unassigned, Assigned, con |
| B002-SEC-02 | 163376 | 02 | BROADCAST-EVENTS-AUTO-180 | 0.25 | History report requested -> User needs report_history and device-view permission to receive History rows. |
| B004-SEC-05 | 160673 | 02 | TC-PROJECT-OVERVIEW-058 | 0.23 | Export Project Data action permission -> Project Actions dialog uses per-action View Yes/No default No. Yes pe |
| B025-UPLOAD-SEC-02 | 155907 | 02 | TC-PROJECT-OVERVIEW-089 | 0.22 | Real-time scan before normal upload processing -> Receive file into temporary storage and scan before normal p |
| B025-UPLOAD-SEC-03 | 155907 | 02 | TC-PROJECT-OVERVIEW-089 | 0.22 | Unicode filename scanning -> Latest11281315 selects Option2:accept Unicode original name,use generated non-Uni |
| B026-AV-03 | 156174 | 02 | TC-PROJECT-OVERVIEW-089 | 0.22 | Infected-file disposition -> Move infected temporary file to quarantine,log rejection and scan result,return c |
| B139-NOTE-COLLECT-PERMISSION | 163478 | 02 | PROJECTS-TABS-AUTO-050 | 0.22 | User has Note View but lacks Collect View. -> Allow Standard Note content to open without redirecting; deny ac |
| B006-SEC-02 | 163119 | 02 | TC-PROJECT-275 | 0.21 | Project-password visibility proposal -> Effective permission on custom security role governs both Copy Project |
| B026-AV-01 | 155980 | 02 | TC-PROJECT-OVERVIEW-089 | 0.20 | Portal malware-scanner configuration -> Configure executable path,temporary scan folder,arguments and optional |
| B171-USER-CREATE-METADATA | 163608 | 02 | SUBSITE-DETAILS-AUTO-744 | 0.20 | Proposed user-creation Title and Tags fields -> Allow existing Title and selection from existing tag set durin |
| B011-SEC-01 | 155091 | 02 | INTERACTIVE-DASHBOARDS-AUTO-041 | 0.19 | Collect upload through web -> Collects Action > Upload Collects via Web App Yes/No, alphabetically placed, con |
| B020-SEC-01 | 158772 | 02 | INTERACTIVE-DASHBOARDS-AUTO-034 | 0.19 | Documented Note GetCollects read security -> Source lists view project,view note,view collect for Note GetColl |
| B031-VARIANT-01 | 158378 | 02 | TC-PROJECT-OVERVIEW-285 | 0.19 | Discover variant-aware tools in Phase1 -> Resolve workspace variant through existing session and authoritative |
| B046-ACT-01 | 161753 | 02 | BROADCAST-EVENTS-AUTO-180 | 0.18 | View iOS Activity in unauthenticated versus authenticated state -> When Feature Enabled and device has Activit |
| B138-AUTH-ERROR-HANDLING | 163493 | 02 | TC-PROJECT-183 | 0.17 | Token validation or refresh fails during application loading. -> Handle the error gracefully, including redire |
| B004-SEC-01 | 158592 | 02 | MANAGE-DEVICES-AUTO-015 | 0.16 | Move enabled with Device/Edit None or Config Template Only -> Allow Move independently of Device/Edit. Target  |
| B004-SEC-07 | 161682 | 02 | INTERACTIVE-DASHBOARDS-AUTO-130 | 0.16 | Controller viewer differs from dashboard creator -> Represent intersection of dashboard Scope, current viewer- |
| B006-SEC-03 | 162935 | 02 | PORTAL-AUTO-013 | 0.16 | MP4 recording permission proposal -> Restrict application Record Playback as MP4 independently of authorized P |
| B035-MGMT-03 | 162210 | 02 | TC-PROJECT-136 | 0.15 | Remove management assignment -> Use the SEUserManagement record id returned by list/create, not actual userId, |
| B031-AUTH-02 | 158377 | 02 | TC-PROJECT-OVERVIEW-257 | 0.14 | Authorize MCP tools -> MCP access gate is separate from existing360 role/entity/row/field permissions evaluate |
| B035-MGMT-02 | 162210 | 02 | SITE-DETAILS-AUTO-568 | 0.14 | Add organization management assignment -> Send actual userId and canonical lower-case broadcast_event. Source  |
| B140-ARCHIVED-WARRANT | 163683 | 02 | SUBSITE-DETAILS-AUTO-330 | 0.13 | A workspace administrator associates archived device history with a replacement warrant. -> Retain the warrant |
| B033-AUD-01 | 161048 | 02 | AUDIT-BROADCAST-AUTO-005 | 0.12 | Audit Broadcast recordmanagement -> Createaudits forBroadcastCreate/Edit/PermanentDelete andBroadcastResponseC |
| B035-MGMT-01 | 162210 | 02 | SUBSITE-DETAILS-AUTO-382 | 0.12 | List management configuration with GetUserManagement -> Require authenticated enabled Organization Admin in th |
| B137-MFA-CODES | 163555 | 02 | BROADCAST-RESPONSE-AUTO-013 | 0.12 | Email MFA with Every sign on; Resend is requested or a code is successfully verified. -> Resend invalidates pr |
| B005-SEC-02 | 163385 | 02 | SUBSITE-DETAILS-AUTO-1077 | 0.11 | resource_get or ticket redemption -> Recheck user, workspace and permission at call time. resourceKey or URL a |
| B031-AUTH-01 | 158377 | 02 | SHELL-UI-AUTO-008 | 0.11 | Connect to workspace MCP -> Validate active organization subdomain before token/tool logic; require token work |
| B031-SWITCH-01 | 158379 | 02 | SUBSITE-AUTO-282 | 0.10 | Disable Ask ATLAS -> Master switch precedes role gate/tool discovery/downstream work and fails closed; stale c |
| B031-AUTH-03 | 158377 | 02 | BROADCAST-EVENTS-AUTO-168 | 0.09 | Keep MCP and Web sessions separate -> MCP uses per-request tokens,sets no auth cookies anddoes not join shared |
| B003-DASH-01 | 161683 | 03 | INTERACTIVE-DASHBOARDS-AUTO-097 | 0.28 | Open an Assigned dashboard inside Subsite/Project -> Constrain Scope, widget data and restored Saved View stat |
| B167-WIDGET-163425 | 163425 | 03 | INTERACTIVE-DASHBOARDS-AUTO-040 | 0.28 | Proposed KVD-1515 Interactive Dashboards > Collects Detail Report Widget -> Show collect type, device, creator |
| B002-DASH-03 | 161472 | 03 | INTERACTIVE-DASHBOARDS-AUTO-059 | 0.27 | Rolling range remains active -> Advance window automatically and show newly available data without manual refr |
| B002-DASH-02 | 161472 | 03 | SUBSITE-AUTO-054 | 0.25 | User chooses Custom Time -> Require Start and End; Start must be earlier than End; neither may be future; appl |
| B167-WIDGET-163429 | 163429 | 03 | INTERACTIVE-DASHBOARDS-AUTO-038 | 0.25 | Proposed KVD-1511 Interactive Dashboards > Stops Report Widget -> Show stop location, arrival, departure, and  |
| B167-WIDGET-163424 | 163424 | 03 | INTERACTIVE-DASHBOARDS-AUTO-040 | 0.23 | Proposed KVD-1516 Interactive Dashboards > Live Links Report Widget -> Show link type, sent time, and view cou |
| DASH-08 | 163175 | 03 | INTERACTIVE-DASHBOARDS-AUTO-011 | 0.22 | Adding widget to new row; proposed policy -> Keep incompatible widgets visible but disable Add and dragging. H |
| B048-CANVAS-01 | 163178 | 03 | INTERACTIVE-DASHBOARDS-AUTO-002 | 0.21 | Interactive Dashboard edit canvas, active row and completed row -> Empty main canvas presents four row-layout  |
| B139-PLAYBACK-AMPM | 163447 | 03 | SUBSITE-DETAILS-AUTO-897 | 0.21 | Playback scrubber displays a time requiring AM/PM. -> Display AM/PM next to playback time. |
| B167-WIDGET-163426 | 163426 | 03 | INTERACTIVE-DASHBOARDS-AUTO-038 | 0.21 | Proposed KVD-1514 Interactive Dashboards > Events Report Widget -> Present a time-ordered event list for selec |
| B163-DASH-01 | 163649 | 03 | TC-PROJECT-258 | 0.20 | French dashboard UI -> System-generated labels, scope filters, collect types and map tooltips should display F |
| B033-RESP-01 | 163182 | 03 | INTERACTIVE-DASHBOARDS-AUTO-112 | 0.18 | Review responsive viewing feasibility -> Assess presentation-only single-column layout preserving authored row |
| B047-PICK-01 | 163177 | 03 | INTERACTIVE-DASHBOARDS-AUTO-012 | 0.18 | Supported authoring width above1280px -> Picker uses Roboto Regular14px/20px; rows40px at100% zoom,12px horizo |
| B059-ACTION-01 | 158594 | 03 | SHELL-UI-AUTO-036 | 0.18 | Device Tracker quick actions fordocumented Smartphone,Smartwatch andTracker types -> Expose same applicable ac |
| B062-HEADER-01 | 157857 | 03 | INTERACTIVE-DASHBOARDS-AUTO-129 | 0.18 | R4.7 Plus/AFP Dashboard access filtering -> All,Personal andAssigned dashboardaccess filters available directl |
| B063-HEADER-01 | 157858 | 03 | SHELL-UI-AUTO-034 | 0.17 | R4.7 header Access InfoWidgets selection -> Only oneAccess category selected atatime amongdocumentedAll/Person |
| B166-DASH-SHARED | 160260 | 03 | INTERACTIVE-DASHBOARDS-AUTO-002 | 0.17 | Analyst views Interactive Dashboard -> Support multiple widgets driven by a shared set of node filters for ope |
| B167-WIDGET-163428 | 163428 | 03 | WORKSPACE-SETTINGS-AUTO-006 | 0.16 | Proposed KVD-1512 Interactive Dashboards > Common Stops Report Widget -> Group repeated Common Stops matches b |
| B033-RESP-02 | 163182 | 03 | INTERACTIVE-DASHBOARDS-AUTO-112 | 0.15 | Review authoring-width behavior -> Atwidths thatcannotauthor,viewinglayout shouldexplain editingunavailable an |
| B061-NAV-02 | 157850 | 03 | PTT-AUTO-020 | 0.14 | Subsite assigned Dashboard table -> Subsite topmenubar hasDashboards afterRules,opening Subsite Assigned Dashb |
| B061-NAV-01 | 157849 | 03 | PTT-AUTO-020 | 0.12 | Project assigned Dashboard table -> Project left menu hasDashboards withDashboard icon,alphabetical placement, |
| B051-ACCESS-01 | 163063 | 03 | REST-API-R50-AUTO-011 | 0.11 | Read-only contract documented by attached Postman collection for SE.GetAssignableAccessGroups -> Assignable ac |
| B061-ACCESS-01 | 157917 | 03 | INTERACTIVE-DASHBOARDS-AUTO-147 | 0.10 | Add Dashboard initiated insideProject/Subsite -> Limit Access onnewdashboard toProject/Subsite whereAddDashboa |
| B052-ACCESS-01 | 162919 | 03 | INTERACTIVE-DASHBOARDS-AUTO-141 | 0.08 | Static contract for keyed GET SEDashBoards(id)/SE.GetAccessGroups -> Collection expects HTTP200 withvalue arra |
| B051-ACCESS-02 | 163063 | 03 | REST-API-R50-AUTO-011 | 0.07 | Queryable assignable access group endpoint per static collection -> Collection asserts groupby/orderby support |
| B052-ACCESS-02 | 162919 | 03 | SITE-AUTO-020 | 0.06 | Static fixture outcomes for keyed dashboard access group endpoint -> Nonexistent orforeign-organization dashbo |
| B005-NOTE-01 | 158441 | 04 | PROJECTS-TABS-AUTO-046 | 0.27 | Add existing Collect references to Note -> Insert Collect to right of Export offers Add from Collects / Upload |
| B163-COLLECT-01 | 163652 | 04 | TEAM-AUTO-017 | 0.26 | Take Photo from Web or Mobile -> Captured images retain the correct camera orientation for both Web-triggered  |
| B018-NOTE-01 | 158113 | 04 | PROJECTS-TABS-AUTO-047 | 0.25 | Mockup: insert existing Project Collect references in Note -> Insert Collect toolbar icon right of Export; Add |
| B140-LIVE-LINK-DESCRIPTION | 163641 | 04 | TC-PROJECT-OVERVIEW-334 | 0.24 | A user sends a live link. -> Allow a description containing token fields such as workspace and device name to  |
| B172-ANZCTC-COLOR | 161880 | 04 | ANZCTC-ICONS-AUTO-034 | 0.24 | ANZCTC Sticky Note markers -> Preserve prescribed per-icon colors; do not offer arbitrary user recoloring for  |
| B010-LINK-01 | 157959 | 04 | REPORTS-ANALYTICS-AUTO-035 | 0.23 | Link Collect in Note detail -> Provide interface selecting one or more Collects to place links in Note descrip |
| B006-FILE-02 | 159027 | 04 | EXPORT-PROJECT-DATA-AUTO-041 | 0.21 | Project Files requested by client older than4.7 -> Exclude Map Element files so unsupported actions do not cau |
| B166-ROUTE-DEFAULTS | 162331 | 04 | ROUTE-ENH-AUTO-001 | 0.21 | Create or edit an enhanced route -> Default to Solid, 4 px, blue and 0% transparency; pre-enhancement routes o |
| B005-MAP-03 | 158450 | 04 | TC-PROJECT-OVERVIEW-070 | 0.20 | Attach files to map element -> Files section below map scoped to individual element. Upload one/multiple via p |
| B005-NOTE-02 | 158442 | 04 | PROJECTS-TABS-AUTO-047 | 0.20 | Upload New Collect from Note -> Use picker/drag-drop consistent with existing Collect upload; Upload Collect d |
| B009-MAP-02 | 159435 | 04 | ANZCTC-ICONS-AUTO-141 | 0.20 | Sequential numbered Sticky Note -> Prevent sequential icon exceeding99; comment reports Save disabled with err |
