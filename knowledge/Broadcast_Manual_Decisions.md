# Broadcast Events: manual decisions (tester answers to open questions)

SOURCE: `F:\Test Case Knowledge\Alert Center - Broadcast Event\` (Open Questions v1 to v5, Activity Broadcast Event Knowledge, Task 161040 txt); extracted text in `Manual_Knowledge\src\`. Files dated 2026-11-12/13. These are the user's answers to Q-xxx questions raised by the Broadcast Events spec pack (`Reports\SpecPacks\Broadcast_Events_SpecPack.md`). Treat them as the working rule, newest file wins. Q-xxx numbers are the spec pack's, not the BA-xx numbers in `Open_BA_Questions.md`. NOT RUN against a build.

## Final requirement (Task 161040 PLUS-5209, marked as the final one)
- All delivery channels can be disabled. When none is enabled: show "Enable at least one delivery channel." below "Send alerts via"; Next disabled and step-tab navigation blocked; Cancel stays. The template variant (Settings > Templates) also disables Back. Review shows enabled channels only (disabled channels and their counts hidden).
- CONFLICT: older answers to Q-001 said "no helper text" (v2) and "no need to block, Next and Save still allowed" (v1). Use the Task 161040 text (newest, 2026-11-13).

## Answers by topic
- Access: users not added in Workspace Settings > Security Policies > User Management > Broadcast Event Management cannot use it; the menu is hidden (Q-012).
- Template: an active default template is auto-selected and applied to a new event (Q-005). Choosing a template overrides recipients, channels and Response Mode (Q-013; test template "Vu - Response None - PDF"). See BA-08 (template adds recipients).
- Subtitle is required (requirement not updated yet) (Q-003).
- Time: Sent Date, History and Schedule use the user's time zone from User Profile > Preferences > Time Zone (Q-008, Q-009, Q-023). No abbreviation (MST) and no UTC offset text needed; date format comes from Settings > General > Date & Time > Date Format (Q-023 v4). Complete/Cancel without follow-up do not update Sent Date or History activity date (Q-007).
- Schedule: a past time shows the error "Scheduled date and time must be in the future", validated on entry against the user's UTC (Q-017). Save as Draft is allowed with Schedule for Later and no date (Q-018).
- Lifecycle: a Canceled event that later becomes sent/Active is a lifecycle bug (Q-010). Follow-up of a Completed event keeps channels and Response Mode of the last send (Q-020). History Response Rate and Need Help = value at activity time (Q-021). Date-range options: Today/Week/Month/All (Q-022). Need Help (0) can be selected in Send Follow-Up but Send Now stays disabled (Q-024).
- Recipients: Security Role/AD Group members are resolved at creation (Q-002). Overlapping sources still add +1 per type in Review (Q-014). Search with an apostrophe must return what was typed; use the record "Vu Nguyen Testing' User 23" (Q-015). Mobile App (Push) counts per registered login: a user with two logins gives Total Selected 1 and Push 2 (Q-019); Q-033 option A: registered smartphones are counted including ones never logged in.
- Include all workspace users/smartphones (Q-032 to Q-036, v5): the checkboxes add all Active users/smartphones; overlap is still summed by type in Review; Estimated Reach shows 100% for now; unticking removes only the expanded recipients and keeps individually chosen ones (User A: 1, tick: 5, untick: 1); a Draft reopened recalculates against the current workspace (5 saved, 6 now = 6). Bugs 163818/163819 (Recipient Lists expand into individuals) may relate: unconfirmed.
- Questionnaire: Single Selection without answers: Add Question is disabled (Q-026). The Display Rule toggle only works when a Single Selection question exists; the condition is only "is equal to"; answers come from the previous question; question 1 has no Display Rule (Q-016). A drag/drop that breaks a Display Rule is blocked with a message. The delete action is named "Remove"; removing a question used as a Previous Question shows the dialog "Unable to remove question" listing "[Question] - [Answer]" dependants, so remove dependants first (Q-028, Q-030).
- Delete confirm (Draft/Scheduled): title Confirm, message "Delete selected broadcast event [Broadcast Title]?", buttons Cancel/Delete; it shows the title, not the ID (Q-025, Q-027).
- Grid: Show/Hide Columns cannot hide all columns (OK disabled when none ticked); the selection is saved and affects Export; CSV, Excel and JSON export only the visible columns (Q-029, Q-031).
- data-testid for the date-range buttons and status cards: dev can add (Q-011). Q-019 test data: event `AI_QA_TEST_BE_ACTIVITY_001`, recipient "Vu Nguyen Testing' User 23", Standard Response, Activity & Push On.

## Activity panel behaviour (Activity Broadcast Event Knowledge)
User recipients get one "Response to Broadcast" activity when the event reaches Active (Send Now or Schedule); the list updates by SignalR. Opening it shows title, subtitle, message, Category, Priority.
- Standard Response: select a response (2 buttons) + Additional comments + Submit; Submit enabled only after choosing; unlimited submissions.
- Response mode None: no response UI. PDF attached: "Additional Info" with the PDF (click downloads); no PDF: not shown.
- Questionnaire: question list per the event rules; required unanswered = red badge, answered = green check; all required must be answered to submit.
- Follow-up updates the SAME activity into "Updated Broadcast" (a new extra item is wrong) and its details follow the follow-up edits (title, subtitle, message, PDF, category, priority).
- Complete/Cancel creates "Completed Broadcast"/"Canceled Broadcast"; the response UI is hidden (no submit) there and on the old Response item.

## Effect on open BA questions (K2, 2026-11-13)
Candidate defects (rule answered, build differs; re-test on the current build, ask the user before filing, search duplicates first): BA-01 (past schedule must be blocked, F-2), BA-02 and BA-48 (History Response Rate at activity time, F-3), BA-04 (Add Question disabled for Single Selection without options, O-6). Answered: BA-14 (user Profile time zone). Partial: BA-08 (template overrides recipients, typos open), BA-49 (Complete/Cancel must not change Sent Date; bug 163339 to re-read live). Details: `Open_BA_Questions.md`.

## QA lead decisions 2026-11-20 to 2026-11-22 (chat; SOURCE label CLAR-BE / CLAR-BT)
- CLAR-BE-20261120: list sorting is plain A-Z / Z-A on displayed text (Priority Critical, High, Low, Normal is correct); default Items per page 10; after a custom range the arrows are disabled; every column except Delivery Channels sorts; Response Mode None only informs (email and link exist, no response); the email always shows "Additional Info (PDF)".
- CLAR-BE-20261121: the observed current site behaviour is the Expected Result (no BA wait) for the 2026-11-21 probes of wizard, Questionnaire, Follow-Up, schedule and list; recorded per update in the Events Spec Pack.
- CLAR-BT-001 (2026-11-17), CLAR-BT-002 and CLAR-BT-003 (2026-11-22): observed template behaviour is Expected; the template dialog is the same component as the Event dialog; a template keeps its tokens, an Event applies them when created. Blank workspace https://vublankv40.360awareqa.com/ may be used for empty states and factory defaults (rule blank-workspace).
