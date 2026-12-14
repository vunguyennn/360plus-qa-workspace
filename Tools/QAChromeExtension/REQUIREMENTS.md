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

### RUN-REQ-11 · Synchronize the active Runner step with clicks on the QA site

**User story.** As a tester executing an imported workbook, I want the Runner to follow the actions I perform on the QA site so I can continue testing without pressing **Next** after each recognized click.

**Scope.** Apply this behavior to every test case in every supported workbook, including workbooks already in the library and runs that resume. Match clicks within the active case on the QA tab attached to the run. The existing workbook format is sufficient for clicks the Runner can identify from step text or existing guidance. Optional **Guided Steps** mappings can identify other supported controls.

**Acceptance criteria**

1. When the tester clicks the unique, enabled control for the current step on the QA site, the Runner shows the next numbered step and persists that position. The header, Result panel, and visible click guidance agree on the active step. For example, clicking **Settings** while the Runner shows step 1, “Click Settings in the application navigation”, moves the Runner to step 2.
2. If the click matches only one later step in the active case, the Runner moves to that step and shows its instruction. Earlier steps retain their existing execution state. A click matching both the current step and a later step follows criterion 1. If several later steps match, the position stays at the current step.
3. Unrelated clicks, clicks in Runner controls or other tabs, synthetic clicks, and unresolved targets leave the step position in place. Steps that require typing, verification, several actions, or confirmation of an outcome use manual navigation unless an explicit mapping identifies the click that completes the step. **Previous** and **Next** remain available.
4. Each recognized click causes at most one transition. The position survives navigation in the attached tab and is restored when the run resumes. Rapid or repeated clicks and manual navigation during an automatic transition must avoid extra transitions, stale step errors, and updates to another case or run.
5. The final step keeps its number visible and the case remains open for a manual verdict and save. Automatic step changes preserve the draft, verification states, and existing evidence references. A new capture uses the step displayed when capture begins.

**Initial estimate.** Allow 1–2 working days for development and QA on uniquely mapped current-step clicks. Allow 3–5 working days total for the proposed scope, including unique later-step matching, navigation and resume, and regression checks across imported workbooks with and without guidance. The estimate assumes reuse of Guided Steps target resolution and the existing step update flow. If additional workbook steps need mappings, authoring effort depends on their number and complexity.

### RUN-REQ-12 · Finish a QA Runner run early

**Requirement.** As a tester who cannot execute every selected case within the available time, I want to finish the active run from the Runner's **More actions (⋯)** menu so I can review and share the results recorded so far.

**Scope.** The same flow applies to new and resumed workbook runs. It covers the Runner menu, confirmation dialog, results summary and table, reopening saved results, and the existing report exports.

**Acceptance criteria**

1. **Open the confirmation.** While a run has at least one selected case without a saved result, **More actions (⋯) → Finish early** opens a confirmation dialog on the current run. The dialog title is **Finish this run early?** It shows the current case position, total selected cases, saved results, and cases that will be marked **Not tested**. The current case is included when it has no saved result. The dialog offers **Continue running** and **Confirm finish**. English and Vietnamese labels follow the Runner language setting.
2. **Continue the run.** Selecting **Continue running** or pressing **Esc** closes the dialog and returns focus to **More actions**. The active case, step, draft, evidence, and saved results are preserved. The case remains available for normal execution and saving.
3. **Confirm the finish.** Selecting **Confirm finish** persists the run as **Ended early**. Every selected case without a saved result receives **Not tested** (`NOT TESTED`) with the reason **Run ended early**. Saved verdicts, observations, metadata, and evidence references are preserved. Confirmation can succeed with zero saved results and requires no per-case entry.
4. **Preserve the in-progress case.** Keep its last step and any draft notes with that case. The results table identifies the step at which the tester stopped and labels any existing notes **Draft**. The draft verdict and notes never become a saved verdict or Actual Result through early finish. Existing screenshots keep their case and step attribution and evidence review status.
5. **Show the final results.** After the finish is saved, open the Runner results panel and display **Ended early**, the total selected cases, the number of saved results, and the number marked **Not tested** by early finish. The results table includes every selected case in its original order, with its case ID, title, outcome, and reason when applicable. A previously saved `NOT TESTED` result retains its original reason and contributes to the saved-result count. At **Case 3 of 94** with two saved results, the summary shows **94 total, 2 saved, 92 marked Not tested**. Case 003 shows where testing stopped, and cases 004–094 show **Run ended early**.
6. **Reopen and export the result.** After a reload or browser restart, the saved run opens its final results with the same state, counts, verdicts, and reasons. The run is closed to further execution and is unavailable through **Continue current case**. Existing HTML and JSON exports include the early-finish state and case dispositions, and existing evidence review rules still apply.
7. **Handle retries and concurrent updates.** While finishing, prevent repeated submissions. If the run changed after the dialog opened, refresh the counts and ask the tester to confirm again. If saving fails, keep the run active with its existing results, draft, and evidence, show an error, and allow a retry. Retrying cannot duplicate case results. The **Ended early** state appears only after a successful save.
8. **Keep regular completion available.** When the final selected case already has a saved result, the **Finish early** menu item is unavailable and the run uses its normal completion state.

