# Broadcast Templates — Clarification probe (UI, read-only)

**Date:** 2026-11-17 · **Build:** 5.0.0.1152 (Avatar > About) · **Env:** https://qaweb360plus.360awareqa.com/ · **Account:** ntranhoang.vu@gmail.com · viewport 1707x811, DPR 1.125
**Scope:** observations to answer the open questions in `Broadcast_Templates_Open_Questions_Need_Verification_20261117.md`. Nothing was saved or sent (wizard cancelled; Follow-Up and Edit dialogs cancelled). These are OBSERVED behaviours, not confirmed requirements: BA still decides expected results.

| Q | Observation (build 5.0.0.1152) | Status |
|---|---|---|
| Q-014 | Questionnaire step with 0 questions: `Next` disabled (same as Event 075). New Question, Single Selection and Multi-Select, 0 options: `Add Question` is ENABLED but click shows dialog "Invalid Answers - Please provide at least one valid answer option." Same for 1 empty option. Single Selection with 1 option ("Yes") saved OK. Multi-Select with 1 option ("Opt A") saved OK. Differs from Event 081 (button disabled): here validation fires on click. | Min = 1 valid option observed. Ask BA: is click-time dialog intended? |
| Q-015 | Q2 with Display Rule on Q1. Remove Q1: dialog "Unable to remove question - Q1 cannot be removed because it is used as a Previous Question by: Q2." Drag Q2 above Q1: dialog "Unable to move question - Q2 can not be moved to order 1 because of its display rule dependencies." Parity with Event confirmed for the two dialogs (note wording "can not"). Save/Cancel persistence of an unreferenced delete: not tested. | Parity confirmed (blocking). |
| Q-017 | Settings > Customize > Recipient Lists has 4 Inactive lists (Test recipient 1123, Test123, SV Testing 1, Copy of SV Test123xxxedkit (1)). Template recipient-list dropdown showed Active lists only in the visible window; "Copy of SV Test123xxxedkit (1)" is missing where alphabetical order would place it. Not checked: search by name in dropdown, a list turned Inactive after selection, Event creation resolve. | Partial: inactive not offered. Sub-questions 2 and 3 open. |
| Q-020 | No `maxlength` attribute on Template Name, Description, Title, Subtitle, Message. UI accepted 600 chars (Name/Title/Subtitle) and 6000 chars (Description/Message), no validation error. Server-side limit not tested (would need Save). | No UI limit; server limit unknown. |
| Q-026 | Tick "Include all workspace users" shows text: "Includes all current workspace users when the broadcast is created. Individual users, AD groups, and security roles are already included." Rows: All Workspace Users Count 241, User (own account) Count 1. Review Total Selected = 281 with the user row, and still 281 after removing the user row (confirmed 1-1 of 1). So an individual user already in All Workspace Users is not added again. Also Total 281 != row count 241 (Push 28, Email 234, SMS 19): Total is not the row sum; ask Dev what 281 counts. Not tested: AD Group + Security Role overlap; User vs Smartphone. | Dedupe for All Users + individual: supported. Q-026.2/.3 open; explain 281. |
| Q-028 | Questionnaire step empty state button: `Add question` (lowercase q) plus round `+` button. New Question dialog title "New Question"; inner button `Add Question`, disabled while Question empty. Edit Question dialog / `Save Question` not opened (the Edit action of a saved row was not clicked). | New: `Add Question` in dialog confirmed. Edit label open. |
| Q-029 | Broadcast Events > Active row Quick Actions: Make a Copy, View Details, History, Complete, Cancel, Send Follow-Up. `Send Follow-Up` dialog fields: Follow-up Reason*, Recipients* (default "All original recipients (7)"), **Broadcast Template** dropdown (between Recipients and Title; pre-filled "Vu - Question Easy - PDF"), Title*, Delivery toggles, Response Mode (disabled, Questionnaire), button `Send Now`. Draft row click opens `Edit Broadcast Event` at Details (steps Details, Recipients, Review, Send or Schedule; Broadcast Template dropdown first). No Scheduled/Completed events exist today (0 and 0), so those entry points were not tested. | Follow-Up template control located. Scheduled/Completed not testable now. |
| Q-030 | Not tested: no approved French baseline; switching language changes the user preference (out of scope). | Open |
| Q-032 | Added a valid long email recipient (name 107 chars). Recipient table columns (px, viewport width 1707): Name 356-1228, Type 1228-1392, Contact/Identifier 1392-2254, Count 2254-2324. Contact and Count start beyond the viewport right edge (about 547 px and 617 px to the right) and are not visible. Reproduces the reviewer note as ACTUAL behaviour. Whether it is a defect depends on BA Expected. Side finding: email with local part over 64 chars gives "Invalid email address". | Actual reproduced and measured; Expected needs BA. |

