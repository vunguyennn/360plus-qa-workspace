# QA Runner checkpoint V (2026-12-15)

Continues U. Offline Runner follow-up while live ADO bug states and QA helper scope are pending. No live verdicts are implied.

## Agent activity

- [queued] Codex 1: Audit the proposed Site Custom Admin selector.
- [queued] Codex 2: Define the shared Encryption Key probe and exclusions.
- [queued] Codex 3: Verify the Team Test uniqueness guard and full test suite.
- [queued] Antigravity Neon: Review the safe accordion hint contract.
- [queued] Antigravity Hydrogen: Review Team Test duplicate-target regression coverage.
- [running] Codex 1: Site Custom Admin: auditing selector and guard support.
- [running] Codex 2: Encryption Key: building the combined live probe checklist.
- [running] Codex 3: Team Test: auditing duplicate handling and running the extension test suite.
- [done] Codex 1: Existing descriptors can target the exact visible Site Custom Admin header on Security Roles with uniqueness and collapsed guards. The collapsed flag accepts a missing aria-expanded attribute. Verify live aria-expanded, accessible name and match counts before merging, and test click advance plus wrong-route, duplicate, expanded and wrong-role cases.
- [done] Codex 2: Combined read-only P1 plan delivered for General, Device Forward Templates, Security Roles, Manage Devices and Device Forward Reports. Collect route, selector, accessible name, counts, state and rect; restore panel, menu, search and scroll state. Skip settings writes, key values, state-changing draft selections and compound actions. Live prerequisites are still pending.
- [running] Antigravity Neon: Accordion hint: reviewing exact matches, visibility, collapsed state and nested clicks.
- [running] Antigravity Hydrogen: Team Test: reviewing duplicate and hidden-row regression coverage.
- [done] Codex 3: Full extension suite passed 360/360, exit 0, zero failures or skips. Team Test requireUnique counts exact DOM matches before visibility for both arrow and click synchronization; a hidden exact duplicate also suppresses both. Focused regression still missing for duplicate-name arrow suppression and no advancement.
- [done] Antigravity Neon: Exit 0. Reviewed exact normalized labels, route, unique collapsed header, expanded-state suppression, nested clicks and rerender handling. Apply the actual repository uniqueness semantics verified by Codex 1 instead of assuming hidden nodes are excluded.
- [done] Antigravity Hydrogen: Exit 0. Reviewed duplicate rows for both hint rendering and step advancement, wrong scope and duplicates inserted after initial rendering. Its generic visible-only suggestion differs from the current conservative DOM-count guard; no behavior change was made.
