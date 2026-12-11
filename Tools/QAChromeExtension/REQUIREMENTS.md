# QA Runner next release backlog

Status: Proposed for Product Owner review

Baseline: QA Runner v0.6.1, repository review dated 2026-12-11

## Current workflow

| Stage | Current behavior | Gap addressed by this backlog |
|---|---|---|
| Import | Import an `.xlsx`, filter by text and Priority, and keep selected cases across filters. | Cases can be chosen before a run. During execution, the queue advances sequentially. |
| Execute | The Runner shows the current step, restores the saved draft and evidence, and resumes across QA tabs and Chrome restarts. | Resume can ask for a reload if the page connection is missing. Testers also lack a queue action to defer a case without recording a verdict. |
| Record | Each saved result includes the verdict, environment and build. The completed report can open prior results. | A tester cannot correct a saved observation or verdict with a revision trail. |
| Capture and review | Capture a clean or annotated screenshot, review it in the popup or report, and approve or exclude it. | A reviewer who finds sensitive content in a useful screenshot can exclude it, but cannot redact and review a replacement in the Runner. |
| Report and retest | Open a completed report, filter the results, and download an offline HTML file with approved evidence. | A second run requires manual case selection and manual comparison with the earlier result. |

The existing automated suite covers key parts of the workflow. The recent annotation and report checks used a simulated page. This review used source and test coverage. It did not measure the flow on a signed-in QA tab.

## Proposed requirements

### RUN-REQ-01 · Recover from a broken tab connection · P0

**Outcome.** Help a tester resume work when Chrome has lost the Runner connection, including after an extension update.

- When the popup opens, it distinguishes an unsupported tab, a missing QA page connection, and a ready tab. It shows a recovery action for the current condition while keeping saved runs accessible.
- **Reconnect Runner** restores the page connection on a supported tab where Chrome permits it. If a reload is required, ask before reloading. After either path, **Continue current case** restores the acknowledged draft, Case ID, step and evidence.
- If reconnection fails or is retried, show the reason and preserve the saved session. A repeated reconnect must leave only one Runner in the tab. Verify with a tab opened before an extension reload and with a non-QA tab.

### RUN-REQ-02 · Defer a case without recording a verdict · P1

**Outcome.** Let testers continue when a fixture, account or workspace is temporarily unavailable.

- Open the case queue from the active Runner. See which cases are current, pending, deferred or saved, with Case ID and title. Select a pending or deferred case without changing the workbook order used in reports.
- Choosing **Do later** preserves the step, draft, context and evidence for that case. Returning to it restores these values and leaves the verdict unset unless the tester already chose a draft verdict.
- A deferred case does not increase the saved result count or create a **NOT TESTED** result. A completed report becomes available only when every selected case has a saved verdict. Repeat the defer and resume sequence after restarting Chrome and verify that the queue has no duplicate entries.

### RUN-REQ-03 · Correct a saved result with a revision trail · P1

**Outcome.** Fix a wrong verdict, observation or build in the same run while keeping the original record available for review.

- From **Test Results**, open a saved result and submit a correction with a reason. Store the previous and new values, correction reason and time. Preserve the Case ID, source row, and the original evidence associations.
- Enforce the same verdict rules as the initial save. A correction to FAIL is subject to the existing approved-evidence requirement before export.
- The latest revision appears exactly once in Summary, Test Results and the next HTML export. Show prior values in the result detail. If storage fails, the prior version remains the current result and the tester can retry the correction.

### RUN-REQ-04 · Redact evidence during review · P1

**Outcome.** Let the tester remove sensitive content from a useful capture before sharing the report.

- From the evidence preview, mark one or more regions for opaque redaction and save a new reviewable version. Keep the source capture locally and retain the original Case ID and step on the redacted version.
- Saving a replacement withdraws its source from export in the same operation and puts the replacement in **Needs review**. Once approved, only the flattened redacted pixels appear in the report. Removing an overlay or following a link cannot reveal the covered content.
- Excluding a replacement never restores the withdrawn source to export. Cancelling an unsaved edit leaves the existing review status intact. A failed case without approved evidence remains visible in the export gate. Verify by opening the exported HTML offline and inspecting the embedded image.

### RUN-REQ-05 · Start a linked retest from a completed report · P2

**Outcome.** Recheck unfixed work without re-importing the workbook or comparing two files by hand.

- Select cases from a completed report, with quick filters for FAIL, BLOCKED and NOT TESTED. Before starting, review the selected Case IDs and confirm environment and build.
- The new run uses the original case snapshot and source worksheet positions, keeps a link to the source run, and starts each selected case with a fresh draft. The original run remains available with its own verdicts and evidence.
- The retest report shows the previous and current verdict, environment and build per matched Case ID. Retest totals count only retest results. Verify one FAIL → PASS case and one still-blocked case to confirm that both comparisons are preserved.

## Delivery order

1. On a signed-in QA tab, record the extension version and the QA build from **Avatar → About**. Verify popup launch, same-case resume after Chrome restarts, saved annotation pixels, evidence approval and offline HTML export. Then deliver RUN-REQ-01 and repeat these checks before release.
2. Deliver queue deferral and result correction in separate increments. Verify case identity, saved status totals, and backward compatibility with existing runs after each increment.
3. Deliver evidence redaction before the linked retest flow. Verify offline export after redaction, then verify source and retest reports side by side.
