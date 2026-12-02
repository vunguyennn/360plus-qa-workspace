# DEVSET Test Case Review — Round 30

- Workbook: `Devices_Settings_Test_Cases_Round30.xlsx`, one sheet, 669 cases, reviewed 2026-12-02.
- Baseline: `Devices_Settings_SpecPack.md` (initial build 5.0.0.1220; later UI observations through 5.0.0.1250), `DEVSET_Round30_Questions.md`, `DEVSET_Round11_Parity_Matrix.md`, `360Plus_Impacted_Areas_Map.md`, and the test-data ledger.
- Verdict: **NOT READY for full-suite execution**. Ten cases explicitly say Not executable, including five Critical Merge cases; there are execution defects and gaps described below. The 39/39 structural checks do not establish functional readiness.
- Review boundaries: read-only review; no browser, product test, workbook modification, notification, or ADO write. 669 rows and 417 Critical/High rows were included in the structural and heuristic scan; representative flagged source cases and their space counterparts were manually inspected. This report is not a claim of a line-by-line semantic audit of all 417 high-priority cases. Counts of heuristic flags are leads, not confirmed defect counts.

## Counts and readiness

| Measure | Result |
|---|---:|
| Cases / Critical / High / Medium / Low | 669 / 20 / 397 / 192 / 60 |
| Structure validator | 39 passed, 0 failed |
| NEED VERIFICATION marker / NEEDS CLARIFICATION in Expected | 0 / 0 |
| Execution Not Run | 669 |
| Planned smoke / exactly `Readiness: Ready` smoke | 417 / 0 |
| Readiness: Setup pending / Ready for preparation / Not executable / Ready | 500 / 153 / 10 / 6 |
| Findings | 1 BLOCKER, 7 MAJOR, 2 MINOR |
| Pack 2B surfaces: COVERED / PARTIAL / MISSING / OUT | 0 / 12 / 0 / 3 (see rationale below) |
| Confirmed vague/incomplete Expected examples | 3 source cases, at least 7 mapped counterparts (RV-003, RV-005, RV-006); not a suite-wide count |

`Ready for preparation` is not the same as execution-ready. Six cases say `Ready`, but all are Medium. The structural validator says `Design status: Defined` on all 669; it does not assess whether a fixture exists, an action can be performed, or the expected data is sufficient.

## Impacted areas

Verdicts describe review coverage and readiness, not test results. A PARTIAL surface has some definite assertions but material remaining variants, fixture, traceability or execution gaps. These are conservative assessments, not a count of product defects.

| Surface (pack 2B) | Examples | Verdict / gap |
|---|---|---|
| S1 Devices settings | 001–017, 131–137 | PARTIAL: both switches and reload present; restore instructions do not consistently require reload/re-read (RV-004); fresh default requires setup. |
| S2 New Device | 018–033, 127–129, 138–149, 174–202 | PARTIAL: four in-scope types and both settings; fixture setup and independent persistence checks remain incomplete. Emitter/Receiver were explicitly excluded in later scope. |
| S3 Device Details | 034–041, 150–153, 203–210 | PARTIAL: edits, boundaries and archived state exist; whitespace cases match New bug 164111 and must be excluded while New. |
| S4 List/search/sort/export | 042–047, 100–113 and counterparts | PARTIAL: CSV selection conflict, inherited fixtures outside a space, persisted view restoration (RV-002/003/004). Excel/JSON have menu coverage but not complete field-by-field verification in this suite. |
| S5 single/bulk Move | 048–070, 163 and counterparts | PARTIAL: real commits present, but identity, destination verification, fixtures and cleanup need work (RV-002/005/007). Exact Receiver archive-hang scenario is excluded by earlier user scope; 164073 remains New. |
| S6 Naming Convention | 071–073, 163, 321/438/555/672 | PARTIAL: expected preview clarified, but five cases need explicit data and setup and are Cancel-only for preview; no saved-name persistence in that scenario (RV-007). |
| S7 Audit Logs | 074–077, 172 | PARTIAL: audit entry assertions present; absence/new-row tests lack a clear before/after baseline and restore verification (RV-006). |
| S8 Security Roles | 078–082, 126/173 and counterparts | PARTIAL: permissions inventory and hidden Move expectation are defined; restricted role and session remain to be prepared. |
| S9 archive/deleted/merge | 089–099, 130, counterparts | PARTIAL: lifecycle and confirmation cases present, but ten Merge cases cannot currently be executed (RV-001); screenshot/probe observations are not execution evidence. |
| S10 REST API | 143299, 143331 in pack | OUT: explicitly excluded in the user's earlier probe scope; 143331 New. Not covered by this UI workbook. |
| S11 other workspace types | 146120/146179/146180, 141097 | OUT: prior user scope limits execution to 360 Plus; no cross-product coverage claimed. |
| S12 Portal Targets dependency | 083–087 and counterparts | PARTIAL: toggles, hidden fields and restore are represented; isolated Portal workspace and access need setup, and 086 lacks independent persistence (RV-005). |
| S13 Smart Search, Map, Alert and History | 122–124, 169–171 | PARTIAL: expected ID absence clarified; located-device, alert and history fixtures are not ready. Search and report presentation need source-specific evidence. |
| S14 French / Arabic | Pack S14 | OUT: explicitly excluded by earlier user scope; no localization claim. |
| S15 restricted Settings user | 081, 126, 173 | PARTIAL: hidden-menu and hidden-Move expectations defined, but restricted session and role preparation are outstanding; deep-link denial is not established. |

