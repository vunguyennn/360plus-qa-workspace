---
trigger: always_on
description: Rule — Token Optimization (always on)
---

# Rule — Token Optimization (always on)

Same coverage and accuracy with less context. Never reduce coverage, verification or evidence quality to save tokens.

- Read each story/task/bug/requirement once; keep a 10-20 line session summary (requirements, bug IDs+states with time, build, tab IDs); re-read only volatile facts (bug state before filing, build).
- One ADO call per item with all fields; one broad WIQL (keyword OR set, `Id > floor`) returning ID|State|short title. Extract DOCX text once to scratchpad and grep.
- Load only the matching skill/INDEX entry; do not bulk-read rules, case studies, reports or requirements.
- Batch by page/dialog; `browser_batch` for 3+ known steps; one JS call that acts and returns a verdict. Prefer `find` ref + `left_click ref` over coordinates; one `tabs_context_mcp` per session.
- Screenshots only for failures, measured layout, final proof (scale 0.5-0.6); prefer DOM text/counts. Pre-clean outputs of `= ? &` and URLs (else BLOCKED); slice text (~800 chars).
- Long tasks: compact checkpoint (`knowledge/session-state/README.md`) at milestones; after compaction read the latest checkpoint, re-verify volatile facts, resume at "Next action".
- Record results once in JSON, generate xlsx+md in one run (qa-report-generator).
- Retry only with new information; 2 identical failures = stop, diagnose (qa-chrome-troubleshooting) or ask.
- Final answer: result first, counts, file paths, open items. No intermediate reports/copies of requirements.
