# 360 Plus QA Runner

Chrome Manifest V3 MVP for `https://qaweb360plus.360awareqa.com/`.

See [the next release backlog](REQUIREMENTS.md) for the workflow review, proposed requirements and acceptance criteria.

1. In the Chrome profile used for QA, open `chrome://extensions`, enable Developer mode and choose **Load unpacked**. Select this folder. Reload the existing 360 Plus QA tab.
2. Open **360 Plus QA Runner** from the Chrome toolbar. Use **Continue current case** to return to the active case. **Import workbook** and **Start a new run** open the file picker directly. Select `Test Cases/Rules_Note_Submitted_Automation_Test_Cases.xlsx`. Filter by case ID and select `RULES-NOTE-SUBMITTED-AUTO-001` and `RULES-NOTE-SUBMITTED-AUTO-003`. Start the selected cases. The queue uses workbook order.
   Open **Priority** to filter by any combination of Critical, High, Medium and Low. **Select all shown** toggles cases in the current view. Selections outside the filter stay in the queue and are counted next to **Start**. With a run already active, **Pause current & start** saves pending draft changes before switching. In a different QA tab or after restarting Chrome, **Continue current case** offers the most recently updated unfinished run when the tab has no active case. **Saved runs in this Chrome profile** lets you pick another run or reopen completed results. Resuming moves the Runner to the current tab and restores the saved step, draft, and evidence.
3. The QA strip reserves the 360 Plus logo, clock, and adjacent header controls. The bold line shows the current step, with the case title underneath. Use **Next** after performing a step. The **Result** shelf opens when a run loads. Use **Result** to toggle it and view the Expected Result or enter your verdict and Actual Result. The shelf automatically shows the saved case count and workbook after the final save. Use **Close** to collapse it and **View results** to open it again. If the expected host layout is unavailable, the shelf uses a centered fallback. Choose **… → Search** or press **Ctrl+K** to use native Smart Search. Press **Esc**, use the Smart Search dismiss control, or choose **Continue current case** in the popup to restore the Runner.
4. Choose **PASS**, **FAIL** or **NOT TESTED**. **More statuses** offers **BLOCKED**, **SKIPPED_ACTIVE_BUG**, and **NEEDS CLARIFICATION**. Result validation asks for an observation on PASS/FAIL, a reason for other dispositions, and a linked active Azure DevOps bug ID for SKIPPED_ACTIVE_BUG. Choose **Environment** and enter the build from **Avatar → About**. The Chrome profile remembers the latest entries for new runs, and each case result keeps its own environment and build in **Results & export** and the JSON export. The menu records environment metadata for the result. Selecting PASS copies Expected Result into an empty Actual Result with visible provenance. Runner automatically saves draft edits. **Draft saved** confirms that the write succeeded. **Save and advance** records your result from any step and keeps the result shelf open at the next case. Saving the final case keeps the shelf open and shows a read-only completion summary.
5. **Capture evidence** and **Ctrl+Shift+7** capture the visible QA tab after temporarily hiding the strip and shelf. If Chrome needs capture access, open QA Runner from the Chrome toolbar on that tab, then retry. **Ctrl+Shift+8** and **Ctrl+Shift+9** store draft PASS and FAIL. Use the popup to preview every screenshot and choose **Approve for export** or **Exclude from export**. Only approved screenshots can be saved. Pending evidence prevents run JSON export, while excluded evidence stays local and is omitted from exported references.
6. **Evidence**, **Saved runs in this Chrome profile**, and **Registered shortcuts** are available below the main action. To check Camera RTMP fullscreen separately, use **Ctrl+Shift+7** in a QA tab with no active run. Open **Evidence → Standalone capture** in the popup and review the image and reported fullscreen state.
7. Choose **English** or **Tiếng Việt** in the popup header. The choice stays in this Chrome profile and applies to the popup, execution strip, and result shelf. Workbook content, typed observations and exported status codes retain their original values. Chrome controls the language of its own extension settings and file picker.

### Guided Steps pilot

Cases `RULES-NOTE-SUBMITTED-AUTO-001` through `RULES-NOTE-SUBMITTED-AUTO-003` show a click arrow and outline when the current action has a unique, reachable control. Follow the arrow to find your QA project and open **Rules** and **New Rule**. If multiple QA projects match, narrow the search or choose your intended project yourself. In the wizard, perform the application action yourself and use the Runner's **Next**. For case 001, enter a temporary QA rule name in **Details**, then click the wizard's **Next** to read the trigger options. For case 002, the arrow moves to **Note Templates** after you select **Note Submitted**. Cancel the wizard after either check. For case 003, choose your two intended templates and reopen the rule manually. The Save step points to **Save but Don't Activate** when that option is available.

Use **… → Hide click guidance** to turn off the arrow for the current page. If the target is unavailable, follow the workbook instruction. **Capture evidence** and **Ctrl+Shift+7** temporarily hide the arrow and outline, including when the Runner is inside the rule wizard.

### Configure Guided Steps for another workbook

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

The Runner highlights only a uniquely visible, enabled and uncovered target on the configured path. An unmatched or offscreen target leaves the step available for manual execution. A matched configuration takes precedence over built-in guidance for that step. The Note Submitted pilot remains available for steps without a matched entry.

The [Manage Devices pilot mapping](examples/manage-devices-pilot.json) uses case `MANAGE-DEVICES-AUTO-006`, step 3, from `Test Cases/Manage_Devices_Automation_Test_Cases.xlsx`. It targets the **New Device** part of the instruction. The path and button label still need verification on a signed-in QA tab.

Implementation plan for RUN-REQ-09:

1. Import and validate an optional versioned JSON mapping after workbook selection. Save matched mappings with selected cases.
2. Reuse the existing arrow, outline and **Hide click guidance** control. Verify no highlight for the wrong path, stale instructions, duplicate visible targets, disabled controls and covered elements.
3. Pilot on a second module using the actual workbook and approved QA tab. Verify that a selected case resumes with its mapping across tabs and after a Chrome restart, and that the workbook runs with manual steps when guidance is absent.

The Excel importer handles local `.xlsx` OOXML worksheets with a case ID, title, steps and expected result header. Case rows preserve the source sheet and row. The extension reads the file locally and stores runs and evidence in the Chrome profile. FAIL requires evidence. Screenshot capture records the current step and whether the tab reported fullscreen at capture time. Known credential screens block capture. Review is still required because the extension cannot verify all sensitive pixels or that an RTMP frame contains playable content.

Run local regression tests with `node --test --test-isolation=none Tools/QAChromeExtension/tests/phase1.test.cjs` from the workspace root.

### Completed run reports

Choose **View report** in the completion summary or in **Saved runs in this Chrome profile**. The report opens in a separate tab. Select a status in **Summary** to filter **Test Results**. Use **Evidence** to approve or exclude screenshots. You can attach a PNG or JPEG for a FAIL case when it needs replacement evidence. Review the new attachment before exporting.

**Download HTML report** creates a standalone English file with Summary, Test Results and embedded approved Evidence. Pending reviews and FAIL cases without approved evidence block export. The downloaded report works offline, including search and status filters.

### Annotated evidence

Open **Capture evidence ▾ → Capture with annotations** from the active result shelf. Use the toolbar on the left to draw an oval, rectangle or arrow, or type and place text. Choose a color and line width and use Undo/Redo while editing. **Capture & save** hides the toolbar, captures the marked page, and returns to the current case. The image is attached to the current step and needs review before export. **Cancel** or **Esc** returns to the case without adding an image. The main **Capture evidence** button still captures the clean view in one click.
