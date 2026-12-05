# NAMCONV continuation: multi-switch and duplicate restoration safety

2026-12-05 ICT. Revised TC-061 and 062 to require safety verification before enabling either originally Off shared Unique switch; otherwise BLOCKED before settings change. Revised TC-063 to check a safe unique rename before creating retained duplicates when Unique Map was originally On, then verify the collision removed before restoring On. This does not establish safety in a particular live workspace. No test execution or UI/settings/fixture/ADO changes.

Current workbook Reports/SpecPacks/NAMCONV_Claude/Naming_Convention_Test_Cases_NAMCONV_MultiSwitchSafety_Partial.xlsx; SHA-256 351837939324581F25C7EC0429A205DD34B96CEE37D57595BFE8FB822F8CD15B. Patch NAMCONV_MultiSwitchSafety_20261205_revisions.txt. Compared to MapReference Partial: exactly four cells in 061–063, zero style changes; 1,577 distinct cases all Not Run, 101 groups, 173 smoke, 1,272 Need Verification, 39/39 structural checks. Partial; do not publish.

Remaining and exclusions in the following entry still apply; add ongoing semantic review from 064 onward and scan all other switch-enable phrasings and retained-duplicate restoration. TC-052–060 still need full semantic disposition. Q-039 BA/Dev normalization decision and sibling scope remain open. Dashboard Move, Main Map/Archive, BA/export, evidence reconciliation, settings/view restoration and final release remain open. Nine role cases and Q-021/027/035 remain excluded.

**Next action:** Continue from TC-064 and complete semantic disposition 052–060; scan other wording that enables Unique and creates retained duplicates for safe restoration. Reconcile Q-039 across affected cases. Investigate a changed condition before retrying Dashboard autocomplete; recheck live build, relevant bug states, source ID and settings before the already-approved Move.
# NAMCONV continuation: safety, provenance and Map reference

2026-12-05 ICT. From UniqueGuardSweep Partial, revised TC-041 to guard workspace safety before settings changes and duplicate creation; preserved 134538 exclusion and Q-012/Q-014. TC-045 now distinguishes B33 Target None preview on QA 1243 (type unspecified in B33) from Smartphone expectation derived under CLAR-NAMCONV-041. TC-039 now records observation separately from unresolved normalization intent; added Q-039 in Open Questions for case and surrounding whitespace. Then reviewed 052–060 and corrected TC-056 to use the prepared reference Geofence by ID instead of creating another same-name reference. This is not complete semantic sign-off of 052–060.

Current workbook: Reports/SpecPacks/NAMCONV_Claude/Naming_Convention_Test_Cases_NAMCONV_MapReference_Partial.xlsx; SHA-256 A18F31F7FE9B2356332443135136651CA55DC3BA7428B7626A0BD054A287545B. Compared to UniqueGuardSweep: four cells for 039/041/045, then two cells for 056; zero style changes, 1,577 distinct cases all Not Run, 101 groups, 173 smoke, 1,272 Need Verification, 39/39 structural checks. Patches NAMCONV_SafetyProvenance_20261205_revisions.txt and NAMCONV_MapReference_20261205_revisions.txt. No UI, settings, fixtures or ADO changed. Do not publish partial.

Artifact-tool export changed 3,892 unrelated cells (empty cells became 11); discarded that output and recreated the workbook using workspace revise_tc_xlsx.ps1 with Excel, then verified exact content and styles. An .inspect.ndjson from the failed artifact attempt is scratch, not evidence or a release artifact.

Remaining: complete semantic disposition 036–060 including 052–055 and 057–060, then from 061 through remaining Settings/Audit/Device 202, Map 301–944 and downstream/Move/Bulk 945–1586; inspect all other uniqueness-switch wording and safe restoration. Resolve Q-039 and check sibling cases for the same normalization dependency. Approved Dashboard Move and ID/reload/audit remain pending after two identical autocomplete failures; retry only with changed condition or evidence, checking live build, relevant bugs, source and Naming settings first. Main Map Q-028, Archive Q-023, Q-013/018/019/022–026/028–034/036–038, BA/export, first-ever defaults if required, evidence mapping, Spec Pack/OQ reconciliation, restoration, retained fixtures/audit and final verification/release remain open. Q-021/027/035 and nine role IDs remain excluded. Historical Main Map extent unknown. Shared KB index/build log/ledger have unrelated changes, not staged wholesale.

**Next action:** Review TC-061 onward and the unresolved 052–060 semantic dependencies, then scan other switch-enable phrasings for missing safety guards. Check Q-039 applicability across sibling cases, preserving evidence versus approved expected behavior. Investigate changed conditions for Dashboard autocomplete; only then retry approved Move with live prerequisites and verify saved record by ID.
# NAMCONV continuation: semantic review 036–051

2026-12-05 ICT. Offline read-only semantic review of TC-036–051 against the current UniqueGuardSweep Partial workbook and Spec Pack B23/B25/B26/B33/B40. Workbook SHA-256 verified 1076DEA87A5744167E1D560F6FBCB48A025F5476B1F60982A8C560904822B8E6; no workbook, UI, fixture, settings or ADO changes; no test case executed.

Findings requiring workbook disposition: (1) TC-041 step 4 says Enable Unique Device Names after preparing a duplicate pair, and escaped the literal 450-case guard sweep. Before enabling, explicitly verify that enabling in that shared workspace and restoring the original switch are safe with those duplicates, otherwise BLOCKED before Save. Preserve exact bug 134538 skip and Q-012/Q-014, and do not presume the safety of temporarily disabling or re-enabling. (2) TC-045 labels its basis Observed in source although the expectation explicitly says Smartphone is derived from B33 and CLAR-NAMCONV-041; distinguish observed representative scope from derived Smartphone expectation and verify the exact B33 context before editing. (3) TC-039 derives case/whitespace rejection from B23 observed UI; check whether written requirements or an approved clarification establish intended behavior before presenting observation as a normative rule; retain unresolved intent if not. 036–040 and 042–051 were read, not semantically signed off; other issues may remain. All cases remain Not Run.

Move autocomplete had two identical failures in the preceding checkpoint; do not repeat without a changed condition or new evidence. Approved Move is still pending, not completed; recheck live build, relevant exact bug states, subject ID/scope and Naming settings before action. Historical Main Map extent unknown. Current workbook is Reports/SpecPacks/NAMCONV_Claude/Naming_Convention_Test_Cases_NAMCONV_UniqueGuardSweep_Partial.xlsx; partial, do not release. No role cases.

Remaining: resolve findings above and continue semantic review from 052, remaining Settings/Audit/Device through 202, Map Create/Edit 301–944, and downstream/Move/Bulk 945–1586; inspect other uniqueness-switch wordings and restoration. Complete approved Dashboard Move and audit/reload when destination responds; Main Map Q-028; Archive Q-023; Q-013/018/019/022–026/028–034/036–038, BA/export, first-ever defaults if required, evidence-to-case mapping and Spec Pack/Open Questions reconciliation; restore views/settings and account for retained fixture/audit residue; perform final semantic/structural verification and release only when ready. Q-021/027/035 and nine role case IDs remain excluded. Shared KB index/build log/ledger contain unrelated dirty work; do not stage wholesale.

**Next action:** Resolve TC-041 safety guard and TC-045 source provenance in a verified copy of the current workbook; verify exact B33/CLAR scope and TC-039 requirement/approval before changing its expected result. Compare changed cells and preserve 1,577 Not Run, IDs and structure; continue review from TC-052. Investigate changed conditions for Dashboard autocomplete before retry, then follow the approved Move prerequisites and verify saved state by ID.
# NAMCONV resume checkpoint and remaining work

## Continuation: second destination lookup

2026-12-05 approximately 23:45 ICT. Retried approved Dashboard 8558 direct Move for the original Smartphone name, selected no Archive and searched shorter AI_QA_TEST_NAM_1205. Destination suggestions again did not appear during observation, Save stayed disabled, and the wizard was cancelled. Widget still showed original name; no Move saved. No new source-ID or settings reread in this retry. The 23:38 settings reread and 23:29 source-ID verification are recorded below; recheck them and live build/bugs before a later Save. Dashboard list search was not changed during this retry. The user has already approved the exact destination and fixture retention; no reapproval needed.

Current workbook remains Reports/SpecPacks/NAMCONV_Claude/Naming_Convention_Test_Cases_NAMCONV_UniqueGuardSweep_Partial.xlsx, SHA-256 1076DEA87A5744167E1D560F6FBCB48A025F5476B1F60982A8C560904822B8E6, 1,577 Not Run, 1,271 Need Verification, 39/39 structural checks, partial. Prior commit 833e730 pushed. Shared build log has new 23:31 entry and unrelated dirty changes, not staged wholesale.

**Next action:** Continue offline review from 036, safety variants, Map 301–944 and downstream; complete open questions, BA/export decisions and final release. Retry exact approved Dashboard Move when destination lookup responds; recheck live build, bug states, source ID and Naming settings, select the approved Subsite, verify generated name, Save, reload by ID and scope, retain fixture and record audit/history, restore changed view state. Follow all non-role constraints in checkpoints below; do not mark test cases passed from probes.

## Continuation: targeted uniqueness guard sweep

2026-12-05 approximately 23:46 ICT. Targeted literal-pattern sweep found 450 cases with a numbered step beginning Set Require Unique Device Names On or Set Require Unique Map Element Names On. Inserted before that step a conditional safety guard for enabling an originally Off switch and restoring its original state; BLOCKED before Save if unsafe. Original steps otherwise unchanged. This is a text-pattern sweep, not proof all variants or semantics are covered. No case executed. Current workbook Reports/SpecPacks/NAMCONV_Claude/Naming_Convention_Test_Cases_NAMCONV_UniqueGuardSweep_Partial.xlsx, SHA-256 1076DEA87A5744167E1D560F6FBCB48A025F5476B1F60982A8C560904822B8E6. Diff: exactly 450 Steps cells modified by this insertion, zero unexpected differences, 1,679 rows; 1,577 cases Not Run, 101 groups, 173 smoke, 1,271 Need Verification; 39/39 structural checks. Partial; do not publish.

**Next action:** Continue semantic review from 036 and Map 301–944, inspecting other wordings that enable a shared uniqueness switch and ensuring safe restoration. Complete remaining Q/BA/export backlog; approved Dashboard Move remains pending selection of the exact destination when UI responds, recheck volatile prerequisites and verify by ID after Save. All role cases excluded.

## Continuation: Audit and Device safety

2026-12-05 approximately 23:44 ICT. Reviewed 031–035 and added safety prerequisite to 031/034/035 before turning an initially Off Unique switch On: verify enabling and restoration are safe in the approved workspace, otherwise BLOCKED before Save. No case executed. Current workbook Reports/SpecPacks/NAMCONV_Claude/Naming_Convention_Test_Cases_NAMCONV_AuditDeviceSafety_Partial.xlsx, SHA-256 E7D280F7FC252AFB4D3B801400C9BF3F26293DBA8CE238897BE0277E620F998A. Comparison: Steps cells of 031/034/035 only; 1,679 rows, 1,577 cases Not Run, 101 groups, 173 smoke, 1,271 Need Verification; 39/39 structural checks. Partial; do not publish. Other cases that enable uniqueness still require semantic safety review; this batch is not a global disposition.

**Next action:** Continue semantic review from 036 and Map 301–944, including safety when enabling shared uniqueness. Other backlog and approved Dashboard Move instructions remain below. Recheck live prerequisites and exact destination when UI responds, then verify Save/reload by ID and record audit and restoration.

## Continuation: uniqueness-switch safety

2026-12-05 approximately 23:43 ICT. Reviewed Settings 025–030. Added safety prerequisite to TC-025 and TC-029 before changing a uniqueness switch from Off to On: verify enabling and restoration are safe in the approved workspace, otherwise BLOCKED before Save. No case executed. Current workbook Reports/SpecPacks/NAMCONV_Claude/Naming_Convention_Test_Cases_NAMCONV_UniqueSafety_Partial.xlsx, SHA-256 CC2BFEAA98CBB67A8E36117BEED78B8141644118D6452828BA9474E08B0BD097. Compared with CombinedSaveSetup: only Steps cells of 025/029 changed; 1,679 rows, 1,577 cases Not Run, 101 groups, 173 smoke, 1,271 Need Verification; 39/39 structural checks. Partial; do not publish. A brief review of 026–030 does not close their open questions.

**Next action:** Continue Settings semantic review from 031 onward and Map 301–944; other backlog and approved Dashboard Move instructions remain in the following sections. If destination autocomplete responds, recheck live prerequisites before Save and verify/reload by ID, record audit and restoration. User approval is already given.

## Continuation: combined Save prerequisite

2026-12-05 approximately 23:42 ICT. Offline semantic review 021–024 found TC-023 did not establish the specified Unique Map On state before switching it Off with a Part change. Revised step 3 to verify safety, set Unique Map On in a separate Save if needed, reload and reread before separately setting Rename and Parts; preserve active bug 164125 skip and restoration. No case was executed. Current workbook Reports/SpecPacks/NAMCONV_Claude/Naming_Convention_Test_Cases_NAMCONV_CombinedSaveSetup_Partial.xlsx, SHA-256 C129632C0EEC34A42DDA2D6E1A074966ACF9147695B8934981E6A616BB8B269B. Comparison: TC-023 Steps cell only changed; 1,679 total rows, 1,577 cases Not Run, 101 groups, 173 smoke, 1,271 Need Verification; 39/39 structural checks. Partial; do not publish. A text scan found no delete instruction in Note Cleanup lines; this is not semantic sign-off. QA build 23:31 entry appended to shared build log, which remains unstaged due unrelated changes.

**Next action:** Resume approved Dashboard Move as described below once destination selection responds; recheck live source, settings, build and bug states; verify after Save, record audit and restore views. Continue semantic review from 025 onward and Map 301–944, other Q/BA/export and release backlog. All role cases excluded per user direction.

## Continuation: approved Move destination lookup pending

