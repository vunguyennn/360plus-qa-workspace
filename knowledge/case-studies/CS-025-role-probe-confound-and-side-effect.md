# Case Study - Role probe: read the real role, state the stacked-role confound, and never click a device command by accident (CS-025)

## Context
TC-DLA (Device Archive Log) Round 2, packs 2G-2L, 2026-11-25, build 5.0.0.1211. Cases TC-DLA-051, 052, 054, 083-085, 090 need a user without the Archive Records permission and one with a Custom role (Devices Archive = Custom, Device Log Entries = No).

## Observed Problem (verified)
1. **Role named by a tester, not read.** The QA lead named "Vu Project - Archive None" for TC-DLA-054. Reading it (pack 2J) showed Devices Archive = None, not Custom with Device Log Entries = No, so it was the same case as 051/052. No role with the 054 cells existed; 054 stayed "setup pending" until the role `AI_QA_TEST_DLA_CustomNo` was created (2K, ledger line 2026-11-25).
2. **Stacked roles hid the effect.** After the QA lead assigned the new role, the restricted account showed exactly the same Log tab as with Archive = None (P17: no checkboxes, no row action, no Status filter group, 1 - 20 of 7964). The account may still hold the earlier None role, so P17 does not prove that Custom + No alone gives it (2L). The restricted user also had no Settings menu, so the role cells could not be read from that account (2G); they came from the privileged account.
3. **A side effect on a real device.** During the restricted-user round on device Vu CP02 S25 (id 125373) an accidental click on the device toolbar sent the command "ToggleCameraView" (Request ID 5563169, 2026-11-25 4:59 PM EST). It added one Active log (7963 to 7964) and cannot be undone (ledger, 2I).

## Root Cause
Role names and tester statements were taken as the definition, the role was not opened; a new role was layered on an account with an older one without a way to separate them; and toolbar controls on a device page act on a real device, but were clicked without a screenshot first.

## Incorrect Approach
Using "Archive None" as the Custom + No case; claiming the new role produced the observed result when two roles could produce it; clicking page controls blind on a live device; reporting the account state as "unchanged" without the ledger entry.

## Improved Approach
Skill `qa-role-permission-probe`: open the role and record its cells (privileged account, Cancel without change); create a dedicated `AI_QA_TEST_` role when none fits; the QA lead assigns it and signs in (no passwords from us); say in the pack when a second role may mask the result and ask for a user holding only the new role when the claim matters; screenshot before any device toolbar or command button; list side effects in the ledger honestly (what was sent, counts before and after); restore changed data (archive then restore) and delete the test role when the case is done.

## Permanent Rule
Skill `qa-role-permission-probe` (steps 2, 5, 6, 9); `.claude/rules/test-data-safety.md`; `.claude/rules/settings-probe-restore.md` (RESIDUE in the ledger).

## Verification Checklist
- [ ] Role cells read and recorded, not taken from its name  - [ ] Confound (other roles on the account) stated, or the account holds only this role  - [ ] Screenshot taken before clicking any device command control  - [ ] Ledger lists role, restored data and any side effect with counts  - [ ] Test role deleted or marked KEPT with an owner

## Sources
`Reports\SpecPacks\Archive_Device_Log_SpecPack.md` sections 2G-2L; `Workspace\Test_Data_Ledger.md` lines of 2026-11-25 (role created; log restored, ToggleCameraView side effect); commits 387baab, bbe7014, b2f863b, 1f3786e, 0bfc6f6.
