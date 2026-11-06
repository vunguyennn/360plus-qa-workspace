# GPT Work QA Knowledge Index — 360° Plus / 360° Aware

Reference-only inventory under `F:\Claude`. `Account` was not accessed. Historical bug/build states are dated snapshots and must be reverified. Product tests were not run.

## Loading strategy and precedence
Read `GPT_WORK_INSTRUCTIONS.md` and this index first. Identify the feature and consult only its current requirements, product knowledge, navigation guide, relevant UI reference, and historical report family. Prefer latest applicable written task/acceptance criteria; report unresolved conflicts. Claude-specific tools/skills are not assumed to exist in GPT Work.

## Workspace rules and indexes
| Exact path | Classification / summary | Consult when |
|---|---|---|
| `F:\Claude\CLAUDE.md` | Senior QA role, workflow, safety, defaults and loading pointers | Initialization/workflow context |
| `F:\Claude\.claude\rules\qa-core.md` | Status, evidence, source priority, build and scope rules | All QA |
| `F:\Claude\.claude\rules\browser-execution.md` | Local Chrome policy, connectivity and secrets; Claude tool-specific | Browser tasks; adapt only available capabilities |
| `F:\Claude\.claude\rules\test-data-safety.md` | Synthetic data, ownership, cleanup and notification safety | Data-changing tasks |
| `F:\Claude\.claude\rules\azure-devops-bugs.md` | Duplicate prevention, repro/evidence structure, ticket verification | Explicit bug filing/update |
| `F:\Claude\.claude\rules\token-optimization.md` | Selective reads, checkpoints, compact reporting | Long tasks/all tasks |
| `F:\Claude\knowledge\INDEX.md` | Feature-to-skill/rule/case-study map | Task routing |
| `F:\Claude\knowledge\case-studies\INDEX.md` | CS-001–CS-009 topic and lesson map | Case-study selection |
| `F:\Claude\knowledge\Quality_Report.md` | Consolidated quality notes | Relevant cross-feature context |

## Requirements, guides, UI, and test data
| Exact path | Module/classification and short summary | Related sources / consult when |
|---|---|---|
| `F:\Claude\Requirements\Broadcast Event knowledge.docx` | Broadcast event creation/editing, templates, fields, categories, channels, recipients, questionnaire, scheduling/draft | Broadcast CRUD/E2E; pair with CS-006/007 and Broadcast guides/reports |
| `F:\Claude\Requirements\Date & Time Knowledge.docx` | Workspace time format, affected displays/controls, precision, timezone/DST, exclusions | Date/time testing; pair with Date_Time reports |
| `F:\Claude\Requirements\Operational Log Knowledege.docx` | PLUS-6001/6003 Operational Log, notes, entries, revisions, creator alias, table/search/filter/export | Operational Log; pair with its navigation guide and PLUS-6000 reports |
| `F:\Claude\Guides\360Plus_ClaudeCode_Navigation_Guide.docx` | General navigation guide; contains index/redirect material and Claude orientation | Only relevant routes; confirm in actual UI |
| `F:\Claude\Guides\360_Plus_Operational_Log_Claude_Code_Navigation_Guide.docx` | PLUS-6001/6003/6046 navigation, coverage, exports, data and gaps | Operational Log; Claude Code specific procedures are not presumed available |
| `F:\Claude\Figma\Edit Mockup.png` | UI mockup | Relevant layout only; not acceptance criteria by itself |
| `F:\Claude\QA_TestData\AI_QA_TEST_Image_01.png`; `F:\Claude\QA_TestData\AI_QA_TEST_Image_02.png` | Synthetic image fixtures | Relevant media tests; use only if authorized |
| `F:\Claude\Workspace\QA_Build_Version.md` | Historical build log | Current build must be re-read from app during authorized testing |
| `F:\Claude\Workspace\Workspaces.txt` | Workspace reference | Only when relevant; not credentials |

