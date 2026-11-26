# Case Study - A Spec Pack needs the full CRUD set with real Save, not only Cancel (CS-021)

## Context
Spec Packs and test-case suites for settings screens (Settings > General > Alerts, then Devices), 2026-11-25/26.

## Observed Problem (verified)
On 2026-11-26 the user said earlier suites "toàn viết test case Cancel, ko có Save". Cancel and read-only states were covered; Save, reopen after Save, reload, Audit entry and downstream surfaces were not. The Devices pack only found its real behaviour after Save probes: Save with both switches Off wrote two separate Edit Record audit lines, New Smartphone with Require Off made Fixed Asset ID optional, Move Device with Move Off lost the "without archiving" radio (Spec Pack `Devices_Settings_SpecPack.md` B7, B14-B16).

## Root Cause
Save changes shared data, so it was skipped as risky. The result was a pack that described the screen but not what Save does to the surfaces that consume the setting.

## Incorrect Approach
Probing read-only and Cancel only; writing "Save works" cases with no observed result; treating a singleton setting as having no CRUD.

## Improved Approach
Every pack gets a CRUD matrix (template section 3B) with real Save cases: Create, Read, Update, Delete, Save failure, reload and reopen, and each downstream surface. A singleton setting maps to Create = first enable + Save, Update = change + Save, Delete = disable + Save. Protect shared data by recording the original value, restoring it and re-reading it, or use the blank workspace (CS-020). Ask for the go-ahead if it was not given.

## Permanent Rule
Skill `qa-specpack-author` (CRUD matrix) and `qa-testcase-author`; data protection in `.claude/rules/test-data-safety.md`.

## Verification Checklist
- [ ] CRUD matrix present, each of C/R/U/D has a Save case or a stated reason  - [ ] Originals recorded and restored, re-read  - [ ] Audit/list/detail/consumer surface read after Save  - [ ] Ledger updated

## Sources
`Reports\SpecPacks\Devices_Settings_SpecPack.md`; memory `specpack-crud-save-coverage`.
