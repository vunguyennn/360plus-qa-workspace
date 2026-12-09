# Impact Lookup pilot plan

## Outcome

A QA lead enters a Bug or Task ID or an Appvity Azure DevOps work item link and receives a source-backed retest shortlist before assigning cases. The tool presents the ticket scenario first, then specific 360 Plus surfaces, the reason to review each surface, and existing case candidates where the cache supports a match.

## Delivery scope

| Milestone | Work | Acceptance |
|---|---|---|
| 1. Source contract | Read the local Azure DevOps item index, optional dossier parent links, impacted-areas map, and team TC cache. Preserve ticket snapshot state, source date, and type. | A known Bug and Task resolve from real data. Unknown ID, unsupported type, missing parent and uncovered topic produce distinct, actionable results. |
| 2. Scope and case matching | Maintain a small reviewed topic catalog tied to map headings and source phrases. Resolve specific title signals first, use a known parent for context, then prioritize matching case families and surface-specific wording. | Each suggested surface explains why it appeared and cites a map location. Repro or acceptance comes from the ticket. Missing cases remain explicit gaps. |
| 3. Local web app | Serve an inspectable UI from loopback. Support keyboard search, direct ADO links, deep links to results, source details, case selection, and copyable shortlist. | A QA lead can go from ID to a shortlist with links without entering new execution statuses. Desktop and narrow layouts remain readable. |
| 4. Verification | Run automated model and HTTP tests and exercise actual browser interactions. Compare outputs from real Bug and Task IDs with the snapshot title, documented map, and cache. | Record ticket-by-ticket findings, what was tested, remaining limitations and UI evidence. |
| 5. Handoff | Save launch instructions, verification report, and an explicit workspace checkpoint. | The pilot can be run after a restart and continued without reconstructing source paths, test IDs, or the remaining backlog. |

## Design pass

- Use a deep slate header (`#172b40`), cool blue search action (`#125d77`), pale page (`#edf3f5`), white work area (`#ffffff`), ink (`#162c3e`), and restrained amber for items that need confirmation (`#805009`). Pair color with explicit status text.
- Use the Windows system UI font for Vietnamese support, with work item and test case IDs in a mono face. Prioritize the ticket title and selected surface reason.
- Desktop layout aligns a compact impact list to a wider evidence and retest pane. On narrow screens, stack them in the same reading order. Put search first on either layout and let the result URL preserve the ticket and selected surface.
- Use source evidence as the visual anchor. A ticket scenario, a mapped downstream surface, and a hypothesis each use a distinct text label. Make empty states actionable. Keep case selection optional and show the selected count.
- Apply [Anthropic Frontend Design](https://github.com/anthropics/skills/tree/main/skills/frontend-design) during composition and [Vercel Web Design Guidelines](https://github.com/vercel-labs/agent-skills/tree/main/skills/web-design-guidelines) during review. The first design pass used equal status cards. The refined layout reserves space for why and source next to the list of surfaces.

## Data and decision rules

Inputs remain on the local workstation. The server binds to loopback and serves fixed UI and JSON routes. The browser receives title, item type, state and date, optional parent metadata, source references, and case titles and IDs. Full dossiers, case steps and credentials stay out of the response. The app has no write actions or model calls.

Use a specific feature alias in the title ahead of broad terms. Parent titles provide secondary context when a link and indexed parent exist. Work item metadata establishes the reported scenario. The knowledge map establishes known relationships between screens, and neighboring surfaces remain candidate regression scope. Case matching uses existing titles, suite families and scope terms. Treat suggestions as inputs to QA review and preserve the original ticket for expected behavior.

Pilot topics cover Note Submitted, Operational Log, Device settings and Move, Naming Convention, Interactive Dashboards, Export Project Data, Broadcast, Device Log and Archive, Routes and Map Elements, and Audit Logs. An unmatched ticket returns its original scenario and a map coverage gap so future topics can be added with explicit evidence.

## Follow-up after pilot

1. Ask QA leads to independently review several known escapes before exposing the app suggestions. Measure useful additions, irrelevant suggestions, and time to scope against the current workflow.
2. Expand the catalog based on verified misses, including per-workspace and role distinctions and authoritative case links where available.
3. Decide whether the validated workflow needs a shared deployment. Evaluate data access and authentication for a shared internal service separately.
