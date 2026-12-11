# Guided Steps full-system checkpoint

Updated 2026-12-11 ICT. Status IN PROGRESS. The pilot and rollout are pending live verification.

## Resume here

1. Read this checkpoint and [Runner README](../../Tools/QAChromeExtension/README.md). Read the QA and browser rules that apply. Use the spreadsheet skill before editing a workbook and `qa-ui-layout-probe` for the live arrow check.
2. Check the current chat for a Devices tab shared through **@Chrome**. Use only that shared browser tab and its page UI. The user will operate the Chrome toolbar, manage profiles/extensions, and exit and reopen Chrome. Use the profile that already has QA Runner. Confirm it from the visible Runner and ask the user to load the current source there if needed. Do not install Runner in the separate profile named `QA`.
3. Once the shared tab shows `MANAGE-DEVICES-AUTO-006` at step 3, run Devices checks D1–D3 below. If the tab or case is missing, request only the missing state and continue inventory or other offline work. Keep the live verification status open.

## Baseline and outstanding work

| Item | Last verified or pending |
|---|---|
| Runner source | Commit `e750725` was pushed to `origin/main`. It adds single-click instruction matching and the in-workbook `Guided Steps` sheet. The manifest still declares `0.6.2`. Confirm the loaded revision by behavior, such as the workbook guidance count, since the version alone cannot identify that commit. |
| Local regression | 20/20 passed at `e750725`. Persistence was tested with simulated storage and a recreated worker. |
| QA host | `https://qaweb360plus.360awareqa.com/`. Devices and **New Device** were visible on build `5.1.0.1290` on 2026-12-11. Re-read Avatar → About on the shared tab. |
| Chrome | The separate Chrome profile named `QA` did not have QA Runner. The user chose their existing Runner profile and requested browser-tab control only. |
| Pilot case | `MANAGE-DEVICES-AUTO-006`, step 3 of 3, `Open filters and New Device`. Source [Manage Devices workbook](../../Test%20Cases/Manage_Devices_Automation_Test_Cases.xlsx). Built-in guidance expects `/aware/manage/devices` and `buttonLabel` → `New Device`. [Pilot mapping](../../Tools/QAChromeExtension/examples/manage-devices-pilot.json). |
| Live verdicts | Arrow and Chrome restart persistence are **BLOCKED** pending the shared tab with the proper active case. The earlier blank page recovered in the separate QA profile. No correct live arrow was observed. |
| Workbook rollout | Initial inventory found 36 tracked `.xlsx` files under `Test Cases`, of which 30 match `*Automation_Test_Cases.xlsx`. Six other files need import-eligibility checks. No workbook was updated in the previous passes and no rollout cases have been signed off. |
| Test data and ADO | No synthetic records or ADO changes for this Guided Steps effort. No previous defect exclusion is recorded. Check relevant existing bugs before executing each new live batch. |

## Pilot Devices on the live QA site

| Check | Action | Evidence and criterion |
|---|---|---|
| D1. Confirm the target | Read build and current route. Confirm case ID, step 3/3, and exact instruction. Find **New Device** and **Filter** using visible controls or the DOM. Scroll the candidate into view if needed and recheck. | The page, case and step match. Record viewport and measurable target geometry. A visible button alone is insufficient evidence of guidance. |
| D2. Confirm the arrow | Inspect the live arrow and outline. Measure the outline against **New Device** and verify the arrow points to that outline. | One visible highlight is on **New Device**. **Filter** has no Runner outline. Record dimensions and a cropped full-scale screenshot that avoids device data. Note the active case, step and saved run identity available in the UI. |
| D3. Confirm profile persistence | Ask the user to exit Chrome completely, reopen the same Runner profile, return to Devices and choose **Continue current case** or reopen the same saved run. Check the newly shared tab and repeat D2. | Same saved run, case and step resume. The arrow and outline target **New Device** without importing the workbook or JSON again. Tab reload is a separate outcome. If reopening a new run is the only observable result, profile persistence remains unverified. |

The built-in Devices hint proves guidance on input that matches the shipped pilot. To prove that an **imported** mapping survives, use the Devices workbook with an embedded `Guided Steps` row, confirm the popup reports the row matched, and verify the saved run was created from that workbook. Where the default hint could mask a lost mapping, add a separate persistence check with a workbook-only hint for a simple read-only control whose instruction has no automatic hint and whose case has no built-in hint. Record that hint visibly before and after a full Chrome restart on the same run.

