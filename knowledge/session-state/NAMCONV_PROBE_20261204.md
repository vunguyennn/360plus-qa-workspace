# Naming Convention probe and workbook — checkpoint 2026-12-04

Objective: execute only the existing NAMCONV probe plan, then revise all 1,586 Naming cases; user instructed to keep probe-created items. Use Smartphone and Geofence as representative types per plan. Source: `Reports/SpecPacks/NAMCONV_Claude/NAMCONV_Probe_and_Workbook_Plan_20261204.md`.

QA build 5.0.0.1250 read from About. Initial and restored Naming values after Save/reload: Unique Device On, Rename On, Parts Project/Subsite / Model / Not Used, preview Project/Subsite_Model, Unique Map Off. Settings changed only for Q-004 and restored, reread after reload; audit remains.

New observations P-NAM-20261204-01 through 04 are in `Reports/SpecPacks/Naming_Convention_SpecPack.md`. Q-004: Project/Subsite / Model / Model saved and persisted after reload, but three Model values and Move remain unverified and BA intention open. Smartphone 143662 was created and left Active; Manage Move without archive displayed generated project_Smartphone name and was cancelled. Geofence 57706 was created and retained, list showed name, type, project and ID; no duplicate check. Existing dashboard's Smartphone widget was inspected read-only; Move entry was not established. Ledger contains both created records and setting restoration.

Workbook latest `Naming_Convention_Test_Cases_NAMCONV_Round23_Panel_Partial.xlsx` is from the prior session: only 10 panel cases received targeted content work; Round 22 had mechanical partial Steps changes. Neither is a completed revision and neither incorporates this session's probes. No test cases were run.

Next: recheck Chrome connection, current build and relevant live bug states before further probes. Continue only remaining planned probe matrix: Smartphone entry points and Move combinations, bulk, Geofence uniqueness/entries, downstream/roles, targeted Settings gaps; reuse observations and CLAR decisions. Keep probe-created items, do not delete. Record results/restore settings; update pack and Open Questions, then revise and semantically validate all cases. Do not add new probe scenarios outside plan. Q-004 observation alone does not support changing the all-three-Model or Move expected outcome. Note the existing device search was restored to AI_QA_TEST_NAM20_CAMERA, Map Elements search to empty.

## Continuation P-NAM-20261204-05

About reread 5.0.0.1250. Three Parts Model saved; after reloading the separate Devices tab, Smartphone Move without Archive showed Smartphone_Smartphone_Smartphone, was saved to AI_QA_TEST_ROUTE_DEFAULTS_20261119, and ID 143662 remained Active with that name and project after list reload. The first Move before reloading the separate tab showed the old project/model name, so refresh the consumer before the next probe. The user asked to retain fixtures: 143662 remains at the destination with its generated name; Geofence 57706 remains. Settings restored via Save and reread after reload: Unique Device On, Rename On, Project/Subsite / Model / Not Used, Unique Map Off. Search restored AI_QA_TEST_NAM20_CAMERA; audit entries remain. Full observation P-NAM-20261204-05 is in the Spec Pack and ledger.

ADO MCP batch state check did not return after more than one minute; it was terminated. Relevant bug states have not been reverified for this continuation. Do not exclude or retest an exact known-bug scenario based on old state. Retry the read using the signed-in ADO browser or a working connector before those scenarios.

Workbook Round24_Probe05_Partial revises TC-NAMCONV-020 and 1454 with this evidence; 39/39 structural checks pass. This does not constitute semantic review of the suite. Round 23 panel revisions and Round 22 mechanical splitting remain partial; the remaining cases and planned probes are not complete. Reopen and inspect Round 24 before further edits, preserve case IDs, Not Run, and Q-004 BA intent. Continue from the original plan's remaining locations, Move modes, bulk, Geofence On/Off and downstream, then complete the entire workbook; do not mark work complete until semantic review and verification are done.

## Continuation P-NAM-20261204-06

Build 5.0.0.1250 reread. ADO UI confirmed bugs 164125 and 164126 State New on 2026-12-04; their exact scenarios must not be reprobed. Bug 164126 concerns New Geofence with name duplicate of existing POI and missing validation message under Unique On. Under Unique Map Off, created second Geofence 57707 with same name and project as 57706. Both IDs and names were read after list reload, kept per user, search restored empty; no settings changed. See Spec Pack P-NAM-20261204-06 and ledger. Smartphone 143662 remains in AI_QA_TEST_ROUTE_DEFAULTS_20261119 with name Smartphone_Smartphone_Smartphone.

Workbook `Naming_Convention_Test_Cases_NAMCONV_Round25_Probe06_Partial.xlsx` revises TC-NAMCONV-324 based on observed Manage same-type Geofence Create Off and keeps the 1,586 IDs, 39/39 structure checks; it is still a partial draft, not an entire semantic review. Remaining: original plan's distinct device and map-element entry points/conditions, bulk and archive except exact active bug scenarios, downstream and roles, targeted settings gaps, then full workbook semantic review and revision; see plan. Preserve QA lead's instruction to retain items and representative derivation scope. Verify active bug states for each affected scenario before probing.

## Continuation P-NAM-20261204-07 and 08

Build 5.0.0.1250 reread. With Unique Map Off previously recorded, Manage Geofence 57707 was renamed to GF2 and back to duplicate GF1; Overview persisted after reload (P-07). In Project 29217 > Map Elements, created Geofence 57708 with duplicate GF1; 57706, 57707 and 57708 appeared in the project list after reload (P-08). All are retained, Project search restored empty, no setting changed; see Spec Pack and ledger. Workbook Round27 incorporates P-07 into TC-NAMCONV-580 and P-08 into TC-NAMCONV-388; 39/39 structural checks passed, with 1,412 cases still marked Need Verification. This is a partial draft: the initial probe plan and full semantic review remain unfinished; do not publish it as complete.

## Continuation P-NAM-20261204-09

About 5.0.0.1250 and Naming values reread: Unique Device On, Rename On, Project/Subsite / Model / Not Used, Unique Map Off. Main Map rectangular Geofence Create accepted duplicate AI_QA_TEST_NAM_1204_GF1; new ID 57709 and previous IDs 57706–57708 were listed in project 29217 after reload. All retained. Project search cleared; Main Map zoom changed and exact original extent not established. P-09 is recorded in Spec Pack and ledger, not yet incorporated into workbook. Plan and entire workbook review remain unfinished.

## Continuation — Smart Search observation

On 2026-12-04 QA About showed build 5.0.0.1250. Codex Chrome extension connected to the existing QA and ADO tabs. ADO sprint taskboard placed bugs 164073, 164112, 164125 and 164126 in the New column; avoid their exact scenarios. Manage > Devices list search for `Smartphone_Smartphone_Smartphone` displayed Active Smartphone 143662 in `AI_QA_TEST_ROUTE_DEFAULTS_20261119`. Smart Search for the same exact name displayed No results found after waiting, but cause and expected behavior are not established; no defect verdict. Smart Search was canceled. Manage list search was reset to `AI_QA_TEST_NAM20_CAMERA` but the masked input could not be independently reread; restoration requires verification. No item or saved settings were changed. No workbook revision or probe matrix completion occurred in this continuation. Next: verify list search restoration, continue remaining plan scenarios and revise all cases; P-09 remains unapplied.

