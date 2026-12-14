# 360 Plus QA Runner

Chrome Manifest V3 MVP for `https://qaweb360plus.360awareqa.com/`.

See the [product baseline](PRODUCT_BASELINE.md) for current business rules, requirements and UI/UX. See [the next release backlog](REQUIREMENTS.md) for proposed requirements and acceptance criteria.

1. In the Chrome profile used for QA, open `chrome://extensions`, enable Developer mode and choose **Load unpacked**. Select this folder. Reload the existing 360 Plus QA tab.
2. Open **360 Plus QA Runner** from the Chrome toolbar. **Import workbook** opens the file picker directly. After import, select cases and start the run on the 360 Plus QA tab. The queue uses workbook order. **Workbook library** reopens imported workbooks and their saved runs without prompting for the Excel file again. **Delete workbook** removes its local workbook copy and saved runs, including drafts and evidence. The original Excel file stays on disk. Runs saved before the library was introduced recover the case snapshots they contained.
   Open **Priority** to filter by any combination of Critical, High, Medium and Low. **Select all shown** toggles cases in the current view. Selections outside the filter stay in the queue and are counted next to **Start**. With a run already active, **Pause current & start** saves pending draft changes before switching. In a different QA tab or after restarting Chrome, **Continue current case** offers the most recently updated unfinished run when the tab has no active case. **Saved runs in this Chrome profile** lets you pick another run or reopen completed results. Resuming moves the Runner to the current tab and restores the saved step, draft, and evidence.
3. The QA strip reserves the 360 Plus logo, clock, and adjacent header controls. The bold line shows the current step, with the case title underneath. The Runner advances after an identifiable click on the QA site. A click that uniquely matches a later step moves the Runner to that step. Use **Previous** and **Next** when a step needs manual navigation. The **Result** shelf opens when a run loads. Use **Result** to toggle it and view the Expected Result or enter your verdict and Actual Result. The shelf automatically shows the saved case count and workbook after the final save. Use **Close** to collapse it and **View results** to open it again. If the expected host layout is unavailable, the shelf uses a centered fallback. Choose **… → Search** or press **Ctrl+K** to use native Smart Search. Press **Esc**, use the Smart Search dismiss control, or choose **Continue current case** in the popup to restore the Runner.
4. Choose **PASS**, **FAIL** or **NOT TESTED**. **More statuses** offers **BLOCKED**, **SKIPPED_ACTIVE_BUG**, and **NEEDS CLARIFICATION**. Result validation asks for an observation on PASS/FAIL, a reason for other dispositions, and a linked active Azure DevOps bug ID for SKIPPED_ACTIVE_BUG. Choose **Environment** and enter the build from **Avatar → About**. The Chrome profile remembers the latest entries for new runs, and each case result keeps its own environment and build in **Results & export** and the JSON export. The menu records environment metadata for the result. Selecting PASS copies Expected Result into an empty Actual Result with visible provenance. Runner automatically saves draft edits. **Draft saved** confirms that the write succeeded. **Save and advance** records your result from any step and keeps the result shelf open at the next case. Saving the final case keeps the shelf open and shows a read-only completion summary.
5. **Capture evidence** and **Ctrl+Shift+7** capture the visible QA tab after temporarily hiding the strip and shelf. If Chrome needs capture access, open QA Runner from the Chrome toolbar on that tab, then retry. **Ctrl+Shift+8** and **Ctrl+Shift+9** store draft PASS and FAIL. Use the popup to preview every screenshot and choose **Approve for export** or **Exclude from export**. Only approved screenshots can be saved. Pending evidence prevents run JSON export, while excluded evidence stays local and is omitted from exported references.
6. **Evidence**, **Saved runs in this Chrome profile**, and **Registered shortcuts** are available below the main action. To check Camera RTMP fullscreen separately, use **Ctrl+Shift+7** in a QA tab with no active run. Open **Evidence → Standalone capture** in the popup and review the image and reported fullscreen state.
7. Choose **English** or **Tiếng Việt** in the popup header. The choice stays in this Chrome profile and applies to the popup, execution strip, and result shelf. Workbook content, typed observations and exported status codes retain their original values. Chrome controls the language of its own extension settings and file picker.

### Available workbooks

On **Manage → Devices**, open **Available workbooks** at the lower left. Choose a case from the bundled Manage Devices workbook and select **Start case**. If another run is active, **Pause current & start** saves its draft first. The catalog reads the packaged file locally and uses the same Guided Steps worksheet as the Excel import.

After restarting Chrome, reopen **Manage → Devices → Available workbooks** and select **Resume** next to the stored case ID. For the Manage Devices pilot, step 3 of `MANAGE-DEVICES-AUTO-006` shows an arrow at **New Device**. Reopen the catalog and look for **Saved Guided Step: New Device** to confirm the stored run contains the mapping. The built-in pilot can also show the arrow, so the arrow alone cannot establish mapping persistence.

When updating the source workbook, copy `Test Cases/Manage_Devices_Automation_Test_Cases.xlsx` to `catalog/Manage_Devices_Automation_Test_Cases.xlsx` and reload the unpacked extension. Existing runs retain their original workbook snapshot.

### Guided Steps pilot

