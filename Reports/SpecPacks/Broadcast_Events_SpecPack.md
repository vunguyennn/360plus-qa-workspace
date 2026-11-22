# Spec Pack: Broadcast Events (List + Create/Edit wizard + Quick Actions + Follow-Up/Complete/Cancel)

| Field | Value |
|---|---|
| Owner | Claude (draft for QA review) |
| Reviewer | Vu Nguyen |
| Date | 2026-11-09; updated through 2026-11-22 (current build 5.0.0.1199; baseline sections 1-9 date from 2026-11-10 and are marked where superseded, see section 0) |
| Approved recipient | Vu Nguyen (QA owner); nonsecret label only, address kept in the workspace Account fixtures; at most ONE send card per flow, check Total Selected = 1 first |
| Build (Avatar > About) | 5.0.0.1104 for the resumed scan (read 2026-11-09 after the BE build); the first part of the scan (B3-B7, U20-U35 defaults) was on 5.0.0.1100. Both logged in Workspace\QA_Build_Version.md |
| Environment | https://qaweb360plus.360awareqa.com/ (shared QA workspace). Blank workspace https://vublankv40.360awareqa.com/ for empty states and factory defaults (rule blank-workspace, CS-020; only two older Draft events there) |
| Account / role used | Vu Nguyen Testing' User 23 (QA workspace); role not verified |
| Related ADO items | Story 161037 (PLUS-5207); tasks 161039, 161040, 161134, 161135, 161136, 161203, 161205, 161602, 161752, 162077; bugs listed in section 7 |
| Status | CURRENT v5 (2026-11-22, build 1199): section 0 is the consolidated state; sections 1-9 are the 2026-11-10 baseline with SUPERSEDED marks; the dated "Update" sections at the end are the evidence log. Rows tagged [UI 1100]/[UI 1104] were observed on those builds; [UI old] rows were not re-verified |

**Tags:** `[UI 1100]` / `[UI 1104]` observed in this session on build 5.0.0.1100 / 5.0.0.1104 · `[UI old]` observed in an earlier session (build in note), not re-verified · `[REQ nnn]` from ADO requirement/comment · `[GUESS]` assumption, needs BA.
Sources used: knowledge\Broadcast_Events_161037\Broadcast_Events_161037_Knowledge.md (task text, snapshot 2026-10-23), knowledge\Broadcast_Event_UI_Notes.md (builds 920-1019), Coverage_Matrix_Broadcast.md, ADO digest Rules_08, Pending_QA_Items PQ-07.

---

## 0. Current state (consolidated 2026-11-22, build 5.0.0.1199)
**Basis.** QA lead statements: CLAR-BE-20261120 (sort is plain A-Z / Z-A; default Items per page 10; arrows disabled after a custom range; Response Mode None informs only; the email always shows "Additional Info (PDF)") and CLAR-BE-20261121 (the observed current site behaviour is the Expected Result; recorded per update below). Observed is not BA-approved. The Create/Edit dialog is the same component as Settings > Templates > Broadcasts (CLAR-BT-002); see section 0 of `Broadcast_Templates_SpecPack.md`.

### 0.1 Current behaviour by area (build 1199)
| Area | Current behaviour | Evidence |
|---|---|---|
| Wizard shape | Steps Details, [Questionnaire], Recipients, Review, Send or Schedule; no Info step; title Create / Edit Broadcast Event; Back is not shown on the first step; Next stays disabled until Category is chosen (Priority is blank and enabled before that) | updates (e), (j); OQ-45, OQ-66, OQ-68 |
| Details validation | Title, Subtitle and Message are required (Subtitle required differs from the optional reading of 161040); clearing one disables Next with no inline text; all channels off shows "Enable at least one delivery channel." and disables Next | update (e) W4-W6; Follow-Up dialogs OQ-50, OQ-63 |
| Category / Priority | Defaults Emergency Critical, Urgent Advisory High, Operational Normal, Administrative Low, Test / Drill Low; a Priority override survives Save and Copy; changing the Category after an override resets Priority to the new default; the Priority menu has no blank option | OQ-17; cases 183-192, 529-537 |
| Tokens | Inserted at the caret; Review shows them literally; the delivery email shows them resolved; a Draft saved from a template shows them applied (Title "Operational Alert", Message with the real Workspace Name) | OQ-67, OQ-32; blank workspace probe 2026-11-22 (Templates pack B11) |
| Template | A selected template overrides Details, channels, recipients and questions; the default template is preselected (Category filled); deleting the default leaves "No Template Selected"; a reopened Draft keeps its template | OQ-47; Templates pack B9 |
| Questionnaire | Next disabled with no question; Single / Multi selection with no option shows "Invalid Answers"; duplicate options accepted; Display Rule defaults to Always Visible, Condition read-only "is equal to", only a Single Selection question is offered as parent; questions survive a mode switch in one wizard but are gone after Save in None and reopen | OQ-07, OQ-16, OQ-18, OQ-51 to OQ-53 |
| Recipients and Review | Search, Include all, Recipient List as in R12; Show/Hide Columns disables OK when no column is ticked; Total Selected counts the destinations of the enabled channels; Estimated Reach did not fall below 100% in four channel combinations; the Review instruction reads "Please review the details below before sending or scheduling this broadcast." | OQ-30, OQ-56; Templates pack P1, D3 |
| Schedule | Past time blocked ("Scheduled date and time must be in the future."); the time input needs 24-hour time; the Time Zone preselects the account preference zone (differs from 161040 "None"); a Draft keeps its schedule; editing a Scheduled event keeps it Scheduled with no History row | OQ-01, OQ-21, OQ-62, OQ-65, OQ-48, OQ-10 |
| Make a Copy | Creates a Draft at once and opens Edit at Details (not Info); keeps Title, recipient and questions; the schedule of a Scheduled source is not copied | OQ-04, OQ-05; update (w) |
| List | Default range Today; custom ranges include the end day and an earlier end restarts the range; sort A-Z / Z-A per column except Delivery Channels; sort and column choice are remembered per user; a hidden sorted column keeps its order; Items per page 10 (5, 10, 25, 50, 100, 250); filter groups OR inside and AND between; Responded shows 1 for one of one | OQ-09, OQ-20, OQ-22 to OQ-24, OQ-44, OQ-54, OQ-55, OQ-71 |
| Follow-Up / Complete / Cancel | Completed has Send Follow-Up only; Canceled has no lifecycle action; Follow-Up Response Mode follows the original (Questionnaire stays disabled); all channels off blocks the primary action; reasons and titles accept CJK and literal markup | OQ-03, OQ-08, OQ-13, OQ-49, OQ-50, OQ-72, OQ-73 |
| History / Activity / Response page | History search matches Title only; Event Sent row shows current (not historical) rates; Activity items open an in-panel detail; the response page shows state titles and keeps an editable form after submit | OQ-26, OQ-02, OQ-59, OQ-33, OQ-R1, OQ-R4 |

### 0.2 Baseline rows superseded by observation (old statement kept below)
| Baseline row | Old statement | Current (build 1199) |
|---|---|---|
| B6, Q1, PQ-07 | All channels off: no helper text and Next stays enabled | Helper shown and Next disabled (update (e) W6); PQ-07 no longer reproduces |
| B13, OQ-01 | A past Schedule time is accepted and sent at once | The wizard blocks it; the API was not probed |
| R9, Q3 | Subtitle optional (table) | Subtitle is required in the build |
| B34, Q9 | Time Zone preset "(UTC-07:00) Mountain Time" | Preselects the account preference zone; time blank with placeholder 00:00 |
| B14, Q4 | Make a Copy opens the Info step | Opens Details (task 161134 wording differs; bug 162353) |
| R9, R13 | Token resolution point not stated for Review | Review shows tokens literally; the Draft save applies them; the email shows them resolved |

### 0.3 Open questions (11 open, 21 partly answered; full table in `Reports\Broadcast_Events_TC\broadcast_events_tc.txt`, 82 rows)
OQ-06 dynamic recipients resolved at creation or at send (also Scheduled); OQ-15 export columns per format; OQ-R3 link expiry; OQ-31 questionnaire size limits (the template dialog accepted 101 questions and 60 options unsaved); OQ-34 / bug 163996 children of a hidden parent; OQ-41 and OQ-42 History shows channels, Response Mode and Performed By for activities that sent nothing (defect candidates); OQ-43 which app user may receive Activity items; OQ-57 recipient export question columns; OQ-61 real-time Activity updates; OQ-64 access rules with Reach off, non-managers and removed membership. Defect candidates also: OQ-02 (Event Sent row shows current rates), bug 163339 (Complete without follow-up keeps the old Sent Date).

### 0.4 Test suite and companions
Cases: `Reports\Broadcast_Events_TC\broadcast_events_tc.txt` (BROADCAST-EVENTS-AUTO, the team workbook `Broadcast_Events_Test_Cases_R5.0_Final.xlsx` holds 633 cases). Plan `Broadcast_Events_Full_Suite_Plan_20261120.md`, traceability `Broadcast_Events_Spec_Traceability_20261121.md`, id map `Broadcast_Events_ID_Map_20261120.tsv`, Vietnamese question sheet `Reports\Broadcast_Events_Cau_Hoi_Tra_Loi_20261122.docx`. The Templates dialog cases are `TC-BTPL-001..392` (Templates pack section 0).

---

