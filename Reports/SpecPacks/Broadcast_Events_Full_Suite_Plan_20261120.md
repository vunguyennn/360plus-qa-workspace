# Broadcast Events - review of the current cases and plan for a complete suite

Prepared 2026-11-20, build 5.0.0.1199. Scope given by the QA lead: four screens - Broadcast Event List, Broadcast Event Recipient (Details), Broadcast Event History, Response webpage. Every function on each screen must be covered.

## 1. Review of the current cases

| Source | Cases | Notes |
|---|---|---|
| `Reports\Broadcast_Events_TC\broadcast_events_tc.txt` (BROADCAST-EVENTS-AUTO) | 324 | List, wizard, dialogs, Details, History in one workbook |
| `Reports\Broadcast_Event_Response_TC\broadcast_event_response_tc.txt` (BROADCAST-RESPONSE-AUTO) | 27 | Response webpage |
| Audit logs, Broadcast Settings (templates) | separate suites | Out of this plan, referenced only |

Per screen today (by sheet):

| Screen | Sheets | Cases | Assessment |
|---|---|---|---|
| List (incl. range, search, filter, cards, sort, paging, export) | List & Header Cards, Range Search Filter Export, List Range Search Filter Paging, Access & Navigation, Quick Actions & Row Click | about 120 | Deep since this session; overlaps with the 2026-10-29 cases |
| Create / Edit wizard | Create & Edit Wizard, Questionnaire (Event), Recipients & Review, Send or Schedule, Category Priority Response Mode | about 145 | Good matrix; recipients and questionnaire still thin |
| Dialogs from the list (Copy, Delete, Follow-Up, Complete, Cancel) | Make a Copy, Follow-Up Complete Cancel | about 25 | Follow-Up content and Complete/Cancel reasons thin |
| Recipient (Details) | Event Details | 26 | Only one case per function; no sort per column, no combined search/filter/card/paging, no per-status toolbar matrix, no per-mode matrix |
| History | Event History | 10 | Thin: no per-activity-type cases, no sort/search/paging, no time-zone or per-role checks |
| Response webpage | 4 sheets in the response suite | 27 | Standard and Questionnaire basics; None mode, location, edge validation, security and responsive cases thin |
| Delivery (email/SMS/push content) | Delivery & Receipt | 7 | Thin |

Quality problems found:
1. IDs follow file order, but cases were appended in 6 rounds, so one sheet holds non-contiguous IDs and the same topic appears in several sheets.
2. Overlaps to merge: 35/36 with 245-248 (search); 37 with 243 (chips); 46 with 256-259, 279, 286-293 (sort); 14/56 with 197-206 (Category/Priority on Drafts); 185 with 268 (reload, now aligned); 239 with 258/259.
3. Precondition macro F fixes Category Test / Drill and Priority Low; cases under test must set the value in their own steps (rule tc-option-combinations item 2).
4. OQ table mixes stale and answered items (OQ-01 is superseded by the 1199 probe; OQ-16..25 have mixed ANSWERED/KEPT statuses).
5. Format: the workbook is the older 9-column layout. The team standard is V3.5 (10 columns, TC-<PREFIX>-NNN, group header rows, Tag column, @smoke = Critical/High, validator `check_tc_xlsx.ps1` 39/39). The current file fails the V3.5 validator (27 failed checks), which is expected for the old format.
6. Observed versus approved: many Expected Results say "observed on 1199"; they need a CLAR reference or stay NEEDS CLARIFICATION.

## 2. Target structure

Four workbooks, V3.5 format, one per screen (recommended), each with group header rows:

