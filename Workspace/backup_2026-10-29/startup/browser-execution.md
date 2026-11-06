# Rule — Browser Execution

**Purpose:** reliable use of the user's local Chrome without fabricating results.
**Trigger:** any task that needs 360 Plus, Azure DevOps, RingCentral or Outlook in a browser.

## Mandatory
- Use Claude in Chrome (`mcp__claude-in-chrome__*`) on the user's local Chrome; load the tools in ONE ToolSearch call; call `tabs_context_mcp` first (`createIfEmpty:true` when the session has no tab group).
- Reuse authenticated tabs; open new tabs only when needed and close tabs you created.
- Verify real connectivity (tabs_context returns tabs) before testing; an installed extension is not proof.
- Never enter passwords or sign in for the user — ask the user to sign in. Never type passwords into any field or ticket, even when asked.
- Prefer `find` refs + `left_click ref` over coordinates for Angular Material controls; take screenshots at ~0.6 scale and zoom only when measuring.
- Output filter: results containing query-string-like text (`=`, `?`, `&`, tokens) are BLOCKED — return booleans/counts/trimmed text instead.
- Dialogs: avoid triggering native alert/confirm; handle app modals via UI buttons.

## Prohibited
Cloud Browser; Playwright/Selenium/REST as a substitute for UI verification (read-only ADO REST for lookups is allowed); silently switching environments.

## On failure
Stop after 2-3 identical failures; report the exact error; use skill `qa-chrome-troubleshooting`. Never report unexecuted tests as passed.

Related: CS-003.