## 1. Requirement baseline
| ID | Statement | Source | Tag |
|---|---|---|---|
| R1 | Menu path Main Menu > Alert Center > Broadcast Events (1st submenu); visible only in a workspace with 360 Reach enabled | 161039 | REQ |
| R2 | List shows the LATEST update of each event; row click opens Edit for Draft/Scheduled, Details for Active/Completed/Canceled | 161039, 161135 | REQ |
| R3 | Toolbar range: Day/Week/Month/Year/All with < > steppers; default Today; Export (CSV, Excel, JSON); "..." menu (Favorite/Unfavorite, Rate Range); Filter drawer | 161039 | REQ |
| R4 | Header filters: All Broadcast, Draft, Scheduled, Active, Completed, Canceled with counts; default All; selecting a status clears All and statuses add up; icons/colors: Draft purple edit_note, Scheduled blue schedule, Active green play_circle, Completed green check_circle, Canceled red cancel | 161039 | REQ |
| R5 | Columns: Title, Status, Category, Priority, Recipients (e.g. "17 of 125" for subset follow-up), Delivery Channels, Response Mode, Responded, Need Help, Sent Date, Sent By, Quick Actions. Values after sending reflect the most recent original/follow-up/final update. Sent Date = most recent activity (creation, schedule, send, follow-up, complete, cancel) | 161039, 163060 | REQ |
| R6 | Category values: Emergency, Urgent Advisory, Operational, Administrative, Test / Drill. Priority values: Critical, High, Normal, Low. Filter drawer: Category and Priority multi-select chips, default All | 161039 | REQ |
| R7 | Keyword search by Title only | 161039 | REQ |
| R8 | Wizard steps: Details, [Questionnaire only when Response Mode = Questionnaire], Recipients, Review, Send or Schedule. Dialog title Create Broadcast Event / Edit Broadcast Event | 161040 | REQ |
| R9 | Details: Template (active templates; selecting one overrides all fields), Title* , Subtitle, Message* with tokens [Workspace Name], [Category], [Priority], optional one PDF (Upload PDF disabled once uploaded; chip with remove), Category*, Priority* (default from Category: Emergency Critical, Urgent Advisory High, Operational Normal, Administrative Low, Test / Drill Low; user can override) | 161040 | REQ |
| R10 | Delivery: switches Activity & Push, Email, SMS default all On; Response Mode None / Standard Response / Questionnaire default Standard Response | 161040 | REQ |
| R11 | When all channels are off show "Enable at least one delivery channel." below "Send alerts via"; disable Next and Back and block step-tab navigation; Cancel stays available | 161040 | REQ |
| R12 | Recipients: search User/AD Group, Security Role (members at creation time), Mobile Number, Email Address, Recipient List, Include all workspace users, Include all workspace smartphones; table (Name, Type, Contact/Identifier, Count, Quick Actions), "Selected recipients (X)", Remove Selected. While "Include all workspace smartphones" is checked, individual Smartphone selection is disabled | 161040, 161752, 162380 | REQ |
| R13 | Review: Event Details (Template, Title, Subtitle, Message, Category, Priority, Response Required/Due, Attachment); Recipients & Delivery Channels (Total Selected, Push, Email, SMS counts, enabled channels only); Estimated Reach % = recipients with at least one usable channel / total selected, green at 100% else amber, with "[X] recipients will not receive this broadcast" and View Recipients | 161040 | REQ |
| R14 | Send or Schedule: Send Now (default) or Schedule for Later with Date*, Time*, Time Zone* (all zones supported by 360, same as Account > Preferences). Buttons: Save as Draft, Cancel, Back, Next, Send Broadcast Now / Schedule Broadcast | 161040 | REQ |
| R15 | Quick Actions by status: Edit (Draft, Scheduled); Make a Copy (any; creates a Draft); View Details (Active, Completed, Canceled); History (any); Complete (Active); Cancel (Scheduled, Active); Send Follow-Up (Active, Completed); Delete (Draft, Scheduled) | 161134 | REQ |
| R16 | Follow-Up / Cancel / Complete dialog: title per action; reason required (Follow-up / Cancel / Complete Reason*); Send Follow-up (default) vs No Follow-up radios only for Cancel/Complete; Recipients select: All original (n), No Response (n), Need Help (n), Acknowledged (n); template, title, subtitle, message, PDF, category, priority, channels default to the last sent version; Response Mode disabled for a follow-up of a Questionnaire event; button Send Now or Cancel Broadcast | 161136 | REQ |
| R17 | Send/Follow-up updates the ORIGINAL Activity item (no new item); new push/SMS/email are created and the push points to the updated Activity item | 161136, 161205 | REQ |
| R18 | Follow-up on an event sent with Response Mode None may change Response Mode to Standard Response; Questionnaire follow-up keeps the original mode | 163118 | REQ |
| R19 | History: newest first; entries Draft Saved, Event Scheduled, Event Sent, Follow-Up Sent, Event Completed, Event Canceled; Complete/Cancel with follow-up = one combined entry; reason stored with the entry; routine edits create no entry | 161602 | REQ |
| R20 | Delivery processing de-duplicates per channel and resolves dynamic sources at send time (including at the scheduled time) | 161203 | REQ |
| R21 | Review counts per selected user: Email +1; SMS +1 only if the profile has a phone number; Push counts per mobile-app login (one user can show many; not a defect) | owner rule 2026-10-30 | REQ (owner) |

## 2. UI inventory (build 1100)
### 2.1 List page `/aware/alerts-center/broadcast-events/list`
| ID | Control | Type | data-testid | State seen | Tag |
|---|---|---|---|---|---|
| U1 | Breadcrumb Home > Alert Center > Broadcast Events | breadcrumb | breadcrumbs-item-0/1 | | UI 1100 |
| U2 | Range selector Today / Week / Month / All with < > | toggle group | (not captured) | default Today; Today gave 0 events and the empty state | UI 1100 |
| U3 | Export | button | alerts-center-toolbar-broadcast-export-button | | UI 1100 |
| U4 | "..." More actions | button | (not captured) | | UI 1100 |
| U5 | Filter | button | alerts-center-toolbar-filter-button | opens drawer | UI 1100 |
| U6 | Header cards All Broadcast, Draft, Scheduled, Active, Completed, Canceled (count + icon) | cards | (not captured) | All Broadcast selected by default; counts 0 on Today | UI 1100 |
| U7 | Search by title | text | (not captured) | placeholder "Search by title" | UI 1100 |
| U8 | New Broadcast Event "+" | button | broadcast-list-new-button | pink round button, top right of the table | UI 1100 |
| U9 | Show/Hide Columns | button | menu-columns-open-button | | UI 1100 |
| U10 | Table columns: Broadcast Title, Status, Category, Priority, Recipients, Delivery Channels, Response Mode, Responded, Need Help, Sent Date, Sent By (+ actions column) | table | cells: broadcast-event-title-cell, -status-cell, -category-cell, -priority-cell, -recipients-cell, -deliveryChannels-cell, -responseMode-cell, -totalResponded-cell, -totalNeedHelp-cell, -sentDate-cell, -sentBy-cell, broadcast-events-actions-cell | column header says "Broadcast Title" (R5 says Title) | UI 1100 |
| U11 | Row actions menu | button | broadcast-events-row-actions-button | menu content not opened on 1100 | UI 1100 |
| U12 | Delivery channel icons | icons | broadcast-event-delivery-channel-email-icon / -activity-push-icon / -sms-icon | | UI 1100 |
| U13 | Paginator, "Items per page": options 5, 10, 25, 50, 100, 250; DEFAULT 10 (250 is only the largest option) | paginator | src-app-main-aware-web-broadcast-events-paginator | SUPERSEDED 2026-11-20: the earlier note "250 per page by default" was a worn-in view; a fresh workspace shows 10, also with range All (UI 1183) | UI 1183 |
| U14 | Filter drawer: Category and Priority chip groups | drawer | broadcast-events-filter-drawer, broadcast-events-category-filter-chip-listbox, broadcast-events-priority-filter-chip-listbox | chips not opened on 1100 | UI 1100 |
| U15 | Empty state "No results found" + "Clear Filters" | state | (not captured) | seen with Today range | UI 1100 |
| U16 | Favorite bookmarks of the toolbar (e.g. "Broadcast Events", "Event History") | buttons | bookmark-toolbar-list-item-* | per user | UI 1100 |

### 2.2 Create dialog `mat-dialog-container` (prefix of every id below: settings-broadcast-event-dialog-)
| ID | Control | data-testid (suffix) | Default seen on 1100 | Tag |
|---|---|---|---|---|
| U20 | Stepper (4 steps: Details, Recipients, Review, Send or Schedule) | stepper | later steps greyed and not clickable at start | UI 1100 |
| U21 | Broadcast Template select | details-broadcast-template-select | "No Template Selected" (R9 says default template if available: [GUESS] none configured) | UI 1100 |
| U22 | Title* | details-title-input (+ details-title-token-button "Insert token") | "[category] Alert", required | UI 1100 |
| U23 | Subtitle* | details-subtitle-input (+ token button) | "[category] Alert"; label shows * although R9 says optional (conflict, see Q3) | UI 1100 |
| U24 | Message* | details-message-textarea (+ token button) | "Attention: This is a [priority] [category] notification from [Workspace Name]. Please review ... [Workspace Name]" | UI 1100 |
| U25 | Upload PDF | details-upload-pdf-button | enabled | UI 1100 |
| U26 | Category* | details-category-select | empty; options Emergency, Urgent Advisory, Operational, Administrative, Test / Drill | UI 1100 |
| U27 | Priority* | details-priority-select | empty until Category chosen | UI 1100 |
| U28 | Push, Email, SMS switches | details-push-toggle, details-email-toggle, details-sms-toggle | all On | UI 1100 |
| U29 | Response Mode | details-response-mode-select | Standard Response | UI 1100 |
| U30 | Save as Draft / Cancel / Next | schedule-save-draft-button (shared id), details-cancel-button, details-next-button | Next disabled until Category and Priority set; Cancel enabled | UI 1100 |
| U31 | Recipients step: fields User or AD Group, Security Role, Smartphone, Mobile Number (+1 prefix), Email Address, checkboxes Include all workspace users / Include all workspace smartphones, Recipient List (predefined lists) | recipients-include-all-checkbox, recipients-include-all-smartphones-checkbox, security-role-search-input, smartphone-search-input, template-recipients-search-input (prefix settings-broadcast-event-); the Email and Mobile inputs have no data-testid | Selected card shows "No selected recipients"; Next disabled until a recipient exists; the dialog subtitle text also contains "Editable create" | UI 1104 |
| U32 | Selected recipients table: Name, Type, Contact / Identifier, Count, paginator (10 per page) | recipients-selected-card, recipients-state-empty | One email row: Type "Email Address", Count 1 | UI 1104 |
| U33 | Recipients buttons Cancel, Back, Next, Save as Draft | recipients-cancel-button, recipients-back-button, recipients-next-button | | UI 1104 |
| U34 | Review: Total Selected, Mobile App (Push), Email, SMS, Estimated Reach %, message "All N recipients will receive this broadcast"; Cancel, Back, Next | review-total-selected, review-mobile-push, review-email, review-sms, review-estimated-reach, review-reach-complete-message, review-cancel/back/next-button | One email recipient: Total 1, Push 0, Email 1, SMS 0, Estimated Reach 100% | UI 1104 |
| U35 | Send or Schedule: radios Send Now (default) and Schedule for Later; Date*, Time* (AM/PM toggle), Time Zone* (clearable); note "The broadcast will be delivered at the scheduled time in the selected time zone."; buttons Save as Draft, Cancel, Back, send button | schedule-send-now-radio, schedule-later-radio, schedule-date-time-control, schedule-time-zone-select, schedule-cancel-button, schedule-back-button, send-button | Send Now: button "Send Broadcast Now"; Schedule for Later: button "Schedule Broadcast" disabled until Date and Time are filled; Time Zone defaulted to "(UTC-07:00) Mountain Time (US & Canada)" | UI 1104 |
| U36 | Questionnaire step (Add Question, table Order/Question/Answer Type/Required/Display Rule/Quick Actions) | not scanned | | UI old (b920-1019) |
| U37 | Complete / Cancel / Send Follow-Up dialog. Fields: Reason textarea, Send Follow-up / No Follow-up radios (Complete and Cancel only), Recipients select, Template, Title, Subtitle, Message (token buttons), Upload PDF, Category, Priority, channel switches, Response Mode, Cancel, submit | (id prefix not recorded; ids end with) reason-textarea, follow-up-mode-radio-group, send-follow-up-radio, no-follow-up-radio, recipient-group-select, details-*-input/select/toggle, cancel-button, submit-button | Complete dialog: submit "Complete Broadcast" disabled until the reason is typed; Send Follow-up preselected; title prefilled with the latest title; Category/Priority prefilled; Response Mode None. Send Follow-Up dialog: no radios, submit "Send Now" disabled at start | UI 1104 |
| U38 | Details page `/broadcast-events/<id>/list` (Active event): toolbar buttons Complete Broadcast, Send Follow-Up, Cancel Broadcast, quick-actions button; search; show/hide columns; table columns Bulk Select, Avatar, Name, Response, Response Time, Additional Comments, Location, Address, Reported Ago, Mobile, Email | broadcast-recipients-toolbar-complete-event-button, -send-update-button, -cancel-event-button, main-secondary-toolbar-quick-actions-button, broadcast-recipients-search-input, broadcast-recipients-check-all-items-checkbox, broadcast-recipients-select-row-checkbox, broadcast-recipient-avatar-cell | Questionnaire answer columns not checked | UI 1104 |
| U39 | History page `/<id>/history`: search, show/hide columns, filter drawer, paginator; columns Activity, Broadcast Title, Status, Category, Priority, Recipients, Response Rate, Need Help, Delivery Channels, Response Mode, Activity Date, Performed By, Reason | broadcast-history-search-input, broadcast-history-delivery-channels-icons, broadcast-history-paginator, broadcast-history-filter-drawer | Activity Date format "2026-11-08 1:00 PM" (no UTC offset shown) | UI 1104 |
| U40 | Response page `/broadcast-event-response` (opened from the email button) | not scanned | | UI old |

