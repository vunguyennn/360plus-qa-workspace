# NAMCONV resume checkpoint and remaining work

2026-12-05 ICT. Status: PARTIAL. This checkpoint reconciles the previous probe sessions, later workbook pilots and enhanced plan. It uses saved evidence and local artifacts.


## Continuation: Manage Move provenance

2026-12-05 ICT. Corrected scoped provenance in 80 Manage single Move without Archive cases in TC-961–1120: 76 broad `Observed in source` labels became `Documented + QA derived`; four existing Need Verification flags and all other status flags remain. P-NAM13-1 preview and P-NAM13-3 post-Save list are explicitly distinguished from exact scenario and independent reload. The no-archive destination lookup uses original ID where the previous step allowed a new archived ID. Expected results, archive rows and Q-023 were not changed. No UI or case execution.

Current workbook: `Reports/SpecPacks/NAMCONV_Claude/Naming_Convention_Test_Cases_NAMCONV_ManageMove_Provenance_Partial.xlsx`, SHA-256 `6E76879D59C7EAFF3F8F130477DB6C40DD441AB7537223044A1FCDD1F7B6AEB2`. Patch `NAMCONV_ManageMove_NoArchive_Provenance_20261205_revisions.txt`; evidence `NAMCONV_ManageMove_Provenance_20261205.md`. Verified 80 target rows only, Steps/Note only; unchanged ordered 1,586 IDs, all Not Run, same verification flags, 39/39 structural checks, 106 groups, 173 smoke, 1,283 Need Verification. Partial; do not publish. Usage before write: 41% used 5-hour and 47% weekly.

Remaining work: all lanes in the backlog below remain open. Map 749–940 design pass still has Q-031, 48 Q-018; Manage 961–1120 has this provenance pass only, not full semantic or scenario review. Main Map/Dashboard Move and other matrix branches, BA/role/failure dependencies, complete suite review, restore and release remain open. No new fixture cleanup; historical Map extent remains unknown.

**Next action:** Use current ManageMove Provenance workbook. Inspect Main Map/Dashboard Move cases 1121–1440, preserving entry Q-028/Q-029 and archive Q-023; compare each exact setting/Part/mode to representative Smartphone evidence. Reconcile generic steps, source labels and no-archive ID assertions without claiming preview is a persisted Move. Recheck live build, relevant bug states and fixtures before any new UI action.
## Continuation: Main Map Edit design pass

2026-12-05 ICT. Updated TC-749–940 by entry: 64 Main Map edit mode, 64 popup Edit, 64 Control Panel Edit Details. R3/R4/R16 define expected uniqueness; no specific editor is established by P-19 toolbar or P-21 tree observation. Every case retains Q-031 and Need Verification; 48 Unique On duplicate cases additionally retain Q-018. Explicit subject/reference/unused replacement, guarded entry, Save/reload and restore/retain were added. No test run or UI/data change in this batch.

Current workbook: `Reports/SpecPacks/NAMCONV_Claude/Naming_Convention_Test_Cases_NAMCONV_MainMapEdit_Partial.xlsx`, SHA-256 `DCCD57E8186BDF0DBE4D6C50FD1845FA71F5CFFC2923B5D107C2915D2AB3ED76`. Patch `NAMCONV_MainMapEdit_Semantic_20261205_revisions.txt`, evidence `NAMCONV_MainMapEdit_Evidence_20261205.md`. Verified exactly 192 changed rows 749–940, ordered 1,586 IDs unchanged and all Not Run, 192 Q-031/restore/Need Verification, 48 Q-018; 39/39 checks, 106 groups, 173 smoke, 1,283 Need Verification. Partial; do not publish. Usage before workbook write: 37% used 5-hour, 46% weekly.

Remaining work: all backlog lanes below remain open, including Q-031 actual entry and Q-018; 557–940 have scoped evidence/design passes but actual entries, fixture preparation and broad semantic coverage still need disposition. Main Map historical extent remains unknown. No new data cleanup from this offline batch.

