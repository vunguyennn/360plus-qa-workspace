# Checkpoint — Shared Guided Steps for Rules Note Submitted — 2026-12-12 ICT

Status: implementation and offline checks complete for the shared Project Rules targets below. Live import and arrow verification are pending. The QA tab showed Manage Devices without the QA Runner strip or catalog after reload. No rule, note, alert, task, or camera was saved in this continuation.

- Source: `Test Cases/Rules_Note_Submitted_Automation_Test_Cases.xlsx`. The workbook has no Guided Steps worksheet. The case digest contains 30 cases and 94 numbered steps. The current Runner resolves 34 potential hints across 11 cases, consisting of 31 steps using shared Rules guidance, the existing case 003 Save hint, and two existing exact-label candidates in 019 and 027. These counts measure text matching, before Chrome reachability checks. Local regression: 23/23.
- Changes are in `Tools/QAChromeExtension`, with manifest 0.6.6. The working diff includes the earlier Camera dialog rendering fix and Manage Devices import preview and case 035 progression. HEAD observed at `19b5416`. Stage only the intended batch after live verification. Keep the requested Camera fix commit separate from the shared guidance work.
- Live resume: confirm Chrome loaded Runner 0.6.6 from `F:\Claude\Tools\QAChromeExtension`. Import the Rules workbook in the toolbar popup and verify the per-case step preview. Start 004 and navigate to the existing QA project Rules page. Check the arrow at New Rule, then verify Name and the Note Submitted trigger inside the wizard and Cancel. Verify 004 step 7 with the template selector in the Trigger tab. Check 005 with the trigger absent or disabled. Record the actual route and the build from Avatar > About. Recheck Manage Devices 035 after the same extension reload.

## Continuation 14:40 ICT — live check and split commits

- Chrome (Claude in Chrome, same profile): Runner content script and catalog present on Manage > Devices; working-tree code was loaded (case 035 auto-advanced, guide host used `popover=manual`). Build 5.1.0.1294 from Avatar > About, logged.
- Manage Devices 035, fresh run from Available workbooks > Chạy ca: Runner jumped to step 3 with the arrow on New Device; after opening the menu the ring matched the Camera menu item exactly ([1934,347,2100,387] CSS px) with the arrow above it; choosing Camera opened New Camera and the Runner moved to step 4/7 "Choose RTMP Stream" with no Next press, ring on Stream Source Type and the arrow drawn above the dialog. Closed with Cancel: 0 dialogs, Cameras still 46. No Save, no verdict saved (run left at step 4, draft empty).
- Commits pushed: `7b75ec0` Camera popover display fix (stage tests 22/22), `46e73c8` case 035 progression + shared Manage Devices steps + build log line (23/23). Working tree still holds the shared Rules guidance and the import step preview (popup), 23/23 locally, NOT verified on Chrome.
- Blocked: Rules workbook import and the per-case preview need the toolbar popup (file picker), which Claude in Chrome cannot open. Next: Vu imports `Test Cases/Rules_Note_Submitted_Automation_Test_Cases.xlsx` in the popup, reads the "Guided Steps: n, m" line under 004, starts 004; then Claude checks New Rule, Rule Name, Note Submitted and Note Templates arrows on the Project Rules page, Cancel, and commits the Rules + preview group.
- Not started: remaining targets (Alert/Action/Advanced/Ignore Duplicates, Subsite/SRA/RF, Project Notes, Alert Center, filters, Alert Details). Codex/agy were not used: rules `codex-helpers`/`agy-helpers` forbid giving them Chrome, git, or test-case content.

## Continuation 15:05 ICT — catalog, helper lane, probe of remaining targets

