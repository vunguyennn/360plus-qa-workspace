---
name: qa-chrome-troubleshooting
description: Diagnose Claude in Chrome connection problems (extension not connected, no tab group, tools missing, permission denied per site, sign-in pages, blocked tool output) without faking results or switching browsers. Use when browser tools fail, are missing, or the user says Chrome is not connecting.
---

# QA Chrome Troubleshooting

Do not change the integration or its settings; diagnose and tell the user the exact fix.
1. `ToolSearch` for `chrome` tools. None, or only `enable__mcp__claude-in-chrome` → call the enable tool; still none → tell the user: run `/chrome`, make sure the extension is signed in to the SAME claude.ai account **and organization** as Claude Code, restart Chrome, restart the session. Stop — never simulate results or use another browser.
2. `tabs_context_mcp`: "not connected" → same advice (also check `/status` organization); "no tab group" → retry once with `createIfEmpty:true` (creates a NEW group; earlier tabs are not visible, so reopen needed pages).
3. "Permission denied" for a domain → ask the user to allow the extension on that site; continue with other domains.
4. Redirect to a sign-in page → the user signs in; Claude never enters passwords.
5. Same call fails 2–3 times → stop and report what was tried (do not retry identically).
6. Tool output replaced by `[BLOCKED: Cookie/query string data]` → re-run returning only booleans/counts or text with `= ? &` and URLs stripped.
7. Native dialogs freeze the page: ask the user to dismiss them; avoid triggering them.
Lesson: `knowledge\case-studies\CS-003`.
