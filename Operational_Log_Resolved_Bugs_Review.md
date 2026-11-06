# Operational Log (Story 162320) - Resolved Bugs Review

Review date 2026-10-19. Read-only discovery in Azure DevOps; no work items or QA data were changed, no tests executed.

## A. Story Summary
- **Story 162320** - PLUS-6000 R5.0 Projects > [Project] > Notes > Operational Log. State: Active. Area 360 Aware Web Project, Sprint 253 - 1012.
- **Requirement summary:** operational users create, collaborate on and review structured, time-stamped logs. Listed requirements: Creator shows the user's Alias when set; Project Notes list supports user columns (Full Name, Title, Username, Email, Mobile, Phone) via column visibility; Timeline view removed, Table view only. Acceptance Criteria field is empty. Comments: 2 (hold work on Oct 1, ready again Oct 6).
- **Linked work items:** 25 (child tasks and bugs; the 7 child Tasks are all Resolved and were not reviewed individually).

## B. Bug Inventory (17 associated bugs)

| Bug ID | Title | State | Retest Required |
|---|---|---|---|
| 162942 | Project Note > Create/Edit Note: missing top spacing above the note text | Resolved | Yes |
| 163069 | Operational Log > New Log Entry: Date & Time does not default to current date/time | Resolved | Yes |
| 163073 | Operational Log > Filters: date and date-range controls missing | Resolved | Yes |
| 163080 | Operational Log > Filters > Has Media: Audio filter includes an entry without media | Resolved | Yes |
| 163081 | Operational Log > Table: required Date & Time Created column missing | Resolved | Yes |
| 163104 | Project > Notes: Last Update blank or missing time after editing a Note | Resolved | Yes |
| 163108 | Operational Log: Has Media filter lacks a without-media option | Resolved | Yes |
| 163110 | Operational Log: CSV export omits Collect Type values | Resolved | Yes |
| 163111 | Operational Log: Export menu has no Excel | Resolved | Yes |
| 163129 | Operational Log: custom Collect display name replaced by internal filename after save/reopen | Resolved | Yes |
| 163070 | Project Notes > Show/Hide Columns: required user-record columns missing | Closed | No |
| 163071 | Operational Log > Revisions: selected revision details blank | Closed | No |
| 163074 | Operational Log > Filters > Creator: creators unavailable for selection | Closed | No |
| 163105 | Operational Log: Collect names cannot be clicked individually | Active | No (not fixed) |
| 163106 | Operational Log: table columns and Collect details clipped | Active | No (not fixed) |
| 163107 | Operational Log: empty Collect cells do not show em dash | Active | No (not fixed) |
| 163109 | Operational Log: timestamps do not respect configured UTC-5 time zone | Active | No (not fixed) |

Of the six IDs in the screenshot, only 163070, 163071 and 163074 are Closed, and 163105-163107 are Active. None of the six is Resolved.

## C. Resolved Bug Retest Checklist
Common navigation: QA site > Project > Notes > open or create a log named AI_QA_TEST_... (title prefix for synthetic data) > Log tab. Use only https://qaweb360plus.360awareqa.com/. Result recorded per case as PASS/FAIL, with a negative check that unaffected behavior still works.

| Bug ID | Navigation | Test Steps | Expected Result | Prerequisites |
|---|---|---|---|---|
| 162942 | Project > Notes > Create Note / Edit Note | Open Create Note, then Edit Note; inspect spacing above the note text; compare with Standard Note layout | Consistent top spacing above the text | Any project with Notes access |
| 163069 | Operational Log > Log > Add log entry | Open the dialog; read Date & Time before typing | Defaults to current date and time (matches app clock) | Operational Log record |
| 163073 | Operational Log > Log > Filter | Open Filter; look for date and date-range controls; apply a range containing and excluding an entry | Date/range control exists and filters correctly | Entries with different dates |
| 163080 | Log > Filter > Has Media | Entry with no Collects plus one with an Audio Collect; select Audio | Entry without media is excluded; audio entry shown | Entries with and without audio (upload synthetic Collects) |
| 163108 | Log > Filter > Has Media | Inspect choices; try to show entries without media | A without-media choice exists and works; overlaps 163080 | Entries with and without media |
| 163081 | Log > table headers | Add an entry, edit its Date & Time to another day, save entry and log; inspect headers | A Date & Time Created column shows the auto-assigned created value, distinct from the event time | Log with entry |
| 163104 | Project > Notes list | Create, edit and save a Standard Note and an Operational Log entry; read Last Update | Last Update shows updated date and time for both types | Test project, synthetic note |
| 163110 | Log > Export current page > CSV | Entry with 3 Collects (e.g. Image, Video, Video); export CSV | Every Collect name and its type in matching order, repeated types kept | 3 synthetic Collects on one entry |
| 163111 | Log > Export current page | Open export menu | Excel offered alongside CSV; export Excel and check contents | Log with entries |
| 163129 | Log > Add Collect > Add from Collects / Upload | Set a custom Display Name, save entry, save log, reopen Log tab | Custom display name preserved | A Collect (upload synthetic image) |

Overlapping coverage: 163080 and 163108 (Has Media filter), 163110 and 163111 (exports), 163129 with Active 163106/163107 (Collect Name column).

## D. Blockers
- The QA browser tab currently shows the 360 Plus sign-in page, so a QA login is needed before testing. Credentials are in `F:\Claude\Account` and the session may need re-authentication.
- 163081 needs an event date different from the created time; no other missing prerequisite found.
- Original reproduction data (for example "Anna Project 1", logs QA6000-R2/R3) belong to other environments or accounts and are not available here; equivalent synthetic data must be created.
- The time-sensitive items (163104 time display) depend on the workspace Time Format setting, which was left at the original 12-hour value.

## E. Summary
- Total associated bugs: 17
- Resolved: 10
- Closed: 3 (163070, 163071, 163074)
- Active/New: 4 Active (163105, 163106, 163107, 163109), 0 New
- Bugs ready for retesting: 10 (all Resolved bugs)
- Bugs requiring clarification: none, apart from 163108 wording on whether "without media" should be a separate filter chip.

Note from earlier QA runs on this site, not retest results: Last Update showed a date without time, a custom Collect display name reverted to the file name after reopen, the Has Media filter offered only All/Audio/Image/Video, and the export menu offered XLSX/CSV/JSON. These suggest 163104, 163129 and 163108 may still reproduce and 163111 may be fixed, to be confirmed by the retest.
