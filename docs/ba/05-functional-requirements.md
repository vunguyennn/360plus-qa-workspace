# Functional requirements

All requirements are **PROPOSED**. Source references are relative to [the extension](../../Tools/QAChromeExtension/) and the [UX audit](03-ui-ux-audit.md). Priorities reflect the recommendation in the [backlog](08-product-backlog.md). Given/When/Then examples are acceptance targets, not execution results.

## FR-001 — Collision-aware toolbar

- **Requirement ID:** FR-001
- **Feature:** Collision-aware toolbar
- **User Story:** As a tester, I want one small toolbar that leaves application controls usable.
- **Business Objective:** Keep execution in 360 Plus without invalidating layout checks.
- **Current Behavior:** Fixed overlay occupies a rectangle measured from the logo, Search and Fullscreen.
- **Proposed Behavior:** Reserve intersecting host controls, offer compact dock and clean mode, and yield to native search.
- **Preconditions:** An active QA run in an allowed tab.
- **Business Rules:** Never move or restyle host controls; browser panel may reduce viewport and must be closed for original-width checks.
- **Main Flow:** Show suite, full case ID/title, progress and Next/Previous; provide Navigator, Result and overflow access.
- **Alternative Flow:** Collapse to a labeled chip, or use the browser panel for long content.
- **Exception Flow:** If safe bounds cannot be established, hide the inline bar and expose the runner through its browser entry point.
- **Acceptance Criteria:** Given the observed Rules header with a clock, when QA opens the toolbar, then the clock, logo and Fullscreen control remain visible and operable. Given Ctrl+K opens native search, the toolbar yields and restores after dismissal.
- **Priority:** P0
- **Dependencies:** Host header/overlay states; FR-005
- **Source Reference:** content.js stripBounds, layout, setSearch; UX-01/11
- **Status:** PROPOSED

## FR-002 — Step-focused execution

- **Requirement ID:** FR-002
- **Feature:** Step-focused execution
- **User Story:** As a tester, I want readable instructions and expected behavior at the point of execution.
- **Business Objective:** Keep attention on test execution and reduce unnecessary opening of Result.
- **Current Behavior:** Toolbar exposes one truncated step. Expected text is in Result.
- **Proposed Behavior:** Default to one current step and the linked expected result, with full-case and next/previous views.
- **Preconditions:** Imported case with at least one valid step.
- **Business Rules:** Never map expected checks to individual steps unless the workbook provides mapping or a tester explicitly creates one; label whole-case expected results.
- **Main Flow:** Show step n/m, data and pertinent expected result; Next/Previous changes only the step.
- **Alternative Flow:** Expand full case to inspect preconditions, data, requirement/bug refs and all steps when available.
- **Exception Flow:** When a definition has no optional metadata, omit its section. Display long content with wrap and scroll within the panel.
- **Acceptance Criteria:** Given an eight-step source case with one whole-case Expected Result, when Next is used, then the panel shows the next numbered source step and identifies the expected text as case-level. No verdict changes.
- **Priority:** P1
- **Dependencies:** FR-001 and FR-006
- **Source Reference:** content.js render and step; workbook.mjs splitSteps; UX-03
- **Status:** PROPOSED

## FR-003 — Explicit verdict and validation

- **Requirement ID:** FR-003
- **Feature:** Explicit verdict and validation
- **User Story:** As a tester, I want to record a reviewed result with minimal input.
- **Business Objective:** Prevent false passes and preserve the reason for incomplete work.
- **Current Behavior:** Status dropdown offers PASS, FAIL, NOT TESTED. The worker accepts legacy BLOCKED and can copy expected to a blank PASS Actual.
- **Proposed Behavior:** Use PASS, FAIL and NOT TESTED as primary choices. Offer other approved dispositions through More statuses.
- **Preconditions:** Active case; QA has reviewed the result or knows why it could not be executed.
- **Business Rules:** No default verdict. Require Actual for PASS/FAIL, evidence for FAIL, reason for BLOCKED, explicit NOT TESTED and NEEDS CLARIFICATION, and linked active bug ID/reason for SKIPPED_ACTIVE_BUG. Copy Expected only on explicit PASS and only into an empty Actual field; label the source.
- **Main Flow:** Select status, review Actual, add any required fields, then Save or Save & Next.
- **Alternative Flow:** Save Draft keeps incomplete content; review/edit saved outcomes through a new revision or attempt per FR-005.
- **Exception Flow:** Validation stays next to the field, moves focus to the first missing item and retains input. Failed save leaves the original case active.
- **Acceptance Criteria:** Given the last step is reached without a selected verdict, when Save is attempted, then no result or case change occurs. Given FAIL without evidence, save is blocked and Actual is retained. Given PASS with pretyped Actual, the text remains intact.
- **Priority:** P0
- **Dependencies:** FR-002, FR-005, FR-008; OQ-02/03
- **Source Reference:** content.js form; background.js setDraftVerdict and save; UX-05
- **Status:** PROPOSED