## 3. Behavior
| ID | Action | Precondition | Result | Req | Tag |
|---|---|---|---|---|---|
| B1 | Open the list | Reach enabled | Default range Today; header counts and rows follow the range; empty state when none | R1, R3 | UI 1100 |
| B2 | Choose range All | | List loads (about 10-25 s on 430 events in build 920); 10 rows per page by default (SUPERSEDED 2026-11-20: 250 was a remembered choice, not the default) | R3 | UI 1100 (rows) / UI old (timing) |
| B3 | Click "+" | | Create dialog opens at Details; first click can only show a tooltip (build 951) | R8 | UI 1100 (dialog opens) |
| B4 | Open Create, leave defaults | | Template none; Title/Subtitle "[category] Alert"; default message; all channels On; Standard Response; Next disabled | R9, R10 | UI 1100 |
| B5 | Choose Category | | Priority fills: Emergency Critical, Urgent Advisory High, Operational Normal, Administrative Low, Test / Drill Low; Next becomes enabled | R9 | UI 1100 (all five checked) |
| B6 (SUPERSEDED 2026-11-22, see 0.2) | Turn all three channels off | Category and Priority set | NO "Enable at least one delivery channel." text and Next stays ENABLED. Expected R11. Mismatch known as PQ-07 (not filed) | R11 | UI 1100 (also 1043) |
| B7 | Click Cancel in the dialog | | Dialog closes, nothing saved | R14 | UI 1100 |
| B8 | Escape while a question-row menu is open | | Whole Create wizard closes with nothing saved | - | UI old (1016) |
| B9 | Recipients: type an email + Enter | | Row added; Review shows Total 1, Email 1 | R12, R21 | UI old |
| B10 | Recipients: template that carries its own recipients | | Review total rises (22 on a 1-recipient test); remove extra rows and re-read Review before any send | R12 | UI old (CS-011) |
| B11 | Recipient search containing an apostrophe | | Never returns (bug 163543, New) | R12 | UI old (1019) |
| B12 | Add mobile +15202762353 (VoIP) | | First Enter shows warning "Invalid mobile number, type is VoIP."; second Enter adds the row | R12 | UI old |
| B13 (SUPERSEDED 2026-11-22, see 0.2) | Schedule for Later with a past time | | Accepted and sent at once (do not use) | R14 | UI old |
| B14 (PARTLY SUPERSEDED 2026-11-22: opens Details, see 0.2) | Make a Copy | any status | Draft created immediately (even if the dialog is cancelled); channels and Response Mode kept (163340 fixed); Draft shows without reload (163341 fixed); task text says opens Info step, bug 162353 says Details | R15 | UI old (1016) |
| B15 | Quick actions per status | | Draft: Edit, Make a Copy, History, Delete. Scheduled adds Cancel. Active: Make a Copy, View Details, History, Complete, Cancel, Send Follow-Up. Completed: Make a Copy, View Details, History, Send Follow-Up. Canceled: Make a Copy, View Details, History | R15 | UI old (920) |
| B16 | Complete / Cancel dialog | Active | Defaults to Send Follow-up, Recipients "All original recipients (N)", channels prefilled from the original, title prefilled with the latest title; "No Follow-up" hides the form and shows "No follow-up message will be broadcasted to recipients." | R16 | UI old (1016-1019) |
| B17 | Send Follow-Up on a Completed event | | Opens with all channels off and Response Mode None | R16 | UI old |
| B18 | Complete without follow-up | Active | Status Completed but History Activity Date and list Sent Date keep the old send time (bug 163339, state New in digest) | R5, R19 | UI old (1016-1019) |
| B19 | Complete/Cancel with follow-up | | ONE History row "Event Completed"/"Event Canceled"; standalone follow-up = "Follow-Up Sent" | R19 | UI old |
| B20 | Activity panel after follow-up | user recipient | One item per event, updated ("Updated Broadcast - <title>"); email/SMS-only recipients get no Activity item | R17 | UI old |
| B21 | History "Event Sent" row | | Shows the CURRENT Response Rate / Need Help instead of the values at activity time (B003-HIST-03) | R19 | UI old |
| B22 | Response page via email link | Active event | Responding works; location columns show "-" when the browser gave no location; a user with several devices shows "Multiple" | - | UI old |
| B23 | Questionnaire: Display Rule | needs a select-type question | Only after a select-type question; conditional question shows/hides live on the response page; moving a question above its rule source and removing a used question are blocked; Single Selection without options blocked ("Invalid Answers"); Edit Save disabled until a change | - | UI old |
| B24 | Sorting | | Server collation (blank titles first), Priority alphabetical, Delivery Channels not sortable (162591) | R5 | UI old (known behavior) |
| B25 | Export | | Month export header ends 22:59 (same as Action Alerts); see knowledge\Excel_Export_Header.md | R3 | UI old |
| B26 | Range Month (Nov 2026) | | Header counts All 75, Draft 19, Scheduled 4, Active 41, Completed 9, Canceled 2 (sum of statuses 75, equals All) and the paginator showed 1-75 of 75 | R3, R4 | UI 1104 |
| B27 | Open Filter drawer | | Panel lists Category chips (Emergency, Urgent Advisory, Operational, Administrative, Test / Drill) and Priority chips (Critical, High, Normal, Low); both groups multi-select (5 and 4 chips), consistent with the chip rule | R6 | UI 1104 |
| B28 | Select chip Emergency (range Today, 2 Operational drafts) | | List and header cards go to 0 at once; empty state "No results found"; panel title "Filters (1)", "Clear All", group "Category (1) Clear", toolbar "1 filter applied" | R6 | UI 1104 |
| B29 | Add chip Operational | | Both chips stay selected (multi); the 2 drafts reappear; "2 filters applied" | R6 | UI 1104 |
| B30 | Clear All | | Filters cleared and list restored | R6 | UI 1104 |
| B31 | Row actions menu per status | | Draft: Edit, Make a Copy, History, Delete. Scheduled: Edit, Make a Copy, History, Cancel, Delete. Active: Make a Copy, View Details, History, Complete, Cancel, Send Follow-Up. Completed: Make a Copy, View Details, History, Send Follow-Up. Canceled: Make a Copy, View Details, History. All equal to R15 | R15 | UI 1104 (supersedes B15) |
| B32 | Recipients step with no recipient | | Next disabled; adding an email row (Enter) enables Next and clears the field | R12 | UI 1104 |
| B33 | Review with one email recipient | | Total 1, Push 0, Email 1, SMS 0, Estimated Reach 100%, "All 1 recipients will receive this broadcast" | R13, R21 | UI 1104 |
| B34 (Time Zone preset SUPERSEDED 2026-11-22, see 0.2) | Schedule for Later chosen | | Date*, Time*, Time Zone* appear; Time Zone preset "(UTC-07:00) Mountain Time (US & Canada)"; "Schedule Broadcast" disabled until date and time are set | R14 | UI 1104 |
| B35 | Cancel in the dialog after data was entered | | Dialog closes at once without a confirmation; nothing was saved or sent | R14 | UI 1104 |
| B36 | Complete dialog (Active event) | | Send Follow-up preselected, Recipients "All original recipients (1)", Reason empty, submit "Complete Broadcast" disabled; choosing No Follow-up hides the form and shows "No follow-up message will be broadcasted to recipients." (submit still disabled until a reason) | R16 | UI 1104 |
| B37 | Send Follow-Up dialog (Active event) | | Title "Send Follow-Up", no Send/No Follow-up radios, Recipients options: All original recipients (1), No Response (1), Need Help (0), Acknowledged (0); Response Mode None; submit "Send Now" disabled | R16 | UI 1104 |
| B38 | View Details (Active) | | Opens `/broadcast-events/<id>/list` with toolbar Complete Broadcast, Send Follow-Up, Cancel Broadcast and the recipients table (columns in U38) | R2 | UI 1104 |
| B39 | History page of one event | | Rows (newest first): "Event Sent / Active", "Event Canceled / Canceled", "Event Scheduled / Scheduled" with Activity Date 2026-11-08 1:00 PM, 1:00 PM and 12:00 PM. The Details toolbar of the same event still offered Complete/Cancel (Active). Needs a check with the event owner: an "Event Canceled" row above "Event Scheduled" while the event is Active | R19 | UI 1104 (observation, not a verdict) |
| B40 | Category chosen in Create on 1104 | | Operational gave priority Normal and Next became enabled (same as 1100) | R9 | UI 1104 |

## 4. Business logic and rules
| ID | Rule | Roles | Limits / format | Source | Tag |
|---|---|---|---|---|---|
| L1 | Lifecycle: Draft (not sent) -> Scheduled (queued) -> Active (collecting responses) -> Completed or Canceled | operator | Complete only from Active; Cancel from Scheduled/Active | 161039, 161134 | REQ |
| L2 | Estimated Reach counts each recipient once and only if a usable channel exists | | % formula in R13 | 161040 | REQ |
| L3 | Latest response per recipient is the current response; statistics update in real time while Active | | | 161136, 161205 | REQ |
| L4 | Security-role recipients are resolved at creation time per 161040 but dynamic sources are resolved at send time per 161203 | | conflict, see Q2 | 161040, 161203 | REQ (conflict) |
| L5 | Review count rules (R21) | | Push may exceed 1 per user | owner | REQ (owner) |
| L6 | Title/Category/Priority/Recipients/Channels in the list always show the latest sent update | | | 161039 | REQ |
| L7 | History entries per R19; routine edits create none | | | 161602 | REQ |
| L8 | Audit logs: Reports > Audit Logs > Record Management, search by event id; response rows include response type and text (B137-AUDIT-RESPONSE, ADO 163551); format reference knowledge\Audit_Log_Format.md | | | digest | REQ (machine extracted) |
| L9 | Workspace without 360 Reach: Broadcast Events hidden | | | 161039, 162557 | REQ |

## 5. UX / layout
Nothing measured on build 1100. Visual notes only (screenshots, not measurements): the stat cards show the status icon at the right of each count; the Create dialog uses a two-card layout (Content left, Delivery right) with the footer buttons Save as Draft, Cancel, Next at the bottom right. Layout claims stay NOT TESTED until measured. Known bug history: Dark Mode Activity visibility (162581, 162912), Favorite icon/text (162349, 162763), History Draft label colour (162446).

