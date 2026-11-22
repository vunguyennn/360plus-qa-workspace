# Case Study - Empty states and factory defaults need a blank workspace (CS-020)

## Context
Broadcast Template list suite (TC-BTPL Round 8, 2026-11-22). The busy QA workspace had 94 templates, so the empty list state, the factory sort / page size and a first-copy name could not be read there.

## Observed Problem (verified)
TC-BTPL-004 asserted the empty state "No Broadcast Templates" and TC-BTPL-351 (default page size) stayed NEEDS CLARIFICATION because the sort, page size and column choice are remembered per user. The user supplied a blank workspace https://vublankv40.360awareqa.com/ (build 5.0.0.1199, 0 templates; 2 older Draft events that are not ours).

## Root Cause
Empty and first-use states cannot be created in a populated shared workspace without deleting other testers' data, and remembered per-user view state hides the real defaults.

## Incorrect Approach
Copying an expected empty-state text from a requirement, or reading defaults from a worn-in list.

## Improved Approach
Probe the blank workspace for the empty state and first-visit defaults; create and delete only `AI_QA_TEST_` items so it stays empty; note the environment in Test Data Context, Spec Pack and any bug Environment line.

## Permanent Rule
`.claude/rules/blank-workspace.md` (with default-values-fresh-item).

## Verification Checklist
- [ ] Environment URL stated in the case and the report  - [ ] Build read in Avatar > About  - [ ] Items created were deleted and the empty state is back  - [ ] Ledger updated

## Sources
`Reports\Broadcast_Templates_List_And_Dialog_Probe_20261122.md`; blank workspace probe section 13 of `Reports\SpecPacks\Broadcast_Templates_SpecPack.md`.

