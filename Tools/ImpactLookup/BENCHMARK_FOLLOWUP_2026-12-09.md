# Impact Lookup follow-up results

2026-12-09 (ICT) · Node.js 24.22.1 · ADO index dated 2026-12-03 UTC · TC cache dated 2026-12-08 UTC. Compared `bc57065` (`scope-profiles-v2`) with `scope-profiles-v3` using the same local data. The [17-group baseline](BENCHMARK_FOLLOWUP_BASELINE_2026-12-09.md) was set before the initial lookup. These are historical QA comparisons by one reviewer. The after run measures changes developed from this sample.

## Six additional tickets

| Measure | v2 | v3 |
|---|---:|---:|
| Retrieved | 6/6 | 6/6 |
| Relevant module recognized | 3/6 | 6/6 |
| Specific scenario recognized | 0/6 | 6/6 |
| TC plus manual groups (full / partial / missing) | 2 / 3 / 12 | 17 / 0 / 0 |
| TC-only groups (full / partial / missing) | 1 / 3 / 13 | 1 / 4 / 12 |
| Clear extra TC IDs / unique suggestions per ticket, summed | 7 / 10 | 0 / 6 |

Module recognition counts the broad Operational Log match for 163129 and the Previous Revisions family for 164020 and 164021. Scenario recognition requires the named behavior as well as the module. Full combined coverage means the app returned an actionable check for the scope group. Only actual cache IDs contribute to the TC-only score.

| Ticket | TC plus manual, v2 → v3 | v3 coded cases and remaining gaps | Clear extras in v2, removed in v3 |
|---|---|---|---|
| 163897 · Notes rich-text focus | E1–E3 missing → full via manual checks for blank space, padding and caret placement | E1–E3 lack a matching ID. `OPERATIONAL-LOG-AUTO-016` checks hover and text selection on the editor. | None |
| 164020 · Previous Revisions Collect fields | C1/C3 partial, C2 missing → C1–C3 full via checks for both fields, one and two edits, and both exports | C1 partial via `OPERATIONAL-LOG-AUTO-028/029` on current rows. C3 partial via `045/046` for ordered Collect pairs and revision export, respectively. C2 lacks a matching ID for the second previous row's Collect fields. | Generic Search/Reopen guidance |
| 164021 · Export timestamps and encoding | X1 full via grid/CSV timestamp guidance, X2–X4 missing → X1–X4 full via Excel parity, XLSX display and CSV byte/display checks | X1 partial via `OPERATIONAL-LOG-AUTO-046` for revision time. X2 lacks a dedicated Excel/grid timestamp assertion and X3/X4 lack a matching encoding ID. | Grid toggle/default and Search/Reopen guidance |
| 163992 · Profile phone limit | N1–N3 missing → full via the 50/51 boundaries and recalculation after country change | N1–N3 lack a matching ID. Cached Broadcast mobile validation and Device country selection use other fields. | None |
| 162251 · LBS Playback | B1/B2 missing → full via timestamp sampling and re-entry on the affected path | B1/B2 lack a matching ID. `REPORTS-ANALYTICS-AUTO-030` uses Project History; `MAP-AUTO-036` uses WiFi fixes. | None |
| 163129 · Custom Collect name | M1 partial, M2 full → both full via explicit before-save and after-reopen comparison | `OPERATIONAL-LOG-AUTO-021` fully covers M2. M1 remains partial since that case sets the name before Save and asserts it after reopen. | `OPERATIONAL-LOG-AUTO-001/007/009/013/017/018/028` and the Note Submitted Rule area |

Exact sources and group definitions are in the [frozen per-ticket baseline](BENCHMARK_FOLLOWUP_BASELINE_2026-12-09.md). The runtime selects profiles by ticket-title scenario and links to the relevant local report lines and cached IDs.

## Three open groups in the fixed sample

| Group | Evidence and outcome | Still open |
|---|---|---|
| **R5 · 163818** | The ADO snapshot expects one row per selected list in the template repro. Historical check 11 confirms one typed list row on Scheduled > Edit. Check 13 used one recipient, verified the list row before Send Now, and saw the individual in the response grid afterward. `BROADCAST-EVENTS-AUTO-304` covers Scheduled reopen with a list and its Review values. It partially covers R5. `294` also supports Draft reopen (R3). [QA retest](../../Reports/Bug_163818_Retest_20261117.md#send--schedule-round-added-2026-11-17-build-1160) · [ADO 163818](https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/163818) | Confirm the intended post-send surface, its row type and an approved fixture that distinguishes one list row from separate member rows. |
| **L4 · 163946** | Round 2 searched for “edited” with Previous Revisions on. The nonmatching previous text remained visible with its matching Current row. Round 3 retained the BA question. The app now describes how to reproduce the observation. [Focused retest](../../Reports/Retest_163946_Previous_Revisions_20261123.md) · [Close-readiness retest](../../Reports/Retest_Close_Readiness_163897_163946_164020_164021_20261123.md#163946-bug-log--toggle-for-show-revision-round-3-build-1208) · [ADO 163946](https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/163946) | BA confirmation of per-row search versus grouping Previous rows under a matching Current row. No matching cached ID. |
| **W4 · 163662** | The ADO snapshot names Chrome and Edge, confirms Product Name and Custom Favicon, and says to sign in and navigate to a frontend page before install. The QA report lists Edge fresh install and existing-install refresh separately as untested. The app now gives separate workflows. [PWA acceptance](../../Reports/PLUS_6351_PWA_Rebrand_163662/PLUS_6351_PWA_Rebrand_163662_Summary.md) · [ADO 163662](https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/163662) | Supported Edge version and fresh-install outcome. For existing installs, confirm the supported update trigger and propagation window before evaluating the app and shortcut. No matching cached ID. |

## Fixed 10-ticket regression

| Ticket | TC plus manual full / partial / missing | TC-only full / partial / missing | Change |
|---|---:|---:|---|
| 163818 | 4 / 1 / 0 | 0 / 4 / 1 | R3 adds Draft coverage and stays partial for the size constraint. R5 goes from missing to partial on coded coverage. |
| 163685 | 5 / 0 / 0 | 0 / 0 / 5 | Same |
| 163946 | 4 / 1 / 0 | 0 / 2 / 3 | L4 setup added; Expected open. |
| 162331 | 5 / 0 / 0 | 2 / 3 / 0 | Same |
| 161048 | 5 / 0 / 0 | 4 / 1 / 0 | Same |
| 163581 | 6 / 0 / 0 | 0 / 0 / 6 | Same |
| 161680 | 5 / 0 / 0 | 0 / 0 / 5 | Same |
| 163258 | 5 / 0 / 0 | 0 / 0 / 5 | Same |
| 163662 | 3 / 1 / 0 | 0 / 0 / 4 | W4 setup improved; the existing-install trigger is open. |
| 160257 | 6 / 0 / 0 | 6 / 0 / 0 | Same |
| **Total** | **48 / 3 / 0** | **12 / 10 / 29** | **10/10 recognized, 36 case suggestions, 0 clear extras.** |

Verification passed for the 6 pilot IDs and 13 controls in `verify.mjs`, 8 API and 7 Chrome checks in `verify-browser.mjs`, and both samples via the local HTTP server in `verify-benchmark.mjs`. The verifier checks recognition, expected coded suggestions and selected guidance text. Group coverage and extras were scored by comparison with the historical sources. This run did not execute 360 Plus cases, send a Broadcast or modify ADO.
