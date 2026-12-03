# Rule — Browser Execution

**Purpose:** reliable use of the user's local Chrome without fabricating results.
**Trigger:** any task that needs 360 Plus, Azure DevOps, RingCentral or Outlook in a browser.

## Mandatory
- Use the Codex Chrome extension on the user's local Chrome (existing signed-in tabs). Discover the supported Browser/Chrome client through the available tool catalog; when exposed through `mcp__node_repl__js`, initialize the installed `browser-client.mjs` with `setupBrowserRuntime({environment: "codex-app"})`, then use `agent.browsers.list()` and list open tabs before acting. Do not require a separately named Chrome tool when the supported client is available through Node REPL.
- Reuse authenticated tabs; open new tabs only when needed and close tabs you created.
- Verify real connectivity (the browser tools return the open tabs) before testing; an installed extension is not proof.
- Never enter passwords or sign in for the user — ask the user to sign in. Never type passwords into any field or ticket, even when asked.
- Prefer element references (accessibility tree / selectors) over screen coordinates for Angular Material controls; take screenshots at about 0.6 scale and zoom only when measuring.
- Output filter: results containing query-string-like text (`=`, `?`, `&`, tokens) are BLOCKED — return booleans/counts/trimmed text instead.
- Dialogs: avoid triggering native alert/confirm; handle app modals via UI buttons.

## Prohibited
Cloud Browser; Playwright/Selenium/REST as a substitute for UI verification (read-only ADO REST for lookups is allowed); silently switching environments.

## On failure
Use skill `qa-chrome-troubleshooting` (Codex skills folder) when setup or discovery fails. For a bootstrap error naming a missing `browser-service.mjs` version, check whether that exact file exists and compare the installed Chrome/Browser package versions. Do not import a different version, copy files, create links, change environment variables, use direct CDP, or switch browser backends. If the matching service is absent, stop and ask the user to reinstall the Browser plugin and restart the Codex session; retry after that installation state changes. Never report unexecuted tests as passed.

Related: CS-003.

