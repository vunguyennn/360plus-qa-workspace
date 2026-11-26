---
name: qa-chrome-troubleshooting
description: Diagnose browser connection problems in Antigravity (Chrome extension not connected, browser subagent unavailable, no signed-in tab, permission denied per site, sign-in pages, blocked tool output) without faking results or switching browsers. Use when browser tools fail, are missing, or the user says Chrome is not connecting.
---

# QA Browser Troubleshooting (Antigravity)

Do not change the integration or its settings; diagnose and tell the user the exact fix.
1. Browser subagent or extension missing/unavailable → tell the user: open the Antigravity browser setup, install/enable the Chrome extension, make sure Chrome is running with the profile that holds the signed-in sessions, then retry. Stop — never simulate results or use another browser.
2. List open tabs. "Not connected" → same advice. No signed-in tab for the target site → ask the user to open/sign in; do not open a different profile.
3. "Permission denied" for a domain → ask the user to allow the extension on that site; continue with other domains.
4. Redirect to a sign-in page → the user signs in; never enter passwords.
5. Same call fails 2–3 times → stop and report what was tried (do not retry identically).
6. Tool output replaced by a blocked notice (query string / cookie data) → re-run returning only booleans/counts or text with `= ? &` and URLs stripped.
7. Native dialogs freeze the page: ask the user to dismiss them; avoid triggering them.
Lesson: `knowledge\case-studies\CS-003-browser-connection.md`.