2026-12-05 approximately 23:38–23:40 ICT. Naming Convention finished loading: Unique Device On, Rename On, parts Project/Subsite / Model / Not Used, Unique Map Off, same as prior observation. Dashboard 8558 widget showed original Smartphone name; direct Actions Menu > Move Device, selected Move without archiving. Access field was typed AI_QA_TEST_NAM_1205_SUBSITE but the destination suggestions did not appear during observation; Save remained disabled and Device Name still Smartphone. Cancelled wizard, widget still showed original name; no Save/Move, no setting changed. Last full source/ID verification was 23:29; Dashboard list search previously restored and reread. Exact Move approval already given; no need to ask again.

Current workbook remains RetainMapContext Partial, SHA-256 D8B4164550E78D0ED7C7C1E4C130580ED67E4B99C26C2BAB7F255E5862C4228D; 1,577 Not Run, 1,271 Need Verification, 39/39 structural checks, incomplete. Commit 477f8ab pushed. Remaining work as detailed below.

**Next action:** Check usage and retry destination autocomplete when service is responsive; recheck build, relevant ADO bug states and source by ID, current Naming settings. Select the exact approved destination from suggestions, verify generated AI_QA_TEST_NAM_1205_SUBSITE_Smartphone, then Save only if enabled; reload by ID, verify source/destination/name and record audit/history. Retain fixture and restore known view state. Continue offline semantic review and Q/BA/export backlog in parallel when UI is unavailable.

## Continuation: map fixture context corrected

2026-12-05 approximately 23:38 ICT. Reopened Dashboard 8558 directly; widget loaded and showed original Smartphone name, but subsequent Naming Convention panel remained on progress indicator in repeated visits, so current settings could not be verified and approved Move was not attempted. No settings or fixture changed. Search remains restored to Vu Dashboard 1223 as confirmed after reload. Retry when the settings panel loads; do not infer Move completion. Exact destination approval is already given.

Offline review of 301–304 found another conflicting shared context: 219 Test Data cells said to delete created elements. Replaced only that literal fragment with restore settings and retain created elements; actual Delete test steps unchanged. Current workbook Reports/SpecPacks/NAMCONV_Claude/Naming_Convention_Test_Cases_NAMCONV_RetainMapContext_Partial.xlsx, SHA-256 D8B4164550E78D0ED7C7C1E4C130580ED67E4B99C26C2BAB7F255E5862C4228D. Comparison: exactly 219 column-5 cells, no unexpected differences, 1,679 total rows unchanged; 1,577 cases Not Run, 101 groups, 173 smoke, 1,271 Need Verification, 39/39 structural checks. Partial, do not publish. Other semantic review is unfinished.

Remaining and safety constraints from following sections remain. **Next action:** recheck live build and bug states, then reread Naming settings and subject source when UI loads. Perform the approved Dashboard 8558 no-Archive Move of 144114 to AI_QA_TEST_NAM_1205_SUBSITE only after verifying preview; reload by ID and verify resulting name and scope, retain fixture and record audit/history, restore changed view state. Continue independent semantic review of Map 301–944 and the other open lanes. No role cases.

## Continuation: shared fixture setup corrected

2026-12-05 approximately 23:35 ICT. Dashboard list loaded on retry and located owned Dashboard 8558; the Dashboard opened but its widget remained blank during the observation, so no Move was attempted. Dashboard search restored to Vu Dashboard 1223 and confirmed on reload. Exact no-Archive Move to AI_QA_TEST_NAM_1205_SUBSITE was approved by user and is still pending, not an approval blocker. Last source verification at 23:29. Build 5.0.0.1251 and six bug states New at 23:31. Recheck volatile prerequisites before UI.

Found 873 Test Data cells containing the same obsolete instruction to delete synthetic fixtures. Changed only the literal sentence fragment to retain synthetic fixtures and record audit entries; actual Delete test steps are unchanged. Current workbook Reports/SpecPacks/NAMCONV_Claude/Naming_Convention_Test_Cases_NAMCONV_RetainFixtureSetup_Partial.xlsx, SHA-256 5F970965B97394564250EB68C7DA0BBC6EDD4670ADD04F679FFCD8C11AF14C49. Comparison with RetainTeamFixtures: exactly 873 column-5 cells changed by that replacement, zero unexpected differences, same 1,679 total rows; 1,577 cases Not Run, 101 groups, 173 smoke, 1,271 Need Verification; 39/39 structural checks. Partial, do not publish. This literal sweep is not a complete semantic review.

Remaining work and exclusions in following section remain. **Next action:** Retry direct observed Dashboard URL /aware/dashboards/dashboard/8558/split-view after rechecking build, relevant bug states, source and Naming settings. Once widget loads, perform approved no-Archive Move, verify preview and Save/reload by ID, record audit/residue, retain fixture and restore views. Meanwhile continue semantic review and unresolved Q/BA/export work without treating probes as executed test cases.

## Continuation: retain Team fixtures; approved Dashboard Move pending UI

2026-12-05 approximately 23:33 ICT. User explicitly approved Move without Archive of Smartphone 144114 from AI_QA_TEST_DEVSET_DEST_20261126 to AI_QA_TEST_NAM_1205_SUBSITE, generated name AI_QA_TEST_NAM_1205_SUBSITE_Smartphone, retain fixture and audit. Earlier pending approval is resolved. QA About 5.0.0.1251; ADO 164073/164112/164125/164126/164127/164128 all New. Dashboard list showed loading skeleton in two fresh visits, so no Move was attempted. Search restored to Vu Dashboard 1223 and confirmed after reload; no settings changed. Last confirmed fixture at source after cancellation, 23:29. Recheck source and Naming values before Move; do not infer persistence from preview.

Offline revision: TC-175/176/177 Test Data and Cleanup now retain authorized synthetic fixtures, restore settings and fixture state, and record audit/history residue. Current workbook Reports/SpecPacks/NAMCONV_Claude/Naming_Convention_Test_Cases_NAMCONV_RetainTeamFixtures_Partial.xlsx; patch NAMCONV_RetainTeamFixtures_20261205_revisions.txt; SHA-256 6F9B2EE6D121CD4526BEC81B9CDD0BBF2A2E2AF0DFE3C1152A94D43E345B09CB. Comparison: exactly six cells, columns 5 and 10 for 175/176/177; 1,577 cases, 101 groups, 173 smoke, 1,271 Need Verification; 39/39 structural checks. All Not Run. Partial; do not publish.

Remaining: saved Dashboard Move/reload and audit; Main Map entry Q-028; Archive Q-023; semantic disposition across Settings/Audit/Device 021–202, Map Create/Edit 301–944 and downstream; Q-013/018/019/022–026/028–034/036–038, export and BA decisions; first-ever defaults if required (v41 was previously observed); restoration/residue and final release. Admin-only: nine role IDs removed, Q-021/Q-027/Q-035 out of scope. Historical Main Map extent unknown. Shared KB index/build log/ledger carry unrelated dirty work, not staged wholesale.

**Next action:** Check usage and retry Dashboard loading when available. Recheck live build, applicable bug states, subject source and Naming settings; use Dashboard 8558 widget direct Move without Archive to the approved Subsite, verify preview, Save, reload by ID and verify name/scope; retain fixture and record audit/history residue, restore/reread view state, update only supported evidence/cases and checkpoint. Continue independent semantic review while UI is unavailable. Do not mark cases PASS based on probes.

## Continuation: fixture and search verified after cancellation

2026-12-05 approximately 23:29 ICT. After the rejected Dashboard Move Save and Cancel, Manage Devices displayed Smartphone 144114 Active with its original AI_QA_TEST_NAMCONV_DASH_PHONE_20261205 name at AI_QA_TEST_DEVSET_DEST_20261126. Manage Devices search was restored to AI_QA_TEST_NAM20_CAMERA, reloaded and reread. Personal Dashboard 8558 and its Device Tracker widget remain retained; no notification or device command. Ledger updated, but the shared ledger has pre-existing unrelated changes and is not staged wholesale.

Current workbook remains Reports/SpecPacks/NAMCONV_Claude/Naming_Convention_Test_Cases_NAMCONV_DashboardDirectPreview_Partial.xlsx, SHA-256 3C9F90E66F2904AC74608B4E241A12E5C23A78A13C6EDA5684B05E1217EF9138, 1,577 Not Run, 101 groups, 173 smoke, 1,271 Need Verification, 39/39 as last validated; partial, do not publish. Admin-only scope remains; nine role IDs excluded.

Remaining: Save Move to AI_QA_TEST_NAM_1205_SUBSITE is awaiting explicit user approval after automatic review rejection; do not bypass or retry before approval. All non-role backlog from the next section remains. Q-029 is partial; Map entry, Archive, BA, exports, semantic review, final restoration/release remain. Historical Main Map extent unknown; shared KB index/build log/ledger have pre-existing unrelated changes and remain unstaged.

**Next action:** Check usage and user response. If the exact Move is approved, recheck live build, exact relevant bugs, source and Naming settings; use Dashboard 8558 direct Actions Menu > Move Device, without Archive, select AI_QA_TEST_NAM_1205_SUBSITE and verify generated name, Save/reload and original ID. Keep fixture and record audit/history residue as authorized, restore/reread changed view state and update scoped evidence/cases. While waiting, continue independent offline semantic review; do not retry the rejected action without approval.

## Continuation: owned Dashboard Smartphone direct preview

2026-12-05 approximately 23:24–23:27 ICT, QA build 5.0.0.1251. User explicitly approved creation of Smartphone AI_QA_TEST_NAMCONV_DASH_PHONE_20261205 in AI_QA_TEST_DEVSET_DEST_20261126. Created ID 144114, Active at source; added its Device Tracker widget to owned Personal Dashboard 8558 and saved. No email/phone entered, no notifications or commands. User approval applies to the stated fixture creation; a separate approval for actual destination is pending.

P-NAM-20261205-23: Widget Actions Menu > Move Device opened a direct single Move (distinct from P-20 Manage Device > Overview path). Current Naming Unique Device On, Rename On, Parts Project/Subsite / Model / Not Used, Unique Map Off. Selected no Archive and AI_QA_TEST_NAM_1205_SUBSITE; generated AI_QA_TEST_NAM_1205_SUBSITE_Smartphone with Save enabled. Automatic review rejected Save because this destination was not specifically approved; cancelled the wizard. Asked user asynchronously for exact Move ID 144114 from source to that Subsite, generated name, retain fixture and audit. Do not bypass rejection or retry without approval. The device was verified Active at source before wizard; reread it after cancellation. Dashboard and widget retained. Manage Devices search was set back to AI_QA_TEST_NAM20_CAMERA but not independently reread; Dashboard list search not changed. ADO 164073 and 164112 rechecked New; 164128 New; 164125/126/127 not reread in this pass. Check all applicable exact states before further affected action. Ledger has retained Dashboard/Smartphone and unverified search state; the shared ledger and build log contain pre-existing unrelated changes, not staged wholesale.

Current workbook: Reports/SpecPacks/NAMCONV_Claude/Naming_Convention_Test_Cases_NAMCONV_DashboardDirectPreview_Partial.xlsx, SHA-256 3C9F90E66F2904AC74608B4E241A12E5C23A78A13C6EDA5684B05E1217EF9138; patch NAMCONV_DashboardDirectPreview_20261205_revisions.txt. Compared with AdminOnly Defaults: exactly 43 Note cells 082–084/1321–1360 changed, IDs and Not Run unchanged, flags unchanged; 1,577 cases, 101 groups, 173 smoke, 1,271 Need Verification, 39/39 structural checks. Partial, do not publish. Spec Pack S16/Q29 and P-23, Open Questions Q-029 updated. Admin-only direction remains; nine role IDs are excluded.

Remaining: all non-role backlog remains: actual saved Dashboard Move/reload, Main Map entry, Archive Q-023, Q-013/018/019/022–026/028–034/036–038, semantic disposition, BA/export, fixture/view restoration and final release. Historical Main Map extent unknown. KB_Headings.tsv remains unstaged due pre-existing unrelated changes.

**Next action:** Check usage and await explicit approval for the exact destination before saving Move. Meanwhile independently review remaining semantic cases. If approved, recheck live build, exact relevant ADO states and subject source/Settings; use owned Dashboard 8558 direct Actions Menu > Move Device, no Archive, verify destination preview then Save/reload and record original ID/name/scope. Restore or retain as authorized, reread Manage Devices search, log audit/history residue and propagate only observed scope; preserve Q-029 for unobserved modes.

## Continuation: Dashboard fixture preparation and approval gate

2026-12-05 approximately 23:21 ICT, QA build 5.0.0.1251. Created a new Personal Split Screen Dashboard AI_QA_TEST_NAMCONV_DASH_20261205, ID 8558; its edit view exposed Add Widget > Device Tracker with selectable devices. Cancelled widget selection and Edit Mode; no widget added. The Dashboard was saved and remains retained; ledger records it. Dashboard list search was previously Vu Dashboard 1223 and was not changed. Manage Devices search AI_QA_TEST_NAM20_CAMERA was not changed. No notification sent.

Prepared New Smartphone name AI_QA_TEST_NAMCONV_DASH_PHONE_20261205, Fixed Asset ID AI_QA_TEST_NAMCONV_DASH_ID_20261205, source project AI_QA_TEST_DEVSET_DEST_20261126; Save was rejected by automatic approval review because persistent shared QA data creation was not specifically authorized. Form cancelled; no Smartphone was created. Asked user asynchronously for explicit approval for that precise creation. Do not bypass the rejection or retry without approval. If approved, recheck live exact relevant bug states, build, current Naming settings, create and log the subject, select it in the owned Dashboard widget, then perform only a safe authorized no-archive Move, restore/retain and record residue. Do not modify an existing real device or someone else's dashboard.

