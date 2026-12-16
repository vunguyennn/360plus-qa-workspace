# QA Runner checkpoint, 2026-12-16 resumed dispatch

Staffing for this batch was two Codex slots (a1, a2) and two AGY slots (Neon, Hydrogen). The three P1 runs in the preceding checkpoint had terminal logs, findings and reports. Each helper recorded QA build 5.1.0.1312 from Avatar > About at 1536 × 730. These are helper observations.

| Prior slot | Result and restoration |
| --- | --- |
| a1 | Dashboard list and five sort headings were observed. Fixture search stalled and clearing its persisted value was unverified. The helper left one tab at QA home. |
| a2 | New Rule Details was observed. Required input gated Trigger, Alert and Recipients. Cancel did not dismiss the wizard, and the helper navigated the single tab back to QA home without saving. |
| a3 | Interactive Dashboards list, View, Scope, Time and Collects Type were observed. Recent Dashboards history may have changed and restoration is unverified. Locations was unavailable on the records inspected. The helper left one tab at QA home. |

| Slot | Resumed assignment | Outcome |
| --- | --- | --- |
| a1 | Dashboard list hint audit | Zero qualifying steps in the prior evidence. The five matching sort targets depend on fixture and sort state. |
| a2 | Alert Center wizard hint audit | Zero qualifying steps. ALERT-CENTER-AUTO-001 step 4 points to a disabled Alert header. |
| Neon | Anonymous All Dashboard metadata | Verified 716 guide steps without hints across 456 groups. Exactly one in 233 groups, two to four in 223, and five or more in zero. |
| Hydrogen | Anonymous Shell Help Search Dashboards Misc metadata | Verified 17 guide steps without hints across 17 groups. |

The queue records all scratch paths. The coordinator recomputed the AGY summaries from the input CSVs and checked both Codex audits against the existing observations. The metadata indicates gaps in coverage. P2 requires live target evidence for each eligible step.

Chrome 9231 and 9233 were restarted in their dedicated profiles. Port 9231 reached a signed-in QA route. Port 9233 reached /oauth and requires Vu to sign in before the next live probe on that profile. Ports 9232 and 9234 did not respond at the initial check. No AGY browser job was assigned.

The a1 follow-up P1 finished with findings, a panel screenshot and a restoration report. Avatar > About showed build 5.1.0.1322 at 1536 × 730. The prior probe's search text was absent. The current search was nonempty and the helper preserved it. Filter was visible and enabled at (1442, 104.4, 80, 36) CSS px, opened and dismissed with no option changes. One tab was left on QA Home. The helper report and terminal log were checked. No extension code was merged.

Next, probe distinct eligible controls for All Dashboard and Shell Help Search on 5.1.0.1322. Recheck relevant 5.1.0.1312 observations in the current build before using them for hints. Match a3's Interactive Dashboards evidence to exact eligible steps before assigning P2.
