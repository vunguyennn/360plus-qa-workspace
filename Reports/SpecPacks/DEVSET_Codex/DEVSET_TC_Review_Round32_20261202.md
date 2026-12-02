# DEVSET Test Case Review — Round 32

- Workbook: `Devices_Settings_Test_Cases_Round32.xlsx`; reviewed 2026-12-02 against `Devices_Settings_SpecPack.md`, `DEVSET_Round32_Clarification.md`, Round 30 review, the impacted-areas map and the V3.5 checklist. The latest recorded probe build is 5.0.0.1250; this review did not re-read the live build.
- Verdict: **NOT READY for full-suite execution**. Ten Merge cases are explicitly not executable, and important fixture, persistence and assertion issues remain. Structural validity is not execution readiness.
- Method and limit: checked all 685 rows with the validator and heuristic scanner; inspected the 20 Critical cases' Expected/Steps for reload, the prior finding examples, all 16 new cases by group, and additional representative High/Medium cases. The 433 Critical/High cases were scanned automatically, but not every one was reviewed semantically line by line. Findings below are confirmed examples, not a claim that no other issues exist. No workbook edits, browser tests, QA data changes or ADO writes were performed.

## Counts

| Measure | Result |
| --- | ---: |
| Cases / Critical / High / Medium / Low | 685 / 20 / 413 / 192 / 60 |
| Structural checks | 39 passed / 0 failed |
| NEED VERIFICATION markers | 0 |
| Execution: Not Run | 685 |
| Planned smoke / smoke marked exactly Ready | 433 / 0 |
| Readiness: Setup pending / Ready for preparation / Not executable / Ready | 632 / 41 / 10 / 2 |
| Smoke in those readiness categories | 411 / 12 / 10 / 0 |
| Findings | 1 BLOCKER / 6 MAJOR / 2 MINOR |
| Confirmed incomplete Expected | 5 cases in one mapped group (RV32-007); no suite-wide vague-Expected count claimed |
| Pack 2B surface verdicts: COVERED / PARTIAL / MISSING / OUT | 0 / 12 / 0 / 3 |

The scanner's 62 flagged cases are hints, not confirmed defects: a preview or Cancel case is not a failed CRUD case just because it does not commit. The 2 OUT surfaces detected as likely missing by the scanner are already excluded by prior user scope; REST is the third explicit OUT surface. `Ready for preparation` and `Setup pending` are not execution-ready.

## Impacted areas

PARTIAL means the workbook has relevant definite assertions but at least one execution, completeness or fixture dependency is unresolved; it is not a product defect verdict. Scope exclusions follow the prior Round 30 review and user decisions.