Current workbook remains Reports/SpecPacks/NAMCONV_Claude/Naming_Convention_Test_Cases_NAMCONV_AdminOnly_Defaults_Partial.xlsx, SHA-256 5709166928B95831F8488920EEC716FC6E1A46A5FC3565024246CF7974DA1794; 1,577 ordered IDs, Not Run, 101 groups, 173 smoke, 1,271 Need Verification, validator 39/39. User-directed admin-only scope excludes the nine role cases, do not reintroduce. Other backlog lanes remain: semantic disposition, Q-013/018/019/022–026/028–034/036–038, archive, Map entry, downstream/export, BA, restoration and release. Historical Main Map extent unknown. KB_Headings.tsv, QA_Build_Version.md and Test_Data_Ledger.md were already dirty with unrelated work and are not staged wholesale.

**Next action:** Check usage and await explicit approval before creating the named Smartphone. While waiting, continue independent offline semantic review from the admin-only workbook. If approved, read live exact relevant bug states and build before UI; verify the created subject and retained Dashboard, capture/restore relevant view and Naming settings, record audit/history residue and keep Q-029 open until Save/reload evidence exists.

## Continuation: admin-only scope and v41 defaults

2026-12-05 approximately 23:16–23:18 ICT. User directed removal of role cases and workspace-admin-only coverage; user supplied vublankv41 for factory-default inquiry. Removed exactly nine IDs 065, 105–106, 299–300, 959–960, 1443–1444 and five now-empty role group rows; remaining IDs are unchanged and in order. Q-021/Q-027/Q-035 are OUT OF SCOPE for this suite, not answered or passed. Spec Pack scope and Open Questions updated. User no longer needs to prepare restricted accounts.

QA About 5.0.0.1251; v41 About 5.0.0.1251. In user-designated v41, P-NAM-20261205-22 reread Unique Device On, Rename Off, Unique Map On; locally enabling Rename displayed Part 1 Not Used with later Parts/preview hidden. Cancel returned Rename Off and both Unique switches remained On; no Save, data creation or notification. This workspace was previously observed in B5, including an unsaved first-enable interaction: the new read is a repeat observation, not proof of a first-ever interaction. Temporary tabs closed. TC-002/003 retain first-use prerequisites and remain Not Run; notes reference v41 observation. Build log is shared and already had unrelated modifications; the new QA/v41 lines are recorded there but not staged as part of this batch.

Current workbook: Reports/SpecPacks/NAMCONV_Claude/Naming_Convention_Test_Cases_NAMCONV_AdminOnly_Defaults_Partial.xlsx, SHA-256 5709166928B95831F8488920EEC716FC6E1A46A5FC3565024246CF7974DA1794; revision NAMCONV_AdminOnly_Defaults_20261205_revisions.txt. Compared to Audit958 Partial: exactly nine role IDs removed; remaining IDs ordered unchanged, only Test Data/Note of 002/003 changed; no remaining role-specific title, data, steps or Expected detected in targeted text scan. 1,577 Not Run, 101 groups, 173 smoke, 1,271 Need Verification, 39/39 structural checks. Partial, do not publish.

Remaining: all non-role backlog lanes in prior checkpoints remain: semantic disposition and setup, Q-013/018/019/022–026/028–034/036–038, Main Map and Dashboard saved Move, archive, downstream and export, BA decisions, restore/residue and final release. First-ever defaults need genuinely untouched state if required; v41 supplies the previously observed first-use B5 and this later reread, not a new first-use execution. Historical Main Map extent remains unknown. KB_Headings.tsv and QA_Build_Version.md have pre-existing unrelated changes and remain unstaged.

**Next action:** Continue from AdminOnly Defaults workbook and preserve the nine deliberate ID gaps and admin-only scope. Review remaining semantic and safe Dashboard Move prerequisites, recheck live exact bug states and current-run fixture before UI. Incorporate P-22 only at its actual observation depth; do not mark 002/003 or any case PASS. Do not request restricted accounts or reintroduce role cases.

## Continuation: Audit case 958

2026-12-05 ICT. Offline correction: TC-958 no longer requires a pre-existing Audit association; it records time and subject, saves a unique rename, then looks for the corresponding Edit Record. Q-034 remains open for actual supported audit fields and behavior; restore subject/settings/filters and record residue. No UI or execution.

Current workbook: Reports/SpecPacks/NAMCONV_Claude/Naming_Convention_Test_Cases_NAMCONV_Audit958_Partial.xlsx, SHA-256 3D46DA4F102EF67604314106D8EDEACD1A605E8D7272AF49D4B0BBB1CD4DD014; patch NAMCONV_Audit958_20261205_revisions.txt. Compared to prior: two changed cells in Steps/Note of 958 only; 1,586 ordered IDs and Not Run, flags unchanged; validator 39/39, 106 groups, 173 smoke, 1,280 Need Verification. Partial, do not publish. Standalone 001–106 scan for Unique Off plus duplicate found 038/041/056, addressed in preceding passes; this is a text-presence scan, not full semantic sign-off.

Remaining: earlier backlog lanes remain. Full semantic disposition, fresh workspace, Q-013/018/019/022–038, Dashboard saved Move, roles/BA/export and final restore/release remain. Historical Main Map extent remains unknown. KB_Headings.tsv remains unstaged due pre-existing unrelated modifications. User was asked asynchronously to prepare effective restricted accounts and identify an untouched fresh workspace; await their response, continue independent work.

**Next action:** Continue semantic review from this workbook, including safe Dashboard saved Move fixture/access and existing evidence scope; preserve questions and blockers. Check usage and live build/bugs/fixtures before UI. If user provides fresh workspace or restricted accounts, verify access and follow applicable role/default rules.

## Continuation: standalone duplicate restoration

2026-12-05 ICT. Offline safety pass for 041, 056 and 944: before restoring an originally On uniqueness switch, remove test-created collisions by verified unique renames while Off; block setup if safe cleanup cannot be prepared. 041 keeps the exact 134538 active-bug skip; Annotation applicability Q-032 and other Expected remain open. Retain fixtures and audit/history residue. No UI or execution.

Current workbook: Reports/SpecPacks/NAMCONV_Claude/Naming_Convention_Test_Cases_NAMCONV_StandaloneDuplicateRestore_Partial.xlsx, SHA-256 EC2CC2FA89960A88902F006035A2B0576016EF08EC41BCC7738BE0325B1DE8A4; patch NAMCONV_StandaloneDuplicateRestore_20261205_revisions.txt. Compared to prior: six changed cells in Steps/Note of exactly 041, 056, 944; 1,586 ordered IDs and Not Run, flags unchanged; validator 39/39, 106 groups, 173 smoke, 1,280 Need Verification. Partial, do not publish.

Remaining: earlier backlog lanes remain. Audit other standalone cases for retained collisions and settings restoration; full semantic disposition, fresh workspace, Q-013/018/019/022–038, Dashboard saved Move, roles/BA/export and final restore/release remain. Historical Main Map extent remains unknown. KB_Headings.tsv remains unstaged due pre-existing unrelated modifications.

**Next action:** Continue semantic review, checking remaining standalone Unique Off cases and prior source/fixture dependencies; then address safe Dashboard Move prerequisites and open questions as feasible. Check usage and live build/bugs/fixtures before UI.

## Continuation: Edit Unique Off duplicate restoration

2026-12-05 ICT. Offline safety pass for 122 Device/Map Edit and downstream Unique Off duplicate cases: restore the subject original unique name and Save/reload/reread both IDs while Unique remains Off before restoring an originally On switch. Explicitly record unresolved restoration failure. TC-178 lacked a restore step entirely and now has a scoped Team Smartphone sequence and retention. Exact case evidence and Expected remain unchanged; no UI or execution.

Current workbook: Reports/SpecPacks/NAMCONV_Claude/Naming_Convention_Test_Cases_NAMCONV_EditUniqueOffRestore_Partial.xlsx, SHA-256 D41D31799A47F7CE2339F1D87483D3F002D4E679A3ED86395E7B8933DDF7BCBD; patch NAMCONV_EditUniqueOffRestore_20261205_revisions.txt. Compared to prior: 244 changed cells in Steps/Note of exactly 122 selected rows; 1,586 ordered IDs and Not Run, flags unchanged; validator 39/39, 106 groups, 173 smoke, 1,280 Need Verification. Partial, do not publish.

Remaining: earlier backlog lanes remain. Check smaller standalone cases for Unique Off collision restoration and the feasibility of restoring target names; full semantic disposition, fresh workspace, Q-013/018/019/022–038, Dashboard saved Move, roles/BA/export and final restore/release remain. Historical Main Map extent remains unknown. KB_Headings.tsv remains unstaged due pre-existing unrelated modifications.

**Next action:** Inspect standalone cases 041–106 and 941–948 for saved Unique Off duplicates and ensure subject name restoration before original Unique On; then continue broader semantic review. Check usage and live build/bugs/fixtures before UI.

## Continuation: Map Create Unique Off duplicate restoration

2026-12-05 ICT. Offline safety pass for 64 Unique Off duplicate Map Create cases in 301–556. When Unique Map was originally On, require feasibility of a safe unique rename before creating the duplicate; after verification rename the new current-run subject while Off, Save/reload/reread both IDs before restoring On. Record an unresolved state if the rename fails; retain fixtures and audit residue. Exact subject/reference/entry and Q remain unchanged; no UI or execution.

Current workbook: Reports/SpecPacks/NAMCONV_Claude/Naming_Convention_Test_Cases_NAMCONV_MapUniqueOffRestore_Partial.xlsx, SHA-256 0301327DAFE5062E38E45F3C3FB07505C78002BD06C9B3655E515D7A7F611DE2; patch NAMCONV_MapUniqueOffRestore_20261205_revisions.txt. Compared to prior: 128 changed cells in Steps/Note of exactly 64 selected rows; 1,586 ordered IDs and Not Run, flags unchanged; validator 39/39, 106 groups, 173 smoke, 1,280 Need Verification. Partial, do not publish.

Remaining: earlier backlog lanes remain. Inspect Unique Off duplicate Map Edit and small standalone cases for safe name-before-switch restoration; full semantic disposition, fresh workspace, Q-013/018/019/022–038, Dashboard saved Move, roles/BA/export and final restore/release remain. Historical Main Map extent remains unknown. KB_Headings.tsv remains unstaged due pre-existing unrelated modifications.

**Next action:** Review Unique Off duplicate Map Edit and standalone cases to ensure restore subject name and reread before restoring an originally On uniqueness switch; then continue broader semantic review. Check usage and live build/bugs/fixtures before UI.

## Continuation: Unique Off duplicate restoration

2026-12-05 ICT. Offline safety pass for 54 Device Create/Move Unique Off duplicate cases in 107–122, 203–298 and 1450–1586. If Unique originally On, case setup requires a safe unique rename of the current-run subject while Off; after duplicate verification, Save/reload/reread that unique rename before restoring On. If not feasible, block before duplicate setup; if restoration fails, record unresolved state rather than claim success. Fixtures are retained and audit residue documented; Q-012 remains. No UI or execution.

Current workbook: Reports/SpecPacks/NAMCONV_Claude/Naming_Convention_Test_Cases_NAMCONV_UniqueOffRestore_Partial.xlsx, SHA-256 CB80A63ACD5574B0D6567E32DEC0257C8E2D9B6779FE8713E1B86AB575A12FD9; patch NAMCONV_UniqueOffRestore_20261205_revisions.txt. Compared to prior: 108 changed cells in Steps/Note of exactly 54 selected rows; 1,586 ordered IDs and Not Run, flags unchanged; validator 39/39, 106 groups, 173 smoke, 1,280 Need Verification. Partial, do not publish.

Remaining: earlier backlog lanes remain. Check other Unique Off duplicate cases (including Map Create/Edit and single-step suite) for safe restoration before original Unique On and retained fixtures. Full semantic disposition, fresh workspace, Q-013/018/019/022–038, Dashboard saved Move, role/BA/export and final restore/release remain. Historical Main Map extent remains unknown. KB_Headings.tsv remains unstaged due pre-existing unrelated modifications.

**Next action:** Inspect other Unique Off duplicate cases, especially Map Create/Edit, for retained collision when restoring an originally On switch; add safe unique rename or prepared Off baseline where appropriate, preserve Q and exact evidence. Check usage and live build/bugs/fixtures before UI.

## Continuation: Device duplicate safety 034–040

2026-12-05 ICT. Offline writing pass adds authorized current-run fixtures and exact live active-bug exclusions to 034–037 and 039–040. TC-038 now requires original Unique Device Off or blocks when retained duplicates would make restoring On depend on unresolved Q-012; records retained IDs and residue. Local ADO dossier 134538 describes an edit of an existing duplicate after re-enabling, not the switch alone; its historical state must be rechecked live before execution. Expected and verification flags unchanged; no UI or execution.

Current workbook: Reports/SpecPacks/NAMCONV_Claude/Naming_Convention_Test_Cases_NAMCONV_DeviceSafety034_040_Partial.xlsx, SHA-256 5033F390F9AFA0AEFA72CE65B5B9060DA6B15AE4B6FDF57B5494BE966C99AC43; patch NAMCONV_DeviceSafety034_040_20261205_revisions.txt. Compared to prior: eight cells in Steps/Note of 034–040 only; 1,586 ordered IDs and Not Run, flags unchanged; validator 39/39, 106 groups, 173 smoke, 1,280 Need Verification. Partial, do not publish. Comparison printed results before Excel cleanup hang was interrupted.

Remaining: earlier backlog lanes remain. Audit other Unique Off cases that retain saved duplicates then restore Unique On; Q-012 and exact live bug scopes require safe original-name restoration or a prepared Off baseline, not assumptions. Settings/Audit/Device 021–202 and Map Edit 557–940 need complete semantic disposition. Fresh workspace, Q-013/018/019/022–038, safe Dashboard saved Move, roles/BA/export and final restore/release remain. Historical Main Map extent remains unknown. KB_Headings.tsv remains unstaged due pre-existing unrelated modifications.

**Next action:** Inspect Unique Off duplicate cases in Device Create/Move for whether retained duplicates remain when restoring a formerly On switch; ensure a safe unique-name restoration or prepared Off baseline and record residue. Then continue broader semantic review. Check usage and live build/bugs/fixtures before UI.

