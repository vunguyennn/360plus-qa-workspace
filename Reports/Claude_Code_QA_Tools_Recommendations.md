# Claude Code QA Tools â€” Audit & Recommendations

Date 2026-10-21 | Scope: research and recommendations only. **Nothing was installed or reconfigured; no rules were changed.**
Labels: **VERIFIED** (observed locally or read in official docs during this task) Â· **INFERRED** (my reasoning, needs a check) Â· **UNKNOWN**.

## 1. Existing environment audit (VERIFIED on this machine)

| Item | Finding |
|---|---|
| Claude Code | VS Code extension `anthropic.claude-code 2.1.304` (only relevant extension installed). `code` on PATH (`F:\Microsoft VS Code`). |
| Browser integration | **Claude in Chrome** works (used all session). Chrome installed. Quirks seen: per-domain permission prompts, output filter blocks text with `= ? &`, tab group lost between sessions. |
| MCP servers | `claude-in-chrome` (working), `claude.ai Claude Docs` (connected, unused), `claude.ai Google Drive` (**needs authorization**, unused), `claude-vscode` (diagnostics). **No** `.mcp.json`, no user-configured servers. |
| Skills | 14 synced (`xlsx, docx, pdf, pptx, docs, deep-research, skill-creator, chrome-browser, built-in-browser, computer-use, google-workspace, import-memory, morning, setup-writing-style`) + 17 built-in (e.g. `code-review, simplify, fewer-permission-prompts, loop, schedule, init, security-review, plugin-authoring, workflow-authoring`). **No project skills** in `F:\Claude`. |
| Plugins / commands / agents | None user-installed; no custom commands; no custom subagents. |
| Settings | `~/.claude/settings.json` has only `model`; no project `.claude/settings.json`; no permission allow-rules. |
| Runtimes | **Node.js, npm, npx: NOT installed. git: NOT installed. Python: only the Microsoft Store stub (not usable).** `winget` available. Excel and Word COM **work** (Office 16). Newman/Playwright/Postman desktop: not found. |
| Project rules | `F:\Claude\CLAUDE.md` + 10 rule files (~19.8 KB) + knowledge base; all rule files load at every session start (~5.6 K tokens with CLAUDE.md, estimate chars/4). |

Consequences: every MCP server that runs through `npx` (Playwright MCP, Chrome DevTools MCP, local Azure DevOps MCP, Postman local) is **blocked until Node.js is installed**. The `xlsx`/`docx` skills are likely Python-based (INFERRED) and would not run without Python; the existing PowerShell + Excel COM report scripts do work. Your Playwright JS/TS and Postman work is not on this PC (INFERRED: other machine) â€” no Playwright project or Postman files were found under `F:\Claude`.

## 2. Research summary (official sources)