## Knowledge case studies and templates
| Exact path(s) | Summary / when to consult |
|---|---|
| `F:\Claude\knowledge\case-studies\CS-001-active-bug-duplication.md` | Current bug-state check and duplicate avoidance |
| `F:\Claude\knowledge\case-studies\CS-002-azure-evidence-upload.md` | Real uploaded/embedded evidence and ticket verification |
| `F:\Claude\knowledge\case-studies\CS-003-browser-connection.md` | Browser connection failure handling |
| `F:\Claude\knowledge\case-studies\CS-004-favorites-rename.md` | Visual measurement and known-vs-new findings |
| `F:\Claude\knowledge\case-studies\CS-005-operational-log.md` | Requirement drift, closure comments, interaction errors and environment failures |
| `F:\Claude\knowledge\case-studies\CS-006-broadcast-audit-logs.md` | Derive audit expectations from task criteria |
| `F:\Claude\knowledge\case-studies\CS-007-broadcast-e2e.md` | Recipient counts, controlled recipients, response links |
| `F:\Claude\knowledge\case-studies\CS-008-missing-test-reports.md` | File existence and report consistency |
| `F:\Claude\knowledge\case-studies\CS-009-session-token-optimization.md` | Stop repeated retries, selective reads, checkpoints |
| `F:\Claude\knowledge\session-state\README.md`; `F:\Claude\knowledge\session-state\_template.md` | Long-task resume method and checkpoint template |
| `F:\Claude\knowledge\templates\bug-report.md`; `closure-checklist.md`; `regression-report.md`; `test-case.md` | Reusable bug, closure, regression, and test-case formats |

## Claude-specific skills (reference inventory)
Skill files/scripts were inventoried, not run. Read only the matching source as needed; do not imply GPT Work can invoke Claude Code skills.
| Exact path(s) | Topic |
|---|---|
| `F:\Claude\.claude\skills\qa-azure-bug-filing\SKILL.md` | ADO bug filing |
| `F:\Claude\.claude\skills\qa-broadcast-e2e\SKILL.md` | Broadcast end-to-end |
| `F:\Claude\.claude\skills\qa-chrome-troubleshooting\SKILL.md` | Claude Chrome troubleshooting |
| `F:\Claude\.claude\skills\qa-report-generator\SKILL.md`; `references\qa-reporting-rule.md`; `references\regression-report-template.md`; `scripts\build-report.ps1` | Report generation/support |
| `F:\Claude\.claude\skills\qa-resolved-bug-retest\SKILL.md`; `references\resolved-bug-retest-rule.md` | Resolved retesting |
| `F:\Claude\.claude\skills\qa-story-regression\SKILL.md`; `references\active-bug-exclusion.md`; `references\requirements-analysis.md`; `references\story-regression-rule.md` | Story regression and requirement analysis |
| `F:\Claude\.claude\skills\qa-task-acceptance\SKILL.md` | Task acceptance/closure |

## Historical reports
The reports below are dated context only; re-check current ADO bug state/build before relying on them. All report-folder families contain additional spreadsheets, evidence images, exports, progress/result JSON, and/or documents; those binaries were inventoried, not individually reviewed. `*` denotes files beneath that named folder, not a literal source file.

| Exact path(s) | Feature/module and short summary | Consult when |
|---|---|---|
| `F:\Claude\Operational_Log_Full_Retest_Report.md`; `.xlsx` | Story 162320 full retest 2026-10-19: 17 cases (10 pass/4 fail/1 blocked/2 not tested), known bugs, two unfiled candidates and gaps. XLSX Summary, Test Results, Existing Active Bugs, New Defects, Coverage Gaps sampled. | Operational Log full regression |
| `F:\Claude\Operational_Log_Resolved_Bugs_Review.md` | 17 associated bugs, states, 10 resolved retest candidates, closure/requirements context | Operational Log retest planning |
| `F:\Claude\Operational_Log_Resolved_Bugs_Test_Report.md`; `.xlsx` | Resolved retest 2026-10-19: 10 cases, 8 pass/2 fail; XLSX Summary/Results sampled | Operational Log resolved retest |
| `F:\Claude\Reports\OperationalLog\*`; `F:\Claude\Reports\Operational_Log_Retest_Exports\*`; `F:\Claude\Reports\Operational_Log_Bug_Triage\*` | Older logs, bug reports, exports, triage and evidence | Operational Log detail/exports |
| `F:\Claude\Reports\PLUS_6000_Full_Regression\*`; `PLUS_6000_Resolved_Retest\*`; `PLUS_6000_Resolved_Retest_2\*` | PLUS-6000 regression and resolved retests | Operational Log |
| `F:\Claude\Reports\Task_161048\*`; `F:\Claude\Reports\PLUS_5552_Full_Regression\*`; `PLUS_5552_Resolved_Retest\*`; `F:\Claude\Reports\PLUS-5207_Resolved_Bug_Retest\*`; `F:\Claude\Reports\PLUS_5818\*`; `F:\Claude\Reports\Broadcast_Manager_Permission_Regression\*` | Broadcast CRUD/audit, pending/resolved bugs, response channels and permissions | Matching Broadcast feature/task |
| `F:\Claude\Reports\PLUS_5791_Full_Test\*`; `PLUS_5791_Regression_Closure\*`; `F:\Claude\Reports\Lessons\Case_Study_PLUS-5791_Rename_Dialog_Alignment.md` | Favorites rename full test, closure and visual lesson | Favorites rename |
| `F:\Claude\Reports\PLUS_5808_5982_Retest\*`; `PLUS_5983_Accuracy_Bubbles_Retest\*`; `F:\Claude\Reports\StreetView_Map_Toggle_On\*` | Playback, accuracy bubbles, map/Street View testing | Matching map/playback features |
| `F:\Claude\Reports\PLUS-5824\*`; `F:\Claude\Reports\PLUS-6065\*` | SMS and PLUS-6065 test/bug reports, evidence and progress | Matching feature/task |
| `F:\Claude\Reports\Date_Time_Full_Test\*` | Date/time full test, bugs, exports, evidence | Date & Time |
| `F:\Claude\Reports\Azure_DevOps_Bug_Audit\*` | Bug correction audit | ADO bug review |
| `F:\Claude\Reports\Claude_Code_QA_Tools_Recommendations.md` | Claude Code QA tool recommendations | Tooling only, not product requirements |