## 6. Open questions (for BA)
| ID | Question | Affects | Answer |
|---|---|---|---|
| Q1 | All channels off: is the helper "Enable at least one delivery channel." plus a disabled Next still required (161040, confirmed 161448)? The build shows neither (PQ-07) | R11, B6 | ANSWERED-OBS 2026-11-22: build 1199 shows the helper and disables Next (OQ-50, update (e) W6) |
| Q2 | Security Role/AD group members: resolved when the event is created or when it is sent (also at the scheduled time)? 161040 and 161203 differ | L4, B20 | OPEN (OQ-06) |
| Q3 | Subtitle: optional (161040 table, Learned_Summary) or required (label "Subtitle*" on the build, template says required)? | U23 | ANSWERED-OBS 2026-11-22: Subtitle is required in the build (update (e) W5) |
| Q4 | Make a Copy: open at Info step (161134) or Details step (162353); Info tab was removed (162350) | B14 | ANSWERED-OBS 2026-11-22: opens Details (OQ-05) |
| Q5 | Default template ("Default: Default template, if available"): which template, if any, should preselect? | U21 | ANSWERED-OBS 2026-11-22: the default template is preselected with its Category (Templates pack B9) |
| Q6 | List column title: "Title" (R5) vs "Broadcast Title" (build; History fix 162355 renamed it) | U10 | |
| Q7 | Complete without follow-up: confirm the Sent Date / History Activity Date must show the completion time (bug 163339 reproduces on 1016-1019) | B18 | OPEN: bug 163339 still reported; see 0.3 |
| Q8 | Time zone shown in Sent Date, History and Schedule for Later: user preference, workspace or project zone? (see knowledge\UTC_Offset_Display_Locations.md) | B2, B25 | PARTLY (OQ-14): list and History show the account zone; mailbox shows its own zone |
| Q9 | Schedule for Later presets "(UTC-07:00) Mountain Time (US & Canada)" while the toolbar clock showed "(UTC-6.00) MST" at the same time. Which source presets the Time Zone field, and is the toolbar label correct? | B34 | ANSWERED-OBS 2026-11-22: preselects the account preference zone (OQ-65) |
| Q10 | History order: should "Event Canceled" appear above "Event Scheduled" for an event whose list status is Active (event 2595)? Confirm with the event owner and the History rules | B39 | |
| Q11 | Header cards and range buttons have no data-testid (list page); can dev add them for automation? | U2, U6 | |

## 7. Known bugs / exclusions (states from the ADO digest; re-read live ADO before use)
| ADO ID | State (source date) | Scenario |
|---|---|---|
| 163339 | New (digest 2026-11-03; the file returned a permission error on 2026-10-30) | Complete/Cancel without follow-up does not update History Activity Date or list Sent Date |
| 163543 | New (filed 2026-10-30) | Recipient search with apostrophe never returns |
| 163539 | Active (2026-10-30) | Share Live Link, user with multiple locations |
| 163542 | Active (2026-10-30) | Recipients Location shows more than 6 decimals |
| 162999 | Active (2026-10-30) | Template recipients list shows inactive users/smartphones |
| 163509 | Active (2026-10-30) | Response page loads forever after the Reach license expires |
| 163229, 163326 | digest says Closed (2026-11-03) | re-test before relying (Closed is not proof of a fix) |
| 163678, 163657 | Active (digest batch 163) | Event History export fails; Activity > Respond to Broadcast detail stuck loading |
| PQ-07 | candidate, not filed | All channels off: no helper text, Next enabled (B6) |

## 8. Coverage checklist (2026-11-10 baseline; current coverage is the test suite, see 0.4)
Status: [x] observed on 1100, [~] observed on an older build, [ ] not covered.
- List: display [x], default range [x], empty state [x], range All [x], range Month and header counts [x], sort [~], search [~], status header filters [ ] (counts seen, card click not tested), Category/Priority chip filter [x] (Category tested; Priority chips not clicked), export [~], show/hide columns [ ], pagination [~], role/permission [ ], Reach-off workspace [~].
- Create: Details defaults [x], Category-to-Priority [x], channels off [x on 1100], Template override [ ], tokens [ ], PDF upload [~], Response Mode None/Standard/Questionnaire [~], Recipients email [x], other recipient types [ ], Include all [ ], Review counts/Estimated Reach [x for 1 email], Send Now [~ (button seen, not used)], Schedule for Later fields [x], Save as Draft [~], Cancel [x].
- Quick Actions menu per status [x], Complete and Send Follow-Up dialogs open state [x] (no submit), Details page layout [x], History page columns [x]; Cancel Broadcast dialog, Activity panel, Response page, Audit log, Dark Mode, time zone display: [~] or [ ] (see section 3).
- Not covered at all: SMS delivery (VoIP blocked), push on a real device, questionnaire PDF download, Multi-select questions authoring.

## 9. Test case candidates (WRITTEN, see 0.4; the original grouping is kept below)
Suggested groups for the team (IDs placeholders): BC-LST (list, filters, range, export), BC-CRT (create/validation), BC-REC (recipients, Review counts), BC-SCH (send/schedule), BC-QA (quick actions per status), BC-FUP (follow-up/complete/cancel), BC-HST (history), BC-RSP (response page/questionnaire), BC-AUD (audit log). Existing libraries to reuse and not duplicate: knowledge\Test_Case_Library_Broadcast.md, knowledge\Test_Cases\TC_BROADCAST-EVENTS-AUTO.md (e.g. BROADCAST-EVENTS-AUTO-069 all channels off).

## Session note
Scan done in two parts on 2026-11-09: build 5.0.0.1100 (list, Create Details), then, after the BE build, 5.0.0.1104 (Filter drawer, row menus, Recipients/Review/Schedule steps, Complete and Send Follow-Up dialogs, Details page, History page). Read-only: no event was created, saved, sent, completed, canceled or deleted; every dialog was closed with Cancel; one email address was typed in the Recipients step of an unsaved Create dialog and discarded; no setting was changed.
Not re-run on 1104: B6 (all channels off, no helper text, Next enabled) was observed on 1100 only. Not covered: Questionnaire step, template selection, PDF upload, tokens, Include all checkboxes, search by title, Show/Hide Columns, Export, Make a Copy / Edit / Delete, Cancel Broadcast dialog, Day/Week/Year ranges, response page, Activity panel, audit log, dark mode, roles, layout measurements.

## Update 2026-11-10 (build 5.0.0.1105; read-only except Draft records; nothing was sent or scheduled)
Rows below are [UI 1105] and supersede [UI old] / [UI 1100] / [UI 1104] rows on the same topic.

### List
- Breadcrumb "Alert Center > Broadcast Events" (not "Home > ..."); route /aware/alerts-center/broadcast-events/list; product name in tab titles is "360° Plus 2".
- Range selector has 4 options: Today (default), Week, Month, All (no "Day" and no "Year"); "<" and ">" steppers around "Today". R3 lists Day/Week/Month/Year/All (Q23 answered: build differs from the requirement text).
- Header cards All Broadcast, Draft, Scheduled, Active, Completed, Canceled with counts. Export button (alerts-center-toolbar-broadcast-export-button) menu: CSV (…-export-csv), Excel (…-export-xlsx), JSON (…-export-json). Filter button (alerts-center-toolbar-filter-button) opens broadcast-events-filter-drawer with category/priority chip groups.
- Page "More Actions" menu: "Unfavorite" (page already favorited) and "Date Range" (Q21 answered: the item is "Date Range", not "Rate Range").
- Columns on the list: Broadcast Title, Status, Category, Priority, Recipients, Delivery Channels (icons), Response Mode, Responded, Need Help, Sent Date, Sent By, Quick Actions; list test ids broadcast-event-<column>-cell, broadcast-events-row-actions-button, broadcast-list-new-button; Q6 answered: header is "Broadcast Title" (not "Title").
- Draft row menu: Edit, Make a Copy, History, Delete.

### Create wizard (dialog "Create Broadcast Event", 4 steps: Details, Recipients, Review, Send or Schedule)
- Details defaults: Template "No Template Selected"; Title prefilled with the literal "[category] Alert"; Subtitle prefilled with "[category] Alert"; Message prefilled with 'Attention:\n\nThis is a [priority] [category] notification from [Workspace Name].\n\nPlease review this information and follow any provided instructions.\n\nAdditional updates will be provided as information becomes available.\n\n[Workspace Name]'; Category and Priority empty; Response Mode "Standard Response"; Activity & Push, Email, SMS all On. Next disabled until Category is chosen (Q22 answered: the title default is the literal "[category] Alert", tokens are not substituted).
- Required fields (aria required): Title, Subtitle, Message, Category, Priority; Template and Response Mode optional (Q3 answered: Subtitle is required on 1105).
- Category options: Emergency, Urgent Advisory, Operational, Administrative, Test / Drill. Category sets Priority: Emergency = Critical, Urgent Advisory = High, Operational = Normal, Administrative = Low, Test / Drill = Low (R9 confirmed).
- All three channels Off: no helper text "Enable at least one delivery channel." appears, Next stays enabled, Cancel and Save as Draft enabled (Q1: R11 not met on 1105; PQ-07 reproduced, not filed).
- Recipients step: group "Add recipients" with User or AD Group, Security Role, Smartphone, Mobile Number (+1), Email Address, Recipient List, checkboxes "Include all workspace users" and "Include all workspace smartphones"; table Name, Type, Contact / Identifier, Count; empty state; footer Save as Draft, Cancel, Back, Next. Typing an email + Enter adds one row (Type "Email Address", Count 1).
- Review step: "Please review the details below before sending or scheduling this broadcast."; Event Details lists Title, Subtitle, Message, Category, Priority, Response Mode (Template and Attachment not listed when none is selected); Recipients & Delivery Channels: Total Selected 1, Mobile App (Push) 0, Email 1, SMS 0, Estimated Reach 100%, "All 1 recipients will receive this broadcast" (Q24 answered: no "Response Required/Due" label on 1105; the field is "Response Mode").
- Send or Schedule: "Choose when you want this broadcast to be delivered."; radios Send Now (default, "Send this broadcast immediately to all recipients.") and Schedule for Later ("Choose a date and time to send this broadcast."); Schedule fields Date* (placeholder YYYY-MM-DD, calendar), Time* (placeholder 01:00 with AM toggle), Time Zone* preset "(UTC-06:00) Mountain Time (Alberta)" with clear X; note "The broadcast will be delivered at the scheduled time in the selected time zone."; buttons Save as Draft, Cancel, Back, "Send Broadcast Now" (Send Now) or "Schedule Broadcast" (disabled until Date and Time). Q9: the preset is "(UTC-06:00) Mountain Time (Alberta)", same offset as the toolbar clock (UTC-6.00); the 1104 note "(UTC-07:00) Mountain Time (US & Canada)" is not reproduced.
- Save as Draft: from the Send Now option it saved one Draft with the entered Title, Category, Priority and 1 recipient; Delivery Channels icons show Push, Email, SMS. Candidate defect (not filed): with "Schedule for Later" selected and Date/Time empty, clicking Save as Draft twice left the dialog open and created TWO Draft records with empty Title, 0 recipients and no Category.
- Make a Copy: opens the dialog titled "Edit Broadcast Event" on the Details step with the copied Title unchanged, all step tabs enabled; the copy is created as a Draft immediately (list +1) even after Cancel (Q4 answered: Details step; B14 reconfirmed).
- History of a Draft (/aware/alerts-center/broadcast-events/<id>/history): columns Activity, Broadcast Title, Status, Category, Priority, Recipients, Response Rate, Need Help, Delivery Channels, Response Mode, Activity Date, Performed By, Reason; one row "Draft Saved", Activity Date "2026-11-09 9:53 PM" (QA clock MST), Performed By "Vu Nguyen Testing' User 23", Reason "—".

