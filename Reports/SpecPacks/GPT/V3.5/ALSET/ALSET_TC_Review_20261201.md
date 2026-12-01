# Review: Alerts_Settings_Test_Cases_TC-ALSET_Rev2_Final2.xlsx

| Field | Value |
|---|---|
| Workbook | `Alerts_Settings_Test_Cases_TC-ALSET_Rev2_Final2.xlsx` (Downloads, 30 KB, 2026-12-01 13:10), 83 cases, 20 group rows. Workbook not edited; review done on a copy and its text dump |
| Spec Pack | `Reports\SpecPacks\Alerts_Settings_SpecPack.md` (rounds 1-3f, build 5.0.0.1248) |
| Reviewer / date | Claude, 2026-12-01 (read-only: no browser, no QA data) |
| Verdict | **NOT READY** (1 BLOCKER: test fixtures that do not exist). Content quality is high; the suite cannot be executed as written until the fixtures, label constant and counts are fixed |

## 1. Counts
| Item | Value |
|---|---|
| Validator `check_tc_xlsx.ps1` | 38 PASS, **1 FAIL (C13)**. C13 is a **false positive**: the rule matches `page.` and fires on the plain step text "Reload the page." in 12 cases (011, 014-018, 035, 062, 063 and others). Not a workbook defect; reword to "Reload the browser tab" or fix the regex |
| Priority / smoke | Critical 0, High 31, Medium 52, Low 0; @smoke 31 = High 31 (C39 PASS) |
| NEEDS CLARIFICATION | 19 cases, each with `Q-###` and `NEED VERIFICATION` (correct use) |
| Vague Expected | scan 0; manual read: 4 cases use "semantic amber" without a measured value (028, 054, 056, 067) |
| Findings | 1 BLOCKER, 9 MAJOR, 7 MINOR (section 5) |
| CRUD (scan) | Create 2 commit / 2 cancel-only; Read 8 commit; Update 5 commit / 6 cancel-only; Delete (Off) 7 commit / 3 cancel-only. Cancel-only cases are validation / dirty-state controls and every operation has a real commit case, so Cancel-only is not a CRUD defect here |
| Surfaces (21 rows) | COVERED 10, PARTIAL 6, MISSING 3, OUT 2 (section 2) |

## 2. Impacted areas
| Surface | Source | Cases | Verdict | What is missing |
|---|---|---|---|---|
| S1 Panel Alerts | 2B | 001-023 | COVERED | double click / save twice (MINOR) |
| S2 Other panels, dirty guard | 2B | 003, 024, 025 | COVERED | the scan hint "LIKELY MISSING" is wrong, the cases exist |
| S3 Action Alerts cards | 2B, 154848/155013/155017/155031 | 027, 030, 031, 065 | COVERED | counts hard-coded (RV-004) |
| S4 Action Alerts column/chip/filters | 2B, 154846 | 028-031, 082, 083 | COVERED | fixture + label (RV-001/002) |
| S5 Alert Detail toolbar/dialog | 2B, 154837/154870/154830/154995/154820 | 032-043, 077-079 | COVERED | regression of 154830, 154995, 154820, 154870 missing (RV-010) |
| S5b Detail History/Comments | 2B | 061, 078, 079 | COVERED | share one alert (RV-005) |
| S6 Home Recent Alerts | 2B, 154838/154839 | 044-046, 062, 063 | COVERED | 046 cannot fail (RV-006) |
| S7 Security Roles | 2B, 154854/154845/154956 | 047-052, 060 | PARTIAL | role keeps permission after Off then On (Q-004), label change in the summary, 154845/154956 role regressions |
| S8 Export | 2B, 161930 | 070-072 | PARTIAL | Off, scope (Quarter/Year/All), row count = UI, 27 columns, header block |
| S9 Project > Alerts | 2B, 154848/155045 | 053, 055, 080, 081 | PARTIAL | 053 Expected does not check its title (RV-008) |
| S10 Project Overview widget | 2B, 154849 | 054 | PARTIAL | needs a recipient account; dependency stated, not executable now (acceptable, mark NOT TESTED) |
| S11 Activity | 2B, 154890 | 056-058 | PARTIAL | 057 cannot fail (RV-006) |
| S12 Smart Search | 2B, 154839 | 059, 066 | PARTIAL | 059 contradicts Q-017/066 (RV-006) |
| S13 Info/Insights | 2B, 154831/154944 | 042, 043, 073-075 | COVERED | per-role Insights count 154944 |
| S14 Rule / alert flow | 2B | none | MISSING | no placeholder; state NOT TESTED |
| S15 Email/SMS/push | 2B, Q-010 | none | MISSING | no placeholder; state NOT TESTED (needs an approved send) |
| S16 Interactive Dashboards | 2B | 067-069 | COVERED | |
| S17 Audit Logs | 2B | 076 | COVERED | |
| S18 Localization | rule 2026-12-01 | none | OUT | exclusion not written in the workbook (RV-015) |
| S19 Workspace types | rule 2026-12-01 | none | OUT | same |
| S20 Who can view/edit the panel | 2B, Q-007 | none | MISSING | no placeholder; state NOT TESTED |