| Workbook | Prefix | Screen | Groups |
|---|---|---|---|
| Broadcast_Event_List | TC-BEL | List page and everything opened from it | Access and navigation; Header cards; Range; Search; Filter panel; Columns and Show/Hide; Sort; Paging; Export; Row click and Quick Actions per status; Create/Edit wizard (Details, Questionnaire, Recipients, Review, Send or Schedule); Draft/Send/Schedule round trip; Make a Copy; Delete; Send Follow-Up; Complete; Cancel; Real-time updates; Combinations (Category x Priority x Response Mode x channels) |
| Broadcast_Event_Recipient | TC-BER | Event Details (recipient list) | Access and breadcrumb; Toolbar per status; Header cards per Response Mode; Card filter; Search; Filters and Clear Filters; Columns and Show/Hide; Sort per column; Paging; Export; Response columns (chip, time, comment, location, address, reported ago, questionnaire answers); Recipient Quick Actions (Manage User, Chat, Call, Share Live Link); Bulk select; Real-time updates; Follow-up effect on responses; Completed/Canceled read-only |
| Broadcast_Event_History | TC-BEH | History page | Access and breadcrumb (from Quick Actions and Details, per status); Columns and order; Activity types (Draft Saved, edit, Scheduled, schedule change, Event Sent, Follow-Up Sent, Completed, Canceled, Send Now from Scheduled); Row values (Recipients, Channels, Reason, Response Rate, user, date and time); Sort, search, filters and paging if present; Export; Time zone; Real-time; Empty state |
| Broadcast_Event_Response_Page | TC-BRW | Response webpage (email and SMS link) | Open and access (no sign-in, token, tampered token); Content (Title, Subtitle, Message, tokens resolved, Category icon, Priority, PDF); Standard Response (Acknowledge, Need Help, comment, submit, re-response); Questionnaire (each type, required, conditional, validation, submit, re-answer); Response Mode None (no link in email or SMS); Lifecycle (Active, Completed, Canceled, expiry, original versus follow-up link); Location capture if asked; Responsive (mobile, narrow); Effect on the Recipient screen, list counts and History Response Rate |

Cross-cutting dimensions applied in every workbook (rule tc-option-combinations): Category (5) x Priority (4, default and override) x Response Mode (3) x channels (Push, Email, SMS) x recipient types (user, AD group, security role, smartphone, mobile, email, include-all, recipient list) x status (Draft, Scheduled, Active, Completed, Canceled) x role (Broadcast Event manager, user without permission) x time zone (account versus browser).

Surfaces outside the four screens (impacted-areas rule) and where they go:

| Surface | Decision |
|---|---|
| Email, SMS and push content | Covered from the List (send cases) and Response page workbooks |
| Activity panel and notification bell | One group in TC-BEL (Real-time and notifications) or NOT TESTED with reason |
| Audit logs | Existing audit suite; referenced, not rewritten |
| Settings > Broadcast Templates | Existing settings suite; only "template applied in the wizard" lives in TC-BEL |
| Alert Center > Insights and KPIs | Ask the QA lead whether broadcast data appears there; NOT TESTED until answered |
| Security Roles (Broadcast Event Management) | Access group in each workbook |

## 3. Work plan

| Phase | Work | Output | Browser |
|---|---|---|---|
| 0 Intake | Re-read the Spec Pack sections per screen, story 161037 and its tasks, live state of the Broadcast bugs (Active-bug exclusions), build | Session summary, exclusion list | ADO read-only |
| 1 Inventory probe | For each screen list every control, column, menu, dialog and state on 1199 (read-only). History and Recipient screens first, then the Response page from an existing own event link | Spec Pack section "Function inventory 1199" per screen | Read-only |
| 2 Migrate | Map all 351 existing cases to the four workbooks, merge the overlaps, drop the fixed macro value, keep every unique assertion, mark each migrated case with its old ID in the Note | Mapping table old ID -> new ID | No |
| 3 Write | Fill the gaps per group (section 4), V3.5 format, group header rows, Tag column | Four src files and workbooks | No |
| 4 Open Questions | One OQ list per workbook; carry OQ-01..25 with current status; add new ones | `*_Open_Questions_<PREFIX>.md` | No |
| 5 Answer probe | Answer OPEN questions with read-only probes or cancelled wizards; ask the QA lead for intent questions | Probe file, revised cases | Read-only |
| 6 Validate | `check_tc_xlsx.ps1` 39/39 for each workbook; recount Defined, NEED VERIFICATION, sends | Validator output | No |
| 7 Close | Knowledge delta, impacted-areas map rows, INDEX, commit and push per workbook | Commits | No |

Order: History and Recipient first (thinnest), then Response page, then List (largest, mostly migration). Commit after each workbook.

## 4. Gaps to write per screen (new cases, estimate)

