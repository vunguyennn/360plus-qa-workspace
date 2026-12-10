# Product backlog

All stories are **PROPOSED**. Complexity S/M/L is relative engineering plus QA effort. Detailed acceptance criteria are in [the functional requirements](05-functional-requirements.md).

| ID | Epic / feature | User story | Acceptance summary | Priority / complexity | Dependencies | MVP |
|---|---|---|---|---|---|---|
| BL-01 | Host coexistence / toolbar | As QA, I can use the strip without hiding 360 Plus controls. | Clock, logo, Search and Fullscreen pass hit-testing; compact fallback works. FR-001. | P0 / M | Host DOM and layout fixtures | Yes · Phase 1 |
| BL-02 | Readability / execution panel | As QA, I can read the current step and expected result together. | Long steps wrap; scope of expected is clear; full case opens at current context. FR-002. | P1 / M | BL-01 | Yes · Phase 2 |
| BL-03 | Verdict / direct controls | As QA, I can record an explicit verdict and see what is required. | Status has no default; conditional fields and copied Actual provenance are visible. FR-003. | P0 / M | Owner disposition policy; BL-01 | Yes · Phase 1 |
| BL-04 | Workflow / navigator | As QA, I can find and jump to unstarted or failed cases. | Filters work mid-run and preserve drafts; sorted list remains usable at 5,000 rows. FR-004. | P1 / M | BL-05, BL-06 | Yes · Phase 2 |
| BL-05 | Persistence / recoverable drafts | As QA, I can resume after tab changes and restart. | Run discovery, durable acknowledgement and single-editor conflict handling pass. FR-005. | P0 / L | Storage migration, PO retention | Yes · Phase 1 foundation, phase 3 recovery |
| BL-06 | Workbook / validated preview | As QA, I can review accepted and excluded cases before starting. | Validate mapping, duplicate rows, counts, version and large-file performance. FR-006. | P0 / L | Workbook fixtures, schema decisions | Yes · Phase 2 |
| BL-07 | Reporting / current overview | As a QA lead, I can distinguish coverage from pass rate. | Counts reconcile against latest finalized attempts; observed and disposition progress separated. FR-007. | P1 / M | BL-05, BL-06 | Yes · Phase 2 basic summary |
| BL-08 | Evidence / clean capture | As QA, I can capture an unobstructed frame for the intended step. | No Runner pixels; capture context verified; review and restricted export required. FR-008. | P0 / L | BL-01, BL-05; capture validation | Yes · Phase 1 safety, phase 3 evidence |
| BL-09 | Evidence / caption and replacement | As QA, I can explain or replace a reviewed image. | Caption persists; confirm removal; replacement has provenance. FR-008. | P1 / M | BL-08 and retention decision | Later |
| BL-10 | Reporting / portable results | As a QA lead, I can export results with evidence references. | JSON and reviewed evidence manifest reconcile across attempts. FR-009. | P1 / M | BL-05, BL-08 | Yes · Phase 3 local exports |
| BL-11 | Accessibility / settings | As QA, I can use keys and recover focus without disrupting 360 Plus. | Keyboard-only controls and contrast pass; show configurable shortcut conflicts. FR-010. | P1 / M | BL-01, BL-03 | Yes · Phase 1 basics; phase 3 settings |
| BL-12 | Reporting / updated workbook copy | As a QA lead, I can return results in a compatible Excel copy. | Preserves workbook structure and definitions; original hash unchanged. FR-009. | P2 / L | BL-06, BL-10; approved result schema | Later · Phase 4 |
| BL-13 | Integration / ADO and automation | As a QA lead, I can share traceable run outcomes after review. | Approved mapping and human confirmation before any external write; spike separate from MVP. | P2 / L | BL-10, PO approval, connector permissions | Later · Phase 4 |
