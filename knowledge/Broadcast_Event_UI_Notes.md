# Broadcast Events — UI notes from the full regression (2026-10-22, build 5.0.0.920)

Report: `Reports\Broadcast_Full_Regression\Broadcast_Event_Full_Regression_Report.html` (80 cases). Skill: qa-broadcast-e2e.

## Safety
- Read the Review step counts every time. A Broadcast Template can carry its own recipients (template "Vu Template - Test Replacement Token" added 17 more, Review = 18); never send when the total exceeds the approved recipient.
- Direct email entry (vunguyen@appvity.com) gave Review 1 / Push 0 / Email 1 / SMS 0 and one email in Outlook within ~2 min. Complete / Cancel without follow-up sends nothing.
- "Make a Copy" persists a Draft immediately (even if the dialog is cancelled) and the list does not refresh until reload; delete your own copy.
- Scheduling with a past time is accepted and sends at once: do not use it unless that is the test.

## Page map
- List `/aware/alerts-center/broadcast-events/list`; details `/<id>/list`; history `/<id>/history`; response page `/broadcast-event-response` (opened from the email button "Respond to Broadcast", new tab).
- List range: Today / Week / Month / All (+ "..." > Date Range). Sort and range persist per user. All range (430 events) loads in 10-25 s.
- Create dialog steps: Details, [Questionnaire], Recipients, Review, Send or Schedule. Dialog = `mat-dialog-container`; form inputs accept the native-setter + input/change/blur events; recipient email/mobile are added with an Enter keydown.
- Date picker greys out past days; the date field ignores typed text. Time field accepts typing (hh:mm + AM/PM button).
- Quick Actions: Draft = Edit, Make a Copy, History, Delete; Scheduled adds Cancel; Active = Make a Copy, View Details, History, Complete, Cancel, Send Follow-Up; Completed = Make a Copy, View Details, History, Send Follow-Up; Canceled = Make a Copy, View Details, History.
- Questionnaire: Display Rule only after a select-type question; Q conditional on previous single selection; response page hides/shows it live.
- Details toolbar (Active): Complete Broadcast, Send Follow-Up, Cancel Broadcast. Questionnaire chips = "Responded" (no Need Help).

## Known behaviors to expect (not bugs unless the rule changes)
- Sorting: server collation (blank titles first), Priority alphabetical, Delivery Channels not sortable.
- Closed Complete/Follow-up original response link shows content only (no controls, no message).
- Month export header ends 22:59 (same in Action Alerts); see `Excel_Export_Header.md`.

## Candidate defects found (not filed)
Header Completed count vs rows under Category/Priority filter; Event Completed/Canceled Activity Date and list Sent Date not updated; Make a Copy loses channels/response mode; stale list after Make a Copy. Active bugs: 163229, 163326 (digest 2026-11-03 lists both as Closed; a Closed state is not proof of a fix, re-read ADO and retest before relying on it).

## Added 2026-10-29 (build 5.0.0.942-951)
- New event button = `+` at the top right of the list (first click can only show a tooltip, click again). Details step: Broadcast Template combobox (88 options, pick by `mat-option` text), Title/Subtitle/Message textboxes, Push/Email/SMS switches, Response Mode; scroll for Upload PDF, Category, Priority (Priority defaults from Category). Next stays disabled until Category and Priority are set.
- Recipients step: Email Address field + Enter adds a row; "Recipient List" dropdown has checkboxes (clicking the checkbox ticks it and adds the list; Escape keeps the dialog). Table header checkbox selects all, "Remove selected" removes ticked rows. Review: read Total/Push/Email/SMS; the Review Next button can sit at a different y (screenshot first).
- Template recipients: see CS-011 (22 recipients from a 1-recipient test).
- Operator details: URL `/broadcast-events/<id>/list`; Questionnaire answers are columns (Question 1..N) after Response, Response Time, Additional Comments.
- Audit log: Reports > Audit Logs > Record Management; search by event id; Entity Types includes Broadcast Event Response; format reference `Audit_Log_Format.md`.
- Test data created (never resend or delete; history must stay): event 2319 `AI_QA_TEST_AUDIT_RETEST942_RESP` (email, Active, 1 response), event 2320 `AI_QA_TEST_QUESTEASY_PDF_942` (questionnaire, Active, 1 response), Draft copy of `AI_QA_TEST_BCFULL_A_FOLLOWUP1`. Active events "Emergency Alert Standard Response" and `AI_QA_TEST_BT_DRAFT_*` belong to other testers.