## Continuation: Archive wizard order 961–1440

2026-12-05 ICT. Offline correction across all 240 Archive Parts cases: record Archive Name, complete confirmation and click Next before selecting the destination. Preserve actual entry availability, Q-023, ID comparison and existing Expected; no UI or execution.

Current workbook: Reports/SpecPacks/NAMCONV_Claude/Naming_Convention_Test_Cases_NAMCONV_ArchiveOrder961_1440_Partial.xlsx, SHA-256 00594B0337F7DA149BA3D7A52345902E729D722FED1003032494EFA8B13B8022; patch NAMCONV_ArchiveOrder961_1440_20261205_revisions.txt. Compared to prior: 240 changed Steps cells in Archive rows only; 1,586 ordered IDs and Not Run, flags unchanged; validator 39/39, 106 groups, 173 smoke, 1,280 Need Verification. Partial, do not publish.

Remaining: earlier backlog lanes remain; verify other Archive cases and semantic review, Settings/Audit/Device 021–202 and Map Edit 557–940. Fresh workspace, Q-013/018/019/022–038, safe Dashboard saved Move, roles/BA/export and final restoration/release remain. Historical Main Map extent remains unknown. KB_Headings.tsv remains unstaged due pre-existing unrelated modifications.

**Next action:** Continue from this workbook with remaining semantic review, checking case-specific requirements, existing evidence and genuine blockers; inspect any remaining Archive wizard variants. Check usage and live build/bugs/fixtures before UI.

## Continuation: Archive wizard cases 093–094

2026-12-05 ICT. Offline correction: Archive confirmation now precedes Next and selecting the destination, matching the wizard; record Active and any Archived IDs without assuming identity relation, restore settings/view and retain records. Q-023 and Expected remain open; no UI or execution.

Current workbook: Reports/SpecPacks/NAMCONV_Claude/Naming_Convention_Test_Cases_NAMCONV_Archive093_094_Partial.xlsx, SHA-256 26E0FE876363DF66D8301F73C3028816D7073D957E8E7205C6BF60C4BDDBAE29; patch NAMCONV_Archive093_094_20261205_revisions.txt. Compared with prior: four changed cells only in Steps/Note of 093–094; 1,586 ordered IDs and Not Run, flags unchanged; validator 39/39, 106 groups, 173 smoke, 1,280 Need Verification. Partial, do not publish.

Remaining: earlier backlog lanes remain; inspect Archive wizard order in 961–1440 and other Archive cases, then remaining Settings/Audit/Device/Map semantic disposition. Fresh workspace, Q-013/018/019/022–038, safe Dashboard saved Move, roles/BA/export and final restore/release remain. Historical Main Map extent remains unknown. KB_Headings.tsv remains unstaged due pre-existing unrelated modifications.

**Next action:** Continue from this workbook by checking Archive wizard confirmation before Next and destination in 961–1440; preserve scoped evidence and Q-023. Check usage and live build/bugs/fixtures before UI.

## Continuation: Archive identity scope 203–298

2026-12-05 ICT. Corrected 48 Archive cases in 203–298 to record and compare destination Active ID with original subject ID and separately record any source Archived copy, avoiding generalization of the single P-ARCH12 Smartphone observation. Q-023, Expected and scoped evidence remain unchanged. No UI or execution.

Current workbook: Reports/SpecPacks/NAMCONV_Claude/Naming_Convention_Test_Cases_NAMCONV_ArchiveIdentity203_298_Partial.xlsx, SHA-256 808BC8C7A3FF61920B652BD57ED1F97FFA4EE203DCF437641526537F6B5C8880; patch NAMCONV_ArchiveIdentity203_298_20261205_revisions.txt. Against prior: Steps changed in exactly 48 Archive rows and no other cells; 1,586 ordered IDs and Not Run, flags unchanged; validator 39/39, 106 groups, 173 smoke, 1,280 Need Verification. Partial, do not publish. Revision printed revised=48; Excel cleanup hang interrupted after save, then reopened, validated and compared.

Remaining: earlier backlog lanes remain; check Archive identity wording outside 203–298/961–1440, including 093–094. Settings/Audit/Device 021–202 and Map Edit 557–940 need full semantic disposition. Fresh workspace, Q-013/018/019/022–038, safe Dashboard saved Move, roles/BA/export and final restore/release remain. Historical Main Map extent remains unknown. KB_Headings.tsv remains unstaged due pre-existing unrelated modifications.

**Next action:** Continue from this workbook by reviewing Archive 093–094 and any other affected cases against scoped P-ARCH12 evidence; then continue remaining semantic review. Check usage and live build/bugs/fixtures before UI; preserve Q-023 and other genuine blockers.

## Continuation: Archive identity scope 961–1440

2026-12-05 ICT. Corrected the preceding Parts writing pass for 240 Archive cases: steps now record destination Active ID and compare it with original subject ID, and record any source Archived copy separately, instead of assuming that the P-ARCH12 Smartphone observation proves all types and entries. Q-023, Expected and evidence remain unchanged. No UI or execution.

Current workbook: Reports/SpecPacks/NAMCONV_Claude/Naming_Convention_Test_Cases_NAMCONV_ArchiveIdentity961_1440_Partial.xlsx, SHA-256 3F7E04362CF43853C1EB5F7B5123929D3B68EEC6CB5576E11FDFEBAC5006CA60; patch NAMCONV_ArchiveIdentity961_1440_20261205_revisions.txt. Against prior: Steps changed in exactly 240 Archive rows and no other cells; 1,586 ordered IDs and Not Run, flags unchanged; validator 39/39, 106 groups, 173 smoke, 1,280 Need Verification. Partial, do not publish. Revision printed revised=240; Excel cleanup hang interrupted after save, then reopened, validated and compared.

Remaining: earlier backlog lanes remain; review Archive identity wording in 203–298 and other affected cases for the same observation-versus-generalization issue. Settings/Audit/Device 021–202 and Map Edit 557–940 need full semantic disposition. Fresh workspace, Q-013/018/019/022–038, safe Dashboard saved Move, roles/BA/export and final restore/release remain. Historical Main Map extent remains unknown. KB_Headings.tsv remains unstaged due pre-existing unrelated modifications.

**Next action:** Continue from this workbook by checking Archive identity wording in 203–298 and any other affected cases, then continue remaining semantic review. Check usage and live build/bugs/fixtures before UI; preserve Q-023 and other genuine blockers.

## Continuation: Map Edit fixture safeguards 557–940

2026-12-05 ICT. Offline structural-content scan of 384 Map Edit cases: all steps contain reference, ID, scope and restore; 96 Unique On duplicate cases contain an exact active-bug check. Added current-run authorized synthetic fixture, entry and applicable active-bug check to the other 288 cases. This is presence checking and a prerequisite writing pass, not semantic or execution sign-off. No UI or data change.

Current workbook: Reports/SpecPacks/NAMCONV_Claude/Naming_Convention_Test_Cases_NAMCONV_MapEditFixtures557_940_Partial.xlsx, SHA-256 054498DAE08918647D7D65962042B2AD9B9920F893046758B1A1703AD3AEB289; patch NAMCONV_MapEditFixtures557_940_20261205_revisions.txt. Against previous: Steps changed in exactly 288 selected rows and no other cells; 1,586 ordered IDs and Not Run, flags unchanged; validator 39/39, 106 groups, 173 smoke, 1,280 Need Verification. Partial, do not publish. Excel cleanup hangs interrupted after save and comparison; reopened and validated.

Remaining: earlier backlog lanes remain; Settings/Audit/Device 021–202 and Map Edit 557–940 still need semantic disposition beyond scoped passes and presence checks. Fresh workspace, Q-013/018/019/022–038, safe Dashboard saved Move, roles/BA/export and final restore/release remain. Historical Main Map extent remains unknown. KB_Headings.tsv was rebuilt but remains unstaged because it already contained unrelated modifications.

**Next action:** Continue from this workbook with outstanding Settings/Audit/Device and Map Edit semantic review; inspect exact evidence and fixture/cross-type dependencies. Check usage and live build/bugs/fixtures before UI; preserve unresolved Q and do not rerun prior probes.

## Continuation: knowledge delta reconciliation

2026-12-05 ICT. Reconciled the Naming Convention impacted-areas knowledge section and Spec Pack knowledge delta: the 2026-12-03 NOT PROBED claim is now historical, with later P-20/21 Dashboard Smartphone preview, scoped Site/Subsite/Team/Project Edit, Manage Archive identity and Team list observations documented; unobserved Main Map, Dashboard persistence, export, history and restricted-role scope remain open. Observed is not BA-approved or case execution. No UI, workbook or data change.

Current workbook remains Reports/SpecPacks/NAMCONV_Claude/Naming_Convention_Test_Cases_NAMCONV_ScopedEditDuplicate139_202_Partial.xlsx, SHA-256 3C5D5FA52B683454E490807D8080AD386DFB971F787301226CFA4AE0569E8918, 1,586 Not Run and 39/39 as last validated. Partial, do not publish. Rebuilt KB_Headings.tsv (3208 headings); it was already modified by unrelated work before this batch and contains broad unrelated changes, so leave it unstaged rather than commit another task's content. Reconcile its shared pending changes at final close.

Remaining: earlier backlog lanes remain; Settings/Audit/Device 021–202 and Map Edit 557–940 need full semantic disposition beyond scoped passes. Fresh workspace, Q-013/018/019/022–038, safe Dashboard saved Move, roles/BA/export and final restore/release remain. Historical Main Map extent remains unknown.

**Next action:** Continue from this workbook with outstanding Settings/Audit/Device and Map Edit semantic review; check exact evidence, scope and cleanup. Recheck usage and live build/bug/fixture state before UI, preserve blockers and do not repeat completed probes.

## Continuation: scoped Device Edit duplicate safeguards 139–202

2026-12-05 ICT. Offline prerequisite pass for 16 Site/Subsite/Team/Project Unique On duplicate Device Edit cases: first step requires authorized current-run synthetic fixtures and exact active-bug exclusion before attempting the duplicate. Existing entry, types, restoration, Expected, questions and scoped evidence remain unchanged. No UI or execution; not a full semantic sign-off.

Current workbook: Reports/SpecPacks/NAMCONV_Claude/Naming_Convention_Test_Cases_NAMCONV_ScopedEditDuplicate139_202_Partial.xlsx, SHA-256 3C5D5FA52B683454E490807D8080AD386DFB971F787301226CFA4AE0569E8918; patch NAMCONV_ScopedEditDuplicate139_202_20261205_revisions.txt. Against previous: Steps changed in exactly 16 selected rows and no other cells; 1,586 ordered IDs and Not Run, flags unchanged; validator 39/39, 106 groups, 173 smoke, 1,280 Need Verification. Partial, do not publish. Revision printed revised=16; Excel cleanup hang interrupted after save, then reopened, validated and compared.

Remaining: earlier backlog lanes remain; Settings/Audit/Device 021–202 and Map Edit 557–940 need full semantic disposition beyond scoped passes. Fresh workspace, Q-013/018/019/022–038, safe Dashboard saved Move, roles/BA/export and final restore/release remain. Historical Main Map extent remains unknown.

**Next action:** Continue from this workbook with outstanding semantic review of Settings/Audit/Device and Map Edit variants, preserving evidence, type, scope, fixture and blockers. Check usage and live build/bug/fixture state before UI; do not repeat completed probes.

## Continuation: Map Edit duplicate safeguards 557–940

2026-12-05 ICT. Offline prerequisite pass for 96 Unique On duplicate Map Edit cases in 557–940: first step now requires authorized current-run synthetic fixtures and exact active-bug exclusion before attempting the duplicate. Existing entry, subject/reference types, restoration, Expected, Q-018/Q-031 and evidence remain unchanged. No UI or execution; this is not a new semantic sign-off.

Current workbook: Reports/SpecPacks/NAMCONV_Claude/Naming_Convention_Test_Cases_NAMCONV_MapEditDuplicate557_940_Partial.xlsx, SHA-256 D179C90720803E247926DDD1860395F1D027193AFD76A6C50350F2E0096B3C25; patch NAMCONV_MapEditDuplicate557_940_20261205_revisions.txt. Against previous: Steps changed in exactly 96 selected rows and no other cells; 1,586 ordered IDs and Not Run, flags unchanged; validator 39/39, 106 groups, 173 smoke, 1,280 Need Verification. Partial, do not publish.

Remaining: earlier backlog lanes remain; Settings/Audit/Device 021–202 and Map Edit 557–940 still need full semantic disposition beyond scoped passes. Fresh workspace, Q-013/018/019/022–038, safe Dashboard saved Move, roles/BA/export and final restore/release remain. Historical Main Map extent remains unknown.

**Next action:** Continue from this workbook with semantic review of outstanding Settings/Audit/Device and Map Edit variants, including evidence, fixture and cross-type scope. Check usage and live build/bug/fixture state before UI; preserve open questions and do not repeat completed probes.

## Continuation: Annotation cases 941–944

2026-12-05 ICT. Offline writing pass for four Annotation variants: require a safe authorized current-run fixture and actual persistent Name entry, block under Q-032 if unavailable, check exact active-bug exclusions, restore changed name/settings/view by Save/reload/reread and record residue. Expected and Q-032 remain unresolved; no UI or execution.

Current workbook: Reports/SpecPacks/NAMCONV_Claude/Naming_Convention_Test_Cases_NAMCONV_Annotation941_944_Partial.xlsx, SHA-256 37DDD1C6BDFC4719704985AB85CB92B7B500DD76410596EBEE101D9EB3452545; patch NAMCONV_Annotation941_944_20261205_revisions.txt. Against previous: eight changed cells only in Steps/Note of 941–944; 1,586 ordered IDs and Not Run, flags unchanged; validator 39/39, 106 groups, 173 smoke, 1,280 Need Verification. Partial, do not publish. Read-only comparison printed results before Excel cleanup hang was interrupted.

