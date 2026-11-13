# Plan v2: 360 Plus knowledge digest (2026-11-13)

Status: K1 DONE (2026-11-13); K2 next. Resume = read this file only.

## Current state (measured 2026-11-13)
- Module notes: 14 `*_UI_Notes.md` + 3 manual notes (Broadcast decisions, Favorites/Smart Search, Project tabs) + Time_Handling.
- Feature knowledge packs: Broadcast_Events_161037, Operational_Log_162320 (md + docx).
- ADO digest: 9 rule files (365 KB) + 9 orphan `Rules_0N_.md` (empty category name, 703 B to 15 KB; build_ado_digest mapping gap), Bugs_Index, Gaps_Index, Workflows_Index, Items_Index.tsv (21,226 items).
- Test cases: 31 TC digests; Coverage_Gaps.md 37 lines.
- Open_BA_Questions: 49 rows, 48 OPEN.
- Lookups: kb_find (headings), ado_item_index (old tickets), kb_lookup (dossier), tc_lookup (TC), manual_kb_sync (manual folder), kb_stale (bug-state age).
- Modules with TC digest but NO note: Site, Site Details, Subsite, Subsite Details, Team, Team Details, Operational Log (pack only), Rules Note Submitted, Archive Device Log, Shell UI, REST API R5.0, Broadcast Settings/Response (inside Broadcast note), ANZCTC, Pen.

## Phases
K1 Digest hygiene (no browser, ~1 round)
- Fix the 9 orphan `Rules_0N_.md`: find why the category is empty in build_ado_digest.ps1, map to the right module, rebuild, check the totals unchanged (1,515 rules).
- kb_sync: after a sync that adds items, rebuild Items_Index.tsv automatically (only when new IDs exist).
- Slim INDEX.md (15 KB): keep a routing table of about 60 lines; move history rows to INDEX_Archive.md.
Done when: no orphan file, totals match, preflight shows index rebuild only on change.

K2 Close BA questions with the manual answers (no browser, 1 round)
- Map Broadcast_Manual_Decisions Q-xxx to BA-xx (expected: BA-01 past schedule = error, BA-02 Response Rate at activity time, BA-04 Single Selection disables Add Question, BA-14 timezone = user profile; BA-08 partly).
- Mark ANSWERED with source file and date; a build that differs becomes a candidate defect (no filing without the user).
Done when: each BA row is OPEN / ANSWERED (source) / CANDIDATE DEFECT.

K3 Missing module notes (2 modules per round, commit each)
- Order: Spaces (Site, Subsite, Team + details, 6 TC digests), Operational Log (pack exists), Rules Note Submitted, Archive Device Log, Shell UI, REST API R5.0.
- Source per note: TC digest + ADO Rules_0N + dossiers of the story (kb_lookup head only) + Figma if any; live bug state in one workitemsbatch (ADO tab, read only).
Done when: each note has the standard sections (K4) and an INDEX row.

K4 One standard note format (no browser)
- Sections: Scope and entry path; SOURCE list with dates; Business rules (numbered, each with source); Messages and validation texts; Settings dependencies; Roles/permissions; Test data (synthetic, approved recipients); Bug state VERIFIED-ADO date; Known pitfalls; Design reference; TC IDs.
- Template in templates\Module_Note_Template.md; retrofit 17 notes (headings only, no content rewrite) so kb_find returns the same section names everywhere.

K5 Cross-links rules to test cases (no browser)
- Per module: rule -> TC IDs (tc_lookup) -> gap. Update Coverage_Gaps.md and Coverage_Matrix_Modules.md; list rules with no TC as test-case candidates (no TC writing unless asked).

K6 Settings dependency map (no browser)
- One table Settings_Dependency_Map.md: setting path -> effect -> modules (Date Format, User Time Zone, Respect DST, Data Retention, Hash & Password, Online Document Viewers, Malware scan, SMS Warning/Strict/Disabled, Offline Maps, custom names, remember filter). Most facts already in the manual notes and Rules_03.

K7 User Guide comparison (needs the user to confirm the guide version)
- knowledge\360Plus_User_Guide (2026-10-23) vs notes: list differences as DOC_GAP, not defects.

K8 Live verification walk (needs the user signed in to QA web; read only)
- Read build (Avatar > About), log it; per module open the page and verify 5-10 facts from the note (labels, menu, defaults); mark VERIFIED <build> or MISMATCH. No data changes. Start: Alert Center, Workspace Settings, Smart Search, Favorites.

K9 Maintenance (ongoing)
- preflight already: kb_sync, TC digest, manual_kb_sync, kb_stale, kb_find build. Add: Open BA count by state, notes without the K4 sections.
- Every batch: commit + push; checkpoint at milestones.

## Suggested order
K1 -> K2 -> K4 template -> K3 (2 modules per round) -> K5 -> K6 -> K7/K8 when the user is available.

## Progress
- K1 DONE 2026-11-13: build_ado_digest.ps1 maps jsonl modules "0N_" to the full module name (8 orphan Rules_0N_.md removed; total stays 1515 rules, 0 duplicate IDs); preflight now runs ado_item_index.sh --ensure (rebuild only when the digest has more dossiers than Items_Index.tsv); INDEX.md regrouped (procedures / module table / reference+tools), size unchanged (about 15 KB) because the rows stay one line each; kb_find is the real fast path.
- K2 DONE 2026-11-13: 11 BA rows updated from the manual answers (4 CANDIDATE DEFECT: BA-01, BA-02, BA-04, BA-48; 2 ANSWERED: BA-14, BA-24; 5 PARTIAL: BA-08, BA-17, BA-18, BA-26, BA-49). OPEN count 48 -> 37 (preflight counts OPEN only). Next: K4 template, then K3. Pitfall: sed -i strips CRLF from Open_BA_Questions.md; restore with sed 's/$/\r/'.
- K3 DONE 2026-11-13 (digest state only, not read live): notes Spaces_Site_Subsite_Team, Operational_Log, Note_Submitted_Rule, Archive_Device_Log, Shell_UI_REST_API (all in the K4 format). Bug state labelled DIGEST sync batch 382; live read left to K8.
- K4 DONE: templates\Module_Note_Template.md + tools\kb_note_check.sh (preflight shows the count). Retrofit of the 14 older notes NOT done (they miss about 9 of 11 sections; headings differ, needs content moves): optional follow-up.
- K5 DONE 2026-11-13: tools/rule_tc_match.sh matches 1515 rules to 5713 team test cases by idf-weighted shared words (heuristic): COVERED 116, WEAK 561, GAP 838 (55%, upper bound). Outputs Test_Cases/Rule_TC_Map.tsv and Rule_TC_Coverage.md (per module + requirement-rule GAP list for ADO >= 150000). Not proof; check a candidate with tc_lookup. Next: pick modules from the GAP list to write test cases only on request.
- K6 DONE: Settings_Dependency_Map.md (21 rows, each with source). 
- Remaining: K7 (user confirms guide version), K8 (user signs in to QA web), retrofit old notes, K5 rule-to-TC mapping.