## Continuation — 2026-12-04, view restoration and right-click check

About reread 5.0.0.1250. Screenshot and a subsequent fresh Devices page confirmed the remembered search is `AI_QA_TEST_NAM20_CAMERA` and page size is 25. Main Map right-click exposed Create Map Element. Clicking it dismissed the menu; no creation wizard or Geofence creation was established. This is inconclusive, not evidence that the entry is unavailable. The map loaded at a detailed location after initially showing a world-scale loading view; the pre-P-09 extent is unknown, so original extent remains unverified. Returned to Manage > Devices. No records or saved Naming settings were changed. P-09 remains in the pack, but the obvious Main Map creation cases in Round27 are explicitly right-click cases; do not apply toolbar evidence to them or silently change their entry. Remaining plan and whole-workbook semantic review remain incomplete.

## Continuation P-NAM-20261204-10

User hovered Main Map right-click > Create Map Element > Geofence and selected Rectangular; on build 5.0.0.1250 Unique Map Off was reread. Created Geofence 57710 with duplicate `AI_QA_TEST_NAM_1204_GF1` in project `AI_QA_TEST_DEVSET_DEST_20261126`. Manage list after reload showed IDs 57706–57710 with matching name and project. Kept all; list search cleared and verified. See Spec Pack P-NAM-20261204-10 and ledger. The user's correction supersedes the earlier inconclusive right-click exploration: hovering is required. Current build was read before probe; old original Main Map extent is still unknown. Workbook Round27 does not yet incorporate P-09 or P-10, all remaining plan probes and full semantic review remain incomplete.

## Continuation P-NAM-20261204-11

Project `AI_QA_TEST_ROUTE_DEFAULTS_20261119` > Devices: Smartphone 143662 displayed its current name, Active and project; Quick Actions included Move Device. Its name opened Overview > Device Details with editable Device Name. No save or move; project search restored to `AI_QA_TEST_R49_WATCH_1203` and visually reread. See Spec Pack P-NAM-20261204-11. Workbook remains Round27, P-09/P-10/P-11 unapplied; remaining plan and full semantic review are unfinished.

## Continuation P-NAM-20261204-12

On build 5.0.0.1250, Unique Device On, Rename On, Parts Project/Subsite / Model / Not Used, Project Devices Move without Archive of Smartphone 143662 displayed generated destination name `AI_QA_TEST_DEVSET_DEST_20261126_Smartphone`; after destination loaded Save was disabled and blur showed `The Device Name is already in use.` No conflict record independently identified. Changed name to `AI_QA_TEST_NAM_1204_PROJECT_MOVE`, saved, and Manage Devices after reload showed ID 143662 Active at project `AI_QA_TEST_DEVSET_DEST_20261126`. Retained. Project and Manage searches restored and visually verified; no Naming setting changed. See pack P-12 and ledger. The probe plan and full workbook semantic review remain unfinished; Round27 does not incorporate P-09 through P-12.

## Continuation P-NAM-20261204-13

Main Map List View at world scale, search for Smartphone 143662 current name `AI_QA_TEST_NAM_1204_PROJECT_MOVE`, showed `No results, zoom out on the map or adjust the filter.` Cause unknown; do not claim Move entry unavailable or a bug. Search cleared and List View returned closed. Prior P-11 Overview showed No Data Available on device map. Original pre-P-09 map extent remains unknown. Plan and full workbook review remain unfinished.

## Partial workbook update after P-10

`Reports/SpecPacks/NAMCONV_Claude/Naming_Convention_Test_Cases_NAMCONV_Round28_Probe10_Partial.xlsx` revises TC-NAMCONV-516 for the observed right-click Geofence Unique Off same-type duplicate. The case remains Not Run and Need Verification; P-09, P-11, P-12 and other affected cases remain to be incorporated. Validator reports 1,586 cases, 39/39 structural checks, 1,412 Need Verification. This is still a partial draft: no complete semantic review, no release. Artifact Tool could not initialize because artifact_session was not configured; the project-provided Excel COM revision and validator were used for this intermediate file.

## Continuation P-NAM-20261204-14

Part 3 IMEI/Serial was saved; Part 2 Not Used hid Part 3 and was saved; after reload selecting Part 2 Model made IMEI/Serial reappear. Restored and reread after Save/reload: Unique Device On, Rename On, Project/Subsite / Model / Not Used, preview Project/Subsite_Model, Unique Map Off. BA intent Q-003 open; audit entries not inspected. See pack and ledger. Latest workbook Round28 is partial; P-09 and P-11 through P-14 remain unapplied, plan and full semantic review unfinished.

## Partial workbook update after P-14

Latest workbook `Reports/SpecPacks/NAMCONV_Claude/Naming_Convention_Test_Cases_NAMCONV_Round29_Probe14_Partial.xlsx` updates TC-NAMCONV-008 with the specific P-14 Save/reload sequence while retaining the Part 1 branch and open BA Q-003. 1,586 IDs; 39/39 structural checks, 1,412 Need Verification. The suite is still a partial draft: P-09 and P-11 through P-13 remain unapplied, remaining probe plan and complete semantic review unfinished; do not publish it as complete.

## Continuation P-NAM-20261204-15

Read-only Site Custom Viewer role definition: Devices View All/Edit None/Create unchecked/Actions Custom/Archive All; Map Elements View checked/Edit and Create unchecked/Actions Custom/Delete unchecked; Main Menu & Toolbars View All. Custom subactions, actual role assignment and restricted-user behavior are unverified. Role collapsed and unchanged. See pack P-15. Latest workbook Round29 remains partial and P-09, P-11–15 plus remaining matrix and full semantic review are outstanding.

## Continuation P-NAM-20261204-16

Created Smartphones 143709 `AI_QA_TEST_NAM_1204_BULK1` and 143710 `AI_QA_TEST_NAM_1204_BULK2`; both Active at project `AI_QA_TEST_DEVSET_DEST_20261126` after reload, retained. In two attempts bulk Move without Archive to `AI_QA_TEST_ROUTE_DEFAULTS_20261119`, Rename On/Unique On, Save disabled after destination loaded; cancelled, cause unverified, no successful Move. Manage search restored to `AI_QA_TEST_NAM20_CAMERA` and visually reread. See pack and ledger. Latest workbook Round29 partial; P-09 and P-11–16 unapplied; plan and full semantic review remain unfinished.

## Continuation P-NAM-20261204-17

