# Knowledge Index (load only what the task needs)

| User intent | Skill (loads on demand) | Always-on rule | Case study |
|---|---|---|---|
| Full story regression / find new bugs | qa-story-regression | qa-core | CS-001, CS-005, CS-006 |
| Retest Resolved bugs | qa-resolved-bug-retest | qa-core | CS-005 |
| Task acceptance / closure readiness | qa-task-acceptance | qa-core | CS-004 |
| Broadcast / SMS / Email / Activity / audit | qa-broadcast-e2e | test-data-safety, browser-execution | CS-006, CS-007, CS-011, CS-013 |
| Review / triage bugs, "FAIL này đã có bug chưa", audit bugs we filed (read-only) | qa-bug-triage | qa-core, azure-devops-bugs | CS-001, CS-016, CS-024 |
| Create or fix Azure DevOps bugs | qa-azure-bug-filing (references\ado-rest-snippets.md) | azure-devops-bugs | CS-002, CS-012, CS-014 |
| Chrome not connecting | qa-chrome-troubleshooting | browser-execution | CS-003 |
| Write test cases only | - (template test-case; qa-testcase-author for a suite) | qa-core, tc-option-combinations | CS-019, CS-022 |
| Probe/test that Saves a shared setting or changes remembered view state (Settings, switches, labels, Include Header, page size) | - (rule settings-probe-restore) | settings-probe-restore, test-data-safety, blank-workspace | CS-021 |
| Finished a test-case workbook batch: overwrite the R5.0 file in F:\Test Case Knowledge + sync (no asking) | `knowledge\tools\publish_tc_r50.ps1 -Source <repo xlsx> -Target "<R5.0 file>" -Note "<N cases>" -Check` | manual-knowledge-folder | - |
| Run existing test cases in the UI ("chạy TC-...", suite, @smoke) | qa-testcase-run | qa-core, test-data-safety | CS-021, CS-022, CS-024 |
| Test as a restricted user / role permission ("role không có ...", tạo custom role, ai thấy gì) | qa-role-permission-probe (matrix: Role_Action_Matrix.md) | test-data-safety, impacted-areas | CS-025 |
| Create reports | qa-report-generator | qa-core | CS-008 |
| UI/dialog layout checks, responsive/mobile width | qa-ui-layout-probe (knowledge\Responsive_Breakpoints.md) | qa-core | CS-004 |
| Filter panels / filter chips | read knowledge\UI_Filter_Chips.md (full rule) | ui-filter-chips (summary) | - |
| Excel / CSV / PDF / ZIP export, Include Header, Date Range in export header | qa-export-verify (reference knowledge\Excel_Export_Header.md = Action Alerts export; tool Compare-ExcelExport.ps1) | qa-core, test-data-safety | CS-010, CS-024 |
| Need synthetic test data / reuse an old fixture | read GPT_Work\QA_TEST_DATA_CATALOG.md (historical fixtures, IDs, notification-bearing events: do not reuse or resend) | test-data-safety | CS-007 |
| Build changed or filing bugs after a long session | - | qa-core (Build drift) | CS-012 |
| Start of a QA session | run knowledge\tools\preflight.ps1; read Decisions.md and Open_BA_Questions.md only if relevant | qa-core | CS-012 |
| Before concluding / after a mistake | knowledge\Mistake_Log.md, knowledge\Rule_Selfcheck_Scenarios.md | qa-core | CS-010 |
| Test data created or reusable | Workspace\Test_Data_Ledger.md (update at the end of the task); Workspace\Run_Log.md (one line per task) | test-data-safety | - |
| User gives a sample or spec file | copy to Requirements\Samples\ first | qa-core | CS-010 |
| New build / smoke test | skill qa-build-smoke | qa-core (Build drift) | CS-012 |
| User says "chay preflight" (start of a QA session) | run knowledge\tools\preflight.ps1; UNREVIEWED -> skill qa-kb-review; then build check in browser; "preflight_brief" = one line only. No scheduler/hook by choice (Codex runs at irregular times) | qa-core | CS-016 |
| Long task / resume after compaction | - (session-state\README.md) | token-optimization | CS-009 |
| Dựng hoặc tiếp tục video Training / Remotion / format ngang | [Video Production Playbook](Video_Production_Playbook.md), §17 for landscape and Training preview | qa-remotion-video | [Training checkpoint](session-state/QA_REMOTION_VIDEO_2026-12-16.md) |
| Run the workspace from Antigravity / refresh its mirror | knowledge\antigravity\START_PROMPT.md (paste prompt, setup), `knowledge\tools\sync_antigravity.ps1` (.claude -> .agent + FULL_PROMPT_BUNDLE.md); entry file GEMINI.md | rule 00-03 in .agent\rules | - |
| Hand mechanical work to the agy CLI (neon/hydrogen, 2 slots, medium only, scratch copies only) | knowledge\Agy_Playbook.md; `bash knowledge/tools/agy-run.sh <neon\|hydrogen> <workdir> <brief> <log>` | agy-helpers | - |
| Hand mechanical work to the Codex CLI (luna/terra, 1 run at a time, medium only, scratch copies only, user MCP ignored) | knowledge\Codex_Playbook.md; `bash knowledge/tools/codex-run.sh <luna\|terra> <workdir> <brief> <log>` | codex-helpers | - |
| Compare UI with Figma / mockup (FAIL vs DESIGN_CLARIFICATION) | read knowledge\Visual_Design_Policy.md | qa-core (layout needs measurement) | CS-004 |