### Not scanned on 1105 (still [UI old]/[UI 1104])
Questionnaire step (needs Response Mode Questionnaire), Active/Scheduled/Completed/Canceled event dialogs (Complete, Cancel, Send Follow-Up), Details page of an Active event, sorting, Week/Month/All counts, response page and audit log. No Active, Scheduled, Completed or Canceled event existed in the Today range during the scan.

### Test data cleanup
The four Draft records created in this scan (AI_QA_TEST_BE_SPEC_1110 event 2622, its copy, and two Drafts with empty titles) were DELETED on 2026-11-10 after the user approved (row Quick Actions > Delete > confirm dialog "Delete selected broadcast event <id>?"); the list is back to the two older drafts AI_QA_TEST_EVG_20261107_131917_EDIT and AI_QA_TEST_EVQ_20261107_132300, which were not touched.

## Update 2026-11-10 (b), build 5.0.0.1105: Month range and Active-event dialogs (read-only, nothing submitted)
- Range Month shows label "Nov 2026" between the steppers; header counts 75 = Draft 19 + Scheduled 4 + Active 41 + Completed 9 + Canceled 2 (sum equals All Broadcast); the Active card filters the list to 41 rows; Recipients column shows "1 of 1" and "4 of 7" style values.
- Active row menu (testids): Make a Copy (broadcast-events-row-copy-button), View Details (-view-details-button), History (-view-history-button), Complete (-active-button), Cancel (-cancel-button), Send Follow-Up (-follow-up-button). Matches R15.
- Complete dialog "Complete Broadcast": label "Complete Reason" (textarea broadcast-event-action-dialog-reason-textarea), radios "Send Follow-up" (default) and "No Follow-up", Recipients select (broadcast-event-action-dialog-recipient-group-select) = "All original recipients (1)", follow-up fields inherit the latest sent Title, Subtitle, Message (e.g. "AI_QA_TEST_EVG_20261107_131917_EDIT"), Template "Select a Template", Upload PDF, Category Operational, Priority Critical, Delivery switches Activity & Push Notification / Email / SMS, Response Mode None; buttons Cancel and "Complete Broadcast" (disabled until a reason is entered). With "No Follow-up": text "No follow-up message will be broadcasted to recipients." and the message fields are hidden.
- Cancel dialog "Cancel Broadcast": same layout with label "Cancel Reason", "Send Follow-up" default, "No Follow-up" shows the same text; buttons Cancel and "Cancel Broadcast" (disabled until a reason).
- Send Follow-Up dialog "Send Follow-Up": label "Follow-up Reason", NO follow-up radios, Recipients options "All original recipients (1)", "No Response (1)", "Need Help (0)", "Acknowledged (0)", same inherited fields; buttons Cancel and "Send Now" (disabled until a reason). R16 confirmed. All three dialogs were closed with Cancel.
- Still not scanned on 1105: View Details page (session expired when opening it), History of an Active event, Questionnaire step, sorting, Scheduled/Completed/Canceled row menus, response page, audit log. These stay [UI old]/[UI 1104].

## Update 2026-11-10 (c), build 5.0.0.1105: remaining scan (read-only; no record created, nothing submitted)
- Session expired once during the scan; the user signed in again. After re-login the toolbar clock reads "(UTC-7.00) PST" (earlier "(UTC-6.00) MST"); the Schedule for Later preset was observed as "(UTC-06:00) Mountain Time (Alberta)" before the change, so Q9 needs a re-check of the preset against the new clock before any time zone case is written.
- Row menus per status (R15 confirmed, testids broadcast-events-row-*-button):
  - Draft: Edit, Make a Copy, History, Delete.
  - Scheduled: Edit, Make a Copy, History, Cancel, Delete.
  - Active: Make a Copy, View Details, History, Complete, Cancel, Send Follow-Up.
  - Completed: Make a Copy, View Details, History, Send Follow-Up.
  - Canceled: Make a Copy, View Details, History.
- Month range lists 75 events: Draft 19, Scheduled 4, Active 41, Completed 9, Canceled 2 (row statuses match the cards). Row click on an Active row opens /aware/alerts-center/broadcast-events/<id>/list (R2 confirmed).
- Details page of an Active event (/broadcast-events/<id>/list): table columns Bulk Select, Avatar, Name, Response, Response Time, Additional Comments, Location, Address, Reported Ago, Mobile, Email; toolbar Search, Filter, Complete Broadcast (broadcast-recipients-toolbar-complete-event-button), Send Follow-Up (…-send-update-button), Cancel Broadcast (…-cancel-event-button), Show/Hide Columns (menu-columns-open-button). U38 confirmed.
- History of event 2595 (/broadcast-events/2595/history), newest first: "Event Sent" (Status Active, 2026-11-08 12:00 PM), "Event Canceled" (Status Canceled, 2026-11-08 12:00 PM, Reason "AI_QA_TEST EVG cancel scheduled without follow-up"), "Event Scheduled" (Status Scheduled, 2026-11-08 11:00 AM); Performed By "Vu Nguyen Testing' User 23". The list status of this event is Active, so a Canceled entry sits between Scheduled and Sent: Q10 still open.
- Questionnaire step: choosing Response Mode "Questionnaire" (options None, Standard Response, Questionnaire) turns the wizard into 5 steps (Details, Questionnaire, Recipients, Review, Send or Schedule). Questionnaire empty state "No questions / Get started by adding the first question." with "Add question" (…-questionnaire-empty-add-button, …-questionnaire-add-fab-button); Next disabled; Save as Draft, Cancel, Back. "New Question" dialog: Question, Helper Text ("Additional guidance to help answer the question."), Answer Type (Short Text, Single Selection, Multi-Select), Required, Display Rule; buttons Cancel and "Add Question" (disabled until the question text is filled). Closing with Cancel leaves no record.
- Sorting: list headers are sortable; clicking Broadcast Title twice toggled the order (ascending then descending). Priority and Status could not be judged because the Today range holds only 2 Draft rows with identical values.
- Audit logs: Reports & Analytics > Audit Logs > Record Management (/aware/reports-and-analytics/record-management; breadcrumb "Audit Logs > Record Management"). Columns Username, Event Name, Event Description, Entity Type, Entity Name, Additional Information, IP Address, Session ID, Date/Time; search placeholder "Search by username, event name, event description, entity type, entity name, additional information, IP address, or session ID". Searching "2595" returns Create Record and Edit Record rows with Entity Type "Broadcast Event", Entity Name = the event id/title (e.g. "2595", "AI_QA_TEST_EVG_20261107_131917"), Additional Information "Field(s) Changed: scheduleDateTime: 11/8/2026 6:00:00 PM => 11/8/2026 7:00:00 PM, title: ..." for edits. The "response type / response text" rows of L8 were not seen in this search.
- Not scanned: the response page /broadcast-event-response (needs a response link delivered to a recipient; no send is allowed in this scan), delivery effects in the Activity panel, Export file content.

## Defaults verification 2026-11-19 (rule default-values-fresh-item)
Not re-read: defaults in this pack (event dialog, response mode, recipient counts) were taken from existing events and templates before the rule default-values-fresh-item. Treat them as OBSERVED on a used view until re-read on a new event; do not copy them into an Expected Result as a default without that check.

---
## Update 2026-11-20 - default re-probe on a fresh workspace (build 5.0.0.1183)
Site https://vublankv40.360awareqa.com/ (user-named), account Vu Nguyen Testing' User 23, build from Avatar > About = 5.0.0.1183. Workspace had 0 events, so no remembered view. Created AI_QA_TEST_LIST_SPEC_A (Draft) and its Make a Copy (Draft); nothing sent.
| # | Finding | Status | Class |
|---|---|---|---|
| F1 | Items per page default = 10 (empty list, 1 row, 2 rows, ranges Today and All). Options 5/10/25/50/100/250 | OBSERVED 1183 | DIFFERS (old: 250) |
| F2 | Range bar: "< Today >" stepper, toggles Today / Week / Month / All; default Today; NO Year toggle. On the first load of the empty state it was not shown until a refresh (user confirmed) | OBSERVED 1183 | DIFFERS (R3 lists Day/Week/Month/Year/All) |
| F3 | Header cards: All Broadcast, Draft, Scheduled, Active, Completed, Canceled; All selected by default | OBSERVED | CONFIRMS |
| F4 | Columns: Broadcast Title, Status, Category, Priority, Recipients, Delivery Channels, Response Mode, Responded, Need Help, Sent Date, Sent By; Show/Hide Columns chooser (Select All + 11 columns, OK/Cancel) | OBSERVED | NEW (chooser) |
| F5 | Filter drawer: Category (Emergency, Urgent Advisory, Operational, Administrative, Test / Drill), Priority (Critical, High, Normal, Low); no chip selected initially | OBSERVED | CONFIRMS |
| F6 | "..." menu has Favorite and Date Range (no Rate Range). A first read before a page refresh showed only Favorite (stale render); corrected after refresh | OBSERVED 1183 | CONFIRMS Date Range; DIFFERS (R3 also lists Rate Range) |
| F7 | Draft Quick Actions: Edit, Make a Copy, History, Delete. Make a Copy creates the copy immediately (counter 1 -> 2) and opens the Edit dialog; same title as source | OBSERVED | NEW |
| F8 | Draft saved without Category/Priority shows empty cells; Recipients 0, Standard Response, Responded 0, Need Help 0 | OBSERVED | NEW |
| F9 | Copy row listed first; its Sent Date was empty while the original showed 11/19/2026 10:47 PM | OBSERVED, needs BA | NEW |
| F10 | Export button opens a menu: CSV, Excel, JSON (re-read after refresh 2026-11-20; a first read before refresh showed only a tooltip, stale). File contents NOT PROBED (no download made) | OBSERVED 1183 | CONFIRMS R3 formats |
Re-verified after page refresh 2026-11-20: F3, F4, F5, F6, F7, F9, F10 (F1, F2 were read after refresh). NOT PROBED: export file contents, sort order (needs differing titles), search, status chips on non-Draft, Week/Month/stepper behaviour, History, Delete, non-Draft rows.
Test data: AI_QA_TEST_LIST_SPEC_A x2 (original + copy), KEPT.