Remaining: earlier backlog lanes remain; Settings/Audit/Device 021–202 and Map Edit 557–940 still need full semantic disposition beyond earlier scoped passes. Fresh workspace, Q-013/018/019/022–038, safe Dashboard saved Move, role/BA/export and final restoration/release remain. Historical Main Map extent remains unknown.

**Next action:** Continue from this workbook with outstanding Settings/Audit/Device and Map Edit cases; inspect existing scoped evidence, exact fixture, active-bug and cleanup constraints before further changes. Check usage and live build/bugs/fixtures before UI.

## Continuation: Settings/Audit cases 023 and 033

2026-12-05 ICT. Offline writing pass for two cases: explicit live check and SKIPPED_ACTIVE_BUG gate for 164125/164127 before the exact scenario, capture originals, real Settings/Audit steps, separate restoration Saves, reload/reread and audit residue. Q-016 and written expected remain unchanged. No UI, ADO change or case execution.

Current workbook: Reports/SpecPacks/NAMCONV_Claude/Naming_Convention_Test_Cases_NAMCONV_Settings023_033_Partial.xlsx, SHA-256 39E4200A9F5F8F3F0D592B1FD714FDB827D1B723E541A9242829CCD2C14EBCD6; patch NAMCONV_Settings023_033_20261205_revisions.txt. Against previous: four cells changed only in Steps/Note of 023 and 033; 1,586 ordered IDs and Not Run, flags unchanged; validator 39/39, 106 groups, 173 smoke, 1,280 Need Verification. Partial, do not publish.

Remaining: earlier backlog lanes remain; 021–106 and 139–202, 557–944 still need full semantic disposition, previous writing passes are not sign-off. Fresh workspace, Q-013/018/019/022–038, safe Dashboard saved Move, role/BA/export and final restoration/release remain. Historical Main Map extent remains unknown.

**Next action:** Continue from this workbook with remaining Settings/Audit/Device and Map Edit cases, checking exact setup and source against existing scoped evidence. Check usage and live build/bug/fixture state before UI, preserving Q and genuine blockers.

## Continuation: Settings cases 011–020

2026-12-05 ICT. Offline writing pass for ten settings cases: 011 captures and restores Require Fixed Asset ID and Naming settings; 012–019 explicitly open the panel, expose required Parts, inspect preview and cancel/reread; 020 saves repeated Parts and restores original switches/Parts by Save/reload/reread. Target/Fixed Asset option availability, Q-010/Q-004 and authorization remain; Expected and flags unchanged. No UI or case execution.

Current workbook: Reports/SpecPacks/NAMCONV_Claude/Naming_Convention_Test_Cases_NAMCONV_Settings011_020_Partial.xlsx, SHA-256 1DF579544C8B205CF2695C77D3DD15E8863EC473E041CBC90030BB3A492DF5A0; patch NAMCONV_Settings011_020_20261205_revisions.txt. Against previous: 20 changed cells only in Steps/Note of 011–020; 1,586 ordered IDs and Not Run, flags unchanged; validator 39/39, 106 groups, 173 smoke, 1,280 Need Verification. Partial, do not publish.

Remaining: earlier backlog lanes remain; 021–106 settings/audit/downstream and 139–202 scoped Device Edit still need full semantic review, as do Map Edit 557–944 and previous writing passes. Fresh workspace, Q-013/018/019/022–038, safe Dashboard saved Move, roles/BA/export and final restoration/release remain. Historical Main Map extent remains unknown.

**Next action:** Continue from this workbook with 021–106 settings/audit/downstream and 139–202/557–944 remaining dispositions; use earlier evidence and compare actual setup, restore and blocker scope. Check usage and current build/bugs/fixtures before UI.

## Continuation: downstream cases 949–960

2026-12-05 ICT. Offline writing pass for 12 Subsite/Map/Control Panel, Rules/Reports/Audit and restricted-role cases. Added verified synthetic subject/reference IDs, actual scope/reference and permission feasibility, no notifications, explicit Save/reload and restore/reread of subject/settings/view, retention and audit/history residue. No assumption that identical Control Panel rows expose stable IDs or that historical surfaces use current name. Q-033/034/035 and Expected remain open. No UI or execution.

Current workbook: Reports/SpecPacks/NAMCONV_Claude/Naming_Convention_Test_Cases_NAMCONV_Downstream949_960_Partial.xlsx, SHA-256 71A3EF7A3A66248A0D0938C7B8883BE5CEA704413C6380BFD7FA99937682C180; patch NAMCONV_Downstream949_960_20261205_revisions.txt. Compared to prior: 24 changed cells in Steps/Note of 949–960 only; 1,586 ordered IDs and Not Run, flags unchanged; validator 39/39, 106 groups, 173 smoke, 1,280 Need Verification. Partial, do not publish. Excel cleanup hangs interrupted after saved output and comparison; reopened and validated.

Remaining: earlier backlog lanes remain; 557–944 Map Edit and 945–948 downstream have existing scoped dispositions but need comprehensive review, 139–202 Device Edit likewise. Factory defaults, Q-013/018/019/022–038, safe Dashboard Save, settings, role/BA/export and final restore/release remain. Historical Main Map extent remains unknown.

**Next action:** Continue from this workbook with outstanding Map Edit 557–944, Settings/Audit and Device 008–202; compare the earlier scoped evidence and current case prerequisites rather than repeating completed probes. Check usage and live build/bugs/fixtures before UI; retain all genuine blockers.

## Continuation: Map Create cases 365–556

2026-12-05 ICT. Offline cleanup/prerequisite writing pass for 158 cases in Project, Subsite and Main Map right-click ranges 365–556 that lacked an explicit settings restore. Preserved the other 34 rows already containing a restore step. Added authorized current-run fixtures, view-state capture, exact active-bug exclusion, restore settings/view by Save/reload/reread, retain fixtures and record IDs and map/audit/history residue. Exact subject/reference types, entries, Q and Expected remain unchanged. No UI or execution; no full semantic sign-off.

Current workbook: Reports/SpecPacks/NAMCONV_Claude/Naming_Convention_Test_Cases_NAMCONV_MapCreate365_556_Partial.xlsx, SHA-256 65B9526B51B8603E35A877D18BA00C105F7D2FB0E00F2A4A76C2F23E816338D2; patch NAMCONV_MapCreate365_556_20261205_revisions.txt. Against prior workbook: exactly 316 cells in Steps/Note of 158 rows in 365–556; 1,586 ordered IDs and Not Run, flags unchanged; validator 39/39, 106 groups, 173 smoke, 1,280 Need Verification. Partial, do not publish. Revision printed revised=158; Excel cleanup hang interrupted after save, then reopened, validated and compared.

Remaining: earlier backlog lanes remain; all 301–556 now have a restore writing pass or earlier explicit restore, not semantic approval. Map Edit 557–944 and downstream 945–960 retain earlier partial dispositions; 139–202 Device Edit needs full review. Fresh-workspace defaults, Q-013/018/019/022–038, safe Dashboard saved Move, settings, role/BA/export and final restoration/release remain. Historical Main Map extent remains unknown.

**Next action:** Continue from this workbook with 557–960 Map Edit/downstream semantic dispositions, inspect previous evidence and actual gaps before changing. Check usage and live build/bugs/fixtures before UI. Preserve Not Run, Q and genuine blockers.

## Continuation: Manage Map Create cases 301–364

2026-12-05 ICT. Offline cleanup/prerequisite writing pass for 64 Manage Map Element Create cases: preserve exact subject/reference types, add authorized current-run fixtures, known view capture, exact active-bug exclusion, restore settings/view by Save/reload/reread, retain fixtures and record IDs and map/audit/history residue. Entry, geometry and cross-type scope remain case-specific; no Expected or Q changed, no UI or execution. This is not full semantic sign-off.

Current workbook: Reports/SpecPacks/NAMCONV_Claude/Naming_Convention_Test_Cases_NAMCONV_MapCreate301_364_Partial.xlsx, SHA-256 B73A0240D8C1518E2CF429CED411B10F0B1DC074E396BCA277AC34B18A869B29; patch NAMCONV_MapCreate301_364_20261205_revisions.txt. Against previous: 128 cells changed in Steps/Note of 301–364 only; 1,586 ordered IDs and Not Run, flags unchanged; validator 39/39, 106 groups, 173 smoke, 1,280 Need Verification. Partial, do not publish. Revision printed revised=64; Excel cleanup hang interrupted after save, then reopened, validated and compared.

Remaining: earlier backlog lanes remain; 365–556 Map Create and 557–960 Map Edit/downstream still need remaining semantic dispositions. 139–202 already have scoped evidence/restore passes but still need complete review; 203–298 and 961–1586 have writing passes only. Fresh-workspace defaults, Q-023/028/029, safe Dashboard Move, settings, roles/BA/export and final restore/release remain. Historical Main Map extent remains unknown.

**Next action:** Continue from this workbook with 365–556 Map Create by entry, subject/reference and existing evidence; verify actual setup, active-bug exclusions, restoration and retained fixture policies. Check usage and live build/bugs/fixtures before UI.

## Continuation: Device Edit cases 123–138

2026-12-05 ICT. Offline writing pass for 16 Manage Device Edit cases across four types, Unique On/Off and unique/duplicate variants. Steps use current-run authorized same-type subject/reference, record originals and exact bug exclusions, distinguish rejected duplicate from later valid Save, reload both IDs and restore subject name/settings/view by Save/reload/reread. Fixtures retained and audit residue recorded. CLAR expectations remain derived and no execution is claimed.

Current workbook: Reports/SpecPacks/NAMCONV_Claude/Naming_Convention_Test_Cases_NAMCONV_DeviceEdit123_138_Partial.xlsx, SHA-256 9033D7968EA69885BC05D9405638F5C8512B69CBF00F119F08BFDED8225D6EB0; patch NAMCONV_DeviceEdit123_138_20261205_revisions.txt. Against previous: 48 changed cells only in Test Data/Steps/Note of 123–138; 1,586 ordered IDs and Not Run, flags unchanged; validator 39/39, 106 groups, 173 smoke, 1,280 Need Verification. Partial, do not publish. Revision printed revised=16; Excel cleanup hang interrupted after save, then reopened, validated and compared.

Remaining: previous backlog lanes remain; 139–202 scoped Device Edit, 301–960 Map/downstream need remaining semantic dispositions. 203–298 and 961–1586 have writing passes, not full sign-off. Fresh-workspace defaults, Q-023/028/029, safe Dashboard saved Move, settings, role/BA/export and final restore/release remain. Historical Main Map extent remains unknown.

**Next action:** Continue from this workbook with 139–202 scoped Device Edit and 301–960 Map/downstream; inspect existing semantic passes before modifying and retain source/fixture/entry/bug dependencies. Check usage and live build/bugs/fixtures before UI.

## Continuation: Device Create cases 107–122

2026-12-05 ICT. Offline writing pass for 16 Manage Create cases across four device types and Unique On/Off and unique/duplicate variants. Steps use an authorized same-type reference and real supported synthetic inputs, check exact active bug exclusions, select project at Access after Details, capture and restore settings/view and retain fixtures with audit residue. Representative Smartphone observations remain scoped; other types are derived, not execution. No UI or data change.

Current workbook: Reports/SpecPacks/NAMCONV_Claude/Naming_Convention_Test_Cases_NAMCONV_DeviceCreate107_122_Partial.xlsx, SHA-256 65EA0636F5CB6D405ED22A2AE60ED574DDD75D268BC84813E6763485B03FBCDC; patch NAMCONV_DeviceCreate107_122_20261205_revisions.txt. Against previous workbook: 48 changed cells only in Test Data/Steps/Note of 107–122; 1,586 ordered IDs and Not Run, flags unchanged; validator 39/39, 106 groups, 173 smoke, 1,280 Need Verification. Partial, do not publish. Read-only comparison printed results before Excel cleanup hang was interrupted.

Remaining: earlier backlog lanes remain; 123–202 Device Edit and 301–960 Map/downstream still need remaining semantic dispositions. 203–298 and 961–1586 have scoped writing passes, not full sign-off. Fresh-workspace default, Q-023/028/029, safe Dashboard saved Move, settings, roles/BA/export and final restoration/release remain. Historical Main Map extent remains unknown.

**Next action:** Continue from this workbook with 123–138 Manage Device Edit, inspect subject/reference, unique/duplicate behavior, Save/reload, restore and exact bug exclusions; then remaining 139–202 and Map/downstream lanes. Check usage and live build/bugs/fixtures before UI.

## Continuation: Settings cases 001–007

2026-12-05 ICT. Offline writing pass: default/first-enable cases 002/003 require a genuinely newly provisioned untouched workspace, identity and build; the previously used v40 is not assumed factory-fresh. Cases 001 and 004–007 capture settings/view, establish Rename visibility without Save where needed, cancel and reread. No UI or case execution. Factory readiness remains dependent on availability of a fresh workspace.

Current workbook: Reports/SpecPacks/NAMCONV_Claude/Naming_Convention_Test_Cases_NAMCONV_Settings001_007_Partial.xlsx, SHA-256 D909E4EBC8F07519BFD209C5BA0ED63E82734EC9511A0BDB7B483DA1AB4B9F11; patch NAMCONV_Settings001_007_20261205_revisions.txt. Compared to previous: 16 cells changed only in Test Data/Steps/Note of 001–007; 1,586 ordered IDs and Not Run, flags unchanged; validator 39/39, 106 groups, 173 smoke, 1,280 Need Verification. Partial, do not publish. Read-only comparison printed results before Excel cleanup hang was interrupted.

Remaining: earlier backlog lanes remain; factory-default execution requires a fresh workspace, 008–202 and 301–960 still require remaining semantic dispositions, and 203–298/961–1586 have scoped writing passes, not full sign-off. Q-023/028/029, Dashboard saved Move, settings, map, downstream/export, role/BA, full review and final restoration/release remain. Historical Main Map extent remains unknown.

