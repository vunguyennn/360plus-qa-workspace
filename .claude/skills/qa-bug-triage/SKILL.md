---
name: qa-bug-triage
description: Read-only review and triage of Azure DevOps bugs - match failures or candidate defects to existing Active/Resolved/Closed bugs, review a story's or feature's bug list (state, root-cause groups, duplicates, stale or inaccessible items, missing info), audit bugs we filed against the filing rules, and recommend next action without changing ADO. Use for "review các bug này", "bug triage", "FAIL này đã có bug chưa", "rà soát bug của story/feature", "audit bug Claude đã tạo", "bug nào còn Active", "gom bug trùng". Reviewing bugs is not testing and not filing.
---

# QA Bug Triage (read-only)

Origin: CS-001 (stale states, 4 of 4 "new" failures already existed), `Reports\Operational_Log_Bug_Triage\` (Bug_Triage_Summary.md format), `Reports\Azure_DevOps_Bug_Audit\`, `Reports\Bug_Review_AllRecipients_20261117\`, Mistake_Log 2026-10-29 (bundled audit bug split by the team into 163466/163467/163468). Rules: `qa-core` (reviewing bugs is not testing; no state changes), `azure-devops-bugs`, `token-optimization`.

Pick the mode from the request; if unclear ask once.

## Mode A - match failures/candidates to existing bugs
1. Group the failures by **root symptom** (one symptom = one group; one case can split into two groups, e.g. TB-03).
2. One broad WIQL for the area (keyword OR set + story/feature, all states, `Id > floor`) returning `ID | State | short title`; then one read per matched ID with fields + comments + relations (`qa-azure-bug-filing\references\ado-rest-snippets.md`). Never decide from the title; compare repro steps, expected vs actual and root cause. Old items: `bash knowledge/tools/ado_item_index.sh --grep <kw>` for orientation only, then live ADO.
3. Classify each group:
   - **MATCH_ACTIVE** (New/Active/Committed): reference the ID, no new ticket, exact scenario = SKIPPED_ACTIVE_BUG.
   - **MATCH_RESOLVED**: possible fix not deployed on this build or regression; read the dev comment and build; retest via `qa-resolved-bug-retest`; report against the original.
   - **MATCH_CLOSED**: read the closing comment first (closed as fixed, by design, or requirement changed). Same symptom again = regression, comment on the original (CS-024).
   - **NEW_CANDIDATE**: no match after the second search; write Steps/Actual/Expected, mark "not filed"; file only when the user asks (`qa-azure-bug-filing`, split by symptom and channel).
   - **NEEDS_BA**: no written rule; **NON_BUG** or **RETRACTED** (test error, my interaction: say so everywhere it was reported).
4. Search once more right before any filing (CS-016: tickets change during the day).

## Mode B - review a story's / feature's bug list
1. Inventory all linked and keyword-matched bugs (children of the story, Related, bugs with the feature in the title): `ID | Type | State | Reason | Priority/Severity | Iteration | Created | Changed | title`. Accessibility: if a batch read fails on one ID (TF401232) fetch item by item and list the inaccessible ID.
2. Cluster by root cause and by surface (impacted-areas map); mark duplicates/near-duplicates, bugs that bundle several symptoms, bugs with no repro/expected/evidence, stale Active bugs (old Changed date, build older than current), Resolved waiting for retest (count and IDs), Closed with a closing reason that conflicts with the current requirement.
3. Cross-check with our knowledge only by lookup (`kb_find.sh`, `kb_lookup.ps1 <id>` head); knowledge states carry their VERIFIED-ADO date, the live read wins.
4. Report: counts by state, cluster table, retest queue, gaps (missing info, duplicates), recommendation per cluster. Recommendations only; never edit, merge, link, re-prioritize or re-state tickets.

## Mode C - audit bugs we filed against the rules
1. Identify them (Created By / tag `Vu Nguyen` / our reports in `Reports\`), then per bug check: title `Area > Feature > Problem`, State New, assignee, tag (no `AI_QA`), parent story, related task, Found In = a real build, Repro Steps order (Steps / Actual measured / Expected source / Environment with full QA URL, actual account, build, browser / Evidence), inline images uploaded (each `<img>` HTTP 200, annotated copy), no credentials, no Credentials line, no `F:\Claude\Account`, one root symptom.
2. Table `Bug | check columns | Needs update`; fix only when the user asks, via `qa-azure-bug-filing` (preserve content, add only what is missing, verify after save).

## Always
- States are as of the read time: write the time. Quote counts only from the saved report.
- Ticket text with plaintext credentials/tokens: never copy it into reports; tell the user the IDs so they can remove it.
- Save `Reports\Bug_Triage_<scope>_<yyyymmdd>.md` (summary: reviewed, matched per class, new candidates, needs BA, non-bugs, retracted, bugs opened vs only seen in a list) and, for lists over ~15 items, the xlsx via `qa-report-generator`. Commit and push.
- Not done in this skill: testing, filing, comments, state changes, closing tasks.
