# DEVSET Round 26 — remaining question

Round 24 had 24 cases marked NEED VERIFICATION. Round 26 has five: TC-DEVSET-163, 321, 438, 555 and 672. All 669 cases remain Execution: Not Run; parity Expected Results for all 468 space counterparts match their Manage sources.

| Question | Status | Evidence / outstanding |
|---|---|---|
| Q-DEVSET-09 | ANSWERED-OBS for scoped routes | P-R22-01 and P-R25-01/02 record creation routes and access choices for the four spaces in relevant Require states, and editable Fixed Asset ID fields from the space entry points. Wizards were cancelled; no device edits or saves were executed. All fixture preparation and persistence assertions still need actual test execution. |
| Q-DEVSET-04 | PARTIAL — 5 cases | ADO 162659 specifies Target Name followed by Fixed Asset ID separated by underscore for a selected target. The expected generated name when Target is None remains unconfirmed. ADO 139875 describes up to three configured name parts and underscore separation but does not define the missing-target value. |

QA lead authorized the temporary Require Off setting. It was saved Off twice to perform the scoped checks and restored On after each; after the last restoration General > Devices was reopened and Require and Allow Move were both On. No device was created or modified and no notification was sent. The shared setting changes leave audit history. Recheck known bug states before executing affected test cases.