**Next action:** From the MainMapEdit Partial workbook, inspect Main Map/Dashboard Smartphone Move representative evidence and the still-open TC-961–1440 entry/mode/Part combinations. Separate entry seen, preview and persisted Move; use Manage/Project/Team observations only as scoped shared-rule design, and preserve Q-027/Q-030, Archive, collision and fixture dependencies. Verify live build, relevant bug states and fixtures before any new UI action.
## Main Map toolbar observation

2026-12-05 approximately 21:59–22:00 ICT, QA build 5.0.0.1251: temporary Chrome tab opened Main Map and exposed toolbar Edit mode. Clicked twice; active state and editor on an actual item were not established. No data/settings changed, no case executed; closed the temporary tab. Map initially appeared world scale while loading and then local extent without deliberate pan/zoom; historical pre-P-09 extent remains unknown, do not claim restoration. Spec Pack P-NAM-20261205-19 records this scoped observation. Q-031 remains open for actual item edit, popup and Control Panel. Current workbook and Next action remain below; before testing recheck relevant bug states and fixture.

## Volatile checks after case passes

2026-12-05 approximately 21:56–21:58 ICT: Chrome extension connected, temporary QA tab opened and closed; Avatar > About showed 5.0.0.1251, logged in Workspace/QA_Build_Version.md. Temporary ADO tab showed 164128 New, exact scope Manage > Map Elements > POI Details duplicate rename; it was closed. ADO MCP batch timed out; 164073, 164112 and 164125–164127 were not rechecked in this continuation. No testing, fixture, shared setting or ADO modification. Before any future probe verify all relevant bug exclusions and fixture state. Current workbook and Next action remain in the section immediately below.

## Continuation: Manage/Project Edit evidence and case pass

2026-12-05 ICT. Applied separate Manage P-20261204-07/18 and Project P-20261204-19/P-20261205-07 representative keys to TC-557–684, preserving subject/reference and exact entry. Names, access scope, Save/reload and restore/retain steps are explicit. R3/R4/R16 define cross-type behavior; direct observation used a Geofence reference. Ninety-six cases have documented + QA-derived expectations; 32 Unique On duplicate cases retain Q-018/Need Verification and require a live exact-bug scope check. No case executed and no UI, fixture, setting or ADO changed.

Current working workbook: `Reports/SpecPacks/NAMCONV_Claude/Naming_Convention_Test_Cases_NAMCONV_ManageProjectEdit_Reviewed_Partial.xlsx`, SHA-256 `3BDAAE904FA71621793BFC47849EB5BB724A838F6365CE7E5295CE793FF8D7F0`. Revisions `NAMCONV_ManageProjectEdit_Semantic_20261205_revisions.txt`, evidence `NAMCONV_ManageProjectEdit_Evidence_20261205.md`. Verified 128 changed rows exactly 557–684, ordered 1,586 IDs unchanged and Not Run, 128 fixtures/restore/entry checks, 32 Q-018 expected results, 39/39 structure checks, 106 groups, 173 smoke, 1,283 Need Verification. This remains a partial candidate, not a release.

Remaining work: all lanes in the backlog table still apply except evidence and case passes 557–748; 48 Unique On duplicate cases across those rows retain Q-018, and fixture/access preparation is pending. Review other Map entries, all other coverage and full suite semantic completeness. Historical fixtures and unknown Main Map extent remain as recorded below. Usage before this batch: 22% used in 5-hour, 44% used weekly.

**Next action:** From the current workbook inspect TC-749–940 by entry (Main Map edit mode, popup and Control Panel) and compare to available evidence; do not transfer Manage/Project/Subsite entry observations across entry points. Apply R3/R4/R16 expected behavior while preserving explicit entry availability, fixture and Q-018 dependencies. Then continue Main Map/Dashboard Smartphone Move; before UI recheck usage, Chrome, live build, relevant bugs and fixture state.
## Continuation: Subsite Edit semantic pass

2026-12-05 ICT. Reviewed TC-685–748 against each subject, reference and Unique/name variant; revised concrete fixture names, same-Subsite setup, Save/reload and restore/retain steps. R3/R4/R16 and the approved shared flow supply expected behavior; P-11/12 stay scoped to same-type Geofence. Removed entry-only Q-031 from these shared-flow cases; access/fixture readiness remains to be checked during execution. Forty-eight cases are documented + QA derived; 16 Unique On duplicate cases retain Q-018/Need Verification and exact bug-scope check. No test executed; no UI, settings, fixture or ADO changed.

