# 360 Plus QA Runner

Chrome Manifest V3 MVP for `https://qaweb360plus.360awareqa.com/`.

1. In the Chrome profile used for QA, open `chrome://extensions`, enable Developer mode and choose **Load unpacked**. Select this folder. Reload the existing 360 Plus QA tab.
2. Open **360 Plus QA Runner** from the Chrome toolbar. Select `Test Cases/Rules_Note_Submitted_Automation_Test_Cases.xlsx`. Filter by case ID and select `RULES-NOTE-SUBMITTED-AUTO-001` and `RULES-NOTE-SUBMITTED-AUTO-003`. Start the selected cases. The queue uses workbook order.
3. The QA strip fills the header space between the 360 Plus logo and the Fullscreen button while the run is active. Use **Next** after performing a step and **Result** to review the full step, Test Data and Expected Result. Choose **PASS**, **FAIL** or **NOT TESTED**, then save the actual observation and verdict to advance. Use **Search** or the app's **Ctrl+K** to open Smart Search and **Esc** to return to the same case.
   Selecting **PASS** copies Expected Result into an empty Actual Result field. You can edit the draft before saving. Switching to another status removes the untouched copy and keeps any observation you typed.
4. While a case is active, **Ctrl+Shift+7** requests an image of the visible QA tab. **Ctrl+Shift+8** and **Ctrl+Shift+9** store a draft PASS or FAIL. Check the shortcuts shown in the popup if Chrome assigned a different binding. On exiting video fullscreen, review the draft and the screenshot in the popup before confirming the result. The popup can save the JPEG and export run metadata as JSON.
5. To check Camera RTMP fullscreen without attaching a camera image to a Note Submitted case, use **Ctrl+Shift+7** in a QA tab with no active run. Then open **Standalone capture** in the extension popup and review the image and the reported fullscreen state.

The Excel importer handles local `.xlsx` OOXML worksheets with a case ID, title, steps and expected result header. Case rows preserve the source sheet and row. The extension reads the file locally, stores runs and evidence in the Chrome profile, and does not send QA data to a server. A case needs an actual observation and a verdict. FAIL also requires evidence. Screenshot capture records the current step and whether the tab reported fullscreen at capture time.
