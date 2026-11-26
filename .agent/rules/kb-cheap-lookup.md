---
trigger: always_on
description: Rule — Cheap knowledge lookup (always on)
---

# Rule — Cheap knowledge lookup (always on)

**Trigger:** any question about what our knowledge/reports/notes say (rules, past findings, module behaviour, decisions, a past report).
1. `bash knowledge/tools/kb_find.sh <keyword>`: heading hits as file, line, title (index `knowledge/KB_Headings.tsv`, ~1,400 headings over knowledge, Reports, Workspace, .claude).
2. Not found by heading: `kb_find.sh --body <keyword>` (files with hit counts, top 12).
3. Read only the hit section: `sed -n '<line>,<line+40>p' <file>`. Never read whole notes, Reports folders or INDEX.md end to end.
4. Other stores keep their own lookups: ADO old tickets `ado_item_index.sh` (rule ado-old-ticket-lookup), ADO dossiers `kb_lookup.ps1`, team test cases `tc_lookup.ps1`.
5. After adding or renaming notes: `kb_find.sh --build` (about 2 s) and commit `KB_Headings.tsv` with the batch.
Bug states in notes are as of their VERIFIED-ADO date; re-read ADO live before acting.
