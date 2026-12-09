# Impact Lookup retrospective benchmark

Date: 2026-12-09 (ICT). App revision: `bcc0df7`. Data: the running local HTTP API reported the ADO index file modified 2026-12-03. The team TC cache was available. No ADO state, product UI or workbook was changed.

## Summary

The app returned all 10 new work items. Only 3 had mapped screens and case suggestions. The other 7 returned the original ADO ticket with a fallback message. No ticket's benchmark scope was fully covered.

| Measure | Result |
|---|---|
| Real Bug/Task IDs outside the original pilot sample | 10/10 returned HTTP 200, 4 Bugs and 6 Tasks |
| Tickets with mapped screens and case suggestions | 3/10 |
| Historical scenario groups | 2 strict matches, 11 partial matches, 38 missing out of 51 |
| Unique suggested TC IDs counted per ticket | 35 |
| Clearly outside the benchmarked flow or variant | 19 of 35 suggestions after manual comparison, with the IDs recorded below |

The [baseline](BENCHMARK_BASELINE_2026-12-09.md) was written before requesting the 10 app results. Matches are based on the actual suggested case or an equivalently specific instruction, with title and cached Expected checked where a distinction mattered. A relevant screen without the required condition is partial. The suggested TC count is deduplicated per ticket. These results measure this fixed sample against historical QA artifacts. They do not estimate release-wide precision, product PASS/FAIL, or time saved by another QA tester.

## Scope comparison by ticket

| ID and function | App output | Strict / partial / missing | Extra TC IDs |
|---|---|---|---:|
| **163818 · Broadcast Recipient List expansion** | Broadcast Events, 4 items and 11 unique suggestions. The map names Create/Edit and recipients. `BROADCAST-EVENTS-AUTO-006` covers applying a template at a high level. `BROADCAST-EVENTS-AUTO-300` compares post-send recipient totals, one related observable. | **0 / 3 / 2.** Partial **R1, R3, R4**. Missing **R2** Template manual recipient and save/reopen as one row, **R5** Schedule/Edit and Send Now preserving the list row. The size variants and row/count checks are absent even in the partials. | 9 |
| **163685 · AFP History Reports and phone-input investigation** | Repro link only. Title contains the AFP History failure and omits the phone-input investigation. | **0 / 0 / 5.** Missing **P1–P5**, including AFP Operations History, Profile/User, Share Live Link and Smartphone create/edit. The historical report did not reproduce the exact AFP case with its data. | 0 |
| **163946 · Operational Log Previous Revisions** | Repro link only. The snapshot title uses `Notes > [Note] > Log > Toggle for Show Revision`. | **0 / 0 / 5.** Missing **L1–L5**, especially checked/unchecked CSV, table-to-CSV timestamp parity, search and reopen. Related cached cases `OPERATIONAL-LOG-AUTO-045/046` were available. Neither alone establishes the timestamp parity requirement. | 0 |
| **162331 · Route create/edit** | Task link only. The title `Create/Edit Routes` did not map. The historical QA report identifies Story 162329, while the app did not resolve a parent. | **0 / 0 / 5.** Missing **T1–T5**, including Follow Streets, manual draw/edit, map preview, style and persistence. | 0 |
| **161048 · Broadcast audit** | Broadcast Events and Audit Logs, 6 items and 17 unique suggestions. Correct parent 161047. In the area lists, `AUDIT-BROADCAST-AUTO-010` records an email response and `AUDIT-BROADCAST-AUTO-002` checks the two required filter values. | **2 / 2 / 1.** Strict **A2, A3**. Partial **A1** has Create audit via `AUDIT-BROADCAST-AUTO-004` but no Edit/Delete/cancel. Partial **A4** has columns and numeric ID via `001/004` but lacks edited-field detail. Missing **A5**, although `AUDIT-BROADCAST-AUTO-007` exists in cache. `008` for permanent-delete audit was also not surfaced. | 9 |
| **163581 · Alberta time zone** | Task link only. `Timezone offset bug` did not map. | **0 / 0 / 6.** Missing **Z1–Z6**. Highest-impact omission is older DST in Reports across Logs, Events and Live Links, the reason QA did not recommend closure in the Alberta-only run. | 0 |
| **161680 · Favorites Rename** | Task link only. The Favorites topic in the workspace map was not used. The historical QA report identifies Story 160619, while the app did not resolve a parent. | **0 / 0 / 5.** Missing **F1–F5**, including Save vs Enter, persistence, Escape and measured Cancel/Save alignment. | 0 |
| **163258 · Street View setting** | Repro link only. `Portal > 360 Map > Street View` did not map. | **0 / 0 / 5.** Missing **S1–S5**: Map, Dashboard map, device popup, Collects Map and Collects Split, each with Off and On variants. | 0 |
| **163662 · PWA branding** | Task link only. `Web Application re-brand name` did not map. | **0 / 0 / 4.** Missing **W1–W4**: manifest/title, favicon/icons, Chrome install/shortcut and the known gaps for installed app refresh and Edge. | 0 |
| **160257 · Device Log Archive** | 4 items, 7 unique suggestions, correct parent 160252. It finds Log, Security Roles/Audit and Reports. Several candidates check role setup. The Reports group actually contains role setup and bulk archive cases. | **0 / 6 / 0.** Partial **D1–D6**. Bulk archive and authorized visibility were suggested, but the shortlist lacks full state/restore, default/search variants, unauthorized-user exclusion, role-aware report results, the two export scopes and audit/Undo. Precise cached cases `ARCHIVE-DEVICE-LOG-AUTO-009/014/026/033/034/036/038` were not surfaced. | 1 |