- Catalog (uncommitted, local 25/25): `catalog/index.json` lists Manage Devices (`/aware/manage/devices`) and Rules Note Submitted (`/aware/home`, `/aware/manage/projects`, `/aware/projects/project/:id/*`); the Rules xlsx is copied byte-identical from `Test Cases`. Background reads index.json on each request, so later workbooks need no reload. Manifest 0.6.7. NOT live: the loaded extension is still the old catalog (no `data-workbook` in its shadow root at 15:04) — Vu must press Reload once in chrome://extensions (Claude in Chrome cannot open chrome:// pages).
- Helpers: rules `codex-helpers`/`agy-helpers` gained a Chrome lane (commit `c1a4a4c`). Codex chrome mode smoke: no ADO tools, browser tool `mcp__cua_repl`; the real probe run reported "browser access host unavailable" (exec mode cannot reach the Codex app browser host) and did nothing. Claude did the probe. agy (hydrogen) extracted the workbook: 33 cases (001–033; 031–033 on the Permissions sheet), 100 steps; old Runner hints 34.
- Live probe (build 5.1.0.1294, project `00 Vu Project 06/25/2024` id 16681 — no AI_QA_TEST project exists in the Subsites Plural scope; nothing saved):
  - Project Rules: New Rule is an icon-only button `projects-rules-add-rule-to-project-button` (no aria-label/title; tooltip only) → the shared `exactName: 'New Rule'` hint could never match. Fallback by test id added (affects 001–007 s3, 030 s4).
  - New Rule wizard: stepper tabs Details / Trigger / Alert / Recipients (no Action or Advanced tab). Name `create-new-rule-input-name`; Next disabled until Name is filled. Trigger tab: "+ Action" `create-new-rule-button-add-action-2`, "Advanced (optional)" expand `create-new-rule-button-advanced-expand`, Ignore Duplicates `mat-select[data-testid="create-new-rule-select-ignoreduplicates"]` (default Never). Alert tab needs device/condition selections first (Next stays disabled). Note Submitted radio was disabled in this project (it already has an active "Note Submitted" rule). Wizard cancelled; temp name AI_QA_TEST_NS_PROBE not saved.
  - Alert Center: main sidebar `main-sidebar-item-alertCenter`; links `sidebar-item-link-_aware_alerts-center_info-alerts` / `_action-alerts`; search input placeholder "Search by device, rule name, rule title, trigger, or trigger condition" (no test id) on both lists; Filter `alerts-center-toolbar-filter-button`; header cards share `shared-ts-widget-table-toggle-quick-filter-status-action` (Info: "0 Note Submitted"; Action: status cards). Info columns include Rule Title and Rule Subtitle.
  - Project Notes: New Note `project-detail-note-button-add` (aria-label New Note) → menu items `project-detail-note-button-add-standard` / `-operational-log`. Menu closed with Esc, no note created.
  - Direct deep links into project or action-alerts routes rendered a blank page twice; navigating through the sidebar worked. Restored: project list search cleared (10 rows), no dialogs open.
- Guidance added (uncommitted, local 25/25): New Rule icon fallback; Next to Alert (Trigger tab Next); Open Rules; Alert Center entry / Info / Action links; Search the rule name; Note Submitted header card; Alerts filter panel; Notes navigation; New Note > Standard. Per-target `within`/`outside` path regex. Workbook hints now 57 of 100 steps.

| Step text | Cases/steps with a Runner hint now |
|---|---|
| Open Spaces > Projects > AI_QA_TEST project > Rules | 001–007 s2, 030 s3 |
| Click New Rule | 001–007 s3, 030 s4 |
| Enter Rule Name / Select the Note Submitted trigger | 002–004, 006–007 s4 / s5 |
| Read the Trigger Type options; Select both templates; Save; Open Note Templates again; Inspect Note Submitted | 001 s4; 003 s6; 003 s7; 004 s7; 005 s4 |
| Next to Alert | 006 s6 |
| Open the Rules list; Open Rules | 008 s1; 031 s2 |
| Notes navigation; New Note > Standard | 012–013 s1; 012–013 s2 |
| Alert Center entry (Info or Action) | 012–013 s4, 014–017 s2, 018 s1 |
| Search the rule name | 012–013 s5, 014–017 s3, 018 s2 |
| Info Alerts; Note Submitted header card; Alerts filter panel; Action Alerts | 019 s1; 019 s2; 020 s1; 032 s2 |
| Click Open 360 Plus (generic text match only) | 027 s3 |

