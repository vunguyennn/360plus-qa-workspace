# 360 Plus QA Runner product baseline

| Baseline field | Value |
| --- | --- |
| Product | 360 Plus QA Runner Chrome extension |
| Source revision | `4e4a24c` on `main` |
| Manifest version | `0.7.8`, Manifest V3, Chrome 122 or later |
| Review date | 2026-12-14 |
| Evidence | Repository source and existing product documentation. Browser behavior, visual measurements, and release acceptance were not verified in this review. |
| Related documents | [User guide](README.md) and [requirement backlog](REQUIREMENTS.md) |

## Product purpose and boundaries

QA testers use Runner alongside an authenticated 360 Plus QA tab to execute an imported test suite, record results and evidence, and hand off a reusable report. The tester performs the application actions and decides the case verdict. Runner tracks progress, recognizes supported clicks, validates case results, and stores the run locally.

- The attached execution surface is `https://qaweb360plus.360awareqa.com/`. The environment recorded on a result is reporting metadata. Its choices do not change which site the extension can attach to.
- Workbooks, selected case snapshots, runs, drafts and screenshots live in the current Chrome profile. The current tab binding is session-scoped. An authenticated 360 Plus session is a prerequisite for running cases.
- Existing handoff surfaces are the in-app Runner panel, extension popup, dedicated report tab, offline HTML, run JSON, and individual approved screenshots. The Azure DevOps bug ID on a skipped case is a recorded reference. The current workflow contains no Azure DevOps filing action.

## Business logic

### Workbook and selection

1. The Excel importer reads local `.xlsx` workbooks up to 20 MB. A case worksheet needs recognized headers for Case ID, title, steps and expected result. Each usable row needs those four values. Supported header aliases also allow optional Priority and Test Data or Preconditions. The importer retains the sheet and source row. Incomplete rows are surfaced in import feedback. Duplicate case IDs are rejected.
2. Imported workbooks appear in **Workbook library**. A repeat import with the same file content reuses the stored entry. The library can recover case snapshots from runs created before workbook storage was introduced. Confirming **Delete workbook** removes the local workbook entry and its associated run history, drafts and evidence, and detaches affected tabs. The original Excel file stays on disk.
3. Search filters by case ID, title or source sheet. The Priority menu supports multiple selections across Critical, High, Medium and Low. **Select all shown** applies to the visible cases. Selection outside the current filter remains selected. The selected cases start in workbook order. Starting requires at least one selected case and an eligible QA tab.
4. **Available workbooks** offers packaged workbooks according to the current application path. A tester can start a catalog case or resume the applicable stored case. The created run retains a snapshot of its selected cases and guidance. Later workbook edits apply to future runs.

### Run and step lifecycle

| State | Entry and behavior | Next state |
| --- | --- | --- |
| Active | A new or resumed run is attached to a QA tab. The Runner shows the current case, step and draft. | Active at the next case after a successful save, paused, completed, or ended early. |
| Paused | Starting or opening another run through the pause flow flushes the current draft before switching. The unfinished run remains in profile history. | Active when resumed on an eligible QA tab. |
| Completed | The tester saves the final selected case. The Runner opens read-only results. | Reopen results or review evidence for export. |
| Ended early | The tester confirms from an active run, and Runner saves the final dispositions. The Runner opens read-only results with the early-finish state. | Reopen results, review evidence for export, or resume the unfinished cases. |

- A resumed run restores the saved case, step, draft, and evidence. Moving the run to a different tab transfers its execution binding. After a Chrome restart, the popup can offer the most recently updated unfinished run when the current tab has no bound run.
- **Previous** and **Next** move between steps. **Finish steps** can take the tester from the final step to result entry. Step navigation and recognized clicks update the step position. The verdict is saved by **Save and advance**.
- A trusted QA-site click on a unique, eligible current-step target advances the Runner. If the click uniquely matches a later step, it can jump to that step. A current-step match takes priority. Unrelated, synthetic, ambiguous, or disabled targets keep the position in place. The final step stays visible until the tester uses the result controls or **Finish steps**.
- Target resolution uses a matching JSON override first, then a matching **Guided Steps** worksheet row, then built-in hints or a resolvable single-click instruction. Mappings use the case ID, one-based step number, matching instruction text, application path and target reference. Current source accepts `testId`, `buttonLabel` and `controlLabel` for both sources. JSON uses version 1 and accepts 1–500 entries. The user guide lists a narrower set of JSON target kinds. Guidance highlights a reachable target and the tester performs the click.

