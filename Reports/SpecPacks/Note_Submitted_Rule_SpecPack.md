# Spec Pack: Projects > [Project] > Rules > Trigger > Note Submitted (Story 161200, PLUS-5454 R5.0)

> Template v2. Built by Claude 2026-11-19 from live read-only ADO REST (story 161200, 2 tasks, 46 child bugs). **No UI scan yet**: the QA site stayed on a blank loading screen when the pack was written, so every row is `[REQ ADO nnn]` (task text or bug Expected Result). A UI probe is the next step (section 6).
> No passwords, tokens, cookies or `Account\` paths. Bug tickets contain tester logins; they were not copied.

| Field | Value |
|---|---|
| Owner | Claude (ADO read) |
| Reviewer | Vu Nguyen |
| Date | 2026-11-19 |
| Build (Avatar > About) | not read for this pack (no UI rows) |
| Environment | https://qaweb360plus.360awareqa.com/ |
| Account / role used | none yet |
| Related ADO items | Story 161200 (Closed; BA Logan Herrera; applies to Plus, Track, Protect, Collect, AFP); Tasks 161201 (UI), 161211 (BE); 46 bugs (section 7) |
| Status | Draft from ADO, for review |
| Suggested ID prefix | TC-NSR- |
| Attached files | None (no Figma attached to the tickets) |

**Tags:** `[REQ ADO nnn]` = task text, or bug Expected Result. `[GUESS]` = inference, needs BA.
**Scope:** QA tests 360 Plus only. Story statement: "As a user, I can configure a rule to trigger when a Note using a selected Note Template is submitted, so that I can receive an alert and investigate why the Note was created."

## 1. Requirement baseline
| ID | Statement | Source | Tag |
|---|---|---|---|
| R1 | A user can select **Note Submitted** as a rule trigger in Project > Rules > Create Rule. | 161201 | [REQ ADO 161201] |
| R2 | Trigger Type radio group: Check-in, Collect, Note Submitted, Geofence, Proximity, Route, SOS, Device Specific, FEMA IPAWS. Note Submitted sits after Collect. | 161201 UI table | [REQ ADO 161201, 161211] |
| R3 | The Note Submitted radio carries a "New" status marker. | 161201 UI table; bug 161826 | [REQ ADO 161826] |
| R4 | Selecting Note Submitted shows a "Note Templates" field as the first field in Trigger Details. Label "Note Templates". | 161201; bugs 161932 | [REQ ADO 161201, 161932] |
| R5 | Note Templates is an optional multi-select dropdown, placeholder "Select Note Templates", options = available Note Templates. | 161201; bug 161891 | [REQ ADO 161201, 161891] |
| R6 | One or more templates selected: the rule applies only to new Notes using the selected template(s). | 161201 | [REQ ADO 161201] |
| R7 | No template selected: the rule applies to any new Note submitted in the current Project (BE task text: Project/Subsite). | 161201, 161211 | [REQ ADO 161201] |
| R8 | A Note without a template must not trigger a rule configured for the templates selection "All" (bug 162413: "should not be triggered when No Template is selected for the submitted Note"). | bug 162413 | [REQ ADO 162413] |
| R9 | Saved Note Template selection is stored and shown again when the rule is reopened; if All Note Templates was selected the UI indicates all are selected. | bugs 161846, 162237 | [REQ ADO 161846, 162237] |
| R10 | When Select Template is Check All, a newly created Note Template is selected automatically. | bug 162052 | [REQ ADO 162052] |
| R11 | Only one Note Submitted rule per Project: a second rule with this trigger cannot be created; the radio is greyed out on Create when one exists, and stays available when editing the rule that already uses it. | bugs 161877, 161954 | [REQ ADO 161877, 161954] |
| R12 | Alert step reuses the existing step: Title, Subtitle, Message editable; defaults Title "[EVENT] Alert", Subtitle "[EVENT] Alert", Message "[EVENT] alert has been triggered from [ASSET]." | 161201 | [REQ ADO 161201] |
| R13 | The rule continues through the existing Alert and Recipients steps. | 161201, 161211 | [REQ ADO 161201, 161211] |
| R14 | Note Submitted shows Advanced (optional) and Ignore Duplicates, consistent with other triggers; the **Action** configuration (Action Trigger / C2 action) is removed or hidden for this trigger. | bugs 161960, 162218 | [REQ ADO 162218] (161960 says Action shown; 162218 supersedes, see Q-004) |
| R15 | Ignore Duplicates works: duplicate alerts within the set window (e.g. 1 minute) are ignored. | bug 162117 | [REQ ADO 162117] |
| R16 | Rules list shows Action Trigger / Action C2 values consistent with saved Action Details. | bug 162087 | [REQ ADO 162087] (see Q-004) |
| R17 | Tokens in Alert Detail text resolve: Time shows correct time; Speed, Location, Log, Lat etc. show data. | bug 162156 | [REQ ADO 162156] |
| R18 | Note Submitted trigger is removed in Subsites, SRA Workspace > Subsites/Projects, and Workspace RF > Create Rule. | bugs 161834, 161835, 161991, 162041 | [REQ ADO 161834, 161835, 161991, 162041] (task 161211 title still says Projects/Subsites, see Q-001) |
| R19 | Custom Role: with Notes > View unchecked, Note Submit is hidden from Create/Edit Rule and from the rule list. | bugs 162057, 162106 | [REQ ADO 162057, 162106] |
| R20 | A matching new Note creates an alert shown in Alert Center > Info/Action Alerts for that project. | bug 161888 | [REQ ADO 161888] |
| R21 | Info Alerts header has a "Note Submitted" filter; its count equals the number of listed results. | bugs 161886, 162428 | [REQ ADO 161886, 162428] |
| R22 | Alert filters: Rule Name / Rule Subtitle / Rule Title show Note Submitted alert data and only values of the current project; filtering by a Note Submitted Rule Title returns its alerts. | bugs 162045, 162245, 162429 | [REQ ADO 162045, 162245, 162429] |
| R23 | Home > Recent Alerts Trigger filter lists all trigger types incl. Note Submitted and FEMA. | bug 162217 | [REQ ADO 162217] |
| R24 | Note Submitted alerts use the Note icon in Activity panel, Project Overview alerts, Home Recent Alerts, Assign Alert activity and the Assigned email. | bugs 161827, 162042, 162047, 162475, 162098 | [REQ ADO 161827, 162042, 162047, 162475, 162098] |
| R25 | Alert Detail for Note Submit: Collect and Battery fields shown; Attachments field with attachment link under it; Additional Info shows only relevant info; Attachments section has "Drop a file to attach, or browse" area and Upload button. | bugs 162046, 162387, 162388, 162438 | [REQ ADO 162046, 162387, 162388, 162438] |
| R26 | Project > Overview > Insights > Alerts: Note Submitted alerts are included in Line and Pie charts. | bug 162180 | [REQ ADO 162180] |
| R27 | Alert Forward sends the notification to the configured recipient when a matching Note is submitted. | bug 162089 | [REQ ADO 162089] |
| R28 | Configured C2 action is sent with the alert when its condition is met. | bug 162095 | [REQ ADO 162095] (conflicts with R14, see Q-004) |
| R29 | Flash While Unassigned and Repeat Audio continue after page refresh while the Action Alert is unassigned; stop only after assignment. | bug 162065 | [REQ ADO 162065] |
| R30 | "Add Task" / Assign email: title "Note Submit Action Alert", message names the assignee and the alert; "Open 360° Plus" button opens the assigned alert/task page. | bugs 162408, 162099 | [REQ ADO 162408, 162099] |
| R31 | Custom Role: Note Submit Action Alerts are visible to roles with the right permission; Activity item navigates to Alert Detail, not Access Denied or User Detail. | bugs 161999, 162476 | [REQ ADO 161999, 162476] |
| R32 | EP data in Alert Detail loads within reasonable time after assign/unassign. | bug 162419 | [REQ ADO 162419] (no time limit, see Q-009) |
| R33 | Creating a Note in Project > Notes: the new Note is found after save (precondition for every trigger test). | bug 162728 | [REQ ADO 162728] |

## 3. Behavior (action -> result)
| ID | Action | Result | Req | Tag |
|---|---|---|---|---|
| B1 | Create Rule > Trigger Type > select Note Submitted | Note Templates field appears first in Trigger Details | R4 | [REQ ADO 161201] |
| B2 | Save rule with templates A and B, reopen | A and B shown selected | R9 | [REQ ADO 161846, 162237] |
| B3 | Save rule with no template, submit a Note with template A | Alert created | R7 | [REQ ADO 161201] |
| B4 | Rule with template A only; submit Note with template B | No alert | R6 | [REQ ADO 161201] |
| B5 | Rule All templates; submit Note without template | No alert | R8 | [REQ ADO 162413] |
| B6 | Create second Note Submitted rule in same project | Blocked: radio greyed out | R11 | [REQ ADO 161877, 161954] |
| B7 | Edit the existing Note Submitted rule | Trigger radio stays enabled | R11 | [REQ ADO 161954] |
| B8 | Edit an older Note | Does not trigger (user guide) | R7 | [GUESS] guide says edit does not trigger; Q-006 |

## 4. Business logic and rules
| ID | Rule | Source | Tag |
|---|---|---|---|
| L1 | Rule evaluates only new Notes in the rule's own Project; Notes in another project never trigger it. | 161201 | [REQ ADO 161201] |
| L2 | Note Templates selection narrows the rule; empty selection = all new Notes. | 161201 | [REQ ADO 161201] |
| L3 | Notes > View permission governs visibility of the trigger, rule list entry and alerts. | 162057, 162106 | [REQ ADO 162057, 162106] |

## 5. UX / layout
| ID | Item | Ref | Tag |
|---|---|---|---|
| X1 | Note Submitted radio placed right after Collect; "New" marker beside it. | 161201, 161826 | [REQ] (no measured baseline) |
| X2 | Note Templates is the first field in Trigger Details. | 161201 | [REQ] |

## 6. Open questions (BA / UI probe)
| ID | Question | Affects |
|---|---|---|
| Q-001 | Task 161211 says Projects/Subsites but bugs 161834/161835/161991/162041 remove the trigger from Subsites, SRA and Workspace RF. Confirm: Projects only? | R7, R18 |
| Q-002 | 161201 items 5 and 6 repeat the Alert/Recipients step; is default alert content different for this trigger? | R12, R13 |
| Q-003 | "Check All" in templates: what does the Note Templates field show for All (a chip, a checkbox)? Does it cover templates created later (162052)? | R9, R10 |
| Q-004 | Action configuration: 161960 wants Action shown, 162218 wants it removed, 162095 expects C2 sent. Which is final on the current build? | R14, R16, R28 |
| Q-005 | Is the Note Templates selection required to include a "No Template" option for Notes without a template (162413)? | R8 |
| Q-006 | Does editing an existing Note, or Operational Log entries, trigger the rule? | B8 |
| Q-007 | Exact text for the greyed-out state of the Note Submitted radio (tooltip?) when a rule already exists. | R11 |
| Q-008 | Exact Alert Detail "Additional Info" content for Note Submit alerts. | R25 |
| Q-009 | Time limit for "EP data loads reasonably" (162419). | R32 |
| Q-010 | Which Note data does [EVENT]/[ASSET] resolve to for a Note alert, and which tokens are supported (162156)? | R12, R17 |

## 7. Known bugs (all 46 Closed as of ADO read 2026-11-19; regression candidates, not exclusions)
161826, 161827, 161834, 161835, 161846, 161877, 161886, 161888, 161891, 161932, 161954, 161960, 161991, 161999, 162041, 162042, 162045, 162046, 162047, 162052, 162057, 162065, 162087, 162089, 162095, 162098, 162099, 162106, 162117, 162156, 162180, 162217, 162218, 162237, 162245, 162387, 162388, 162408, 162413, 162419, 162428, 162429, 162438, 162475, 162476, 162728.