## Full-system rollout plan

| Phase | Work | Exit criterion |
|---|---|---|
| 1. Inventory and import audit | Enumerate the 36 workbooks in `Test Cases`, starting with Devices. Use the team cache for a first pass and match the original XLSX with the Runner’s real import rules for exact step numbering. Record module, workbook, import status, case and step counts, and existing guidance. Review the six non-Automation files for header and case ID compatibility. Identify portal, REST, mobile or other host surfaces explicitly. | Every workbook has an import disposition and a row in the rollout ledger. Unsupported surfaces are documented under the current QA-only host scope. |
| 2. Classify actionable steps | For each imported step, record whether it has a single explicit click, navigation chain, wizard action, row-specific control, or multiple clicks. Keep assertions, API-only actions, waiting, reading and keyboard-only actions out of the click denominator. Audit automatic hints on the live screen even when import says the step is guidable. | Each actionable click has a case ID, 1-based step number, instruction and one coverage disposition. |
| 3. Discover targets on QA | Follow each module flow through normal browser navigation. Capture the current pathname, visible accessible name, state and a stable `data-testid` where available. Use `:id` for a numeric dynamic segment only when the route has been confirmed. Probe dialogs, menus and row actions in their actual state. Cover unique screens and reusable control states first, then apply those verified mappings to matching cases. | Every added target is tied to an observed screen and UI state. Duplicate and row-specific targets have a stable scoped reference or an explicit gap. |
| 4. Add guidance to each workbook | Add or extend `Guided Steps` with `Case ID`, `Step`, `Instruction`, `Path`, `Target Kind`, `Target Value`. Prefer `testId` for stable controls, `buttonLabel` for a unique named button and `controlLabel` for other named controls. Preserve source cases and existing sheets. For compound actions that need separate highlights, keep the action order, use one click per numbered step, and verify the new numbering and references. If a stable target needs additional Runner scoping, capture the smallest concrete requirement and test the change before using the mapping. | Reopen the workbook, verify original content and valid guidance rows, and import it cleanly in Runner. Record matched rows, invalid rows and missing targets. |
| 5. Verify on the QA tab | Run Devices first, then batch by module. Suggested order is Manage and Spaces, Settings and Shell, Maps and Dashboards, Projects and Rules, Alerts and Broadcast, then Logs and Reports. Verify a representative lifecycle per module and each distinct target/route/state used by the shipped mappings. Record results for case-step mappings exercised directly and those covered by the same verified target and state. Test duplicates, wrong route, disabled/covered controls, page reload, and same-profile run resume. | Each in-scope module has live evidence and each mapping has a verdict. Use synthetic fixtures only if needed. Stop before destructive or send actions unless separately authorized for the test, since highlighting the control can be verified without invoking it. |
| 6. Close the rollout | Reconcile workbook counts and click-step dispositions. Record each remaining access, environment or selector dependency and keep those rows open. Update this checkpoint after each verified batch and commit only the batch files. | Every eligible actionable click is either verified on QA or has a specific open gap. Report unresolved gaps explicitly and keep the rollout open until the completion criteria are met. |

## Coverage ledger and checkpoints

Keep one ledger row per tested or pending action with `Workbook`, `Module`, `Case ID`, `Step`, `Action`, `Instruction`, `Hint source`, `Route`, `Target kind`, `Target value`, `Build`, `Live status`, `Evidence`, and `Blocker / next action`. Workbook-level totals should reconcile as `eligible click actions = PASS + FAIL + BLOCKED + NOT TESTED`. Before importing, record steps with multiple eligible clicks as distinct actions so one highlighted control cannot make the entire step count as covered.

Update this section at milestones only. Record the workbook and row ranges completed, source revision, separate Devices D1–D3 verdicts, verified route/control states, report or evidence paths, next workbook and first unchecked case-step. Run results remain local unless the user separately asks to publish test evidence or file a bug.

**Next action:** Obtain the existing-Runner Devices tab at step 3 through @Chrome, verify D1 and D2, then have the user restart Chrome for D3. In parallel with any wait for the tab, build the workbook inventory and classify Devices actions from the team cache.