| Tool | What the docs say (VERIFIED) |
|---|---|
| **Claude in Chrome** ([docs](https://code.claude.com/docs/en/chrome)) | Official Claude Code integration; uses your logged-in Chrome/Edge; opens new tabs in a tab group; can read console, upload files (â‰¤10 MB per call), save screenshots, record GIFs, pause on login/CAPTCHA. Needs extension â‰¥ 1.0.36, Anthropic plan, `/login` (not API key). **"Enabled by default" raises context usage** because browser tools are always loaded; use `@browser` (VS Code) / `--chrome` only when needed. Extension must be signed in to the same claude.ai **organization** as Claude Code. |
| **Chrome DevTools MCP** ([docs](https://developer.chrome.com/docs/devtools/agents/get-started)) | Official Google MCP/CLI/skills for debugging and performance traces; needs Node LTS + current Chrome; install in Claude Code via `/plugin marketplace add ChromeDevTools/chrome-devtools-mcp`. Connecting to an existing signed-in session (`--autoConnect`, Chrome 144+, remote-debugging toggle) is described only in third-party/other pages â€” **partly unverified**. Warning: agent can act with your authenticated session. |
| **Playwright MCP** ([repo](https://github.com/microsoft/playwright-mcp)) | Accessibility-tree snapshots (no vision needed), `--extension` attaches to your existing logged-in browser tab via a Chrome extension, Node 18+, `claude mcp add playwright npx @playwright/mcp@latest`. Token controls: `--caps`, `--snapshot-mode none`, `--image-responses omit`, `browser_find`. README says its **Playwright CLI + Skills is more token-efficient** for coding agents. "Not a security boundary"; `browser_run_code_unsafe` is RCE-equivalent. |
| **Azure DevOps MCP** ([repo](https://github.com/microsoft/azure-devops-mcp), [remote docs](https://learn.microsoft.com/en-us/azure/devops/mcp-server/remote-mcp-server)) | Official (Microsoft). Work-item tools: `wit_work_item` (get/get_batch/list_comments/revisions), `wit_query_by_wiql` (Insiders only on remote), `search_workitem`, `wit_work_item_write` (create/update/update_batch/add_child), `wit_work_item_link_write`, comments, and attachments: `wit_work_item_attachment_upload` (**Base64 content, â‰¤20 MB**) + `wit_work_item_attachment_link`. Local server: Node 20+, `npx -y @azure-devops/mcp {org}`, PAT or Entra sign-in, domain filter `-d`. **Remote server requires an Entra-backed organization; Claude Code needs a custom Entra app registration + admin consent**; `X-MCP-Readonly` header available. Remote is "preview". |
| **Postman MCP** ([docs](https://learning.postman.com/docs/developer/postman-api/postman-mcp-server/overview/)) | Official server manages workspaces/collections/specs/mocks/monitors (minimal mode default for fewer tokens); needs a Postman API key (local) or OAuth (remote US). For agents working in a repo, Postman recommends the **Postman CLI + agent skills**. Community `mcp-postman` (Newman wrapper) exists but is third-party and Claude Desktop-oriented. |
| **Skills** ([docs](https://code.claude.com/docs/en/skills)) | Only name+description load at startup; full body loads on invocation; supporting files and scripts cost ~nothing until used; `disable-model-invocation`, `context: fork` (subagent), `allowed-tools`, `paths`. CLAUDE.md/rules are always loaded in full. |

Not researched in depth (time/evidence): test-case-generation products, visual-regression SaaS, accessibility checkers, third-party "QA skill" collections (searched only the Azure DevOps and Postman third-party listings; those are unvetted community servers â€” not recommended).

## 3. Evaluation and overlap decisions

| Tool | Real UI interaction | Uses your signed-in Chrome | Needs Node | Token impact | Security | Verdict |
|---|---|---|---|---|---|---|
| Claude in Chrome (installed) | Yes | Yes | No | Medium; screenshots dominate; browser tools add context when "enabled by default" | Acts as you; per-site permissions | **Keep â€” MUST HAVE** |
| Playwright MCP (`--extension`) | Yes | Yes (via 2nd extension) | Yes | Snapshot-based, tunable | "Not a security boundary" | Overlaps Chrome integration â†’ **NOT RECOMMENDED now** |
| Chrome DevTools MCP | Yes | Partly (unverified) | Yes | Large tool surface; debugging focus | Same | Overlap, wrong focus (performance debugging) â†’ **NOT RECOMMENDED** |
| Azure DevOps MCP (local, read-only `wit`) | n/a (API) | n/a | Yes | Structured JSON, but per-item calls; base64 attachment upload would put image bytes through context | PAT/Entra scope | **OPTIONAL, conditional** (see Â§6) |
| Postman MCP (official) | n/a | n/a | local needs Node | Minimal mode OK | API key | **NOT RECOMMENDED now** (no API work found here); use Postman CLI/Newman or Playwright API tests when API testing starts |
| Native skills `xlsx`/`docx` | n/a | n/a | Python likely | Low | Local | Keep available; current Excel COM scripts remain the working path |
| Custom QA skills (new) | n/a | n/a | No | **Reduces** startup context | Local | **HIGH VALUE** |
| Playwright Test (framework, not MCP) | Yes (headless/own browser) | No (fresh login) | Yes | Zero tokens when run; output only on failure | Test creds must be handled via env vars | **HIGH VALUE for stable regression flows, after Node install** |

## 4. Top 5 (smallest useful combination)

| Rank | Tool | Type | QA benefit | Token impact | Setup | Category |
|---|---|---|---|---|---|---|
| 1 | **Claude in Chrome** (keep; run with `@browser`, not "enabled by default") | Official integration | Real UI testing in your signed-in Chrome, file upload to ADO, console/network reads | Saves setup/login; avoid default-on overhead | None (installed) | MUST HAVE |
| 2 | **Custom QA Skills** (convert procedures from always-on rules) | Native Claude Code skills | Procedures load only when used; slash-invocable (`/qa-regression`) | **Lowers startup context â‰ˆ 5.6 K â†’ â‰ˆ 2.4 K tokens (estimate)** | Low (use installed `skill-creator`) | HIGH VALUE |
| 3 | **Report generator script** inside a skill (PowerShell + Excel COM, results from one JSON) | Skill + bundled script | Same results â†’ xlsx + md in one run; fixes repeated report rewrites seen in CS-009 | Large (no regenerating whole scripts per edit) | Low (script already proven on this PC) | HIGH VALUE |
| 4 | **Node.js LTS + Playwright Test** (not MCP) | Runtime + framework | Deterministic regression for stable flows (Favorites, Notes list, filters) at ~0 token cost per run; also unblocks MCP/other tools later | Very large for repeated suites; none for exploratory | Medium (install + one-time auth strategy) | HIGH VALUE (conditional) |
| 5 | **Azure DevOps MCP â€” local, `core` + `wit` domains first** | Official MCP | Structured search/read/create/update of work items and links; WIQL duplicates check | Neutral for reads; **worse for screenshots** (base64) â†’ keep browser upload for images | Mediumâ€“High (Node 20, sign-in; remote needs Entra app + admin consent) | OPTIONAL |

Built-in Phase-1 helper (not a tool to install): `/fewer-permission-prompts` + `/permissions` allow-rules to cut repeated approval prompts you hit earlier. Do **not** use bypass-permissions for browser tasks.

**Why these five:** #1 already covers real UI and evidence upload; #2â€“#3 attack the measured waste (CS-009: rule loading, repeated report scripts, long prompts); #4 adds a zero-token regression path; #5 only helps if the Azure DevOps org accepts the MCP authentication â€” otherwise the in-page read-only REST approach already used is equivalent and cheaper to maintain.

## 5. Token-optimization opportunities (evidence-based)

| Opportunity | Basis | Est. effect |
|---|---|---|
| Move procedural rules to skills; keep only safety/status/scope in always-on rules | Rules total 19.8 KB load every session (VERIFIED); skills load description only (VERIFIED, docs) | â‰ˆ âˆ’3 K tokens per session start (**estimate**: chars/4) |
| Keep Chrome "Enabled by default" OFF; use `@browser` | Docs state default-on raises context usage | Saves browser tool descriptions in non-browser sessions (**not measured**) |
| Bundle report + ADO-evidence helper scripts in skills | CS-009 patterns 7â€“9 | Fewer/lower tool calls (**not measured**) |
| Use Playwright Test for repeated stable checks | Test runs cost no model tokens | Large for repeat regressions (**not measured**) |
| Do not add MCP servers "just in case" | Each server adds tool descriptions to context (docs on Playwright `--caps` and Postman minimal mode reflect this) | Avoids overhead |

## 6. Azure DevOps: MCP vs browser/in-page REST (decision)

- Current method (VERIFIED working): read via signed-in tab fetch; edit via the Repro Steps editor and its Insert-image control; attachment embeds inline from a **file path** (no image bytes in context).
- MCP advantage: no browser dependency for reads/searches/creates; read-only toolset is easy to constrain.
- MCP drawbacks: setup (Node 20; remote needs Entra-backed org and admin consent â€” **UNKNOWN whether `appvity.visualstudio.com` is Entra-backed**); attachment upload takes Base64 content (INFERRED: a 50-100 KB screenshot would add tens of thousands of tokens), so it is a poor fit for evidence upload; inline embedding into Repro Steps still requires writing HTML referencing the attachment URL (not documented in the tool list).
- **Recommendation:** keep browser upload for screenshots in all cases; adopt the MCP only for read/search/dedupe if you want to stop using page scripts, and only after confirming the org/auth path with an admin.

## 7. Recommended custom Skills vs rules vs MCP

| Workflow | Form | Reason |
|---|---|---|
| Full Story Regression | **Skill** (`disable-model-invocation: true`, `/qa-story-regression <ID>`) | Long procedure; used on demand |
| Active-bug review + exclusion matrix | Part of the regression skill; short always-on rule remains | Avoid duplicate skills |
| Resolved Bug Retest | **Skill** | Distinct procedure |
| Azure DevOps bug filing + evidence upload | **Skill** (+ the 5.3 KB rule becomes its body) | Only needed when filing; biggest rule file |
| Broadcast Event E2E | **Skill** (+ references to the case study) | Rare, long, recipient-safety details |
| Excel/MD report generation | **Skill with bundled PowerShell script** | Removes repeated script writing |
| Test case generation | Keep as plain prompt/template (`knowledge\templates`) | Native Claude does it; no skill needed |
| API testing | **Not yet** â€” create after API specs/Markdown rules are placed in the project | No local API assets found |
| Credentials, statuses, scope discipline, build version | **Stay in always-on rules** | Must never depend on a trigger |
| Read-only ADO searcher | Optional **subagent** (`context: fork`) | Keeps large ADO results out of main context â€” only if MCP is adopted |

## 8. Compatibility / security concerns

- Browser-capable tools (Claude in Chrome, Playwright MCP extension, DevTools MCP) can read and act in your authenticated sessions; keep per-site permissions, avoid auto/bypass modes for these, and never store passwords in tickets, rules or `.mcp.json`.
- Third-party MCP servers from directories (glama, mcpservers.org) are unvetted â€” avoid for Azure DevOps/Postman; prefer Microsoft/Postman/Google official packages.
- Project `.claude/settings.json` cannot enable Chrome integration (docs); enable per session or via `/chrome`.
- Project-scoped `.mcp.json` requires approval and should not contain tokens; use `claude mcp add` user scope or environment variables.
- Do not run unreviewed setup scripts; use official sources only (winget, npm, Chrome Web Store, Microsoft Learn).

## 9. Installation priority

1. Phase 1 (no installs): keep Claude in Chrome with `@browser`; run `/fewer-permission-prompts` (writes allow-rules â€” needs your OK); convert rules â†’ skills with the installed `skill-creator`.
2. Phase 2: install Node.js LTS (winget); add Playwright Test in `F:\Claude\automation\`; optional local Azure DevOps MCP (read-only).
3. Phase 3: report skill with bundled script; Broadcast E2E skill; API skill once assets exist; optional ADO read-only subagent.

## 10. Step-by-step setup plan (nothing executed yet)

**Phase 1 â€” Quick wins**
| Step | Source | Setup | Permission | Verify | Rollback |
|---|---|---|---|---|---|
| Keep Claude in Chrome on-demand | Installed extension; `/chrome` | Open `/chrome`, ensure *Enabled by default* is OFF; use `@browser` | none | `/chrome` shows Status: Enabled / Extension: Installed | Re-enable default in `/chrome` |
| Reduce permission prompts | built-in `/fewer-permission-prompts` | Review its proposed allowlist, then approve | edits project `.claude/settings.json` | Fewer prompts for read-only calls | Delete the added `permissions.allow` lines |
| Rules â†’ skills | installed `skill-creator`; docs above | Create `.claude/skills/<name>/SKILL.md` (description â‰¤ 1,536 chars); keep `qa-core`, `browser-execution`, `test-data-safety` always-on | file creation in project | Next session: startup context smaller; `/qa-...` loads body | Move files back into `.claude/rules/` |

**Phase 2 â€” Automation**
| Step | Source | Setup | Permission | Verify | Rollback |
|---|---|---|---|---|---|
| Node.js LTS | `winget install OpenJS.NodeJS.LTS` (confirm id with `winget search nodejs` first) | install, reopen VS Code | admin prompt | `node -v`, `npx -v` | `winget uninstall OpenJS.NodeJS.LTS` |
| Playwright Test | `npm init playwright@latest` in `F:\Claude\automation` ([playwright.dev](https://playwright.dev/docs/getting-started-mcp) for MCP; test runner docs on same site) | credentials via environment variables, never in files | network + file creation | one headless smoke test passes and fails when the assertion is broken | delete folder |
| Azure DevOps MCP (optional) | `claude mcp add ado -- npx -y @azure-devops/mcp appvity -d core work-items` (**verify exact flags in the repo README first**) | sign in via browser; start read-only | Azure DevOps permissions of your account | "List projects" returns data | `claude mcp remove ado` |

**Phase 3 â€” Advanced**
| Step | Setup | Verify | Rollback |
|---|---|---|---|
| Report skill | Skill + `scripts\build-report.ps1` reading one JSON â†’ xlsx + md | opens in Excel; totals match | delete skill folder |
| Broadcast E2E skill | Ported as skill `qa-broadcast-e2e` + CS-007 | recipient-count check appears before send | delete skill folder |
| API skill | After API specs/Markdown rules are copied to the project | sample collection runs | delete skill folder |

## 11. Open questions for you
1. Is the Azure DevOps organization (`appvity`) backed by Microsoft Entra, and can an admin grant app consent? (decides MCP remote/local choice)
2. Where do your Playwright JS/TS suites and Postman collections live? (not on this PC)
3. OK to install Node.js LTS via winget?
4. OK to let `/fewer-permission-prompts` write an allowlist to a project `.claude/settings.json`?
5. Should I convert the rules to skills now (Phase 1), keeping safety rules always-on?

## Sources
- https://code.claude.com/docs/en/chrome
- https://code.claude.com/docs/en/skills
- https://github.com/microsoft/playwright-mcp
- https://developer.chrome.com/docs/devtools/agents/get-started
- https://github.com/microsoft/azure-devops-mcp (+ docs/TOOLSET.md)
- https://learn.microsoft.com/en-us/azure/devops/mcp-server/remote-mcp-server
- https://learning.postman.com/docs/developer/postman-api/postman-mcp-server/overview/

