# QA Runner checkpoint, 2026-12-16 resumed after QA sign-in

Vu expanded the batch to three Codex and two AGY slots. The coordinator confirmed signed-in QA routes on 9231 and 9233. Chrome 9234 initially reached `/initial-landing`. a3 first ran an offline audit, and the coordinator later confirmed that 9234 reached a signed-in QA route and dispatched a sequential P1. AGY worked offline from anonymous metadata.

| Slot | Assignment | Outcome |
| --- | --- | --- |
| Codex a1 | All Dashboard P1, 9231 | Initial scratch read stalled in PreToolUse. Exact helper stopped before browser probe. No findings or report. |
| Codex a2 | Shell Help Search P1, 9233 | Initial scratch read stalled in PreToolUse. Exact helper stopped before browser probe. No findings or report. |
| Codex a2 | Sequential retry on 9233 with reduced scope | Probe completed on 5.1.0.1322 at 1536 × 730. Avatar, About, Help menu and four entries, Search, shortcut and Home measured. Menu closed and one QA Home tab remained. No preferences or search text changed. |
| Codex a1 | Sequential retry on 9231 with reduced scope | Probe completed on 5.1.0.1322 at 1536 × 730. Filter and controls measured. Existing search returned zero rows, so row menu was not reachable. Search preserved, panel closed and one QA Home tab remained. |
| Codex a3 | Current-build P1 on 9234 after sign-in | Probe completed on 5.1.0.1322 at 1536 × 730. View and the Default option were observed. Scope, Time and Collects Type were absent on the inspected record. View closed and one QA Home tab remained. The opened record appeared first in Recent Dashboards; previous history was unavailable. |
| Codex a3 | Interactive Dashboards offline audit | Verified zero directly matched steps lacking hints in the prior 5.1.0.1312 evidence. Open View, Open Scope and Open Time already had hints. |
| AGY Neon | All Dashboard anonymous metadata | Verified 162 adjacent pairs of guide steps without hints across 154 groups; eight groups tied at two pairs. |
| AGY Hydrogen | Shell Help Search anonymous metadata | Verified 17 guide steps without hints; zero had a hinted immediately preceding step. |

Scratch paths and per-run statuses are in the queue. The coordinator recalculated both AGY summaries and compared the a3 audit with the previous findings and inventory. The a2 findings, report, terminal log and three screenshots were checked. Help > Resources is compound in both matching inventory instructions. The observed Resources control is available inside Help; no destination was opened. The Shell evidence does not meet the P2 threshold.

The coordinator checked terminal artifacts for all five slots and confirmed final QA Home in the probe reports. The All Dashboard controls that could be matched directly already had hints. Interactive Dashboards View already had a hint and the Default option was fixture-dependent. No P2 was eligible for this batch. Next, use an available candidate fixture for the All Dashboard row menu and an Interactive Dashboard with Scope, Time and Collects Type. Preserve any existing list search or existing saved view.
