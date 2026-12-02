# Devices Settings — Round 31 change review

Source: Devices Settings Round 30 workbook and DEVSET_TC_Review_Round30_20261202.md. This is a test-design review, not a test execution report.

## Review disposition

| Finding | Disposition | Remaining dependency |
| --- | --- | --- |
| RV-001 | Added explicit execution exclusion and prerequisites to all 10 Merge cases. | BLOCKER remains: QA owner must supply safe synthetic history, pre-Merge baseline and an approved remediation and cleanup plan. |
| RV-002 | Added scope-specific ownership and visibility gates to the 468 Site/Subsite/Team/Project counterparts. | Fixture existence and exact visibility in each scope have not been verified; prepare or verify before execution. Some cases may need further fixture-specific mapping. |
| RV-003 | Defined the existing five CSV cases as filtered-all export; added five separate selected-row candidates. | Selected-row export contract requires confirmation. |
| RV-004 | Added recorded initial state and explicit restore, Save where applicable, reload and re-read instructions. | Follow each case's setup and cleanup prerequisites. |
| RV-005 | Added reload and identity/record checks to affected create, Move and Delete cases. | Prepare owned records and document baselines. |
| RV-006 | Added pre-change audit baseline and comparison after Save. | Requires suitable audit access. |
| RV-007 | Added concrete preview fixtures and naming-setting restoration; added 10 saved-name persistence candidates. | Proposed fixtures have not been created; the saved-name outcome requires confirmation. |
| RV-008 | Specified a bounded offline Save-failure method and network restoration. | Requires an approved isolated workspace. |
| RV-009 | Preserved the distinct dialog and button labels: “Archive and New Copy” and “Archive and Create Copy”, respectively, as documented in Spec Pack B82/B85. | Verify against the execution build. |
| RV-010 | Removed the superseded whitespace-validation note and retained the 164111 exclusion. | Recheck the bug state before execution. |

## Workbook verification

- 685 case IDs: all 669 Round 30 IDs preserved; 16 appended as TC-DEVSET-679–694. All cases remain Execution: Not Run.
- All 468 existing Manage-to-location pairs have identical Expected Results, as requested; navigation differs by entry point.
- Automated format validator: 39/39 passed. This checks workbook structure, not product behavior or fixture availability.
- 16 new cases are marked NEED VERIFICATION: five selected CSV export cases, ten saved Move-name persistence cases, and one restricted direct-route case. Their Expected Results are intentionally unresolved until confirmed.
- The suite is not yet fully ready to run: the 10 Merge cases remain excluded, and the location-specific fixtures and the new cases' prerequisites must be checked. No data was created and no product settings were changed during this review.
