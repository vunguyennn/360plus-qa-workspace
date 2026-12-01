# Open Questions TC-MEDIA (Media Player), Round 1

Spec Pack: `Reports\SpecPacks\Media_Player_SpecPack.md` | Build 5.0.0.1240 | Workbook `TC-MEDIA_Media_Player_Test_Cases_R1.xlsx` | 2026-11-30
Status per question: ANSWERED-OBS / ANSWERED-CLAR / KEPT-REQ / OPEN. No UI probe ran for this round (test case request = write only).

| Q | Pack Q | Question | Affected cases | Status |
|---|---|---|---|---|
| Q-001 | Q1 | When the switch is toggled back to the saved value, should Cancel/Save disappear? Should a Save with no change write an audit row? | TC-MEDIA-006, 016 | ANSWERED-OBS (R2, pack P6: buttons stay; no-change Save sends 204 and writes no audit row) |
| Q-002 | Q2 | Is an unsaved-changes warning required when the user opens another panel or leaves the page with an unsaved change? | TC-MEDIA-007, 008 | OPEN for BA (observed B6/B7: no warning, change lost; defect candidate, not an expected result) |
| Q-004 | Q4 | Must every value-changing Save write an audit row? On 1240 the first Off to On Save left none (3 rows for 4 Saves). | TC-MEDIA-015 | ANSWERED-OBS (R2, pack P8: 6 of 6 Saves audited; B11 gap not reproduced) |
| Q-005 | Q5 | Is a success or error message (toast) required after Save, and what happens when Save fails? | TC-MEDIA-011, 012 | Success: ANSWERED-OBS no toast (P7), need for a toast OPEN for BA. Failure: NOT PROBED (P9 simulation unreliable) |
| Q-006 | Q6 | Does a change apply at once to a stream that is already open, or only after reopening the player? | TC-MEDIA-022 | OPEN |
| Q-007 | Q7 | Which role permission controls this panel; is it hidden or disabled for a restricted user? | TC-MEDIA-023 | OPEN |
| Q-008 | new | Which visible indicator lets a manual tester tell that a player uses WebRTC or HLS? | TC-MEDIA-018, 019, 020 | OPEN |
| Q-009 | new | Does the Live Link (shared stream) player follow the Media Player setting? | TC-MEDIA-021 | OPEN |

Q-003 (pack Q3, per-camera WebRTC switch mentioned in bug 161084) has no case of its own; it stays in the Spec Pack.

## Round 2 (2026-11-30)
Probe on the blank workspace, build 5.0.0.1240, pack section 2E (P6-P11). Workbook `TC-MEDIA_Media_Player_Test_Cases_R2.xlsx`, IDs kept.
Revised: TC-MEDIA-006 (Defined, observed), 011 (no-toast observed, need still Q-005), 012 (note: failure not probed), 015 (Defined, R5), 016 (Defined, observed). Unchanged: 007, 008 (Q-002 kept).

## Round 3 (2026-12-01)
Scope change by the user (2026-12-01): automation cannot check device or live streams, so the suite covers **Settings > General > Media Player UI only** (switch, Save/Cancel, persistence, Audit, role, per-workspace value). Spec Pack refreshed on build 5.0.0.1250 (section 2F). Workbook `TC-MEDIA_Media_Player_Test_Cases_R3.xlsx`: 21 cases, validator 39/39. No UI probe ran for this round (test case request = write only).

**Retired from R2 (not rewritten):** live-player group, old 017-022 (RTMP camera, WebRTC, HLS, Firefox, Live Link, change during an open stream) and old 024 (SRA workspace panel; other workspace types are out of scope by user rule 2026-12-01). They stay in R2 for history; the Spec Pack keeps the player surfaces S12-S18 as NOT PROBED / manual.
**Added (3, derived from observed behaviour, Basis DQ):** 003 expand/collapse and accordion, 010 reload with an unsaved change shows the saved value, 019 Cancel writes no audit row.

**IDs are renumbered.** Old to new: 001-002 -> 001-002; (new 003); old 003 -> 004; old 004-008 -> 005-009; (new 010); old 009-012 -> 011-014; old 013-016 -> 015-018; (new 019); old 023 -> 020; old 025 -> 021.

| Q | Status in R3 | Affected cases (R3 IDs) |
|---|---|---|
| Q-001 | ANSWERED-OBS (unchanged) | 007, 018 |
| Q-002 | OPEN for BA (unchanged) | 008, 009 |
| Q-004 | ANSWERED-OBS (unchanged); 1250 re-check: 2 of 2 Saves audited (pack P17) | 017 |
| Q-005 | Success: ANSWERED-OBS no toast (also 0 toasts on 1250, pack P16); need for a toast and failure behaviour OPEN | 013, 014 |
| Q-007 | OPEN | 020 |
| Q-006, Q-008, Q-009 | OUT OF SCOPE for this suite (live player, no device); kept in the Spec Pack | none |

## Round 3 - user edit (2026-12-01 16:00)
The user edited the R3 workbook (library copy and knowledge digest follow this version). Expected-result lines "NEEDS CLARIFICATION" were removed from TC-MEDIA-008 and 009 (Q-002), 013 and 014 (Q-005); TC-MEDIA-020 now states one definite expected result (Q-007): a user whose role does not allow editing Settings cannot change "Ultra Low Latency". Treat Q-002, Q-005 and Q-007 as decided by the user for this suite (no warning, toast or error wording asserted). The Note blocks of those cases still list the Open Question and "Needs clarification" status; the workbook was not changed further. Validator: 38 PASS, 1 FAIL (C15 on 020).
