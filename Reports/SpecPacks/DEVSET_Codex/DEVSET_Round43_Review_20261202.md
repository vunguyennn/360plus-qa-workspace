# DEVSET Round 43 review — 2026-12-02

Workbook: Devices_Settings_Test_Cases_Round43_Maps.xlsx (457 cases; validator 39/39). Scope: TC-DEVSET-757–828, the six requested map entry points, four device types and Move On/Off archive branches; this is not a full audit of the other 385 cases. Sources: Devices_Settings_SpecPack.md P-R44–P-R51, CLAR-DEVSET-R49, and prior Round 40/41 review notes. Historical probe build 5.0.0.1250; no UI testing or ADO changes in this review.

**Verdict: READY WITH FIXES for the requested design coverage; NOT execution-ready.** All 72 requested matrix cases exist, but some assertions and device-specific routes need clarification. Findings: 0 BLOCKER, 3 MAJOR, 2 MINOR. Requested missing surface/type/branch combinations: 0. Six surfaces have scenario coverage, but no six-surface saved Move results were demonstrated by P-R50/P-R51. All 72 cases are Not Run and setup pending. The workbook validator reports 0 Need Verification, which must not be interpreted as 72 ready cases or validated outcomes. The 48 archive cases use an ambiguous Fixed Asset ID assertion; no general vague-word defect count is claimed for the other 385 cases.

## Six-screen coverage matrix

Each cell lists case IDs for On without archive, On with archive, Off with archive, respectively. Coverage means authored scenarios only; it does not indicate a pass or execution readiness.

| Surface | Camera | Smartphone | Smartwatch | Tracker | Probe route evidence |
|---|---|---|---|---|---|
| Dashboard Fullscreen Map | 757–759 | 760–762 | 763–765 | 766–768 | P-R51: smartphone dialog, cancelled |
| Dashboard Splitscreen Map | 769–771 | 772–774 | 775–777 | 778–780 | P-R51: smartphone dialog, cancelled |
| Project Controller Map | 781–783 | 784–786 | 787–789 | 790–792 | P-R51: smartphone dialog, cancelled |
| Project Overview Live Map | 793–795 | 796–798 | 799–801 | 802–804 | P-R51: smartphone dialog in new tab, cancelled |
| Project Dashboard Fullscreen Map | 805–807 | 808–810 | 811–813 | 814–816 | P-R50: smartphone dialog, cancelled |
| Project Dashboard Splitscreen Map | 817–819 | 820–822 | 823–825 | 826–828 | P-R50: smartphone dialog, cancelled |

24 cases cover On/non-archive, 24 On/archive, 24 Off/archive; each specifies Save, reload, checking Manage records, and restoring saved settings. These are Move lifecycle cases, not an assessment of general map features or the entire Devices Settings suite. Created and deleted fixtures are setup/cleanup dependencies, not separately asserted CRUD coverage. Non-archive cases check the original ID and archive baseline; archive cases check source/destination records without assuming an ID swap. Audit-log verification is not in these 72 cases; P-R49 documents that settings saves and moves leave audit history, so cross-reference or add a focused audit case if audit is in scope.

## Findings

| ID | Severity | Cases | Problem and proposed correction |
|---|---|---|---|
| RV43-01 | MAJOR | 48 archive cases: second and third ID in every matrix cell | Expected 3 says “relevant recorded Fixed Asset ID” for the source archive without defining whether it equals the pre-Move ID. P-R49 reports the same Fixed Asset ID in both Camera records; CLAR-R49 applies the expected across types. Specify that the destination Active and source newly Archived record each show the exact pre-Move recorded Fixed Asset ID, retaining the identity/baseline safeguard. If a type-specific exception is intended, identify it and mark for clarification. |
| RV43-02 | MAJOR | 18 Camera cases: 757–759, 769–771, 781–783, 793–795, 805–807, 817–819 | Step 5 directs all types to device Overview; P-R50/P-R51 sampled smartphone only, while actual Camera Map move P-R47/P-R49 used Access. The user directed application of sampled expectations to other types, but that does not establish an Overview control for Camera on each surface. Explicitly distinguish the extrapolated route; use the device-specific observed Access route where applicable, or mark the exact Camera surface route NEED VERIFICATION and retain the stop/NOT TESTED instruction. Do not call a missing assumed control a defect. |
| RV43-03 | MAJOR | 757–828 | No prepared map-visible fixture or verified cleanup/retention plan exists in the cases; P-R49 could not establish safe Smartphone/Smartwatch/Tracker locations and left Camera archive history. The cases correctly stop if unavailable, but all remain setup pending. Before execution, prepare the named or equivalent owned fixture, source/destination, location mechanism, shared-settings authorization and an approved cleanup/retention plan, including owner. This is a readiness gap, not a product failure. |
| RV43-04 | MINOR | 24 On/archive cases, second ID in each matrix cell | P-R50/P-R51 observed Archive selected by default and Next disabled with empty confirmation. Expected checks Next but never the initial selected option; step 7 selects Archive before inspecting it. Inspect before selection and assert Archive is initially selected for the sampled scenario, with the provenance and extension to other types clearly identified. |
| RV43-05 | MINOR | 757–804, especially 793–804 | P-R51 uses Quick Filter to find markers and the Live Map smartphone opens a new tab. The workbook omits the filter fallback and states the new-tab behavior for every Live Map device type even though only smartphone was sampled. Add a restore-original-filter instruction if filtering is needed; qualify the new-tab behavior for other types as user-directed extrapolation pending verification. |

The scanner's 48 VAGUE-EXPECTED flags were manually checked against the three repeated Expected templates; the material ambiguity is grouped in RV43-01, not counted as 48 independent findings. The 24 On/non-archive expected templates and 24 Off/archive templates correctly distinguish offered choices. The archive confirmation behavior matches the observed dialog in P-R48 and P-R50/P-R51; saved behavior across six specific surfaces is agreed/inferred design, not direct probe evidence. In P-R50/P-R51 switch state was not read concurrently with dialogs; P-R48 establishes Off behavior for four types on the main Map, and P-R49 confirms Camera saved archive on the main Map. Neither proves Off or a saved move on these six surfaces. User direction extends the sampled expectation to the other device types; it does not turn those cases into executed evidence.

## Proposed case changes and open questions

- Amend the existing 48 archive cases to compare both records' Fixed Asset ID to the recorded pre-Move value; confirm archive identity against the captured baseline. Q-R40-03 remains open when association is ambiguous.
- Amend the 18 Camera routes and 12 Live Map new-tab statements to distinguish the smartphone sample from type-specific observed or unverified routes. Q-R40-01 remains open for the exact type-specific controls, even though six smartphone routes are sampled.
- Amend the 24 On/archive cases to inspect and assert default selection before changing it. Add filter fallback and restore the recorded filter if changed.
- Q-R40-02 remains open: who prepares each map-visible test fixture and approves location, source/destination and post-Move recovery/retention? No fixture is claimed to exist.
- If Audit Logs are within the requested scope, add a focused case for a permitted Move and settings restore with exact field-level expected values anchored to a suitable audit probe; do not invent them.

Workbook was not changed. No case was executed and no product defect was filed.