## FR-004 — Test Case Navigator

- **Requirement ID:** FR-004
- **Feature:** Test Case Navigator
- **User Story:** As a tester, I want to jump to the right case without losing the current draft.
- **Business Objective:** Reduce time finding unexecuted, failed and high-priority cases.
- **Current Behavior:** Popup search works before Start. Running queue advances sequentially.
- **Proposed Behavior:** Add a searchable queue grouped by module or sheet, with status and priority filters and quick next-unexecuted/next-failed actions.
- **Preconditions:** An imported draft or stored run has a selected queue.
- **Business Rules:** Selection is by stable case key, preserved across filters. An unstarted case and an explicit NOT TESTED disposition appear distinctly.
- **Main Flow:** Open Navigator, filter or search by ID/title/keyword, select target, restore that case's step and draft.
- **Alternative Flow:** Use next-unexecuted from the current position and wrap once. Next-failed means the latest finalized FAIL.
- **Exception Flow:** If a draft cannot be saved, keep the tester on the original case and offer retry. Empty filters show a clear action to reset.
- **Acceptance Criteria:** Given 5,000 selected cases and a draft in case A, when filtering FAIL and opening B, then A remains recoverable and the list renders only a bounded window. Meet FR-006 thresholds on the pilot machine.
- **Priority:** P1
- **Dependencies:** FR-005 and FR-006
- **Source Reference:** popup.mjs showSelection and showRun; background.js save; UX-06/09
- **Status:** PROPOSED

## FR-005 — Durable sessions and attempts

- **Requirement ID:** FR-005
- **Feature:** Durable sessions and attempts
- **User Story:** As a tester, I want to resume from any eligible QA tab and retain earlier results.
- **Business Objective:** Prevent loss and duplicate edits across tabs and browser restarts.
- **Current Behavior:** Chrome local storage retains records; lookup is by tab ID and Save appends one sequential result.
- **Proposed Behavior:** Introduce a durable run index, per-case drafts/attempt history, an editor lease, and pause/resume.
- **Preconditions:** Local Chrome profile with an imported suite and a recoverable run.
- **Business Rules:** Acknowledge success only after durable storage. Preserve immutable prior attempts. Establish an editor lease by run ID with revision checks and explicit takeover. Same-profile local recovery only in MVP.
- **Main Flow:** Record environment, build, browser/version, timestamps and actor label if supplied. Draft saves and final records update run index; pause releases editor; Resume restores case and step.
- **Alternative Flow:** Open a run from another allowed tab read-only, then take over explicitly. Retest creates another attempt with a parent reference.
- **Exception Flow:** On quota or stale revision, show unsaved state and retry/export draft contents; no silent replacement. Migration failure keeps the previous stored run recoverable.
- **Acceptance Criteria:** Given an acknowledged draft and a closed original tab, when Chrome restarts and another QA tab opens the run, then last step and draft are restored. Given two tabs submit the same revision, then only one update commits and the other can recover its text.
- **Priority:** P0
- **Dependencies:** Storage design and migration; OQ-04/05
- **Source Reference:** background.js load, exclusive, publish and save; content.js draft handlers; UX-07
- **Status:** PROPOSED

## FR-006 — Workbook import and preview