**Next action:** Continue from this workbook with Settings/Audit/Device 008–202 and Map/Annotation 301–944; inspect exact source, defaults, restore and active-bug dependencies. Check usage and live build/bugs/fixtures before any UI. Preserve Not Run and genuine blockers.

## Continuation: Map/Dashboard edge cases 1499–1586

2026-12-05 ICT. Offline writing pass for 88 cases across Main Map and Dashboard, four types and 11 edge variants. Bulk requires a real entry, correct Rename/Unique/no-Archive settings and explicit BLOCKED if unavailable; missing values require effective-value feasibility; generated versus manual duplicates and destination-first selection are distinct. Settings/view restoration, fixture retention and residue are explicit. P-20/21 establish only one Dashboard Smartphone single preview, not Bulk or Save; Q-028/029 and Q-036/037/038 remain. No UI or execution.

Current workbook: Reports/SpecPacks/NAMCONV_Claude/Naming_Convention_Test_Cases_NAMCONV_MapDashboardEdges1499_1586_Partial.xlsx, SHA-256 C6B8A125ADF53A7F1CE7AEB33454034A7C55BA0468BF5617DD92000FDF074FDB; patch NAMCONV_MapDashboardEdges1499_1586_20261205_revisions.txt. Compared to prior workbook: 176 cells changed in Steps/Note of 1499–1586 only; 1,586 ordered IDs and Not Run, flags unchanged; 39/39 structural checks, 106 groups, 173 smoke, 1,280 Need Verification. Partial, do not publish. Revision printed revised=88; interrupted Excel cleanup hang after save, then reopened, validated and compared.

Remaining: Earlier backlog lanes remain. 203–298 and 961–1586 have scoped writing passes but not full semantic sign-off. Settings/Audit/Device 001–202, Map/Annotation 301–944, downstream 945–960, Q-013/018/019/022–038, role/BA/export, Q-023/028/029 and safe Dashboard Save need further work; final restore/release remains. Historical Main Map extent remains unknown.

**Next action:** Continue from this workbook with unresolved Settings/Audit/Device 001–202 and Map/Annotation 301–944 semantic dispositions; inspect source and known observations by exact scenario, retain genuine blockers, avoid overclaiming prior probes. Check usage and live build/bugs/fixture before UI, and do not Save pre-existing devices.

## Continuation: Manage edge cases 1455–1498

2026-12-05 ICT. Offline writing pass for 44 Manage cases across four types and 11 variants: explicit Unique On and no-Archive Bulk prerequisites; genuinely missing effective Part and feasible fixture check; generated versus manual duplicate and destination-first selection; restore/reread settings and view, retain fixtures and record residue. Exact active-bug exclusions and Q-036/037/038 remain; Expected Results unchanged. No UI or execution.

Current workbook: Reports/SpecPacks/NAMCONV_Claude/Naming_Convention_Test_Cases_NAMCONV_ManageEdges1455_1498_Partial.xlsx, SHA-256 D361A2D63E9D61221CB2F4D892C5D8EBEBE47C608E5F3ADC8A8B26F5BE8B9D90; patch NAMCONV_ManageEdges1455_1498_20261205_revisions.txt. Against previous workbook: 88 changed cells in Steps/Note of 1455–1498 only, 1,586 ordered IDs and Not Run, verification flags unchanged; validator 39/39, 106 groups, 173 smoke, 1,280 Need Verification. Partial, do not publish. Excel cleanup hangs were interrupted after saved output and comparison; reopened file was validated.

Remaining: earlier backlog lanes remain; 1499–1586 Main Map/Dashboard edge cases need entry-specific review; role/BA, missing-value feasibility, Q-023/028/029, safe Dashboard Save, settings, map, downstream/export, full semantic review and final restoration/release remain. Historical Main Map extent remains unknown.

**Next action:** Continue from this workbook with 1499–1586, separately handle Main Map and Dashboard single and bulk entry availability; preserve Q-036/037/038 and Q-028/029, select destination before manual names and restore settings/view. Check usage and live build/bugs/fixtures before UI.

## Continuation: role and missing-Part cases 1443–1449

2026-12-05 ICT. Offline writing pass for six cases 1443–1445 and 1447–1449: restricted cases require QA-lead-prepared account, user sign-in and effective Move/Edit check; no role mutation. Missing-Part cases verify the effective value at Move (including destination context) and block when unavailable. All capture and restore settings/view, retain fixtures and document residue; Q-027/Q-036 and Expected Results remain open. No UI or execution.

Current workbook: Reports/SpecPacks/NAMCONV_Claude/Naming_Convention_Test_Cases_NAMCONV_Edge1443_1449_Partial.xlsx, SHA-256 E0F03763F9903A6CE22F85BB74423EF2C860C232482688596E27D996A59C12DE; patch NAMCONV_Edge1443_1449_20261205_revisions.txt. Compared to previous: 12 changed cells in Steps/Note of those six IDs only; 1,586 ordered IDs and Not Run, flags unchanged; validator 39/39, 106 groups, 173 smoke, 1,280 Need Verification. Partial, do not publish.

Remaining: all earlier backlog lanes remain; 1455–1586 still need targeted review; role/BA and absent-value feasibility unresolved. Q-023/028/029, Dashboard saved Move, settings, map, downstream/export, full semantic review and final restoration/release remain open. Historical Main Map extent remains unknown.

**Next action:** Continue from this workbook with 1455–1586; preserve Q-036/037/038 and entry dependencies while inspecting each variant for valid setup, explicit modes, generated/manual collisions and restoration. Check usage and live build/bugs/fixtures before UI.

## Continuation: selected edge cases 1441–1454

2026-12-05 ICT. Offline writing pass for eight cases: 1441/1442 explicitly set the Unique On prerequisite and no-archive mode; 1446 no longer simultaneously requires an empty and populated Model; 1450/1451 distinguish generated collisions, 1452/1453 manual collisions and destination-before-name; 1454 restores settings and view after repeated-Parts Move. Added fixture/setting capture, exact active-bug check, safe blocked paths, retained fixtures and residue. Questions and Expected Results remain unchanged. No UI or execution.

Current workbook: Reports/SpecPacks/NAMCONV_Claude/Naming_Convention_Test_Cases_NAMCONV_Edge1441_1454_Partial.xlsx, SHA-256 E09B7378D26E3ED280B64959177BE239994D4E89ED4220A41CCC4DAB7F46DA70; patch NAMCONV_Edge1441_1454_20261205_revisions.txt. Compared to previous: 16 changed cells in Steps/Note of exactly 1441, 1442, 1446, 1450–1454; 1,586 ordered IDs and Not Run, flags unchanged; validator 39/39, 106 groups, 173 smoke, 1,280 Need Verification. Partial, do not publish. Read-only comparison printed results; Excel cleanup hang then interrupted.

Remaining: all earlier backlog lanes remain; 1443–1445, 1447–1449 and 1455–1586 still need targeted review; role/BA and absent-value feasibility unresolved. Q-023/028/029, Dashboard saved Move, settings, map, downstream/export, comprehensive semantic review and final restoration/release remain open. Historical Main Map extent remains unknown.

**Next action:** Continue from this workbook with 1443–1445, 1447–1449 and 1455–1586; preserve restricted-account and Q-036/037/038 dependencies, check entry and fixture feasibility, settings restoration and generated/manual collision distinction. Check usage and live build/bugs/fixtures before UI.

## Continuation: Dashboard Parts cases 1281–1440

2026-12-05 ICT. Offline writing pass for 160 Dashboard Parts cases: scoped entry path where applicable, effective destination/Target values, original subject versus source Archived-copy IDs, settings/view capture and restore, retained fixtures and residue. P-20/21 establish one Smartphone no-archive entry and destination preview only; Q-029 persistence and other types and Q-023 archive remain unresolved. No UI or execution; this is not full semantic sign-off.

Current workbook: Reports/SpecPacks/NAMCONV_Claude/Naming_Convention_Test_Cases_NAMCONV_DashboardParts1281_1440_Partial.xlsx, SHA-256 A915B59869ABEE32540FD7469149C91C99B0C60FFF1A60709996D1A0DF447723; patch NAMCONV_DashboardParts1281_1440_20261205_revisions.txt. Against prior workbook: 320 changed cells in Steps/Note of 1281–1440 only, 1,586 ordered IDs and Not Run, verification flags unchanged; validator 39/39, 106 groups, 173 smoke, 1,280 Need Verification. Partial, do not publish. Revision printed revised=160; cleanup hang interrupted after save, then file reopened, compared and validated.

Remaining: previous backlog lanes remain; 1441–1586 edge cases need review; Q-023/028/029, safe Dashboard Save, settings, map, downstream/export, roles/BA, comprehensive semantic disposition and final restore/release remain open. Historical Main Map extent remains unknown.

**Next action:** Continue from this workbook with edge cases 1441–1586, inspect actual variants and preserve meaningful blockers, then review remaining Settings/Device/Map/downstream case lanes and Spec Pack/Q reconciliation. Recheck usage and live build/bugs/fixtures before any UI; do not move a pre-existing device.

## Continuation: Main Map Parts cases 1121–1280

2026-12-05 ICT. Offline writing pass for 160 Main Map Parts cases: destination/Target effective values, separate subject and source Archived-copy IDs, settings and view capture/restore, retained fixtures and residue. Main Map Move entry Q-028 and archive Q-023 remain unresolved; no entry is inferred from Manage. No UI or execution, and no full semantic sign-off.

Current workbook: Reports/SpecPacks/NAMCONV_Claude/Naming_Convention_Test_Cases_NAMCONV_MainMapParts1121_1280_Partial.xlsx, SHA-256 C794923D97D2C377AD7F87E6696B3383F1FCF34543642BFB663626FFBA4B88E9; patch NAMCONV_MainMapParts1121_1280_20261205_revisions.txt. Compared to prior workbook: 320 changed cells in Steps/Note of 1121–1280 only, 1,586 ordered IDs and Not Run, flags unchanged; validator 39/39, 106 groups, 173 smoke, 1,280 Need Verification. Partial, do not publish. Revision printed revised=160; a cleanup hang was interrupted after save, then file reopened, compared and validated.

Remaining: preceding backlog lanes remain; Dashboard Parts 1281–1440 and edge cases 1441–1586 still require review; Q-023/028/029, safe Dashboard Save, settings, map, downstream/export, role/BA, full semantic and final restore/release remain open. Historical Main Map extent remains unknown.

**Next action:** Continue from this workbook with Dashboard Parts 1281–1440, preserving Q-029/Q-023 and scoped P-20/21 preview. Review real entry, destination/Target values, archived-copy identity and capture/restore; check usage and live build/bugs/fixtures before UI.

## Continuation: Manage Parts cases 1001–1120

2026-12-05 ICT. Offline writing pass extends the preceding scoped corrections to 120 Manage Move cases for Smartphone, Smartwatch and Tracker: effective destination/Target values, subject versus source Archived-copy identity, capture and restore/reread settings/view, retain fixtures and document residue. P-ARCH12 is one scoped Smartphone observation; Q-023 remains on Archive cases. No UI, fixture, setting or ADO changes; no case execution or full semantic sign-off.

Current workbook: Reports/SpecPacks/NAMCONV_Claude/Naming_Convention_Test_Cases_NAMCONV_ManageParts1001_1120_Partial.xlsx, SHA-256 D810CAE922E98ED646656EBE1782DB400DAB4E8E261C8ABC85F21166241D2144; patch NAMCONV_ManageParts1001_1120_20261205_revisions.txt. Compared to previous: exactly 240 changed cells in Steps/Note of 1001–1120; 1,586 ordered IDs and Not Run, verification flags unchanged; validator 39/39, 106 groups, 173 smoke, 1,280 Need Verification. Partial, do not publish.

Remaining: previous backlog lanes remain, except this scoped writing pass. Map/Dashboard Parts 1121–1440 still require equivalent entry-specific review; Q-023/028/029, saved Dashboard Move, settings, map, downstream/export, role/BA, full suite semantic review and restore/release remain open. Historical Main Map extent remains unknown.

**Next action:** Continue from this workbook with 1121–1440 Map/Dashboard Parts variants; inspect steps before applying effective destination values, source Archived copy identity and capture/restore, retain Q-028/Q-029/Q-023 and actual fixture/entry dependencies. Check usage, current build, exact bugs and safe fixture before UI.

## Continuation: Manage Parts cases 961–1000

2026-12-05 ICT. Offline writing pass for 40 Camera Manage Move scenarios: corrected instructions to evaluate destination Project/Subsite and selected Target plus device fields, instead of treating all components as source values. Archive steps now distinguish original subject ID from source Archived copy, scoped by P-ARCH12 and Q-023. Added original-setting/view capture and restore/Save/reload/reread, retained fixture and residue steps. No UI or case execution. This is a design pass, not complete semantic sign-off.

Current workbook: Reports/SpecPacks/NAMCONV_Claude/Naming_Convention_Test_Cases_NAMCONV_ManageParts961_1000_Partial.xlsx, SHA-256 F3559DD574B82F8F328B8E5E86BDB0EE0C33E1EB209249E34DDA3AEA22724629; patch NAMCONV_ManageParts961_1000_20261205_revisions.txt. Compared with previous workbook: 80 cells changed only in Steps/Note of 961–1000; all 1,586 IDs ordered and Not Run, verification flags unchanged; 39/39 structural checks, 106 groups, 173 smoke, 1,280 Need Verification. Partial; do not publish. The revision process printed revised=40 and file was validated after a cleanup hang was interrupted; read-only comparison and hash verified the saved file.

Remaining: all backlog lanes in previous entries remain; 961–1000 now have the scoped writing pass only. Q-023/028/029, actual saved Dashboard Move, remaining Parts cases 1001–1440, other settings, map, downstream, roles/BA, semantic review and final restore/release are open. Historical Main Map extent remains unknown.

