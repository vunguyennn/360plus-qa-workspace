# Workspace Settings > General: Encryption Key, Alerts and Media Player (final suites + Spec Packs)

SOURCE: user finalized both suites on 2026-12-01 ("đã chốt"; workbook edits saved 14:38 ALSET and 15:36 ENCKEY). Status of expected results: OBSERVED on QA/blank builds, ANSWERED-OBS where the Open Questions file says so, NOT BA-approved unless stated. Bug states come from the ADO index at the last sync; re-read ADO live before filing or excluding.

## Where things live
| Item | Encryption Key (TC-ENCKEY) | Alerts (TC-ALSET) |
|---|---|---|
| Spec Pack (source of truth) | `Reports\SpecPacks\Encryption_Key_SpecPack.md` (rounds 1-6, build 1238 to 1250) | `Reports\SpecPacks\Alerts_Settings_SpecPack.md` (probe P1-P9, build 1215 to 1248) |
| Final workbook (repo) | `Reports\SpecPacks\ENCKEY_Claude\TC-ENCKEY_Encryption_Key_Test_Cases_R3.xlsx` (48 cases) | `Reports\SpecPacks\GPT\V3.5\ALSET\Alerts_Settings_Test_Cases_TC-ALSET_Rev3.xlsx` (94 cases) |
| Open Questions | `Reports\SpecPacks\ENCKEY_Claude\360Plus_Encryption_Key_Open_Questions_ENCKEY.md` | `Reports\SpecPacks\GPT\V3.5\ALSET\ALSET_Rev3_Open_Questions.md`, review `ALSET_TC_Review_20261201.md` |
| Case lookup (do not open the xlsx) | `tc_lookup.ps1 TC-ENCKEY-017`, digest `Test_Cases\TC_ENCKEY.md` | `tc_lookup.ps1 TC-ALSET-006`, digest `Test_Cases\TC_ALSET.md` |
| Library copy | `Test Cases\Encryption_Key_Test_Cases_ENCKEY.xlsx` | `Test Cases\Alerts_Settings_Test_Cases_ALSET.xlsx` |

## Encryption Key (TC-ENCKEY R3, 48 cases: 8 Critical, 15 High, 21 Medium, 4 Low)
- Scope: panel Encryption Key (4th of 9 panels, accordion, collapsed) and its consumers: Device Forward Remote Server (template, Forward Device dialog, report), New Tracker / Setup device key. 360 Plus only. Out of scope by user rule 2026-12-01: SRA/QASRA/AFP/Track/Protect workspaces, fr/ar localization, Emitter/Receiver/Sensor Kit.
- Observed rules: Save needs >= 64 characters (no upper limit; 65, 1000 and 10000 accepted); helper text only for non-hex characters; key is shown in clear; clearing the field removes Cancel/Save and a key cannot be deleted; no leave-page warning; audit records old and new key in clear (security finding Q-010). Template/forward Workspace Default stores no key and is blocked with "Key must be 64 hexadecimal characters." when the workspace has no key; Custom keeps its own key; changing the workspace key does not change saved forwards. Activate once and wait 3-6 s (a second click deactivates).
- Defect candidates (none filed): Q-001, Q-002, Q-012, Q-014, case 007 (long key accepted), Q-010 (clear-text audit).
- Still Need Verification: 011 (Q-003), 021 (Q-010), 044 (Q-005, needs a receiver), 047 (Q-016). Not covered: non-admin access, template Export columns (download approval), server save failure, responsive layout.

## Alerts (TC-ALSET Rev3, 94 cases: 31 High, 63 Medium)
- Scope: switch "Add an additional status for action alerts" and required Status Label (default Off, Save posts EnableAlertsReview and AlertReviewStatusLabel, no snackbar, 2 audit lines per Save) and every surface that shows the label: Alert Center Action Alerts (list, cards, filter chips, All Statuses), Alert Details/History, Home Recent Alerts and filter, Activity, Dashboard widget, Project Overview, export, Smart Search, Security Roles.
- Observed: first enable leaves the label empty (Save disabled, Q-001); label accepts whitespace and 300 characters; History, card and cell follow the current label (P34); Off redirects a Review alert to Profile (Q-004); status cards multi-select and All Statuses clears them (Q-018 ANSWERED-OBS); Review alerts do not appear in Home Recent Alerts or Activity even when On (Q-022); original QA label was "Statut de l'examen" (restore the exact string).
- 24 questions in the Open Questions file, most OPEN; Q-009 out of scope, Q-021 dropped. Workbook check: `check_tc_xlsx.ps1` reports 38 PASS, 1 FAIL (C15: Expected not numbered from 1 in 010, 011, 012, 013, 024, 025, 026, 046, 056; seen on the finalized file, not changed).
- Shared-setting rule: probes Save and restore the label (settings-probe-restore); the blank workspace keeps a residue label after Off.