## Review step counts per selected user (rule from the user, 2026-10-30)
- Email: a selected user always counts +1 (the username is the email address).
- SMS: +1 only when the user's profile has a phone number; no phone number = 0.
- Push (Mobile App): counts when the user has logged in to the 360 Plus mobile app, so ONE user can show 15 push notifications. This is normal and NOT a bug: BE cannot tell where the user logged in, so it is not checked closely.
- Therefore in the Review step "Total Selected / Push / Email / SMS" for one chosen user, a Push value above 1 is not a defect. Only compare Email (1 per user) and SMS (phone present or not).

## Regression on build 5.0.0.1016 (2026-10-30) - what changed vs 920
- FIXED / now PASS: header counts equal the rows under Category/Priority filters (old F-1, bug 162344); Make a Copy keeps channels and Response Mode (163340) and the Draft shows at once without reload (163341); Add Question for a Single Selection without options is blocked with "Invalid Answers"; questionnaire answers are visible in the details table as columns (in the reordered question order).
- STILL FAILING: Completing an event does not update the History Activity Date (stays at the original send time) nor the list Sent Date (rules B002-REACH-04 "most recent activity" and B003-HIST-03). Bug 163339 (filed 2026-10-22) returns TF401232 "does not exist or no permission": ask the user whether to re-file. History "Event Sent" row shows the CURRENT Response Rate / Need Help instead of the values at activity time (B003-HIST-03).
- Active bugs to exclude: 163539 (Share Live Link, user with multiple locations), 163542 (Recipients Location shows more than 6 decimals: 10.8141130941703), 162999 (template recipients list shows inactive users/smartphones), 163509 (response page loads forever after Reach license expires). 163164 is REST API (Resolved).
- Questionnaire builder: reorder by drag; moving Q3 above its rule source Q2 is blocked ("can not be moved ... display rule dependencies"); removing Q2 used by Q3 is blocked; Edit loads values and Save stays disabled until a change.
- Location of a response: the Recipients Location/Address/Reported Ago columns stay "—" when the response page did not receive the browser location. Responses submitted from automation (no geolocation permission) gave "—" for both email (event 2363) and SMS (event 2364). The earlier SMS responder +15202762353 with 10.8141, 106.672 was a real phone/browser sharing location. Two decimals-length difference vs devices is bug 163542.
- Adding the mobile number +15202762353 (VoIP): first Enter shows "Warning - Invalid mobile number, type is VoIP." and does not add; the second Enter adds the row. Review then reads Total 1, SMS 1.
- Escape pressed while a question-row menu is open closes the whole Create wizard with nothing saved (same as Cancel, no confirmation).
- Test data left (own, status Active so a real phone can respond): event 2363 AI_QA_TEST_REG1016_QUEST (email, questionnaire), event 2364 AI_QA_TEST_REG1016_SMS (SMS to +15202762353). Event 2319 AI_QA_TEST_AUDIT_RETEST942_RESP is now Completed.

## Follow-up / Complete / Cancel behaviour (regression 2026-10-30, builds 1016 and 1019)
- Dialogs: Complete and Cancel default to "Send Follow-up" (reason required, Recipients "All original recipients (N)", channels prefilled from the original, title prefilled with the LATEST title). "No Follow-up" hides the form and shows "No follow-up message will be broadcasted to recipients." Send Follow-Up on a COMPLETED event opens with all channels off and Response Mode None.
- History (rule B003-HIST-02): Complete/Cancel WITH follow-up = ONE "Event Completed"/"Event Canceled" row, no separate "Follow-Up Sent"; standalone follow-up = "Follow-Up Sent". Activity Date is correct when something is sent; WITHOUT follow-up it keeps the last send time (known failure F-5).
- Activity panel (bell): a user recipient gets ONE item per event; a follow-up UPDATES that item ("Updated Broadcast - <new title>") instead of creating another (B002-REACH-11). Only user recipients get Activity items (email/SMS-only recipients do not).
- Recipients search in the create wizard: an apostrophe in the query ("Testing' User 23") never returns; use "User 23".
- Location column: a user with several devices shows "Multiple" with an info icon (event 2365).
- Events left (own): 2363 Canceled, 2364 Completed, 2365 Canceled, 2319 Completed + follow-up. No Active test events remain.