Bulk Move without Archive, Rename Off / Unique On, moved Smartphones 143709 and 143710 from `AI_QA_TEST_DEVSET_DEST_20261126` to `AI_QA_TEST_ROUTE_DEFAULTS_20261119`; both retained original names and IDs and were Active after reload. Retained. Rename restored On by Save and all Naming values reread after reload: Unique Device On, Project/Subsite / Model / Not Used, preview Project/Subsite_Model, Unique Map Off. Manage search reset `AI_QA_TEST_NAM20_CAMERA` but reread pending; audit residue expected. P-09 and P-11–17 remain unapplied to partial Round29; remaining probes and full workbook review outstanding.

Follow-up: Manage Devices search `AI_QA_TEST_NAM20_CAMERA` was reread after reloading the list, with page size 25. Dashboard list remembered search `Vu Dashboard 1223` restored and reread after reload. Dashboard 8002 opened to split-view Map; no Device Tracker widget was established from its accessibility tree. Search for `tracker` found no dashboard by name; this does not establish widget absence elsewhere or Move availability.

## Partial workbook update after P-17

`Reports/SpecPacks/NAMCONV_Claude/Naming_Convention_Test_Cases_NAMCONV_Round30_Probe17_Partial.xlsx` applies P-17 to TC-NAMCONV-1442, 1456, 1467, 1478 and 1489; the Manage without-Archive case uses Unique On and Rename Off, direct Smartphone observation is distinguished from other-type derivation. Cases remain Not Run and Need Verification. Structural validator: 1,586 cases, 39/39 checks, 1,412 Need Verification. This is a partial working draft, not released: P-09, P-11–13 and P-15–16, remaining matrix and complete semantic review remain outstanding. Other old notes and generic steps still need full review.

## Continuation P-NAM-20261204-18

Manage Geofence 57710 Edit under Unique Map On: a unique name saved and persisted; attempted duplicate `AI_QA_TEST_NAM_1204_GF1` showed no visible error after Save, and reload retained the previous unique name. Network and cause not inspected; BA feedback open; see Spec Pack. Unique Map restored Off by Save/reload, other Naming baseline reread; 57710 name restored to `AI_QA_TEST_NAM_1204_GF1` and reread after reload; Manage Map Elements search restored empty and reread. All items retained; audit residue expected. Latest workbook Round30 partial does not incorporate P-18 or earlier outstanding evidence. Matrix and entire semantic review remain incomplete.

## Partial workbook update after P-18

`Reports/SpecPacks/NAMCONV_Claude/Naming_Convention_Test_Cases_NAMCONV_Round31_Probe18_Partial.xlsx` updates TC-NAMCONV-577 and 578 with scoped P-18 evidence while leaving exact feedback Q-018 unresolved and cases Not Run. 1,586 cases, 39/39 structural checks, 1,412 Need Verification. Still partial: P-09, P-11–13 and P-15–16, remaining probes and complete semantic review remain outstanding; do not publish.

## Continuation P-NAM-20261204-19

Project 29217 Map Elements > Geofence 57710 Overview: under Unique Map Off, saved unique name and then the original duplicate name `AI_QA_TEST_NAM_1204_GF1`, each reread after reload. All fixtures retained; Project Map Elements and Project list search restored empty and reread; no shared setting changed. See pack and ledger. Latest workbook Round31 partial does not incorporate P-19 or earlier outstanding evidence; matrix and full semantic review remain unfinished.

## Partial workbook update after P-19

Latest working draft `Reports/SpecPacks/NAMCONV_Claude/Naming_Convention_Test_Cases_NAMCONV_Round32_Probe19_Partial.xlsx` incorporates P-19 into TC-NAMCONV-643 and 644, retaining Not Run and Need Verification. Validator: 1,586 cases, 39/39 structural checks, 1,412 Need Verification. P-09, P-11–13, P-15–16 and rest of plan plus full semantic review remain outstanding; do not publish this partial file.

## Continuation P-NAM-20261204-20

Project Devices single Move without Archive with Rename Off / Unique On moved Smartphone 143662 from `AI_QA_TEST_DEVSET_DEST_20261126` to `AI_QA_TEST_ROUTE_DEFAULTS_20261119`; original name `AI_QA_TEST_NAM_1204_PROJECT_MOVE`, ID and Active status confirmed after Manage list reload. Retained. Rename restored On and all Naming baseline values reread after reload; Manage Devices search restored `AI_QA_TEST_NAM20_CAMERA`, Project 29217 Devices search empty and reread after reload. Audit residue expected. Latest workbook Round32 partial does not incorporate P-20 or earlier outstanding evidence; plan and full semantic review remain unfinished.

## Continuation P-NAM-20261204-21

Main Map Control Panel, without changing checkbox selections: expanded 00 Bi Team > AI_QA_TEST_DEVSET_DEST_20261126 > Map Elements > Geofences, saw four rows `AI_QA_TEST_NAM_1204_GF1`; list had five Geofence IDs but tree exposes no IDs and reason for count difference unknown. No completeness/defect verdict. Collapsed expanded nodes and returned Control Panel closed, no map extent change in this observation; original pre-P-09 extent remains unknown. See pack. Latest workbook Round32 partial, P-20/P-21 and earlier outstanding evidence not yet applied; plan and full semantic review remain incomplete.

## Continuation — build changed

Chrome extension connected on 2026-12-04; a separate temporary QA tab showed Avatar > About version 5.0.0.1251. Prior P-01 through P-21 observations were on 5.0.0.1250 and remain scoped to that build. No Naming probe, fixture, saved setting, workbook or ADO change was made in this continuation. The temporary tab was closed. The session has not confirmed a pending right-click menu selection. Round32 remains partial; remaining matrix and full semantic review are not complete.

## Continuation — 2026-12-04 recheck

Chrome extension and signed-in QA available; About confirmed build 5.0.0.1251. No new probe or workbook revision completed; Round32 remains the latest partial. P-21 does not prove the distinct-type expected result of TC-NAMCONV-063. Existing user tabs were left intact and the temporary QA tab was closed.

## Continuation P-NAM-20261204-22

Build 5.0.0.1251 confirmed. ADO sprint board placed 164073, 164112, 164125, 164126 and 164128 in New column; avoid their exact scenarios. Naming baseline read Unique Device On, Rename On, Project/Subsite / Model / Not Used, Unique Map Off. Main Map global Smart Search for AI_QA_TEST_NAM_1204_GF1 showed No results found; current list state and search scope not verified, no defect verdict. Cancelled search; field empty. No settings or fixtures changed. P-22 is recorded in pack and Open Questions; Round32 remains partial and full plan remains unfinished.


## Continuation P-NAM-20261204-23

On build 1251 Manage > Map Elements showed Geofences 57706–57710 with their original duplicate name and project; list search returned all five. Search restored empty and reread after reload. No fixture or setting changed. Smart Search cause and expectation remain open. Pack and Open Questions updated; Round32 remains partial and matrix plus semantic review unfinished.


## Continuation P-NAM-20261205-01

