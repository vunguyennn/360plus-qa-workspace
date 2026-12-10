# Note Submitted and Chrome extension verification

- Date: 2026-12-10 (ICT)
- Environment: https://qaweb360plus.360awareqa.com/
- Build: 5.1.0.1282, verified in Avatar > About
- Project: AI_QA_TEST_DEVSET_DEST_20261126 (29217)
- Source: Rules_Note_Submitted_Automation_Test_Cases.xlsx, Rule Configuration, cases 001 and 003
- Functional results were observed directly in the signed-in Chrome QA session. The workbook’s exact account label “Workspace Admin Test” was not independently verified. The signed-in account could create rules.
- ADO references 161826, 161846 and 162237 were confirmed Closed / Verified during preparation.

| Check | Status | Actual |
|---|---|---|
| RULES-NOTE-SUBMITTED-AUTO-001 | Functional PASS | Exact nine-trigger order matched the workbook. Note Submitted appeared immediately after Collect with NEW. |
| RULES-NOTE-SUBMITTED-AUTO-003 | Functional PASS | Saved AI_QA_TEST_NS_1210 inactive. After reopen, both 00 SV CHeck note template and Note Template from QA were marked selected. |
| EXT-RUN | BLOCKED | The runner content script was detected after reload. The Chrome window control timed out opening the toolbar popup, so the two results were not entered through the runner. |
| EXT-CTRL-K | NOT TESTED | The baseline 360 Plus Ctrl+K check opened Smart Search. An active extension run was unavailable for the overlay-specific check. |
| EXT-RTMP-FULLSCREEN | BLOCKED | Camera RTMP displayed Waiting for stream to start. The video reported readyState 0 and the document had no fullscreen element. No fullscreen screenshot was verified. |

## Test data

Rule `AI_QA_TEST_NS_1210` was created using **Save but Don't Activate**. One approved QA recipient was entered to enable Save. No notification action was executed. The user approved removal. The test rule was deleted and Rules returned to **0 of 0**. The source workbook was left as supplied.