**Next action:** Continue from this workbook with 1001–1120 Manage Parts variants, then 1121–1440 Map/Dashboard equivalents. Check each exact step and source scope; keep Q-023/028/029, original IDs and settings restoration. Check usage and live build/bugs/fixtures before UI; no pre-existing real-device Save.

## Continuation: Main Map and Dashboard Move cases 235–298

2026-12-05 ICT. Offline writing pass for 64 Main Map and Dashboard single Move cases across four types, Archive/no-Archive and uniqueness variants. Steps now select destination before manual name, explicitly block when the actual Map or Dashboard entry/fixture is unavailable, differentiate original subject and archived copy, restore/reread settings and view state, retain fixtures and record residue. Dashboard entry and destination preview P-20/21 cover one Smartphone without Save only; Main Map entry Q-028, Dashboard Q-029 and Archive Q-023 remain. No UI, fixtures, settings or ADO changed and no cases executed.

Current workbook: Reports/SpecPacks/NAMCONV_Claude/Naming_Convention_Test_Cases_NAMCONV_MapDashboardMove235_298_Partial.xlsx, SHA-256 F5EE63D7902AB436DA6DC5BE2D995391FAF0856CCB7B214DCEE958F30ABF112A; patch NAMCONV_MapDashboardMove235_298_20261205_revisions.txt. Against ManageMove203_234 Partial: exactly 192 changed cells in Test Data/Steps/Note of 235–298; all 1,586 ordered IDs and Not Run, Expected and verification flags unchanged; 39/39 structure, 106 groups, 173 smoke, 1,280 Need Verification. Partial, do not publish. This is a writing pass, not full semantic sign-off.

Remaining: all backlog lanes listed in following checkpoints remain, excluding the writing passes 203–298. Main Map Q-028, Dashboard persistence Q-029, Archive Q-023, settings/parts, Map/Annotation, downstream/export, Q-013/018/019/022–038, roles/BA, 961–1586 semantic review and final restore/release remain. Dashboard saved Move requires a safe current-run subject and appropriate access. Historical Main Map extent remains unknown.

**Next action:** Continue from this workbook with the under-reviewed Move families 961–1586; inspect exact variant steps, destination-before-name risk, identity, cleanup and scoped evidence, keeping Q-023/028/029 and genuine blockers. Before UI recheck usage, build and exact bug/fixture state; do not rerun completed probes or claim execution.

## Continuation: Manage Move cases 203–234

2026-12-05 ICT. Offline writing and evidence pass for 32 Manage single Move cases: four device types, no-archive/archive, Unique On/Off and unique/duplicate. Destination is now chosen and loaded before manually entering the name, addressing the documented P-B36 overwrite risk. Steps record subject/reference IDs, check exact bug exclusions, restore and reread touched settings/view state, retain fixtures and document audit/history/archived-copy residue. Archive cases identify the original Active subject and separate Archived copy rather than calling the original Archived, and retain Q-023. P-NAM17/19 and P-ARCH12 are scoped observations, not execution or broad archive-name proof. No UI, fixture, setting or ADO changes; all cases remain Not Run.

Current workbook: Reports/SpecPacks/NAMCONV_Claude/Naming_Convention_Test_Cases_NAMCONV_ManageMove203_234_Partial.xlsx, SHA-256 C5E510F2E4654BB6F72894DA06F0CA4654FAF74A11E2EEE584AC326A05BE6B36. Patch NAMCONV_ManageMove203_234_20261205_revisions.txt. Compared to DashboardDestination Partial: 96 cells changed, only Test Data/Steps/Note for 203–234; ordered IDs unchanged, 1,586 Not Run, verification flags unchanged; 39/39 structural checks, 106 groups, 173 smoke, 1,280 Need Verification. Partial, do not publish. Case steps are a design pass, not full semantic approval or execution readiness.

Remaining: all earlier backlog lanes still apply, except this 203–234 writing pass. Continue 235–298 entry-specific Move cases, 961–1586, unresolved settings/device/map/downstream lanes, Q-013/018/019/022–038, BA/role/export and final review/restore/release. Dashboard persisted Move requires a permitted safe current-run subject. Historical Main Map extent remains unknown.

**Next action:** Resume from this workbook. Inspect TC-235–266 Main Map and 267–298 Dashboard Move by entry and variant; apply destination-before-name, scoped entry/Archive and ID/restore corrections without claiming the unobserved entries or clearing Q-028/Q-029/Q-023. Check usage and relevant live build/bug/fixture state before any UI. Preserve original Not Run and existing genuine verification flags.

## Continuation: Q summary reconciliation

2026-12-05 ICT. Commit 1b1275c pushed the Dashboard destination-preview batch. Offline reconciliation updated Spec Pack §2D/2E and §6 Q3/Q4 plus Open Questions Q-003/Q-033/Q-036/Q-037/Q-038 summaries using already-recorded P-NAM13/14/16/17/19, P-NAM-20261204-14/16/17/21/22/23 and P-NAM-20261205-11. Earlier initial-only summary lines now identify their historical scope. Observations remain scoped; BA intent, unobserved branches and actual readiness remain open. No UI, new observation, fixture, workbook or case execution in this batch. Current workbook and SHA-256 remain the DashboardDestination Partial in the next section, 1,586 Not Run, 39/39 as last verified; do not publish.

Remaining work: all lanes listed below remain except this scoped Q summary reconciliation. Q-028/Q-029 persistence, Q-023/024, Q-013/018/019/022, Q-025–038 unresolved scope, settings/parts, roles, exports, full semantic review and final restore/release remain. QA build and exact bug states are volatile; check before UI. Pre-existing or real devices must not be moved under test-data-safety. Historical Main Map extent remains unknown.

**Next action:** Continue independent offline semantic review of still-unreconciled case ranges and §2B–2E summaries from DashboardDestination Partial. Identify safe current-run Smartphone provisioning and access for Dashboard Save/reload; check usage, live build and exact relevant bugs before UI. Keep Q-029 open, preserve settings and data, record residue. Do not repeat completed probes or claim test execution.

## Continuation: Dashboard destination preview

2026-12-05 approximately 22:27–22:29 ICT. Resume usage 0% of 5-hour and 33% weekly; later 1% / 33%. Chrome extension connected. QA About 5.0.0.1251. ADO read-only UI: 164125 and 164126 New; 164073/164112/164127/164128 were New in the prior 22:18 check, not rechecked in this continuation. ADO MCP batch call did not return. Recheck exact applicable states immediately before further affected actions. QA original tab was owned by another browser session; temporary QA and ADO tabs were closed.

P-NAM-20261205-21: Dashboard 8002 Device Tracker > Quick Actions > Manage Device > Overview access Actions Menu > Move, without Archive; choosing existing AI_QA_TEST_DEVSET_DEST_20261126 changed preview to AI_QA_TEST_DEVSET_DEST_20261126_Smartphone. Subject was an existing non-synthetic Smartphone; wizard cancelled, no Save, move, command, notification or settings change. Naming switches/Parts not reread. No case executed. Q-029 remains partial for persistence, settings, types and validation. Historical Main Map extent remains unknown. Do not Save a pre-existing subject: test-data-safety restricts modification to records created in this run.

Current workbook: Reports/SpecPacks/NAMCONV_Claude/Naming_Convention_Test_Cases_NAMCONV_DashboardDestination_Partial.xlsx, SHA-256 200F5F84BD4D453B2A6A79B4E9B0D2693239587C6E3CBCF052B6720FC7F43877. Patch NAMCONV_DashboardDestination_20261205_revisions.txt. Compared with DashboardPath workbook: only Note cells for TC-082–084 changed; 1,586 ordered IDs unchanged and Not Run; validator 39/39, 106 groups, 173 smoke, 1,280 Need Verification. Partial, do not publish. Spec Pack S16/Q29 and Open Questions Q-029 updated.

Remaining: all backlog lanes in the immediately following checkpoint remain, except the one observed destination-change preview. Saved Move/reload needs a safe subject created in the current run and verified access; Main Map Q-028 and Q-031; Q-023/024/013/018, role, failure, layout, BA and export dependencies; broad semantic review and final restoration/release remain. Existing retained devices and unknown historical map extent remain as recorded.

**Next action:** Check usage; recheck live build and applicable exact ADO bug states. Identify whether user authorization and safe current-run synthetic Smartphone provisioning permit a Dashboard saved no-archive Move; do not move an older or real device. If prerequisites unavailable, continue independent offline reconciliation of Spec Pack §§2B–2E and unresolved cases from this workbook. Preserve Q-029 until saved behavior is established; restore and log any touched settings/data and residue.

2026-12-05 ICT. Status: PARTIAL. This checkpoint reconciles the previous probe sessions, later workbook pilots and enhanced plan. It uses saved evidence and local artifacts.


## Continuation: Dashboard path and session handoff

2026-12-05 ICT. TC-082–084 now name the observed Dashboard Device Tracker > Quick Actions > Manage Device > Overview access Actions Menu > Move path from P-NAM-20261205-20. Q-029 remains for actual destination change, other configurations/types and Save/reload. Only Steps changed in those three cases; no test execution or data change.

Current workbook: `Reports/SpecPacks/NAMCONV_Claude/Naming_Convention_Test_Cases_NAMCONV_DashboardPath_Partial.xlsx`, SHA-256 `251CD73CE56601BBE558811FBE643DDAC3B2074FC8064057668C6D2AC88474B5`. Patch `NAMCONV_DashboardPath_20261205_revisions.txt`; observation and validation depth in `NAMCONV_DashboardEntry_20261205.md` and Spec Pack P-20. Compared with previous workbook: exactly 082–084 changed, 1,586 ordered IDs unchanged and all Not Run; 39/39 structural checks, 106 groups, 173 smoke, 1,280 Need Verification. Partial, do not publish. Final usage: 97% used 5-hour (3% remaining), 56% used weekly. Stop gate reached; resume only after reset when both available windows exceed 3% remaining.

Remaining work at close:
- Main Map/Dashboard Device Move 070–084, 203–298 and 961–1586: Dashboard Smartphone entry/current-project preview observed, but destination-change, settings/Parts, collision, Archive, saved/reloaded Move and other types remain; Main Map entry Q-028 and Dashboard Q-029 remain. Recheck relevant bugs/fixtures before UI.
- Settings/Audit/Device Create/Edit/Bulk 001–069, 085–094, 107–202 and 1441–1586: reconcile unresolved cases, fresh defaults, safe setup, archive branches and BA intent; 47 originally one-step cases received a writing pass, not execution or full semantic approval.
- Map Create/Edit/Annotation 052–060, 301–944: Main Map edit mode/popup/Control Panel Q-031 unresolved, Q-018 feedback, Q-032 Annotation and unobserved scenarios; 557–940 evidence/design passes are partial.
- Downstream 063–064, 095–104 and 945–958: list/search/labels, Control Panel, Rules/Reports/Audit, historical names and exports; format availability and authorization remain.
- Roles 065, 105–106, 299–300, 959–960, 1443–1444 require prepared effective restricted account; Q-019 safe Save failure, Q-022 approved layout baseline and BA/Dev decisions remain. Exact ADO exclusions must be checked before actions; 164073/164112/164127/164128 last read New, 164125/164126 not rechecked in latest pass.
- Reconcile remaining Spec Pack §§2B–2E and Open Questions, knowledge delta, all 1,586 case semantic dispositions, setup and genuine blockers. Q-013/Q-018/Q-023–Q-032 remain in their scoped lanes.
- Final batch: verify ordered IDs, metadata, changed rows, Not Run and structure against baseline; restore/reread all touched settings, account for retained fixtures, archive/audit/history and unknown historical Main Map extent; commit/push and publish only when release criteria met.

**Next action:** Check usage on resume; if either window is at least 97% used, wait for reset and preserve this checkpoint. Otherwise use current DashboardPath Partial workbook; verify live About build, exact relevant bug states and safe synthetic fixture before probing Dashboard Smartphone no-archive destination preview/Save/reload. Reuse P-20 entry observation, preserve original fixture/settings, restore and record residue, then update evidence and matching cases. Continue independent offline backlog if safe UI prerequisites are unavailable.
## Continuation: Dashboard Smartphone Move entry

2026-12-05 approximately 22:18–22:20 ICT. QA About 5.0.0.1251. Existing Dashboard 8002 Device Tracker > Quick Actions > Manage Device > Overview access Actions Menu > Move opened a Smartphone wizard; without Archive > Access displayed current Project, Target None and a Project_Smartphone preview after loading, Save enabled. Cancelled without Save; no destination, name, settings, record, command or notification changed; temporary QA/ADO tabs closed. Naming settings were not reread, so do not infer switches/Parts. P-NAM-20261205-20 and Q-029 record entry/preview only, not destination change, other types or persisted Move. Dashboard search remained Vu Dashboard 1223; historical Main Map extent remains unknown.

ADO read-only UI: 164073, 164112, 164127, 164128 New; 164125/164126 were navigated but state not successfully read in this check. Do not assume their state; recheck before affected action. Build log and ledger record this check. No case executed.

Current workbook: `Reports/SpecPacks/NAMCONV_Claude/Naming_Convention_Test_Cases_NAMCONV_DashboardEntry_Partial.xlsx`, SHA-256 `4125E91F2E69DC41D3D5D98192E0F286EE83CF42EC210D4155A640C1C09B7FB0`. Patch `NAMCONV_DashboardEntry_20261205_revisions.txt`, evidence `NAMCONV_DashboardEntry_20261205.md`. Exactly 163 rows (082–084, 1281–1440) changed in Note only; existing flags unchanged, ordered 1,586 IDs and Not Run; 39/39, 106 groups, 173 smoke, 1,280 Need Verification. Partial, do not publish. Usage at checkpoint 90% used 5-hour and 55% weekly; stop when either reaches 97% used.

Remaining work: all backlog lanes below apply. Dashboard Smartphone entry/current-project preview now directly observed; actual destination-change/Save/reload, other types, settings, validation and Archive remain open Q-029. Main Map entry Q-028, map edit Q-031, archive Q-023, export Q-024, feedback Q-013/Q-018, roles/failure/layout/BA, workbook semantic review, fixture/restore and final release remain. Original 47 one-step candidates have writing pass only.