## Concrete extras and adjacent cases

- **163818, 9 extras.** `BROADCAST-SETTINGS-AUTO-185` checks an inactive-list dropdown, `057` preselects a default template, `112` copies questions, and `004` tests template permissions. `AUDIT-BROADCAST-AUTO-002/010` cover audit filters and response audit. `BROADCAST-EVENTS-AUTO-263/464/474` check generic scheduled Response Mode None, History order, and an Activity heading. The historical Send/Schedule round used these entry points to verify the list remained one row, a condition these suggestions lack.
- **161048, 9 extras.** `BROADCAST-EVENTS-AUTO-006/005` check template loading and generic event creation, `324` checks History access, `474` checks Activity, and `300` checks sent-event presentation. `BROADCAST-SETTINGS-AUTO-057/004` check Default template and template access. `AUDIT-VIEW-PAGE-AUTO-001/002` focus on Portal View Page settings or None. Adjacent access and View Page regression candidates can be reviewed separately and were not added to the extra count. The direct Task group ranked four generic candidates and left its most relevant audit cases in downstream groups.
- **160257, 1 extra.** `MANAGE-DEVICES-AUTO-046` checks Move & Archive for whole devices. Task 160257 is for archived **Device Log entries**. Role setup cases are treated as dependencies, though they do not satisfy the permission outcome on the Log, Reports or Export.

## Decisions for the next iteration

1. Improve topic recognition using bounded repro or Task description signals and aliases already supported by QA sources. Start with Previous Revisions, Create/Edit Routes and Favorites Rename. Treat AFP History/phone-input as a linked investigation that needs an explicit source, rather than routing all History report bugs to phone inputs.
2. Prioritize the ticket's action and object over generic module words. Task 161048 should rank **Broadcast audit** cases ahead of general Broadcast access. Device Log Archive should scope to **log entries** and promote unauthorized role, report/export and Undo cases when they are in the task requirements.
3. Preserve the existing fallback for uncovered topics. Keep topic absence visible and carry the uncovered cases from this sample into the next verification so improvements can be measured on the same 51 units.

This task was a benchmark of the current pilot. The app and its scoring rules were kept at the verified revision during the comparison.