- Manual (43 steps, 28 texts): sign-in/role, fixture or template creation, 007 s6 "Go through the steps", 009–011 Subsite/SRA/RF entry (not probed: needs those workspaces), note typing/Save, triggering, Activity/Overview/Home/Insights checks 021–024, assign/task/forward/email/C2 025–029, alert-details selection 022–023, 033 Activity item.
- Next: Vu reloads the extension once → Claude opens Workbook có sẵn on Manage > Projects, picks Rules Note Submitted, starts 004 (and 012/019) and checks each arrow live; then commit groups: (1) import preview, (2) catalog + Rules workbook, (3) shared Rules + Alert Center/Notes guidance. A project whose Note Submitted trigger is enabled is needed for 004 s5–7 (none confirmed in this scope).

## Shared steps implemented

| Workbook step | Cases and step numbers | Guided control |
|---|---|---|
| Open Spaces > Projects > AI_QA_TEST project > Rules | 001–007 s2, 030 s3 | Manage/Projects navigation, unique project or search, then project Rules. |
| Click New Rule | 001–007 s3, 030 s4 | New Rule button on Project Rules. |
| Read the Trigger Type options | 001 s4 | Wizard Details controls as needed to reach Trigger Type. The tester reads the options. |
| Enter Rule Name AI_QA_TEST_NS_<run ID> | 002–004, 006–007 s4 | Name input in New Rule. The tester types the fixture name. |
| Select the Note Submitted trigger | 002–004, 006–007 s5 | Note Submitted radio or Details Next as applicable. 002 retains its existing optional Note Templates hint. |
| Select both templates | 003 s6 | Note Templates selector. The tester chooses both values. |
| Open Note Templates again | 004 s7 | Note Templates selector after returning to the wizard. |
| Inspect Note Submitted | 005 s4 | Note Submitted radio when reachable. Absence or disabled state remains a manual check. |
| Open the Rules list | 008 s1 | Rules sidebar item in the current project. |

## Next coverage and manual steps

| Cases and steps | Follow-up |
|---|---|
| 001–007 s1, 030 s1–2 | Keep sign-in and role confirmation manual. |
| 003 s7–8 | Existing pilot Save hint remains. Actual Save and reopening the correct rule remain manual. |
| 004 s6 | Keep template creation manual. Verify the fixture before opening the template selector again. |
| 006 s6, 007 s6 | Verify Trigger → Alert Next and the Action, Advanced, and Ignore Duplicates tabs. Scope each target to the active wizard tab. |
| 009–011 s1 | Probe Subsite, SRA, and RF separately. Check each route, permission, and New Rule control before reuse. |
| 012–013 s1–5 | Probe Project → Notes, New Note → Standard, Alert Center Info/Action, and rule-name search. Note Save and specific template choices stay manual. |
| 014–018 | Reuse verified Alert Center landing and rule-name search. Keep Operational Log creation, note edits and saves, triggering, and project selection manual. |
| 019–020 | Probe Info Alerts, the Note Submitted header filter, the Alert filter panel, and Rule Name, Rule Title, and Rule Subtitle. Verify the header control label before trusting the generic text hint. |
| 021–024 | Probe Activity, Project Overview, Home Recent Alerts, Assign activity, Alerts details, and Insights Alerts. Keep icon inspection, alert selection, Time token and trigger setup manual. |
| 025–029 | Keep triggering, recipient selection, assigning, creating tasks, forwarding, email work, and C2 commands manual. The existing generic Open 360 Plus hint in 027 is a text match only. |

No workbook mapping rows were added. Use exact scoped selectors and a reachable target for any new arrow. Any compound step may guide the safe navigation entry while requiring the tester to complete the remaining actions.

## Helper probe 2026-12-12 15:20-15:30 ICT (Codex port 9231, agy port 9232, dedicated Chrome profiles; OBSERVED-BY-HELPER, Claude re-check pending)
### Probe results 2026-12-12 (helper-observed, Claude re-check pending)

