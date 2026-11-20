# Test data ledger (mine only; never touch other testers' records)

Prefix `AI_QA_TEST_`. History must stay (do not delete events). Status = last seen. Update at the end of every task that creates or sends data.

| Date | Event / record | Id | Type | Recipients (channel) | Status | Notes / cleanup |
|---|---|---|---|---|---|---|
| 2026-10-22 | AI_QA_TEST_BCFULL_A_FOLLOWUP1 | 2228 | Broadcast, Standard Response | 1 (email) | Completed | Source of Make a Copy; history keeps |
| 2026-10-22 | AI_QA_TEST_BCFULL_B_QUEST | 2234 | Broadcast, Questionnaire | 1 (email) | Canceled | - |
| 2026-10-22 | AI_QA_TEST_BCFULL_C_SCHED | - | Broadcast, scheduled | - | Canceled | - |
| older | AI_QA_TEST_BCMGR_REG_1 / _CANCEL / _SCHED, AUDIT_RETEST895_* | - | Broadcast | - | see QA | historical |
| 2026-10-26 | Draft copy of AI_QA_TEST_BCFULL_A_FOLLOWUP1 | - | Draft (Make a Copy, 163340/163341 retest) | 1 | Draft | left in place |
| 2026-10-26 | AI_QA_TEST_AUDIT_RETEST942_RESP | 2319 | Broadcast, Standard Response | 1 (email vunguyen@appvity.com) | Active | 1 Acknowledge response, audit rows used in bugs 163388/163389 |
| 2026-10-29 | AI_QA_TEST_QUESTEASY_PDF_942 | 2320 | Broadcast, Questionnaire from template "Vu - Question Easy - PDF" | 1 (email) | Active | 1 response, comment AI_QA_TEST comment |

Mailbox: vunguyen@appvity.com holds the emails of these events. Other testers' events (not mine): "Emergency Alert Standard Response", `AI_QA_TEST_BT_DRAFT_*`, `AI_QA_TEST_BROADCAST_20261022_*`, "Testing > Ignore This", "Test / Drill Alert".
Files created: `F:\Claude\Reports\audit_event2319_rows.png` (evidence of 163388/163389).

