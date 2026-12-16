# QA Runner Codex CLI recovery, 2026-12-16

The standalone npm CLI was inheriting the Desktop MSIX runtime selectors. The launcher now excludes those two selectors only for the default standalone CLI. The child still uses the unelevated workspace-write sandbox. Chrome P1 uses the launcher Chrome mode, which forces Azure DevOps MCP off.

The pre-dispatch smoke test created and read back the expected marker using the child shell in scratch. All three Chrome profiles returned signed-in QA routes before the new dispatch.

| Slot | Assignment | Scratch run |
| --- | --- | --- |
| Codex a1 | Dashboard Non-Interactive cases 041–045 | identity-fix-dashboard-non-interactive-20261216-094011-P1 |
| Codex a2 | Alert Center New Rule > Alert wizard | identity-fix-alert-center-20261216-094011-P1 |
| Codex a3 | Interactive Dashboards list and read-only view controls | identity-fix-interactive-dashboards-20261216-094011-P1 |

See the queue for active status and full scratch paths. The previous AGY results are in the fresh-dispatch checkpoint.