## Side observations
- Template create requires Category and Priority (Priority defaulted to Low after selecting Category; Next stays disabled until both set).
- Response Mode options: None, Standard Response, Questionnaire; selecting Questionnaire adds a Questionnaire step (5 steps total).
- Review step reads "Please review the details below before sending or scheduling this broadcast." on a Template (wording mentions send/schedule).

## Test data
No records created or modified. Template wizard `AI_QA_TEST_CLARIFY_20261117` and the draft Event edit were cancelled without saving.

## Round 2 (data created, authorized by user) — 2026-11-17, build 5.0.0.1152
Data created (all `AI_QA_TEST_`): Recipient List `AI_QA_TEST_RL_CLARIFY_20261117` (1 member = own account; now set Inactive), Broadcast Template `AI_QA_TEST_TPL_RL_CLARIFY_20261117` (Standard Response, Email only), Event "AI_QA_TEST_ title" scheduled 2026-12-31 11:00 AM ET then Cancelled with No Follow-up (status Canceled, Recipients 1 of 1). No notification sent.

| Q | Observation |
|---|---|
| Q-017.1 | Template recipient-list search "SV Test" returns "No results found" although Inactive lists "SV Testing 1" and "Copy of SV Test123xxxedkit (1)" exist; an Active list (own) is found. Inactive lists are NOT offered. Confirmed. |
| Q-017.2 | Choosing a Recipient List on a Template expands it into its MEMBERS (table shows User row, Count 1), not the list name. After the list was set Inactive, the saved template still shows the same member (Edit > Recipients). Template stores members, not a list reference. | SUPERSEDED 2026-12-01 by Spec Pack Recipient_Lists B36 (build 1250: Template follows the list live).
| Q-017.3 | Creating an Event from that template carried the member (Recipients step shows User row; Review shows email 1; Events list shows Recipients 1 of 1). An Inactive list has no effect because members were already copied. Note for BA: confirm that "copy members at selection time" is intended (later list edits will not propagate). |
| Q-029 | Scheduled event: row click opens `Edit Broadcast Event` (no Save as Draft button, unlike Draft); Quick Actions = Edit, Make a Copy, History, Cancel, Delete (no Send Follow-Up). Entering a schedule needs date as YYYY-MM-DD and 12-hour time. Cancel dialog defaults to "Send Follow-up" (would notify) with fields Cancel Reason*, Recipients, Broadcast Template; "No Follow-up" is a radio option. Completed state not reached (needs Send Now). |
| NEW Q-033 | Review step "Total Selected" does not match recipients: template/event with one list member shows Total Selected 17, Email 1, "All 17 recipients will receive this broadcast", while the Events list shows 1 of 1. Earlier All Workspace Users (row 241) showed Total 281. Differences +16 and +40 are unexplained. Needs Dev: what does Total Selected count? Possible defect in Review count (CS-007: do not send when Total is larger than chosen recipients). |