Cases `RULES-NOTE-SUBMITTED-AUTO-001` through `RULES-NOTE-SUBMITTED-AUTO-003` show a click arrow and outline when the current action has a unique, reachable control. Follow the arrow to find your QA project and open **Rules** and **New Rule**. If multiple QA projects match, narrow the search or choose your intended project yourself. In the wizard, perform the application action yourself. Use the Runner's **Next** for any action it cannot match. For case 001, enter a temporary QA rule name in **Details**, then click the wizard's **Next** to read the trigger options. For case 002, the arrow moves to **Note Templates** after you select **Note Submitted**. Cancel the wizard after either check. For case 003, choose your two intended templates and reopen the rule manually. The Save step points to **Save but Don't Activate** when that option is available.

Use **… → Hide click guidance** to turn off the arrow for the current page. If the target is unavailable, follow the workbook instruction. **Capture evidence** and **Ctrl+Shift+7** temporarily hide the arrow and outline, including when the Runner is inside the rule wizard.

### Guide clicks from an imported workbook

Import the workbook, select the cases, and start the run. A step like `Click New Device` or `Bấm “Lưu”` highlights the uniquely visible, enabled and reachable control with that exact label. The highlight follows the active step. The tester performs each click. This applies to the active case in any workbook, including a resumed run. The Runner keeps the final step visible until the tester uses the result controls or chooses **Finish steps**.

For steps with several actions, write one click per numbered step to guide each action in order. For icon-only buttons, repeated labels, or steps whose instructions must stay bundled, add a `Guided Steps` worksheet in the same workbook. For a bundled step, map the click that completes the step if it should synchronize automatically. Use one row per guided case step with these headers.

| Case ID | Step | Instruction | Path | Target Kind | Target Value |
|---|---:|---|---|---|---|
| MANAGE-DEVICES-AUTO-006 | 3 | Open filters and New Device | `/aware/manage/devices` | `buttonLabel` | New Device |

Use a 1-based step number and copy its exact instruction without the numbering. `testId` matches an exact `data-testid`. `buttonLabel` matches a button label. `controlLabel` also covers links, tabs, menu items and form controls. Use the exact `/aware` pathname without query or fragment. A `:id` segment matches one numeric ID, as in `/aware/projects/project/:id/rules`. The import summary reports matched rows, guidance coverage across the workbook, and issues with the corresponding workbook row numbers. Coverage counts steps with an available hint. The Runner checks whether the target is reachable on the live page when the step opens.

The existing Manage Devices workbook has built-in guidance for the example step above. Its highlight is scoped to the Devices page. If a target is missing, covered, offscreen, disabled, or ambiguous, the tester can continue from the instruction shown in the Runner.

### Import an optional JSON override

After importing the workbook, open **Guided Steps configuration → Import guidance JSON**. The popup shows matching steps and explains rejected entries. Start the selected cases to save their matching guidance into the run. The same guidance is used when the run resumes in another tab or after Chrome restarts.

Use the following format and replace the illustrative values with the workbook's actual Case ID, 1-based step number, step text and the target on the QA page. `path` is the exact `/aware` pathname without any query or fragment. `target.kind` accepts `testId` for an exact `data-testid` or `buttonLabel` for an exact visible or accessible button label. Whitespace between words is normalized in step text and labels. Use one entry per Case ID and step.

```json
{
  "version": 1,
  "steps": [
    {
      "caseId": "QA-101",
      "step": 2,
      "instruction": "Open Devices",
      "path": "/aware/manage/devices",
      "target": { "kind": "testId", "value": "example-devices-control" }
    }
  ]
}
```

For each step, the Runner uses a matched JSON override first, then a matched `Guided Steps` row, then built-in pilot guidance or a single-click instruction it can resolve by label. Imported mappings are saved with the selected cases and restored when resuming the run. The [Manage Devices JSON example](examples/manage-devices-pilot.json) can also be used to verify the override workflow.

The Excel importer handles local `.xlsx` OOXML worksheets with a case ID, title, steps and expected result header. Case rows preserve the source sheet and row. The extension reads the file locally and stores runs and evidence in the Chrome profile. FAIL requires evidence. Screenshot capture records the current step and whether the tab reported fullscreen at capture time. Known credential screens block capture. Review is still required because the extension cannot verify all sensitive pixels or that an RTMP frame contains playable content.

Run local regression tests with `node --test --test-isolation=none Tools/QAChromeExtension/tests/phase1.test.cjs` from the workspace root.

### Completed run reports

Choose **View report** in the completion summary, Overview, or a run in the **Workbook library**. The report opens on the test results table with one summary card per status. Use the cards, search field, or status dropdown to filter the table. An in-progress report is read-only. Use **Evidence** to approve or exclude screenshots. You can attach a PNG or JPEG for a FAIL case when it needs replacement evidence. Review the new attachment before exporting.

**Download HTML report** creates a standalone English file with Summary, Test Results and embedded approved Evidence. Pending reviews and FAIL cases without approved evidence block export. The downloaded report works offline, including search and status filters.

### Annotated evidence

Open **Capture evidence ▾ → Capture with annotations** from the active result shelf. Use the toolbar on the left to draw an oval, rectangle or arrow, or type and place text. Choose a color and line width and use Undo/Redo while editing. **Capture & save** hides the toolbar, captures the marked page, and returns to the current case. The image is attached to the current step and needs review before export. **Cancel** or **Esc** returns to the case without adding an image. The main **Capture evidence** button still captures the clean view in one click.
