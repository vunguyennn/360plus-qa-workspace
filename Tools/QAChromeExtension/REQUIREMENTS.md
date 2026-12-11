# QA Runner next release backlog

Status: Proposed for Product Owner review

Baseline: QA Runner v0.6.1, source review dated 2026-12-11

## Current workflow

| Stage | Current behavior | Proposed improvement |
|---|---|---|
| Prepare | Import an Excel workbook and select cases by text and Priority. Test Data is shown within the case. | Give the tester a compact view of prerequisites, fixtures, and cleanup instructions before starting a case. |
| Execute | The Runner shows each workbook step. Guided Steps currently targets three pilot cases. | Let QA define reusable navigation hints for other cases. |
| Verify | Expected Result is displayed alongside the case verdict. | Record exactly which expected checks were verified. |
| Capture | Take clean or annotated screenshots from the result shelf. Approval happens in the popup or completed report. | Preview and review captures while the case is still open. |
| Hand off | The HTML report groups results and approved screenshots. | Draft a usable defect handoff from a failed result. |

This review used the extension source and existing test coverage. The workflow has not been revalidated on a signed-in QA tab during this review.

## Proposed requirements

### RUN-REQ-06 · Record verification per expected check · P0

**Outcome.** Show which requirements were verified when a case has several expected outcomes.

- When the workbook gives a structured list of expected outcomes, display one check per item in the existing result shelf. Preserve the source text and order. A single free-text Expected Result continues to use the existing case-level flow.
- Give each check an explicit state of Verified, Mismatch, or Unchecked. Keep the draft state when the tester reloads or resumes the case. Never set a check to Verified from step navigation, evidence capture, or a copied observation.
- A mismatch or unchecked required item prevents saving PASS for a structured case. The saved result and HTML show the state of each check. Verify a four-item case where three items match and one does not, then confirm the mismatch remains visible after export.

### RUN-REQ-07 · Review evidence inside the active case · P0

**Outcome.** Confirm the screenshot is legible while the test screen and its context are still available.

- After a clean or annotated capture, show a thumbnail and **View evidence** on the current result shelf. Display Case ID, step number, and review status. Keep the QA tab and case draft in place.
- Allow the tester to preview, approve, exclude, or capture a replacement. A replacement starts **Needs review** and can supersede the old image only after an explicit choice. The same review state appears in the popup and completed report.
- Verify that approval makes the image eligible for HTML export and exclusion removes it. If a capture or storage operation fails, keep the current draft and previously reviewed images available for retry.

### RUN-REQ-08 · Show prerequisites and cleanup alongside the case · P1

**Outcome.** Reduce false failures caused by missing setup and make temporary QA data easier to clean up.

- Show workbook-supplied preconditions, test data, and cleanup instructions in a collapsible section associated with the current Case ID. Preserve the original Test Data field and keep the case runnable when optional columns are absent.
- Let the tester record a non-secret fixture ID or reference and mark each provided setup or cleanup instruction as done, pending, or not applicable. Keep entries with that case during tab changes and resume. Actions performed on the QA site remain tester-controlled.
- Show outstanding cleanup in the run summary and the HTML report, grouped by Case ID. Verify that a case with a pending cleanup item remains visible after the run is reopened and that completing cleanup does not alter its saved verdict.

### RUN-REQ-09 · Configure reusable Guided Steps outside the extension code · P1

**Outcome.** Extend click guidance beyond the current Note Submitted pilot without shipping a code change per case.

- A QA lead can import an optional guidance mapping that pairs a Case ID and step with a URL scope and a supported target reference, such as a test ID or accessible label. Import shows the number of matched steps and describes invalid or unmatched entries.
- The Runner highlights the control only when the current case and step match the mapping and there is one visible, enabled target in the current UI. Ambiguous or missing targets leave the workbook step available for manual execution. Guidance performs no clicks or changes to the QA app.
- Pilot the mapping on a second module. Verify correct highlighting with one matching control, no highlight with two matching controls, and normal manual execution for a workbook with no mapping.

### RUN-REQ-10 · Prepare an Azure DevOps repro draft from a FAIL result · P2

**Outcome.** Reduce the time spent rewriting reproduction steps after a failure.

- In a FAIL result, offer **Prepare repro draft**. Generate editable English sections for Steps, Actual, Expected, Environment and Evidence. Use the saved case, QA URL, build, and reviewed evidence. Ask the tester to complete missing environment details such as the test account.
- Let the tester review and copy the draft. Include only approved evidence references and label step numbers. The draft does not claim that an image was uploaded to Azure DevOps.
- Copying changes neither the local verdict nor Azure DevOps. Verify a draft with one approved image and one excluded image, then confirm the copied text includes only the approved reference and the saved build.

## Delivery order

1. Start with RUN-REQ-06 and RUN-REQ-07 in separate increments. Pilot on one structured case with several expected checks and one unstructured case. Verify save, resume, review and offline export on a signed-in QA tab before release.
2. Add RUN-REQ-08 and RUN-REQ-09 using a second module. Compare execution with and without the optional workbook fields or guidance mapping.
3. Add RUN-REQ-10 after the case evidence flow is stable. Have a reviewer validate a copied draft against the team's Azure DevOps bug format.