Build 1251 reread 2026-12-05; baseline Unique Device On, Rename On, Parts Project/Subsite / Model / Not Used, Unique Map Off. Team 6269 Devices > Smartphone 143662 Quick Actions Move without Archive opened Access with generated current-project_Smartphone name; cancelled without Save. Name opened Device Details with editable Device Name. Team Devices search restored AI_QA_TEST_R49_TRACKER_1203 and reread after reload; Team list search 00 Bi Team unchanged. No settings or records changed. See pack and Open Questions. Round32 remains partial; full matrix and semantic review outstanding.


## Continuation P-NAM-20261205-02

Team 6269 Devices single Move without Archive, Rename On / Unique On and Parts Project/Subsite / Model / Not Used: Smartphone 143662 moved from AI_QA_TEST_ROUTE_DEFAULTS_20261119 to AI_QA_TEST_DEVSET_DEST_20261126 with generated AI_QA_TEST_DEVSET_DEST_20261126_Smartphone, Active and same ID after reload; retained. Team Devices search restored AI_QA_TEST_R49_TRACKER_1203 and reread; no setting changed, audit residue expected. Pack, questions and ledger updated. Round32 remains partial; full matrix and semantic review unfinished.


## Continuation P-NAM-20261205-03

Team Devices > Smartphone 143662 Details, Unique Device On: saved unique AI_QA_TEST_NAM_1205_TEAM_EDIT and reread after reload, then restored AI_QA_TEST_DEVSET_DEST_20261126_Smartphone via Save and reread after reload. Team search restored AI_QA_TEST_R49_TRACKER_1203 and reread; no settings changed; fixture kept and audit residue expected. Pack, questions and ledger updated; Round32 remains partial.


## Continuation P-NAM-20261205-04

Team Devices > Smartphone 143662 saved AI_QA_TEST_NAM_1204_BULK1 under Unique Off and reread after reload; restored AI_QA_TEST_DEVSET_DEST_20261126_Smartphone by Save and reread. Reference 143709 had that name when checked only after restoration, so simultaneous duplicate not proven. Unique Device restored On by Save/reload, all Naming baseline reread; Team and Manage searches restored and reread. Fixture kept, audit residue expected. Pack, questions and ledger updated; Round32 remains partial.


## Continuation P-NAM-20261205-05

Team Devices single Move without Archive, Rename Off / Unique On: Smartphone 143662 moved from AI_QA_TEST_DEVSET_DEST_20261126 to AI_QA_TEST_ROUTE_DEFAULTS_20261119, same name AI_QA_TEST_DEVSET_DEST_20261126_Smartphone and ID Active after reload. Retained. Rename restored On via Save/reload; full baseline reread, Team search restored AI_QA_TEST_R49_TRACKER_1203 and reread. Audit residue expected. Pack, questions and ledger updated; Round32 partial, full matrix and semantic review incomplete.


## Partial workbook update after Team entry probe

Working draft Reports/SpecPacks/NAMCONV_Claude/Naming_Convention_Test_Cases_NAMCONV_Round33_TeamEntry_Partial.xlsx updates TC-NAMCONV-175–178 with Team Smartphone entry evidence from P-20261205-01/03/04 and removes only the entry-availability uncertainty; other behavior stays scoped and cases Not Run/Need Verification. Validator 1,586 cases, 106 group rows, 39/39 checks, 1,412 Need Verification. Artifact Tool round-trip lost merged group rows and failed validation (discarded); project Excel COM revision produced the verified intermediate. This is NOT a complete semantic review or publishable workbook. P-09, P-11–13, P-15–16, P-20–23 and P-20261205-02/05 plus the remaining matrix and full semantic review remain outstanding.


## Continuation P-NAM-20261205-06

Project 29217 New Geofence under Unique Map On: same-type AI_QA_TEST_NAM_1204_GF1 disabled Next after validation with no visible message; distinct AI_QA_TEST_NAM_1205_PROJECT_UNIQUE created Geofence 57711 and reread after reload. KEPT with 57706–57710. Unique Map restored Off and full Naming baseline reread after reload; Project Map Elements search remained empty, audit residue expected. Pack, questions, ledger updated; Round33 partial, full matrix and semantic review unfinished.


## Partial workbook update after Project Geofence probe

Latest working draft Reports/SpecPacks/NAMCONV_Claude/Naming_Convention_Test_Cases_NAMCONV_Round34_ProjectGeofence_Partial.xlsx revises TC-NAMCONV-385/386 with P-20261205-06, preserves Not Run and keeps feedback Q open. Project COM validator: 1,586 cases, 106 group rows, 39/39 checks, 1,412 Need Verification; ID sequences and 1,586 execution lines match Round33. Not complete or published; remaining probes, evidence application and full semantic review remain outstanding.


## Partial Project Geofence family revision

Latest working draft Reports/SpecPacks/NAMCONV_Claude/Naming_Convention_Test_Cases_NAMCONV_Round35_ProjectGeofenceFamily_Partial.xlsx revises 13 additional Project Geofence Create cases in 381–396 (excluding already handled 385, 386, 388): geometry precedes the name dialog, scoped Project entry is explicit, P-20261205-06 is cited only as entry/unique-name evidence, feedback remains open, and fixtures are retained. 1,586 cases, 106 group rows, 39/39 structural checks, 1,412 Need Verification; all remain Not Run. Other types, entries, scenarios and full semantic review remain incomplete; do not publish.


## Continuation P-NAM-20261205-07

Project 29217 Geofence 57711 duplicate-name Edit under Unique Map On: Save enabled, no visible error, attempted text displayed until reload; after reload original AI_QA_TEST_NAM_1205_PROJECT_UNIQUE returned. Network and expected feedback unknown. Unique Map restored Off; complete original Naming baseline reread. All fixtures retained, audit not inspected. Pack and questions updated. Round35 remains partial; P-07 evidence not yet applied, remaining probes and full 1,586-case semantic review outstanding; do not publish.

## Partial Project Geofence edit revision

Latest working draft Reports/SpecPacks/NAMCONV_Claude/Naming_Convention_Test_Cases_NAMCONV_Round36_ProjectGeofenceEdit_Partial.xlsx revises TC-NAMCONV-641–644 for the Project Geofence edit entry, applies P-20261205-07 and P-20261204-19 with their limits, keeps feedback Q-018 open, and restores names and settings while retaining fixtures. Structural validator: 1,586 cases, 106 group rows, 39/39 checks, 1,412 Need Verification, Not Run. Other reference types, locations, probe matrix and full semantic review remain incomplete; do not publish.

## Continuation P-NAM-20261205-08

Main Map toolbar rectangular Geofence Create under Unique Map On: after Tab, same-type duplicate showed "The Name is already in use." and disabled Next; unique replacement created Geofence 57712 AI_QA_TEST_NAM_1205_MAIN_UNIQUE in AI_QA_TEST_DEVSET_DEST_20261126, reread in Manage list after reload. Retained. Unique Map restored Off, full Naming baseline reread; Manage Map Elements search empty after reload. Original pre-P-09 extent unknown; no deliberate pan/zoom. Pack, questions, ledger updated; evidence not yet applied to workbook. Round36 partial, probe matrix and full semantic review unfinished; do not publish.

