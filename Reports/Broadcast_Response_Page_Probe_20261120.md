# Response page probe - Broadcast Events (build 5.0.0.1199, 2026-11-20)

Authorized by the QA lead in chat (2026-11-20): real sends to vunguyen@appvity.com only, Email channel only, Review Total 1 checked before every send. Mailbox: Outlook web (signed in by the user). Response links carry a personal token; tokens are not recorded here.

## Events created (own, AI_QA_TEST_ prefix)
| Event | Mode / Category / Priority | Sent | Notes |
|---|---|---|---|
| AI_QA_TEST_RESP_STD_20261120 | Standard Response / Emergency / Critical | Send Now 11:02 AST (Outlook 10:02) | no template, no PDF |
| AI_QA_TEST_RESP_QST_20261120 | Questionnaire / Emergency / Critical (template "Vu - Question Easy - PDF") | Send Now 11:06 AST (Outlook 10:07) | 8 template questions, PDF note-pdf-export.pdf; template added 6 extra recipients, removed before sending, Review Total 1 |
| AI_QA_TEST_RESP_NONE_20261120 | None / Operational / Normal | Scheduled 11:05:29 for 11:09 AST, sent 11:09 | email arrived 10:09 (Outlook) |

## Observations (OBSERVED, not BA-approved)
Email (all three): logo 360 Plus, Category icon and color, title, subtitle, Message with tokens resolved (Critical Emergency, workspace name "QA web 360plus"), Category and Priority line, Additional Info (PDF) line, button Respond to Broadcast. Standard event without PDF still shows the text "Additional Info (PDF)" with no link (candidate defect); Questionnaire event shows it with the file name as a link.
- Response Mode None: the email STILL has the Respond to Broadcast button (QA lead said None has no link; DIFFERS, candidate defect). The page behind it is titled "Broadcast Event", shows icon, title, subtitle, message, Category and Priority and no response controls, no comment field.
- Standard page: title Respond to Broadcast; Category icon; Title; Subtitle; Message; Category row (red Emergency); Priority row; "Select a response": Acknowledge Message (I have received and understand this message.), Need Help (I need assistance or have a safety concern.); Additional Comments (Optional) textarea without maxlength; Submit Response disabled until an option is selected; selecting one deselects the other (green / red styling).
- After Submit: text "Response submitted successfully."; the form stays editable, selection and comment stay, Submit stays enabled. After reload the form is blank (no prefill) and Submit is disabled.
- Re-response (Need Help after Acknowledge, no comment): Details show only the latest response (Need Help), the comment is cleared, cards update (Acknowledged 0, Need Help 1).
- Comment with a new line, <b>x</b>, Vietnamese text and & is saved and shown as text in Details (line break shown as a space, text cut with ellipsis).
- Details for an email responder: Location, Address, Reported Ago, Mobile show dashes; Response Time has date and time.
- List: Responded 1, Need Help 0 after the response; Sent Date of a Scheduled row shows the scheduled date and time (2026/11/20 11:09); the scheduled event became Active at 11:09 and the email arrived at 11:09 AST (10:09 Outlook time zone).
- Time zones: 360 Plus list shows 11:02 AST; Outlook shows 10:02 for the same email (mailbox zone UTC-5).
- Questionnaire page: PDF line "Additional Info (PDF) note-pd... - 0.676 MB" as a button (click opened no new tab); Q1 Select Yes or No (Required) radio; Q7 Multi Select (Option A, B, C) checkboxes; Q8 Short Text textarea; Additional Comments (Optional); Submit disabled. Q1 Yes shows Q2 (optional text) and Q4 (Required Yes/No) and Submit stays disabled until Q4 is answered; Q4 Yes shows Q5 (Required text) and keeps Submit disabled; Q4 No shows Q6 (optional); Q1 No shows Q3 (optional) and Submit is enabled.
- Hidden conditional answers: Q2 text entered, then Q1 switched to No: Q2 is hidden and its answer is NOT saved. After Q1 switched to No while Q4 was No, Q6 (child of the hidden Q4) stayed visible (candidate defect).
- Details of the Questionnaire event: columns Question 1..8 after Reported Ago; cards All Recipients, Responded, No Response (no Need Help card); values Q1 No, Q7 "Option A, Option C", Q8 text; Q2 empty.
- List for the Questionnaire event shows Need Help 0 (the older case says Need Help is empty for Questionnaire events: to re-check).