Current working workbook: `Reports/SpecPacks/NAMCONV_Claude/Naming_Convention_Test_Cases_NAMCONV_SubsiteEdit_Reviewed_Partial.xlsx`, SHA-256 `F70F547393F10D0E89824A3D0EF9849BA41851F2763DAE3510791DC8D0D250C1`. Revisions `NAMCONV_SubsiteEdit_Semantic_20261205_revisions.txt`; evidence and disposition in `NAMCONV_SubsiteEdit_Evidence_20261205.md`. Compared against previous workbook: only IDs 685–748 changed, all 1,586 IDs in order and Not Run; 64 explicit fixtures and restore steps, 16 Q-018 expected results. Validator 39/39, 106 groups, 173 smoke, 1,379 Need Verification. Partial, do not publish.

Remaining work: all backlog lanes in the table below apply except that Subsite 685–748 now have semantic dispositions above; 16 remain Q-018 dependent, and fixtures/access need preparation. Other Map Edit rows and all other work remain open. No new fixture cleanup. Historical retained fixtures and unknown Main Map extent remain as recorded below.

**Next action:** Use the Reviewed Partial workbook. Inspect saved evidence and equivalent Project/Manage Geofence Edit keys, then apply the shared flow to matching still-unreconciled rows in 557–684; preserve entry, type, collision and Q-018 scope. Continue Main Map Edit 749–940 only with its own entry evidence or explicit unresolved dependency; then Main Map/Dashboard Smartphone Move. Before UI recheck usage, Chrome, live build, relevant bugs and fixture state.
## Continuation: Subsite shared evidence batch

2026-12-05 ICT. Usage at batch start: 15% used 5-hour, 43% used weekly. Offline only: no UI, fixture, setting or ADO writes. Applied scoped evidence notes for Subsite Overview Edit TC-685–748, preserving subject/reference types, and replaced the entry-only Q-031 Expected qualifier in sibling cases where present with a shared-flow design qualifier. Keep actual access/fixture, cross-type collision and Q-018 feedback dependencies. Rows are NOT semantically signed off; other generic steps and cleanup need review. No cases executed.

Working workbook: `Reports/SpecPacks/NAMCONV_Claude/Naming_Convention_Test_Cases_NAMCONV_SubsiteEdit_Shared_Partial.xlsx`, SHA-256 `304983D3A8633C47CCEE7D9468A0B3D11EAA66EF2B24657D360885EC257EB8C9`. Patch and evidence map: `NAMCONV_SubsiteEdit_Shared_20261205_revisions.txt`, `NAMCONV_SubsiteEdit_Evidence_20261205.md` in the same directory. Verified 1,586 ordered IDs unchanged, all Not Run, 64 changed rows restricted to Expected/Note, 106 group rows, 173 planned smoke, 1,427 Need Verification, 39/39 structural checks. Do not publish.

Remaining work: all lanes in the table below still apply. The 685–748 evidence notes have been applied, but their semantic disposition and real dependencies remain open. Q-018/Q-031 summary rows were reconciled earlier; broader Spec Pack reconciliation remains open. No new fixture cleanup required. Historical retained fixtures and unknown Main Map extent remain as recorded below.

**Next action:** From this new workbook inspect TC-685–748 row-by-row for real fixture/access, Q-018, collision scope and cleanup prerequisites; correct inconsistent Q-031 entry-only flags without removing genuine exceptions, then apply equivalent saved evidence to remaining matching rows 557–940. Continue the Main Map/Dashboard Smartphone Move queue after this slice; before UI recheck usage, Chrome, build, relevant bug states and fixture state.
## Continuation: scoped reconciliation, 2026-12-05

