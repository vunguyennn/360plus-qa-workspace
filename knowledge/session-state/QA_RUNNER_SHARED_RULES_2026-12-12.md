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