| Pack / map surface | Representative cases | Verdict and limitation |
| --- | --- | --- |
| S1 Devices settings | 002–017, 125, 137 | PARTIAL: both switches, Save/reload, Cancel and offline failure specified; isolated workspace and owner setup needed; 004 needs a fresh workspace. |
| S2 Create device | 018–033, 127–129, 174–202 | PARTIAL: real Save across in-scope types and Require branches; fixture setup needed; 086 and counterparts need a concrete post-reload read. Emitter/Receiver excluded by user. |
| S3 Device Details | 034–041, 150–153, 203–210 | PARTIAL: edit and validation covered; historical whitespace bug 164111 is excluded in affected cases pending a fresh state check. |
| S4 List and export | 042–047, 100–113, 679–683 and counterparts | PARTIAL: filtered CSV and selection-mode visibility have separate cases; cases 105/107 have contradictory view-state instructions and 047 retains stale provenance. Full Excel/JSON file verification is not asserted here. |
| S5 single/bulk Move | 048–070, 684–693 and counterparts | PARTIAL: commits exist, but persistence and destination navigation need work (RV32-003/004). |
| S6 Naming Convention | 071–073, 163, 321/438/555/672, 684–693 | PARTIAL: preview and saved-name cases are distinct and both None/Alpha Expected have sources; fixtures, isolated setting and restore prerequisites still apply. |
| S7 Audit | 074–077, 172 | PARTIAL: before/after baseline was added, but actor/time filter and exact new-row comparison still require care; audit access and isolated setting changes needed. |
| S8 Security Roles | 078–082, 126, 173 and counterparts | PARTIAL: role visibility and hidden Move covered, but a restricted role/session is not prepared. |
| S9 Archive/Delete/Merge | 089–099, 130 and counterparts | PARTIAL: Archive/Delete have real commits; ten Merge cases remain excluded (RV32-001). Exact irreversible action and cleanup need an approved disposable fixture. |
| S10 REST API | Pack S10, 143299/143331 | OUT: explicitly excluded from this UI workbook; 143331 historically New, recheck before future execution. |
| S11 other workspace types | Pack S11, 146120/146179/146180 | OUT: prior execution scope is Plus; no cross-workspace coverage claimed. |
| S12 Portal Targets | 083–087 and counterparts | PARTIAL: enable/disable and dependency represented; isolated Portal environment and owner approval needed, plus the post-reload read in 086. |
| S13 Smart Search, Map, Alert, History | 122–124, 169–171 | PARTIAL: user clarified Fixed Asset ID must not be displayed on Map/Alert/History; controlled device/location/alert/history fixtures and appropriate access remain prerequisites. |
| S14 localization | Pack S14 | OUT: French/Arabic previously excluded; not a claim of localized coverage. |
| S15 restricted Settings deep link | 081, 126, 173, 694 | PARTIAL: 694 now expects redirect to User Profile per QA lead; restricted user/session and exact route are still setup dependencies. |

## CRUD and persistence

| Object / operation | Cases | Real commit | Persistence / downstream / cleanup | Assessment |
| --- | --- | --- | --- | --- |
| Devices settings enable/change/disable | 007–011, 074–076 | Yes | Reload and audit cases exist; notes now request restore + reload + re-read | PARTIAL: isolated environment and approval required. |
| Settings unchanged / Cancel / failure | 012, 077, 125, 136, 137 | Save for unchanged/failure; Cancel for controls | Baseline in 077; 137 specifies Offline then restoration | PARTIAL: no actual test or fresh isolated workspace in this review. |
| Create device | 019/021/023, 086 and mapped cases | Yes | 019 explicitly reloads and opens detail; 086 reloads without telling tester where/how to re-read tracker | PARTIAL: RV32-003. |
| Edit Fixed Asset ID | 034–041, 203–210 | Yes in positive flows | Reload checks exist; relevant active-bug exclusions and test data apply | PARTIAL. |
| Move with/without archive | 055–063, 684–693 and mappings | Yes | 055/057/058 add identity and reload, but 059–063 omit explicit persistence; 684–693 do not direct navigation to destination after leaving source space | PARTIAL: RV32-003/004/007. |
| Archive-only / Delete | 098–099, 130 and mappings | Yes | 099 reloads and asserts Camera absence; 098 lacks independent reload; irreversible cleanup needs an owned disposable fixture | PARTIAL. |
| Merge | 093/094 and four counterparts each | Yes in authored steps | No safe prepared Log/Collect fixture, pre/post baseline and remediation; no post-reload assertion | BLOCKED for execution: RV32-001. |
| Portal Targets | 083–087 | Yes | Dependency and restoration referenced; isolated Portal setup and owner required | PARTIAL. |

## Findings