### Case verdicts and evidence

Every manually saved result requires a supported environment and a nonblank build from **Avatar → About**. The supported metadata values are QA, QA2, DEV, DEMO and IO. Runner remembers the latest environment and build for draft entry. Each saved case retains its own values. The save UI asks for confirmation when those values differ from the previous result with a recorded environment and build.

| Verdict | Required inputs when saved manually |
| --- | --- |
| PASS | Actual Result. Selecting PASS can copy Expected Result into an empty Actual Result and shows where it came from. The tester can edit it. |
| FAIL | Actual Result and at least one attached screenshot that has not been excluded. Approval is checked separately for HTML export. |
| NOT TESTED | Reason. |

Historical dispositions appear as **NOT TESTED** in the Runner and reports. The recorded disposition, reason, and linked bug ID are still stored with the original result and available in the JSON export.

Draft status, observation, reason, environment and build are saved during editing. **Draft saved** confirms persistence. **Save and advance** validates and saves once for the active case, then opens the next case or the completion summary. Only PASS and FAIL are executed verdicts.

A screenshot records its case and step, capture time and fullscreen state. The capture flow temporarily hides Runner controls and guidance. Known credential screens block capture. The tester reviews screenshots for legibility and sensitive content. Screenshots start **Needs review**, then can be **Approved** or **Excluded**. The popup can save an approved image. Standalone capture is available through the shortcut when there is no active case.

### Early finish and reporting

1. **More QA actions (⋯) → Finish early** is available while a case in the run is active. The confirmation shows the current case position, selected total, saved result count and count that will be marked **Not tested**. **Continue running** or **Esc** dismisses it and restores focus to the overflow button. A stale confirmation refreshes the counts and asks for another confirmation.
2. **Confirm finish** preserves every existing saved result, including manually saved **Not tested** and its reason. Each remaining selected case receives **Not tested** with **Run ended early**. The active unfinished case keeps its stop step, draft notes and associated evidence. An unsaved draft verdict is never promoted to a saved verdict. A failed finish returns an error and allows a retry while the run stays active.
3. After the write succeeds, the Runner shows **Ended early**, the selected total, the number of saved results before early finish and the number marked by early finish. The results keep the original case order. At **Case 3/94** with two saved results, the summary shows **94 total · 2 saved · 92 marked Not tested**, including case 003. **Resume run** in **Overview** or **Workbook library → Run history** clears the automatically assigned outcomes and restores the first unfinished case, its position and draft. The resumed example shows **94 total · 2 saved · 92 remaining**. Reports are available before and after resuming.
4. The dedicated report opens on **Test Results**. It supports result counts by verdict, case search and a status filter. An unfinished run can be viewed as a read-only report. Completed and early-ended runs can download offline HTML when every screenshot is reviewed and each FAIL case has approved evidence. The evidence view supports review and replacement attachments for failed cases. Replacement PNG or JPEG attachments must be at most 2 MB and reference a valid case step.
5. **Export run JSON** is available through the popup once all screenshots in the run have been reviewed. It keeps case and result data, the early-finish marker when applicable, and approved evidence references. HTML embeds approved images, records the early-finish state and outcomes, and omits the unfinished case's draft notes. Draft data stays labeled as draft when shown in the Runner or interactive report.

## Requirements and verification reference

The IDs in this table are baseline references. Existing backlog IDs are linked where applicable. Verification examples define what to compare in a later review and record no execution result.

