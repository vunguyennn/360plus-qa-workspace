# Open questions for BA / user (do not invent answers; when answered, update the rule or case study and set CLOSED)

Format: `| BA-nn | topic | question | source | OPEN/CLOSED |`. preflight.ps1 counts lines with `| OPEN |`.

| ID | Topic | Question | Source | Status |
|---|---|---|---|---|
| BA-01 | Broadcast schedule | A schedule with a past time is accepted and sends at once (F-2). Intended? | Broadcast_Event_Full_Regression_Report.html, F-2 | OPEN |
| BA-02 | Event History | History Response Rate on the "Event Sent" row shows the current rate, not the rate at send time (F-3). Intended? | same, F-3 | OPEN |
| BA-03 | Follow-up responses | List "Responded" resets after a follow-up while details keep the old response (F-4). Intended? | same, F-4 | OPEN |
| BA-04 | Questionnaire | Add Question enabled for a Single selection without options (O-6). Is an option required? | cases.txt Q-05 | OPEN |
| BA-05 | Audit log wording | Example says "Acknowledge Message"; build writes "Acknowledged Message". Which text is expected? | CS-010, bug 163388 | OPEN |
| BA-06 | Audit log questionnaire | Expected Additional Information for questionnaire responses: `[Question] - [Answer] - [Comment]` (ADO 163468, Closed). Re-test on current build | CS-010, ADO 163468 | CLOSED |
| BA-07 | Audit log SMS/push/Edit/Delete | Same format as the example for SMS, push, Edit Record, Delete Record Permanent (not tested yet) | Audit_Log_Format.md | OPEN |
| BA-08 | Templates | Template adds recipients (22 vs 1 chosen). Intended behavior? Template typos "Questionaire". | CS-011 | OPEN |
| BA-09 | Make a Copy | Make a Copy copies channels and response mode now (163340 PASS); are recipients intentionally copied (1) vs 0 at build 920? | bugs 163340 | OPEN |
| BA-10 | Closed bug 162344 | Re-open or change assignee? (user decision, Claude must not change state or assignee) | handoff 2026-10-26 | OPEN |
| BA-11 | Secrets in tickets | Plain-text password in Repro Steps of closed 162654 and Resolved 163355: owners should remove it (never repeat it) | handoff, session 2026-10-26 | OPEN |
| BA-12 | Unverified | Workspace name `QA web 360plus` vs real name; Devices export option; Event History (global) has no date filter | handoff 2026-10-26 | OPEN |
| BA-13 | Username "mobile" | Defect, fixed per ADO 163466/163467 (Closed, Found In 972). Verify on current build | ADO 163466, 163467 | CLOSED |
| BA-14 | Timezone | Reference timezone for evidence and schedules (QA workspace shows EST, user in UTC+7)? | Time_Handling_Notes.md | OPEN |
| BA-15 | Audit session id | Session ID for email/SMS/push responses: "N/A - ... submission" (example workbook) not found in ADO; is it required? | Audit_Log_Format.md | OPEN |
| BA-16 | Project list sorting | Blank End date placement, Photo column sorting, sort persistence after refresh, Status order (label vs code) are undefined | TC-PROJECT-091/092, 107, 109, 110 | OPEN |
| BA-17 | Project Overview Action Alerts | Ordering precedence: status grouping vs time | TC-PROJECT-OVERVIEW-295 | OPEN |
| BA-18 | Project files DOCX | Upload support, preview with online viewers On/Off, Open in App for DOCX | TC-PROJECT-OVERVIEW-296 | OPEN |
| BA-19 | Live Link recipients | More than ten emails/mobiles: does the rejected batch add none, a subset, or require correction? | TC-PROJECT-OVERVIEW-297 | OPEN |
| BA-20 | Subsite Rules | Bulk activate/deactivate/delete of rules and the list of Repeat Options (no 36 minutes) | SUBSITE-DETAILS-AUTO-798, 799, 893 | OPEN |
| BA-21 | Device forwarding / recipients validation | Should invalid phone (123ABC), invalid Web Service URL, blank Email message, unmasked password be rejected/handled? (tester notes) | Test_Cases\Observations_From_Tester_Notes.md | OPEN |
| BA-22 | Team Details test cases | TEAM-DETAILS-AUTO is a 1:1 copy of SITE-DETAILS-AUTO with Site->Team and Subsite->Project; which cases really apply to Teams (Projects tab create/delete, device Access by Project, AD Groups/Members roles)? | Test_Cases\README.md | OPEN |
| BA-23 | Keyword search | Story 161424 is Active: is the search UI final (placement, processing state, result columns)? | PROJECTS-TABS-AUTO OQ-01, ADO 161426, 161427 | OPEN |
| BA-24 | Overlapping warrants | When a device is on two active warrants and both expire, is it deactivated on the later expiry only? | PROJECTS-TABS-AUTO OQ-02, ADO 155719, 155870 | OPEN |
| BA-25 | PDF Form location | Is Location required when creating a PDF Form instance or optional? | PROJECTS-TABS-AUTO OQ-03, ADO 158328, 159672 | OPEN |
| BA-26 | Target warrant prompt | Spec 158452 says latest warrant is chosen automatically, mockup 158429 shows a selection list: which is final? | PROJECTS-TABS-AUTO OQ-04, ADO 158452, 158429 | OPEN |
| BA-27 | Pagination | Story 160429 is Active and the UX pattern is not chosen: which lists and which pattern (Next/Previous without total, "1-10 of many", lazy count)? | SHELL-UI-AUTO OQ-01, ADO 160429 | OPEN |
| BA-28 | Google APIs | Which screens use place search/autocomplete in Plus web (map search, address fields, map element routes)? Logistics destination search is out of scope for Plus | SHELL-UI-AUTO OQ-02, ADO 163391, 163392 | OPEN |
| BA-29 | Request Account | Which default settings must a self-registered user inherit (basemap, time format, language)? | SHELL-UI-AUTO OQ-03, ADO 153202, 153217 | OPEN |
| BA-30 | Chat Date | Is the Date column UTC or user time zone in grid and export? | REPORTS-ANALYTICS-AUTO OQ-01, ADO 155931, 156247 | OPEN |
| BA-31 | Device Forward Password | Should the Password column for Web Service forwards be masked in grid and export? | REPORTS-ANALYTICS-AUTO OQ-02, ADO 157778 | OPEN |
| BA-32 | Breadcrumb performance | What load time is acceptable for 10K points (task 160001 measured 4 min 50 s before the change)? | REPORTS-ANALYTICS-AUTO OQ-03, ADO 160001, 158440 | OPEN |
| BA-33 | Cesium items | Story 152586 is Active with 23 New bugs: which access points are in scope for this release? | MAP-AUTO OQ-01, ADO 152586, 152600 | OPEN |
| BA-34 | 3D measure | Is the 3D measure tool in scope (task 152393 New)? | MAP-AUTO OQ-02, ADO 152393 | OPEN |
| BA-35 | Icon lists | Where is the attached icon spreadsheet (24 stamps, 22 POI, CCTV Camera) to compare names and order? | MAP-AUTO OQ-03, ADO 159325, 159326, 159327 | OPEN |
| BA-36 | API Keys | 158052 is Active and 159430 rolled back 4.7 access control: which behaviour is expected on the current build (4.6 or new scopes)? | PORTAL-AUTO OQ-01, ADO 158052, 159430 | OPEN |
| BA-37 | FEMA IPAWS retention | Retention window values and whether manual incident reports are eligible are pending product confirmation | PORTAL-AUTO OQ-02, ADO 160353, 161221 | OPEN |
| BA-38 | Google Analytics | Story 160250 is New: is the switch in scope for this build and which environment may enable it? | PORTAL-AUTO OQ-03, ADO 160250, 160251 | OPEN |
| BA-39 | Okta | Which Okta tenant and test user can QA use for 151926 (Active)? | PORTAL-AUTO OQ-04, ADO 151926 | OPEN |
| BA-40 | Scope | Which items of task 162331 are on the current build (line styles, colours, sliders)? | ROUTE-ENH-AUTO OQ-01, ADO 162331 | OPEN |
| BA-41 | Edit mode | Can a street-based route be switched to manual drawing after it is generated? | ROUTE-ENH-AUTO OQ-02, ADO 162331 | OPEN |
| BA-42 | Status | Stories 161329, 161367, 161397, 161417, 161444 are Active: which parts are on the current build? | PTT-AUTO OQ-01, ADO 161329, 161367, 161397, 161417, 161444 | OPEN |
| BA-43 | Channel delete | Can channels created from a project/subsite be deleted when the project is deleted? | PTT-AUTO OQ-02, ADO 161330 | OPEN |
| BA-44 | Subscriptions | How does QA free Zello subscriptions after tests (manual cleanup in Zello admin)? | PTT-AUTO OQ-03, ADO 161368, 161369 | OPEN |
| BA-45 | Specs | Endpoint list and payloads are attachments on tasks 162821, 162822, 162823, 163063: who provides them? | REST-API-R50-AUTO OQ-01, ADO 162049 | OPEN |
| BA-46 | Response location | Where does the Recipients Location come from for SMS/email responders (browser geolocation on the response page vs smartphone matched by phone)? Automation responses gave an em dash; a real phone gave coordinates. What must the response page do when the browser denies location? | Reach 161204, screenshot 2026-10-30, events 2363/2364 | OPEN |
| BA-47 | VoIP mobile number | Entering a VoIP number shows "Warning - Invalid mobile number, type is VoIP" on the first Enter and adds it on the second Enter. Is a VoIP number allowed? Should the wording say "invalid"? | Create > Recipients, event 2364 | OPEN |
| BA-48 | History Response Rate | B003-HIST-03 says Response Rate/Need Help at activity time, but the Event Sent row shows the current values (events 2319, 2364). Confirm the rule so the failure can be reported. | History, build 1016 | OPEN |
| BA-49 | Activity/Sent Date on Complete | Bug 163339 was not readable on 2026-10-30 (TF401232) but the digest of 2026-11-03 lists it as New (Final lifecycle activity time): re-read it live (permission may be the cause) before re-filing. Should Complete/Cancel update the History Activity Date and the list Sent Date (B002-REACH-04)? Re-file? | History + list, build 1016 | OPEN |

Bugs to watch (states change daily; run kb_sync/preflight and re-read ADO): see knowledge\ado_watchlist.txt. As of 2026-10-29: 163229, 163389, 163466, 163467, 163468 Closed; 163501 Closed (2026-10-30); 163339 New (final lifecycle activity time); 163388 not accessible; 163326 Closed per the digest (re-read).