Layout measurements, REST and other workspace types are also outside this review's claimed UI coverage; do not infer their correctness from this workbook.

## CRUD and persistence review

| Object / operation | Cases | Commit | Persistence / downstream / audit | Assessment |
|---|---|---|---|---|
| Devices settings enable/change/disable | 007–011, 074–076 | Yes | Reload in 007–011; audit 074–076 | PARTIAL: restoration via Save is described but independent reload/re-read of original settings is not consistently required. |
| Devices settings unchanged / Cancel / failure | 012, 077, 125, 136, 137 | Cancel and controlled failure; 077 Save | 077 lacks reliable pre-save audit baseline; 137 omits a concrete failure and restore-network action | PARTIAL. Cancel is appropriate for a Cancel test, not counted as update coverage. |
| Create device | 018–023, 127–129, 174–202 | Yes in positive flows | Some reopen, but 019/021/023 and 086 do not explicitly reload or re-enter from root; data and cleanup vary | PARTIAL. |
| Edit Fixed Asset ID | 034–041, 203–210 | Yes in positive flows | 203–210 include reload; active whitespace bug excluded | PARTIAL: setup and restore of shared setting required. |
| Move / archive | 055–063, 098, 160 and counterparts | Yes | Some return to Manage but lack explicit identity/copy comparison after reload and downstream/audit verification | PARTIAL. 163 is intentionally a preview/Cancel case, not a completed Move. |
| Merge | 093/094 and four counterparts each | Yes in authored steps | Fixture history creation, safe remediation and approval are unspecified | BLOCKED for execution by the workbook's own readiness labels; no production history should be used. |
| Delete Camera / Smartphone | 099, 130 and counterparts | Yes | 130 reloads; 099 checks Deleted filter but does not reload; permanent deletion is separately gated | PARTIAL; compare scope and cleanup. |
| Portal Targets | 083–087 | Yes for enable in 084/087 | Restore original portal setting mentioned; re-read after restore not consistently specified | PARTIAL; isolated workspace and portal owner needed. |

Heuristic scanner classified 70 cases as flagged, but its Create/Read/Update/Delete labels overlap and it treats some dialog buttons as commits; therefore its raw CRUD x mode counts are not confirmed coverage totals. For example 048/050 are valid dialog checks, not committed Moves, and 012/136 are legitimate Cancel controls, not CRUD failures by themselves.

## Findings