## Update 2026-11-20 (c) - History, Recipient (Details) and Response page, build 5.0.0.1199
Sources: read-only probes of the list, History and Details; three real sends (Standard, Questionnaire, scheduled None) and one follow-up, Complete and Cancel on own events, to vunguyen@appvity.com (Email only), authorized by the QA lead in chat. Full notes: `Reports\Broadcast_Response_Page_Probe_20261120.md`. Test cases: sheets History Screen, Recipient Screen, Resp Page *, Send or Schedule, Delivery & Receipt in `Test Cases\Broadcast_Events_Automation_Test_Cases.xlsx`.
| # | Finding | Status | Class |
|---|---|---|---|
| R1 | Response page (Standard): title Respond to Broadcast, Category icon, Title, Subtitle, Message with tokens resolved, Category and Priority rows, Select a response (Acknowledge Message, Need Help), Additional Comments (Optional), Submit Response disabled until an option is chosen | OBSERVED | NEW |
| R2 | After Submit: Response submitted successfully., the form stays editable and Submit enabled; reload gives a blank form; re-response replaces the previous response and its comment | OBSERVED | NEW |
| R3 | Email: subject = Title; logo, Category icon, Title, Subtitle, Message, Category and Priority, Additional Info (PDF) line (always shown, file linked only with a PDF, QA lead), button Respond to Broadcast | OBSERVED + QA LEAD | NEW |
| R4 | Response Mode None: the email has the Respond to Broadcast button and the page (title Broadcast Event) has no controls; QA lead: the link exists, the recipient cannot respond | OBSERVED + QA LEAD | CONFIRMS |
| R5 | Questionnaire page: radios, checkboxes, short text; conditional chain Q1 -> Q2/Q3/Q4 -> Q5/Q6; Submit disabled until the visible required questions are answered; a hidden question's answer is not saved; a child of a hidden parent stays visible | OBSERVED | NEW (defect candidate OQ-34) |
| R6 | After Complete or Cancel without a follow-up the page keeps its title and shows no controls (no Completed Broadcast / Canceled Broadcast title) | OBSERVED | DIFFERS from the earlier requirement text (OQ-33) |
| R7 | Follow-up: dialog resets Priority on a Category change, page title Updated Broadcast, original link keeps the original content while Active | OBSERVED | NEW |
| R8 | Scheduled send: a None event scheduled for 11:09 became Active and mailed at 11:09 AST; the Scheduled row's Sent Date shows the scheduled time; past times are blocked | OBSERVED | DIFFERS from OQ-01 (past time was accepted) |
| R9 | History: 13 columns, title-only search, newest first; Recipient: no filter panel, search by name, email, mobile, all data columns sortable, recipient Quick Actions per type | OBSERVED | NEW |
QA lead rules recorded: sort is A-Z / Z-A; default Items per page 10; arrows disabled after a custom range is intended; None is information only.
NOT PROBED: SMS and push content, response from a phone, link expiry, token tampering (needs two approved recipients), layout checks.

## Update 2026-11-20 (d) - Recipient Details variants and bug 163996
| # | Finding | Status | Class |
|---|---|---|---|
| D1 | Details by Response Mode: Standard and None show cards All Recipients, Acknowledged, Need Help, No Response and chips Acknowledged / Need Help / No Response; Questionnaire shows cards All Recipients, Responded, No Response, chip Responded and the columns Question 1..N between Reported Ago and Mobile | OBSERVED | NEW |
| D2 | Show/Hide Columns lists every data column (Questionnaire: including the question columns); search matches name, email, mobile (and the Multi Select answer, not the short text answer); question columns are not sortable; default 10 per page | OBSERVED | NEW (OQ-36, OQ-37) |
| D3 | A question whose parent is hidden stays visible, a required child keeps Submit disabled (ADO bug 163996) | OBSERVED | DIFFERS from expected Display Rule behaviour |

## Update 2026-11-21 (e) - Wizard Details probe, build 5.0.0.1199
CLAR-BE-20261121: QA lead stated that the current site behavior is the BA-approved Expected. Probe used a fresh New Broadcast Event wizard, no template selected, and was not saved or sent.
| ID | Finding | Status | Comparison |
| --- | --- | --- | --- |
| W1 / OQ-45 | Before selecting Category, Priority is blank and enabled. | OBSERVED + QA LEAD APPROVED | NEW |
| W2 / OQ-68 | Back is not displayed on the first Details step. | OBSERVED + QA LEAD APPROVED | CONFIRMS task 161040; DIFFERS from bug 162489 disabled-button wording |
| W3 / OQ-17 | Emergency with Priority overridden to Low, then changed to Operational, changes Priority to Normal. | OBSERVED + QA LEAD APPROVED | CONFIRMS earlier wizard observation; Follow-Up not re-probed |
| W4 / OQ-66 | Clearing Title or Message with other fields valid disables Next; after focus moved no inline error text was visible. | OBSERVED + QA LEAD APPROVED | NEW |
| W5 | Clearing Subtitle with other fields valid disables Next; Subtitle is marked required. Restoring it enables Next. | OBSERVED + QA LEAD APPROVED | DIFFERS from task 161040 optional Subtitle interpretation; Draft save not probed |
| W6 | Turning all channels off shows Enable at least one delivery channel. and disables Next; restoring Email enables Next with valid Details. | OBSERVED + QA LEAD APPROVED | CONFIRMS task 161040; step tabs and Cancel not probed in this group |

## Update 2026-11-21 (f) - Questionnaire authoring probe, build 5.0.0.1199
CLAR-BE-20261121: QA lead approved current site behavior as Expected. No notification was sent. Own Draft AI_QA_TEST_CDX_WIZQ_20261121_9F28 was saved with 0 recipients and reopened.
- OQ-07: Single Selection and Multi-Select with no options show Invalid Answers / Please provide at least one valid answer option.
- OQ-16: empty Questionnaire disables Next; empty Draft save was previously observed on build 1199 on 2026-11-20, not repeated in this group.
- OQ-18: four questions persisted across switching to None and back in one wizard, then persisted in the reopened Draft. Saving in None and reopening remains open.
- OQ-51: duplicate Same options accepted for both selection types; Multi-Select duplicates persisted in reopened Draft. Single Selection was accepted in unsaved edit only. Add/remove controls observed; reordering remains open.
- OQ-52: default Always Visible; enabled Condition is read-only is equal to. OQ-53: of previous Multi-Select, Short Text and Single Selection, only Single Selection was offered as parent. Response page was not probed.

## Update 2026-11-21 (g) - Schedule authoring probe, build 5.0.0.1199
QA lead approved current site behavior as Expected. Fresh wizard without template, account clock UTC-4 AST: Send Now selected; Date and Time blank, Time placeholder 00:00; Time Zone preselected (UTC-04:00) Atlantic Time (Canada), DIFFERS from task 161040 None. Selecting Schedule for Later shows time is required. and disables Schedule Broadcast. Entering 0959 displays 09:59; clearing Time shows the required message. Account preference and other workplace settings not reconfigured or verified.
Own Draft AI_QA_TEST_CDX_WIZQ_20261121_9F28: selected 2026/11/22 23:59 Atlantic Time, saved as Draft, reopened and retained selection, date, time and zone. It remained Draft with one approved Email recipient; no send or schedule submitted. Calendar past dates disabled and today enabled; past time showed Scheduled date and time must be in the future. and disabled Schedule Broadcast. Future date/time enabled it; clearing Time Zone disabled it. Current-minute boundary and hint wording not re-probed.

## Update 2026-11-21 (h) - Wizard template and mode persistence, build 1199
QA lead approved current site behavior as Expected. Selected active template AI_QA_TEST_QA_Broadcast_A_20261026_1354_Q; its preloaded user was removed before saving own Draft AI_QA_TEST_CDX_TPL_20261121_C84, with zero recipients and Email only. On reopening, the selected template remained shown (OQ-47). The template-based Draft initially had two questions. After changing mode to None and saving, reopening and changing back to Questionnaire displayed No questions (OQ-18); switching modes without saving previously retained questions. Draft remains in None mode; no notifications sent.

## Update 2026-11-21 (i) - Schedule boundary and account preference, build 1199
QA lead approved current site as Expected. Account Preferences > Date & Time shows (UTC-04:00) Atlantic Time (Canada), matching the fresh wizard default observed in update (g); no account settings changed. Other preference configurations remain unprobed (OQ-65). On own Draft with today selected, when toolbar clock was 07:37 AST, input 07:36 showed Scheduled date and time must be in the future. and disabled Schedule Broadcast; 07:37 and 07:38 enabled it (OQ-21). No schedule submitted, edits canceled, no notification sent.

## Update 2026-11-21 (j) - Wizard required Category and token authoring, build 1199
QA lead approved current site as Expected. Fresh wizard with Category empty and independently selected Priority Low had Next disabled. Priority blank with Category selected was not achieved and remains open under OQ-66. Category token inserted at caret in Title (AA[Category]ZZ), Workspace Name in Subtitle (BB[Workspace Name]YY), Priority in Message (CC[Priority]XX); Review showed all three literally (OQ-67). Caret position in Message was verified before insertion. Review had one approved Email recipient; Push/SMS off; wizard canceled, no notification sent.

## Update 2026-11-21 (k) - Wizard Title persistence, build 1199
QA lead approved current site as Expected. A fresh Draft with a 301-character Title containing 漢 and literal <b>x</b> was saved and reopened; its full input value matched exactly. Its list cell displayed the markup characters as text. This establishes acceptance of this example, not a maximum length or general markup/security behavior (OQ-46 remains partial). Draft AI_QA_TEST_CDX_TITLE_20261121_ prefix is retained, zero recipients, Email only; no notification sent.

## Update 2026-11-21 (l) - Questionnaire answer option controls, build 1199
QA lead approved current site as Expected. On own Draft, Edit Question for a Single Selection question with Yes and No showed editable answer fields, Remove buttons, and Add option; no answer-option reorder control was visible. This does not establish whether an alternative reorder mechanism exists; OQ-51 remains partial. Dialog closed without saving; no notification sent.

## Update 2026-11-21 (m) - Follow-Up dialog, build 1199
QA lead approved current site behavior as Expected. Existing own QA events opened; all dialogs canceled without sending. With valid reason and other required fields, all channels off showed Enable at least one delivery channel. and disabled Send Now (OQ-50: Complete/Cancel variants remain open); empty Title and empty Message individually disabled Send Now (OQ-63). Emergency/Low overridden then Operational reset Priority to Normal (OQ-17). Original None and Standard Response offered only None and Standard Response; Questionnaire retained disabled Questionnaire (OQ-08). On a Standard Response original, changing Follow-Up mode to None then selecting the QA Questionnaire template retained None (OQ-73 partial). Template selection enabled Push and SMS temporarily in the unsent dialog; both were switched off before cancel.

## Update 2026-11-21 (n) - Response baseline after Follow-Up, build 1199
QA lead approved current site behavior as Expected. Own event AI_QA_TEST_CDX_OQ03_20261121_15A: original Review Total 1 / Email 1, only vunguyen@appvity.com, Push/SMS off. One original Email sent; recipient submitted Acknowledge; list Responded 1 and Details Acknowledged 1. Follow-Up dialog has no Review step; All original recipients (1) and Email only were verified before sending one Follow-Up Email to that same original recipient. Afterward list Responded was 0 while Details retained Acknowledged count 1 and the original Acknowledged response (OQ-03). Event Active and retained. Two notifications total, both authorized.

