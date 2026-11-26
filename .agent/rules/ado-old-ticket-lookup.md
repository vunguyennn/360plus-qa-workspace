---
trigger: always_on
description: Rule — Old ADO ticket lookup (summary; always on)
---

# Rule — Old ADO ticket lookup (summary; always on)

**Trigger:** the user asks about an old/historical ADO item (oldest, newest, by type/state/date/title, "what is bug N", "when was X created") without needing live state.
- Do NOT grep or read `F:\360Plus_QA_Knowledge` or `ADO_Digest\*`. Use the one-line-per-item index: `bash knowledge/tools/ado_item_index.sh [--type Bug|"User Story"|Task|Epic|Feature] [--state S] [--oldest N | --newest N] [--id N] [--grep text]` (21,226 items, ~1 s). Load skill `qa-ado-old-ticket-lookup` for details.
- Answer from the index row; open the dossier (`kb_lookup.ps1 <id>`, head only) only if the user needs content. Index state is as of the last sync: say so, and re-read ADO live before filing, retesting or judging current state.
- Never answer "oldest/newest" from memory or from partial greps (an earlier answer was wrong that way). Rebuild with `--build` (about 4 min) after `kb_sync.ps1` brings new items.