## Partial Main Map Geofence revision

Latest working draft Reports/SpecPacks/NAMCONV_Claude/Naming_Convention_Test_Cases_NAMCONV_Round37_MainMapGeofence_Partial.xlsx revises TC-NAMCONV-513–515: right-click remains the required entry, P-20261204-10 and toolbar P-20261205-08 are accurately distinguished, no right-click On result is inferred, and fixtures are retained. Structural validator 1,586 cases, 106 group rows, 39/39 checks, 1,412 Need Verification; cases remain Not Run. Probe matrix, remaining evidence application and full semantic review remain incomplete; do not publish.

## Partial Bulk Smartphone revision

Latest working draft Reports/SpecPacks/NAMCONV_Claude/Naming_Convention_Test_Cases_NAMCONV_Round38_BulkSmartphone_Partial.xlsx revises TC-NAMCONV-1466/1467 with P-20261204-16/17, distinguishing the disabled Save attempt from the completed Rename Off move and retaining fixtures. Structural validator: 1,586 cases, 106 group rows, 39/39 checks, 1,412 Need Verification; all Not Run. Probe matrix, evidence application and full semantic review remain incomplete; do not publish.

## Subsite fixture lookup 2026-12-05

Manage > Subsites search AI_QA_TEST_ returned no results under the then-current list/filter state; this does not establish absence of all synthetic Subsites. Original search Blank Subsite restored and reread after reload. No record or setting changed. Subsite probe remains open; find a safe fixture without altering non-synthetic data or falsely concluding the entry is unavailable.

## Partial Control Panel revision

Latest working draft Reports/SpecPacks/NAMCONV_Claude/Naming_Convention_Test_Cases_NAMCONV_Round39_ControlPanel_Partial.xlsx revises TC-NAMCONV-063 with executable setup and restoration and records the separate, inconclusive P-20261204-21 same-type count observation without claiming completeness. 1,586 cases, 106 group rows, 39/39 structural checks, 1,412 Need Verification; all Not Run. Probe matrix and full semantic review remain incomplete; do not publish.

## Partial map list/search revision

Latest working draft Reports/SpecPacks/NAMCONV_Claude/Naming_Convention_Test_Cases_NAMCONV_Round40_MapList_Partial.xlsx revises TC-NAMCONV-945–948 with explicit Geofence subject/POI reference, Manage versus Project scope, concrete list/search and restoration steps, and notes exact limits of P-20261204-18/19/23 and P-20261205-07. Q-033 remains open; no cross-type observation is claimed. Structural validator 1,586 cases, 106 group rows, 39/39 checks, 1,412 Need Verification; all Not Run. Probe matrix, remaining evidence application and full semantic review remain incomplete; do not publish.

## Continuation P-NAM-20261205-09

Created and retained Site 28658 AI_QA_TEST_NAM_1205_SITE, Subsite 40529 AI_QA_TEST_NAM_1205_SUBSITE and Geofence 57713 AI_QA_TEST_NAM_1204_GF1. Subsite Geofence Create under Unique Off accepted a same-type name held in a different Project; preselected Subsite Access and reread new ID/name/access after reload. Same-Subsite duplicate and Unique On not yet probed. No settings changed. Site search Blank Site 3 and Subsite search Blank Subsite restored; Subsite Map Elements search empty. Pack, questions and ledger updated; audit not inspected. Round40 partial and P-09 evidence not yet applied; do not publish.

## Continuation P-NAM-20261205-10

Subsite 40529 Geofence Create under Unique Map On: same-type 57713 name disabled Next, red outline, no readable error after Tab/validation; unique replacement saved as 57714 AI_QA_TEST_NAM_1205_SUB_UNIQUE, both Geofence IDs and names reread after reload. Retained. Unique Map restored Off by Save/reload; all Naming baseline reread. Subsite Map Elements search empty, audit not inspected. Pack, questions and ledger updated; Round40 partial and P-09/10 evidence not yet applied; probe matrix and full semantic review incomplete.

## Partial Subsite Geofence revision

Latest working draft Reports/SpecPacks/NAMCONV_Claude/Naming_Convention_Test_Cases_NAMCONV_Round41_SubsiteGeofence_Partial.xlsx revises TC-NAMCONV-449–452 with P-20261205-09/10, distinguishing cross-scope Unique Off from same-Subsite Unique On, and keeps Q-018 feedback open. Initial sequential step numbering failure corrected and revalidated: 1,586 cases, 106 group rows, 39/39 checks, 1,412 Need Verification; all Not Run. Remaining probes, evidence application and full semantic review remain incomplete; do not publish.

## Continuation P-NAM-20261205-11

Subsite Geofence 57714 Edit under Unique Off saved 57713 same-type name; both IDs simultaneously listed with that name in Subsite after reload of subject. Restored 57714 name AI_QA_TEST_NAM_1205_SUB_UNIQUE via Save/reload; fixtures retained, search empty, no settings changed, audit not inspected. Pack, questions and ledger updated; Round41 remains partial, P-11 evidence not applied; Unique On edit and full review remain outstanding.

## Continuation P-NAM-20261205-12

Subsite Geofence 57714 duplicate-name Edit under Unique On: Save enabled without visible error, original AI_QA_TEST_NAM_1205_SUB_UNIQUE returned after reload; network and intended feedback unknown. Unique Map restored Off, all Naming baseline reread; records retained, no search changed, audit not inspected. Pack, questions and ledger updated; Round41 partial, P-11/12 evidence unapplied, remaining probes and full semantic review incomplete.

## Partial Subsite Geofence edit revision

Latest working draft Reports/SpecPacks/NAMCONV_Claude/Naming_Convention_Test_Cases_NAMCONV_Round42_SubsiteEdit_Partial.xlsx revises TC-NAMCONV-705–708 using P-20261205-11/12 with exact scope and unanswered feedback, preserving fixture and setting restoration. Structural validator 1,586 cases, 106 group rows, 39/39 checks, 1,412 Need Verification; all Not Run. Remaining probe matrix, evidence application and full semantic review remain incomplete; do not publish.

## Partial Subsite Geofence create family revision

Latest working draft Reports/SpecPacks/NAMCONV_Claude/Naming_Convention_Test_Cases_NAMCONV_Round43_SubsiteFamily_Partial.xlsx revises 12 additional Subsite Geofence Create cases with geometry-first navigation, reference-specific setup and P-20261205-09/10 scope limits; cross-type combinations are not claimed observed. Structural validator 1,586 cases, 106 group rows, 39/39 checks, 1,412 Need Verification; all Not Run. Remaining matrix and full semantic review remain incomplete; do not publish.

## Continuation P-NAM-20261205-13

Subsite 40529 same-type duplicate Geofence Create under Unique Off: first geometry invalid, cancelled; second accepted and created 57715 AI_QA_TEST_NAM_1204_GF1, same name as 57713 in same Subsite, both IDs reread after reload. Retained all fixtures, Subsite list search empty, no settings changed, audit not inspected. Pack, questions and ledger updated; Round43 partial, this evidence not yet applied, remaining probes and full semantic review incomplete.

