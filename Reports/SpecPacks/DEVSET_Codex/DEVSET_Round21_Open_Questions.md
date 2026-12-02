# DEVSET Round 21 — Open Questions and Clarifications

Baseline: Round 14 had 108 cases marked NEED VERIFICATION. Round 21 has 34. Workbook has 669 cases; all retain Execution: Not Run. Expected Results of the 468 Manage-parity cases were compared to their source and match exactly.

| Question | Status | Result / remaining work |
|---|---|---|
| Q-DEVSET-01 | ANSWERED-CLAR | Remain on the form, no UI error, previous persisted value after reload when the failed request did not reach the server. Controlled failure method remains setup pending. |
| Q-DEVSET-02 | ANSWERED-CLAR | An ID left empty with Require Off remains empty when the device is reopened. |
| Q-DEVSET-03 | ANSWERED-CLAR | Whitespace-only is treated as empty with required validation while Require is On; exact message was not specified. Recheck 164111 before execution. |
| Q-DEVSET-04 | OPEN — 5 cases | The QA lead said the Target Name plus Fixed Asset ID naming result still needs confirmation, with and without an assigned Target. |
| Q-DEVSET-05 | ANSWERED-CLAR | Fixed Asset ID must not be displayed in Global Map device popups, Alert Detail Device Info or Reports History for either blank or populated values. Fixtures remain setup pending. |
| Q-DEVSET-06 | ANSWERED-CLAR | Device Move action is hidden when Device Actions > Move is No; restricted session remains setup pending. |
| Q-DEVSET-07 | ANSWERED-CLAR | Deleted Camera disappears from the list including the Deleted view. Recoverability remains unconfirmed; deletion needs an authorized disposable fixture and required action-time confirmation. |
| Q-DEVSET-08 | ANSWERED-CLAR | CSV Device Type label is Smartwatches; prior Smartwatchs was an observed historical result, not the oracle. |
| Q-DEVSET-09 | PARTIAL — 29 cases | User confirmed parity of expected behavior. Remaining location/type routes, destination selection or edit access still need evidence; do not assume a control exists. Five Require On routes were confirmed from P-R12-01/P-R14-01. |
| Q-011 | ANSWERED-CLAR | A user outside Workspace Admin Configuration does not see Settings in application navigation; restricted session remains setup pending. |

Known bug states require a fresh ADO check before test execution. No settings or QA data were changed in this round. No case has been executed or marked PASS in this authoring update.