**Next action:** Check usage first. If either window is at or above 97% used, stop feature work, ensure cleanup, checkpoint and handoff. Otherwise check current build, 164125/164126 and any other exact relevant bugs plus a synthetic fixture; then probe the Dashboard Smartphone destination-change/no-archive preview or saved Move only under authorized scope, reusing existing evidence and restoring touched state. Record depth and propagate to matching cases. Continue independent offline backlog when UI dependencies prevent a safe probe.
## Continuation: Spec Pack and question summary reconciliation

2026-12-05 ICT. Updated Spec Pack S15/S17/S18/S19 and Q23/Q24/Q30/Q31 summaries against P-NAM-20261204-11/13, P-20261205-01–05/14–19 and P-ARCH12. Corrected the archive ID description (original Active at destination, new Archived at source in that observation), marked actual Smartphone edit entries and unique Save/reload by scope, and kept unobserved variants, export formats and Main Map item editor open. Updated corresponding Q-023/Q-024/Q-030/Q-031 rows in Open Questions without changing their affected ID lists. No workbook, UI or case execution in this batch.

Current workbook remains `Reports/SpecPacks/NAMCONV_Claude/Naming_Convention_Test_Cases_NAMCONV_SearchHistoryRole_Review_Partial.xlsx`, SHA-256 `A3685BCBCFD4F3B2B5062A16EFEAE9CC8E67EE9766926DF8829CC2670CA96D91`; 1,586 Not Run, 39/39, 1,280 Need Verification as last verified. Partial; do not publish. Four question rows and eight pack lines updated, git diff --check clean; broader §§2B–2E and Q table still need reconciliation.

Remaining work: all backlog lanes below still apply, including actual Main Map/Dashboard Move entries, Q-028/Q-029/Q-031, archive Q-023, export Q-024, role/failure/layout/BA decisions, other case-by-case suite semantic review, fixture/restore and final release. Original 47 single-step candidates have a writing pass only. Historical Main Map extent remains unknown.

**Next action:** Review remaining Spec Pack/Q summaries and evidence-to-case gaps for Main Map/Dashboard Move; verify live build, exact relevant bug states and fixture state before UI. Continue independent offline workbook review while UI prerequisites are unresolved. Preserve existing verified work and all Not Run statuses.
## Continuation: search, history and restricted roles

2026-12-05 ICT. Expanded TC-099–106 with known synthetic fixture/data, separate pre/post values, name/view restoration and no notifications; restricted role cases require QA-lead-prepared effective accounts and owner sign-in, no role mutation or Move Save. Q-025/Q-026/Q-027 remain. No UI, notification or case execution. The original 47 one-step candidates (009–010, 061–062, 064–106) now all have multiple numbered steps; this does not mean execution-ready or full semantic suite review.

Current workbook: `Reports/SpecPacks/NAMCONV_Claude/Naming_Convention_Test_Cases_NAMCONV_SearchHistoryRole_Review_Partial.xlsx`, SHA-256 `A3685BCBCFD4F3B2B5062A16EFEAE9CC8E67EE9766926DF8829CC2670CA96D91`. Patch `NAMCONV_SearchHistoryRole_20261205_revisions.txt`, disposition `NAMCONV_SearchHistoryRole_20261205.md`. Exactly 099–106 changed; ordered 1,586 IDs unchanged and Not Run; no original candidate remains one-step. Initial C13 false positive on natural-language `page.` fixed to `screen`; rerun 39/39, 106 groups, 173 smoke, 1,280 Need Verification. Partial; do not publish. Usage before write 66% 5-hour, 51% weekly.

Remaining work: all backlog lanes below remain, excluding the completed writing pass for the original 47 one-step candidates. Q-025/Q-026/Q-027, Q-023/Q-024, Q-028/Q-029 and Q-031, Q-013/Q-018, roles/failure/layout/BA, other workbook semantic review, fixtures, restore and release remain open. Historical Main Map extent unknown.

**Next action:** Use current SearchHistoryRole Review workbook. Reconcile older Spec Pack §§2B–2E and Q-023/Q-024/Q-030/Q-031 summaries with saved observations; then inspect the actual Main Map/Dashboard Move entries and persistence gaps. Recheck current usage, Chrome, build, exact relevant bug states and synthetic fixture state before any UI action; do not rerun completed probes or claim cases executed.
## Continuation: Archive/list/export cases

2026-12-05 ICT. Expanded TC-093–098: Archive Rename On/Off record both IDs and unavoidable archived/audit/history residue, retain Q-023; list and format-specific exports retain Q-024, explicit format availability/download authorization and restore. S19 JSON is a candidate, not proof of support. No UI, download or case execution.

Current workbook: `Reports/SpecPacks/NAMCONV_Claude/Naming_Convention_Test_Cases_NAMCONV_ArchiveExport_Review_Partial.xlsx`, SHA-256 `981EBF501555AED158F9C57C6C2E1F22728C29E029E38419C2AF3DA4BFEBEA0E`. Patch `NAMCONV_ArchiveExport_20261205_revisions.txt`, evidence `NAMCONV_ArchiveExport_20261205.md`. Exactly 093–098 changed; 1,586 IDs in order and Not Run, 39/39 checks, 106 groups, 173 smoke, 1,280 Need Verification. Partial; do not publish. Usage before write 63% 5-hour, 50% weekly.

Remaining work: 39 of original 47 one-step candidates expanded (009–010, 061–062, 064–098); eight remain 099–106. All backlog lanes below remain open, including actual Main Map/Dashboard entry Q-028/Q-029, Map Edit Q-031, Archive Q-023, exports Q-024, BA/role/failure/layout, full suite review/restore/release. Historical Main Map extent unknown.

**Next action:** Use current ArchiveExport Review workbook. Expand TC-099–106 for Smart Search/Map labels, historical Alert/Reports and restricted role access, retaining Q-025/Q-026/Q-027 and explicit data, cleanup and no-notification constraints. Validate and then continue broader backlog; recheck build/bugs/fixtures before UI.
## Continuation: short Main Map/Dashboard Move cases

2026-12-05 ICT. Expanded TC-070–084 from single-step cases: 12 Main Map cases retain Q-028 and three Dashboard cases retain Q-029. Subject/reference/entry, Rename On/Off or duplicate validation, no-archive original ID, reload and restore are explicit. CLAR shared behavior is design evidence, not proof of these entries or persistence; relevant bug/fixture checks remain. All 15 remain Need Verification and Not Run; no UI/data action in this batch.

Current workbook: `Reports/SpecPacks/NAMCONV_Claude/Naming_Convention_Test_Cases_NAMCONV_ShortMove_Review_Partial.xlsx`, SHA-256 `B001D94B01228F374972E85472CF1803C8B19ABC34070F67B68A114DAF9407FE`. Patch `NAMCONV_ShortMove_20261205_revisions.txt`; evidence `NAMCONV_ShortMove_20261205.md`. Exactly 070–084 changed, 1,586 ordered IDs unchanged and Not Run; 12 Q-028, 3 Q-029, 15 Need Verification; 39/39, 106 groups, 173 smoke, 1,280 Need Verification. Partial, do not publish. Usage before write 59% 5-hour, 50% weekly.

Remaining work: original 47 one-step candidates: 33 expanded (009–010, 061–062, 064–092); 14 remain (093–106). All other backlog lanes remain open, including actual Main Map/Dashboard entries, Q-031 map edits, Q-023 Archive, Q-013/Q-018, role/failure/layout/BA and final suite review/release. Historical Main Map extent unknown.

**Next action:** Use current ShortMove Review workbook. Expand TC-093–106 with real Archive restore/residue, list/search/report, export and restricted-role prerequisites; preserve Q-023 through Q-027 and avoid inventing supported export formats. Verify against source and validate. Before any UI check relevant build/bugs/fixtures; do not claim cases executed.
## Continuation: scoped Smartphone Edit cases

2026-12-05 ICT. Revised TC-085–092 with Smartphone entry at Site, Subsite, Team and Project. Site/Subsite/Team unique Save/reload observed; Project P-20261204-11 established entry only, so Save is expectation from R16. Site/Subsite duplicate On observed; Team/Project duplicate On is derived and Q-013 plus exact live bug exclusions remain. Four unique cases documented + QA-derived, four duplicate cases Need Verification. Explicit fixture/entry, Save/reload and restoration added. No UI or case execution in this batch.

Current workbook: `Reports/SpecPacks/NAMCONV_Claude/Naming_Convention_Test_Cases_NAMCONV_ScopedEdit_Review_Partial.xlsx`, SHA-256 `13FEDB0AFFCDE2BEE51B0648BDACBB324874955924E3CC731E0441AAA2BC1D41`. Patch `NAMCONV_ScopedDeviceEdit_20261205_revisions.txt`, evidence `NAMCONV_ScopedDeviceEdit_20261205.md`. Only IDs 085–092 changed; ordered 1,586 IDs and all Not Run, Q-013 retained for 089–092; 39/39, 106 groups, 173 smoke, 1,280 Need Verification. Partial; do not publish. Usage before write 55% 5-hour, 49% weekly.

Remaining work: all backlog lanes below apply; 085–092 now have scoped Smartphone design dispositions and 089–092 keep Q-013. Of the original 47 one-step candidates, 18 have been expanded (009–010, 061–062, 064–069, 085–092); 29 remain (070–084, 093–106). Other types, roles and fixture preparation remain. Q-031 Main Map, Q-028/Q-029/Q-023 Move, BA, reports, export, layout and final suite review/release are open. Historical Map extent remains unknown.

**Next action:** From current ScopedEdit Review workbook expand and disposition the remaining single-step Move cases 070–084, preserving unconfirmed Main Map/Dashboard entry Q-028/Q-029 and true archive/collision dependencies. Then review 093–106, including export/role constraints. Before UI actions recheck live build, relevant bug states and fixture state; no case has been executed.
## Continuation: selected one-step cases

2026-12-05 ICT. Revised TC-009, 010, 061–062 and 064–069 with explicit setup, observations, cleanup and open questions. TC-009/010/067 use prepared Portal configurations without changing Portal; 010 retains R8 and adds Q-010. 061/062 preserve BA intent and exact active-bug exclusions; 064–067 retain report/role/layout/label dependencies; 068/069 specify independent Save/reload/restore and audit residue, with documented + QA-derived basis. TC-063 was already multi-step and unchanged. No case executed or QA data changed.

Current workbook: `Reports/SpecPacks/NAMCONV_Claude/Naming_Convention_Test_Cases_NAMCONV_SingleStep_Review_Partial.xlsx`, SHA-256 `60DE43846E52137FE568696C9D4C4C7882EFDB7946240D4BF62400CA3CF8BDB4`. Patch `NAMCONV_SingleStep_Review_20261205_revisions.txt`, disposition `NAMCONV_SingleStep_Review_20261205.md`. Exactly ten IDs changed, all 1,586 ordered IDs unchanged and Not Run; 39/39 checks, 106 groups, 173 smoke, 1,284 Need Verification (010 newly flagged). Partial; do not publish. Usage before write 49% 5-hour and 48% weekly.

Remaining work: all backlog lanes below remain, with the ten selected cases above given design dispositions; 063 already multi-step. Recount remaining one-step candidates before claiming coverage; 009/010/061–069 other than 063 revised here. Main Map Q-031, Move Q-028/Q-029/Q-023, role/BA/failure, data and release dependencies remain. Historical Main Map extent unknown.

**Next action:** Use the current SingleStep Review workbook. Review remaining one-step candidates TC-070–106 and record dispositions, preserving role, QA data and entry dependencies. Continue Main Map/Dashboard representative Move gaps after rechecking live build, relevant bug states and fixtures; do not equate design provenance with execution.
## Continuation: Main Map/Dashboard Move provenance

2026-12-05 ICT. Added scoped CLAR-NAMCONV-041 and representative preview/Save provenance to TC-1121–1440: 160 Main Map and 160 Dashboard. Entry Q-028/Q-029, all existing Need Verification flags and Q-023 on 160 Archive rows remain. Corrected the no-archive destination ID step where it had allowed a new archived ID; Expected Results and scenario titles unchanged. This is provenance clarification only, not complete case-by-case semantic sign-off or execution. No UI or fixture change.

Current workbook: `Reports/SpecPacks/NAMCONV_Claude/Naming_Convention_Test_Cases_NAMCONV_MapDashboardMove_Provenance_Partial.xlsx`, SHA-256 `A28192C8103D69D275724220AA5049F311A7EE0030D3BE76D69A64FE8E3FB522`. Patch `NAMCONV_MapDashboardMove_Provenance_20261205_revisions.txt`, evidence `NAMCONV_MapDashboardMove_Provenance_20261205.md`. Verified 320 changed rows exactly 1121–1440, Steps/Note only, all verification flags and 160 archive Q-023 retained, all 1,586 ordered IDs unchanged and Not Run; 39/39 checks, 106 groups, 173 smoke, 1,283 Need Verification. Partial, do not publish. Usage before write: 44% used 5-hour, 47% weekly.

Remaining work: all backlog lanes below still apply. Main Map 749–940 retains Q-031 and Q-018; Manage/Main Map/Dashboard Move 961–1440 now have a scoped provenance pass only, with actual entry, fixtures, per-variant behavior and Q-023 still open. Settings/Audit, Device Create/Edit, Bulk, Map Create/Annotation, downstream, role/failure/BA, full suite review and release remain. Historical Main Map extent unknown.

**Next action:** Use the current MapDashboardMove Provenance workbook. Review Main Map and Dashboard Move concrete entry availability and saved/no-archive representative gaps, keeping Q-028/Q-029 until directly established; use existing test data only after verifying fixtures. Recheck live build and relevant ADO states before UI. In parallel with unresolved UI dependencies, reconcile Settings/Audit 001–069 and single-step cases 009–010 and 061–069 using existing sources; track each case disposition.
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