Verified the pilot workbook SHA-256 remains 992F1598E532F3CA369B9073FDD658F8A664FC0FD8BD9F8C769BF02E5935D3E9. Read saved 705–710 and 704: P-20261205-11/12 directly cover same-Subsite Geofence subject/reference only; 704 and 709–716 use distinct reference types. The approved shared-component derivation must distinguish the subject-type reuse from cross-type collision scope. Workbook was not changed and no new IDs were semantically dispositioned in this continuation.

Reconciled Spec Pack S7 and the Q-018/Q-031 summary rows with the scoped Manage, Project and Subsite Geofence observations. Q-018 feedback intent and network cause remain open; Q-031 is partial, not fully answered. No UI, fixtures, settings or ADO changes. Last observed usage at start: 13% used in 5-hour window and 42% in weekly window; recheck before a sizeable workbook write.

Remaining work at close: all lanes in the table below remain open; the Q-018/Q-031 summary reconciliation above is complete only for these rows, not the broader Spec Pack/Questions reconciliation. Next action remains the Subsite Edit evidence-to-case patch, beginning with TC-704 and 705–716 and continuing matching 685–748; preserve reference type and actual cross-type prerequisites, then verify workbook before moving to Main Map/Dashboard. Do not publish the pilot.
## Continue here

- [Enhanced execution plan](../../Reports/SpecPacks/NAMCONV_Claude/NAMCONV_Enhanced_Execution_Plan_20261205.md) governs the next GPT-6.1 Terra session, including shared-component propagation, start/close backlog and the 3%-remaining usage stop.
- Working workbook: [Pilot MapFamily Partial](../../Reports/SpecPacks/NAMCONV_Claude/Naming_Convention_Test_Cases_NAMCONV_Pilot_MapFamily_Partial.xlsx), SHA-256 992F1598E532F3CA369B9073FDD658F8A664FC0FD8BD9F8C769BF02E5935D3E9. The [historical probe checkpoint](NAMCONV_PROBE_20261204.md) ends at Round60. Pilot commits 4e8cdf9 and dc5b4e7 supersede that workbook pointer. Resume from the pilot workbook or a later verified checkpoint.
- The existing workbook verification recorded 1,586 ordered IDs, 106 group rows, 173 planned smoke, 1,427 Need Verification, 39/39 structural checks and 1,586 Not Run. Relative to Round60, the two pilots changed 052–060 and 139–154. The [pilot review](../../Reports/SpecPacks/NAMCONV_Claude/NAMCONV_Pilot_Review_and_Estimate_20261205.md) documents full content review of the Site family and partial Map review with remaining dependencies. Earlier revisions remain in the baseline. Reconcile semantic status where those rounds lack a complete disposition.

## Work already captured

| Lane | Reusable evidence and revisions |
|---|---|
| Settings and Audit | R54–57 revised 021–040 for Save/reload, restore, Audit and uniqueness. Dec 4 P-01/05 recorded repeated Parts and P-14 recorded Part 3 retention. Q-003/004 intent remains open. |
| Smartphone Move and Edit | Manage P-NAM13/16/17/19 and P-ARCH12 cover scoped previews, collisions or saves. Project Dec 4 P-11/12/20 covers entry and selected no-archive Moves. Team Dec 5 P-01–05 covers entry, Edit and saved no-archive Move with Rename On/Off. The Team Off Edit did not reread both duplicates together. Subsite P-14–16 and Site P-17/18 cover scoped Edit, including simultaneous duplicate persistence under Off at Subsite. Prior revisions include 041–051 and 139–202. |
| Geofence | Manage Dec 4 P-03/06/18, Project Dec 4 P-08/19 and Dec 5 P-06/07, Subsite Dec 5 P-09–13, Main Map toolbar Dec 5 P-08 and right-click Dec 4 P-10 capture distinct scenarios. Existing patches include Project Edit 641–644, Subsite Create 449–452, Subsite Edit 705–708 and adjacent family rows, right-click Create 513–515 and pilot 052–060. |
| Bulk and consumers | P-NAM14 gives scoped Smartphone Archive/Unique Off evidence. Dec 4 P-16/17 distinguishes Save disabled from saved Rename Off no-archive Bulk Move, reflected in 1466–1467. P-21–23 records limited Control Panel, Smart Search and Manage list observations. TC-063 and 945–948 already have targeted revisions. |
| Spec Pack and questions | [Spec Pack](../../Reports/SpecPacks/Naming_Convention_SpecPack.md) and [Open Questions](../../Reports/SpecPacks/NAMCONV_Claude/NAMCONV_Open_Questions.md) already record later probes through Dec 5 P-18. Reconcile older summary rows to those anchors. |

