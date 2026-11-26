---
trigger: always_on
description: Maps Claude Code / Codex tool names used in the skills and rules to Antigravity capabilities
---

# Rule 00 - Tool mapping for Antigravity (always on)

The skills and rules were written for Claude Code (tools named `mcp__claude-in-chrome__*`, `ToolSearch`, `Read/Edit/Write/Grep/Glob/Bash`). Do the same operation with the Antigravity equivalent. The procedure, safety limits and verification do not change.

| Skill/rule says | Do this in Antigravity |
|---|---|
| `ToolSearch`, "load the Chrome tools in one call" | Not needed. Use the browser subagent directly. |
| `tabs_context_mcp` (list tabs, `createIfEmpty`) | Open/attach to the user's local Chrome and list the open tabs first; reuse signed-in tabs; open a new tab only when needed and close tabs you opened. |
| `navigate`, `left_click ref`, `find`, `form_input`, `computer` (type/scroll/screenshot) | Browser subagent navigate / click / type / scroll / screenshot. Prefer element refs or selectors over coordinates for Angular Material controls. |
| `read_page`, `get_page_text` | Read DOM text / accessibility tree; return counts, booleans or trimmed text (about 800 chars). |
| `javascript_tool` (page JS: measure, REST fetch, DOM edit) | Run JS in the page through the browser subagent. Layout checks = `getBoundingClientRect` in px. ADO REST snippets: `.agent\skills\qa-azure-bug-filing\references\ado-rest-snippets.md`. |
| `file_upload`, `upload_image` | Browser subagent file chooser / file input upload (ADO Repro Steps "Insert image"). A local path is not evidence. |
| `read_network_requests`, `read_console_messages` | Browser network/console panel or subagent equivalent. Read-only observation; the UI stays the verdict. |
| `browser_batch` | Give the subagent one task with several known steps and ask for one verdict. |
| `gif_creator` | Optional; use only when the user asks for a recording. |
| `Read`, `Grep`, `Glob` | Your file view / search tools. |
| `Bash` (`kb_find.sh`, `ado_item_index.sh`, `manual_kb_sync.sh`, `sed -n`) | Terminal on Windows with Git Bash (`bash knowledge/tools/<x>.sh`). `.ps1` tools: `powershell -NoProfile -ExecutionPolicy Bypass -File <path>`. |
| `AskUserQuestion` | Ask in chat; ask once, only when the answer changes what you do next. |
| Subagent `qa-testcase-writer` | Workflow `/qa-testcase-writer` (or load skill `qa-testcase-author` yourself). |
| `.claude\skills\...`, `.claude\rules\...` | The same files under `.agent\skills\...` and `.agent\rules\...` (the original `.claude\` copy is the source). |
| ADO MCP `azure-devops` | Use it if it is configured for you; otherwise read-only REST from the signed-in ADO tab (CS-014). Writes only when asked. |
| `RTK` / condensed command output | Not used here. Keep your own output small (token-optimization). |

## Differences to verify in the first session (do not assume)
- Whether the browser subagent can run page JavaScript and upload a file into the ADO editor. If not, say so and ask the user for the manual step; never fake evidence or skip the "uploaded and inline" requirement.
- Browser output may block results that look like query strings or tokens (`=`, `?`, `&`). If a result is blocked, return booleans/counts/trimmed text.
- Never trigger native alert/confirm dialogs; handle app modals through their buttons.
- If the browser is not connected: use skill `qa-chrome-troubleshooting`; report the exact error; never simulate results or use another browser.