## Readability, access, and review status
- Confirmed listing/read access to `F:\Claude`; `Account` was never opened or enumerated recursively.
- Read `CLAUDE.md`, five `.claude\rules` files, both knowledge indexes, CS-005/008/009, three requirement DOCX files, two guide DOCX files, and three attached Operational Log Markdown reports.
- Requirements and guides were text-extracted successfully; no rendered page/layout QA performed. Attached XLSX reports opened; selected sheets/rows sampled.
- Inventoried other report files and `.claude` skills/supporting resources; did not open every report, spreadsheet, image, export, or JSON. The Figma image and synthetic images were listed but not visually inspected.
- `Account` is intentionally unread/unindexed. No product testing was performed.


## Shared feature knowledge snapshots 2026 10 23

For Broadcast Events and Operational Log, consult the shared routing section in `F:\Claude\knowledge\INDEX.md`. Both GPT Work and Claude Code use the same files below; retain these shared paths instead of creating agent-specific knowledge copies.

- Broadcast Events: `F:\Claude\knowledge\Broadcast_Events_161037\Broadcast_Events_161037_Knowledge.md` (34 tasks, 181 bugs); adjacent Word: `Broadcast_Events_Knowledge_161037_Full.docx`.
- Operational Log: `F:\Claude\knowledge\Operational_Log_162320\Operational_Log_162320_Knowledge.md` (7 tasks, 61 bugs, related Mobile story); adjacent Word: `Operational_Log_Knowledge_162320_Full.docx`.

Snapshots captured 2026-10-23. Reverify current requirements, states and build before testing. Existing GPT Work isolation rules remain applicable except for shared knowledge writes specifically authorized by the user.


## 360 Plus User Guide shared knowledge 2026 10 23

Before planning a 360 Plus test, choose the relevant topic from `F:\Claude\knowledge\360Plus_User_Guide\2026-10-23\README.md`. This is the same shared source used by Claude Code. It covers navigation, roles and scope, settings/date-time, Interactive Dashboards, Map/Collects/Live Links, Alert Center/Rules, Reports/Exports/Audit, Devices/Integrations, and Reach/Broadcast. Read `10_Source_Precedence_and_QA_Loading.md` for source precedence and known gaps. Use current requirements and story snapshots together; do not treat guide text or release notes as proof of deployment or an executed test. No product testing was performed while compiling this guide knowledge.


## Export routing and QA Academy reassessment - 2026-10-25
| Exact path | Classification / summary | Consult when |
|---|---|---|
| `F:\Claude\GPT_Work\Knowledge\EXPORT_DOWNLOAD_ROUTING_QA_RULE.txt` | Export preflight; ON -> Activity ZIP (user-confirmed); OFF Notes CSV verified; artifact evidence and security scope | Before CSV/Excel/JSON exports or investigating a missing download |
| `F:\Claude\GPT_Work\Reports\Findings_Reassessment_20261025\QA_Academy_Findings_Reassessment.html` | Four findings reassessed; 10 Pass, 1 historical Blocked, 9 pending groups; linked evidence and source-reference sample | QA Academy, source loading, permission/fixture/device/export readiness |
| `F:\Claude\GPT_Work\Reports\Findings_Reassessment_20261025\export-schema-observed.json` | Notes CSV UTF-16 LE without BOM, 6 headers, 1 filtered row, raw SHA-256; not approved universal schema | Notes CSV comparison in the same applicable context |


