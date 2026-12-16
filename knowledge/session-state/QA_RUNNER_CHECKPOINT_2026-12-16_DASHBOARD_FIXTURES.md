# QA Runner checkpoint - dashboard fixture probes, 2026-12-16

Reconciled all 18 previous queue entries with terminal launcher logs and expected artifacts before dispatch. Two earlier P1 failures retained their BLOCKED status. The signed-in Codex profiles were at QA Home before dispatch.

| Slot | Task | Terminal outcome |
| --- | --- | --- |
| Codex a1 | All Dashboard row action menu, port 9231 | Launcher exit 0, findings, report and empty-list screenshot verified. Existing saved search yielded zero rows across the visible dashboard categories. Row action menu NOT REACHABLE. Search and view settings were preserved. |
| Codex a3 | Interactive Dashboard fixture, port 9234 | Launcher exit 0, findings and report verified. View and Default were measured. Scope, Time and Collects Type had zero matches on the inspected fixture. Screenshot command did not return. Recent Dashboards changed when the opened fixture moved from fourth to first. That order was not restored. |
| Codex a2, AGY Neon, AGY Hydrogen | Available | No distinct follow-up was eligible for this targeted batch. |

Both P1 runs recorded build 5.1.0.1322 from Avatar > About and viewport 1536 x 730. Both launcher logs have terminal entries. After the runs, ports 9231, 9233 and 9234 each had one QA Home tab. Scratch paths are recorded in the queue.

P2 remains ineligible. The two probes yielded zero usable observations for distinct missing-hint steps. Resume with a populated All Dashboard fixture and a known Interactive Dashboard fixture that exposes Scope, Time and Collects Type. Reuse the latest matching Recent Dashboards entry when possible to preserve its order.
