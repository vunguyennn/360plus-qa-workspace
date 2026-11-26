---
trigger: always_on
description: Rule — Option-combination coverage when writing test cases (always on)
---

# Rule — Option-combination coverage when writing test cases (always on)

**Trigger:** writing or revising test cases for a feature with option fields (Category, Priority, Response Mode, channel, role, state) that are saved, sent, scheduled or copied.
1. List the dimensions and their values first. For every action (Draft, Send Now, Schedule, Follow-Up, Copy, filter, sort) give every value at least one case, with the default value and with an overridden value (an override must survive; it must not reset to the dimension's default).
2. Never hard-code one value of a tested dimension in a shared precondition macro (the old macro F fixed Test / Drill and Low); set the value in the case steps.
3. Sends use pairwise coverage (no redundant mail to the approved recipient); Draft and Schedule cases are free, cover them fully. State the send count in the TD sheet.
4. Each send case asserts every surface: list, Details, History, email (tokens resolve to the selected value).
5. Undefined behaviour (reset on change, None-mode cards, sort order, minimum lead time, data lost on mode switch) = NEEDS CLARIFICATION with an OQ, never an invented expected result.
6. "Test case" requests mean write and validate the workbook. Do not run the UI or create QA data unless the user asks to run/probe (qa-testcase-author Phase 3). If it is unclear, ask once.

Related: [[default-values-fresh-item]], [[impacted-areas]]. Origin: CS-019.
7. List pages: a suite for a list must cross its controls, not only list each one. Matrix = date range (presets + custom, basis, end day, arrows) x search x filter panel (group AND/OR, indicator, per-group Clear, Clear All) x header status cards x sort (column, toggle, persistence) x paging (options, default, buttons, reset to page 1, page size kept). One case per interaction rule (what resets what, what persists, whether cards recount). Unknown behaviour: probe read-only in the browser when the user allows it, otherwise NEEDS CLARIFICATION. Restore remembered UI state (page size, sort, filters, panel) after probing.
8. Send/Schedule features: write real-send cases (Send Now and a timed Schedule) for every Response Mode and cross-check the email: None = information only (no response link or button), Standard = link with Acknowledge/Need Help, Questionnaire = link with questions. A schedule case must wait for the time and assert status change, Sent Date, email arrival and History, plus the Time Zone case. List sorting in 360 Plus is plain A-Z / Z-A on displayed text (Priority Critical, High, Low, Normal is correct). Count the sends in the Test Data sheet and send only to the approved recipient.
9. Round trip: for every save/send/schedule action write cases that compare EVERY configured field before and after (Title, Subtitle, Message with tokens, PDF, channel switches, Response Mode, questions with type/required/rule/order, each recipient type and Review counts, Category/Priority, schedule date/time/zone) on reopen, list, Details, History and email. Include re-saving without change, saving from a later step, Back/Next retention, and template selection. Reuse the events of the send cases (no extra sends) and re-check older "observed" notes against new probes (a stale note on range persistence after reload was superseded).
