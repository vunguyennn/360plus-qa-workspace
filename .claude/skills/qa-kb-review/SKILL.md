---
name: qa-kb-review
description: Review daily updates of the ADO knowledge folder F:\360Plus_QA_Knowledge (written by Codex) and fold them into F:\Claude\knowledge - read the digest changelog, check watched bugs, update rules/gaps/coverage notes, mark reviewed. Use when preflight reports UNREVIEWED entries, when the user says the ADO knowledge folder was updated, or before planning regression from ADO history.
---

# QA Knowledge Review (ADO digest refresh)

Flow (token-cheap: never read the whole source folder):
1. **Detect/sync** - `knowledge\tools\preflight.ps1` runs `kb_sync.ps1 -Check`; if the source changed it rebuilds `knowledge\ADO_Digest\` and prepends an entry to `ADO_Digest\Changelog.md` marked `(UNREVIEWED)`. Manual: `kb_sync.ps1` (or `-Force`).
2. **Read only the newest UNREVIEWED entry** (first 40 lines of `Changelog.md`). Start with **Affected notes**: these are our `knowledge\*.md` files that cite an ID whose source changed. Re-check only those files, not the whole knowledge folder. Then read the watchlist (only changed items are listed), bug state and text changes, new bugs/rules/gaps, and dossiers whose content changed. Dossier changes are hash-confirmed (`ADO_Digest\.dossier_hash.json`), so a rewrite with no content change is not listed. Entries marked `(auto-reviewed: no content delta)` need nothing. Read older entries only if several are UNREVIEWED.
3. **Triage**
   - Watchlist bug changed state, or new bug in a module we test: re-read the live ADO item (one `workitemsbatch`, `references\ado-rest-snippets.md` of qa-azure-bug-filing); update `Coverage_Matrix_*`, `Open_BA_Questions.md`, `Decisions.md` if it answers a question.
   - New/changed rules in the module of the current task: open the one line with `kb_lookup.ps1 <id>` (dossier) and compare to `Audit_Log_Format.md` / Broadcast notes; fix our notes.
   - New gaps: add only those that affect planned tests to `Open_BA_Questions.md` (BA-nn, OPEN); leave the rest in `Gaps_Index.md`.
   - New defect patterns (several bugs in one area): add a row/count to `Defect_Patterns.md`.
4. **Record** 3 to 6 lines under "Update log" at the end of `ADO_Digest\Learned_Summary.md` (date, batch, what changed, what we changed).
5. **Close** - `kb_sync.ps1 -MarkReviewed`. If it was a baseline entry, just mark it.

Rules: the digest is reference only (no tests executed; Closed is not proof of a fix; written requirement/AC > ADO comments > build behavior). Never turn a historical bug into a requirement. Duplicate search before filing must use LIVE ADO plus `Bugs_Index.md` (new bugs appear daily; CS-016). Do not edit `F:\360Plus_QA_Knowledge` (Codex owns it). Counts: Master Index says 466 rules, the digest has 444 unique `####` IDs (different counting); trust the digest for lookup, the Master Index for totals.

Scheduling (optional, user decides): Windows Task Scheduler can run `powershell -NoProfile -ExecutionPolicy Bypass -File F:\Claude\knowledge\tools\kb_sync.ps1 -Quiet` daily after the Codex run so the changelog is ready when a session starts; the script waits if the source was written less than 3 minutes ago.