## Project Viewer permission reassessment - 2026-10-25
| Exact path | Classification / summary | Consult when |
|---|---|---|
| `F:\Claude\GPT_Work\Knowledge\PROJECT_VIEWER_PERMISSION_OBSERVATIONS_20261025.txt` | User 4931 Standard Project Viewer, Project 16681; read-only controls, sampled route containment, Config Send All Settings UI exposure; no server enforcement claim | Role-aware navigation, permission regression, device/config testing |
| `F:\Claude\GPT_Work\Reports\Project_Viewer_Reassessment_20261025\QA_Academy_Project_Viewer_Reassessment.html` | Four audit findings revisited; 21 checkpoints, 20 Pass, 1 narrow UI Fail pending AC clarification; evidence and proposed curriculum update | QA Academy audit/curriculum maintenance |
| `F:\Claude\GPT_Work\Reports\Project_Viewer_Reassessment_20261025\project-viewer-permission-matrix.csv` | 17 resource/action observations; UI/server and tested/untested separated | Building role/action test coverage |
| `F:\Claude\GPT_Work\Reports\Project_Viewer_Reassessment_20261025\viewer-fixture-observed.json` | Observed account-role-Project baseline and read fixtures; synthetic prefix absent in assigned Project; approval/reset gaps retained | Fixture planning, permission test prerequisites |
| `F:\Claude\GPT_Work\Reports\Project_Viewer_Reassessment_20261025\MUC_2_UPDATED_PROPOSAL.txt` | Proposed replacement text for audit section 2; not uploaded or applied to cloud source | Reviewing the next Academy knowledge update |


## Project Editor and Viewer comparison - 2026-10-25
| Exact path | Classification / summary | Consult when |
|---|---|---|
| `F:\Claude\GPT_Work\Knowledge\PROJECT_EDITOR_VIEWER_COMPARISON_20261025.txt` | Same user/Project/build role comparison; granular Editor edit/command entries and restrictions; stable loading rule; fixture blocker; Viewer Config discrepancy still open | Editor/Viewer navigation, permission and controlled-write test planning |
| `F:\Claude\GPT_Work\Reports\Project_Editor_Reassessment_20261025\QA_Academy_Project_Editor_Reassessment.html` | 17 checkpoints: 16 Pass, 1 fixture Blocked; four findings revisited, proposed lesson/quiz and linked evidence from both runs | QA Academy audit and curriculum upkeep |
| `F:\Claude\GPT_Work\Reports\Project_Editor_Reassessment_20261025\viewer-editor-permission-matrix.csv` | 15 same-context resource/action comparison rows; UI availability separate from execution | Role-action matrix coverage |
| `F:\Claude\GPT_Work\Reports\Project_Editor_Reassessment_20261025\role-fixture-manifest.json` | Observed Editor baseline and uncreated proposed synthetic Note; ownership/reset/cleanup approval retained as missing | Preparing safe Notes Save/persistence testing |
| `F:\Claude\GPT_Work\Reports\Project_Editor_Reassessment_20261025\MUC_2_UPDATED_PROPOSAL.txt` | Updated proposed section 2 after Editor run; not applied to ChatGPT Sources/conversation | Reviewing the next Knowledge audit report update |


## Project Owner and three-role comparison - 2026-10-25
| Exact path | Classification / summary | Consult when |
|---|---|---|
| `F:\Claude\GPT_Work\Knowledge\PROJECT_OWNER_THREE_ROLE_COMPARISON_20261025.txt` | Same user/Project/build Viewer-Editor-Owner comparison, Owner persistence and retained fixture, template lifecycle, unexecuted side effects | Role-aware QA, permission matrix, controlled Notes regression |
| `F:\Claude\GPT_Work\Reports\Project_Owner_Reassessment_20261025\QA_Academy_Project_Owner_Reassessment.html` | 19 Owner checkpoints; linked evidence from three runs; four findings and curriculum proposals; no full security/CRUD claim | QA Academy audit maintenance |
| `F:\Claude\GPT_Work\Reports\Project_Owner_Reassessment_20261025\viewer-editor-owner-permission-matrix.csv` | 15 resource/action comparisons with exact cases and limits | Cross-role coverage and expected-result planning |
| `F:\Claude\GPT_Work\Reports\Project_Owner_Reassessment_20261025\fixture-observed.json` | Actual retained Standard Note title/body, Project 16681, template Note 123, Owner reload persistence; Editor/Viewer retests Not Tested | Preparing next authorized role retest |
| `F:\Claude\GPT_Work\Reports\Project_Owner_Reassessment_20261025\mutation-log.csv` | One synthetic create and one title/body update; record deliberately retained | Fixture ownership, change trace and cleanup review |
| `F:\Claude\GPT_Work\Reports\Project_Owner_Reassessment_20261025\MUC_2_UPDATED_PROPOSAL.txt` | Proposed section 2 after Owner test; not applied to cloud Sources/conversation | Reviewing next knowledge audit update |
