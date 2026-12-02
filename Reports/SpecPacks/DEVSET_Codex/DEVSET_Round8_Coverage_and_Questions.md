# DEVSET Round 8 — Coverage and open questions

Sources: Devices_Settings_SpecPack.md (including build 5.0.0.1250 follow-ups), Devices_Settings_SpecPack_Refresh_Partial_20261201.md, Round 7 workbook and focused review. No product testing, role changes, sends, or ADO writes were performed in this authoring round. Round 7 is a baseline, not independent product evidence.

## Source-based resolutions

| Question | Status | Source-based answer / remaining limitation | Cases |
|---|---|---|---|
| Q-R03 scope | ANSWERED-CLAR | Standing scope is 360 Plus only; exclude other product/workspace types and localization. | 067, 114-121 retired from active suite |
| Q-R06 archived deletion | ANSWERED-OBS for Smartphone; OPEN for Camera | Archived Smartphone copy 142552 was observed as Deleted after deletion on build 1250. Camera disappearance and recovery remain unclear; observation is not a BA rule. | 130; Camera question Q-DEVSET-07 / 099 |
| Q-DEVSET-02 blank ID persistence | PARTIAL | Smartphone created with blank ID under Off reopened blank under both settings; Camera, Smartwatch and Tracker were shown blank in list, but their reopened details were not probed. | 127-129, 143, 146, 149 |
| Q-DEVSET-05 Map | PARTIAL | Device Overview map popups for synthetic Camera A/B did not visibly show the ID. This does not establish Global Map, Alert Detail or History requirements. | 122-124, 169-171 |
| Archive log setting A/B | ANSWERED-OBS | The same synthetic IP entry was archived and restored with Require Off and On; On state persisted through reload. | 166 |
| Archived blank ID | ANSWERED-OBS | Archived Camera 23155 showed an empty, disabled ID under both Require states. | 164 |

## Open questions and affected case IDs

| ID | Question | Cases |
|---|---|---|
| Q-DEVSET-01 | What feedback, form state and persisted value are required after settings Save fails? | 125, 137 |
| Q-DEVSET-02 | What should Camera, Smartwatch and Tracker Details show after reopening a record created with blank ID under Require Off? | 127-129, 143, 146, 149 |
| Q-DEVSET-03 | Is whitespace-only ID treated as blank, and what validation should be shown? Bug 164111 is New; exact active-bug execution is excluded. | 038, 153 |
| Q-DEVSET-04 | With Target Name and Fixed Asset ID naming parts, what is the required name when the Target is assigned or absent? | 163 |
| Q-DEVSET-05 | Must Global Map, Alert Detail and History show the Fixed Asset ID, and how should an empty value appear? | 122-124, 169-171 |
| Q-DEVSET-06 | With Device Actions > Move = No, is the action hidden, disabled or rejected? | 126, 173 |
| Q-DEVSET-07 | Should a deleted Camera disappear or remain visible under Deleted, and is it recoverable? | 099 |
| Q-DEVSET-08 | What Device Type spelling is required in the CSV for Smartwatch? The historical export used Smartwatchs. | 047 |
| Q-011 | What does a user outside Workspace Admin Configuration see when accessing Settings > General > Devices? | 081 |

## Coverage and exclusions

- 164 active cases, IDs 001-173 with 9 retired IDs; historical IDs are retained. 42 group headers. Critical 4, High 88, Medium 56, Low 16. Planned smoke 92; none marked execution-ready without preparation and current bug checks.
- Round 7 areas retained: settings, create/edit, list/search/sort/filters/columns, export, Move/Archive/bulk, Naming, audit, security roles, Targets dependency, Merge and lifecycle. New cases cover 1250 setting changes, Create under Off, Site/Team/Project entry points, blank-ID Move and Archived state, naming A/B and Device Log A/B.
- Retired from active scope: TC-DEVSET-067 and TC-DEVSET-114 through TC-DEVSET-121 (cross-workspace/product and localization). Emitter, Receiver and Sensor Kit remain out of scope. Old ticket evidence remains historical.
- Bundle selector graph was not scanned. Global Map, Alert Detail and History are partial and need approved fixtures/requirements. Server-failure and restricted-role paths remain clarification/setup dependent. REST API remains out of the UI suite. Duplicate or overlapping regression cards from the prior suite remain with their stable IDs; structural validation does not establish semantic coverage completeness.
- Device creation, movement and cleanup require execution-run synthetic fixtures, a suitable workspace and current bug-state check. Test-case authoring does not authorize product actions. Camera Delete and Merge require the execution owner to validate recovery and authorization before running. No real notification recipients are specified.

## Validation

One worksheet, ten V3.5 columns, 164 unique case IDs, 42 group rows, priority-to-smoke tagging and blank Auto checked by check_tc_xlsx.ps1: 39/39 structural checks. 22 cases contain Need Verification. Formula scan passed. These checks do not prove all expected results, manual steps, source coverage or readiness; no execution results are asserted.
