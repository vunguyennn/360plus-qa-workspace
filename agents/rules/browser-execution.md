# Rule — Browser Execution

**Purpose:** reliable use of the user's local Chrome without fabricating results.
**Trigger:** any task that needs 360 Plus, Azure DevOps, RingCentral or Outlook in a browser.

## Mandatory
- Use the Codex Chrome extension on the user's local Chrome (existing signed-in tabs); check the extension is connected and list the open tabs first.
- Reuse authenticated tabs; open new tabs only when needed and close tabs you created.
- Verify real connectivity (the browser tools return the open tabs) before testing; an installed extension is not proof.
- Never enter passwords or sign in for the user — ask the user to sign in. Never type passwords into any field or ticket, even when asked.
- Prefer element references (accessibility tree / selectors) over screen coordinates for Angular Material controls; take screenshots at about 0.6 scale and zoom only when measuring.
- Output filter: results containing query-string-like text (`=`, `?`, `&`, tokens) are BLOCKED — return booleans/counts/trimmed text instead.
- Dialogs: avoid triggering native alert/confirm; handle app modals via UI buttons.

## Prohibited
Cloud Browser; Playwright/Selenium/REST as a substitute for UI verification (read-only ADO REST for lookups is allowed); silently switching environments.

## On failure
Stop after 2-3 identical failures; report the exact error; use skill `qa-chrome-troubleshooting` (Codex skills folder). Never report unexecuted tests as passed.

Related: CS-003.