## Partial same-Subsite duplicate revision

Latest working draft Reports/SpecPacks/NAMCONV_Claude/Naming_Convention_Test_Cases_NAMCONV_Round44_SubsiteDuplicate_Partial.xlsx adds P-20261205-13 direct evidence to TC-NAMCONV-452, keeping it Not Run. Structural validator 1,586 cases, 106 group rows, 39/39 checks, 1,412 Need Verification. Remaining probes, evidence application and full semantic review are incomplete; do not publish.

## Partial Subsite Geofence edit family revision

Latest working draft Reports/SpecPacks/NAMCONV_Claude/Naming_Convention_Test_Cases_NAMCONV_Round45_SubsiteEditFamily_Partial.xlsx revises 12 additional Subsite Geofence Edit cases, with reference-specific setup, direct-entry steps, restoration and P-20261205-11/12 scope limitations. Structural validator 1,586 cases, 106 group rows, 39/39 checks, 1,412 Need Verification; all Not Run. Remaining probes, evidence application and full semantic review remain incomplete; do not publish.

## Round45 comparison against baseline

Read-only workbook comparison confirms all 1,586 ordered case IDs match Round32 exactly and all 1,586 latest Note cells contain Execution: Not Run. This structural comparison is not a semantic review and does not make Round45 publishable.

## Partial Project Geofence edit family revision

Latest working draft Reports/SpecPacks/NAMCONV_Claude/Naming_Convention_Test_Cases_NAMCONV_Round46_ProjectEditFamily_Partial.xlsx revises 12 additional Project Geofence Edit cases with reference-specific setup and P-20261204-19/P-20261205-07 scope limitations. Structural validator 1,586 cases, 106 group rows, 39/39 checks, 1,412 Need Verification; all Not Run. Remaining probes, evidence application and full semantic review remain incomplete; do not publish.

## Partial Project Smartphone edit revision

Latest working draft Reports/SpecPacks/NAMCONV_Claude/Naming_Convention_Test_Cases_NAMCONV_Round47_ProjectSmartphone_Partial.xlsx revises TC-NAMCONV-191–194 using P-20261204-11 for the observed Project Smartphone edit entry only, retains CLAR-039 as design basis and keeps wording unresolved. Structural validator 1,586 cases, 106 group rows, 39/39 checks, 1,412 Need Verification; all Not Run. Remaining probes, evidence application and full semantic review remain incomplete; do not publish.

## Continuation handoff — 2026-12-05

Latest partial workbook is Reports/SpecPacks/NAMCONV_Claude/Naming_Convention_Test_Cases_NAMCONV_Round47_ProjectSmartphone_Partial.xlsx; 39/39 structural checks, 1,586 cases and 106 group rows, 1,412 Need Verification. Read-only comparison with Round32 confirmed all 1,586 ordered IDs unchanged and all 1,586 Notes contain Execution: Not Run. This does not establish semantic correctness or completion. Do not publish until every case is semantically reviewed and remaining probes are addressed.

Current fixture state: Smartphone 143662 Active at AI_QA_TEST_ROUTE_DEFAULTS_20261119, name AI_QA_TEST_DEVSET_DEST_20261126_Smartphone; 143709/143710 also there. Geofences 57706–57710 retain AI_QA_TEST_NAM_1204_GF1; 57711 AI_QA_TEST_NAM_1205_PROJECT_UNIQUE, 57712 AI_QA_TEST_NAM_1205_MAIN_UNIQUE, 57713 and 57715 AI_QA_TEST_NAM_1204_GF1 under Subsite 40529, 57714 AI_QA_TEST_NAM_1205_SUB_UNIQUE. Synthetic Site 28658 AI_QA_TEST_NAM_1205_SITE and Subsite 40529 AI_QA_TEST_NAM_1205_SUBSITE retained. No item deleted. Audit residue expected, not inspected. Before further testing reread build, relevant live bug states, Chrome connection and mutable fixture state.

Last confirmed Naming baseline after P-12: Unique Device On, Rename On, Parts Project/Subsite / Model / Not Used, preview Project/Subsite_Model, Unique Map Off. Site list remembered search Blank Site 3, Subsite list Blank Subsite, Subsite Map Elements search empty; Project Map Elements search empty, Team Devices AI_QA_TEST_R49_TRACKER_1203, Manage Devices AI_QA_TEST_NAM20_CAMERA, Dashboard list Vu Dashboard 1223. Main Map pre-P-09 extent unknown. Do not claim it was restored. Observe and restore any changed shared settings and remembered views by Save/reload.

P-NAM-20261205-01 through 13 recorded in Naming_Convention_SpecPack.md and NAMCONV_Open_Questions.md; continue against exact original matrix, distinguishing direct observations from representative derivations and preserving case Not Run. Workbook edits in R33–R47 cover only selected families, not all 1,586. Other evidence and remaining device Move combinations, bulk modes, entry points, downstream, permissions and full semantic review remain. Main Map toolbar P-08 and right-click P-10 are distinct. For a remaining right-click hover scenario, user intervention may be required; do not assume the user has selected it. Restricted role testing may require QA lead assignment/sign-in. Existing active bug scenarios must be rechecked before testing. No ADO/email writes or notifications.

F:/Claude/Reports/SpecPacks/NAMCONV_Claude/NAMCONV_Probe_and_Workbook_Plan_20261204.md and Round32 source workbook are pre-existing untracked files in this checkout; retain them. Workspace/QA_Build_Version.md and Workspace/Test_Data_Ledger.md have local changes including this work and unrelated edits; they were deliberately not staged wholesale. Other unrelated dirty/untracked files exist; stage only task-specific work. Completed batches through Round47 were committed and pushed, latest commit subject before this handoff: Revise project smartphone edit cases. Use local Chrome extension only; no browser/environment switch.
## Continuation P-NAM-20261205-14

Build 5.0.0.1251 confirmed in Avatar > About. The ADO Work Items list showed bugs 164073, 164112, 164125 and 164126 New; avoid their exact scenarios. Created and kept Active Smartphone 144112 `AI_QA_TEST_NAM_1205_SUB_PHONE` in Subsite 40529, Fixed Asset ID `AI_QA_TEST_NAM_1205_SUB_FAID`. Subsite Devices > name > Overview > Device Details allowed a unique edit to `AI_QA_TEST_NAM_1205_SUB_EDIT`, saved and reread after reload; restored original name with Save and reread after reload and in list. Subsite Devices search was empty and Map Elements tab and empty search restored. No Naming setting changed or reread in this probe; audit residue expected, not inspected. P-14 recorded in Spec Pack, questions and ledger, not yet applied to workbook. Round47 remains partial, 1,586-case semantic review and remaining plan probes unfinished; do not publish. Original Main Map extent remains unknown.
## Continuation P-NAM-20261205-15

