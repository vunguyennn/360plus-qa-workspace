# Case Study - Multi-round probing found the bulk Move hang; confirm on a new build, then check duplicates (CS-023)

## Context
Devices Settings Spec Pack, rounds 1-6, 2026-11-26 (builds 5.0.0.1220 then 1223). Each round added a probe on what the "Allow device move without archiving" switch affects: Move dialog, create dialog, Target change, cross-workspace Move, bulk Move.

## Observed Problem (verified)
Round 6 (bulk Move with archive of two devices) left the dialog loading and the list unchanged after reload. One observation was not enough to call a defect. The same repro was run again on build 1223 (it hung again, and added one more Archived copy to the ledger), a live ADO search for duplicates found none, and ADO bug 164073 was filed with three annotated screenshots. Commits: 9d7b9e0, aa1a1a3, e676776.

## Root Cause of the success
The pack was not closed after the first read-only pass. Each round probed one consumer surface with real data, and the finding was held until it repeated and was checked against ADO.

## Incorrect Approach
Filing on one observation; filing from the pack's knowledge without a live duplicate search; letting the build change silently between observation and filing (CS-012).

## Improved Approach
1. Probe by surface, one round per surface, each round logged in the pack and the ledger.
2. A suspected defect: repeat once with a real click, then on the newest build.
3. Live ADO search (all states) right before filing; file only when the user asked (rule `azure-devops-bugs`).
4. Annotated evidence, one caption each; verify the saved bug.
5. Test data left behind (Archived copies) is listed in the ledger with its pending decision; never delete other people's items.

## Permanent Rule
`.claude/rules/azure-devops-bugs.md`, `.claude/rules/impacted-areas.md`, `qa-core` build drift; skill `qa-specpack-author`.

## Verification Checklist
- [ ] Repro repeated on the newest build, build numbers in the report  - [ ] Duplicate search done live, result stated  - [ ] Evidence annotated and verified in ADO  - [ ] Ledger lists leftover data

## Sources
`Reports\SpecPacks\Devices_Settings_SpecPack.md`; `Reports\Evidence_BulkArchiveMove_20261126\`; `Workspace\Test_Data_Ledger.md` (2026-11-26 rows); ADO bug 164073 (state as of 2026-11-26: re-read live).