Surfaces in the map/bugs but absent from pack 2B: none new.

## 3. CRUD matrix (singleton setting and the objects the cases touch)
| Object / operation | Cases | Real commit | Persistence | Downstream | Cleanup | Verdict |
|---|---|---|---|---|---|---|
| Setting Create (first enable) | 014 | Y | Y | **N** | Setup says restore, Note says "None" (RV-007) | GAP |
| Setting Update label | 015, 011 (NC), 076 | Y | Y | **N** (only History 061) | same | GAP |
| Setting Update switch / re-enable / no change | 016-019, 023 | Y | Y | Y (023, 080) | partial | OK |
| Setting Delete (Off) | 016, 017, 023, 080 | Y | Y | Y | Y | OK |
| Failure | 007 (empty), 010-013 (NC) | n/a | n/a | n/a | n/a | server error and double Save not covered |
| Cancel | 008, 009, 020, 021, 024, 025 | n/a | Y | n/a | n/a | OK |
| Role (Site/Subsite/Team/Project) Update | 049-052 | Y | Y | **N** | owner-prepared role | PARTIAL; role create/delete done by "QA owner", not tested |
| Alert status Ready for / Resolve | 034, 040, 041, 078, 079 | Y | partial (no reopen) | Y | **impossible** (RV-007) | GAP |
| Dashboard create/delete | 067-069 | prepared by owner | n/a | n/a | delete only | OK as a fixture |

## 4. Checked against the build (probes, not only the pack)
Expected results that match what was observed on 5.0.0.1248: 004, 007, 014-019 (setting persistence), 023 (Off: card gone, All 90 -> 89, redirect to Profile), 033, 034, 036, 041, 060, 061, 067, 069, 070, 071, 076, 078, 079, 080, 083. No Expected result contradicts a probe except the premises noted in RV-013 and RV-014.