| ID | Severity | Cases / evidence | Finding and recommended fix |
|---|---|---|---|
| RV-001 | BLOCKER | 093, 094, 273, 274, 390, 391, 507, 508, 624, 625 | Ten cases, including five Critical, explicitly say `Readiness: Not executable`: no approved way to create two owned logs and one collect and no safe merge remediation plan. Define synthetic fixtures, baseline identity/counts, owner and approved cleanup, or clearly exclude these cases from an execution batch. |
| RV-002 | MAJOR | 282/399/516/633 and 101/102 equivalents; 468 parity clones as review population | Space cases inherit Manage fixture names, locations and setup verbatim. E.g. Site 282 requires `AI_QA_TEST_DEVSET_LISTSEARCH_101` in project `AI_QA_TEST_DEVSET_DEST_20261126`, while the ledger records that fixture under a Team project; the Site entry is Blank Site 3. The generic instruction to prepare records in each space does not reconcile the same named existing fixture. Create a per-space fixture and destination mapping and check each case's scope, without changing agreed parity expectations. |
| RV-003 | MAJOR | 047, 241, 358, 475, 592 | Expected says one CSV row for each **selected** Smartwatch, yet Steps only filter the list and click Export; no row is selected and the filter can include other device types. Specify whether export is filtered-all or selected, add selection when required, and assert the complete row set and type label. |
| RV-004 | MAJOR | 007–011, 074–076; 105/107 and counterparts | Shared-setting cleanup commonly says restore via Save but omits reload and re-read; 008 makes restoring the recorded Off conditional. 107 says record original sort yet cleanup forces Device Name ascending and clears remembered search instead of restoring captured values. Record and restore exact previous settings, filters, sort and columns, then reload/re-read. |
| RV-005 | MAJOR | 019, 021, 023, 055, 057, 086, 099 and counterparts | Positive create/move/delete flows lack an explicit independent reload or root re-entry plus exact record identity and saved values in at least these examples. 055 says the *same* device with no archive copy but Steps do not capture a stable identity or compare source/destination after reload; 086 saves but does not re-read the tracker. Add identity/count capture, reload and exact source/destination/list/detail assertions. |
| RV-006 | MAJOR | 074–077, 172 | Audit assertions search for an event without fixing actor/time range or a pre-save baseline. Particularly 077 asserts no new row but does not capture a before count/last ID; an existing row can cause an ambiguous result. Capture filter, timestamp and baseline, then compare exactly the changed field and record restore audit separately. |
| RV-007 | MAJOR | 163, 321, 438, 555, 672 | The new naming preview cases use a generic `prepared Smartphone`, destination and Target, without literal names, Target value, Fixed Asset ID, isolated setting setup or a deterministic restore/re-read procedure. They only Cancel; they do not prove saved name or persistence. Define fixtures and values, provide an authorized setting/restore plan and add an independently scoped committed Move/persistence case. |
| RV-008 | MAJOR | 137 (compare 125) | Step 5 says Save under a controlled failure but gives no executable way to induce it, and Steps reload without explicitly restoring connectivity although Expected requires it. Use an owner-approved isolated failure method, state when the request is prevented from reaching the server, restore connectivity, and then reload. |
| RV-009 | MINOR | 098, 278, 395, 512, 629 | Steps call the action `Archive and Create Copy`, Expected calls it `Archive and New Copy`; verify the actual approved UI label and use one exact label. |
| RV-010 | MINOR | 038 and 232/349/466/583 | Notes still include older `Expected = current site behaviour` and `Q-017 ... stays open for BA`, alongside the later QA clarification requiring validation and an explicit 164111 exclusion. The current Expected is clear, but stale provenance conflicts and can mislead. Mark the old text superseded and keep the current bug exclusion. |

## Missing or incomplete case candidates

These are gaps to verify and author, not a claim that every similar keyword is absent from all 669 rows.

- **High | Persistence | Verify a created device is reopened from its owning space after browser reload with exact Fixed Asset ID and type** — S2/S3; at least one per type/state and space where not already covered; use 019/021/023/086 as repair candidates.
- **Critical | Lifecycle | Verify Move without archive preserves captured device identity and exact Fixed Asset ID after reload in source and destination** — S5; repair 055 and its space mappings.
- **Critical | Lifecycle | Verify Move with archive persists exactly one archived source and one active destination after reload, including Fixed Asset ID** — S5/S9; repair 057/058 and mappings; cover approved device types and exact active-bug exclusions.
- **High | Audit | Verify unchanged Save creates no new Devices audit record by comparing pre/post baseline** — S7, repair 077; retain restore/audit context.
- **High | Export | Verify filtered and selected CSV scope separately with mixed Smartwatch/non-Smartwatch fixtures** — S4, repair 047 and mappings; assert row set and spelling.
- **High | Naming | Verify saved Move name for destination Target None and selected Target after reload** — S5/S6, separate from preview cases 163 and mappings; the user's approved None oracle applies only as documented in P-R28-01.
- **High | Data | Verify Merge destination and source retain exact pre/post identities, log/collect counts and behavior after reload** — S9; requires owner-provided synthetic history and safe remediation before it can be run.
- **High | Permissions | Verify direct navigation to Settings is denied for a user lacking Workspace Admin Configuration** — S15; exact denial behavior needs an approved rule and restricted session; do not assume menu hiding proves deep-link denial.

## Open questions and execution dependencies

1. Can the QA owner provide an isolated 360 Plus workspace with safe, attributable log/collect fixtures and an approved remediation plan for the ten Merge cases?
2. Which exact owned record and destination should each Site/Subsite/Team/Project parity case use, and which source/destination visibility is expected after a Move across space boundaries?
3. What is the approved direct-URL response for a user without Workspace Admin Configuration? Current clarification covers only the Settings menu being hidden.
4. What method is approved to simulate a settings Save request that does not reach the server in an isolated environment, and how is network state restored?

Live ADO read on 2026-12-02: 143331, 164073, 164111 and 164112 are New. Exclude their exact active scenarios as instructed, and recheck before execution; the Receiver issue is separately outside the user's selected type scope. No bug was filed or updated.

The prior user decisions to apply Manage Expected Results to all four space entry points and to use observed Target-None preview as Expected remain in force. They do not establish that a copied fixture is in each space or that a full Move was executed.