List (TC-BEL), about 40 new on top of migrated cases:
- Columns and Show/Hide for every column; header Select all and bulk actions if any; Favorite/Unfavorite.
- Quick Actions matrix per status (Draft, Scheduled, Active, Completed, Canceled) with the exact menu items.
- Export per format with the active range, chips, search, card and sort.
- Search: other columns or title only, leading/trailing spaces, whitespace only, long text, Unicode and Vietnamese diacritics, search with range and card, fast typing.
- Recipient step: each recipient type, include-all options, recipient lists, duplicates across sources, remove and bulk remove, counts in Review.
- Follow-Up dialog: every field, each recipient group, template, PDF, channels, Schedule if offered, Response Mode read-only; Complete and Cancel reasons and validation.
- Activity panel and notifications for the sender.

Recipient (TC-BER), about 45 new:
- Toolbar actions per status and per role.
- Header cards per Response Mode (None, Standard, Questionnaire) with counts after Acknowledge, Need Help, no response, follow-up.
- Sort per column, search plus card plus filters, paging, page size default, export per format with filters.
- Each column rule per recipient type (user, smartphone, mobile, email, AD group member).
- Recipient Quick Actions per recipient type; Share Live Link excluded while bug 163342 is Active.
- Real-time updates of cards and rows; Completed and Canceled are read-only.

History (TC-BEH), about 30 new:
- One case per activity type with every column value.
- Order of entries, sort/search/paging/export if present (probe first), time zone, real-time, empty and long-reason display, access per status and role.

Response page (TC-BRW), about 35 new:
- Response Mode None: email and SMS without a response link; no page.
- Standard: comment length and characters, double submit, re-response, location prompt and denial.
- Questionnaire: each answer type with validation, required and conditional combinations, long option lists, re-answer.
- Content: tokens resolved, PDF open and download, Category icon per Category, Priority per value.
- Lifecycle: Completed, Canceled, follow-up original versus latest, link expiry; security: tampered token, another recipient's token.
- Responsive: phone width from the SMS link, narrow desktop.
- Effects: response appears on the Recipient screen, list Responded and Need Help, History Response Rate.

Expected final size: about 480 to 520 cases across four workbooks.

## 5. Test data and sends

- Fixtures: own Draft, Scheduled, Active (Standard, Questionnaire, None), Completed and Canceled events with the AI_QA_TEST_ prefix; Recipient and History screens need Active events with Acknowledge, Need Help and questionnaire answers.
- Sends only to vunguyen@appvity.com (Email), Review Total checked before every send; SMS only to the approved number and only when the QA lead says so.
- Writing the cases needs no send. Probing the Response page needs one send per Response Mode (3) unless existing own links are reused; ask before sending.
- Existing probe data: AI_QA_TEST_BECP_D01..D09 (Drafts) - keep for fixtures or delete on request.

## 6. Open questions carried over

Still open: OQ-02 (History Response Rate at send time or now), OQ-03 (Responded after follow-up), OQ-04/05 (Make a Copy recipients and first step), OQ-06 (dynamic recipients), OQ-07 (options required), OQ-08 (follow-up Response Mode), OQ-10/11 (editable fields of Scheduled, Delete from Details), OQ-12 (location for email responders), OQ-13 (actions after Complete), OQ-14 (reference time zone), OQ-15 (export columns), OQ-16 (Draft without questions), OQ-19 (None-mode cards and follow-up options, defect candidate). OQ-01 is superseded by the 1199 probe (past time blocked). OQ-17/18/20-25 answered.

## 7. Decisions needed from the QA lead

1. Format: rebuild in V3.5 (four workbooks, new prefixes TC-BEL/BER/BEH/BRW, old IDs in the Note) or keep extending the current workbook.
2. Where the wizard and the list dialogs live: inside TC-BEL (recommended) or a fifth workbook.
3. Scope of the cross-cutting surfaces: Activity panel, Insights and KPIs, Security Roles.
4. Send budget for the Response page probe (3 sends) and for SMS.

