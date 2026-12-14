# PLUS-6407 Collect Remarks test case review

**NOT READY** | 2026-12-14 | 9 cases reviewed | 1 BLOCKER, 7 MAJOR, 1 MINOR.

The suite directly checks 2 of 3 acceptance criteria. General Notes has no case. Legacy note coverage has a fixture dependency. This partial review uses the supplied Markdown, acceptance criteria, screenshot and impacted-areas map. A Spec Pack was unavailable. XLSX validation is not applicable. All 9 IDs are unique and sequential. Execution is NOT TESTED. The deployed build and live bug states are unverified.

## Impacted surfaces

| Surface | Basis | Cases | Coverage |
| --- | --- | --- | --- |
| Collects > Image detail > Info | AC1 and reference screenshot | 001 | COVERED, specify an Image fixture |
| Projects > Project > Evidence > Notes | AC2 and impacted-areas map | — | MISSING |
| Project > Collects viewer > Info | Suite source and impacted-areas map | 002 | COVERED |
| Project > Targets > Image Detail > Info | Bug 164317 cited by the suite | 003 | COVERED |
| Manage > Devices > Collects | Suite Q1 and impacted-areas map | 004 | PARTIAL, Info row unconfirmed |
| Collects > Info editor and saved state | AC3 and Bug 164330 cited by the suite | 005, 006, 008 | PARTIAL |
| Existing Collect note from before deployment | AC3 | 007 | PARTIAL, fixture pending |
| French and Arabic Collect viewer | Owner Q5 cited by the suite | 009 | PARTIAL, exact strings missing |

Coverage counts are 3 COVERED, 4 PARTIAL and 1 MISSING. The map also lists Map pins and thumbnails, Project Files, the Dashboards Collects widget, Operational Log, device settings, retention and exports. Confirm whether any provide an entry point to the affected viewer. The requirements provide no Remarks assertion for surfaces that only consume Collect metadata.

## Collect note CRUD

| Operation | Case | Commit and persistence | Cleanup |
| --- | --- | --- | --- |
| Create | 006 | Clicks the check mark and reopens Collect and Info | Planned, absence unverified |
| Read | 007 | Compares existing text, pending pre-change fixture | Read-only |
| Update | 008 | Clicks the check mark and reopens Info. Reopen the whole Collect after reloading. | Delete planned |
| Delete | 006, 008 | Delete action is stated. Exact control and post-reload check are missing. | Delete is the cleanup |
| Save failure | — | Missing | Requires a safe fixture |
| Cancel | 005 | Reopens Info and checks discarded text | Read-only |

The evidence does not establish a downstream remark consumer or audit requirement.

## Findings

| ID | Severity | Case or AC | Finding and proposed fix |
| --- | --- | --- | --- |
| RV-001 | BLOCKER | AC2 | Add a High smoke case for general Notes. Open Projects > Project > Evidence > Notes. Expected: “The general feature's navigation label is ‘Notes’.” |
| RV-002 | MAJOR | 007 | Prepare a reusable Collect ID, exact note text and a date or build baseline showing the note predates deployment. Expected: “The Info panel for the specified Collect displays exactly the recorded pre-change note text.” Use BLOCKED at execution if the fixture is unavailable. |
| RV-003 | MAJOR | 006, 008 | Document the exact delete control and any confirmation from an approved source. Reload and reopen the same Collect. Expected: “The run's note text is absent and the ‘Remarks’ control is displayed.” Verify absence in 006 cleanup as well. |
| RV-004 | MAJOR | 004 | The case expects ‘Remarks’ while Q1 leaves the Info surface unconfirmed. Mark NEEDS CLARIFICATION until that viewer and its affected row are confirmed. |
| RV-005 | MAJOR | 009 | “The French/Arabic text for Remarks” lacks an exact assertion. Obtain approved strings for the row and placeholder in each locale. Record the original language, restore it even on failure, then sign in and verify the recorded value. |
| RV-006 | MAJOR | 003, 005, 009 | Bug states and expected failures are hardcoded. Check the current states before running. Skip only exact Active-bug scenarios or assertions. Keep independent editor open and cancel checks runnable. Reference the original issue if a Resolved fix fails retest. |
| RV-007 | MAJOR | 006, 008 | Shared empty fixture and reused input can interfere across runs. Reserve separate writable Collects or run serially with verified cleanup. Use a case- and run-specific AI_QA_TEST_ value. In 006, assert the exact saved text and treat the absence of author and timestamp as a separate observed baseline pending confirmation. |
| RV-008 | MAJOR | AC3 | Add a documented, reproducible Save failure regression. Verify the stored value after reload against its pre-attempt baseline. Confirm any message expectation from its source. |
| RV-009 | MINOR | 001 | Specify a photo/image Collect with no saved note so smoke exercises the route shown in the screenshot. |

## Proposed coverage additions

| Title | Group | Anchor | Operation |
| --- | --- | --- | --- |
| High – Smoke – Verify the general Notes feature remains labeled Notes | General Notes | AC2 | Read |
| Medium – Regression – Verify a deleted Collect remark stays absent after reopening | Collects > Info | AC3 label-only regression | Delete or extend 008 |
| Medium – Regression – Verify a failed Collect remark Save leaves the stored state unchanged | Collects > Info | AC3 label-only regression and documented failure baseline | Create or Update |

## Open questions

1. Which viewer entry points, including Device Detail, expose the affected Info row?
2. What are the approved French and Arabic strings for the row and placeholder? Case 009 is the one case with vague Expected Results.
3. What is the expected label in the saved-note and edit states? If author and timestamp are in scope, what baseline establishes those expectations?
4. Which documented Save failure should be the regression baseline?

The supplied task and screenshot define the new Collect View label. The guide's older wording describes the previous label. The legacy fixture for 007 remains a prerequisite.