## Update 2026-11-21 (o) - Make a Copy from Active, build 1199
QA lead approved current site behavior as Expected. Make a Copy of own Active AI_QA_TEST_CDX_OQ03_20261121_15A immediately created a Draft and opened Edit Broadcast Event with Details selected (OQ-05; task Info label DIFFERS). The Title was unchanged without a prefix, and the single vunguyen@appvity.com Email Address recipient was present in the copy (OQ-04 partial). Source was Email-only Standard Response. Draft copy retained with same Title; no notification sent by the copy. Other source statuses and recipient types not probed.

## Update 2026-11-21 (p) - Complete and Cancel follow-up channel validation, build 1199
QA lead approved current site behavior as Expected. On own Active event with Send Follow-up selected and other required fields valid, turning off Email so all three channels were off showed Enable at least one delivery channel. and disabled Complete Broadcast and Cancel Broadcast respectively. Both dialogs closed without performing the actions or sending. Combined with Send Follow-Up probe (m), OQ-50 is answered.

## Update 2026-11-21 (q) - Combined list filters, build 1199
QA lead approved current site behavior as Expected. In Today, Operational + Normal produced 4 rows (2 Draft, 2 Active) and matching header counts after loading. Selecting Operational and Test / Drill plus Normal and Low produced 6 rows: Operational/Normal or Test / Drill/Low, 3 Draft and 3 Active; counts matched after loading. Observed combinations support OR within each selected group and AND between Category and Priority (OQ-71). Other exact combinations were not individually probed. Filters cleared afterward; no data changed or notification sent.

## Update 2026-11-21 (r) - User or AD Group search, build 1199
QA lead approved current site behavior as Expected. In own Draft, opening User or AD Group empty offered user and group results. Nonmatching ZZQ_NO_USER_987654321 yielded no options and no no-match message after loading. The QA user appeared again marked selected after being selected and searched for; the selection was unsaved and canceled. Reopened list showed the Draft still had its single approved Email Address recipient. No notification sent. OQ-30 answered for this UI.

## Update 2026-11-21 (s) - Recipient Details response search, build 1199
QA lead approved current site as Expected. In own Active event, the recipient row showed Acknowledged; searching Acknowledged produced No results found after loading, while searching the approved email found that row. Search for the displayed dash did not finish loading and was cleared; OQ-29 remains partial. No notification sent during this search probe.

## Update 2026-11-21 (t) - Follow-Up channel defaults and reason length, build 1199
QA lead approved current site as Expected. On own event 2786, after Email-only original and Email-only Follow-Up, a new Send Follow-Up dialog defaulted Email on and Push/SMS off (OQ-72 partial; no other channel combinations tried). A 500-character reason containing 漢 and literal <b>x</b> remained in the Follow-Up input and enabled Send Now with valid other fields; that dialog was canceled. The same reason was submitted using Complete with No Follow-up. History Event Completed contained the exact 500 characters. Maximum length and Follow-Up/Cancel reason persistence remain unverified (OQ-49 partial). Event is Completed and retained; no additional notification sent.

## Update 2026-11-21 (u) - Time input hint, build 1199
QA lead approved current site behavior as Expected. In own Draft with a future Date and selected Time Zone, incomplete input 09 showed 24-hour time required and disabled Schedule Broadcast. Ctrl+A and Backspace cleared Time, showing time is required. and disabling Schedule. No dedicated Time clear button was visible; the visible Clear button belonged to Time Zone. Combined with update (g), OQ-62 is answered for the observed input UI. Changes canceled; no schedule submitted or notification sent.

## Update 2026-11-21 (v) - Questionnaire Follow-Up template mode, build 1199
QA lead approved current site behavior as Expected. For own Active Questionnaire event AI_QA_TEST_MX_S03_Oper_Norm_Quest, selecting template Vu - Response None changed the content and Category/Priority after loading, while Response Mode remained disabled Questionnaire. A fresh unsaved wizard independently showed Response Mode None when the same template loaded. Template temporarily enabled Push and SMS in the unsent Follow-Up dialog; both switched off before cancel. Wizard canceled without creation; no notification sent. OQ-73 remains partial for other combinations.

## Update 2026-11-21 (w) - Make a Copy from Questionnaire Draft, build 1199
QA lead approved current site behavior as Expected. Copy of own Draft AI_QA_TEST_CDX_WIZQ_20261121_9F28 retained Title, one vunguyen@appvity.com Email Address recipient, Questionnaire and four observed questions in order with answer types and displayed rule. Source Draft had Schedule for Later 2026/11/22 23:59 Atlantic; copy had Send Now selected and Date and Time blank. Copy automatically created and retained; no notification or schedule submitted. OQ-04 remains partial for other source statuses and recipient types.

## Update 2026-11-21 (x) - History search fields, build 1199
QA lead approved current site behavior as Expected. On own completed event 2786 with three History rows, a Title substring returned all three; queries Event Completed, probe response state (a Follow-Up Reason substring), and Vu Nguyen (Performed By) each returned No results found. Search cleared afterward; no data changed or notification sent. OQ-26 answered for these queries.

## Update 2026-11-21 (y) - Recipient Details filters, build 1199
QA lead approved current site behavior as Expected. On own Completed event 2786, the Recipient Details action area showed status cards and recipient search without its own Filter panel; Quick Actions showed Favorite and View History. The surrounding list-level Filter remained visible as a separate control. Selecting No Response hid the one Acknowledged recipient; All Recipients restored it after loading. OQ-28 answered for the observed Details UI. No notification sent.

## Update 2026-11-21 (z) - Recipient minimum visible columns, build 1199
QA lead approved current site behavior as Expected. In own Standard Response event Recipient Details, Show/Hide Columns with all ten data columns unchecked had OK disabled. Selecting Name alone enabled OK. Canceled the menu without applying changes; OQ-56 answered for this UI. No notification sent.

## Update 2026-11-21 (aa) - Recipient column persistence, build 1199
QA lead approved current site behavior as Expected. In own Completed Standard Response event, Mobile was visible initially; after hiding it and reloading Recipient Details, Mobile remained hidden. Mobile was restored and visible again. CSV export was selected with Mobile hidden but the browser direct-download event timed out; export content was not inspected. OQ-38 remains partial for export behavior and persistence across users. No notification sent.

## Update 2026-11-21 (ab) - Completed and Canceled action availability, build 1199
QA lead approved current site behavior as Expected. Own Completed Standard Response event 2786 list Quick Actions offered Make a Copy, View Details, History and Send Follow-Up; Details offered Send Follow-Up without Complete or Cancel. Own Canceled Questionnaire event 2769 list Quick Actions offered Make a Copy, View Details and History; Details showed no lifecycle action, and Quick Actions contained Favorite and View History. OQ-13 answered for UI; no direct API behavior probed. List search cleared and Today restored; no notification sent.

## Update 2026-11-21 (ac) - Questionnaire Need Help display, build 1199
QA lead approved current site behavior as Expected. Own Questionnaire event AI_QA_TEST_RESP_QST_20261120 had one response, and its list row showed Need Help 0. Event Sent and Event Canceled History rows each showed Need Help 0. OQ-40 answered for this observed fixture; other answer combinations are not inferred. No notification sent.

## Update 2026-11-21 (ad) - Custom list date ranges, build 1199
QA lead approved current site behavior as Expected. A custom range 2026/11/20 through 2026/11/20 showed 17 rows whose Sent Dates were all on Nov 20. In the picker, selecting Nov 24 then earlier Nov 19 set Nov 19 as a new start, cleared the end and disabled OK. A future range Nov 29-30 was accepted and showed No results found for the observed fixture. Today restored; no event scheduled or notification sent. OQ-54 answered for these UI behaviors.

## Update 2026-11-21 (ae) - Scheduled edits, build 1199
QA lead approved current site behavior as Expected. Own copied Questionnaire Draft became Scheduled AI_QA_TEST_CDX_SCHED_OQ10_20261121_71A for 2026/11/22 23:59 Atlantic; one approved Email recipient, Push/SMS off, Review Total 1. Scheduled Quick Actions included Delete; deletion was not invoked (OQ-11 partial). History initially held one Event Scheduled entry. Edited Title, Subtitle, Short Text question Q2 and time to 23:58, verified the approved recipient, Email only and Review Total 1, and scheduled again. Reopening showed edited Title, Subtitle and Q2; the list showed Scheduled and 23:58; History still held the one original Event Scheduled entry. Other edit fields and audit-log details not probed (OQ-10 partial). Scheduled Questionnaire showed no Save as Draft. The test schedule was canceled before delivery using No Follow-up; Canceled status confirmed; no notification sent.

## Update 2026-11-21 (af) - Email recipient location fields, build 1199
QA lead approved current site behavior as Expected. Own Completed Standard Response event 2786, whose sole Email Address recipient had responded Acknowledged, displayed dashes for Location, Address and Reported Ago and a blank Mobile cell. This is scoped to the observed Email Address recipient; associated-user device-location and browser permission variants remain unverified (OQ-12 and OQ-R7 partial). No notification sent in this read-only probe.

## Update 2026-11-21 (ag) - Recipient export delivery, build 1199
The CSV export requested in update (aa) appeared in Activity as Download available and was downloaded as Broadcast Recipient Response.zip. ZIP metadata indicated an encrypted entry; CSV contents were not opened and no password was entered. The hidden-column/export relationship remains OQ-38. File retained in the browser Downloads folder; no notification sent to an event recipient.

## Update 2026-11-21 (ah) - Activity header controls, build 1199
QA lead approved current site behavior as Expected. Pinned Activity header exposed tooltips Mark All as Read, Unpin and Close. Unpin opened a floating Activity panel whose header offered Pin to Side; selecting it restored the pinned panel, then Activity was closed. Mark All as Read was not invoked because existing unrelated Activity items would be changed; OQ-58 remains partial for that action. No notification sent.

## Update 2026-11-21 (ai) - QA approval of prior build 1199 observations
QA lead approved current site behavior as Expected. Reused explicitly dated prior build 1199 observations from 2026-11-20: list category sort and column sortability (OQ-20), date range Sent Date/end inclusion (OQ-22), Standard Response resubmission replacing the old response and comment and reload clearing the form (OQ-R1), and confirmation with editable form after submit (OQ-R4/R9). No new notification or response was submitted in this reconciliation. Date-range single-day and earlier-end behaviors were also re-probed in update (ad).

## Update 2026-11-21 (aj) - Hidden sorted column, build 1199
QA lead approved current site behavior as Expected. On the 17-row Today list, Broadcast Title ascending was active. After hiding Title, the sequence of all remaining visible row values was unchanged; after showing Title, its ascending sort indicator was still shown. Other sorted columns and directions were not probed (OQ-55 partial). All columns and previous Recipients ascending sort were restored; no notification sent.

## Update 2026-11-21 (ak) - List sort and range persistence, build 1199
QA lead approved current site behavior as Expected. In the observed account, Recipients ascending remained selected after navigation to an own event History and back, and after list reload. Selecting Week then reloading selected Today, while Recipients ascending remained. OQ-09 remains partial for fresh-account default sort and other users. No notification sent.