## Second half of the probe (follow-up, Complete, Cancel)
- Follow-up (1 recipient, Category changed Emergency -> Operational): the dialog resets Priority to Normal; channels default to the last update (Email only); email subject is the follow-up Title; page title Updated Broadcast with the follow-up Title, Subtitle, Message, Category and Priority and the response options; the follow-up email also shows the Additional Info (PDF) line without a PDF.
- Original link after the follow-up (event Active): original content and a working form.
- Details after the follow-up: the old response stays (Need Help 11:03); History: Follow-Up Sent row 0 / 0 with the reason, Event Sent row 100 / 1.
- Complete without a follow-up (dialog default is Send Follow-up; No Follow-up shows "No follow-up message will be broadcasted to recipients."): both links keep their titles and content but show no response options, no comment box, no Submit. Page title does not change to Completed Broadcast.
- Cancel (Questionnaire event, no follow-up): page keeps title Respond to Broadcast, content and PDF line, no questions, no Submit; the Details toolbar of the Canceled event has no actions.
- Time zones: 360 Plus list 11:02 AST; Outlook 10:02 for the same email.
- Template Vu - Question Easy - PDF applies Emergency / Critical / Questionnaire, 8 questions and a PDF, and adds 6 recipients (removed with Remove selected, no confirmation).

## Cleanup
Tabs opened for the probe (4 response-page tabs and Outlook) were closed. Events kept: see Workspace\Test_Data_Ledger.md.

## Corrections by the QA lead (2026-11-20, after the probe)
- Response Mode None: the email and the link DO exist; the recipient simply cannot respond. The observed button Respond to Broadcast and the information page (title Broadcast Event, no controls) match the rule. Not a defect (OQ-R5 closed). Open: Details cards and Follow-Up options for None (OQ-19).
- The email always shows the line Additional Info (PDF); the file is linked only when a PDF exists. Not a defect (OQ-35 closed).
- Still a candidate defect: a child question of a hidden parent stays visible (Q6 after Q4 hidden, OQ-34); the QA lead asked for a bug assigned to the QA lead for review.

## Bug filed (QA lead request 2026-11-20)
ADO bug 163996 (New, assigned to Vu Nguyen for review, Found In 5.0.0.1199, Sprint 255 - 1109, Priority 2, Severity 2 - High; parent story 161698, related tasks 161699 and 162077): Email > Broadcast Response Screen > Questionnaire > a question whose parent is hidden stays visible and Required, Submit Response stays disabled. Reproduced on a second Questionnaire event (AI_QA_TEST_RESP_QST2_20261120, 1 more email to the approved recipient): Q1 Yes, Q4 Yes (Q5 required appears), Q1 changed to No: Q5 stays and Submit stays disabled; with Q4 = No, Q6 stays. Two annotated screenshots embedded inline and verified (HTTP 200 image/png). Duplicate search in ADO found no existing bug. Evidence folder: Reports\BE_QuestionChildHidden_Evidence.

## Recipient (Details) variants probed
Questionnaire Details: Show/Hide lists Avatar to Reported Ago, Question 1 to 8, Mobile, Email; question columns not sortable; search matched the Multi Select answer but not the short text answer or the comment; page sizes 5 to 250, default 10; export CSV/Excel/JSON.

## Third round (History variants, export, layout, keyboard)
- History: None event rows Event Sent above Event Scheduled (Scheduled row Recipients 0, Activity Date shows the scheduled time 11:09 although scheduled at 11:05); Event Completed row (Completed, last Category/Priority Operational/Normal, reason, time of the previous activity 11:10: active bug 163339); Event Canceled row of a Questionnaire event (Response Rate 100, Need Help 0, time 11:06: bug 163339); Response Rate shown as plain numbers (0, 12.5, 100); email-only events show only the Email icon.
- PDF button on the response page downloads note-pdf-export.pdf (0.676 MB); the downloaded copy in Downloads was deleted after the check.
- Keyboard: Tab order card, PDF button, Q1 radio, Q7 checkboxes, Q8 text box, comments; disabled Submit skipped.
- NOT TESTED: export file contents (the export click under automation produced no file), phone/tablet widths (window maximized, resize did not change the viewport), another recipient's token (needs a second approved recipient), SMS and push.
- Data: AI_QA_TEST_RESP_QST2_20261120 (Active, unanswered) added to the ledger below.

## Correction (QA lead, 2026-11-20)
The changing titles Completed Broadcast, Canceled Broadcast and Updated Broadcast are the headings of Activity panel items; the response page keeps its title after Complete or Cancel (OQ-33 closed). Export flow: Export > CSV creates a Download available item in the Activity panel; the zip holds Broadcast Event History.csv and manifest.xml and is encrypted (could not be read). Downloaded zips and the earlier PDF copy were deleted.
