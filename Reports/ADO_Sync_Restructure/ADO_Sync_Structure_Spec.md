# Spec: storage layout for F:\360Plus_QA_Knowledge (ADO sync)

Version 1.0 - 2026-11-03. Audience: the tool or agent that syncs Azure DevOps into F:\360Plus_QA_Knowledge.
Goal: same knowledge, with storage that grows with the number of tickets (linear) instead of with tickets x batches (quadratic).

## 1. Current state (measured 2026-11-03, batch 134 done, batch 135 in progress)

| Area | Size | Files | Problem |
|---|---|---|---|
| Sync_State | 3.4 GB | 17,988 | each `batch_NNN\prior_snapshots\` holds a full copy of work_items.jsonl, comments.jsonl, 10_Bug_Regression_Knowledge.md, dependencies.jsonl (1.2 GB in all), and `work_items_before_append.jsonl` / `comments_before_append.jsonl` are two more full copies per batch (1.7 GB) |
| ADO_Raw_Data | 2.9 GB | 1,902 | each `batch_NNN\` holds `latest_work_items.jsonl` (27 MB) + `latest_comments.jsonl` (9 MB), again a full copy; the real delta is `work_items.jsonl` about 0.15 MB |
| *.transfer | 57 MB | 3,671 | 3,605 are byte-identical twins of the `.json` with the same name |
| Root | 9 MB | 707 `.mjs` | one generated script per batch (`batch_NNN_content.mjs`, `validate_batch_NNN.mjs`, ...) |
| ADO_Knowledge | 15 MB | 3,877 | fine in size; `Batch_002..Batch_134` folders are organised by run, not by module |

Unique data: 3,250 work items (`ADO_Raw_Data\work_items.jsonl`, 3,358 lines) + comments = about 39 MB. More than 99 % of the 6.4 GB is duplication.

## 2. Target layout

```
F:\360Plus_QA_Knowledge\
  raw\
    items\<shard>.jsonl          one line per work item revision (append new revs, keep earlier ones); shard = floor(id/1000), e.g. 163.jsonl
    comments\<shard>.jsonl       one line per comment (id, workItemId, rev, date, text); append new or edited only
    index.json                   { "<id>": { "rev": n, "changed": "<ISO>", "type": "...", "shard": "163", "hash": "..." } }
  sync\
    state.json                   { "lastBatch": 135, "watermarkChangedDate": "<ISO>", "lastRunUtc": "<ISO>", "itemCount": n }
    batches\batch_NNN.json       manifest only: ids fetched, rev before/after, counts, errors, duration
    business_rules.jsonl         cumulative, one rule per line, keyed by rule id (upsert)
    workflows.json               cumulative, keyed by sourceId|name (upsert)
    dependencies.jsonl           cumulative (upsert)
    failed_items.json            ids to retry
  knowledge\                     same files and names as ADO_Knowledge today (see section 4)
    00_Master_Index.md
    01_..09_*.md                 module files with "#### <RULE-ID>" blocks (format unchanged)
    10_Bug_Regression_Knowledge.md
    11_Knowledge_Gaps.md
    Sources\<id>.md              one dossier per work item (unchanged)
  reports\Batch_NNN_Execution_Report.md
  backup\                        at most 3 zips: raw + sync + knowledge of the last good runs
  tools\                         one parameterised sync script (+ a validator); no per-batch scripts
```

## 3. Sync rules

1. **Delta only.** WIQL `[System.ChangedDate] > watermarkChangedDate` (minus 5 minutes overlap). Fetch only those ids. Write an item only when `rev` is higher than `index.json`.
2. **No full copies per batch.** Do not write `latest_*.jsonl`, `prior_snapshots` or `*_before_append.jsonl`. Rollback = `backup\` zip (rotate, keep 3).
3. **Atomic writes.** Write `<file>.tmp`, then rename. Delete any `.transfer` / `.tmp` after success; never keep twins.
4. **Scope tiers.**
   - Full (item + comments + dossier + rules): R5.0 and later, and anything changed in the last 24 months.
   - Metadata only (id, type, state, title, parent, dates): older items (KMI, Logistics, AW360 2017-2022). Fetch details on demand.
   - Rules extracted from metadata-only or legacy items carry `"legacy": true` and are written to the module file under a `### Legacy` heading.