Naming baseline reread: Unique Device On, Rename On, Parts Project/Subsite / Model / Not Used, preview Project/Subsite_Model, Unique Map Off. Created and retained Active reference Smartphone 144113 `AI_QA_TEST_NAM_1205_SUB_REF` with Fixed Asset ID `AI_QA_TEST_NAM_1205_SUB_REF_FAID` in Subsite 40529. Subject 144112 duplicate edit through Subsite Device Details showed red field, disabled Save, no readable message in visible field area; cancelled. Both IDs and distinct original names reread Active after list reload. No settings changed; searches empty, original Map Elements tab restored. Audit residue expected, not inspected. P-15 added to pack, questions and ledger; neither P-14 nor P-15 applied to Round47. Remaining probes and 1,586-case semantic review unfinished; do not publish.
## Partial Subsite Smartphone workbook revision

Latest working draft `Reports/SpecPacks/NAMCONV_Claude/Naming_Convention_Test_Cases_NAMCONV_Round48_SubsiteSmartphone_Partial.xlsx` revises TC-NAMCONV-159–162 using P-20261205-14/15 with precise scope, CLAR-039 and open feedback, retains fixtures, and restores settings and search. Validator: 1,586 cases, 106 group rows, 39/39 checks, 1,412 Need Verification; dump comparison confirms all 1,586 ordered IDs match Round47 and each case has `Execution: Not Run`. This is a partial draft, not a semantic review of the full suite; remaining plan probes, evidence application and review remain outstanding. Do not publish.
## Continuation P-NAM-20261205-16

On build 5.0.0.1251, saved Unique Device Off and reread. Subject Smartphone 144112 was saved to reference 144113 name through Subsite Device Details; after reload the Subsite Devices list displayed both IDs Active simultaneously with `AI_QA_TEST_NAM_1205_SUB_REF`. Subject restored to `AI_QA_TEST_NAM_1205_SUB_PHONE` by Save/reload and reread. Unique Device On restored by Save/reload and all original Naming values reread: Rename On, Parts Project/Subsite / Model / Not Used, preview Project/Subsite_Model, Unique Map Off. Both retained, Subsite searches empty and Map Elements tab restored; audit residue expected, not inspected. P-16 recorded in pack, questions and ledger but not yet applied to Round48. Remaining probes and entire semantic review unfinished; do not publish.
## Partial Subsite Unique Off workbook revision

Latest working draft `Reports/SpecPacks/NAMCONV_Claude/Naming_Convention_Test_Cases_NAMCONV_Round49_SubsiteOff_Partial.xlsx` cites P-20261205-16 in TC-NAMCONV-162 with the observed Smartphone/Subsite/Unique Off scope. Validator 39/39, 1,586 cases, 106 group rows, 1,412 Need Verification; all ordered IDs match Round48 and all 1,586 cases have Execution: Not Run. This remains partial; original matrix and full semantic review remain unfinished. Do not publish.
## Partial Subsite derived device family

Latest working draft `Reports/SpecPacks/NAMCONV_Claude/Naming_Convention_Test_Cases_NAMCONV_Round50_SubsiteDerived_Partial.xlsx` revises 12 Subsite Camera, Smartwatch and Tracker edit cases TC-NAMCONV-155–158 and 163–170 using representative Smartphone evidence with the QA lead derivation explicitly labeled. Type-specific entry, edit and wording remain unverified; all cases remain Not Run. Validator 39/39, 1,586 cases, 106 group rows, 1,412 Need Verification; ordered IDs match Round49, all 1,586 cases retain Execution: Not Run. This is partial, not whole-suite semantic review; remaining matrix and evidence application unfinished. Do not publish.
## Continuation P-NAM-20261205-17

Site 28658 Devices exposed Active Smartphones 144112 and 144113 from Subsite 40529. Smartphone 144112 opened via Site Devices > Overview > Device Details; unique `AI_QA_TEST_NAM_1205_SITE_EDIT` saved and reread after reload; original `AI_QA_TEST_NAM_1205_SUB_PHONE` restored by Save/reload and reread. No Naming settings changed; Manage Sites search `Blank Site 3` restored/reread, Site Devices and Subsite Map Elements searches empty, original Map Elements tab restored. Both fixtures retained; audit residue expected, not inspected. P-17 recorded in pack/questions/ledger but not yet applied to Round50; original matrix and full 1,586-case semantic review unfinished. Do not publish.
## Partial Site device family revision

Latest working draft `Reports/SpecPacks/NAMCONV_Claude/Naming_Convention_Test_Cases_NAMCONV_Round51_SiteDevice_Partial.xlsx` revises TC-NAMCONV-139–154 with P-20261205-17 scoped to the Smartphone Site entry and unique edit. Other device types are labeled representative derivations and retain entry/edit uncertainty; duplicate, Unique Off and role behavior are not asserted as observed. Validator 39/39, 1,586 cases, 106 group rows, 1,412 Need Verification; ordered IDs match Round50 and all 1,586 cases retain Execution: Not Run. The original probe matrix and whole-suite semantic review remain unfinished; do not publish.
## Partial Team and Project derived device revision

Latest working draft `Reports/SpecPacks/NAMCONV_Claude/Naming_Convention_Test_Cases_NAMCONV_Round52_ScopedDerived_Partial.xlsx` revises 24 Team and Project Camera/Smartwatch/Tracker edit cases TC-NAMCONV-171–174, 179–190 and 195–202, explicitly labeling Smartphone-derived evidence and retaining type-specific entry/edit/feedback uncertainty. Validator 39/39, 1,586 cases, 106 group rows, 1,412 Need Verification; ordered IDs match Round51 and all cases retain Execution: Not Run. The original plan and whole-suite semantic review remain incomplete; do not publish.
## Continuation P-NAM-20261205-18

On build 5.0.0.1251, Site Devices > Smartphone 144112 duplicate edit matching Active 144113 under previously restored Unique Device On showed red field and disabled Save; no readable message in visible field area. Cancelled, then reread both Active IDs and distinct original names after list reload. No Naming setting or search changed; Site Devices and Subsite Map Elements searches empty and original Map Elements tab restored. Both fixtures retained. P-18 recorded in pack, questions and ledger but not yet applied to Round52. Original plan and 1,586-case semantic review remain unfinished; do not publish.
## Partial Site duplicate workbook revision

Latest working draft `Reports/SpecPacks/NAMCONV_Claude/Naming_Convention_Test_Cases_NAMCONV_Round53_SiteDuplicate_Partial.xlsx` cites P-20261205-18 in TC-NAMCONV-144 while keeping required feedback open. Validator 39/39, 1,586 cases, 106 group rows, 1,412 Need Verification; ordered IDs match Round52 and all cases retain Execution: Not Run. Original matrix and full semantic review are unfinished; do not publish.
## Partial settings review and revision

