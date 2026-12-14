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

## QA Runner coordination: after the new-chat suggestion, the session ENDS (Vu 2026-12-14)
**Trigger:** the QA Runner coordinator chat (Codex a1..a5 / agy / Sonnet helper runs) has written the line `Gợi ý: nên mở chat mới (...)`.
- That chat does not continue the work and does not hand it to a nested chat (no `start_session`, no `hand_off_to_session`, no linked/forked session, no loop or scheduled wake-up). Vu opens the new chat himself.
- Steps in that chat, then stop: (1) let the runs that are already going finish (wait with the background `runner_wait` or a `run.log` end check, no new launches); (2) process the finished results (merge, full test suite, commit + push); (3) write the checkpoint in `knowledge/session-state/` (state, the finished-run dirs still unmerged, the failed ports, next actions), commit + push; (4) final answer = result, what was merged, and the one line: `Chat mới nói: "đọc checkpoint mới nhất rồi làm tiếp điều phối QA Runner".` Then end the turn; no further tool calls, no new runs.
- Say "checkpoint: chưa" in the suggestion only while runs are still going; the checkpoint is written when they finish, and that is the last action of the chat.
- The new chat reads the latest `QA_RUNNER_CHECKPOINT_*` and resumes; it also checks `list_sessions` first so two coordinators never run at once.
Related: [[handoff-on-long-chat]].
