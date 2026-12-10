# Open Product Owner decisions

All items are **NEEDS CLARIFICATION**. Recommendations can be reviewed as one MVP decision with exceptions.

| ID | Decision | Recommended default | Trade-off and impact |
|---|---|---|---|
| OQ-01 | Header space and docking | Use the logo-to-Fullscreen span only when no occupied host item intersects it. Reserve clock/Search and use compact fallback. | A shorter toolbar during collisions preserves host controls. Confirm whether QA should ever take the existing clock slot; recommendation is to reserve it. FR-001. |
| OQ-02 | Which verdicts appear in the result UI | Keep PASS, FAIL and NOT TESTED primary as requested. Expose BLOCKED, SKIPPED_ACTIVE_BUG and NEEDS CLARIFICATION under More statuses only if approved. | Existing request removed BLOCKED from the dropdown. Reintroducing it as a secondary action can preserve QA reporting policy without crowding the primary row. FR-003. |
| OQ-03 | PASS actual and evidence policy | Continue editable Expected Result copy on explicit PASS, mark provenance, and require evidence for FAIL. | Speeds repetitive PASS recording. Some modules may require independent observed values or evidence even on PASS. Define exceptions. FR-003. |
| OQ-04 | Save, Save & Next, and retests | Save stays; Save & Next selects next unstarted eligible case. Retest creates a new attempt with the previous record visible. | A previously failed case is not revisited automatically. Confirm behavior when all remaining cases are blocked or already finalized. FR-003/004/005. |
| OQ-05 | Run retention and tab ownership | One editor per run across eligible tabs. Recover acknowledged drafts and attempts within the same Chrome profile. Pilot with no automatic result purge until a retention period is approved. | Local retention can grow. Decide how to archive run results and screenshots, and who may clear them. FR-005/008. |
| OQ-06 | Workbook mapping and duplicate IDs | Case IDs must be unique across selected sheets, case-insensitive. Unmapped/incomplete rows are visible and require review. | Some legacy workbooks may use the same ID on multiple sheets. Allowing a composite ID requires an explicit migration decision. FR-006. |
| OQ-07 | Large-suite performance baseline | Approve 5,000 cases, 10 sheets and <20 MB as a pilot with p95 timing targets in FR-006. | Data-heavy workbooks or larger suites may require a parser worker or narrower limits. Confirm one representative QA machine. |
| OQ-08 | Metrics terminology | Call PASS+FAIL / selected **Execution progress** and finalized outcomes / selected **Disposition progress**. | Some reports call any finalized disposition complete. Two explicit percentages prevent ambiguity. FR-007. |
| OQ-09 | Evidence privacy | Require review before export; block known credential surfaces; use redacted copies when necessary. | Review adds effort, but local capture alone does not make pixels safe to share. Decide which projects may export raw screenshots. FR-008. |
| OQ-10 | Camera/fullscreen support | Gate support on a playing QA stream and image validation in native fullscreen. Preserve standalone capture. | Chrome behavior may differ for fullscreen, protected video or a blank stream. Agree on a QA camera and stream owner. FR-008. |
| OQ-11 | Excel results output and future integrations | Ship JSON and reviewed evidence first. Evaluate output workbook copies and ADO adapters as separate approvals. | Preserves original workbook while delaying write-back convenience. Confirm required report consumers and result columns. FR-009. |

**Most important approval:** confirm Phase 1 scope and state any exceptions for toolbar collision, disposition choices and evidence review. Session recovery, workbook compatibility and fuller reporting can then follow in priority order.
