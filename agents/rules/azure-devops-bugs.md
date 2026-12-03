# Rule — Azure DevOps Bugs (summary; always on)

**Trigger:** only when the user asks to create/update/comment ADO bugs (a failure found while testing does NOT authorize filing). ADO https://appvity.visualstudio.com/ project "360 Aware Web Project".
**Before any ADO write, load skill `qa-azure-bug-filing` and read `references\azure-devops-bugs-full.md` (rules 1-8 in full, checklist, post-save verification).** Reads: azure-devops MCP (read tools) or read-only REST from the signed-in ADO tab. Writes (create/update/comment) only when the user asked, with MCP work-item tools or the browser fallback in the skill.

Non-negotiables:
- No duplicates: search New/Active/Resolved/Closed first (and again right after filing, CS-016). A failed Resolved/Closed fix is a comment on the original bug, unless the user explicitly asks for new bugs (then link Related to the original, rule 8).
- Never put passwords, tokens, cookies or response-link tokens in a ticket; no "Credentials" line, no `F:\Claude\Account` reference, no `AI_QA` tag (tag `Vu Nguyen`).
- Never change State/Reason/Priority/Severity of existing bugs; never guess Found In (build from Avatar > About, logged in `Workspace\QA_Build_Version.md`).
- Repro Steps order: Steps / Actual (measured) / Expected (requirement source or "needs BA confirmation") / Environment (QA URL https://qaweb360plus.360awareqa.com/, actual account, build, browser, viewport if layout) / Evidence (uploaded and inline, one caption each; a local path is not evidence).
- New bug defaults: State New, assigned Vu Nguyen (vunguyen@appvity.com), iteration like siblings, parent = story, related = task; one root symptom per bug.
- Updating: preserve all existing content, add only missing information. Report success only after reopening the item and verifying (images render, correct ID).
- Evidence images must be annotated before upload (red box or arrow on the defect plus a short label; keep the original, upload the annotated copy) for every new bug and every comment (user rule 2026-11-20). Technique: skill `qa-azure-bug-filing`, section Annotate evidence.
