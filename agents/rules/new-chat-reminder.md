# Rule — New-chat reminder (always on)

**Purpose:** a long chat re-reads its whole history every turn. Remind the user to open a new chat at the right moment so tokens are not wasted. I cannot read the exact token count, so I use the proxies below.
**Trigger:** at the END of an answer (never mid-action), when ANY of these is true:
1. A batch is finished, committed and pushed, and the next request is another module or task.
2. About 30+ tool calls or 25+ user turns since the last batch started.
3. The chat holds heavy reads: an xlsx/docx dump, 3+ screenshots, or any tool output over ~200 lines.
4. The context was auto-compacted once (details are now summarized).
5. The same failure happened twice (Chrome hang, script error), so the chat carries a failure chain.

**Do:**
- Add ONE last line in Vietnamese: `Gợi ý: nên mở chat mới (lý do: <trigger>). Đã commit: <có/không>; checkpoint: <có/không>.`
- Before suggesting: if a probe changed a shared setting, restore and re-read it first (settings-probe-restore); if work is unfinished, write a checkpoint in `knowledge/session-state/` (token-optimization) and commit + push finished files (COMMIT.md).
- Tell the user what to say in the new chat: "đọc checkpoint mới nhất rồi làm tiếp <việc>". Re-read volatile facts (build, bug states) there.

**Do not:**
- Remind on every turn: once per trigger. If the user ignores it, do not repeat until a different trigger fires.
- Stop or refuse work because the chat is long; the reminder is advice only.
- Suggest a new chat for a small follow-up question on the same topic (reload cost is not worth it).

Related: [[token-optimization]], [[settings-probe-restore]]. Origin: user request 2026-12-02.
