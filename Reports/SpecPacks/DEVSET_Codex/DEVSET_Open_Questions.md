# Device Settings test cases — Open questions

Source: Devices_Settings_SpecPack.md; latest observed build 5.0.0.1250. Workbook: Devices_Settings_Test_Cases_Codex.xlsx. Product tests were not executed in this authoring round.

| ID | Open question | Cases |
|---|---|---|
| Q-DEVSET-01 | What message and form state are required after a Devices settings Save fails? | TC-DEVSET-137 |
| Q-DEVSET-02 | What should reopened Device Details show for Camera, Smartwatch and Tracker created with an empty ID while Require is Off? | TC-DEVSET-143, 146, 149 |
| Q-DEVSET-03 | What validation and message should a whitespace-only Fixed Asset ID receive? | TC-DEVSET-153 |
| Q-DEVSET-04 | What name should Move generate with Target Name and Fixed Asset ID parts when a Target is assigned or absent? | TC-DEVSET-163 |
| Q-DEVSET-05 | Must Global Map, Alert Detail and Reports History display the Fixed Asset ID, and how should an empty value appear? | TC-DEVSET-169, 170, 171 |
| Q-DEVSET-06 | When Device Actions > Move is No, should Move be hidden, disabled, or rejected? | TC-DEVSET-173 |

## Limitations

This is a focused 43-case draft, not a replacement for the earlier 130-case Round 7 or a full coverage claim. Type-specific mandatory input values and several Site/Team/Project or downstream navigation details require preparation and case expansion before execution. All 32 High cases are planned smoke; none is marked execution-ready. No QA data, settings, roles or ADO items were changed during authoring. Source evidence is historical and some outcomes remain unapproved observations. Scope excludes Emitter, Receiver, Sensor Kit, products outside 360 Plus and localization.