- **Requirement ID:** FR-006
- **Feature:** Workbook import and preview
- **User Story:** As a tester, I want to see which case rows will enter a run and why any are excluded.
- **Business Objective:** Avoid silent data loss and make large suites usable.
- **Current Behavior:** ZIP/XML import recognizes header aliases, skips incomplete case rows with IDs, and aborts duplicate IDs.
- **Proposed Behavior:** Preview each eligible worksheet and confirm mapping, required fields, normalized keys, and errors before starting.
- **Preconditions:** Local .xlsx file selected, format and size limits validated.
- **Business Rules:** Required fields: case ID, title, Steps, Expected Result. Optional: priority, module, suite, preconditions, test data, requirement and bug refs. Preserve line breaks and Unicode, source row and sheet order. Ignore empty or summary rows with an explicit count; flag case-shaped incomplete rows. Duplicate trimmed case-insensitive IDs block until corrected or offending sheet excluded explicitly.
- **Main Flow:** Parse, review counts and mapping, select case set, confirm immutable workbook input version, create run.
- **Alternative Flow:** Save/reuse confirmed local column mappings by schema signature; re-import creates a new definition version with a diff and separate session; old executions remain available.
- **Exception Flow:** Encrypted/unsupported/malformed or oversized files show a specific error. Duplicate rows show every conflicting source address. No partial run may start without explicit acceptance of excluded rows.
- **Acceptance Criteria:** Given blank rows, a summary tab, duplicated IDs, Unicode and multiline cells, import preview reconciles source counts and preserves source data. Proposed pilot targets: 5,000 cases across 10 sheets under 20 MB, preview within 3 s p95 and filter within 150 ms p95 at 5,000 rows, measured over 20 runs on the agreed QA workstation.
- **Priority:** P0
- **Dependencies:** Browser parser; FR-005; OQ-06/07
- **Source Reference:** workbook.mjs readWorkbook and splitSteps; popup.mjs workbook handler; UX-09
- **Status:** PROPOSED

## FR-007 — Execution overview and reporting

- **Requirement ID:** FR-007
- **Feature:** Execution overview and reporting
- **User Story:** As a QA lead, I want progress and pass rate with explicit denominators.
- **Business Objective:** Prevent incomplete coverage from being reported as success.
- **Current Behavior:** Popup shows saved results count and current case ID; no outcome totals.
- **Proposed Behavior:** Show per-run and per-module/suite counts from the latest finalized attempt per selected case.
- **Preconditions:** A run with fixed selected case membership.
- **Business Rules:** Total = distinct selected cases. Executed = latest PASS + FAIL. Execution progress = Executed / Total. Pass rate = PASS / Executed. Disposition progress = all finalized statuses / Total. Unstarted and Draft have no finalized attempt and are separate; a retest draft on a previously finalized case leaves the previous outcome counted, with a retest-in-progress flag. Zero denominator shows —. Explicit NOT TESTED is a disposition and never executed.
- **Main Flow:** Open Overview, view each status and filter to its cases; same aggregation applies per group using its own membership.
- **Alternative Flow:** Use exact counts to reconcile; round displayed percentages to one decimal. Module/suite falls back to Unspecified when source data lacks metadata.
- **Exception Flow:** If run or result is incomplete or invalid, display reconciliation error instead of percentages.
- **Acceptance Criteria:** Given 10 cases with 3 PASS, 1 FAIL, 1 BLOCKED, 1 SKIPPED_ACTIVE_BUG, 1 NOT TESTED, 1 NEEDS CLARIFICATION, 1 Draft and 1 Unstarted, show 40% execution progress, 75% pass rate and 80% disposition progress.
- **Priority:** P1
- **Dependencies:** FR-004/005 and OQ-08
- **Source Reference:** popup.mjs showRun; UX-10
- **Status:** PROPOSED

## FR-008 — Clean screenshot and evidence management