## Progress log (single workbook decision, QA lead 2026-11-20)
- Decision: extend the current workbook (Test Cases\Broadcast_Events_Automation_Test_Cases.xlsx); one workbook only; remove duplicates in a final merge pass (old IDs mapped in the Note column); the Response page suite (27 cases) is merged into the same workbook as sheets.
- Phase 1 probe done on build 1199 (read-only): History, Recipient (Details) and the list Quick Actions per status. The Response page was NOT probed (needs a real send; waiting for the QA lead's yes).
- Phase 3 written so far: History Screen 24 cases, Recipient Screen 24 cases (IDs 325-372); OQ-26..29 added.
- Observed inventory: Quick Actions per status - Draft: Edit, Make a Copy, History, Delete; Scheduled: Edit, Make a Copy, History, Cancel, Delete; Active: Make a Copy, View Details, History, Complete, Cancel, Send Follow-Up. History: 13 columns, search by title only, no filter panel, 10 per page, export CSV/Excel/JSON, More Actions: Favorite. Details: no filter panel, search name/email/mobile, 10 per page, Quick Actions per recipient type.
- Next: Response page (cases written from the existing 27 + knowledge, NOT PROBED where a link is needed), List gaps, Delivery content, then the dedupe merge and the final build/validate.
- Response page merged into the single workbook: 27 existing cases ported (macros RSEND/RO/RR, OQ-R1..R4) plus 36 new cases in 7 sheets (Resp Page Content, Standard, Questionnaire, Lifecycle Links, Security, Responsive); OQ-R5..R9 added. All Response page new cases are Partial/NEED VERIFICATION because the page was not probed (needs a real send; QA lead has not answered the send budget). Total 435 cases.
- Reconcile at merge: the None-mode cases 280/284 say "no response link"; the old page case says the page shows title Broadcast Event with no controls (OQ-R5).

## Dedupe merge pass (2026-11-20) - single workbook
- Result: 466 -> 438 cases in one workbook (24 case sheets + Summary, Test Data, Open Questions 42 rows). Old-to-new IDs: `Reports\SpecPacks\Broadcast_Events_ID_Map_20261120.tsv`; every renumbered case carries "old ID n" in its Note.
- Removed (assertions contained in another case): 13, 35, 36, 37, 38, 46, 61, 62, 85, 93, 94, 96, 182, 192, 227, 239 (old numbering) and 12 newer cases (past dates/time, Details toolbar, History column set, newest first, Draft-save duplicate entry, History breadcrumb, Scheduled/Completed/Canceled History, recipient search, Quick Actions mobile, page title per state, response after Complete). Covered by: 245-248 and 255 (search), 243 (chips), 249-250 (Clear), 197-226 (Draft/Schedule values), 212-221 (Send Now), 286-293 and 258/259 (sort), 158-161 and 163-167 (required, defaults), 171-176 (recipient types), 98/100 (past dates and time), 129 (toolbar), 146 (History columns, now the full 13-column list), 147-149/154 (History lifecycle, duplicates, breadcrumb), 116 (recipient search, now with observed matching), 188 (Call), 193 and the page-title cases (response after Complete).
- Edited: case 100 now states the observed past-time block (OQ-01 superseded); 146 and 116 hold the observed values; the scheduled-send Standard Response case now uses the overridden Operational / Critical combination; None-mode cases say "no Acknowledge or Need Help button (link: OQ-R5)".
- Format decision: kept the current 9-column workbook format (QA lead), so the V3.5 validator does not apply; counts are checked from the build output and the Excel sheet row counts.
- Not done / limits: Response page cases are not probed (needs a real send; send budget not yet approved); Recipient and History cases are probed read-only on 1199; real send and schedule cases are written, not run; layout cases need a measured check.

## Progress 2026-11-20 (later): counts against the original plan
- Original plan: about 150 new cases on top of the migrated ones (List 40, Recipient 45, History 30, Response page 35), target 480-520.
- Written so far: 463 cases in the single workbook (351 migrated and reviewed, 28 duplicates removed, about 140 new since the plan). Recipient Screen 43 of about 45 planned (now split by Standard, None and Questionnaire variants), History Screen 18 of about 30, Response page 36 plus the 27 migrated, List about 40 new.
- Still to write: History Screen about 12 (per activity type, per Response Mode variant, export contents, paging with more than 10 rows), Recipient export contents per variant, Response page security with two recipients, SMS and push, layout checks.
- ADO bug 163996 filed for the child-of-hidden-question defect.