| ID | Requirement | Verification example | Main surface |
| --- | --- | --- | --- |
| QA-RUN-B01 | Import and validate cases while preserving source references and workbook order. | Import valid and incomplete rows, then try a duplicate case ID and find the affected import feedback. | Popup import |
| QA-RUN-B02 | Keep and reopen imported workbooks and their existing runs in the Chrome profile. Confirm linked-data removal before deleting a workbook. | Open a saved workbook without selecting the file again. Cancel deletion, then confirm with a disposable workbook and verify the source file stays on disk. | Workbook library |
| QA-RUN-B03 | Allow case search, multi-priority filtering and selection independently of the visible rows. | Select a case, hide it by filtering, use **Select all shown**, and verify the final queue count and workbook order. | Popup case selection |
| QA-RUN-B04 | Offer applicable packaged workbooks and store the case snapshot at start. | Start a case from the catalog on a matching path and reopen it from history. Compare the saved case snapshot after the packaged file changes. | In-page catalog |
| QA-RUN-B05 | Preserve run position, draft and evidence across pause, tab transfer and restart. | Pause with an unsaved observation, resume in another eligible tab, and verify the persisted state is restored. | Popup, Runner strip |
| QA-RUN-B06 | Support manual step navigation and synchronize uniquely recognized app clicks. | Compare a recognized current click, a unique later click and an ambiguous click. Verify no verdict is saved by step movement. [RUN-REQ-11](REQUIREMENTS.md#run-req-11--synchronize-the-active-runner-step-with-clicks-on-the-qa-site) | Runner strip, guidance |
| QA-RUN-B07 | Apply guidance precedence and preserve matched guidance in the run. | Give one step a worksheet and a JSON mapping. Confirm the JSON choice is used before and after resume. | Popup configuration, step guidance |
| QA-RUN-B08 | Capture a draft and save a result only after verdict-specific and environment validation. | Save PASS with an observation, attempt FAIL without evidence, and attempt NOT TESTED without a reason. | Result panel |
| QA-RUN-B09 | Record clean and annotated evidence, tie it to the correct step and support review. | Capture at a known step, approve one image, exclude another, and inspect the case and step associations. | Result panel, annotation editor, evidence views |
| QA-RUN-B10 | Complete the run normally after saving its final case. | Save the final selected case and reopen the completion summary from the Runner. | Runner results, report |
| QA-RUN-B11 | End a run early after explicit confirmation and retain valid results and unfinished-case context. | At Case 3/94 with two saved results, cancel once, reopen and confirm. Check 94 rows, 2 saved, 92 marked Not tested, draft attribution and no resume action. [RUN-REQ-12](REQUIREMENTS.md#run-req-12--finish-a-qa-runner-run-early) | More QA actions, confirmation, results, library |
| QA-RUN-B12 | Make results searchable and filterable and apply the existing evidence gates to downloads. | Filter an early-ended run to **Not tested**, compare an HTML export with the report, and check the export gates with pending or missing approved evidence. | Popup Results, report tab, exports |
| QA-RUN-B13 | Keep the UI language preference for the Chrome profile and preserve source text. | Switch between English and Tiếng Việt and reopen the popup. Compare UI labels, workbook text and exported verdict codes. | Popup, Runner, interactive report |

## UI and UX design reference

The wireframes describe layout and reading order from the repository. They are structural references for future comparison.

### Popup and workbook management

~~~text
[360 Plus QA Runner]                       [English ▾]
[Overview]          [Workbook library]          [Results]
Workbook or current case
Progress and available action
[Open on 360 Plus] or [Import workbook]

Case selection
[Find cases]   [Priority ▾]
[Select all shown]  [Clear selection]  Selected count
Case rows in workbook order
[Guided Steps configuration]             [Start]
~~~

- **Overview** surfaces the active case or resumable run and saved progress. **Workbook library** provides workbook search, import, case selection, run history, report access and a confirmed delete action. **Results** provides status metrics, filters and downloads for the bound run.
- Search and filtering keep the queue selection stable. Starting with another run active makes the pause consequence explicit. Library deletion names the workbook and the affected run count before confirmation.
- Evidence previews and review states are accessible through the popup. **Registered shortcuts** shows the browser's currently registered bindings. Default shortcuts are Ctrl+Shift+7 for capture, Ctrl+Shift+8 for draft PASS and Ctrl+Shift+9 for draft FAIL.

### Runner strip and Result panel

~~~text
[Case 3/94]  [Step 1/5  Current instruction]   [‹] [Next] [Result] [⋯]
             Case title

[Case ID and case title]                                      [Close]
[Current step and instruction]           [PASS / FAIL / NOT TESTED]
[Expected Result]                         [Actual Result / reason]
                                          [Environment and build]
[Evidence and draft feedback]         [Capture evidence ▾] [Save and advance]
~~~

- The strip stays in the 360 Plus header. The Result panel occupies an in-flow row above the navigation when that slot can expand, with a workspace-level row as a fallback. Its default height is capped at the smaller of 14 rem and 28% of the viewport. The form scrolls internally and switches to one column at narrow widths. Drag the bottom-right corner grip or use the arrow keys while the grip is focused to resize the panel.
- Case identity and step position remain visible while working. NOT TESTED requires a reason. The environment section expands to expose missing or invalid inputs. Draft and evidence feedback use dedicated status text.
- **⋯** provides native Smart Search, click guidance controls when applicable, and early finish during an active run. Guidance combines an outline and an arrow. **Capture evidence ▾** exposes annotation, while the main button takes a clean screenshot. The editor offers oval, rectangle, arrow and text with color, line width, undo and redo.

### Confirmation and final results

~~~text
Finish this run early?
Case 3/94
Total cases  94           Cases saved  2
92 cases without a saved result will be marked Not tested.
                          [Continue running] [Confirm finish]

Ended early
Run results       94 total   2 saved   92 marked Not tested
[View report]
Test case                  Status           Actual result or reason
003 · Case title           Not tested       Run ended early
                                            Stopped at step 1/5 · Draft …
~~~

- The modal dims the underlying screen, focuses **Continue running**, and accepts pointer or keyboard interaction. Cancelling returns focus to **More QA actions**. Submitting holds the confirmation controls while the write is pending. A failed write leaves a retry message in the dialog.
- The completion view displays the outcome at run level and the disposition at case level. **Ended early** is a run state. **Not tested** is a case verdict. The stopped step and draft notes use separate text from the recorded reason.
- The dedicated report has **Summary**, **Test Results** and **Evidence** navigation. Its result table exposes case details, status, and observation or reason. Search and status filters support review. Evidence readiness explains which reviews or approved FAIL images are still needed before HTML export.
- The baseline uses the current teal action palette with light and dark variants. All states have text labels. The Runner uses named controls, focus indicators and live status messages for feedback. English and Vietnamese apply to localized controls. Source workbook text and typed notes retain their original language, and downloaded HTML uses English labels.

## Backlog trace and source references

| Existing backlog | Relation to this baseline |
| --- | --- |
| RUN-REQ-06 · Verification per expected check | Runner displays Expected Result as a list and saves a case-level verdict. Per-item verification states and the PASS gate tied to those states remain proposed. |
| RUN-REQ-07 · Review evidence inside the active case | Runner captures clean and annotated evidence. Preview and approval are available in the popup or report. Review controls within the active case panel remain proposed. |
| RUN-REQ-08 · Prerequisites and cleanup | The importer recognizes optional Test Data or Preconditions. A dedicated setup and cleanup checklist and clearance state remain proposed. |
| RUN-REQ-09 · Configurable Guided Steps | The current workbook and JSON mapping paths cover the configurable guidance portion. Use the backlog for the remaining rollout and acceptance scope. |
| RUN-REQ-10 · Azure DevOps repro draft | FAIL can be recorded and exported. A dedicated editable repro-draft action remains proposed. |
| RUN-REQ-11 and RUN-REQ-12 | Both have implemented paths in the pinned source. Use their backlog acceptance criteria for execution verification. |
| [RUN-REQ-13](REQUIREMENTS.md#run-req-13--resume-a-qa-runner-run-that-ended-early) | Proposed resume flow for early-ended runs. The pinned baseline ends those runs with report access only. |

| Topic | Repository sources |
| --- | --- |
| Deployment, origin and permissions | [Manifest](manifest.json) |
| Workbook format, catalog and case selection | [Excel importer](workbook.mjs), [catalog UI](catalog.js), [popup logic](popup.mjs) |
| Run, status, evidence and storage rules | [Background worker](background.js), [Runner UI](content.js) |
| Click resolution and annotation | [Guided Steps](guided-steps.js), [annotation editor](annotation.js) |
| UI controls, localization and reporting | [Popup layout](popup.html), [translations](i18n.js), [report logic](report.mjs), [report formatting](report-format.mjs) |

When a release changes one of these flows, update the affected baseline IDs, lifecycle or UI states and the pinned revision. Record browser acceptance separately with the extension revision, QA build and actual result.