5. **Comments.** Only for User Story, Task, Bug. Strip HTML. Store plain text; keep image links, never the image bytes.
6. **Secrets.** Before writing, redact passwords, tokens, keys, cookies and response-link tokens (keep `[REDACTED]`). Same rule for dossiers and knowledge files.
7. **Compression (optional).** `raw\items` and `raw\comments` may be `.jsonl.gz`. If so, keep `index.json` and all of `knowledge\` and `sync\business_rules.jsonl` uncompressed.
8. **Manifest per run.** `sync\batches\batch_NNN.json` + `reports\Batch_NNN_Execution_Report.md`. Increase `lastBatch` only after the knowledge files are written.

## 4. Read contract (consumers in F:\Claude rely on this; do not break it)

| Consumer (F:\Claude\knowledge\tools) | Reads | Must stay |
|---|---|---|
| kb_sync.ps1 | last batch number; 00/10/11 files (timestamps); `Sources\` file count and timestamps | `sync\state.json` `lastBatch` (or the old `Execution_Reports\Batch_NNN_Execution_Report.md` names); file names 00/10/11 |
| build_ado_digest.ps1 | business rules jsonl (fields `id, module, sourceId, condition, expected, restrictions`); workflows (`name, sourceId, module`); `0*.md` module files (`#### ID`, `- Condition:`, `- Expected behavior:`, `- Restrictions:`, `- Source: ... ADO nnnnn`); 10 file (`## ADO nnnnn`, `- Classification:`, `- Source/state:`, `- Reproduction conditions / actual:`); 11 file (`## <X>-GAP-nn`, `Status:`, `Sources:`) | these field names and line formats |
| kb_lookup.ps1 | `Sources\<id>.md`; text search in `0*.md`, `10_*.md`, `11_*.md` | file names |

`sync\workflows.json` must be a flat JSON array of objects (`[{"name":...,"sourceId":...,"module":...}]`), not wrapped in `{"value": [...]}`; `sync\business_rules.jsonl` is one JSON object per line. `sync\state.json` must have an integer `lastBatch`.

The F:\Claude scripts look for the new layout first (`knowledge\`, `sync\`, `reports\`) and fall back to the old one (`ADO_Knowledge\`, `Sync_State\batch_*\`, `Execution_Reports\`), so the move can be done in one run without a coordinated release.

## 5. Migration (one time)

1. Stop scheduled syncs. Let batch 135 finish.
2. Zip a backup of `ADO_Raw_Data\work_items.jsonl`, `ADO_Raw_Data\comments.jsonl`, `Sync_State\*.json*` (root files) and `ADO_Knowledge\` into `backup\`.
3. Build `raw\items`, `raw\comments`, `raw\index.json` from the root `ADO_Raw_Data\work_items.jsonl` / `comments.jsonl` (keep the highest rev per id).
4. Move the cumulative `Sync_State\business_rules.jsonl`, `dependencies.jsonl`, `checkpoint.json`, `failed_items.json` to `sync\`; merge every `Sync_State\batch_*\workflows.json` into `sync\workflows.json`. Write `sync\state.json`.
5. Rename `ADO_Knowledge` to `knowledge`; move `Batch_NNN` folders to `backup\` zip (or delete after the zip). Rename `Execution_Reports` to `reports`.
6. Move the per-batch `.mjs` scripts into `backup\scripts.zip`; keep one script in `tools\`.
7. Validate (section 6). Then delete `Sync_State\batch_*`, `ADO_Raw_Data\batch_*`.
8. Tell the F:\Claude side; it runs `kb_sync.ps1 -Force` and checks the digest totals.

The F:\Claude script `knowledge\tools\ado_store_cleanup.ps1` can do the safe part of steps 6-7 for the old layout (dry run by default). Dry run 2026-11-03 (keeping batches 133-135): 5.61 GB in 4,288 items - prior_snapshots 1.21 GB, latest_*.jsonl 2.78 GB, *_before_append.jsonl 1.72 GB, .transfer twins 31 MB, root .mjs 8.5 MB.

## 6. Validation after each run

- `index.json` count = unique ids in `raw\items`; no id twice.
- Every id in `sync\batches\batch_NNN.json` has the new rev in `raw\items`.
- Rule count in `sync\business_rules.jsonl` >= previous run; no duplicate rule ids.
- `knowledge\Sources` count = dossier count in the report.
- Secret scan finds nothing outside `[REDACTED]`.
- Size check: total size grows by less than 2 x the size of the fetched delta.

## 7. Expected size

About 50-100 MB for today's 3,250 items (uncompressed, without backups); well under 1 GB at 30,000 items. Backups: 3 zips of about 10-20 MB each today.