Latest working draft `Reports/SpecPacks/NAMCONV_Claude/Naming_Convention_Test_Cases_NAMCONV_Round54_Settings_Partial.xlsx` revises TC-NAMCONV-024–026 with explicit ordered actions, original-value recording, restoration via Save/reload/reread and audit residue. TC-025 avoids the exact active bug 164125 condition when restoring Parts and uniqueness switches; recheck its state before execution. The heuristic review scan of 1,586 cases is in `Workspace/namconv_round53_scan.md` and is not a semantic review: its Cancel-only flag for TC-026 is a false positive because Cancel is the intended operation; its missing-role hints overlook TC-065, 105–106 and 299–300 and require further manual coverage review. Validator 39/39, 1,586 cases, 106 group rows, 1,412 Need Verification; ordered IDs match Round53 and every case retains Execution: Not Run. Remaining plan and whole-suite semantic review incomplete; do not publish.
## Partial settings review continuation

Latest working draft `Reports/SpecPacks/NAMCONV_Claude/Naming_Convention_Test_Cases_NAMCONV_Round55_Settings_Partial.xlsx` revises TC-NAMCONV-021–023 and 027–030 with explicit actions, controlled setup, Save/reload/reread restoration and active-bug exclusion for 164125. The server-failure case stays unresolved without an approved isolated failure mechanism. Validator 39/39, 1,586 cases, 106 group rows, 1,412 Need Verification; ordered IDs match Round54 and all cases retain Execution: Not Run. Original probe plan and full semantic review are still incomplete; do not publish.
## Partial Audit case revision

Latest working draft `Reports/SpecPacks/NAMCONV_Claude/Naming_Convention_Test_Cases_NAMCONV_Round56_Audit_Partial.xlsx` revises TC-NAMCONV-031–033 with explicit setting and Audit filter restoration, observed old/new audit values and an exclusion for exact bug 164127 while New/Active. ADO Work Items list showed 164127 New on 2026-12-05; recheck before execution. Validator 39/39, 1,586 cases, 106 group rows, 1,412 Need Verification; ordered IDs match Round55 and all cases remain Not Run. Original plan and full semantic review remain incomplete; do not publish.
## Partial uniqueness case revision

Latest working draft `Reports/SpecPacks/NAMCONV_Claude/Naming_Convention_Test_Cases_NAMCONV_Round57_Unique_Partial.xlsx` revises TC-NAMCONV-034–040 with explicit fixtures, steps, retained data and setting/search restoration; TC-034 is correctly described as same-type rather than cross-type. Type-specific message wording remains Q-013. Validator 39/39, 1,586 cases, 106 group rows, 1,417 Need Verification; ordered IDs match Round56 and all cases retain Execution: Not Run. Original plan, remaining evidence application and full semantic review are incomplete; do not publish.
## Partial Move preview revision

Latest working draft `Reports/SpecPacks/NAMCONV_Claude/Naming_Convention_Test_Cases_NAMCONV_Round58_Move_Partial.xlsx` revises TC-NAMCONV-045–048 with scoped Smartphone fixtures, explicit no-archive wizard steps, cancellation, setting/search restoration and observed-versus-derived evidence. TC-048 excludes the active 164112 archive scenario. Validator 39/39, 1,586 cases, 106 group rows, 1,418 Need Verification; ordered IDs match Round57 and all cases retain Execution: Not Run. Original probe plan and full semantic review remain incomplete; do not publish.
## Partial open Move and uniqueness cases

Latest working draft `Reports/SpecPacks/NAMCONV_Claude/Naming_Convention_Test_Cases_NAMCONV_Round59_OpenCases_Partial.xlsx` revises TC-NAMCONV-041, 042 and 049–051 with explicit actions, unresolved expectations, fixture retention, restoration and relevant active-bug exclusions. Validator 39/39, 1,586 cases, 106 group rows, 1,418 Need Verification; ordered IDs match Round58 and all cases retain Execution: Not Run. The original plan, remaining evidence application and full semantic review are incomplete; do not publish.
## Partial saved Move revision and handoff

Latest working draft `Reports/SpecPacks/NAMCONV_Claude/Naming_Convention_Test_Cases_NAMCONV_Round60_MoveSave_Partial.xlsx` revises TC-NAMCONV-043–044 with explicit no-archive Move, saved name/persistence, fixture restoration and NOT TESTED if Save is disabled. Validator 39/39, 1,586 cases, 106 group rows, 1,418 Need Verification; ordered IDs match Round59 and all cases retain Execution: Not Run. This is not a full semantic review; remaining original probe matrix, evidence application and case-by-case review remain unfinished. Do not publish. No ADO/email writes were made.

This continuation retained Smartphones 144112 `AI_QA_TEST_NAM_1205_SUB_PHONE` and 144113 `AI_QA_TEST_NAM_1205_SUB_REF` Active in Subsite 40529. P-14 through P-18 were recorded; names were restored and reread. P-16 restored all Naming values via Save/reload: Unique Device On, Rename On, Parts Project/Subsite / Model / Not Used, preview Project/Subsite_Model, Unique Map Off. Site search `Blank Site 3` was restored and reread; Site Devices and Subsite Map Elements searches were empty, and original Subsite Map Elements tab restored. Original Main Map extent predates this continuation and is unknown. Audit residue expected, not inspected. Workspace/Test_Data_Ledger.md and QA_Build_Version.md contain this work alongside pre-existing unrelated edits and remain unstaged; do not stage wholesale. Prior untracked plan and workbooks remain retained. Check live build, bug states and fixture state again before future probes.

## Continuation — 2026-12-05 read-only intake

QA Chrome extension connected. The prior QA tab was owned by another Codex session; a temporary tab in the same Chrome profile and QA environment confirmed the username ntranhoang.vu@gmail.com and Avatar > About build 5.0.0.1251, then was closed. ADO MCP batch timed out after 20 seconds. A temporary signed-in ADO Work Items tab showed 164112, 164125, 164126, 164127 and 164128 New; 164073 was not verified in this check. The ADO tab was closed. Do not reproduce exact New/Active bug scenarios. No fixture, setting, remembered filter, workbook or ADO item was changed. Fixture state and relevant remaining bug states must still be checked before probing. Latest workbook remains Round60_MoveSave_Partial; original probe matrix, evidence application and case-by-case semantic review of all 1,586 cases remain incomplete. Do not publish. The five-hour usage window was 5% used at last check; stop threshold is 95% used.

## Continuation — 2026-12-05 focused intake and review

About reread build 5.0.0.1251. ADO bug 164073 was read directly and is New (bulk Move with Archive); do not reproduce that exact scenario. Manage Devices search for Smartphone 144112 showed Active, original name AI_QA_TEST_NAM_1205_SUB_PHONE and Subsite AI_QA_TEST_NAM_1205_SUBSITE; search restored AI_QA_TEST_NAM20_CAMERA and reread after reload, page size 25 when loaded. No fixture or setting changed and no new behavioral probe was executed. Focused semantic review of TC-NAMCONV-052–059 recorded in Reports/SpecPacks/NAMCONV_Claude/NAMCONV_Round60_Semantic_052_059.md; findings are not workbook fixes or complete suite review. Round60 remains latest draft. Remaining plan matrix, all-case review, evidence application and final verification remain outstanding; do not publish.
