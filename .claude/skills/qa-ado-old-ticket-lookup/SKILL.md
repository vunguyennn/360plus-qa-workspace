---
name: qa-ado-old-ticket-lookup
description: Cheap lookup of old or historical Azure DevOps work items (bug, task, user story, epic, feature) from the local one-line-per-item index - oldest/newest by type, filter by state, find by ID or title keyword - without searching the 21k dossiers. Use when the user asks for the oldest/earliest/newest ticket, "bug/task/story cũ nhất", what an old ID is, or lists of old items by type/state/date.
---

# Old ADO ticket lookup (token-cheap)

Index: `knowledge\ADO_Digest\Items_Index.tsv` (id, type, state, created, changed, title; about 55,000 items, grows with each sync). Tool: `bash knowledge/tools/ado_item_index.sh`.

| Need | Command |
|---|---|
| Oldest N of a type | `--type Bug --oldest 5` (types: Bug, "User Story", Task, Epic, Feature) |
| Newest N | `--type Task --newest 5` |
| One ID | `--id 101658` |
| Keyword in title/state | `--grep "timezone" --type Bug --state Active` (output capped at 40 rows) |
| Rebuild | `--build` (~4 min; run after `kb_sync.ps1` pulled new items, then commit the TSV) |

Steps: 1) run the query; 2) answer with ID, type, state, created date, title (result first, Vietnamese, short); 3) only if content is needed, `kb_lookup.ps1 <id>` and read the head of the dossier; 4) say the state is as of the last sync; re-read ADO live before any decision (filing, retest, closure). Closed is not proof of a fix.

Do not: grep the whole ADO folder, read Bugs_Index.md/Changelog for "oldest", or answer from memory.
