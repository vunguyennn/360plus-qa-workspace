# Case Study - Using F:\360Plus_QA_Knowledge (CS-015)

## What it is
Machine-extracted knowledge from Azure DevOps (project 360 Aware Web Project), batches 002-036, synced 2026-10-29: 881 work-item dossiers, 441 rules, 94 workflows, 372 bug records, 358 proposed regression checks, 270 gaps. Evidence is documented intent and historical reports only: no tests executed; Closed/Resolved does not prove a fix; mojibake in some text ("360Â°").

## Layout (do not list the whole folder, 3312 files)
- `ADO_Knowledge\00_Master_Index.md` then ONE module `01..09_*.md`; `10_Bug_Regression_Knowledge.md` (337 KB) and `11_Knowledge_Gaps.md` (189 KB) are grep-only.
- `ADO_Knowledge\Sources\<id>.md` = one dossier per work item (description, repro, AC, comments).
- `ADO_Raw_Data` (330 MB JSON), `Sync_State` (sync internals), `Execution_Reports` (per batch counts) and the `.mjs` scripts are not for QA lookup.

## How to use
Grep an ID or keyword in the matching module, open `Sources\<id>.md`, cite the ADO ID. Use it for rules, history and proposed regression checks; never as the sole basis for PASS/FAIL. Written requirement/task/AC outranks it, and the live ADO state must be re-read.

## Known limits
Inventory is keyword/type WIQL only (GAP-01); metadata for 163339 and ID 141480 missing; rules can be stale or conflicting (`Needs clarification`).

## Permanent Rule
`knowledge\INDEX.md` row "Reference knowledge from ADO".

## Confidence
Verified for the structure (read 2026-10-29); content accuracy not verified.
