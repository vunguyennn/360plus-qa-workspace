# Devices Settings Round 32 — clarification session

Date: 2026-12-02. QA build: 5.0.0.1250, read from About. This is an Expected Result clarification and test-design update, not a test execution report.

| Question | Cases | Resolution | Evidence and execution boundary |
| --- | --- | --- | --- |
| Q-DEVSET-R31-EXPORT | 679–683 | Export is hidden when a device is selected. Steps now check visibility instead of attempting an unavailable CSV action. | QA lead clarification CLAR-DEVSET-R32-20261202; P-R32-01 observed Manage only. Site, Subsite, Team and Project not independently executed. |
| Q-DEVSET-R31-NAME-PERSIST | 684–688 | For Target None, the saved name after reload equals the Fixed Asset ID-only preview. | QA lead clarification and P-R28-01 preview; no Move was executed in this session. |
| Q-DEVSET-R31-NAME-PERSIST | 689–693 | For Target Alpha, the saved name is Alpha plus underscore plus Fixed Asset ID. | ADO 162659 and 139875; no Move was executed in this session. |
| Q-DEVSET-R31-DIRECT | 694 | A user lacking Workspace Admin Configuration is redirected to User Profile when opening Settings directly. | QA lead clarification. Restricted-account session and exact route still need to be supplied for execution. |

Workbook validation: 685 IDs preserved, 0 NEED VERIFICATION, 39/39 structure checks passed; all 685 retain Execution: Not Run. All 468 original Manage/location Expected pairs and all three new five-case groups have matching Expected Results. This does not establish execution readiness: synthetic fixtures, any required setup and restricted access must be supplied or checked; the 10 existing Merge cases remain excluded until safe history and an approved remediation plan exist.

Data touched: only a temporary list search and selection of an existing synthetic device; deselected and cleared the search to its original blank value. No device or shared setting was changed and no CSV was downloaded.