- **Requirement ID:** FR-008
- **Feature:** Clean screenshot and evidence management
- **User Story:** As a tester, I want evidence attached to the precise case and step while retaining control over export.
- **Business Objective:** Improve traceability and avoid capturing overlay or sensitive data.
- **Current Behavior:** Visible-tab JPEGs attach to a case/step. One standalone capture is stored separately.
- **Proposed Behavior:** Add clean capture, previews, filenames/IDs, local timestamps with timezone, and reviewed replacement/removal.
- **Preconditions:** Eligible QA tab, active case/step for case evidence, or standalone mode explicitly shown.
- **Business Rules:** Verify tab/run/case/step before capture and association. Temporarily hide runner surfaces and wait for a clean paint; restore in every path. Never collect credentials, cookies or tokens; strip URL query and fragment and block capture on detected sign-in/credential surfaces. Flag uncertain images for manual review; exports require approval of the reviewed image. Removal prompts apply to linked evidence.
- **Main Flow:** Choose Capture or shortcut, receive success/failure acknowledgement, review and optionally caption; export reviewed files with `.json` manifest.
- **Alternative Flow:** Support multiple attachments with timestamp/timezone. Replacements preserve an audit reference. Standalone capture remains isolated. Mark and redact a copy before export when necessary.
- **Exception Flow:** If target tab changes, permission is denied, a protected page is detected or capture is blank, fail visibly or require review and never attach an unverified capture to the next case.
- **Acceptance Criteria:** Given a QA panel open during capture, when successful, image pixels omit Runner UI and metadata matches the intended case and step. Given sign-in page or tab switch, no valid evidence is attached. Verify a playing RTMP video in native fullscreen separately.
- **Priority:** P0
- **Dependencies:** Chrome capture capability and storage budget; FR-001/005; OQ-09/10
- **Source Reference:** background.js takeScreenshot and capture; popup.mjs evidence; UX-08/13
- **Status:** PROPOSED

## FR-009 — Export and workbook preservation

- **Requirement ID:** FR-009
- **Feature:** Export and workbook preservation
- **User Story:** As a test lead, I want portable results linked to their original definitions.
- **Business Objective:** Enable reviews and reporting with reliable provenance.
- **Current Behavior:** Current run can export JSON metadata; screenshots download individually.
- **Proposed Behavior:** Keep the source workbook immutable. Export JSON plus a reviewed evidence bundle and later offer opt-in results workbook copies.
- **Preconditions:** A stored run, and reviewed evidence for image export.
- **Business Rules:** Include run ID, workbook fingerprint/version, sheet/row/case key, attempt data, timestamps/timezone, environment and build. Never overwrite the workbook supplied by the tester. Future workbook export writes only approved result fields into a new copy and preserves workbook structure and definitions.
- **Main Flow:** Select the run and choose results/evidence scope, review output manifest, then export locally.
- **Alternative Flow:** Export results-only when some images are not ready. If future workbook mapping is ambiguous, export JSON and report unmapped cells.
- **Exception Flow:** Quota, file error or invalid references produce a recoverable error; never claim success for partial output without disclosure.
- **Acceptance Criteria:** Given an immutable source workbook and two attempts for case A, export contains both attempts and resolves each included evidence reference. Original file hash remains identical. Future copy is verified against input workbook structure.
- **Priority:** P1
- **Dependencies:** FR-005/006/008; OQ-11
- **Source Reference:** popup.mjs download and JSON export; UX-08/10
- **Status:** PROPOSED

## FR-010 — Accessible settings and shortcut controls

- **Requirement ID:** FR-010
- **Feature:** Accessible settings and shortcut controls
- **User Story:** As a tester, I want a compact interface that works without a mouse and respects 360 Plus shortcuts.
- **Business Objective:** Make frequent actions predictable without covering application controls.
- **Current Behavior:** Settings are represented only by registered shortcut display. Most controls are native, with basic focus handling.
- **Proposed Behavior:** Settings expose density, dock/keyboard preferences, evidence settings and shortcut links. Apply scoped tokens and visible focus.
- **Preconditions:** Supported Chrome profile with runner installed.
- **Business Rules:** Do not override native Ctrl+K. Show unassigned/conflicting bindings. Focus must return to the originating control. Use text and state icons as well as color. Do not add active shortcuts while focus is in a host editable field.
- **Main Flow:** Open settings from overflow or popup, adjust preferences and preview or reset defaults.
- **Alternative Flow:** Use keyboard traversal, escape and shortcut guidance. Narrow view uses labeled compact entry and browser panel.
- **Exception Flow:** If a preferred mode cannot fit or a shortcut conflicts, preserve accessible controls and warn once. Existing run is unaffected.
- **Acceptance Criteria:** Given keyboard-only operation at 200% zoom, tester can open result, select verdict, dismiss and resume without losing focus. Text contrast is at least 4.5:1 and focus/non-text components 3:1 against adjacent colors.
- **Priority:** P1
- **Dependencies:** FR-001/003; PO shortcut and theme decisions
- **Source Reference:** content.js styles and keydown; manifest.json commands; popup.mjs shortcut list; UX-02/12
- **Status:** PROPOSED