## Golden fixtures (read-only tests; never resend notification-bearing events)
| State | Candidate | Use | Caution |
|---|---|---|---|
| Completed, Standard Response | 2228 AI_QA_TEST_BCFULL_A_FOLLOWUP1 | Make a Copy, History, operator view | has history; copies create Drafts (record them) |
| Canceled, Questionnaire | 2234 AI_QA_TEST_BCFULL_B_QUEST | read-only views | - |
| Active, Standard Response + 1 response | 2319 | audit rows, operator view | Active: Complete/Cancel changes it |
| Active, Questionnaire + 1 response | 2320 | answers as columns, audit | same |
| Draft | copy of 2228 | edit, template, delete dialog | delete only own drafts |
Templates: "Vu - Question Easy - PDF" adds 21 recipients (remove before sending); other "Vu - ..." templates unknown: read Review counts the first time and record here.
| 2026-10-30 | AI_QA_TEST_REG1016_QUEST | 2363 | Broadcast, Questionnaire (3 questions, rule Q3 if Q2 = Option A), email | 1 (email vunguyen@appvity.com) | Active | 1 response (Option A, name, Red+Blue); Location empty; keep Active for real-phone location test |
| 2026-10-30 | AI_QA_TEST_REG1016_SMS | 2364 | Broadcast, Standard Response, SMS | 1 (mobile +15202762353 from Account\sms.txt) | Active | 1 Need Help response with comment; Location empty (automation); keep Active |
| 2026-10-30 | AI_QA_TEST_AUDIT_RETEST942_RESP | 2319 | status change | 1 | Completed (no follow-up) | Completed by regression 2026-10-30 to check Activity Date; nothing sent; Make a Copy draft was deleted |
| 2026-10-30 | AI_QA_TEST_REG1016_ACT -> _ACT_FU1 | 2365 | Broadcast, Standard, Activity+Push+Email to user Vu Nguyen Testing' User 23 | 1 user (Push 15, Email 1) | Canceled | standalone follow-up then Cancel without follow-up; Activity item updated, not duplicated |
| 2026-10-30 | AI_QA_TEST_REG1016_SMS -> _SMS_DONE | 2364 | status change | 1 (+15202762353) | Completed | Complete with follow-up (1 SMS) |
| 2026-10-30 | AI_QA_TEST_REG1016_QUEST -> _QUEST_CANCELED | 2363 | status change | 1 (email) | Canceled | Cancel with follow-up (1 email) |
| 2026-10-30 | AI_QA_TEST_AUDIT_RETEST942_RESP | 2319 | follow-up on Completed | 1 (email) | Completed | 1 follow-up email sent on build 1019; status stayed Completed |
| 2026-10-30 | AI_QA_TEST_ROUTE_FS_1030 | map element 29168 | Route (Follow streets, 2 destinations) | n/a | Active | task 162331 acceptance; access 00 API - SV Subsite 1; delete after review |
| 2026-11-03 | AI_QA_TEST_SEND_20261103_211046 | (id: see list) | Broadcast, Standard Response, Email only, no template (Playwright BC-CREATE-02) | 1 (email vunguyen@appvity.com) | Active | Review 1/0/1/0; sent by F:\360Plus_Playwright; complete or cancel without follow-up when no longer needed |
| 2026-11-03 | AI_QA_TEST_SEND_20261103_211046 | 2391 | BC-RESP-01 then BC-LIFE-01, build 5.0.0.1043 | 1 email recipient: vunguyen@appvity.com | Completed without follow-up | Acknowledge + AI_QA_TEST automation acknowledge verified; exactly 1 Event Completed and 0 Follow-Up Sent history rows. No new send initiated; history retained. |
| 2026-11-07 | AI_QA_TEST_EVA_20261107_122141 | 2589 | Event A chain (send-event-a.spec.ts EVA-01..10), build 5.0.0.1090 | 1 recipient vunguyen@appvity.com; 6 emails (1 send, 3 follow-ups on Active, 2 follow-ups on Completed) | Completed | Acknowledge, Need Help and follow-up responses; 5 follow-up titles AI_QA_TEST_EVAF1/F2/F3/EVAC1/EVAC2_20261107_*; nothing left to clean; state in logs/event_a/ |
| 2026-11-07 | AI_QA_TEST_EVB_20261107_125957 | 2590 | Event B (send-event-b.spec.ts EVB-01/02), build 5.0.0.1090 | 1 recipient vunguyen@appvity.com; 2 emails (Send Now, Complete with follow-up AI_QA_TEST_EVBC_20261107_130045) | Completed | one Event Completed row, no separate Follow-Up Sent; nothing left to clean; state in logs/event_b/ |
| 2026-11-07 | AI_QA_TEST_EVC_20261107_130422 | 2591 | Event C (send-events-cde.spec.ts EVC-01/02), build 5.0.0.1090 | 1 recipient vunguyen@appvity.com; 2 emails (Send Now, Cancel with follow-up AI_QA_TEST_EVCC_20261107_130527) | Canceled | one Event Canceled row, no separate Follow-Up Sent; nothing left to clean; state in logs/event_c/ |
| 2026-11-07 | AI_QA_TEST_EVD_20261107_130746 | 2592 | Event D, Response Mode None (EVD-01), build 5.0.0.1090 | 1 recipient vunguyen@appvity.com; 1 email | Active | sent at once, Email only; complete or cancel without follow-up when no longer needed; state in logs/event_d/ |
| 2026-11-07 | AI_QA_TEST_EVE_20261107_130937 | 2593 | Event E, Send clicked twice (EVE-01), build 5.0.0.1090 | 1 recipient vunguyen@appvity.com; 1 email (one list row, one mailbox hit) | Active | complete or cancel without follow-up when no longer needed; state in logs/event_e/ |
| 2026-11-07 | AI_QA_TEST_EVF_20261107_132937 | 2598 | Event F (send-event-fi.spec.ts EVF-01: Draft, Scheduled, Send Now, follow-up AI_QA_TEST_EVFU_20261107_133152, Complete), build 5.0.0.1090 | 1 recipient vunguyen@appvity.com; 2 emails | Completed | History order Draft Saved, Event Scheduled, Event Sent, Follow-Up Sent, Event Completed; nothing left to clean |
| 2026-11-07 | AI_QA_TEST_EVG_* / EVQ_* / EVH_* (send-schedule.spec.ts) | several | Scheduled tomorrow 10:00 AM then cancelled (G, Questionnaire) or deleted (H); D 2592 and E 2593 completed without follow-up | none (no email) | Canceled / deleted / Completed | no email expected; H: the mailbox must have NO email titled AI_QA_TEST_EVH_* after tomorrow 10:00 AM (account time zone) |
| 2026-11-07 | AI_QA_TEST_EVI_20261107_133453/133637 | - | Event I attempts (send-event-fi.spec.ts EVI-01): scheduled about 6 minutes ahead by the app clock, still Scheduled after 16 minutes, cancelled | none | Canceled | evidence for the time zone defect (app clock UTC-7 vs Time Zone UTC-08:00) |
| 2026-11-07 | AI_QA_TEST_EVI_20261107_135601 | 2600 | Event I (EVI-01 case 102): scheduled, became Active ~66 min later, email arrived (1 email) | vunguyen@appvity.com | Completed without follow-up (EVX-01) | passed |
| 2026-11-07 | AI_QA_TEST_EVI_20261107_133637 | 2599 | Event I attempt 2: scheduled, cancel by the test, but the list shows Active, History has Event Sent and the email EXISTS in the mailbox (unplanned 16th email) | vunguyen@appvity.com | Active, kept as fixture for BC-UI-04 | to investigate: cancel of a Scheduled event did not stop the send |