| ID | Severity | Cases | Finding and proposed repair |
| --- | --- | --- | --- |
| RV32-001 | BLOCKER | 093, 094, 273, 274, 390, 391, 507, 508, 624, 625 | All ten explicitly say `Not executable` and exclude themselves pending safe synthetic Log/Collect history, a pre-Merge baseline and approved remediation. Keep excluded until the owner provides these; then specify stable source/destination identities, exact pre/post records and reload. |
| RV32-002 | MAJOR | 282/399/516/633; broader 468 parity cases require fixture audit | The new scope gate adds a dependency but does not map conflicting fixture identities. Site 282 still says the same retained fixture as the previous case while requiring it in Blank Site 3; its fixed Steps and Expected also name that exact globally constrained record. Provide a verified per-space fixture, source and destination mapping and a safe method when names collide; retain the user's parity-Expected decision rather than silently substituting values. |
| RV32-003 | MAJOR | 059/253/370/487/604; 060–063 and their counterparts; 086/266/383/500/617 | Real commits are not all followed by an independently observable persistence check. 059 and 063 (Critical) return to Manage without Refresh/root re-entry; 086 refreshes but never directs a search/open and exact read of the created Tracker. Add reload/re-entry, locate the precise source and destination by identity, and assert state after reload. |
| RV32-004 | MAJOR | 684–693 | After Move the Steps say reload the Devices list and find the device in the destination, but give no navigation to the named destination Project or a search using the *new* generated name. For Site/Subsite/Team/Project entry points the source view may no longer contain the moved device. Add literal destination navigation, generated-name lookup, identity and field readback; add an explicit source-absence check only where supported. Keep identical Expected within each five-case group. |
| RV32-005 | MAJOR | 105/285/402/519/636 | Expected 2 says no column is left unticked after toggling Fixed Asset ID back on, but initial state specifies only Fixed Asset ID and Target Singular; other user-selected columns may already be unticked. Capture all initial chooser ticks and assert that Fixed Asset ID is restored and every other column retains its captured state. |
| RV32-006 | MAJOR | 105/285/402/519/636 and 107/287/404/521/638 | Test Data still contains old inline cleanup forcing Fixed Asset ID ticked or Device Name ascending and clearing search, while a later line and Note require restoring the exact prior state. This conflicting instruction can overwrite a tester's remembered settings. Replace the inline cleanup as well, and distinguish arranging the initial test sort from restoring the recorded original. |
| RV32-007 | MAJOR | 058/252/369/486/603 | Expected 2 instructs the tester to “compare” identifiers and re-read a value but states no pass/fail relationship. Make it measurable: the destination ID differs from the recorded source ID and the destination Fixed Asset ID equals `AI_QA_TEST_FAID_COPY_40` after reload; retain the existing identical Expected across counterparts. |
| RV32-008 | MINOR | 047/241/358/475/592 | Notes say selected-row scope is covered by separate export cases, but 679–683 now check Export is hidden and do not export a selected CSV, in line with the latest clarification. Update stale notes and historical `Smartwatchs` input wording to make the current approved spelling and the selection-mode scope unambiguous. |
| RV32-009 | MINOR | 679–694 | The new cases place the authoritative CLAR in the Note narrative, while `Source` and `Assertion evidence` still cite earlier anchors that do not support all new Expected Results (especially 694 and selected Export). Add `CLAR-DEVSET-R32-20261202` and, for Alpha, 162659/139875 to the relevant source/assertion lines. |

## Missing or incomplete cases / repair candidates

- **Critical | Lifecycle | Verify forced-archive Move persists the exact Archived source and Active destination after reload** — S5/S9; repair 059 and four counterparts.
- **Critical | Lifecycle | Verify both source and destination records for each Camera after bulk archive-Move and reload** — S5/S9; repair 063 and four counterparts, capture IDs and the pre-Move baseline.
- **High | Lifecycle | Verify saved generated name and Fixed Asset ID in the named destination after Move** — S5/S6; repair destination navigation in 684–693.
- **High | UI | Verify toggling Fixed Asset ID preserves every previously configured column** — S4; repair 105 and counterparts.
- **High | Data | Verify pre/post Merge history and identity after reload** — S9; repair 093/094 and counterparts when safe fixtures and remediation are available.
- **High | Create | Verify Tracker after Targets-Off creation and reload** — S2/S12; repair 086 and counterparts with exact device lookup and Active readback.

## Open dependencies

1. QA owner: provide synthetic, attributable Merge history and approved remediation for the ten excluded cases.
2. QA owner: provide per-entry-point owned fixtures and collision-safe mapping while preserving the agreed parity assertions.
3. QA lead: provide a restricted session and exact Settings > General route for 694; its expected redirect is already confirmed.
4. Before execution, recheck live build and relevant bug states, and obtain the isolated workspace and settings-change approval required by the selected batch. None of those checks was performed as part of this read-only review.
