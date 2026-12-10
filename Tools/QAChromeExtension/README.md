# 360 Plus QA Runner

Chrome Manifest V3 MVP for `https://qaweb360plus.360awareqa.com/`.

1. In the Chrome profile used for QA, open `chrome://extensions`, enable Developer mode and choose **Load unpacked**. Select this folder. Reload the existing 360 Plus QA tab.
2. Open **360 Plus QA Runner** from the Chrome toolbar. Select `Test Cases/Rules_Note_Submitted_Automation_Test_Cases.xlsx`. Filter by case ID and select `RULES-NOTE-SUBMITTED-AUTO-001` and `RULES-NOTE-SUBMITTED-AUTO-003`. Start the selected cases. The queue uses workbook order.
3. The QA strip reserves the 360 Plus logo, clock, and adjacent header controls. Use **Next** after performing a step and **Result** to review the full step, Test Data and Expected Result. Use **Search** or the app's **Ctrl+K** to open Smart Search. **Clean view** hides the strip and result panel for a layout check. Press **Esc** to restore them.
4. Choose **PASS**, **FAIL** or **NOT TESTED**. **More statuses** offers **BLOCKED**, **SKIPPED_ACTIVE_BUG**, and **NEEDS CLARIFICATION**. Result validation asks for an observation on PASS/FAIL, a reason for other dispositions, and a linked active Azure DevOps bug ID for SKIPPED_ACTIVE_BUG. Selecting PASS copies Expected Result into an empty Actual Result with visible provenance. Use **Save draft** or wait for **Draft saved** to confirm persistence. **Save and advance** records a result and opens the next case.
5. **Ctrl+Shift+7** captures the visible QA tab after temporarily hiding the Runner. **Ctrl+Shift+8** and **Ctrl+Shift+9** store draft PASS and FAIL. Registered bindings are listed in the popup. Use the popup to preview every screenshot and choose **Approve for export** or **Exclude from export**. Only approved screenshots can be saved. Pending evidence prevents run JSON export, while excluded evidence stays local and is omitted from exported references.
6. To check Camera RTMP fullscreen separately, use **Ctrl+Shift+7** in a QA tab with no active run. Open **Standalone capture** in the popup and review the image and reported fullscreen state.

The Excel importer handles local `.xlsx` OOXML worksheets with a case ID, title, steps and expected result header. Case rows preserve the source sheet and row. The extension reads the file locally and stores runs and evidence in the Chrome profile. FAIL requires evidence. Screenshot capture records the current step and whether the tab reported fullscreen at capture time. Known credential screens block capture. Review is still required because the extension cannot verify all sensitive pixels or that an RTMP frame contains playable content.

Run local regression tests with `node --test --test-isolation=none Tools/QAChromeExtension/tests/phase1.test.cjs` from the workspace root.
