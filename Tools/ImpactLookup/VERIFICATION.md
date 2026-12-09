# Impact Lookup pilot verification

Date: 2026-12-09 (ICT). Scope: lookup and UI behavior using local Azure DevOps snapshot data. The ADO index file was last modified 2026-12-03 and the local TC cache file was last modified 2026-12-08. Ticket dates below are item-changed dates from the snapshot.

## Results on real work items

Each count includes the first ticket-based item. TC counts are unique across suggested surfaces. A checked application result confirms that the correct snapshot and citations appeared. It does not establish a 360 Plus retest outcome.

| ADO | Snapshot state and last change | Scope shown | Items / unique TC candidates | Key comparison |
|---|---|---|---|---|
| 161201 | Task, Closed, 2026-09-29 | Note Submitted Rule | 5 / 10 | Parent 161200 resolved. The list includes Alert Center and Project Alerts from map line 23. The first direct candidate is `RULES-NOTE-SUBMITTED-AUTO-005`. |
| 163359 | Bug, Closed, 2026-10-23 | Note Submitted Rule and Operational Log | 8 / 19 | Operational Log appears as an overlapping flow from map line 59. The app warns that cached Operational Log titles with “does not trigger” differ from the bug title and excludes those contradictory title matches from suggestions. Confirm the written Expected before choosing a retest case. |
| 164148 | Bug, New, 2026-12-01 | Interactive Dashboards | 4 / 9 | Command & Control cases rank ahead of generic dashboard cases. `INTERACTIVE-DASHBOARDS-AUTO-084` is a scope and available-command candidate. The exact no-data-after-refresh behavior still comes from the ticket repro. |
| 164054 | Bug, Closed, 2026-11-26 | Export Project Data | 4 / 9 | The map connects Export, Date Range and Time Zone at line 45. `EXPORT-PROJECT-DATA-AUTO-040` ranks first. Read the ticket for its Eastern Time data and date boundaries. |
| 164176 | Bug, New, 2026-12-03 | Broadcast Events | 4 / 11 | The recipients surface cites map line 51. `BROADCAST-SETTINGS-AUTO-185` is an inactive-list candidate, with the actual remove-on-deactivation scenario defined by the ticket. |
| 161534 | Bug, Closed, 2026-09-07 | Naming Convention and Device settings / Move | 9 / 9 | The Naming Convention move branch cites map line 207. Direct TC matching returned an explicit gap for the Fixed Asset ID scenario. Nine neighboring candidates remain available for review. |

The model test validates source lines, lookup type, snapshot metadata, case family, and specific scenario ranking on the six IDs above. The 13 additional assertions cover missing parent (Task 161211), unmapped Bug 101658, unsupported Story 160260, unknown ID, input formats, and the title conflict on Bug 163359.

## HTTP and Chrome

| Verification | Result |
|---|---|
| 8 HTTP checks | PASS. Landing page, two valid work items, unsupported Story, unknown ID, invalid ID, blocked access to the raw index route, and rejection of a write method. |
| 6 Chrome checks | PASS. Task and parent display, impacted-area navigation and citation, submitting an ADO URL with Enter, picking and copying a case, responsive layout, and focus/error handling for an unknown ID. |
| Desktop layout | Viewport and scroll width matched at 1,382 px. A screenshot was reviewed at full scale. |
| Narrow layout | Viewport and scroll width matched at 390 px, and the two panes stacked into one column. A screenshot was reviewed at full scale. |

Chrome ran against the app's loopback server. The browser copy test verified the generated text through a clipboard stub. No 360 Plus records, ADO items or workbook rows were changed. No 360 Plus UI case was run as part of this pilot.

## Design and accessibility review

- [index.html:12](public/index.html#L12) — Includes a skip link, labeled and paste-friendly search, real links, a form submit button, and an inline error region.
- [styles.css:19](public/styles.css#L19) — Defines visible keyboard focus. A narrow viewport check verified reflow and lack of horizontal overflow.
- [app.js:90](public/app.js#L90) — Places the ticket, snapshot age and area source close to results. Ticket and area are represented in the URL.
- [app.js:189](public/app.js#L189) — Copy uses explicit confirmation or a selectable fallback. Tested generated copy text. Manual assistive technology testing remains open.

Applied [Anthropic Frontend Design](https://github.com/anthropics/skills/tree/main/skills/frontend-design) and the bundled [Vercel Web Design Guidelines](https://github.com/vercel-labs/agent-skills/tree/main/skills/web-design-guidelines). Used the skills’ official sources as build and review references.

## Limits and next pilot

- Recommendations use a bounded catalog and title matching against the snapshot and cache. They do not confirm actual code impact, current bug state, or a test pass.
- The project has been exercised on one workstation. Team usability, time saved, and precision on a larger sample remain unmeasured.
- Next milestone: sample at least 10 previously scoped Bug/Task items with a second QA lead. Record missed surfaces, irrelevant candidates, and time to scope. Expand the catalog only where the sample identifies a useful gap.