## Media Player (TC-MEDIA R3, 21 cases: 5 High, 11 Medium, 5 Low; 5 smoke)
- SOURCE: user edited the R3 workbook on 2026-12-01 16:00 (after Claude's R3 of 15:55). Scope = Settings > General > Media Player UI only, because automation cannot check device or live streams (user 2026-12-01). Expected results OBSERVED on build 5.0.0.1240/1250, not BA-approved.
- Where: Spec Pack `Reports\SpecPacks\Media_Player_SpecPack.md` (probe rounds on 1240, refresh on 1250 in section 2F, bundle-scan surfaces S12-S19) · workbook `Reports\SpecPacks\MEDIA_Claude\TC-MEDIA_Media_Player_Test_Cases_R3.xlsx` · library copy `Test Cases\Media_Player_Test_Cases_MEDIA.xlsx` · digest `Test_Cases\TC_MEDIA.md` (`tc_lookup.ps1 TC-MEDIA-013`) · Open Questions `Reports\SpecPacks\MEDIA_Claude\Open_Questions_TC-MEDIA.md` (R3 section, old to new ID map) · published R5.0 `F:\Test Case Knowledge\Settings - General - Media Player\Media_Player_Test_Cases_R5.0.xlsx`.
- Observed rules: one switch "Ultra Low Latency" (default Off on a fresh workspace, QA shows team-set On); Save/Cancel appear only when the form is dirty and toggling back keeps them; no toast on Save; no unsaved-changes warning when opening another panel or leaving the page; each value-changing Save writes one Edit Record "Ultra Low Latency: Off => On / On => Off" (Entity Type Settings, Entity Name Media Player; 2/2 on 1250); a Save with no change writes no audit row; a recorded collect plays mp4 (vg-player) whatever the switch says.
- **User edit 2026-12-01 16:00 (decision):** the "NEEDS CLARIFICATION" expected lines were removed from TC-MEDIA-008 and 009 (Q-002 unsaved-changes warning), 013 (Q-005 success message) and 014 (Q-005 failure message), and TC-MEDIA-020 got one definite expected: a user whose role does not allow editing Settings cannot change "Ultra Low Latency" (Q-007). So no warning, toast or error wording is asserted for these cases. The Note blocks still say Basis Need Verification, Design status Needs clarification and Open Question Q-002/Q-005/Q-007 (5 cases): left as the user saved them; `check_tc_xlsx.ps1` now gives 38 PASS, 1 FAIL (C15, 020 expected not numbered from 1).
- Out of scope / not covered: live player surfaces (Collects, Collect View, Camera Overview, Dashboards, Map/C2, Home widgets: Spec Pack S12-S18, manual, need a live stream), other workspace types, Emitter/Receiver/Sensor Kit, fr/ar, Save failure behaviour (probe P9 unreliable). Q-006, Q-008, Q-009 stay only in the Spec Pack.
- Blank workspace vublankv40: Media Player RESIDUE = Audit lines from probes (cannot be removed); value restored to Off and re-read.

## Knowledge delta (this batch)
- Added: this note, digests `TC_ENCKEY.md` (48) and `TC_ALSET.md` (94) in `Test_Cases` (cases.tsv +142), README suite rows.
- The spec packs carry their own Knowledge delta sections (CONFIRMS/NEW/DIFFERS); Alerts settings probe summary also in `Alert_Center_UI_Notes.md`, Encryption Key surfaces in `360Plus_Impacted_Areas_Map.md`.

Related: [[specpack-findings-vs-knowledge]], [[impacted-areas]], [[settings-probe-restore]].

## Knowledge delta (Media Player batch, 2026-12-01)
- Added: section "Media Player" above, digest `TC_MEDIA.md` (21 cases, cases.tsv +21), library copy `Test Cases\Media_Player_Test_Cases_MEDIA.xlsx`, README row, INDEX row. Spec Pack Knowledge delta: CONFIRMS 6, NEW 3, DIFFERS 0 (in the pack itself); impacted-areas map has the refresh line.
- User decision recorded: Q-002 / Q-005 / Q-007 expected-result lines removed or made definite in the workbook (see section above).