| AI_QA_TEST_ROUTE_SPEC_1110 | map element 29587 (Route, Draw manually, Dash Dot, access 00 API - SV Subsite 1) | Routes Spec Pack scan 2026-11-10, build 5.0.0.1105 | DELETED 2026-11-10 (list Quick Actions > Delete, confirmed; search shows No results) |
| AI_QA_TEST_ROUTE_SPEC_FS_1110 | map element 29589 (Route, Follow streets, 2 destinations, access 00 API - SV Subsite 1) | Routes Spec Pack second scan 2026-11-10, build 5.0.0.1105 | DELETED 2026-11-10 (list Quick Actions > Delete, confirmed; search shows No results). AI_QA_TEST_ROUTE_SPEC_RC_1110 was never saved |
| AI_QA_TEST_BE_SPEC_1110 (+ copy, + 2 blank-title Drafts) | Broadcast Events Drafts, event 2622 and 3 others, 1 email recipient qa.spec.test@example.test (never sent) | Broadcast Events Spec Pack scan 2026-11-10, build 5.0.0.1105 | DELETED 2026-11-10 after the user approved (row Quick Actions > Delete); list back to 2 older drafts |

| AI_QA_TEST_ROUTE_PERSIST-MANUAL_20261110100440 | Route, Draw manually, 3 points, Dash Dot, access 00 API - SV Subsite 1 | TC-ROUTES suite 2026-11-10 | created by the suite; deleted in afterAll |
| AI_QA_TEST_ROUTE_PERSIST-MANUAL_20261110101012 | Route, Draw manually, 3 points, Dash Dot, access 00 API - SV Subsite 1 | TC-ROUTES suite 2026-11-10 | created by the suite; deleted in afterAll |
| AI_QA_TEST_ROUTE_ACTIONS_20261110101311 | Route, Draw manually, 3 points, Dash Dot, access 00 API - SV Subsite 1 | TC-ROUTES suite 2026-11-10 | created by the suite; deleted in afterAll |
| AI_QA_TEST_ROUTE_ACTIONS-DELETE_20261110101311 | Route, Draw manually, 3 points, Dash Dot, access 00 API - SV Subsite 1 | TC-ROUTES suite 2026-11-10 | created by the suite; deleted in afterAll |
| AI_QA_TEST_ROUTE_ACTIONS_20261110101743 | Route, Draw manually, 3 points, Dash Dot, access 00 API - SV Subsite 1 | TC-ROUTES suite 2026-11-10 | created by the suite; deleted in afterAll |
| AI_QA_TEST_ROUTE_ACTIONS-DELETE_20261110101743 | Route, Draw manually, 3 points, Dash Dot, access 00 API - SV Subsite 1 | TC-ROUTES suite 2026-11-10 | created by the suite; deleted in afterAll || AI_QA_TEST_ROUTE_probeP_1794304783188, AI_QA_TEST_ROUTE_probeQ_1794304913277 | Route, Draw manually, Dash Dot, access 00 API - SV Subsite 1 (Overview and Quick Actions probes) | TC-ROUTES phase 4 probe 2026-11-10 | DELETED 2026-11-10 (list delete, confirmed) |
| AI_QA_TEST_ROUTE_ACTIONS-DELETE_20261110101311 | leftover of an aborted tc-actions run (091 test bug) | TC-ROUTES suite 2026-11-10 | DELETED 2026-11-10 (list delete, confirmed; leftover check shows only FS_1030) |
| 2026-11-10 | AI_QA_TEST_ROUTE_REG_1110_FS | Route (Follow streets, 3 dest Miami, Dash Dot, Amber, 8px, 30%) | access 00 API - SV Subsite 1 | story 162329 regression | ACTIVE (delete at end) |
| 2026-11-10 | AI_QA_TEST_ROUTE_REG_1110_DM | Route (Draw manually, 3 pts Miami, Arrows, Red, 6px, 0%) | access 00 API - SV Subsite 1 | story 162329 regression | ACTIVE (delete at end) |
| 2026-11-10 | AI_QA_TEST_ROUTE_EXP_1110_1..5 | Routes 29622-29626 (exploratory; 29622/29625 have no access - bug N3 repro) | 00 API - SV Subsite 1 | story 162329 exploratory | ACTIVE |
| 2026-11-10 | AI_QA_TEST_ROUTE_EXP_1110_X3 / _H (renamed, unicode) / _IMP | Routes 29627, 29628, 29629 (exploratory) | 00 API - SV Subsite 1 | story 162329 exploratory | ACTIVE |
| AI_QA_TEST_ROUTE_Q012_<>&"'%/;#@! | Route 29715 (00 API - SV Subsite 1) | 2026-11-17 | left in QA, delete after review |
| 2026-11-17 | Device 99813 (00 Vu Web Plus Project 02/03/23 &_Vu Target 2_Vu Fixed Asset) - Device Log entries Log ID 567131875, 580642283, 616493512 | Archive/Restore/Undo full flow; 5 audit records (Archive/Restore Device Log Entries) remain in Audit Logs | spec pack Archive Device Log (story 160252) | all log entries restored to Active (9 Active, 0 Archived); audit rows cannot be deleted |
| 2026-11-17 | Device 125373 (Vu CP02 S25) - Device Log entry "Device Boot Completed." 2026-11-04 9:48:51 PM | Archived for restricted-user export/visibility check; restored 2026-11-17 (Archived = 0 again); 2 audit records remain (Archive, Restore) | CLOSED |
| 2026-11-17 | Device 99813 - Device Log entry Log ID 616493512 (2026-11-16 2:58:56 AM, warrant expiration) | Archived for open-question probe (build 1160), restored same session; 2 audit rows (Archive, Restore) remain; Reports > Logs Device Select returned to its earlier single device; downloaded devices-logs (1).xlsx deleted | CLOSED |
| 2026-11-17 | Route 29715 `AI_QA_TEST_ROUTE_Q012_...` (map element) | Line style Solid -> Dash Dot -> Solid for Q-011 probe (build 1160), restored and verified after reload; wizard AI_QA_TEST_ROUTE_PROBE_1160 cancelled, nothing saved | CLOSED (route itself still left in QA from the 1152 probe) |
| 2026-11-19 | Project 00 Vu Route 2 (id 20086), build 5.0.0.1172: rule `AI_QA_TEST_NSR_Rule01` (Note Submitted, template "Note Template from QA", Info Alert, recipient = signed-in user only, SMS off) | Created, activated, DELETED the same session (project back to "No rules") | CLOSED |
| 2026-11-19 | Project 20086 Notes `AI_QA_TEST_NSR_NoteA` (template "Note Template from QA") and `AI_QA_TEST_NSR_NoteB` (template "Kieu check template full") | Created for the trigger test; KEPT (evidence). Alert "Note Submitted Alert" (Alert Detail ids 37712413/1057067, Info) and one Activity item remain; Alert Center Info count 71 -> 72. Delete the two Notes only if the QA lead asks | OPEN (kept as evidence) |
| 2026-11-19 | Project 00 Vu Route 2 (id 20086), build 5.0.0.1172: two Export Project Data packages (Alerts+Notes+Project Details; Project Details), CSV, no template | Package 1 downloaded from Activity (2.6 KB), read, deleted; package 2 stays in Activity, not downloaded; no template, role or setting changed | CLOSED (Activity items remain) |
| 2026-11-19 | Settings > Security Policies > Security Roles, build 5.0.0.1172: Project role `AI_QA_TEST_MAP_Role01` assigned to Project 00 Vu Route 2 (id 20086), Description edited once | Created, edited, DELETED the same session (QA lead allowed); list shows No roles for AI_QA | CLOSED |
| 2026-11-19 | Project `AI_QA_TEST_ROUTE_DEFAULTS_20261119` (id 27400, team 00 Bi Team), build 5.0.0.1183, route `AI_QA_TEST_ROUTE_DEFAULTS_A` (Dallas -> Austin) | Created to read Map Elements list defaults (10 per page, Name ascending) | KEPT (evidence) |
| 2026-11-19 | Routes AI_QA_TEST_ROUTE_064, _065 (description set), _066 in 00 API - SV Subsite 1, build 5.0.0.1183 (TC-ROUTE dry run); AI_QA_TEST_ROUTE_085 created and deleted | Fixtures for the dry run | 064/065/066 KEPT (evidence), 085 DELETED |
| 2026-11-19 | Wizards for bug 163970 evidence and TC-ROUTE-035 (AI_QA_TEST_ROUTE_163970, _035) | Cancelled, nothing saved | CLOSED |
| 2026-11-19 | Route AI_QA_TEST_ROUTE_064 renamed to AI_QA_TEST_ROUTE_078_UPDATED (case 078), build 5.0.0.1183; case 077 cancelled without saving | Edit Route test | KEPT (evidence) |
| 2026-11-19 | Route AI_QA_TEST_ROUTE_006 (Draw manually, 00 API - SV Subsite 1), build 5.0.0.1183 | Fixture for TC-ROUTE-006 | KEPT (evidence) |
| 2026-11-19 | Wizards AI_QA_TEST_ROUTE_034 and _040 and an Edit Route of AI_QA_TEST_ROUTE_078_UPDATED, build 5.0.0.1183 | Re-test of 034 and 040 | Cancelled, nothing saved, CLOSED |
| 2026-11-20 | AI_QA_TEST_LIST_SPEC_A (Draft) + its Make a Copy in vublankv40 workspace, build 5.0.0.1183 | Default probe for Broadcast Events list Spec Pack | KEPT |
| 2026-11-20 | Route AI_QA_TEST_ROUTE_DEFAULTS_A (id 29747) in project 27400, build 5.0.0.1190 | Tag test 3 add/remove, Share/Unshare, Move to 00 API - SV Subsite 1 and back, Overview style Dash+Red then Solid+Blue | all restored; route KEPT (evidence) |
| 2026-11-20 | Route AI_QA_TEST_ROUTE_DEFAULTS_A (id 29747), build 5.0.0.1190 | Edit Route wizard: renamed to _A_EDIT, Dash Dot, 10px, Orange; then restored on Overview (name, Blue, Solid, 4px). Control Panel filter on Map ticked for project 27400 | restored, KEPT (evidence) |