| Case/step | Route | Control | Selector | Unique / visible / enabled | Result |
|---|---|---|---|---|---|
| 001–007 s3, 030 s4 | `/aware/projects/project/17240/rules` | Add rule button | `[data-testid="projects-rules-add-rule-to-project-button"]` | 1 / Yes / yes | PROBED |
| 002–004, 006–007 s4 | `/aware/projects/project/17240/rules` | Rule Name input | `[data-testid="create-new-rule-input-name"]` | 1 / Yes / yes | PROBED |
| 002–004, 006–007 s5 | `/aware/projects/project/17240/rules` | Details Next (empty Name) | `[data-testid="create-new-rule-button-next-4"]` | 1 / Yes / disabled | PROBED |
| 008 s1, 030–032 | `/aware/projects/project/17076/rules` | Rules sidebar link | `[data-testid="sidebar-item-link-_aware_projects_project_17076_rules"]` | — / — / — | PROBED |
| 030–032 | `/aware/projects/project/17076/rules` | Rules search input | `input[data-testid="projects-rules-on-search-mode-input"]` | 1 / Yes / yes | PROBED |
| 030–032 | `/aware/projects/project/17076/rules` | Column chooser | `button[data-testid="menu-columns-open-button"]` | 1 / Yes / yes | PROBED |
| 030–032 | `/aware/projects/project/17076/rules` | Rule row | `tr[data-testid="projects-rules-open-rule-action"]` | 1 / Yes / yes | PROBED |
| 030–032 | `/aware/projects/project/17076/rules` | Row actions (`...`) button | `button[data-testid="projects-rules-open-actions-menu-button"]` | 1 / Yes / yes | PROBED |
| 030–032 | `/aware/projects/project/17076/rules` | Deactivate / Alert Forward / Delete | `[data-testid="projects-rules-quick-on-activate-0-button"]`, `[data-testid="projects-rules-alert-forward-rules-button"]`, `[data-testid="projects-rules-delete-rule-button"]` | — / — / yes | PROBED |
| 009 s1 | `/aware/manage/subsites` | Subsites Plural link | `[data-testid="sidebar-item-link-_aware_manage_subsites"]` | — / — / — | PROBED |
| 009 s1 | `/aware/subsites/subsite/19252/rules` | Rules tab link | `a[data-testid="subsite-detail-link-tab-link"]` | 7 (tabs) / — / — | PROBED |
| 009 s1 | `/aware/subsites/subsite/19252/rules` | Search input | `input[data-testid="subsite-rules-input-quick-search-control"]` | 1 / Yes / yes | PROBED |
| 009 s1 | `/aware/subsites/subsite/19252/rules` | Add rules (`+`) button | `button[data-testid="subsite-rules-button-addrulestosubsite"]` | 1 / Yes / yes | PROBED |
| 009 s1 | `/aware/subsites/subsite/19252/rules` | Empty-state New Rule button | `button[data-testid="no-data-action-button"]` | 1 / Yes / yes | PROBED |
| 010 s1 | `/aware/manage/*` | Spaces/SRA sidebar item | — | 0 / No / — | NOT REACHABLE — absent from `Manage` sidebar |
| 011 s1 | `/aware/manage/*` | RF sidebar item | — | 0 / No / — | NOT REACHABLE — absent from `Manage` sidebar |
| 012–013 s1–2 | `/aware/projects/project/17240/notes` | New Note | `[data-testid="project-detail-note-button-add"]` | 1 / Yes / yes | PROBED |
| 012–013 s2 | `/aware/projects/project/17240/notes` | Standard | `[data-testid="project-detail-note-button-add-standard"]` | 1 / Yes / yes | PROBED |
| 014–017 | `/aware/projects/project/17240/notes` | Operational Log | `[data-testid="project-detail-note-button-add-operational-log"]` | 1 / Yes / yes | PROBED |
| 012–018 | sidebar | Alert Center | `[data-testid="sidebar-item-dropdown-alertCenter"]` | 1 / Yes / no `aria-disabled` | PROBED |
| 012–019 | sidebar | Info Alerts | `[data-testid="sidebar-item-link-_aware_alerts-center_info-alerts"]` | 1 / Yes / no `aria-disabled` | PROBED |
| 012–018, 032 s2 | sidebar | Action Alerts | `[data-testid="sidebar-item-link-_aware_alerts-center_action-alerts"]` | 1 / Yes / no `aria-disabled` | PROBED |
| 012–018 | `/aware/alerts-center/info-alerts`, `/aware/alerts-center/action-alerts` | Search input | `input[placeholder="Search by device, rule name, rule title, trigger, or trigger condition"]` | 1 / Yes / yes | PROBED |
| 019 s2 | `/aware/alerts-center/info-alerts` | Note Submitted header card | `[data-testid="shared-ts-widget-table-toggle-quick-filter-status-action"]` (text `Note Submitted`) | 10 total (1 text match) / Yes / no `disabled` | PROBED |
| 020 s1 | `/aware/alerts-center/info-alerts` | Filter button | `[data-testid="alerts-center-toolbar-filter-button"]` | 1 / Yes / yes | PROBED |
| 020 | `/aware/alerts-center/info-alerts` | Filter drawer | `[data-testid="info-alerts-filter-drawer"]` | 1 / Yes / — | PROBED |
| 020 | `/aware/alerts-center/info-alerts` | Rule Name Select | `[data-testid="info-alerts-rule-name-filter-select"]` | 1 / Yes / `aria-disabled=false` | PROBED |
| 020 | `/aware/alerts-center/info-alerts` | Rule Title Select | `[data-testid="info-alerts-rule-title-filter-select"]` | 1 / Yes / `aria-disabled=false` | PROBED |
| 020 | `/aware/alerts-center/info-alerts` | Rule Subtitle field | — | 0 / No / — | NOT REACHABLE — absent from Info Alerts filter drawer |
| 020 | `/aware/alerts-center/action-alerts` | Rule Name Select | `[data-testid="action-alerts-rule-name-filter-select"]` | 1 / Yes / `aria-disabled=false` | PROBED |
| 020 | `/aware/alerts-center/action-alerts` | Rule Title Select | `[data-testid="action-alerts-rule-title-filter-select"]` | 1 / Yes / `aria-disabled=false` | PROBED |
| 020 | `/aware/alerts-center/action-alerts` | Rule Subtitle field | — | 0 / No / — | NOT REACHABLE — absent from Action Alerts filter drawer |
| 021, 033 | `/aware/projects/project/17076/*` | Project Activity tab | — | 0 / No / — | NOT REACHABLE — absent from project sidebar, Overview, Details, and Reports |
| 021–024 | `/aware/projects/project/17076/dashboard` | Overview sidebar link | `[data-testid="sidebar-item-link-_aware_projects_project_17076_dashboard"]` | — / Yes / — | PROBED |
| 021–024 | `/aware/projects/project/17076/dashboard` | Info Alerts / Action Alerts widgets | `mat-card[data-testid="project-detail-info-alerts-widget"]`, `mat-card[data-testid="project-detail-action-alerts-widget"]` | 1 each / Yes / yes | PROBED |
| 021–024 | `/aware/projects/project/17076/dashboard` | Live Map / Collects / Insights widgets | `mat-card[data-testid="project-detail-dashboard-live-map-widget-desktop"]`, `[data-testid="latest-collects-card"]`, `[data-testid="project-detail-dashboard-insights-widget"]` | 1 each / Yes / yes | PROBED |
| 021–024 | `/aware/projects/project/17076/dashboard` | Files widget buttons | `button[data-testid="controls-file-widget-upload-files-button"]`, `button[data-testid="controls-file-widget-search-form-button"]`, `[data-testid="controls-file-widget-on-preview-file-action"]` | — / Yes / — (preview: 36) | PROBED |
| 021–024 | `/aware/home` | Recent Alerts filter component | `se-alerts-widget-filter[data-testid="recent-alerts-widget-filter"]` | 1 / Yes (after scroll) / yes | PROBED |
| 021–024 | `/aware/home` | Recent Alerts filter button | `button[data-testid="alerts-widget-filter-trigger"]` | 1 / Yes (after scroll) / yes | PROBED |
| 022–023 | `/aware/alerts/37882256/479939` | Alert Details title | `h3[data-testid="alerts-detail-title"]` | 1 / Yes / — | PROBED |
| 022–023 | `/aware/alerts/37882256/479939` | Add Comment toolbar / activity buttons | `button[data-testid="alerts-details-btn-add-comment"]`, `button[data-testid="alert-activity-add-comment-button"]` | 1 each / Yes / yes | PROBED |
| 022–023 | `/aware/alerts/37882256/479939` | Quick Actions / Comments History | `button[data-testid="main-secondary-toolbar-quick-actions-button"]`, `div[data-testid="alerts-activity-container"]` | 1 each / Yes / yes (button) | PROBED |
| 022–023 | `/aware/alerts/37882256/479939` | Info Alerts breadcrumb link | `a[data-testid="breadcrumbs-link-/aware/alerts-center/info-alerts"]` | 1 / Yes / yes | PROBED |
| 021–024 | `/aware/alerts-center/insights-and-kpis` | Insights & KPIs link | `[data-testid="sidebar-item-link-_aware_alerts-center_insights-and-kpis"]` | — / — / — | PROBED |
| 021–024 | `/aware/alerts-center/insights-and-kpis` | Period & More Actions buttons | `button[aria-label="Previous"]`, `Next`, `Month`, `Quarter`, `Year`, `All`, `More Actions` | 1 each / Yes / yes | PROBED |
| 021–024 | `/aware/alerts-center/insights-and-kpis` | Chart & Export buttons | `button[aria-label="Line Chart"]`, `Pie Chart`, `Export` | 2 each / Yes / yes | PROBED |

