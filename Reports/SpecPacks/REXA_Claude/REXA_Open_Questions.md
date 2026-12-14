# Task 164266 / PLUS-6529 — Source index and open questions

Scope: 360 Plus Web; 12 report names confirmed in the request. Target build was not supplied. Execution: Not Run.

## Source index

| Anchor | Source and evidence |
|---|---|
| 164266 §§1–3; 164264; 164279 | ADO task, parent and linked backend task. All existing formats run in the background, large exports complete, and completed files are retrievable from Activity. |
| 164108 | ADO related item and QA comment. Tracker 04 historically timed out with 917,268 records after more than five minutes. Customer reported 961,798 sessions. Project Export was named as the reference workflow. These are historical volumes, not a verified fixture or SLA. |
| CLAR-REXA-001 | User scope, 2026-12-14: “viết toàn bộ History, Stops, Common Stops, Alerts, Events, Logs, Chat, Device Forward, Collects Detail/Summary, Live Links và RF Survey luôn nhé, BA đã chốt” |
| 12-area scope | Impact analysis in this conversation. Candidate risks are not independent product rules. |
| 157778; 163560; 162855; 163697; 162144; 162116 | Reports_Analytics_UI_Notes.md and ADO_Digest/Rules_06_Reports_and_Exports.md. Existing report, data and format contracts. |
| 158048; 158049; 163803 | Improved_Navigation_UI_Notes.md and Role_Action_Matrix.md. Eligibility and Report Toolbar Export. |
| 133202; 133250; 133251; Activity map | Historical Activity regression candidates and 360Plus_Impacted_Areas_Map.md. |
| 160238; P12–P14; R19; Excel_Export_Header.md | Export_Project_Data_SpecPack.md and existing settings. Reference packaging does not define report packaging. |

## Coverage groups

| Group | First ID | Last ID | Cases |
|---|---|---|---:|
| History - Large Excel and Activity retrieval | TC-REXA-001 | TC-REXA-011 | 11 |
| History - Report export and data | TC-REXA-012 | TC-REXA-016 | 5 |
| Stops - Report export and data | TC-REXA-017 | TC-REXA-021 | 5 |
| Common Stops - Report export and data | TC-REXA-022 | TC-REXA-026 | 5 |
| Alerts - Report export and data | TC-REXA-027 | TC-REXA-031 | 5 |
| Events - Report export and data | TC-REXA-032 | TC-REXA-036 | 5 |
| Logs - Report export and data | TC-REXA-037 | TC-REXA-041 | 5 |
| Chat - Report export and data | TC-REXA-042 | TC-REXA-046 | 5 |
| Device Forward - Report export and data | TC-REXA-047 | TC-REXA-051 | 5 |
| Collects Detail - Report export and data | TC-REXA-052 | TC-REXA-056 | 5 |
| Collects Summary - Report export and data | TC-REXA-057 | TC-REXA-061 | 5 |
| Live Links - Report export and data | TC-REXA-062 | TC-REXA-066 | 5 |
| RF Survey - Report export and data | TC-REXA-067 | TC-REXA-071 | 5 |
| Reports - Toolbar and entry points | TC-REXA-072 | TC-REXA-075 | 4 |
| Reports - Query parameters and file fidelity | TC-REXA-076 | TC-REXA-082 | 7 |
| Service - Job outcomes and concurrency | TC-REXA-083 | TC-REXA-087 | 5 |
| Activity - Feed and retrieval | TC-REXA-088 | TC-REXA-094 | 7 |
| Security Roles - Report and file access | TC-REXA-095 | TC-REXA-100 | 6 |
| Settings and adjacent flows - Regression | TC-REXA-101 | TC-REXA-110 | 10 |

## Open questions for the execution baseline

| ID | State | Question | Affected cases |
|---|---|---|---|
| Q-001 | OPEN | What are the approved report-by-entry-point, view and format sets on the target build? | TC-REXA-016, TC-REXA-021, TC-REXA-026, TC-REXA-031, TC-REXA-036, TC-REXA-041, TC-REXA-046, TC-REXA-051, TC-REXA-056, TC-REXA-061, TC-REXA-066, TC-REXA-071 |
| Q-002 | OPEN | What submission acknowledgement and validation indicators are required? | TC-REXA-011, TC-REXA-073 |
| Q-003 | OPEN | What is the approved contract for visible/hidden columns, sorting, paging and zero rows? | TC-REXA-078, TC-REXA-079 |
| Q-004 | OPEN | What duplicate request, job failure and retry rules apply? | TC-REXA-085, TC-REXA-087 |
| Q-005 | OPEN | What Activity item ordering, time, read state and long-name rules apply? | TC-REXA-090 |
| Q-006 | OPEN | What retention and recovery rules apply to repeated, unavailable or interrupted downloads? | TC-REXA-092, TC-REXA-093, TC-REXA-094 |
| Q-007 | OPEN | What access policy applies when permissions change before retrieval? | TC-REXA-100 |
| Q-008 | OPEN | What hash, password and packaging policy applies to protected report exports? | TC-REXA-103 |
| Q-009 | OPEN | Which adjacent export flows share this implementation and what delivery baseline applies? | TC-REXA-105, TC-REXA-106, TC-REXA-107, TC-REXA-108, TC-REXA-109, TC-REXA-110 |
| Q-010 | OPEN | What approved target volume, test window and Excel sheet/file split policy should QA use? | TC-REXA-010 |

## Execution preparation

- Confirm the exact build, visible entry points, format sets and control labels before the run. For format loops, record one outcome per enabled format. Project groups are conditional on the entry being exposed.
- Use independent row/aggregate baselines, with matching and excluded control records. Count all worksheet data rows without headers. Compare normalized key multisets to detect missing or repeated rows.
- Prepare isolated, owner-approved resources for high load, permissions, timeout and failure cases. The suite involves zero outbound email, SMS or push sends.
- Editing and deleting jobs are not specified. Coverage exercises creating an export request and reading/retrieving its output. No application changes were made during authoring.
