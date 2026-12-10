# 360 Plus QA Runner — product overview

**Status:** Discovery draft · 2026-12-10 ICT · Product Owner review pending

**Baseline:** Chrome extension 0.1.2 at commit `83d49c3`. The QA site was observed read-only on Project Rules.

## Product and people

The Runner helps a manual QA engineer follow a workbook case while operating 360 Plus, record an observed outcome, and retain evidence and progress without moving between systems for each step. The QA engineer owns every verdict. The QA lead reviews coverage, blockers, and evidence. The Product Owner sets workflow policy and release priorities.

**USER-PROVIDED:** Existing screens feel dated, use too much space, and make execution harder. The preferred working surface is the header area between the 360 Plus logo and the Fullscreen button. Current preferences also favor a short status list and copying Expected Result into empty Actual Result on explicit PASS selection.

**VERIFIED IN SOURCE:** A QA-origin-only extension imports a local Excel workbook and starts a selected queue. An injected strip shows the current instruction. A result form records status and observation. A browser shortcut captures evidence, and a popup exposes the current run and JSON export. The gap between a saved run and a recoverable, reviewable session is a primary product risk.

## Objectives and proposed measures

| Objective | Measure for pilot |
|---|---|
| Keep QA in 360 Plus | Count tab or window switches for import, first result, and next case. Compare the same workbook and case on the baseline and redesign. |
| Make each check readable | A long step and its paired expected result are readable without hovering or horizontal scrolling. |
| Protect recorded work | A saved result and acknowledged draft remain recoverable after refresh, tab closure, and browser restart. |
| Minimize host interference | Reserved host controls and source UI remain operable during execution. Clean capture has no QA overlay. |
| Make coverage visible | The tally distinguishes outcomes, unstarted cases and drafts, with reconciliation to the selected queue. |
| Handle regression suites | Benchmark import and navigation against the proposed fixture sizes in FR-006. Treat speed and click targets as pilot hypotheses. |

## Recommended MVP and boundaries

- **MVP:** Compact collision-aware toolbar, step-focused execution with a full-case view, explicit status controls, acknowledged drafts, durable local history, a searchable and filtered navigator, predictable Workbook Import, clean case-linked screenshots, and a reconciliation summary.
- **Pilot rollout:** Release the toolbar and result fixes first. Release session, navigator and evidence safeguards after the regression gates in the roadmap. Keep approved scope and delivered scope visible per phase.
- **Backlog:** Annotated evidence, approved workbook result write-back, richer module reporting, and ADO or automation adapters. Original workbooks remain the source of definitions. Any future test management integration needs its own PO approval.

## Review map

[Current state](02-current-state-analysis.md) · [UX audit](03-ui-ux-audit.md) · [Journeys](04-user-journeys.md) · [Requirements](05-functional-requirements.md) · [UX specification](06-ui-ux-specification.md) · [Wireframes](07-wireframes.md) · [Backlog](08-product-backlog.md) · [Decisions](09-open-questions.md) · [Roadmap](10-implementation-roadmap.md)

[Approved Phase 1 handoff](11-phase-1-handoff.md)
