# Devices Settings — Round 33 changes and dependencies

Source: Round 32 workbook and `DEVSET_TC_Review_Round32_20261202.md`. This is a test-design revision, not a product test.

| Finding | Revision | Remaining dependency |
| --- | --- | --- |
| RV32-001 | Added baseline identity/history capture and post-Merge reload checks to the ten cases. | **BLOCKER remains**: cases retain `Not executable`; QA owner must supply safe attributable Logs/Collects and approve remediation. |
| RV32-002 | Added explicit source-scope mapping and a stop condition for literal-name collisions to the 468 space counterparts. Removed some contradictory retained-fixture statements. | This is a preparation gate, not verified per-case fixture mapping. The QA owner must prove each literal record, destination, role and exact Expected can be used in that scope; if not, stop. |
| RV32-003 | Added source identity/count baseline and post-commit reload/record reads to 059–063 and counterparts; added Tracker lookup/readback to 086 and counterparts. | Use isolated owned fixtures; generated project assignments and post-Move routes remain subject to setup. |
| RV32-004 | Added Project navigation and exact generated-name search after Move in 684–693. | Source fixture, destination and target must be prepared and authorized; no actual Move performed in this revision. |
| RV32-005 | Expected for 105 and counterparts now compares other columns with captured initial ticks; steps record and re-read chooser state. | Restore the exact captured state after the case. |
| RV32-006 | Replaced conflicting inline cleanup text in 105/107 and counterparts and clarified temporary sort setup. | Restore captured search, sort and chooser values; confirm on the execution account. |
| RV32-007 | Expected for 058 and counterparts explicitly checks destination identifier differs from source and Fixed Asset ID matches the source fixture. | Requires owned Move fixture. |
| RV32-008 | Updated 047 and counterparts to distinguish the approved CSV spelling and selection-mode hidden Export from historical observations. | File/content verification still requires an authorized test run. |
| RV32-009 | Added the applicable clarification and ADO references to Source and Assertion evidence for 679–694. | The direct-link case still requires a restricted session and an exact route supplied by the QA owner. |

Added TC-DEVSET-695–699 to check Export returns after the last row is deselected, using the Manage observation P-R32-01 and the user's parity instruction. They use proposed synthetic fixtures and remain setup pending; they were not executed.

Verification: 690 cases; all 685 original IDs preserved; five IDs appended. Structure validator 39/39; 0 NEED VERIFICATION; all 690 `Execution: Not Run`. The 468 existing Manage-to-space pairs and each new five-case Expected group match exactly. Readiness: 637 Setup pending, 41 Ready for preparation, 10 Not executable and 2 Ready. The workbook is therefore **not ready for full-suite execution** despite passing structural validation.

No product data, roles, settings or ADO work items were changed by this revision. The last observed build in the source pack is 5.0.0.1250; it was not rechecked during authoring.