### Discrepancies with `shared_rules.md`

- **Rule Subtitle in alert filter drawers**: `shared_rules.md` lists probing `Rule Name, Rule Title, and Rule Subtitle` in the Alert filter panel (019–020). Both `[data-testid="info-alerts-filter-drawer"]` and the Action Alerts filter drawer contain only `Device Select`, `Rule Name Select`, and `Rule Title Select`; `Rule Subtitle` is absent from both drawers and appears only as an Info Alerts table column.
- **Activity tab**: `shared_rules.md` references `Activity` (021–024) and `033 Activity item`. No `Activity` tab or sidebar item exists in the project sidebar, `Overview`, `Details`, or `Reports`.
- **Spaces/SRA and RF**: `shared_rules.md` references `Spaces > Projects` and `009–011 Subsite/SRA/RF entry`. Neither `Spaces/SRA` nor `RF` exists in the `Manage` sidebar (which lists `Devices`, `KML Network Links`, `Live Links`, `Map Elements`, `FEMA IPAWS`, `Users`, `Sites qaweb360plus`, `Subsites Plural`, `Teams Flural`, `Project Plural Singu`).
- **Insights > Alerts**: `shared_rules.md` refers to `Insights Alerts`. There is no top-level `Insights` sidebar item; it is `Alert Center > Insights & KPIs` (`/aware/alerts-center/insights-and-kpis`), separate from `Reports > Alerts` (`/aware/reports-and-analytics/alerts-report`).
- **Alert Details**: `shared_rules.md` lists `Alerts details` / `alert-details selection 022–023`. Clicking an Info Alert row navigates to a full page (`/aware/alerts/<id>/<id>`) rather than a modal/drawer, with no Close button (return uses breadcrumb `a[data-testid="breadcrumbs-link-/aware/alerts-center/info-alerts"]`).
- **Home Recent Alerts filter button**: `shared_rules.md` lists `Home Recent Alerts` as unprobed. On `/aware/home`, the widget sits below the fold (`y: 829` before scroll), its outer `div.card-widget` has no `data-testid`, and its filter uses `se-alerts-widget-filter[data-testid="recent-alerts-widget-filter"]` and `button[data-testid="alerts-widget-filter-trigger"]`.
- **Project sidebar item list & Overview**: `shared_rules.md` refers to `Project Overview` alongside `Activity`. `Overview` is a project sidebar item (`/dashboard`), not a tab bar, and `sidebar-item-dropdown-_aware_manage_projects` contains 16 items: `Overview`, `Controller`, `Devices`, `Map Elements`, `Alerts`, `Collects`, `Files`, `Notes`, `Warrants`, `Target Plural`, `Dashboards`, `Reports`, `Details`, `Rules`, `Members Plural`, `Offline Maps`.
- **Empty-state Rules New Rule text**: `shared_rules.md` states `New Rule` is an icon-only button (`projects-rules-add-rule-to-project-button`). On an empty project Rules page (`/aware/projects/project/17240/rules`), `New Rule` text was also displayed; on empty Subsite Rules (`/aware/subsites/subsite/19252/rules`), `button[data-testid="no-data-action-button"]` ("New Rule") is present.