## Module notes (open the note first, then ONE case: `knowledge\tools\tc_lookup.ps1 <PREFIX>-AUTO-NNN`; or `kb_find.sh <kw>`)

| Module | Note(s) | TC prefix | Related |
|---|---|---|---|
| Broadcast Events (UI, send safety, questionnaire/template/PDF) | Broadcast_Event_UI_Notes.md, Broadcast_Manual_Decisions.md (tester answers), Audit_Log_Format.md | BROADCAST-EVENTS, BROADCAST-RESPONSE, BROADCAST-SETTINGS, AUDIT-BROADCAST | Coverage_Matrix_Broadcast.md, Test_Case_Library_Broadcast.md, Risk_Based_Regression_Broadcast.md; CS-007, CS-011, CS-013 |
| Interactive Dashboards (160260 / PLUS-4884) | Interactive_Dashboards_UI_Notes.md | INTERACTIVE-DASHBOARDS | GPT_Work\PLUS-4884_Interactive_Dashboards_Knowledge.md |
| Manage > Devices | Manage_Devices_UI_Notes.md | MANAGE-DEVICES, ARCHIVE-DEVICE-LOG | - |
| Settings > General > Devices; Fixed Asset ID and Archive Move coverage / lessons | Manage_Devices_UI_Notes.md (2026-12-03 Devices Spec Pack and test-case lessons) | DEVSET | Devices_Settings_SpecPack_Round54_20261203.md; DEVSET_Round54_Archive_Coverage_20261203.md |
| Alert Center | Alert_Center_UI_Notes.md | ALERT-CENTER | - |
| Settings > General > Encryption Key, Alerts and Media Player (final suites + Spec Packs) | Settings_General_Final_Suites.md | ENCKEY, ALSET, MEDIA | - |
| Map, Routes, Map Elements, Pen, ANZCTC | Map_UI_Notes.md, Routes_Map_Elements_UI_Notes.md | MAP, ROUTE-ENH, PEN-ANNOTATE, ANZCTC-ICONS | - |
| Projects tabs | Projects_Tabs_UI_Notes.md, Project_Tabs_Manual_Test_Knowledge.md (tester checklist) | PROJECTS-TABS | - |
| Favorites, Smart Search | Favorites_SmartSearch_Manual_Notes.md | - | Improved_Navigation_UI_Notes.md |
| Reports & Analytics | Reports_Analytics_UI_Notes.md | REPORTS-ANALYTICS | Excel_Export_Header.md |
| Push-to-Talk | Push_To_Talk_UI_Notes.md | PTT | - |
| Portal, Reach license gating | Portal_Reach_UI_Notes.md | PORTAL, REACH-PORTAL | - |
| Audit Logs View Page | Audit_View_Page_UI_Notes.md | AUDIT-VIEW-PAGE | CS-010 |
| Recipient Lists (Settings > Customize) | Recipient_Lists_UI_Notes.md (suite and questions: Reports/SpecPacks/RECIP_Claude/, review 2026-12-03) | RECIPIENT-LISTS | CS-017 |
| Export Project Data | Export_Project_Data_UI_Notes.md | EXPORT-PROJECT-DATA | - |
| Improved Navigation | Improved_Navigation_UI_Notes.md | IMPROVED-NAV, SHELL-UI | CS-004 (measure layout) |
| Workspace Settings | Workspace_Settings_UI_Notes.md | WORKSPACE-SETTINGS | Time_Handling_Notes.md |
| Spaces: Sites, Subsites, Teams and details | Spaces_Site_Subsite_Team_UI_Notes.md | SITE, SITE-DETAILS, SUBSITE, SUBSITE-DETAILS, TEAM, TEAM-DETAILS | BA-20, BA-22 |
| Operational Log (Project Notes) | Operational_Log_UI_Notes.md, Operational_Log_162320\ (shared pack) | OPERATIONAL-LOG | - |
| Rules > Note Submitted trigger | Note_Submitted_Rule_UI_Notes.md (+ ReportsSpecPacksNote_Submitted_Rule_SpecPack.md, TC-NSR) | RULES-NOTE-SUBMITTED | CS-017 |
| Which surfaces does a function touch (rules, notes, alerts, export, device log...) before scoping a test, Spec Pack or case suite | knowledgeðPlus_Impacted_Areas_Map.md (kb_find.sh --body <function>) | rule impacted-areas | CS-017 |
| Writing or probing a test case about a DEFAULT (page size, sort, columns, default option) | create a new AI_QA_TEST_ item and read it there; knowledge/case-studies/CS-018-defaults-need-a-fresh-item.md | default-values-fresh-item | CS-018 |
| Test case or probe needs an empty list, first-use state or factory default | blank workspace https://vublankv40.360awareqa.com/; knowledge/case-studies/CS-020-blank-workspace-for-empty-states.md | blank-workspace | CS-020 |
| Archive Device Log | Archive_Device_Log_UI_Notes.md | ARCHIVE-DEVICE-LOG | Figma\Device_Log_Archive_PLUS-5011\ |
| Shell UI (Help, Resources, Create Account, misc) and REST API R5.0 | Shell_UI_REST_API_Notes.md | SHELL-UI, REST-API-R50 | BA-27 to BA-29, BA-45 |
| Setting X changes behaviour of module Y | Settings_Dependency_Map.md (setting -> effect -> modules) | - | - |
| Cross-module | Coverage_Matrix_Modules.md, Risk_Based_Regression_Modules.md, Role_Action_Matrix.md, Defect_Patterns.md, Time_Handling_Notes.md, Responsive_Breakpoints.md, Boundary_Negative_Data.md | - | - |
| Module note quality (standard sections) | bash knowledge/tools/kb_note_check.sh [-v]; template templates\Module_Note_Template.md | - | - |