## 5. Findings
| ID | Sev | Cases | Problem | Fix proposal |
|---|---|---|---|---|
| RV-001 | **BLOCKER** | 34 cases (023, 028, 032-043, 046, 049-059, 061, 064, 067, 070, 071, 077-079 and others) | Fixture names do not exist: `AI_QA_TEST_Alerts_Review_001`, `_Assigned_001`, `_Unassigned_001`, `_Resolved_001`, `AI_QA_TEST_InfoAlert_001`, project `AI_QA_TEST_Alerts_Project`, roles `AI_QA_TEST_Alerts_*_Role`. Action Alerts come from rules and devices; the tester cannot create them from the UI. "Approved rule fixture" is not defined | Define the fixture plan in the Test Data sheet: either use the existing `AI_QA_TEST_2026...` Note Submitted alerts (8 existed, all Assigned; one was used and is now Resolved after the probe of 2026-12-01, so 7 remain) or describe the rule and device that produce a new alert. Roles: the tester may create `AI_QA_TEST_` roles (skill qa-role-permission-probe) instead of "owner-prepared" |
| RV-002 | MAJOR | 028, 030, 034, 041, 044 (and 032/033 vs 034/078/079) | One state, two labels: 028 Context label "Statut de l'examen" but Expected "AI_QA_TEST_Review"; 030 Context "AI_QA_TEST_Review", steps click "Statut de l'examen"; 032/033 tooltip "Ready for AI_QA_TEST_Review" but 034 snackbar "Ready for Statut de l'examen" | Fix one label constant per case in Test Data. Proposal: read-only cases on the shared QA workspace use the team-set label "Statut de l'examen" (do not change it); every case that changes the label runs on a blank workspace and uses `AI_QA_TEST_Review` |
| RV-003 | MAJOR | 004-007, 014, 042, 043 | "Fresh isolated workspace, never enabled" is not available: blank workspace v40 already has the setting saved Off with a residue label (ledger 2026-11-26), so "first enable shows an empty label" cannot be reproduced there | Name the workspace in Test Data. Use v41 (https://vublankv41.360awareqa.com/, created 2026-11-30) after a first-visit read of Alerts, or state NOT REPRODUCIBLE on v40 (rules blank-workspace, default-values-fresh-item) |
| RV-004 | MAJOR | 023, 027, 031, 053, 073-075, 080 | Live counts from the shared QA workspace and a past month are hard-coded (90/80/7/1/2, 89, 477, 471, 167, 4619). They change daily; the probe itself rolled into December 2026 | Assert relations: the cards sum to All; with Off, All decreases by the Review card count; Insights Action Alerts = All Statuses for the same period. Keep absolute numbers only in a snapshot note |
| RV-005 | MAJOR | 034, 078, 079, 035, 061 | Five cases repeat the same Ready for + Submit steps. Each consumes one alert because transitions cannot be undone | Merge 034/078/079 into one case with 5 assertions (snackbar, chip, Comments, History, stays on Detail) and run 035/061 on the same alert afterwards |
| RV-006 | MAJOR | 046, 057, 059 | Off-hiding regressions cannot fail: Home Recent Alerts and Activity never listed the Review alert even with the setting On (P35, P39), and Smart Search returns no alert records at all (P40, Q-017). "Not displayed when Off" is true vacuously. 059 also contradicts 066/Q-017 and searches for terms unrelated to the fixture name | Add an On-state step that proves the alert is displayed first; if it is not displayed with On, mark the case NEEDS CLARIFICATION (Q-010 / Q-017) instead of leaving it passable |
| RV-007 | MAJOR | 014-017 Note; 034, 040, 041, 078, 079 | Cleanup contradictions: 014-017 say "Cleanup: None - read-only" in the Note while Setup says restore; alert cases say "cleans or reseeds" an alert, which is impossible (Assigned -> Review -> Resolved is irreversible) | Settings cleanup: "restore by Save + reload + re-read <value>" (rule settings-probe-restore). Alert cases: "alert consumed, record it in Test_Data_Ledger, not restorable" |
| RV-008 | MAJOR | 053 | Title "Project Alerts displays the label in an amber chip" and steps S4-S5 inspect a chip, but Expected only checks card count 6 and All 477. The title is not verified; the fixture alert is not in that project | Expected: chip text and colour of a Review row in the project list; the card count relation only as a second line |
| RV-009 | MAJOR | 035 | Step 5 "Reload the alert detail page": opening an alert URL (fresh load) lands on the user profile page on QA (observed 2026-12-01), so E2 is not executable | Replace by "close and reopen the alert from the list" |
| RV-010 | MAJOR | story bugs | No regression or stated exclusion for 154830 (Project detail Assign: Comment/Resolve/Review buttons), 154995 (custom role: Assign must not have Resolve/Review), 154820 (Unassigned role: Assigned User hidden), 154845 and 154956 (Unassigned role), 155017 (Assigned role: counts vs empty list), 155138 (role + All status: return to list after resolve), 154870 (Add Comment grey until reload after resolve; 039 only inspects a Resolved alert), 154944 (Insights count per role) | Add cases (section 6) or write the exclusion with its reason |
| RV-011 | MINOR | 028, 054, 056, 067 | "semantic amber" is not measured | Record the computed colour of the chip/icon from a probe (UI/colour claims need a measured value) |
| RV-012 | MINOR | 047-052, 060, 062, 063 and others | Navigation steps name items that do not exist as written: "Click Security Roles in the application navigation" (real path: Settings > Security Policies > Security Roles), "Click Projects" (the sidebar label is the workspace plural, here "Project Plural..."), "Insights & KPIs in the application navigation" (it sits under Alert Center). 081 opens "Project 4.7", the real name is "SV Project 4.7" | Use the real paths and names |
| RV-013 | MINOR | 082 (and 030) | Q-018 is now answered by P59: status cards are multi-select and All Statuses clears every selection (build 1248). 082 still says "not probed". 030 title claims "All Statuses clears the selection" but its Expected only checks the filter | Make 082 definite (Expected from P59), keep a BA confirmation line; fix the 030 title or add the All Statuses assertion |
| RV-014 | MINOR | 072 | Q-020 premise is wrong: UTC-4 is device time inside the Rule Title/message text, the Date and Time column follows the workspace (EST). Section 6b of the pack has the corrected question | Replace the Expected with the corrected Q-020 text; compare the `Date and Time` cell in UI and file for the same alert |
| RV-015 | MINOR | whole suite | Scope exclusions (localization, other workspace types, Emitter/Receiver/Sensor Kit) and NOT TESTED surfaces (email/SMS/push, Rule alert flow, Settings permission) are not written anywhere in the workbook | Add a Scope / NOT TESTED block (or three placeholder cases marked NEEDS CLARIFICATION) so the gaps are not silent |
| RV-016 | MINOR | 062, 063 | Defect candidates are written as definite Expected (E1/E2) with the question only in E3 | Prefix "Observed 5.0.0.1248:" and keep the result NEED VERIFICATION, never a plain PASS/FAIL, until Q-014/Q-015 are answered |
| RV-017 | MINOR | 010, 011 | No Save case for a whitespace-only label (DC-3): 010 is Cancel-only; 011 saves 300 characters on a shared setting | Acceptable while Q-002 is open; add the Save variant once BA decides |

## 6. Missing cases (titles ready for `qa-testcase-author`)
| # | Proposed title | Group / surface | Op | Anchor |
|---|---|---|---|---|
| M1 | Verify the first Save of the additional status adds the card between Assigned and Resolved and the label in the Security Roles summary without reload | S3, S7 | Create | P17, P22 |
| M2 | Verify changing the Status Label updates card, Status cell, tooltip "Ready for <label>", dialog title, Home chip and Security Roles summary immediately and after reload | S3-S7 | Update | P18, P34 |
| M3 | Verify turning the switch Off then On keeps a role's additional-status permission and the alert status | S7, S5 | Delete/Update | Q-004, P36, P56 |
| M4 | Verify opening an alert in the additional status while the setting is Off redirects to the user profile without a message | S5 | Read | P56 (NEEDS CLARIFICATION Q-004) |
| M5 | Verify the Action Alerts export with the setting Off excludes the Review alert and lists three statuses | S8 | Read | P36, P43 |
| M6 | Verify the export row count equals the list count and the 27 columns appear in the listed order, for Excel and CSV | S8 | Read | P43 |
| M7 | Verify the export header block with Include Header On and Off (restore the setting) | S8 | Read | P43 |
| M8 | Regression: custom role Assign alert has no Resolve/Review (154995); Unassigned role has no Assigned User button (154820) and no Action Alert access (154845) | S5, S7 | Read | pack section 7 |
| M9 | Regression: Add Comment is enabled right after Resolve without reload (154870) | S5 | Read | P57 |
| M10 | Regression: Assigned-only role header count matches the list (155017) | S4 | Read | pack section 7 |
| M11 | Verify a second Save click or a double click on Save writes one change | S1 | Update (failure) | CRUD failure list |
| M12 | NOT TESTED placeholders: Settings > General > Alerts for a role without Settings access (Q-007); email/SMS/push status text (Q-010); an alert created by a rule moving to Review | S20, S15, S14 | Read | 2B |

## 7. Open questions created by the review (team, not BA)
| ID | Question |
|---|---|
| RQ-1 | Which workspace is the factory-default baseline for first-enable cases (v41 after a first-visit read, or a new workspace)? |
| RQ-2 | Which alerts are the disposable fixtures: the 7 remaining `AI_QA_TEST_2026...` Assigned Note Submitted alerts, or new alerts produced by a rule and device? How many are needed (034/078/079 merged: 1, 040: 1, 041: 1; 061, 064, 067 reuse the Review alert)? |
| RQ-3 | Does the team want absolute counts anywhere in Expected, or only relations (RV-004)? |

## 8. Applied in Rev3 (2026-12-01)
Workbook `Alerts_Settings_Test_Cases_TC-ALSET_Rev3.xlsx` (94 cases, validator 39/39 PASS). IDs of the 83 existing cases are kept; new cases 084-094 follow the highest ID. Source files: `ALSET_Rev3_revisions.txt` (generated by `gen_rev3.sh` + `gen_rev3_extra.sh`), `ALSET_Rev3_cases_src.txt`, `run_rev3.ps1`.
| Finding | Applied |
|---|---|
| RV-001 | Fixtures FX-R, FX-A, FX-U, FX-S, FX-I defined in each case and Note; tester-created roles/dashboard named; 078/079/041 chained on FX-A1 |
| RV-002 | Label constant fixed per case (shared QA = "Statut de l'examen"; label-changing cases on blank workspaces = AI_QA_TEST_Review) |
| RV-003 | Blank workspaces named (v41 for first-enable, v40 for label changes); 042/043 marked Setup blocked |
| RV-004 | Counts rewritten as relations (cards sum to All, Off = On minus Review card); snapshots only in Notes |
| RV-005 | 078 and 079 no longer Submit: they read Comments and History of the alert made Review by 034 |
| RV-006 | 046, 056, 057, 059 turned into NEEDS CLARIFICATION (Q-022, Q-017) |
| RV-007 | Cleanup lines rewritten (restore by Save + reload + re-read; alerts consumed) |
| RV-008 | 053 Expected checks the chip named in its title |
| RV-009 | 035 reopens the alert from the list instead of reloading |
| RV-010 | New case 091 (NEEDS CLARIFICATION Q-023); 154870 asserted in 041 |
| RV-011 | "semantic amber" replaced by "record the computed colour at first execution" |
| RV-012 | Navigation paths corrected (Settings > Security Policies > Security Roles, Project list label, Insights under Alert Center, SV Project 4.7) |
| RV-013 | 082 definite from P59; 030 title/Expected aligned |
| RV-014 | 072 corrected premise |
| RV-015 | Placeholders 092-094 (Q-007, Q-010, Q-024) with the scope-exclusion note |
| RV-016 | 062/063 Expected prefixed "Observed on 5.0.0.1248" |
| RV-017 | Not changed (acceptable while Q-002 is open) |
| Missing cases | M1-M7 = 084-090; M8-M10 = 091; M12 = 092-094; M11 (double Save) not added: needs a probe |
Persistence steps added to 019, 022, 034. Validator C13 false positive removed by rewording "page." in steps.
