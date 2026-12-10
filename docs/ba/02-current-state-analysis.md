# Current-state analysis

## Evidence and scope

| Classification | Meaning |
|---|---|
| VERIFIED IN SOURCE | Behavior traced to the checked-out implementation at `83d49c3`, v0.1.2. |
| VERIFIED IN UI | Read-only observation on the existing 360 Plus Project Rules tab, 2026-12-10, viewport 2133 × 987 CSS px. |
| USER-PROVIDED | Product Owner description or previously stated preference. |
| INFERRED | A likely consequence of implementation that still needs reproduction. |
| PROPOSED | Design for approval. |
| NEEDS CLARIFICATION | Pending decision or evidence. |

Reviewed all eight files in [Tools/QAChromeExtension](../../Tools/QAChromeExtension/), [workspace instructions](../../AGENTS.md), the [workbook digest](../../knowledge/Test_Cases/TC_RULES-NOTE-SUBMITTED-AUTO.md), and the [prior QA report](../../Reports/Note_Submitted_Extension_Run_20261210/Note_Submitted_Extension_Run_20261210.md). The example workbook has 33 indexed cases. Prior product observations were direct UI checks, with runner and Camera fullscreen coverage separately tracked. The extension folder contains no side panel, automated test suite, or test harness. Earlier command-line smoke checks are not a checked-in suite.

## Architecture

| Surface | Implementation and dependency |
|---|---|
| Chrome runtime | [manifest.json](../../Tools/QAChromeExtension/manifest.json) declares Manifest V3, Chrome 122+, a QA origin allowlist, local storage, active-tab access and three commands. |
| Page overlay | [content.js](../../Tools/QAChromeExtension/content.js) builds a Shadow DOM strip and a result form, measures Smart Search and adjacent header controls, and reacts to native search, resize, DOM changes and fullscreen. |
| Extension popup | [popup.html](../../Tools/QAChromeExtension/popup.html), [popup.css](../../Tools/QAChromeExtension/popup.css) and [popup.mjs](../../Tools/QAChromeExtension/popup.mjs) handle local file selection, pre-run filtering, result review, export and shortcut display. |
| Workbook parser | [workbook.mjs](../../Tools/QAChromeExtension/workbook.mjs) decodes local ZIP/XML, shared and inline strings, worksheet relationships and recognized header aliases. It has compressed input and cumulative entry-size limits. |
| State and capture | [background.js](../../Tools/QAChromeExtension/background.js) validates the QA tab and run/case IDs, serializes operations per tab, publishes state and captures the visible QA tab. The current implementation has no backend or ADO integration. |

## Feature inventory

All rows below are **VERIFIED IN SOURCE** unless an inference is labeled.

| Feature and purpose | Entry and current flow | Files · inputs → outputs | Rules, dependency and usability constraint |
|---|---|---|---|
| Import a workbook | Toolbar popup → Excel workbook → automatic parse | popup, workbook · .xlsx → case rows and incomplete IDs | Requires aliased ID/title/steps/expected headers. Multiple worksheets are read in order. Duplicate IDs abort import; rows with missing required case values are reported as skipped; unrelated rows are ignored. No mapping or review screen. |
| Find and select cases | Popup → filter → check rows → Start | popup, worker · ID/title/sheet/priority, selection → ordered queue | Retains checked items across filters while popup is open, starts in workbook order, and blocks a new run while one is active in that tab. Popup-only selection is volatile. Every match is rendered. |
| Show execution context | Active run → injected header | content, worker · current run → shortened ID, case/step counters and current step | Current-step text is one line with ellipsis and tooltip. Title, data and expected result sit in the result form. Case navigation is sequential on Save. |
| Move between steps | Previous/Next or Finish steps | content, worker · run ID, case ID, prior index → new index | Worker rejects stale step requests. Finish steps opens the result form. No individual checkpoints or step-specific expected-result mapping. |
| Draft and save result | Result form or PASS/FAIL shortcut → edit → Save and advance | content, worker · status, actual, evidence → draft or saved result | Visible choices PASS, FAIL, NOT TESTED. Worker also recognizes legacy BLOCKED. Actual and status required, PASS/FAIL require all steps reached, FAIL requires evidence. Choosing PASS can copy Expected Result into an empty Actual Result. Saved copies are tagged with their source. Typing is debounced 280 ms. |
| Capture and review evidence | Result or Ctrl+Shift+7 → popup → preview or save JPEG | content, worker, popup · active QA viewport → JPEG, case ID, step, timestamp, path, fullscreen flag | Chrome capture permission and active-tab checks required. Multiple images may attach. Without an active run, shortcut replaces the standalone capture for that tab. No caption, delete, bulk export or overlay removal. |
| Reuse native Smart Search | Search button or Ctrl+K → Esc to return | content · native search control and events → QA strip hidden/shown | Uses host DOM ID, button text, focus and Escape. Fullscreen hides the strip. Behavior varies with host DOM and window state. |
| Review results and export | Popup → Current run → individual JPEG or JSON | popup, worker · current run → summary, text results, evidence metadata in JSON | Current tab only. JSON excludes image bytes; images download individually. No filters for saved outcomes, no history browser, no Excel write-back. |
| Resume an active tab | Page load → worker lookup by Chrome tab ID | worker, content · tab pointer and stored run → step/result restoration | Records persist locally. Old run keys remain after pointer replacement; there is no retrieval UI for old IDs or tab reassignment. **INFERRED:** browser restart can make a run unreachable if tab IDs change. |
| View shortcuts | Popup → Registered shortcuts | manifest, popup · registered commands → binding list | Default capture Ctrl+Shift+7, draft PASS Ctrl+Shift+8, draft FAIL Ctrl+Shift+9. Availability and fullscreen behavior still need verified coverage. |

## Data boundaries

- **Case definition:** ID, title, steps array, expected text, data, priority, source sheet and row. Current schema collapses Test Data and Preconditions into one field alias group and lacks an immutable workbook/version identifier.
- **Run:** Random run ID, workbook filename, ordered case snapshots, current case/step, draft, results, evidence and start time. Per-tab pointer is separate from stored run. Draft Actual can carry Expected Result provenance.
- **Execution result:** Case ID, verdict, actual, evidence IDs, saved time, optional copied-actual provenance. Results are appended, with no attempt grouping, edit workflow or stored build field.
- **Evidence:** JPEG data URI and case/step ID, ISO timestamp, path and fullscreen flag. Storage is local. Source workbook is read-only, and embedded workbook text is rendered as text in the inspected flows.
- **Concurrency:** Worker queue serializes one tab and rejects mismatched case/version-of-step requests. Cross-tab locking, recoverable ownership and schema migration are absent. Long-run quota, race at popup close, and fullscreen image quality need verification.