## Reference, lookup tools and maintenance
| Reference lookup by ID or keyword (ADO knowledge) | knowledge\tools\kb_lookup.ps1 <id or keyword> | qa-core | CS-015 |
| Old ADO ticket (oldest/newest, by type/state/title, what is ID N) | bash knowledge/tools/ado_item_index.sh --type T --oldest N / --id N / --grep text (index ADO_Digest\Items_Index.tsv, 21k items) | skill qa-ado-old-ticket-lookup, rule ado-old-ticket-lookup | - |
| Where does our knowledge say X (any note/report) | bash knowledge/tools/kb_find.sh <kw> / --body <kw> / --build (index KB_Headings.tsv) | rule kb-cheap-lookup | - |
| Manual folder F:\Test Case Knowledge (user adds files by hand) | bash knowledge/tools/manual_kb_sync.sh (changes only); notes: Broadcast_Manual_Decisions.md, Favorites_SmartSearch_Manual_Notes.md, Project_Tabs_Manual_Test_Knowledge.md | rule manual-knowledge-folder | - |
| Reference knowledge from ADO (rules, history, proposed regression) | read F:\360Plus_QA_Knowledge\ADO_Knowledge\00_Master_Index.md then ONE module (grep by ID); never list the whole folder | qa-core (source priority) | CS-015 |
| ADO knowledge digest (rules by module, bug/gap index) | read knowledge\ADO_Digest\README.md then ONE Rules_0N file; grep Bugs_Index / Gaps_Index | qa-core (source priority) | CS-015, CS-016 |
| The ADO knowledge folder was updated (daily by Codex) | skill qa-kb-review (preflight.ps1 runs kb_sync.ps1; read ADO_Digest\Changelog.md UNREVIEWED) | qa-core | CS-016 |
| Cross-module: coverage, risk ranking, role checks, defect patterns, time zone | knowledge\Coverage_Matrix_Modules.md, Risk_Based_Regression_Modules.md, Role_Action_Matrix.md (cross-module section), Defect_Patterns.md (Update 2026-11-13), Time_Handling_Notes.md (Update 2026-11-13) | qa-core | - |
| Figma mockups for web features (task id -> Figma file key -> our note) | read knowledge\Figma_Mockup_Index.md; Figma needs the user sign-in, ask before exporting | qa-core | CS-004 |
| Mockups downloaded from ADO tasks (Dashboards, Camera Stream empty/denied, responsive studies) | Figma\ADO_Attachments\README.md lists task, file, size; compare UI per Visual_Design_Policy.md | qa-core (layout needs measurement) | CS-004 |
| Module notes stale (bug state older than 14 days) | preflight runs knowledge\tools\kb_stale.ps1; re-read states live, update the note and its date | qa-core | - |
| Find an older report for a feature | GPT_Work\GPT_WORK_KNOWLEDGE_INDEX.md section Historical reports (report family to feature map; re-check bug states and build) | qa-core | - |
| Broadcast scripts / fast browser recipes | skill qa-broadcast-e2e scripts\browser-snippets.md (Codex: F:\AI-Workspace\CodexHome\skills\; Claude Code: .claude\skills\) | test-data-safety | CS-011 |
| Plan Broadcast coverage / reuse case IDs | knowledge\Coverage_Matrix_Broadcast.md, knowledge\Test_Case_Library_Broadcast.md | qa-core | CS-013 |
| Plan regression by risk / sweep similar defects | knowledge\Risk_Based_Regression_Broadcast.md, knowledge\Defect_Patterns.md | qa-core | CS-010, CS-016 |
| Time, schedule, timezone / responsive widths / roles / boundary data | knowledge\Time_Handling_Notes.md, Responsive_Breakpoints.md, Role_Action_Matrix.md, Boundary_Negative_Data.md | qa-core | CS-004 |
| Compare an Excel export with the UI | knowledge\tools\Compare-ExcelExport.ps1 | qa-core | - |
| Test a Spaces function (Sites, Site Details, Subsites, Subsite Details, Teams, Team Details, Projects, Project Overview) or Manage Map Elements / Users | read knowledge\Test_Cases\README.md then ONE TC_*.md digest; one case = knowledge\tools\tc_lookup.ps1 <ID> (never open the source files); new/edited cases = Test_Cases\Changelog.md | qa-core | - |
| Tester notes / suspected defects from the team test cases | knowledge\Test_Cases\Observations_From_Tester_Notes.md (unverified; re-test + duplicate search first) | azure-devops-bugs | CS-010 |
| Export ADO stories with tasks and bugs for writing test cases | knowledge\tools\ado_export_stories.js in the ADO tab (fill GROUPS; ask before the download) -> knowledge\tools\ado_export_to_txt.ps1 -Json <file> (one txt per group + bugs not Closed) | qa-core | - |
| New ADO stories without test cases | preflight step 4: knowledge\tools\ado_new_stories.js (SINCE from story_scan_state.txt) -> knowledge\tools\story_coverage.ps1 -Ids "..." -> Coverage_Gaps.md -> story_coverage.ps1 -MarkScanned | qa-core | - |
| Write a new test case workbook (team style) | knowledge\tools\make_tc_xlsx.ps1 -Data <data.txt>; examples Reports\Broadcast_Events_TC\broadcast_events_tc.txt, Reports\Broadcast_Settings_TC\broadcast_settings_tc.txt; append new cases at the end to keep IDs | qa-core | - |
| Which functions still lack test cases | knowledge\Test_Cases\Coverage_Gaps.md (ADO R5.0 stories vs suites) | qa-core | - |
| Which ADO rules have no matching test case (rule -> TC, heuristic) | knowledge\Test_Cases\Rule_TC_Coverage.md (summary + GAP list), Rule_TC_Map.tsv (grep a rule id); rerun bash knowledge/tools/rule_tc_match.sh (5 s) | qa-core | - |
| ADO knowledge store too big / restructure / cleanup | spec Reports\ADO_Sync_Restructure\ADO_Sync_Structure_Spec.md; knowledge\tools\ado_store_cleanup.ps1 (dry run by default; -Apply only after the user agrees); path resolver knowledge\tools\ado_paths.ps1 (new layout first, old as fallback) used by kb_sync, build_ado_digest, kb_lookup | qa-core | - |
| Open QA work not tied to a BA question (re-runs, unfiled candidate bugs, cleanup) | knowledge\Pending_QA_Items.md (preflight counts OPEN) | qa-core | - |
| QA + AI assessment for PLUS-6317 / PLUS-6244 (Vietnamese Word doc for QA Lead / Lynn) | F:\Claude\PLUS-6317_Danh_gia_QA_AI_VI.docx (copy in Reports\PLUS-6317\); figures come from the saved reports, recount before reuse | qa-core | - |

