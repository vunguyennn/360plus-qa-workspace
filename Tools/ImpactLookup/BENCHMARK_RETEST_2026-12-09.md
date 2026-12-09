# Impact Lookup benchmark rerun

Date: 2026-12-09 (ICT). Engine: `scope-profiles-v2`. Comparison: the same 10 Bug/Task IDs, 51 scope groups, and local ADO/TC snapshots as the [fixed baseline](BENCHMARK_BASELINE_2026-12-09.md) and [original results](BENCHMARK_RESULTS_2026-12-09.md). No product QA execution or ADO changes.

## Before and after

| Measure | Before | After |
|---|---:|---:|
| Work items retrieved | 10/10 | 10/10 |
| Work items recognized with useful surface guidance | 3/10 | 10/10 |
| Work items with at least one cached case suggestion | 3/10 | 5/10 |
| Baseline groups satisfied by a case or equally specific action | 2/51 | 48/51 |
| Baseline groups partially addressed | 11/51 | 3/51 |
| Baseline groups with no item-specific direction | 38/51 | 0/51 |
| Unique suggested TC IDs per ticket, summed | 35 | 34 |
| Clearly out-of-scope suggestions in this review | 19/35 | 0/34 |

The same scope-level rule counts an equally specific manual action where it preserves the required surface, behavior and condition. **The revised shortlist of existing TC IDs alone satisfies 12 groups, partially addresses 9, and has no matching TC suggestion for 30.** The source-backed manual section closes 36 additional group-level scope gaps. It does not create test cases or establish a product PASS. The profiles were developed using the available historical reports behind this baseline, so this is a repeat-set improvement check. Independent recommendation accuracy and time saved are unmeasured.

## Item-level crosswalk

| Ticket / function | Scope strict / partial / missing before → after | Case-only strict / partial / missing after | Remaining case gaps and observed ranking changes |
|---|---|---|---|
| **163818 · Recipient List expansion** | 0 / 3 / 2 → **4 / 1 / 0** | **0 / 3 / 2** | No TC for **R1** small/large Template create and single row Count or **R5** Schedule/Edit/Send Now with list row intact. **R2–R4** get partial matches via `BROADCAST-SETTINGS-AUTO-133`, `BROADCAST-EVENTS-AUTO-006/425/508`. Historical instructions cover R1–R4, but R5 still specifies Schedule/Edit more fully than the post-Send Now check. Removed 9 unrelated suggestions, including inactive lists, response audit and generic History/Activity. |
| **163685 · AFP History and phone investigation** | 0 / 0 / 5 → **5 / 0 / 0** | **0 / 0 / 5** | **P1–P5** require manual planning: AFP Operations dataset, Profile/User input, Live Link chip, Smartphone create and edit persistence. No TC surfaced for these exact conditions. The AFP reproduction and phone investigation are kept separate within the linked QA scope. |
| **163946 · Operational Log Previous Revisions** | 0 / 0 / 5 → **4 / 1 / 0** | **0 / 2 / 3** | `OPERATIONAL-LOG-AUTO-046` partially supports **L2** CSV toggle parity and **L3** revision time, without the complete Current/Previous grid-to-CSV comparison. **L1, L4, L5** have no TC suggestion for the fresh default/rows, matching search behavior, or reopen after Cancel vs Save. Manual **L4** still lacks an approved result for the previous row that does not independently match the search term. |
| **162331 · Route Create/Edit** | 0 / 0 / 5 → **5 / 0 / 0** | **2 / 3 / 0** | **T1/T2** now get `ROUTE-ENH-AUTO-001–004`. **T3–T5** get `005/007/008/009` plus instructions. TC-only limitations: redraw after Edit/reopen, visual style and color/weight/transparency persistence across views, and the Subsite round-trip. |
| **161048 · Broadcast audit** | 2 / 2 / 1 → **5 / 0 / 0** | **4 / 1 / 0** | `AUDIT-BROADCAST-AUTO-006/007/008` now rank for changed fields, copy once, and Permanent Delete. **A1** still needs a manual cancel-edit no-audit negative alongside `004/006/008`. The applicable response and filter cases are kept. Removed 9 extras, including default template, generic recipient/History and Portal View Page settings. |
| **163581 · Alberta offsets** | 0 / 0 / 6 → **6 / 0 / 0** | **0 / 0 / 6** | **Z1–Z6** are manual: Alberta settings/DST/persistence, toolbar, Info/Action Alerts, scheduler, historical Reports DST and Manage Devices timestamps. No matching TC surfaced for the Alberta-specific conditions. |
| **161680 · Favorites Rename** | 0 / 0 / 5 → **5 / 0 / 0** | **0 / 0 / 5** | **F1–F5** are manual: right-click/prefill/focus and inline/modal decision, Cancel/Escape/validation, Save/Enter, navigation persistence, and measured dialog alignment. GO/NO-GO expectations still come from the source for any unresolved UI semantics. |
| **163258 · Street View Off/On** | 0 / 0 / 5 → **5 / 0 / 0** | **0 / 0 / 5** | **S1–S5** are manual: Off/On in Main Map, Dashboard map, Device popup, Collects Map and Collects Split. No cached Street View-specific case surfaced. |
| **163662 · PWA branding** | 0 / 0 / 4 → **3 / 1 / 0** | **0 / 0 / 4** | **W1–W4** have no matching TC suggestion. Manifest/title, favicon/icon variants and Chrome install/shortcut get concrete manual directions. **W4** remains partial: existing-install refresh and Edge install are flagged separately, without a complete environment/setup and verification procedure. |
| **160257 · Device Log Archive** | 0 / 6 / 0 → **6 / 0 / 0** | **6 / 0 / 0** | Added log-entry action, Archive/Restore state and bulk cases, unauthorized log visibility `009`, default/search `010/014`, Reports `036`, exports `033/034`, and audit/Undo `026/037/038`. Removed `MANAGE-DEVICES-AUTO-046` and generic role administration from the shortlist. |

The three remaining **scope-level partials** are **R5, L4 and W4**. The case-only column additionally shows the work left to add or link exact cases. “No matching TC suggestion” describes this run and does not establish that the entire team workbook lacks that case.

## Verification and next step

- [verify-benchmark.mjs](verify-benchmark.mjs) read the original 10 IDs and 51 unique labels from the fixed baseline and checked current loopback API responses. It also checked source presence, key previously missed TC IDs, and exact Broadcast audit / Device Log suite boundaries.
- [verify.mjs](verify.mjs) reran the original six pilot IDs and 13 additional assertions. The existing topic-index fallback and cases outside the new profiles retained their pilot results.
- [verify-browser.mjs](verify-browser.mjs) passed 8 API and 7 Chrome checks, including the new Previous Revisions source, manual timestamp check and actual cached TC shown alongside it.

Next: keep the benchmark as a regression suite and validate on unseen tickets with a second QA lead. Resolve R5/L4/W4 and decide which of the remaining case-only gaps are worth linking to current suites first.
