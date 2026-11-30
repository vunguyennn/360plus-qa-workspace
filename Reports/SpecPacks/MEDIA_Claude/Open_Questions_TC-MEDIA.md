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
