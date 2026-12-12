# Handoff — QA Runner Guided Steps (Rules + Manage Devices) — 2026-12-12 15:20 ICT

Start the new chat with: "đọc QA_RUNNER_HANDOFF_2026-12-12.md rồi làm tiếp". Then read `QA_RUNNER_SHARED_RULES_2026-12-12.md` only for its probe tables.

## State
- HEAD `ba14949` pushed (main). Extension 0.6.7 loaded from `F:\Claude\Tools\QAChromeExtension` (Vu reloaded it). Local regression 31/31 (`phase1.test.cjs` + `catalog_index.test.cjs`, run with `node --test --test-isolation=none --test-timeout=15000 <files>`). QA build 5.1.0.1294 (Avatar > About), Chrome tab 1291920359 left on project 16681 Rules with Runner run 004 at step 5/7 (draft empty, no verdict saved).
- Commits this session: `7b75ec0` Camera arrow in top layer; `46e73c8` case 035 auto-advance; `c1a4a4c` Chrome lane in codex/agy rules; `ba14949` catalog (index.json, Rules workbook), shared Rules + Alert Center + Notes guidance (hints 57/100 steps), popup import preview, vi strings, catalog_index tests.
- CAUTION: `ba14949` also swept in about 145 lines of other sessions' pending notes in `Workspace/QA_Build_Version.md` (I staged the whole file). No credentials; tell Vu.

## Verified live (Chrome, build 5.1.0.1294)
- Manage Devices 035 from Available workbooks: New Device → Camera menu → Stream Source Type, arrow above the New Camera dialog, no Next pressed, closed with Cancel.
- Rules 004 started from the catalog (no import): step 2 ring on the project search box (workspace has no AI_QA_TEST project, so no unique project cell); step 3 ring exactly on the icon-only New Rule button; step 4 ring identical to the Name input rect; step 5 ring on the wizard Details Next; after Next the Trigger tab shows Note Submitted disabled (project 16681 already has that rule) and the Runner correctly shows no arrow. Wizard cancelled, `AI_QA_TEST_NS_PROBE` not saved.

## Not verified live
- Popup import preview ("Guided Steps: n, m" per case) — popup cannot be opened by Claude in Chrome; local test only. Ask Vu to open the popup, import `Test Cases/Rules_Note_Submitted_Automation_Test_Cases.xlsx` and read the line under 004, or accept the unit test.
- Rules 004 steps 6–7 and 005–008; 012/013 (Notes → New Note > Standard, Alert Center, search); 019/020 (Note Submitted card, filter); 030–032. Their selectors came from DOM probes only. A project with Note Submitted enabled is needed for 004 s5–7 (not found in this scope); Subsite/SRA/RF (009–011) not probed.
- Alert/Action/Advanced/Ignore Duplicates: these are inside the Trigger tab (Ignore Duplicates `create-new-rule-select-ignoreduplicates` under Advanced `create-new-rule-button-advanced-expand`); the Alert tab needs device/condition selection first. No guidance written for 007 s6.

## Open defects found by Codex review (not fixed; catalog.js/background.js)
1. Medium: navigating while the catalog is open changes `entry` without refilling cases or reloading (`catalog.js` render/choose) — stale case list, possible wrong workbook start. A tried fix (refill + reload in render when the entry changes) passed unit tests but was reverted as not live-checked.
2. Medium: navigation during an async load uses a changing `entry` (`loadSelected`, `entry.file` can throw).
3. Medium: duplicate catalog ids accepted (`catalogIndex`) — UI caches by id.
4. Low: `/aware-other` passes the `/aware` prefix check (use `=== '/aware'` or `startsWith('/aware/')`).
5. Low: catalog fetch/parse errors swallowed; invalid top-level index treated as empty.
New tests `catalog_index.test.cjs` assert current behaviour for valid/invalid entries (6 tests).

## Helpers (rules updated, Chrome lane)
- Codex via `codex-run.sh ... chrome` cannot reach the browser host from `codex exec` (reported "browser access host unavailable"). Offline Codex work is fine (review + tests done). agy offline: workbook mapping (33 cases, 100 steps), i18n report (2 real missing keys fixed: "Pause current & start", "Guided Steps"; its "unused" list is unreliable because popup.html is not scanned), data-driven Rules hint tests. My brief to agy contradicted itself on 003 s5 (it HAS a hint); agy's `extra_rules.test.cjs` therefore reports one false mismatch — fix the list before reusing. Scratch dirs under `F:\Claude_agy_work` and `F:\Claude_codex_work` were deleted.

## Next actions (in order)
1. Reload not needed. Re-open Rules 004 on a project where Note Submitted is enabled (ask Vu which one) and check steps 5–7 (radio → Note Templates selector).
2. Live-check 012 (Notes → New Note menu → Alert Center → search), 019 (Note Submitted card), 020 (Filter button); only open/Cancel, no Save/Create.
3. Decide on the Codex review defects (1–3 first), live-check after the next reload, commit.
4. Remaining groups: Subsite/SRA/RF entry, Activity/Overview/Home/Insights (021–024), Alert Details (022–023). Keep Save, triggering, assign, send, C2 manual.
5. Update `QA_RUNNER_SHARED_RULES_2026-12-12.md` tables with each verified target; commit + push each group separately and stage only its files.

## Update 16:00 ICT — master plan created
Scope widened to ALL workbooks. Start the next chat with: "đọc QA_RUNNER_MASTER_PLAN.md và qa_runner_queue.json rồi làm tiếp". HEAD includes `fbf8faa`, `1e30e28`, catalog-index-error commit, `0ea5ccc`. Helper round 4 (Codex Manage Devices probe at `F:\Claude_codex_work\devprobe`, agy Alert Center mapping at `F:\Claude_agy_work\alertmap`) may still be running or finished: read their `report.md`/`findings.md`, review before merging. Helper Chrome windows (ports 9231/9232) may be open.