## Round 3 (UI + network, build 5.0.0.1152) — 2026-11-17
Extra data created (all `AI_QA_TEST_`): templates `AI_QA_TEST_TPL_BIS_C_20261117_N...` (Name 255 chars, id 215), `AI_QA_TEST_TPL_Q15_20261117` (Questionnaire, Q1 only after test); recipient list `AI_QA_TEST_RL_CLARIFY_20261117` now has 2 members (User + ai.qa.test.list.member2@example.com), still Inactive. No send. Template TPL_RL_CLARIFY unchanged.

| Q | Observation |
|---|---|
| Q-037 (Total Selected) | Total counts DESTINATIONS PER CHANNEL, not recipients. Email-only recipient: Total 1 / Email 1. One User (own account) with Push+Email: Review Push 16, Email 1 -> Total 17. User + email: Total 18 = Push 16 + Email 2 + SMS 0. All Workspace Users: Push 28 + Email 234 + SMS 19 = 281 (row Count 241). With Push toggled OFF in Details the Review hides the Push line but Total still includes the 16 push (Total 17 with Email 1 shown), so Total and the visible channel lines disagree. Events list shows Recipients "1 of 1" for the same event. Row `Count` (1) is not the destination count. |
| Q-028 | Edit Question dialog: title "Edit Question", button `Save Question` (disabled until a change), plus `Cancel`. New Question dialog button is `Add Question`. |
| Q-020 (backend) | POST /SEBroadcastTemplates returns 400 and PATCH returns 400 for long values, and the UI closes the wizard silently: no error message, nothing saved (list count unchanged). Name 600 chars -> 400. Name 255 -> 201 Created. Description 6000 -> PATCH 204 (accepted). Title 600 + Subtitle 600 + Message 6000 -> PATCH 400 (which of the three is not isolated). Exact Name limit is between 256 and 599; Title/Subtitle/Message limit not isolated. DEFECT candidate: no client validation and no error feedback on a server rejection. |
| Q-015 | Removing an unreferenced question (Q2) in Edit Template has no confirmation. Cancel the template dialog -> reopen: Q2 still present (rollback). Remove then Save -> reopen: Q2 gone (persisted). |
| Q-017.2 | Template keeps a snapshot: after adding a second member to the source Recipient List (and list Inactive), the saved template still shows only the original member. Source-list edits do not propagate. | SUPERSEDED 2026-12-01 by Spec Pack Recipient_Lists B36 (build 1250: Template follows the list live).
| Side | Review step "Event Details" panel: long Template Name/Title/Subtitle/Message overflow horizontally past the panel (values cut off by the Category/Priority column). New Template wizard step jump by clicking step header is allowed when editing. Emails with local part over 64 chars are rejected client-side. |
| Not done | Q-026 AD Group + Security Role overlap (no known shared membership), User + Smartphone overlap (owner of smartphone unknown), Q-029 Completed event (needs a real Send Now, paused by count anomaly), Q-030 (language switch changes user preference). |

## Round 4 — build 5.0.0.1156 (build changed from 1152 during the session; Avatar > About re-read 2026-11-17)
Data touched: template id 215 (`AI_QA_TEST_TPL_BIS_C_...`, Name 255) edited, now Title 255, Subtitle 255, Description 6000, Message about 6000 (all persisted). Wizard `AI_QA_TEST_RL_EMAILLEN_PROBE` cancelled (not saved). No send.

| Q | Observation on 1156 |
|---|---|
| Q-039 | Email Address, local part 64 chars: accepted, row added to Recipients. Local part 65 chars: not added (stays in the field). Earlier a 109-char local part showed "Invalid email address". Boundary 64 accepted / 65 rejected matches the RFC 64-char local-part limit; BA has not stated the rule. |
| Q-020 | Same silent failure on 1156: Title 600 chars alone -> PATCH 400, dialog closes with no message, nothing saved. Title 255 + Subtitle 255 + Message ~6000 + Description 6000 + Name 255 -> saved and persisted after reopen. So Name and Title limits are each between 256 and 599; Subtitle 600 not isolated; Message and Description accept 6000. |
| Q-037 | Not fixed on 1156: template with 1 email + own User, Email-only delivery -> Review Total Selected 18, Email 2 (User adds 16 hidden Push destinations). |
| Q-015/Q-014/Q-028/Q-017 | Not re-run on 1156 (observed on 1152). |

