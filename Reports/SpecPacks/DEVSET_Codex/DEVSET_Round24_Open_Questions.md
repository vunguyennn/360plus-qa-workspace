# DEVSET Round 24 — remaining questions

Round 21: 34 cases marked NEED VERIFICATION. Round 24: 24. Total 669; all remain Execution: Not Run. All 468 Manage-parity expected results match their source.

| Question | Status | Cases / outstanding evidence |
|---|---|---|
| Q-DEVSET-09 | PARTIAL — 19 cases | 13 creation cases with Require Off need route and Access verification in that state: 176, 178, 180, 182, 184, 186, 188, 191, 193, 195, 198, 200, 202. Six edit-entry cases need the specific entry and editable field verified in the relevant state: 203, 204, 206, 207, 208, 210. User previously confirmed expectation parity; that is not evidence that controls are present. |
| Q-DEVSET-04 | PARTIAL — 5 cases | 163, 321, 438, 555, 672: ADO 162659 specifies Target Name followed by Fixed Asset ID separated by underscore for a selected target; expected behavior when no Target is selected remains unconfirmed. |

P-R22-01 records eight creation routes and two edit entries observed on build 5.0.0.1250 with Require On. No wizard was saved and no device was modified. ADO bugs 143331, 164073, 164111 and 164112 were New on 2026-12-02; recheck before executing affected scenarios. Any temporary change to shared workspace settings needs explicit authorization and restoration.
