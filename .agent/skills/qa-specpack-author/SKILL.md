---
name: qa-specpack-author
description: Build a 360 Plus Spec Pack for one function or screen (for example Workspace Settings > General > Alerts) so test cases can later give full coverage - ADO baseline (story, tasks, bugs), read-only UI probe with data-testid and behaviors, CRUD matrix with real Save cases, impacted-areas table (every surface that shows or consumes the function), open questions, known bugs, test-case candidates. Use for "lấy spec pack cho <màn hình/chức năng>", "spec pack để viết test case full coverage", "impacted areas của ...", "tạo spec pack".
---

# QA Spec Pack Author (ADO + UI probe + CRUD + impacted areas)

Output: `Reports\SpecPacks\<Feature>_SpecPack.md` from `_TEMPLATE_SpecPack.md` (template v2, tags `[UI <build>]` `[REQ ADO nnn]` `[GUESS]`). Reference run: `Reports\SpecPacks\Alerts_Settings_SpecPack.md` (Settings > General > Alerts, build 5.0.0.1215). The pack is for writing test cases next (skill `qa-testcase-author`); a Spec Pack request means build the pack, not write test cases and not file bugs.
Project rules apply: qa-core, impacted-areas, default-values-fresh-item, blank-workspace, browser-execution, test-data-safety, token-optimization, specpack-findings-vs-knowledge, kb-cheap-lookup, commit cadence.

## Non-negotiables
1. **CRUD is complete or explicitly justified (user rule 2026-11-26).** If the function allows Create, Read, Update or Delete, the pack has a CRUD matrix (section 3B of the template) and the candidate list has real **Save** cases for each operation, with reload, reopen and downstream-surface checks. Cancel-only coverage is a defect of the pack. A singleton setting maps CRUD like this: Create = first enable plus Save, Update = change value plus Save, Delete = disable plus Save, Read = view and all downstream surfaces. List the failure path too (Save error, validation, server limit).
2. **Impacted areas for every pack** (rule impacted-areas): one row per surface that shows or consumes the function (config screen, lists, filters, detail pages, Home widgets, Activity, Smart Search, export, emails/SMS/push, Security Roles, Dashboards, Audit, localization, workspace types, role permission). Each row says what it shows, probe status (probed with build, or NOT PROBED with the reason), related bugs and the test-case group.
3. Never invent: unknown behavior = `[GUESS]` plus an Open question; `NOT PROBED` with a reason is allowed, silent gaps are not. Source priority: requirement/AC > ADO comments > build behavior. Observed is not BA-approved.
4. Defaults come from a fresh or untouched item (rule default-values-fresh-item, workspace https://vublankv40.360awareqa.com/ via rule blank-workspace). A value read in the shared QA workspace is "team-set value", not the factory default; say so.
5. No credentials, tokens, cookies, response links or `Account\` text in the pack. Never type passwords; if a sign-in page shows, stop that environment, note it, ask the user to sign in.

## Steps
1. **Scope** (one line): feature path, workspace types, what is out of scope. Ask once only if the feature name is ambiguous.
2. **Knowledge lookup, cheap**: `bash knowledge/tools/kb_find.sh "<kw>"` then `--body "<kw>"`; impacted-areas map row (`kb_find.sh --body "<function>"`, `sed -n` the section); `Settings_Dependency_Map.md` grep. Never bulk-read.
3. **ADO baseline**: `bash knowledge/tools/ado_item_index.sh --grep "<kw>"` (several keywords, `awk -F'\t' '$1>NNNNNN'` to drop old ids), then `powershell -NoProfile -File knowledge/tools/kb_lookup.ps1 <id>` for the story, its tasks and each bug (head only). Collect: requirements R, UI/UX text, comments that decide behavior, child bug list with state. Index state is as of the last sync: say so, re-read live before any filing or exclusion.
4. **Build**: read Avatar > About (user menu > About, dialog text), append to `Workspace\QA_Build_Version.md`.
5. **UI probe, read-only** (the browser tool (Antigravity browser, see rule 00-antigravity-tool-mapping), one ToolSearch, `tabs_context_mcp createIfEmpty`, close tabs you opened):
   - Inventory by JS: every control with `data-testid`, type, required, maxlength, disabled, default, visible-when. Output filter blocks `= ? &` in text: build strings with `:` and `,`, avoid printing URLs.
   - i18n strings: `fetch('/assets/i18n/<module>/<sub>/en.json')` gives exact labels, messages and hidden keys (static asset, read-only).
   - Local-only behavior without saving: toggle, clear, whitespace, 1/50/51/255/256 characters, special and Unicode characters, Cancel, open another panel while dirty, leave the page while dirty (unsaved-changes guard), reload. Then confirm the saved value is unchanged.
   - Downstream surfaces: open each impacted surface and read it (list, filter panel, detail toolbar, dialogs up to Cancel, Home widget, role editor, export menu). Never Submit/Save on shared data in this step.
   - Navigate with in-app menus; direct deep links can return 403 on QA (seen 2026-11-26) and the SPA first shows raw i18n keys until loaded, so wait.
6. **Save/CRUD probe** (needed for full coverage): Save changes shared data, so get a go-ahead or use the blank workspace. Record original values first, run Create/Update/Delete/failure paths, check every downstream surface, **restore the originals and re-read them** (rule `settings-probe-restore`), log in `Workspace\Test_Data_Ledger.md`. If not yet allowed, the CRUD matrix keeps those rows `NOT PROBED` and the final answer asks for the go-ahead or the blank-workspace sign-in.
7. **Write the pack** from the template: header, 1 requirements, 2 UI inventory, 2B impacted areas, 3 behavior, 3B CRUD matrix, 4 rules, 5 layout (measured only), 6 open questions (every [GUESS] has one), 7 known bugs (state and check date), 8 coverage checklist, 9 test-case candidates grouped by impacted area, 10 QA knowledge (K1-K7), appendix P with probe results and anchors, Knowledge delta (CONFIRMS / NEW / DIFFERS).
8. **Check** with `Reports\SpecPacks\_REVIEW_CHECKLIST.md` Part 1: tags on every row, cited ADO ids exist, Open question per guess, no credentials, CRUD matrix present, every impacted surface has a probe status.
9. **Knowledge**: fold NEW/DIFFERS into the module note and maps (rule specpack-findings-vs-knowledge), run `kb_find.sh --build`, commit and push the batch, stage only its files.
10. **Reply in Vietnamese, result first**: pack path, counts (requirements, UI rows, surfaces probed vs NOT PROBED, bugs, open questions, candidates), what was changed in the environment (nothing, or restored values), what needs the user (sign-in to blank workspace, Save go-ahead, BA answers).

## Pitfalls
- Reading a value on the shared workspace as the default.
- Listing only the config screen: the original story produced bugs in 10+ surfaces (CS-017).
- Writing Cancel and no-Save cases (user correction 2026-11-26).
- Treating a Closed bug as proof of the current build; re-read live.
- Forgetting to restore a setting changed for a probe.