Skills live in `F:\AI-Workspace\CodexHome\skills\<name>\` for Codex (rules in `F:\Claude\agents\rules\`, project instructions `F:\Claude\AGENTS.md`) and in `.claude\skills\<name>\` for Claude Code (SKILL.md + references\ + scripts\). Reference rules moved there: story-regression, active-bug-exclusion, requirements-analysis, resolved-bug-retest, qa-reporting.
## Locations
Requirements `F:\Claude\Requirements` (Broadcast Event knowledge, Date & Time, Operational Log) | Guides `F:\Claude\Guides` | Figma `F:\Claude\Figma` | Reports `F:\Claude\Reports\<name>\` | Evidence inside each report folder | Synthetic images `QA_TestData` | Account fixtures `F:\Claude\Account` (never print or copy secrets) | Build log `F:\Claude\Workspace\QA_Build_Version.md` | Templates `knowledge\templates` | Detailed lesson `Reports\Lessons\`.
(Prompts may say `requirement`, `user guide`, `figma` — the real folders are the names above.)

## GPT_Work references (shared, read-only for Claude Code)
`F:\Claude\GPT_Work` is maintained for GPT Work and is also valid reference here: `QA_TEST_DATA_CATALOG.md`, `PLUS-4884_Interactive_Dashboards_Knowledge.md`, and the report-family map in `GPT_WORK_KNOWLEDGE_INDEX.md`. Do not edit those files from Claude Code; its isolation rules (reports only under GPT_Work, Claude Code skills not assumed) apply to GPT Work, not to this workspace. Snapshots in them are dated: re-verify bug states, builds, record existence.

## Always re-verify (never trust stored copies)
Bug states, current build number, story/task text vs closing comments, recipient/channel availability (RingCentral/Outlook sign-in), Chrome connectivity.

## Source labels used in this knowledge base
VERIFIED (observed/accessible evidence) · USER-PROVIDED · INFERRED · UNKNOWN. Not accessible: ChatGPT conversation history (not reviewed); only two Claude Code transcripts exist locally.

## Shared feature knowledge snapshots 2026 10 23

These are shared source snapshots for GPT Work and Claude Code. Read only the module relevant to the task. Markdown is the preferred text lookup copy; DOCX is the companion Word document. Reverify live task text, bug state, build and environment before testing. Image and attachment links are source references; their binary contents are not embedded. No agent configuration is changed by these references.

| Feature | Snapshot scope | Shared Markdown | Companion Word |
|---|---|---|---|
| Broadcast Events story 161037 PLUS-5207 | 34 tasks and 181 bugs | [Broadcast Events](Broadcast_Events_161037/Broadcast_Events_161037_Knowledge.md) | [Word](Broadcast_Events_161037/Broadcast_Events_Knowledge_161037_Full.docx) |
| Operational Log story 162320 PLUS-6000 | 7 tasks and 61 bugs plus related Mobile story | [Operational Log](Operational_Log_162320/Operational_Log_162320_Knowledge.md) | [Word](Operational_Log_162320/Operational_Log_Knowledge_162320_Full.docx) |

Use these paths as the shared copies. Update source snapshots deliberately and together; do not silently overwrite requirements or turn historical bugs into current requirements. Report unresolved conflicts with source IDs. These snapshots do not authorize sending notifications, modifying product data or updating Azure DevOps.

## 360 Plus User Guide shared knowledge 2026 10 23

For navigation, roles, settings, dashboards, maps, collects, alerts, rules, reports, devices, and 360 Reach, start with [360 Plus User Guide knowledge](360Plus_User_Guide/2026-10-23/README.md). This shared snapshot contains 10 topic modules, a source catalog and device reference links. Load only the module related to the task.

Exact shared entry point: `F:\Claude\knowledge\360Plus_User_Guide\2026-10-23\README.md`.

Source scope: 35 guide HTML pages accessed, including 33 topic/detail pages. Guide knowledge is reference material, not a new requirement, execution authorization, or evidence of current build behavior. Consult current requirements and related story knowledge; document conflicts. Operational Log was not found in the captured guide text; use story 162320 knowledge. December 2026 release notes are future-dated relative to this snapshot. Images, videos, external documents and 84 individual deviceHelp pages have not been independently reviewed.

- Broadcast Templates probe findings vs knowledge (2026-11-17, builds 1152/1156/1158): [Broadcast_Templates_Probe_Findings_20261117.md](Broadcast_Templates_Probe_Findings_20261117.md)
