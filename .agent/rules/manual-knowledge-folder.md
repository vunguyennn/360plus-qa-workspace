---
trigger: always_on
description: Rule — Manual knowledge folder `F:\Test Case Knowledge` (always on)
---

# Rule — Manual knowledge folder `F:\Test Case Knowledge` (always on)

The user adds files here by hand (tester checklists, open-question answers, requirement text). It is a SOURCE, never read whole.
- Detect changes only: `bash knowledge/tools/manual_kb_sync.sh` (md5 per file; prints NEW/CHANGED/REMOVED names, extracts text of changed docx/txt/md into `knowledge/Manual_Knowledge/src/`). `--check` detects without extracting. preflight runs it.
- Read ONLY the listed changed `src/*.txt`; fold them into the matching note (or create one) with SOURCE label and file date, add an INDEX row, run `kb_find.sh --build`, commit + push the batch.
- Answering questions: use the notes (`Broadcast_Manual_Decisions.md`, `Favorites_SmartSearch_Manual_Notes.md`, `Project_Tabs_Manual_Test_Knowledge.md`) via `kb_find.sh <kw>` / `--body <kw>` (searches src too), then `sed -n` the hit. Never open the docx or re-read unchanged files; docx images are not extracted (open the docx only if the user asks about a screenshot).
- Publishing our workbook into the folder (R5.0 overwrite after a finished batch): only with `knowledge/tools/publish_tc_r50.ps1` (existing `*R5.0*.xlsx` only, refuses when the user edited the target since the last sync, MD5-verified copy, backup in `Workspace\Backup\R50`, sync + commit + push of the state).
- Newest file wins when versions conflict (e.g. Open Questions v1..v5, Task 161040 "final" text); state the conflict. The two SpecPack .md copies equal `Reports\SpecPacks\`; do not duplicate.
