---
trigger: always_on
description: Rule — Browser Execution
---

# Rule — Browser Execution

**Purpose:** reliable use of the user's local Chrome without fabricating results.
**Trigger:** any task that needs 360 Plus, Azure DevOps, RingCentral or Outlook in a browser.

## Mandatory
- Use the Antigravity browser (browser subagent with its Chrome extension) on the user's local Chrome profile so existing signed-in tabs and sessions are reused. Tool-name mapping: rule 00-antigravity-tool-mapping.
- List the open tabs first; reuse authenticated tabs; open new tabs only when needed and close tabs you created.
- Verify real connectivity (you can list tabs and read a page) before testing; an installed extension is not proof.
- Never enter passwords or sign in for the user — ask the user to sign in. Never type passwords into any field or ticket, even when asked.
- Prefer element refs/selectors + click over coordinates for Angular Material controls; take screenshots at about 0.6 scale and zoom only when measuring.
- Output filter: results containing query-string-like text (`=`, `?`, `&`, tokens) can be BLOCKED — return booleans/counts/trimmed text instead.
- Dialogs: avoid triggering native alert/confirm; handle app modals via UI buttons.

## Prohibited
Cloud browser; Playwright/Selenium/REST as a substitute for UI verification (read-only ADO REST for lookups is allowed); silently switching environments.

## On failure
Stop after 2-3 identical failures; report the exact error; use skill `qa-chrome-troubleshooting`. Never report unexecuted tests as passed.

Related: CS-003.