## Update 2026-11-21 (al) - Account time zone and fresh wizard, build 1199
QA lead explicitly authorized temporarily changing the QA account Preferences time zone, and performed each required sign-in. With Atlantic UTC-4 initially, a fresh wizard preselected Atlantic; after changing Preferences to Bangkok/Hanoi/Jakarta UTC+7, signing out and user sign-in, a new wizard without a template preselected UTC+7. In both, Time was initially blank with placeholder 00:00 and required validation. The UTC+7 wizard was canceled without saving or sending; Preferences restored to Atlantic UTC-4 and user signed in again. OQ-65 answered for the two observed account configurations; preselection DIFFERS from task 161040 None. OQ-70 remains partial for different workplace settings. No password entered and no notification sent.

## Update 2026-11-21 (am) - Follow-Up template across Response Modes, build 1199
QA lead approved current site as Expected. On own Active None and Standard Response events, selecting the independently verified Questionnaire template changed Category and Priority after loading while Response Mode remained respectively None and Standard Response. Combined with update (v) for Questionnaire source and None-mode template, and update (m) for manually changed None, OQ-73 is answered for the observed mode variants. Templates temporarily enabled Push and SMS; both turned off before canceling each dialog. No notifications sent.

## Update 2026-11-22 (Asia/Saigon) - Standard Response comment examples, build 1199
QA lead approved current site behavior as Expected. Reused own Active AI_QA_TEST_MX_S01_Emerg_Crit_Std with the sole approved Email Address recipient; no new notification sent. An Acknowledge response with three spaces showed a dash in Details. A subsequent comment QA Tiếng Việt 🧪 <b>x</b> & displayed those characters literally. A 1000 UTF-16-code-unit comment including an emoji returned Response submitted successfully.; Details displayed a truncated prefix, so full stored content and maximum remain unverified. The final response was reset to the short Unicode comment. OQ-R6 remains partial; account clock at UTC-4 displayed Nov 21 while the QA lead local date was Nov 22.

## Update 2026-11-22 (Asia/Saigon) - Questionnaire reload, build 1199
QA lead approved current site behavior as Expected. An existing approved-recipient Questionnaire response was submitted with synthetic answers; Details showed Responded and the recorded answers. Reloading the response link showed a blank form, with conditional questions hidden and Submit Response disabled: previous answers were not prefilled (OQ-R8). Observed on 1199: the response page continued to display Submitting for over 15 seconds although Details confirmed that the response was saved. Hidden-parent behavior tracked by bug 163996 was not re-probed. No new notification sent.

## Update 2026-11-22 — OQ-11 Draft delete confirmation (build 1199)

Own Draft AI_QA_TEST_BECP_D03_Oper_Norm: Quick Actions > Delete opened a Confirm dialog with “Delete selected broadcast event” and the selected title, plus Cancel and Delete. Cancel closed the dialog; searching again after the list loaded showed the same Draft. No deletion or notification occurred. QA lead approved observed current behavior as Expected. Scheduled confirmation and Delete availability from Details remain unprobed.

## Update 2026-11-22 — OQ-66 Priority clear attempt (build 1199)

Fresh unsaved wizard, no template: selecting Test / Drill set Priority Low and enabled Next with the default content and delivery channels. The Priority list offered Critical, High, Normal and Low; no blank option was visible. Selecting Low again and pressing Backspace retained Low. The wizard was canceled without saving or sending. This does not prove that all clear methods are impossible; validation with Priority blank and Category selected remains unverified. Case 149 requires a supported fixture whose setup is still pending. QA lead approved observed current behavior as Expected.

## Update 2026-11-22 — OQ-29 dash searches (build 1199)

On own completed Standard Response event AI_QA_TEST_RESP_STD_20261120 follow-up, one Email Address recipient had em dashes in empty fields. Full email search returned the recipient; an ASCII hyphen search returned No results found after loading. The displayed em dash search continued loading for more than 15 seconds after a one-row email control and remains unverified. Clearing search restored the recipient. No record was modified or notification sent. QA lead approved observed current site behavior as Expected; no conclusion is made for em-dash results.

## Update 2026-11-22 — OQ-51 Multi-Select option controls (build 1199)

In a fresh unsaved wizard, a Multi-Select question with Alpha and Beta was added to the in-memory Questionnaire and reopened in Edit Question. Both options had editable fields and Remove controls, with Add option below; no reorder control was visible. The wizard was canceled without saving or sending. Other reorder mechanisms are not excluded; OQ-51 remains partial. QA lead approved observed current behavior as Expected.

## Update 2026-11-22 — OQ-55 Category descending hidden (build 1199)

With the nine existing AI_QA_TEST_BECP_D01–D09 Drafts, Category descending was selected. Hiding Category kept the same displayed title order; showing it again showed Category still sorted descending. Category, prior Recipients ascending sort, Today range and blank search were restored. No event was modified and no notification sent. QA lead approved observed current behavior as Expected; other columns and directions remain unverified.

## Update 2026-11-22 — Follow-Up token menus (build 1199)

On own Completed event AI_QA_TEST_RESP_STD_20261120 follow-up, Send Follow-Up offered Workspace Name, Category and Priority in each of the Title, Subtitle and Message token menus. Category was inserted in Title, Workspace Name in Subtitle and Priority in Message. The dialog was canceled, with no send. The observed dialog also showed all three delivery switches off, the helper Enable at least one delivery channel, and a disabled Response Mode showing None. This single Completed-event observation is not generalized: the preceding lifecycle/channel context requires investigation and OQ-72 remains partial. QA lead approved observed current behavior as Expected for the token case.

## Update 2026-11-22 — OQ-44 fixture review and email trace

Read-only list search for AI_QA_TEST_ returned 78 events on build 1199. Nine had a nonzero Responded cell; each showed 1 for one of one recipients, so this does not distinguish a count from a fraction or percentage. OQ-44 remains open; no event changed or notification sent. Case 301 now states the previously observed email variant with a plain Title, resolved Message and PDF link as approved by the QA lead; unobserved Title/Subtitle token variants and other channels remain OQ-32.

## Update 2026-11-22 — OQ-69 source review

Bug 162763 is Closed. Its attachment depicts a bookmark-shaped Favorites icon on the Recipients page as the reported incorrect example. The bug text and attached image do not specify the approved replacement for Recipients or History. OQ-69 remains open; no UI or data was modified in this source review.

## Update 2026-11-22 — OQ-60 fixture and OQ-72 lifecycle review

A read-only search returned 78 AI_QA_TEST_ list rows displaying recipient counts of 0 or 1 only. Because recipient-count bug 163972 is New (VERIFIED-ADO 2026-11-22), these cells do not prove no event has multiple recipients; OQ-60 remains unprobed. For AI_QA_TEST_RESP_STD_20261120, the 2026-11-20 probe records an Email-only follow-up followed by Complete with No Follow-up. On 2026-11-22 History showed Email on Follow-Up Sent; opening the Completed event Follow-Up after fields loaded again showed Push, Email and SMS off, matching the earlier 2026-11-22 observation. Task 161136 says to default from the last sent communication; this difference is retained for clarification under OQ-72, not generalized or filed as a bug. The earlier 2026-11-22 note that lifecycle/channel context was unverified is superseded by this source review. Dialog canceled; no notification sent.

## Update 2026-11-22 — OQ-11 Details/row-click probe (build 1199)

Read-only, no data created, nothing deleted or sent. A Draft row click (AI_QA_TEST_BECP_D02_Urg_High) opens the Edit Broadcast Event wizard with Save as Draft, Cancel and Next; no Delete is offered there; Cancel closed it and the Draft count stayed 26. The Details More menu of the Completed event AI_QA_TEST_RESP_STD_20261120 follow-up lists Favorite and View History only (Send Follow-Up is a separate button); no Delete. No own Scheduled event exists (search AI_QA_TEST_ with the Scheduled card gave 0; AI_QA_TEST_CDX_SCHED_OQ10_20261121_71A is Canceled), so Scheduled Delete confirmation stays NOT TESTED. Added case 627. UI restored (Today, empty search). Note: the Details recipient table shows Items per page 10 while the list showed 250 (remembered list preference).

## Update 2026-11-22 (b) — Multi-recipient fixtures, Responded, toolbar, Location (build 1199)

QA lead 2026-11-22: observed behavior on the current build is Expected (BA settled), within the observed variant. Read-only; nothing created, changed, deleted or sent; no toolbar action invoked.
- Fixtures: the all-range list (643 events, page size 250) has multi-recipient events on pages 2 and 3 (recipient values 2 to 1885, x of y format; bug 163972 New). Earlier searches limited to AI_QA_TEST_ missed them (OQ-44/60).
- OQ-44: Responded is a count. Active Standard Response event with 8 recipients: Details Acknowledged 1, Need Help 3, No Response 4; list Responded 4, Need Help 3. Case Responded rate updated; the Recipients cell of that row reads 8 of 8 (bug 163972).
- OQ-60: two selected recipients show "2 items selected" with no Call or Share Live Link icon; one selected shows both (tooltips Call, Share Live Link). Case updated.
- OQ-12/R7: a user recipient with several devices shows Location and Address as Multiple with an info icon; hover lists each device with its coordinates (not recorded). Added case 628.
- Cases resolved from observation: Priority is required (no blank Priority once Category is chosen), Sent Date of a Scheduled event (scheduled delivery time), whitespace-only comment (dash in Details).
- Not touched: Activity items (OQ-58/59/61) because opening an item or Mark All as Read changes unread state of the shared account; Scheduled-Delete fixture; export content.
- UI restored: Today range, empty search, page 1, recipients unticked.

## Update 2026-11-22 (c) — Scheduled fixture probes and Activity item click (build 1199)

User authorized (2026-11-22): own Scheduled fixture, one Activity item click, push of the three commits (pushed). QA lead: observed behavior is Expected, within the observed variant.
- Fixture: AI_QA_TEST_SCHED_20261122_OQ, Test / Drill, Low, Standard Response, Email only to the approved recipient, Review Total 1, scheduled 2026/11/30 10:00 AM Atlantic. No notification sent. Both it and its copy were deleted at the end (ledger updated).
- OQ-11: Scheduled Quick Actions = Edit, Make a Copy, History, Cancel, Delete; Delete shows the same Confirm as Draft; Cancel kept it; Delete removed it immediately. A Scheduled row click opens the Edit wizard (Cancel and Next, no Save as Draft). Wait-past-schedule no-send check not run.
- OQ-10: Edit to Administrative / Critical / None kept the schedule; row updated; Review Total stayed 1; History kept one Event Scheduled row showing Category Test / Drill, Priority Low, Response Mode None (mixed snapshot, observed); saved Message kept the earlier resolved wording (Low Test / Drill). Not re-opened after save.
- OQ-04: Make a Copy of a Scheduled event created a Draft with the same Title, fields, Email-only channels and recipient; original stayed Scheduled.
- OQ-59: clicking an existing Respond to Broadcast Activity item opened an in-panel detail view (title, message, Category, Priority, response questions); the item lost its unread dot and the bell badge dropped 4 to 3. No response submitted.
- Sent Date of the new Scheduled row showed the scheduled delivery time (2026/11/30 10:00 AM), consistent with OQ-39.
- Added cases 629-633; case for Activity click updated. Still NOT TESTED: no-send after deleting a Scheduled event (needs waiting), dynamic recipients at send time (OQ-06), Activity items of other types, Mark All as Read, OQ-61 realtime.
