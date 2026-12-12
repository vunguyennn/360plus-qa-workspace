# QA Runner — Master plan: Guided Steps for ALL of 360 Plus (created 2026-12-12 ICT)

**Goal.** When any QA opens a 360 Plus test-case workbook in the QA Runner, every step that can be guided shows an arrow on the exact control, so the QA tests faster and with fewer mistakes. Scope = every workbook in `F:\Claude\Test Cases\` (36 files). Steps that must stay human (typing, Save, trigger, send, assign, devices, sign-in, judging a result) stay manual and are listed with a reason; the Runner never fabricates a verdict.

**Progress tracker (single source of truth):** `knowledge/session-state/qa_runner_queue.json`. Read it first in every new chat, then this plan. Only Claude edits it, and only after checking a helper's output.

## Roles
| Who | Does | Never does |
|---|---|---|
| Claude (orchestrator) | picks next workbook, writes briefs, reviews every diff, runs tests, live-checks arrows in the main Chrome (Claude in Chrome, extension loaded), commits/pushes per group, updates queue + checkpoint, catalog entry (`catalog/index.json`) | hands judgment to a helper |
| Codex (terra, medium) | P1 browser probe on its own Chrome (port 9231, profile `F:\Claude_codex_work\chrome_profile`, script `knowledge/tools/cdp.mjs`); code fixes with tests on COPIES | git, ADO, writes in the app, sign-in |
| agy (neon/hydrogen, medium) | P0 inventory and P2 hint drafting + tests offline on COPIES; may probe in its own Chrome (port 9232) when Codex is on offline work | same |
Helper Chromes cannot load the Runner extension (Chrome 159 ignores `--load-extension`); they are DOM probes only. Arrow checks are always done by Claude in the main Chrome after Vu reloads the extension.

## Pipeline per workbook (phases)
- **P0 Inventory (offline, agy):** parse the xlsx (zip: `xl/sharedStrings.xml` + `xl/worksheets/*.xml`; never Excel COM), list case/step texts, run `forStep` to mark existing hints, classify each step GUIDE-CANDIDATE or MANUAL(reason). Check the workbook is Runner format (same sheet columns as the Rules workbook); if not, mark `format: needs-conversion` and stop.
- **P1 Probe (Codex or agy Chrome, read-only):** reach each candidate through the sidebar (deep links render blank), record route, label, data-testid/stable selector, count, visible, enabled, rect, screenshot; open menus/dialogs then Esc/Cancel; PROBED or NOT REACHABLE with reason. Never Save/Create/Delete/Assign/Send, no typing except search boxes (cleared), no sign-in.
- **P2 Hints + tests (offline, agy or Codex on a copy):** one single control per hint, `data-testid` first, scoped by `path`, selectors only from P1 findings (never invented); compound steps guide only the safe navigation entry; add tests mirroring `tests/hints_new.test.cjs`; whole suite must pass.
- **P3 Verify + ship (Claude):** review diff, drop over-reach (case 024 example), copy into repo, run all tests, add the workbook to `catalog/index.json` (`paths` = routes where it applies), Vu reloads the extension, live-check each new arrow in the main Chrome (ring on the right control, no arrow when the target is absent), Chrome results recorded, commit + push per workbook, stage only its files.
- **P4 Checkpoint (Claude):** update `qa_runner_queue.json` (phase, counts, open items), append a dated line to the handoff file, commit.

## Two-agent pipeline (no collisions)
Run as a conveyor: while one helper probes workbook N (P1), the other drafts hints for workbook N-1 (P2) from the already finished probe findings, or inventories N+1 (P0). Rules that keep them apart:
1. One workbook per helper at a time; the queue file says who owns it (`owner`).
2. Each helper uses its own scratch dir `F:\Claude_<codex|agy>_work\<workbook-id>-<phase>` and its own Chrome port. Output only goes into that dir (`findings.md`, `mapping.md`, `unguided.md`, `report.md`, edited `ext/` copy).
3. Only `guided-steps.js` of the repo is shared; helpers edit COPIES, Claude merges (diff, test, commit). No two workbook merges at once.
4. Max 1 Codex + 2 agy at once (rules `codex-helpers`, `agy-helpers`); default is 1 + 1. Brief template lives in `F:\Claude_*_work\*\brief.md` of the finished rounds (devprobe, alertmap, hints, catfix) and in `knowledge/Codex_Playbook.md`, `Agy_Playbook.md`.
5. Quota out or refusal: stop that helper, do not retry in a loop, record `blocked: quota` in the queue and continue the other lane or do the work in Claude.

## Order of workbooks (priority = most used areas first)
1. In progress: Manage Devices, Rules Note Submitted, Alert Center Info/Action Alerts.
2. Core navigation and lists: Improved_Navigation, Projects_Warrants_Files_Notes_Rules_Targets, Sites_Grid, Subsite_Grid, Team_Grid, Site_Details, Subsite_Details_Test_Cases_Grouped, Team_Details, `User test case`, `map element test case`.
3. Settings: Workspace_Settings, Alerts_Settings (ALSET), Broadcast_Settings, Portal_Global_Settings_Workspaces_Reports, Encryption_Key (ENCKEY), Reach_Portal_Licensing.
4. Broadcast and audit: Broadcast_Events, Broadcast_Event_Response, Audit_Logs_Broadcast_Events, Audit_Logs_View_Page.
5. Map, reports, media, misc: Map_Annotate_Pen, Map_Cesium_Bookmarks_RF_Playback, Route_Enhancements, Reports_Analytics, Export_Project_Data, Interactive_Dashboards, Operational_Log, Archive_Device_Log, Media_Player (MEDIA), Push_To_Talk_Zello, Shell_Help_Search_Dashboards_Misc, ANZCTC_Icon_Set, REST_API_R5.0 (API: likely mostly manual).
Skip rules: steps needing a physical device or stream, typing, Save/Create/Delete, sends, trigger, sign-in/role, C2, or judging a result are MANUAL. Broadcast steps never send from a helper.

## Definition of done per workbook
Every step has either a verified hint (live-checked arrow) or a MANUAL reason; counts "guided / manual / total steps" recorded in the queue; tests pass; catalog entry added; popup import preview line matches; vi strings present; committed and pushed; queue + handoff updated. A step is never marked guided from helper observation alone.

## Known issues and decisions already made
- Manage Devices 035 verified live (Camera menu arrow). Rules 004 s2-5 verified live; s5-7 need a project without Note Submitted and a typed fixture name (not allowed for helpers; Claude or Vu does it, then Cancel).
- Rules 020 mentions Rule Subtitle, but the Info/Action filter drawers have no such field (ask BA / revise case). Activity tab, Spaces/SRA and RF were NOT REACHABLE on the QA workspace (009 Subsite only is hinted).
- 024 Insights step left manual: the Alert Center "Insights & KPIs" page is a different surface from the project Overview Insights widget.
- Popup import preview cannot be opened by Claude; Vu checks it once per workbook or the unit test is accepted.
- Pending rule edit: `codex-helpers`/`agy-helpers` still say "one browser driver at a time on the user's Chrome". The dedicated-profile ports (9231 Codex, 9232 agy) are the approved way for parallel helper probes (Vu 2026-12-12); update the rules text when this plan is next touched.
- Pending QA decision list for catalog.js: catalog fixes are unit-tested only; live check after the next extension reload.

## How to resume (new chat)
1. Say: "đọc QA_RUNNER_MASTER_PLAN.md và qa_runner_queue.json rồi làm tiếp".
2. `git log -5`, run the suite (`cd Tools/QAChromeExtension && node --test --test-isolation=none --test-timeout=15000 tests/*.test.cjs`).
3. Check helper Chromes: `node knowledge/tools/cdp.mjs 9231 tabs` (and 9232). If dead, relaunch with the flags in `QA_RUNNER_HANDOFF_2026-12-12.md` section "Helper Chrome" and ask Vu to sign in (never type passwords).
4. Take the first queue entry whose phase is not `done`; continue at the phase named there. Scratch dirs of unfinished rounds are listed in the queue (`scratch`), not deleted until merged.

## Multi-Codex mode (3-4 Codex accounts in parallel; Vu 2026-12-12)
Needed before it runs (Claude does these when Vu confirms the accounts are logged in):
1. `codex-run.sh` currently allows ONE Codex run per machine (lock `~/.codex-locks/codex.lock`) and rule `codex-helpers` says 1 run. Change to N slots: lock `codex-<slot>.lock` per `CODEX_HOME`/account, new slot names `a1..a4`, and update rule `codex-helpers` (max N Codex, effort medium, models luna/terra only). Each account uses its own `CODEX_HOME`; never read or copy `auth.json`.
2. One browser lane per agent: port 9231 (a1, existing profile), 9233 (a2), 9234 (a3), 9235 (a4); profile `F:\Claude_codex_work\chrome_profile_<slot>`; Vu signs in to QA once per window. Launch flags: see queue `helper_chrome`. A helper never touches another port.
3. Ownership by workbook: the queue `owner` field names the slot; one workbook per agent; scratch `F:\Claude_codex_work\<slot>\<workbook-id>-<phase>`. Claude assigns the next unowned workbook from `queued_in_order` and the `P1` entries.
4. Suggested first assignment: a1 Subsite_Grid P1, a2 Team_Grid P1, a3 Projects_Warrants_Files_Notes_Rules_Targets P1, a4 Site_Details P1 (reuse Sites_Grid findings: the grid workbooks share the same controls, so each agent should first diff against `F:\Claude_codex_work\sites-probe\findings.md` and probe only what differs). agy stays on P0/P2 offline drafting for finished probes.
5. Claude is the only merger of `guided-steps.js`, the catalog and the queue; helpers deliver `findings.md` / `mapping.md` / edited copies. Merge one workbook at a time, full suite must pass, commit per workbook.
6. Shared QA data: all agents are read-only, so they do not collide; any remembered UI state (page size, sort, filters, columns) a helper changes must be restored and reported. If the QA account shows a conflict (session kicked out), stop and report.