### RUN-REQ-13 · Resume a QA Runner run that ended early

**Requirement**

As a tester who ended a run early because time was limited, I want to resume that same run when I have more time so I can finish the remaining cases using the results and progress already recorded.

**Scope**

This proposal changes the resume restriction in RUN-REQ-12 criterion 6. Early finish still produces an **Ended early** report for review and export until the tester explicitly resumes the run. Resume applies to eligible runs that were already ended early before this feature was introduced.

**Acceptance criteria**

1. **Find the resume action.** For an **Ended early** run with cases automatically marked **Not tested** by early finish, show **Resume run** in the popup **Overview** for the displayed run and beside that run in **Workbook library → Run history**. Keep **View report** available while it is ended early. A normally completed run offers report access. Localize the new action for English and Vietnamese.
2. **Resume the selected run.** On an eligible 360 Plus QA tab, **Resume run** reopens the same run and selected case queue. If a different run is active on that tab, use the existing pause confirmation and save its draft before switching. Cancelling the switch preserves both runs. Outside an eligible QA tab, guide the tester to open one.
3. **Restore the stopping point.** Reopen the first case without a user-saved result at its saved step or result-entry position. Restore its draft status, observation, reason, linked bug ID where applicable, environment, build, guided steps, and evidence with its review state. If a saved stop position is unavailable but the first unfinished case can be identified, open it at step 1 and preserve all available draft data.
4. **Reopen the remaining cases.** Clear only the outcomes automatically assigned by early finish. Preserve user-saved results and their metadata and evidence, including any manually saved `NOT TESTED` and its original reason. At **Case 3/94** with two saved results, resume at Case 003 and show **94 total · 2 saved · 92 remaining**, including the current case. Cases 004–094 stay in their original order after Case 003.
5. **Update results and reporting.** After resume succeeds, display the run as **In progress** in the Runner, popup and history. When the tester opens or refreshes the report, show the remaining cases as pending and apply the existing in-progress report rules. Previously downloaded reports remain point-in-time snapshots.
6. **Persist and protect the resume.** A refresh or Chrome restart after a successful resume restores the active run through the existing resume flow. Repeated requests must preserve saved results and create no duplicate run or case result. If resume fails or the stored early-finish outcomes cannot be safely distinguished from saved results, keep the run **Ended early**, preserve its data, and show an explanation.
7. **Complete or finish early again.** After resuming, **Save and advance** records each newly completed case in the same run. Saving the last case produces the normal **Completed** state. If the tester ends the run early again, assign the early-finish disposition only to the cases still without a saved result. These cases remain eligible for another resume.

## Delivery order

1. Start with RUN-REQ-06 and RUN-REQ-07 in separate increments. Pilot on one structured case with several expected checks and one unstructured case. Verify save, resume, review and offline export on a signed-in QA tab before release.
2. Add RUN-REQ-08 and RUN-REQ-09 using a second module. Compare execution with and without the optional workbook fields or guidance mapping.
3. Add RUN-REQ-10 after the case evidence flow is stable. Have a reviewer validate a copied draft against the team's Azure DevOps bug format.
