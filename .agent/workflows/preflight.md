---
description: Start-of-session QA preflight ("chạy preflight"): ADO digest sync, UNREVIEWED review, build and excluded-bug check. Never tests, sends, files or changes ADO.
---

# Workflow /preflight ("chạy preflight")

1. Run `powershell -NoProfile -ExecutionPolicy Bypass -File F:\Claude\knowledge\tools\preflight.ps1` (also runs `manual_kb_sync.sh` and the kb_sync change detection). If it says Codex is still writing, retry after a few minutes.
2. If the output shows UNREVIEWED entries, follow skill `qa-kb-review`.
3. Only if QA testing follows: in the browser read Avatar > About (build drift check; append to `Workspace\QA_Build_Version.md`) and read the excluded bugs' states in ONE ADO call.
4. Report in a short Vietnamese paragraph: build vs last logged, KB changed or not, important new items, decisions needed.

Never test, send, file or change ADO during preflight. No scheduler or hook by the user's choice (2026-10-29).
