# Device Settings — Round 9 readiness, 2026-12-02

Baseline: Round 8 (which incorporates Round 7), 164 cases, 22 Need Verification. Product observations: Spec Pack P-R9-01, build 5.0.0.1250. Cases remain NOT RUN; test data preparation is not a pass result.

## Prepared shared-QA data

Project `AI_QA_TEST_ROUTE_DEFAULTS_20261119`, Team `00 Bi Team`:

| Type | Name | Record ID | Current state | Intended use |
|---|---|---:|---|---|
| Smartwatch | AI_QA_TEST_DEVSET_R9_WCH | 142691 | Active; blank Fixed Asset ID | Existing-record inspection and comparison |
| Tracker / LBS | AI_QA_TEST_DEVSET_R9_TRK | 142692 | Active; blank Fixed Asset ID; Aventech; synthetic IMEI 990000001202091 | Existing-record inspection and comparison |
| Camera | AI_QA_TEST_DEVSET_R9_CAM | 23172 | Active; blank Fixed Asset ID; RTMP; synthetic serial AI_QA_TEST_SN_R9_1202 | Existing-record inspection and comparison |

Created while Require Off; all reopened blank after Require was restored On. Retained for the owner; do not delete without the applicable authorization. They do not replace the newly created records required in cases 127–129 and 143/146/149. They do not provide an alert, history or verified Global Map position. Camera 23170 and 23171 were previously retained at the user's instruction; recheck their current state and position before use; do not delete them.

## Review of the 22 verification cases

| Cases | Finding / next prerequisite |
|---|---|
| 127–129, 143, 146, 149 | Q-DEVSET-02 partially answered by P-R9-01: three types are persisted blank and reopen blank under On. The approved expected behavior and a reopen-under-Off observation remain open. Use fresh per-case records for create tests. |
| 038, 153 | Q-DEVSET-03: expected whitespace handling and message require clarification. Bug 164111 was New when checked; exclude its exact active-bug scenario and recheck current state. |
| 047 | Q-DEVSET-08: CSV Smartwatch type spelling needs an approved requirement; observed historical spelling alone is not an oracle. |
| 081 | Q-011: non-admin Settings visibility needs an approved restricted account and role definition. No access was changed. |
| 099 | Q-DEVSET-07: Camera delete/recovery semantics unclear; disposable Camera and specific deletion authorization required before execution. |
| 122–124, 169–171 | Q-DEVSET-05: expected ID presentation on Global Map, Alert Detail and Reports History is unconfirmed. Map A/B require verified locations and markers; alert A/B need suitable synthetic alerts and an approved safe generation path; History A/B need actual history and date range. No notifications were sent. |
| 125, 137 | Q-DEVSET-01: define an approved, safe failure-injection method and expected message, form and persisted state. |
| 126, 173 | Q-DEVSET-06: restricted Move behavior requires a suitably restricted signed-in QA account; hidden/disabled/rejected behavior requires a rule. |
| 163 | Q-DEVSET-04: approved naming result is needed for Target assigned and absent; synthetic target/device and approved settings restoration plan needed. |

Round 9 expands reuse guidance and makes per-case camera serials, tracker IMEIs and device names distinct for cases 138–149; check uniqueness and generate a fresh synthetic suffix for reruns. Cases 127–129 now name the existing project observed in QA and have consecutive step numbers. Existing overlapping cases and IDs remain intact for traceability. Setting changes must be recorded, saved, re-read and restored by the execution owner; do not change settings merely to satisfy a checklist.

On 2026-12-02 ADO bugs 143331, 164073, 164111 and 164112 were New. Recheck current bug states before running affected scenarios; avoid exact active-bug reproductions. This preparation does not authorize notification sends, role changes or ADO writes. Cases with unknown or missing prerequisites are not execution-ready even when their steps are documented. The remaining 142 cases also require their own fixture and current-state checks; no suite-wide ready count is claimed.