## Round 5 — verification of the Round 4 summary (builds 1156 then 1158)
Build re-read: 1156 at start, **5.0.0.1158** at the end (site redeployed twice; a frontend toast "New update available" appeared mid-test and a reload derailed one wizard run: stray clicks opened Help tabs and a template Edit dialog; Settings > General was checked afterwards, nothing changed or typed there; extra tabs closed). Wizard runs were cancelled, no send.

| Q | Result |
|---|---|
| Q-020 | VERIFIED on 1156 with network: Name 600 alone -> PATCH 400; Title 600 alone -> 400; Subtitle 600 alone -> 400; Title/Subtitle 255 + Message ~6000 + Description 6000 + Name 255 -> saved and persisted. UI gives no message on 400. |
| Q-039 | VERIFIED: local part 65 chars -> red "Invalid email address." appears after Enter/blur and no row is added; 64 chars accepted (round 4). |
| Q-014 | VERIFIED: Next disabled with no question; Single Selection with 0 options: Add Question click -> dialog "Invalid Answers - Please provide at least one valid answer option."; 1 option "Yes" accepted. |
| Q-015 | VERIFIED: Remove Q1 (Q2 depends) -> "Unable to remove question - ... cannot be removed because it is used as a Previous Question by: ..."; drag Q2 above Q1 -> "Unable to move question - ... can not be moved to order 1 because of its display rule dependencies." (the first drag attempt gave no dialog, the second did). |
| Q-037 | CHANGED on 1158: template 215 (Email-only, User + email) Review shows Total Selected 2, Email 2 (on 1152/1156 it was 18 / 2), but the sentence still reads "All 18 recipients will receive this broadcast". Total now follows enabled channels; the sentence is inconsistent. Push-ON case not re-run on 1158. |
| Not re-run | Q-017, Q-026, Q-028, Q-029, Q-030, Q-032, Q-038 (Round 1-3 observations stand; Q-029/Q-026/Q-030 never tested). |

## Round 6 — build 5.0.0.1160 (2026-11-17, Claude) and suite revision
Template 215 (`AI_QA_TEST_TPL_BIS_C_...`, User + email, Email-only) opened in Edit, nothing saved (Cancel; reopened: Push still OFF).
| Q | Result on 1160 |
|---|---|
| Q-037 | Email-only: Total Selected 2, Email 2, sentence "All 18 recipients will receive this broadcast" (same as 1158). Push toggled ON without saving: Push 16 + Email 2, Total 18, sentence "All 18". Rule: Total = sum of enabled channel destinations; the sentence always counts every channel (defect candidate when a channel is off). |

**CLAR-BT-001** (QA lead, 2026-11-17): observed build behaviour is used as the Expected Result (no BA wait). Applied in `Reports/SpecPacks/GPT/V3.5/BTPL/TC-BTPL_Broadcast_Templates_V3_5_Round6_20261117.xlsx` (IDs kept; revision list `BTPL_Round6_revisions.txt`): 32 cases resolved (Q-014, Q-015, Q-017, Q-020 input/persist, Q-029 Cancel dialog, Q-037 formula, Q-039). Still NEED VERIFICATION (9): TC-BTPL-244, 246, 247, 257 (silent Save failure, Q-020), 256 (sentence vs Total, Q-037), 135 (Q-032 layout), 251 (Q-038 layout), 236 (Q-026 AD Group + Role overlap untested), 197 (Q-030 French baseline).