- Filed 2026-10-30: bug 163543 (New, assigned Vu Nguyen, parent 161037, Found In 5.0.0.1019): Recipients User or AD Group search never returns when the text contains an apostrophe. Evidence: Reports\Bug_User_Search_Apostrophe\.

## Design reference (Figma exports, saved 2026-11-13)
- Create/Edit, Follow-Up/Cancel/Complete, Recipients, Activity, History, Add Question, Email and SMS templates: `Figma\Broadcast_Events_PLUS-5207\`. Event response page: `Figma\Event_Response_PLUS-5817\`. Template settings: `Figma\Broadcast_Templates_PLUS-5047\`.
Mockup = design intent: a mismatch is DESIGN_CLARIFICATION unless a written requirement says otherwise (`Visual_Design_Policy.md`); layout claims still need measurement. Index: `Figma_Mockup_Index.md`.

## Bug state, VERIFIED-ADO 2026-11-13 (live read; supersedes older "Active" lists in this note)
- **Active:** 163657 (Activity Panel > Respond to Broadcast detail stuck loading), 163838 (event allows navigation when all delivery channels are disabled).
- **Resolved (retest before relying):** 163816 (Schedule for Later: missing validation message).
- **New:** 163818 and 163819 (selected Recipient Lists are expanded into individual recipients, in templates and in events; likely related to the "template adds recipients" behaviour, BA-08: inference, not confirmed), 163821 (PDF attachment cannot be downloaded from the response page in Safari on macOS), 163543 (Create > Recipients), 163509 (360 Reach license expired: SMS/Email response page; New, not Active), 163735 (DEMO, role: SignalR updates missing in Activity panel).
- **Closed (cited here before):** 162344, 162999, 163229, 163326, 163340, 163341, 163539, 163542, 163164. Closed is not proof of a fix: retest on the current build. 163339 could not be read from ADO this time (was New earlier).
- Re-read states before testing or filing and search duplicates live.

## Build 1199 consolidated state (2026-11-22; SUPERSEDES the older build notes above where they differ)
SOURCE: section 0 of `Reports\SpecPacks\Broadcast_Events_SpecPack.md` (evidence log: dated updates (e) to (am) and 2026-11-22; 82 open-question rows in `Reports\Broadcast_Events_TC\broadcast_events_tc.txt`: 49 answered, 21 partly, 1 superseded, 11 open) and the blank workspace probe of 2026-11-22 (rule blank-workspace). Status of every statement: OBSERVED, QA lead approved as Expected (CLAR-BE-20261121), not BA approved.
- DIFFERS (SUPERSEDED 2026-11-22): all channels off now shows "Enable at least one delivery channel." and disables Next (was: no helper, Next enabled, PQ-07); a past Schedule time is blocked in the wizard (was: accepted and sent); Subtitle is required (was: optional); Time Zone preselects the account preference zone (was: Mountain Time preset); Make a Copy opens Details (was: Info step).
- NEW: tokens stay literal on Review and are applied when the Draft is saved from a template (Title "Operational Alert"; Message with the real Workspace Name); deleting the default template leaves new Events on "No Template Selected"; Total Selected counts the destinations of the enabled channels; History Event Sent rows show current (not historical) rates (defect candidate OQ-02); sort and column choice are remembered per user.
- CONFIRMS: Back absent on the first step, Next needs a Category, Questionnaire rules (Invalid Answers, Always Visible, Single Selection parent only), Follow-Up Response Mode follows the original, Completed offers Send Follow-Up only.
- Open (11): OQ-06, 15, R3, 31, 34, 41, 42, 43, 57, 61, 64. Shared dialog: Templates pack section 0 and `Broadcast_Templates_Probe_Findings_20261117.md`.
