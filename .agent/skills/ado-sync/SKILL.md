---
name: ado-sync
description: Run the ADO knowledge sync for F:\360Plus_QA_Knowledge yourself (the job Codex does) through the signed-in ADO tab in the browser tool (Antigravity browser, see rule 00-antigravity-tool-mapping) with read-only REST - normal batch of newest changed items, BACKFILL batches, raw ingest, dossiers/bug blocks/rules, secret redaction, digest sync and review. Use when the user says "thay việc codex", "lấy batch", "chạy sync ADO", "backfill", or when no ADO MCP is available and the knowledge store must be refreshed.
---

# ADO sync without MCP (the browser tool (Antigravity browser, see rule 00-antigravity-tool-mapping), read-only REST)

Store: `F:\360Plus_QA_Knowledge` (rules: `Sync_State\README_Resume.md`, `STORAGE_SPEC.md`). Scripts: `F:\360Plus_QA_Knowledge\tools\`. Browser helpers: `references\browser_snippets.js`. Scratch files go to the session scratchpad, never Downloads.

## Preconditions (once per session)
1. Load the Chrome tools in one ToolSearch; `tabs_context_mcp`; use the ADO tab (`appvity.visualstudio.com/360 Aware Web Project`) or open one. Signed in = a WIQL call returns 200.
2. Paste `references\browser_snippets.js` (defines `_meta` and `_bf2`). Every call returns 'started'; poll `String(window._st)`.
3. Downloads need "allow multiple downloads" for the ADO site (ask the user once if a file does not appear).
4. Read `checkpoint.json` `lastCompletedBatch`; the next batch is +1. If Codex is still running (files written < 3 min ago), stop and ask.

## A. Normal batch (newest changed/new items)
1. `_meta(0, 3, 'ado_meta.json')` (widen to 14 / 60 / 180 days only if fewer than N candidates). Move the file to the scratchpad.
2. `node tools\select_ids.mjs changed <meta.json> 25` -> ids (last line). None -> write one line in `Resume_History.md`, stop.
3. `_bf2([ids], 'ado_batchNNN.json')`, poll, move the file to the scratchpad.
4. `node tools\ingest_batch.mjs NNN <file>` (backup zip, append raw, batch folder, checkpoint + watermark, history, STATE, link-token redaction).

## B. BACKFILL batch (only when the user asks)
1. `node tools\select_ids.mjs backfill 100` (full tier = ChangedDate since 2024-11-10; older items are metadata-only per STORAGE_SPEC).
2. `_bf2(...)`, then `BACKFILL=1 node tools\ingest_batch.mjs NNN <file>` (watermark unchanged; `legacy` for items created before 2025).
3. Repeat only as many batches as the user asked.

## C. Knowledge (after a run of batches)
1. `node tools\build_knowledge.mjs <from> <to>`: dossiers `Sources\<id>.md`, bug blocks in `10_Bug_Regression_Knowledge.md`, `## Sync batch NNN` index per module.
2. Rules only for normal batches and only for items with an explicit Expected result / AC: write a JSON list `{sourceId, module, condition, expected, restriction, confidence}` and run `node tools\add_rules.mjs <rules.json>`. Restriction must say the state and "runtime unverified". Never invent rules for backfill items.
3. `node tools\redact_all.mjs` (login pairs, password values, link tokens; `--dry` first is cheap). Tickets contain real credentials.
4. `Execution_Reports\Batch_NNN_Execution_Report.md` per batch (the digest reads the last batch number from these names).

## D. Digest and review (F:\Claude)
`knowledge\tools\kb_sync.ps1 -Force` -> skill `qa-kb-review` (newest UNREVIEWED entry; Defect_Patterns, watchlist, Learned_Summary) -> `kb_sync.ps1 -MarkReviewed`.

## Pitfalls (seen 2026-11-10)
- CDP times out after 45 s: never await a long fetch in javascript_tool; use the background helpers. A frozen tab after 2 tries -> stop and ask the user (qa-chrome-troubleshooting).
- WIQL `$top` with a date window returns only the newest rows; page by day (`_meta`) instead of widening.
- `node -e` inside bash turned `\b` into a backspace and silently broke a regex: put code in files.
- localhost fetch from the ADO page is blocked; downloads are the only data path.
- Do not print tool output containing `=`/`?`/`&` (blocked); return counts.
- Codex may run the same store: the ingest script refuses when the checkpoint is not the previous batch.