Last recorded QA About build 5.0.0.1251, Dec 5. ADO 164073/164112/164125–164128 were last recorded New in the Dec 5 checks. Recheck relevant items and build before new UI activity. Last documented Naming restore was Unique Device On, Rename On, Parts Project/Subsite / Model / Not Used, Unique Map Off. Smartphones 144112 and 144113 were retained with names restored. Verify current fixture state if reused. Historical Main Map extent remains unknown. Audit residue was expected and not inspected. See the prior checkpoint for other retained fixtures and values. This reconciliation made no UI, fixture or workbook changes.

## Remaining work at close

| Status | Remaining work | Next action or dependency |
|---|---|---|
| Open | Apply saved evidence and reconcile older Q/Note text | Start with the Geofence batch below, then apply existing Smartphone and Geofence evidence to still-unapplied sibling rows. Clear flags driven solely by missing sibling execution while retaining actual prerequisites. |
| Open | Device Move representative gaps, 070–084, 203–298 and relevant 961–1586 | Main Map and Dashboard Device Tracker entry and persisted Move first. Fill only missing Rename On/Off, Part 1/2/3, value/separator, archive and manual/generated collision scenarios by entry/mode. Reuse Manage/Project/Team observations and R/CLAR decisions. |
| Open | Settings, Audit, Device Create/Edit and Bulk gaps, 001–069, 085–094, 107–202 and relevant 1441–1586 | Finish unresolved Settings and Audit coverage, scoped edits, missing effective values, archive naming and bulk branches. Revisit disabled Bulk Save only with a changed prerequisite and an allowed scenario. Track remaining BA intent. |
| Open | Map Create/Edit and Annotation, 052–060 and 301–944 | Prioritize missing Main Map Edit entries and toolbar/right-click differences. Reuse Manage, Project and Subsite evidence; resolve only distinct missing branches and Q-032 applicability. |
| Open | Downstream surfaces, 063–064, 095–104 and 945–958 | Complete list/search, Map labels, Control Panel, Rules/Audit and historical-name gaps. Use safe existing fixtures for Alert Detail/Reports. Verify authorized exports by supported format and name field. |
| Blocked or conditional | Roles, Save failure, responsive baseline and BA/Dev decisions | Coordinate an effective restricted account for 065, 105–106, 299–300, 959–960 and 1443–1444; obtain safe Q-019 failure setup and Q-022 layout baseline. Bundle outstanding validation/collision, archive, stale preview, audit and snapshot questions. Recheck exact ADO exclusions before affected actions. |
| Open | Spec Pack and Open Questions reconciliation | Update §§2B–2E and current Q dispositions with the latest scoped evidence, remaining action and affected IDs. Update knowledge delta for actual findings. |
| Open | Workbook semantic review and 47 single-step candidates | Review outstanding dispositions and genuine exceptions. Track all 1,586 IDs using the plan's batch ranges. Collect missing ETA data while doing the next under-reviewed Map Edit and Move work. |
| Pending final batch | Verify, restore and release | Compare ordered IDs, metadata, Not Run, changed rows and structure to baseline; run final semantic and structural checks. Reconcile restoration, open Qs and readiness. Commit/push the finished batch and publish when release criteria are met. |

## Next action

Post the full Remaining work at start list from this checkpoint. Start offline with **Subsite Geofence Edit 705–708** as the already-revised representative and the corresponding still-open sibling rows in the 557–940 batch. Use Dec 5 P-11/12 and R/CLAR to apply shared-component outcomes to matching POI, Route and Overlay rows while preserving their reference types and exact scenario. Reconcile Q-018/Q-031 in the Spec Pack and questions, then continue the Main Map/Dashboard Smartphone Move queue. If a newer checkpoint already completed this slice, use its next action instead.
