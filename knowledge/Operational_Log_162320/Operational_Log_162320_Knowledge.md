# Operational Log shared knowledge

Story: 162320 | Snapshot: 2026-10-23 | Scope: 7 task, 61 bug, 1 related Mobile story

Shared reference for GPT Work and Claude Code. The Word and Markdown copies contain the same source snapshot. For text lookup, read this Markdown; for Word formatting, open the adjacent DOCX. Reverify live requirements, bug states, build and environment before testing. Links to source images are references, not reviewed image content. Credentials are redacted.

# Operational Log Knowledge

Story 162320   PLUS 6000   Projects Notes R5 0

Tài liệu kiến thức dành cho QA về tạo, cộng tác và xem xét Operational Log trong Project Notes. Tập hợp nội dung story và toàn bộ task, bug liên kết trực tiếp để tra cứu yêu cầu, thiết kế kiểm thử và regression.

Ngày thu thập 23 tháng 10 năm 2026 theo giờ Việt Nam. Story áp dụng cho Plus, Track, Collect, Protect và AFP.

| Phạm vi | Số lượng |
| --- | --- |
| Story Web gốc | 1 |
| Task Child | 7 |
| Bug Child | 61 |
| Story Mobile Related | 1 |
| Tổng liên kết trực tiếp | 69 gồm 68 Child và 1 Related |

## Cách sử dụng và phạm vi nguồn

Phần tổng hợp giúp nắm flow; phần danh mục giúp tìm theo module và ID. Phần nội dung đầy đủ giữ nguyên văn bản tiếng Anh trong Description, Acceptance Criteria, Repro Steps và System Info khi các trường có nội dung. Discussion hiển thị được ghi riêng. Trạng thái là trạng thái Azure tại thời điểm thu thập, không phải kết quả kiểm thử mới.

Tài liệu gồm toàn bộ văn bản mô tả truy cập được trên các work item trực tiếp của story Web và mô tả story Mobile liên quan. Không mở rộng sang toàn bộ task và bug của story Mobile. Ảnh, Figma, video và tài liệu ngoài được dẫn link nguồn; nội dung nhị phân không được nhúng hoặc diễn giải thành yêu cầu mới. Chuỗi đăng nhập và mật khẩu được che nếu xuất hiện.

## Mục lục

Dùng Navigation Pane để tra theo đề mục. Trong Word có thể chọn Update Field để cập nhật mục lục.

## Flow và quy tắc nghiệp vụ

### Chọn loại note

Project Notes hỗ trợ Standard và Operational Log trong menu New Note. Tiêu đề dialog đổi theo loại note và trạng thái tạo hoặc sửa. List có Type bên phải Title và Last Update là ngày giờ sửa gần nhất. Xem task 162321 và 162434.

### Info và phạm vi dữ liệu

Info quản lý title, nội dung note chung, Note Template và Warrant theo quyền và validation sẵn có của Standard Note. Template và Warrant áp dụng cho toàn bộ Operational Log. Warrant không bắt buộc. Entries, media và revisions quản lý ở Log tab. Xem 162322 và 162435.

### Tạo và chỉnh sửa entry

Entry có Date and Time mặc định hiện tại, Note dạng text lớn, Collect hiện có hoặc media upload mới và media description. Creator và Date and Time Created được gán tự động. Chỉnh sửa tạo revision mới, giữ entry ban đầu; nhiều người có thể thêm, sửa và xóa entry trong cùng log. Xem 162322.

### Creator và Alias

Nếu người dùng có Alias, entry và revision chỉ hiển thị Alias thay cho tên thật; nếu không có Alias, hiển thị tên thật. Notes list còn hỗ trợ Full Name, Title, Username, Email, Mobile và Phone trong điều khiển show hide columns. Xem story 162320, task 162661 và 162664.

### Table và Collects

Operational Log chỉ dùng Table view; Timeline đã loại khỏi scope. Các cột gồm Date and Time Created, Note, Creator, Collect Name và Collect Type. Một entry chiếm một hàng kể cả khi có nhiều Collects. Hiển thị đầy đủ tên Collect, ngăn cách dấu phẩy, từng tên mở được Collect. Type theo cùng thứ tự, giữ cả type lặp; không gom nhóm hoặc giấu sau +N. Không có Collect hiển thị dấu gạch ngang dài ở cả hai cột. Xem 162320 và 162322.

### Tìm kiếm và filter

Tìm keyword theo Note. Filter theo Creator, date hoặc date range và việc entry có media. Hover Note bị rút gọn phải xem được đầy đủ nội dung. Các bug về creator list, audio stream và without media giúp xác định các điểm cần regression. Xem 162322 và nhóm Search and Filters.

### Revisions và export

Mặc định hiển thị revision mới nhất, có thể xem các revision trước, Creator và thời điểm tạo từng revision. Export Excel và CSV; chỉ export revisions khi đang hiển thị revisions. Mỗi entry hoặc revision phải giữ toàn bộ cặp Collect Name và Type đúng thứ tự, không truncate hoặc bỏ Collect. Có thể export tất cả Collects liên kết hoặc đính kèm. Xem 162322 và các bug nhóm Revisions, Exports and Downloads.

## Lưu ý khi xác định expected result

Ưu tiên yêu cầu hiện tại của story và task, xem ngày cập nhật nếu expected result trong bug khác baseline. Timeline đã được loại khỏi phạm vi trong story hiện tại. Các ticket [NOTE] về export dữ liệu chưa lưu và revision trước khi lưu phải đọc cả discussion để hiểu giới hạn hoặc quyết định xử lý; không tự chuyển mọi ghi nhận thành hành vi bắt buộc.

Story còn chứa các bug phụ thuộc về Alert Details và Alias trong SRA. Các mục này vẫn được giữ vì nằm trong Child của story; việc liên kết không có nghĩa mọi hành vi đó đều thuộc UI Operational Log.

## Danh mục theo module

### Collects and Media

163105  Bug  Closed  Project > Notes > Operational Log Collect names cannot be clicked individually

163106  Bug  Closed  Project > Notes > Operational Log table columns and Collect details are clipped

163107  Bug  Closed  Project > Notes > Operational Log empty Collect cells do not display em dash

163129  Bug  Closed  Operational Log > Custom Collect display name is replaced by the internal filename after saving and reopening

163220  Bug  Resolved  Projects > [Project] > Notes > Operational Logs > Create/Edit > New/Edit Log Entry > Collects > Add From Collects > Dialog reopens unexpectedly

163250  Bug  Closed  Project > Notes > Operational Logs > New/Edit Entry > Add from Collects > Collect thumbnail is displayed as a black image after saving and reopening the entry

163276  Bug  Closed  Project > Notes > Operational Log > Add from Collects Does Not Display Newly Uploaded Collects

163287  Bug  Active  Project > Notes > Operational Log > Add from Collects > Selection Checkmark Position Does Not Match Figma

163288  Bug  Resolved  Project > Notes > Operational Log > New Log Entry > Collect Thumbnails Have Inconsistent Sizes and Unnecessary Column Header

163306  Bug  Closed  Project > Notes > Operational Log > Collect Name Column Incorrectly Truncates Collects Using "+N"

163320  Bug  Resolved  Project > Notes > Operational Log > Log Tab > Collect Names Are Displayed Without Proper Separators

163344  Bug  Resolved  Project > Notes > Operational Log > Edit Log Entry > Unexpected "." Characters Displayed in Selected Collects Table

### Create and Edit Operational Log

163069  Bug  Closed  Operational Log → New Log Entry > Date & Time does not default to the current date and time

163081  Bug  Closed  Operational Log → Table > Required Date & Time Created column is missing

163109  Bug  Resolved  Project > Notes > Operational Log timestamps do not respect configured UTC-5 time zone

163219  Bug  Closed  Projects > [Project] > Notes > Operational Logs > Create/Edit > No confirmation is displayed when deleting a log entry

163222  Bug  Closed  Projects > [Project] > Notes > Operational Logs > Create/Edit > Paginator count is not updated after deleting a log entry

163232  Bug  Closed  Projects > [Project] > Notes > Operational Logs > Create > Whitespace-only Title shows generic "Unable to save the operational log" instead of Title validation

163275  Bug  Closed  Project > Notes > Operational Log > Unable to Save When Using a Note Template Containing Tokens

163281  Bug  Resolved  Project > Notes > Operational Log > New Log Entry > Rich Text Editor Displays Black Dot on Hover and Missing Text Highlight Color Icon

163284  Bug  Resolved  Operational Log > Updating Info content and a log entry in the same save discards the Info content changes

163296  Bug  Resolved  Project > Notes > Operational Log > Note Tooltip Cannot Be Scrolled When Content Is Too Long

163316  Bug  Resolved  Project > Notes > Operational Log > Log Tab > Remove "Actions" Column Header

163337  Bug  Closed  Operational Log > Log Tab > Freeze Header and Footer, Allow Scrolling Only Within the Log Entry List

162322  Task  Resolved  PLUS-6003 Web > Projects > [Project] > Notes > Operational Logs > Create/Edit

162435  Task  Resolved  PLUS-6003 Web > Projects > [Project] > Notes > Operational Logs > Create/Edit - BE

### Creator and Alias

163074  Bug  Closed  Operational Log → Filters → Creator > Entry creators are unavailable for selection

163274  Bug  Closed  Project > Operational Log > Edit > Info Tab > Creator and Date/Time Fields Do Not Match Figma Design

163304  Bug  Active  Dark Mode > Operational Log > Log Tab > Creator Filter Has Incorrect Styling

163309  Bug  Resolved  Manage > Users > User Profile > Alias Field Incorrectly Displayed in SRA Workspace

163343  Bug  Active  Operational Log > New/Edit Log Entry, Revision dialog > Rename "Created By" Column to "Creator" and Display User Alias

162661  Task  Closed  PLUS-6046 Users > User Record > Alias

162664  Task  Closed  PLUS-6046 Users > User Record > Alias - BE

### Exports and Downloads

163110  Bug  Closed  Project > Notes > Operational Log CSV export omits corresponding Collect Type values

163111  Bug  Closed  Project > Notes > Operational Log Export menu does not support Excel

163283  Bug  Resolved  Project > Notes > Excel Export > Last Update Column Does Not Follow Date & Time Settings

163307  Bug  New  [NOTE] Project > Notes > Operational Log > Export Does Not Include Unsaved Log Entries and Is Unavailable When Creating a New Operational Log

163331  Bug  Closed  Project > Notes > Operational Log > Export Log List > Revision Date & Time Displays Incorrect Value

163333  Bug  Resolved  Project > Notes > Operational Log > Download All Collects Does Not Include Audio/Video Files

163336  Bug  Resolved  Export Project Data > Notes Export Is Missing Columns from the Notes List

### Project Notes List

163070  Bug  Closed  Project Notes → Show/Hide Columns > Required user-record columns are missing

163104  Bug  Closed  Project > Notes > Last Update is blank or missing time after editing a Note

163167  Bug  Closed  Project > Notes > Show/Hide Columns Menu Is Missing Full Name, Username, Email, Mobile, and Phone

163285  Bug  Resolved  Project > Notes > New Note Menu Icons Do Not Match Figma Design

162321  Task  Closed  PLUS-6001 Web > Projects > [Project] > Notes List

162434  Task  Closed  PLUS-6001 Web > Projects > [Project] > Notes List - BE

### Revisions

163071  Bug  Closed  Operational Log → Revisions > Selected revision details remain blank

163168  Bug  Closed  Project > Notes > Revisions Dialog Displays Blank Notes and Missing Time Values

163310  Bug  Resolved  Operational Log > Revisions > Rich Text Editor Toolbar Displayed Instead of Read-Only Note Field

163314  Bug  Resolved  Operational Log > Revisions > Missing Spacing Between Note Field and Collect List

163321  Bug  New  [NOTE] Project > Notes > Operational Log > Log Tab > Revisions Do Not Display Previous Log Entry Versions After Editing

163329  Bug  Resolved  Project > Notes > Operational Log > Log Tab > Revisions Do Not Display Saved Media Description

163334  Bug  Resolved  Operational Log > Revisions Dialog > UI Layout Breaks and Revision List Is Not Fully Displayed After Multiple Edits

### Rules and Alerts

163359  Bug  Closed  Rules > Note Submitted > Creating an Operational Log Triggers a Note Submitted Alert

163365  Bug  Active  Alert Details > Address Displays Incorrect Location Instead of Device's Current Location

### Search and Filters

163073  Bug  Closed  Operational Log → Filters > Date and date-range filtering controls are missing

163080  Bug  Closed  Operational Log → Filters → Has Media > Audio filter includes an entry without media

163108  Bug  Closed  Project > Notes > Operational Log Has Media filter is missing without-media option

163277  Bug  Closed  Project > Notes > New Operational Log > Filter Is Missing Clear Buttons and Applied Filter Count

163278  Bug  Closed  Project > Notes > Insert Collect > Filters Do Not Apply in Collect Selection

163282  Bug  Resolved  Project > Notes > Operational Log > Add from Collects > Device Filter Displays Devices Outside the Current Project

163312  Bug  Active  Project > Notes > Operational Log > Log Tab > Filter Panel Typography and Clear Button Layout Issues

163317  Bug  Closed  Project > Notes > Operational Log > Log Tab > Media Type Filter Does Not Include VideoStream and AudioStream Collects

163322  Bug  Resolved  Project > Notes > Operational Log > Log Tab > Remove Blue Focus Border from Search Field

163323  Bug  Active  Project > Notes > Operational Log > Log Tab > Filter Applied Button Does Not Use the Configured Accent Color

163327  Bug  Resolved  Project > Notes > Operational Log > Date Range Picker Does Not Open When Clicking the Input Field

### UI and UX

162942  Bug  Closed  Project Note → Create/Edit Note > Missing Top Spacing Above the Create/Edit Note Text

162323  Task  Resolved  PLUS-6006 Web > Projects > [Project] > Notes > Operational Logs > Create/Edit Mockup

## Story Web gốc đầy đủ

### 162320 PLUS-6000 R5.0 Projects > [Project] > Notes > Operational Log

Loại User Story   |   Trạng thái Active   |   Module Create and Edit Operational Log

Mở work item 162320

#### Description

As an operational user I can create, collaborate on, and review structured operational logs, so that teams can maintain a complete, time-stamped record of actions, observations, decisions, and media.

Applicable to: Plus, Track, Collect, Protect and AFP

Requirements

- When a user has an Alias, Operational Logs display the Alias instead of the user’s actual name for entry and revision Creator.

- The Project Notes list supports user columns for Full Name, Title, Username, Email, Mobile, and Phone through its existing column visibility controls.

- Timeline view  is removed from scope; Operational Log entries use Table view.

#### Discussion hiển thị

Tim Do (Appvity)

cc:

This story is ready again - Please go ahead with the implementation

Tim Do (Appvity)

Per

, Please hold all work including mockups until we hear back from AFP

Work item tham chiếu: 163365, 163336, 163337, 163343, 163344, 163359

## Nội dung task đầy đủ

### 162321 PLUS-6001 Web > Projects > [Project] > Notes List

Loại Task   |   Trạng thái Closed   |   Module Project Notes List

Mở work item 162321

#### Preview of markdown for control Description Task v2

- Ability to see the type of note being created/edited in the title.

- Ability to display the note type as a column in the table.

- Ability to select the note type (Standard, Operational Log) when creating a new note.

UI/UX #1

| Label | Component | Description |
| --- | --- | --- |
| New Note Edit Note New Operational Log Edit Operational Log | Dialog Title | Displays based on the type of note selected and if new or editing. |
| #2 |  |  |

| Column | Type | Description |
| --- | --- | --- |
| Type | Text | Type of note created (Standard, Operational Log) Placement:  to the right of the title column |
| Last Update | Date & Time | Date & Time the note was last edited. |

#3

| Icon | Label / Hover Text | Select | Description |
| --- | --- | --- | --- |
| Table Header |  |  |  |
| add | New Note | No rows selected | Action:  opens a sub menu. Selections Standard  - Opens the note dialog Operational Log  - Opens the note dialog with a tab for the operational log. |

#1

#2

### 162322 PLUS-6003 Web > Projects > [Project] > Notes > Operational Logs > Create/Edit

Loại Task   |   Trạng thái Resolved   |   Module Create and Edit Operational Log

Mở work item 162322

#### Preview of markdown for control Description Task v2

- Ability to create an Operational Log using a Note Template with or without Warrant information.    Template and Warrant information apply to the overall Operational Log, not individual entries.    Ability to view and edit overall note information on the  Info  tab according to existing note permissions, reusing the existing Standard Note fields and behavior:   Note title and overall note content.  Note Template selection and the fields supplied by that template, using the template's existing validation rules.  Optional Warrant information using the existing note workflow. A Warrant is not required to create or save an Operational Log.  Existing note-level metadata, such as creator and created/updated dates, displayed read-only where available.   Template and Warrant information apply to the entire Operational Log. Individual entries, their media, and revisions are managed on the  Log  tab.    Ability to view log entries on the  Log  tab.

- Ability to add and delete Operational Log entries.   Date & Time — defaults to the current date and time.  Note — large text field consistent with a Standard Note.  Attach an existing Collect or upload new media.  Add a media description.  Creator — automatically assigned. Displays only the user’s Alias when specified; otherwise, displays the user’s actual name.  Date & Time Created — automatically assigned.

- Ability to create a new revision of an existing Operational Log entry without modifying the original entry.

- Ability to store and view revisions.   Ability to display the latest revision by default.  Ability to show previous revisions.  Ability to display the Creator and Date & Time Created for each revision. Creator displays only the user’s Alias when specified; otherwise, displays the user’s actual name.

- Ability for multiple users to add, revise, and delete entries in the same Operational Log at the same time.

- Ability to view Operational Log entries in a Table view.

- Ability to display the following Table columns:   Date & Time Created  Note  Creator - Displays only the user’s Alias when specified; otherwise, displays the user’s actual name.  Collect Name  Collect Type

- Ability to keyword search entries by Note text.

- Ability to filter entries by:   Creator  Date or date range  Whether the entry has media

- Ability to export log entries in Excel and CSV formats.   Revisions are only exported when revisions are being shown.

- Ability to export all attached or linked Collects.

- Ability to view the full Note when hovering over truncated text in the Table view.

- Ability to display one Table row per Operational Log entry, including entries with multiple attached or linked Collects.   Collect Name — display every attached or linked Collect's full name in a comma-separated list within the entry's row. Each name is selectable and opens that Collect.  Collect Type — display each Collect's type in a comma-separated list, in the same order as Collect Name. Repeat types for separate Collects, for example  Audio ,  Audio ,  Video .  Ability to view the complete list directly in the table. Do not truncate Collect names, hide Collects behind  +N more , or replace individual types with grouped counts. Keep the names and types in matching order.  Display  —  in both columns when the entry has no attached or linked Collects.

- Ability to include every attached or linked Collect's full name and corresponding type in Excel and CSV exports for each exported entry or revision. Preserve the same complete, ordered name/type pairs shown in the table for that entry or revision. Do not truncate names, omit Collects, or replace individual types with grouped counts; disclosure exports must retain the full list.

Work item tham chiếu: 162320, 162435, 163232

### 162323 PLUS-6006 Web > Projects > [Project] > Notes > Operational Logs > Create/Edit Mockup

Loại Task   |   Trạng thái Resolved   |   Module UI and UX

Mở work item 162323

#### Preview of markdown for control Description Task v2

- Provide a mockup of Web > Projects > [Project] > Notes > Operational Logs > Create/Edit

- Note: Thinking there would be 2 tabs on these types of notes.    Info - Existing Fields    Log - Where the new logs would be entered.

Figma:  https://www.figma.com/design/kRKdMmIaBhAVcH9WVmFQFj/PLUS-6000-R5.0-Projects->--Project-->-Notes->-Operational-Log?node-id=1-2&t=7NXUyT1z1SWLzWYa-1

https://www.figma.com/design/kRKdMmIaBhAVcH9WVmFQFj/PLUS-6000-R5.0-Projects->--Project-->-Notes->-Operational-Log?node-id=1-2&t=7NXUyT1z1SWLzWYa-1

Work item tham chiếu: 162320

### 162434 PLUS-6001 Web > Projects > [Project] > Notes List - BE

Loại Task   |   Trạng thái Closed   |   Module Project Notes List

Mở work item 162434

#### Preview of markdown for control Description Task v2

- Ability to see the type of note being created/edited in the title.

- Ability to display the note type as a column in the table.

- Ability to select the note type (Standard, Operational Log) when creating a new note.

UI/UX #1

| Label | Component | Description |
| --- | --- | --- |
| New Note   Edit Note   New Operational Log   Edit Operational Log | Dialog Title | Displays based on the type of note selected and if new or editing. |
| #2 |  |  |
| Column | Type | Description |
| --- | --- | --- |
| Type | Text | Type of note created (Standard, Operational Log)   Placement:  to the right of the title column |
| Last Update | Date & Time | Date & Time the note was last edited. |
| #3 |  |  |
| Icon | Label / Hover Text | Select |
| --- | --- | --- |
| Table Header |  |  |
| add | New Note | No rows selected |

#1

#2

Work item tham chiếu: 162320, 162321

### 162435 PLUS-6003 Web > Projects > [Project] > Notes > Operational Logs > Create/Edit - BE

Loại Task   |   Trạng thái Resolved   |   Module Create and Edit Operational Log

Mở work item 162435

#### Preview of markdown for control Description Task v2

- Ability to create an Operational Log using a Note Template with or without Warrant information.    Template and Warrant information apply to the overall Operational Log, not individual entries.    Ability to view and edit overall note information on the  Info  tab according to existing note permissions, reusing the existing Standard Note fields and behavior:   Note title and overall note content.  Note Template selection and the fields supplied by that template, using the template's existing validation rules.  Optional Warrant information using the existing note workflow. A Warrant is not required to create or save an Operational Log.  Existing note-level metadata, such as creator and created/updated dates, displayed read-only where available.   Template and Warrant information apply to the entire Operational Log. Individual entries, their media, and revisions are managed on the  Log  tab.    Ability to view log entries on the  Log  tab.

- Ability to add and delete Operational Log entries.   Date & Time — defaults to the current date and time.  Note — large text field consistent with a Standard Note.  Attach an existing Collect or upload new media.  Add a media description.  Creator — automatically assigned. Displays only the user’s Alias when specified; otherwise, displays the user’s actual name.  Date & Time Created — automatically assigned.

- Ability to create a new revision of an existing Operational Log entry without modifying the original entry.

- Ability to store and view revisions.   Ability to display the latest revision by default.  Ability to show previous revisions.  Ability to display the Creator and Date & Time Created for each revision. Creator displays only the user’s Alias when specified; otherwise, displays the user’s actual name.

- Ability for multiple users to add, revise, and delete entries in the same Operational Log at the same time.

- Ability to view Operational Log entries in a Table view.

- Ability to display the following Table columns:   Date & Time Created  Note  Creator - Displays only the user’s Alias when specified; otherwise, displays the user’s actual name.  Collect Name  Collect Type

- Ability to keyword search entries by Note text.

- Ability to filter entries by:   Creator  Date or date range  Whether the entry has media

- Ability to export log entries in Excel and CSV formats.   Revisions are only exported when revisions are being shown.

- Ability to export all attached or linked Collects.

- Ability to view the full Note when hovering over truncated text in the Table view.

- Ability to display one Table row per Operational Log entry, including entries with multiple attached or linked Collects.   Collect Name — display every attached or linked Collect's full name in a comma-separated list within the entry's row. Each name is selectable and opens that Collect.  Collect Type — display each Collect's type in a comma-separated list, in the same order as Collect Name. Repeat types for separate Collects, for example  Audio ,  Audio ,  Video .  Ability to view the complete list directly in the table. Do not truncate Collect names, hide Collects behind  +N more , or replace individual types with grouped counts. Keep the names and types in matching order.  Display  —  in both columns when the entry has no attached or linked Collects.

- Ability to include every attached or linked Collect's full name and corresponding type in Excel and CSV exports for each exported entry or revision. Preserve the same complete, ordered name/type pairs shown in the table for that entry or revision. Do not truncate names, omit Collects, or replace individual types with grouped counts; disclosure exports must retain the full list.

### 162661 PLUS-6046 Users > User Record > Alias

Loại Task   |   Trạng thái Closed   |   Module Creator and Alias

Mở work item 162661

#### Description Task v2

- Ability to add a user alias to the user record so the user’s real name is not displayed in the operational logs.

- Note: In v5.1 we’ll do this for all screens/reports. Can development grep all of the places this user’s name appears.

Work item tham chiếu: 163309, 163343

### 162664 PLUS-6046 Users > User Record > Alias - BE

Loại Task   |   Trạng thái Closed   |   Module Creator and Alias

Mở work item 162664

#### Description Task v2

- Ability to add a user alias to the user record so the user’s real name is not displayed in the operational logs.

- Note: In v5.1 we’ll do this for all screens/reports. Can development grep all of the places this user’s name appears.

## Nội dung bug đầy đủ

### 163105 Project > Notes > Operational Log Collect names cannot be clicked individually

Loại Bug   |   Trạng thái Closed   |   Module Collects and Media

Mở work item 163105

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/projects/project/15655/notes

[QA login redacted]

Steps  to  reproduce

- Open  the  synthetic  Operational  Log  >  Log.

- Locate  the  ALPHA  entry  with  three  Collects.

- Click  each  Collect  name  in  the  Collect  Name  cell.

Expected  result

Each  Collect  name  is  individually  selectable  and  opens  the  corresponding  Collect.

Actual  result

The  names  appear  as  one  concatenated  value.  Clicking  the  text  does  not  navigate  to  any  Collect.

https://qaweb360plus.360awareqa.com/aware/projects/project/15655/notes

### 163106 Project > Notes > Operational Log table columns and Collect details are clipped

Loại Bug   |   Trạng thái Closed   |   Module Collects and Media

Mở work item 163106

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/projects/project/15655/notes

[QA login redacted]

Steps  to  reproduce

- Open  Project  15655  >  Notes.

- Open  AI_QA_TEST_Operational_Log_20261017  >  Log.

- View  the  ALPHA  entry  containing  long  text  and  three  Collects  at  a  1536  ×  674  viewport.

- Attempt horizontal scrolling and inspect Creator, Collect Name and Collect Type.

- Inspect a shorter revision.

Expected  result

All  required  columns  and  full  Collect  names/types  remain  visually  accessible.  The  date  header  displays  Date  &  Time  Created.

Actual  result

Long  Note  text  displaces  Creator  and  Collect  columns.  With  shorter  content,  Collect  Name  is  clipped  and  Collect  Type  remains  inaccessible.  Header  reads  Date  &  Time.

https://qaweb360plus.360awareqa.com/aware/projects/project/15655/notes

### 163107 Project > Notes > Operational Log empty Collect cells do not display em dash

Loại Bug   |   Trạng thái Closed   |   Module Collects and Media

Mở work item 163107

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/projects/project/15655/notes

[QA login redacted]

Steps  to  reproduce

- Open  the  synthetic  Operational  Log  >  Log.

- Locate  the  BETA  entry,  which  has  no  attached  Collects.

- Inspect  Collect  Name  and  Collect  Type  cells.

Expected  result

Both  cells  display  an  em  dash  (—)  when  no  Collect  exists.

Actual  result

Both  cells  are  blank.

https://qaweb360plus.360awareqa.com/aware/projects/project/15655/notes

### 163129 Operational Log > Custom Collect display name is replaced by the internal filename after saving and reopening

Loại Bug   |   Trạng thái Closed   |   Module Collects and Media

Mở work item 163129

#### Repro Steps

https://anna360v21103.360awareqa.com/aware/projects/project/7934/notes

[QA login redacted]

Steps to Reproduce

- Open Anna Project 1 → Notes.

- Open Operational Log  QA6000-R3-20261019  → Log.

- Add or edit an entry.

- Select Add Collect → Add from Collects.

- Select an existing test Audio Collect.

- Enter  R3 REVISION AUDIO  in  Display Name for Collect 1 .

- Click Insert and save the entry.

- Confirm the Collect Name column displays  R3 REVISION AUDIO .

- Save the Operational Log.

- Reopen the log → Log tab.

Actual Result

The custom display name is replaced by:

77a9f2da-0bd4-4af3-b323-0d79dbd8fb42.wav

Expected Result

The user-entered Collect display name remains unchanged after saving and reopening the Operational Log.

https://anna360v21103.360awareqa.com/aware/projects/project/7934/notes

Ảnh nguồn 2

Ảnh nguồn 3

### 163220 Projects > [Project] > Notes > Operational Logs > Create/Edit > New/Edit Log Entry > Collects > Add From Collects > Dialog reopens unexpectedly

Loại Bug   |   Trạng thái Resolved   |   Module Collects and Media

Mở work item 163220

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/projects/project/15655/notes

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Projects > [Project] > Notes > Operational Logs .

- Create or edit an operational log entry.

- Open  Collects > Add From Collects .

- Observe the dialog behavior.

❌  Actual Result: The  Add From Collects  dialog reopens unexpectedly instead of loading only once.

✅  Expected Result: The  Add From Collects  dialog should open and load only once without reopening unexpectedly.

https://qaweb360plus.360awareqa.com/aware/projects/project/15655/notes

Ảnh nguồn 2

### 163250 Project > Notes > Operational Logs > New/Edit Entry > Add from Collects > Collect thumbnail is displayed as a black image after saving and reopening the entry

Loại Bug   |   Trạng thái Closed   |   Module Collects and Media

Mở work item 163250

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/projects/project/15655/notes

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Project > Notes > Operational Logs .

- Create a new log entry or edit an existing entry.

- Select  Add from Collects  and add a Collect.

- Save the log entry.

- Reopen the saved log entry.

- Observe the Collect thumbnail.

❌  Actual Result: The Collect thumbnail is displayed as a black image after reopening the saved log entry.

✅  Expected Result: The Collect thumbnail should be displayed correctly after saving and reopening the log entry.

https://qaweb360plus.360awareqa.com/aware/projects/project/15655/notes

Ảnh nguồn 2

### 163276 Project > Notes > Operational Log > Add from Collects Does Not Display Newly Uploaded Collects

Loại Bug   |   Trạng thái Closed   |   Module Collects and Media

Mở work item 163276

#### Repro Steps

Environment:

- URL:  https://qaweb360plus.360awareqa.com/aware/projects/project/18338/notes

- [QA login redacted]

Steps to Reproduce:

- Navigate to Project > Collects.

- Upload a new Collect successfully.

- Navigate to Project > Notes.

- Create a new Operational Log.

- Open the  Info  tab and enter the required information.

- Click  Add from Collects .

- Observe the Collect Selection dialog.

Actual Result:

- The Collect Selection dialog displays  "No collects" , even though a new Collect has already been uploaded to the project.

- The newly uploaded Collect is unavailable for selection.

Expected Result:

- The Collect Selection dialog should display the available Collects in the project, including newly uploaded Collects.

- Users should be able to select and insert the Collect into the Operational Log.

https://qaweb360plus.360awareqa.com/aware/projects/project/18338/notes

Ảnh nguồn 2

### 163287 Project > Notes > Operational Log > Add from Collects > Selection Checkmark Position Does Not Match Figma

Loại Bug   |   Trạng thái Active   |   Module Collects and Media

Mở work item 163287

#### Repro Steps

Environment:

- URL:  https://qaweb360plus.360awareqa.com/aware/projects/project/18338/notes

- [QA login redacted]

Steps to Reproduce:

- Navigate to Project > Notes.

- Create or edit an Operational Log.

- Open the  Log  tab and click  Add Log Entry .

- Click  Add from Collects .

- Select multiple Collects.

- Observe the position of the selection checkmarks on the Collect thumbnails.

Actual Result: The selection checkmarks are displayed in an incorrect position on the Collect thumbnails and do not match the Figma design.

Expected Result: The selection checkmarks should be positioned consistently on all Collect thumbnails according to the approved Figma design.

https://qaweb360plus.360awareqa.com/aware/projects/project/18338/notes

Ảnh nguồn 2

### 163288 Project > Notes > Operational Log > New Log Entry > Collect Thumbnails Have Inconsistent Sizes and Unnecessary Column Header

Loại Bug   |   Trạng thái Resolved   |   Module Collects and Media

Mở work item 163288

#### Repro Steps

Environment:

- URL:  https://qaweb360plus.360awareqa.com/aware/projects/project/18338/notes

- [QA login redacted]

Steps to Reproduce:

- Navigate to Project > Notes.

- Create or edit an Operational Log.

- Open the  Log  tab and click  Add Log Entry .

- Click  Add from Collects  and select multiple Collects (Image, Audio, Video).

- Insert the selected Collects.

- Observe the  Collect  column in the Selected Collects table.

Actual Result:

- Collect thumbnails are displayed with inconsistent sizes.

- The "Collect" column header is displayed above the thumbnails.

Expected Result:

- All Collect thumbnails should have consistent dimensions and alignment, regardless of media type.

- The "Collect" column should display only the thumbnails, without the "Collect" column header, as shown in Figma.

https://qaweb360plus.360awareqa.com/aware/projects/project/18338/notes

Ảnh nguồn 2

Ảnh nguồn 3

### 163306 Project > Notes > Operational Log > Collect Name Column Incorrectly Truncates Collects Using "+N"

Loại Bug   |   Trạng thái Closed   |   Module Collects and Media

Mở work item 163306

#### Repro Steps

Steps to Reproduce:

- Navigate to Project > Notes.

- Create or edit an Operational Log.

- Open the  Log  tab.

- Add a Log Entry with multiple attached or linked Collects.

- Save the Log Entry.

- Observe the  Collect Name  and  Collect Type  columns.

Actual Result: The Collect Name column displays only the first Collect name followed by "+N" (e.g.,  Collect – 21/10/2026 23:00 (Image) +19 ), hiding the remaining Collect names.

Expected Result: According to  Task 162322 – PLUS-6003, Requirement #13 :

- Display every attached or linked Collect's full name in a comma-sep

Ảnh nguồn 1

### 163320 Project > Notes > Operational Log > Log Tab > Collect Names Are Displayed Without Proper Separators

Loại Bug   |   Trạng thái Resolved   |   Module Collects and Media

Mở work item 163320

#### Repro Steps

- https://qaweb360plus.360awareqa.com/aware/projects/project/18338/notes

- [QA login redacted]

Steps to Reproduce:

- Navigate to Project > Notes.

- Create a new Operational Log.

- Switch to the  Log  tab.

- Add a new Log Entry and attach multiple Collects.

- Save the Log Entry.

- Observe the  Collect Name  column.

Actual Result: Multiple Collect names are displayed without proper separators or spacing, making them difficult to distinguish.

Expected Result: Each Collect name should be separated by a comma followed by a space ( ,  ), ensuring the names are clearly distinguishable and readable.

https://qaweb360plus.360awareqa.com/aware/projects/project/18338/notes

Ảnh nguồn 2

Work item tham chiếu: 162320

### 163344 Project > Notes > Operational Log > Edit Log Entry > Unexpected "." Characters Displayed in Selected Collects Table

Loại Bug   |   Trạng thái Resolved   |   Module Collects and Media

Mở work item 163344

#### Repro Steps

https://360trainingq3.360awareqa.com/aware/projects/project/17678/notes

[QA login redacted]

Steps to Reproduce:

- Navigate to Project > Notes.

- Open an existing Operational Log.

- Go to the  Log  tab.

- Edit a Log Entry.

- Check the  Selected Collects  table.

Actual Result: Unexpected "." characters are displayed in an extra narrow column between the checkbox and Collect columns for each row.

Expected Result: The Selected Collects table should not display unexpected "." characters or an extra column. Collect information should be displayed correctly without unnecessary characters.

https://360trainingq3.360awareqa.com/aware/projects/project/17678/notes

Ảnh nguồn 2

### 163069 Operational Log → New Log Entry > Date & Time does not default to the current date and time

Loại Bug   |   Trạng thái Closed   |   Module Create and Edit Operational Log

Mở work item 163069

#### Repro Steps

https://anna360v21103.360awareqa.com/aware/projects/project/7934/notes

[QA login redacted]

Steps to Reproduce

- Navigate to Anna Project 1 → Notes.

- Open an Operational Log.

- Select the Log tab.

- Click Add log entry.

- Observe Date & Time before entering any information.

Actual Result

Date & Time is empty and displays the placeholder  MM/DD/YYYY HH:mm . The user must manually select a date and time.

Expected Result

Date & Time should automatically default to the current date and time when the New Log Entry dialog opens.

Requirement Reference

Task 162322: “Date & Time — defaults to the current date and time.”

https://anna360v21103.360awareqa.com/aware/projects/project/7934/notes

Ảnh nguồn 2

### 163081 Operational Log → Table > Required Date & Time Created column is missing

Loại Bug   |   Trạng thái Closed   |   Module Create and Edit Operational Log

Mở work item 163081

#### Repro Steps

https://anna360v21103.360awareqa.com/aware/projects/project/7934/notes

[QA login redacted]

Test Record:   QA6000-R2-20261016-1155 No Warrant

Steps to Reproduce

- Create and save an entry.

- Edit its event Date & Time to October 15, 2026.

- Save the revision and Operational Log.

- Inspect the table headers and timestamp values.

Actual Result

The table displays a Date & Time column containing the manually selected event timestamp:  10/15/2026 00:00 .

No separate Date & Time Created column is available.

Expected Result

The table displays the automatically assigned Date & Time Created value

https://anna360v21103.360awareqa.com/aware/projects/project/7934/notes

Ảnh nguồn 2

### 163109 Project > Notes > Operational Log timestamps do not respect configured UTC-5 time zone

Loại Bug   |   Trạng thái Resolved   |   Module Create and Edit Operational Log

Mở work item 163109

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/projects/project/15655/notes

[QA login redacted]

Steps  to  reproduce

- Open  account  Preferences  >  Date  &  Time.

- Verify  Eastern  Time  UTC-05:00  with  automatic  time  zone  and  DST  disabled.

- Open  the  synthetic  Operational  Log  and  inspect  ALPHA  entry  time.

- Export CSV and compare dateTime with the UI.

- Create or inspect a revision and compare its history timestamp with the application clock.

Expected  result

Operational  Log  entry  times,  revision  timestamps  and  exported  UTC  values  consistently  honor  the  configured  UTC-5  offset.

Actual  result

Entry  UI  shows  01:07,  while  CSV  timestamp  2026-10-17T05:07:47.943Z  converts  to  00:07  at  UTC-5.  A  revision  created  around  application  04:21  shows  05:21  in  history.

https://qaweb360plus.360awareqa.com/aware/projects/project/15655/notes

Ảnh nguồn 2

### 163219 Projects > [Project] > Notes > Operational Logs > Create/Edit > No confirmation is displayed when deleting a log entry

Loại Bug   |   Trạng thái Closed   |   Module Create and Edit Operational Log

Mở work item 163219

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/projects/project/15655/notes

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Projects > [Project] > Notes > Operational Logs .

- Create or open an existing operational log entry.

- Select the option to delete the log entry.

- Observe the system behavior.

❌  Actual Result: The log entry is deleted immediately without displaying a confirmation prompt.

✅  Expected Result: A confirmation prompt should be displayed before deleting the log entry.

https://qaweb360plus.360awareqa.com/aware/projects/project/15655/notes

Ảnh nguồn 2

### 163222 Projects > [Project] > Notes > Operational Logs > Create/Edit > Paginator count is not updated after deleting a log entry

Loại Bug   |   Trạng thái Closed   |   Module Create and Edit Operational Log

Mở work item 163222

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/projects/project/15655/notes

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Projects > [Project] > Notes > Operational Logs .

- Create or locate a project with 3 operational log entries.

- Open the operational logs in  Create/Edit .

- Delete one of the 3 log entries.

- Observe the paginator count and the remaining rows.

❌  Actual Result: The paginator displays  1–3 of 3  even though only 2 rows remain.

✅  Expected Result: The paginator should be updated to display  1–2 of 2  after deleting the log entry.

https://qaweb360plus.360awareqa.com/aware/projects/project/15655/notes

Ảnh nguồn 2

### 163232 Projects > [Project] > Notes > Operational Logs > Create > Whitespace-only Title shows generic "Unable to save the operational log" instead of Title validation

Loại Bug   |   Trạng thái Closed   |   Module Create and Edit Operational Log

Mở work item 163232

#### Repro Steps

Steps to Reproduce:

- Project > Notes > New Note > Operational Log.

- Replace Title with spaces only.

- Click Next (allowed), then Save.

❌  Actual Result:  Next is allowed with a spaces-only Title; Save shows the generic "Unable to save the operational log. Please try again." at the bottom. The message stays after correcting the Title.

✅  Expected Result:  Title* is required: a spaces-only Title is treated as empty and shows Title-field validation (Next/Save not allowed), as for other required fields. Note: no written rule for whitespace in 162322; please confirm with BA.

Environment:

- QA URL: https://qaweb360plus.360awareqa.com/

- Test Account: [QA login redacted]

- Build Version: 5.0.0.875 (360 Plus > Avatar > About, checked 2026-10-21 10:31 ICT); first seen 2026-10-20 evening build

- Browser: Google Chrome 155 (desktop, Windows)

- Project: Project Plural Singu (ID 15655)

Evidence:

Figure 1 - Build 5.0.0.875 (10:31 ICT): New Operational Log with a spaces-only Title; after Next and Save, the generic message "Unable to save the operational log. Please try again." appears at the bottom; no Title validation.

Figure 2 - First occurrence (2026-10-20 21:46 ICT): same generic error for a spaces-only Title.

Ảnh nguồn 1

Ảnh nguồn 2

Work item tham chiếu: 162320, 162322

### 163275 Project > Notes > Operational Log > Unable to Save When Using a Note Template Containing Tokens

Loại Bug   |   Trạng thái Closed   |   Module Create and Edit Operational Log

Mở work item 163275

#### Repro Steps

Environment:

- URL:  https://qaweb360plus.360awareqa.com/aware/projects/project/18338/notes

- Note Template: SV Full token

Steps to Reproduce:

- Navigate to Project > Notes.

- Click  New Note .

- Select the  SV Full token  template.

- Open the  Log  tab and add an Operational Log entry.

- Click  Save .

- Observe the error in the browser console and Network tab.

Actual Result:

- The Operational Log cannot be saved when using a template containing tokens.

- API  POST /v2/web/odata/SENotes/SE.CreateOperationalLog  returns  400 Bad Request .

- Console error:  info requires a positive projectId and a title of 1-200 characters.

- The same template works correctly when creating a regular Note.

Expected Result:

- Users should be able to create and save an Operational Log using a Note Template containing tokens.

- The Operational Log should be saved successfully, consistent with regular Note creation.

- The API should receive valid required information when saving the Operational Log.

https://qaweb360plus.360awareqa.com/aware/projects/project/18338/notes

Ảnh nguồn 2

### 163281 Project > Notes > Operational Log > New Log Entry > Rich Text Editor Displays Black Dot on Hover and Missing Text Highlight Color Icon

Loại Bug   |   Trạng thái Resolved   |   Module Create and Edit Operational Log

Mở work item 163281

#### Repro Steps

Environment:

- URL:  https://qaweb360plus.360awareqa.com/aware/projects/project/18338/notes

- [QA login redacted]

Steps to Reproduce:

- Navigate to Project > Notes.

- Create a new Operational Log.

- Open the  Log  tab.

- Click  Add Log Entry .

- Hover over toolbar buttons that open dropdown menus, such as Text Size and Text Highlight Color.

- Observe the toolbar icons and hover behavior.

Actual Result:

- A black dot appears above toolbar buttons when hovering over controls that open dropdown menus.

- The  Text Highlight Color  button is missing its icon.

- The rich text editor toolbar does not display correctly.

Expected Result:

- Hovering over toolbar buttons should not display unexpected black dots or visual artifacts.

- The  Text Highlight Color  button should display its correct icon.

- All rich text editor toolbar buttons and dropdown menus should render correctly with consistent styling.

https://qaweb360plus.360awareqa.com/aware/projects/project/18338/notes

Ảnh nguồn 2

Ảnh nguồn 3

### 163284 Operational Log > Updating Info content and a log entry in the same save discards the Info content changes

Loại Bug   |   Trạng thái Resolved   |   Module Create and Edit Operational Log

Mở work item 163284

#### Repro Steps

https://anna360v21103.360awareqa.com/aware/projects/project/7934/notes

[QA login redacted]

Environment:   Anna Project 1 → Notes Test Log:   QA6000-R6-20261022 Regression COMBINED

Preconditions

An existing Operational Log contains Info content and at least one log entry.

Steps to Reproduce

- Open the Operational Log →  Log .

- Edit an existing entry’s Note.

- Click  Save  in the Edit Log Entry dialog.

- Keep the overall Operational Log open and switch to  Info .

- Change the Info body from  R6 INFO second revision SAVED  to  R6 INFO FINAL COMBINED VERIFIED .

- Click the Title field to leave the rich-text editor and verify the complete new content is displayed.

- Click  Next , then click the overall  Save .

- Reopen the Operational Log →  Info .

Actual Result

The entry revision is saved and Last Update changes, but the Info body reverts to  R6 INFO second revision SAVED .

No error indicates that the Info changes were discarded.

Expected Result

Saving the Operational Log retains both the entry revision and the updated Info content.

https://anna360v21103.360awareqa.com/aware/projects/project/7934/notes

Ảnh nguồn 2

Ảnh nguồn 3

### 163296 Project > Notes > Operational Log > Note Tooltip Cannot Be Scrolled When Content Is Too Long

Loại Bug   |   Trạng thái Resolved   |   Module Create and Edit Operational Log

Mở work item 163296

#### Repro Steps

Environment:

- URL:  https://qaweb360plus.360awareqa.com/aware/projects/project/18338/notes

- [QA login redacted]

Steps to Reproduce:

- Navigate to Project > Notes.

- Create or edit an Operational Log.

- Open the  Log  tab.

- Add a Log Entry containing a long Note.

- Hover over the truncated Note in the list.

- Attempt to scroll through the tooltip to view the full content.

Actual Result:

- The tooltip displays long Note content but cannot be scrolled.

- The content extends beyond the visible area, preventing users from viewing the remaining text.

Expected Result:

- The tooltip should support vertical scrolling when the Note content exceeds the available display area.

- Users should be able to scroll through and read the entire Note content without any text being clipped.

https://qaweb360plus.360awareqa.com/aware/projects/project/18338/notes

Ảnh nguồn 2

### 163316 Project > Notes > Operational Log > Log Tab > Remove "Actions" Column Header

Loại Bug   |   Trạng thái Resolved   |   Module Create and Edit Operational Log

Mở work item 163316

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/projects/project/17948/notes

[QA login redacted]

Steps to Reproduce:

- Navigate to Project > Notes.

- Open an existing Operational Log in Edit mode.

- Switch to the  Log  tab.

- Observe the column header above the three-dot (ellipsis) action menu.

Actual Result: The  Actions  column header is displayed and truncated as "Acti..." due to limited column width.

Expected Result: Remove the  Actions  column header text. Keep the three-dot (ellipsis) action menu available for each log entry.

https://qaweb360plus.360awareqa.com/aware/projects/project/17948/notes

Ảnh nguồn 2

### 163337 Operational Log > Log Tab > Freeze Header and Footer, Allow Scrolling Only Within the Log Entry List

Loại Bug   |   Trạng thái Closed   |   Module Create and Edit Operational Log

Mở work item 163337

#### Repro Steps

- https://qaweb360plus.360awareqa.com/aware/projects/project/18338/notes

- [QA login redacted]

Steps to Reproduce:

- Navigate to Project > Notes.

- Open an existing Operational Log in Edit mode.

- Switch to the  Log  tab.

- Scroll through the Log Entry list when multiple entries are available.

Actual Result:

- The entire Log tab content scrolls, including the table header and footer.

- The table header and pagination controls do not remain fixed while scrolling.

Expected Result:

- Keep the Log tab header, including Search, Filter, Add button, and table column headers, fixed.

- Keep the footer, including pagination controls and Cancel/Save buttons, fixed.

- Only the Log Entry rows should scroll vertically within the table.

- Scrolling the list should not affect the header or footer positions.

https://qaweb360plus.360awareqa.com/aware/projects/project/18338/notes

Ảnh nguồn 2

### 163074 Operational Log → Filters → Creator > Entry creators are unavailable for selection

Loại Bug   |   Trạng thái Closed   |   Module Creator and Alias

Mở work item 163074

#### Repro Steps

https://anna360v21103.360awareqa.com/aware/projects/project/7934/notes

[QA login redacted]

Precondition

The log contains an entry displaying  Chau Vo  as Creator.

Steps to Reproduce

- Open the Operational Log → Log.

- Open Filters.

- Expand Creator.

- Review the available options.

Actual Result

Only  All Creator  is available. The creator displayed on the saved entry cannot be selected.

Expected Result

Available entry creators are selectable, and selecting one filters the entries accordingly.

https://anna360v21103.360awareqa.com/aware/projects/project/7934/notes

Ảnh nguồn 2

### 163274 Project > Operational Log > Edit > Info Tab > Creator and Date/Time Fields Do Not Match Figma Design

Loại Bug   |   Trạng thái Closed   |   Module Creator and Alias

Mở work item 163274

#### Repro Steps

https://360trainingq3.360awareqa.com/aware/projects/project/17678/notes

[QA login redacted]

Steps to Reproduce:

- Open Project > Notes > Operational Log.

- Edit an existing Operational Log.

- Check the Creator, Date & Time Created, and Date & Time Updated fields in the Info tab.

Actual Result: The three values are displayed as plain text with column headers instead of individual fields.

Expected Result: Display Creator, Date & Time Created, and Date & Time Updated in separate read-only fields with floating labels, matching the Figma design.

https://360trainingq3.360awareqa.com/aware/projects/project/17678/notes

Ảnh nguồn 2

### 163304 Dark Mode > Operational Log > Log Tab > Creator Filter Has Incorrect Styling

Loại Bug   |   Trạng thái Active   |   Module Creator and Alias

Mở work item 163304

#### Repro Steps

https://360trainingq3.360awareqa.com/aware/projects/project/17678/notes

[QA login redacted]

Steps to Reproduce:

- Enable Dark Mode.

- Open Project > Notes > Create/Edit Operational Log.

- Go to the Log tab > Filter.

- Check the  All Creator  dropdown.

Actual Result: The All Creator dropdown has incorrect background and text colors, making the text difficult to read.

Expected Result: The All Creator dropdown should follow Dark Mode styling with readable text and consistent background colors.

https://360trainingq3.360awareqa.com/aware/projects/project/17678/notes

Ảnh nguồn 2

### 163309 Manage > Users > User Profile > Alias Field Incorrectly Displayed in SRA Workspace

Loại Bug   |   Trạng thái Resolved   |   Module Creator and Alias

Mở work item 163309

#### Repro Steps

Bug Title

Manage > Users > User Profile > Alias Field Incorrectly Displayed in SRA Workspace

Applicable Variants:  Plus, Track, Collect, Protect, and AFP.

Steps to Reproduce:

- Log in to an SRA workspace.

- Navigate to Manage > Users.

- Open a user's profile.

- Check the Alias field.

Actual Result: The Alias field is displayed in the SRA workspace.

Expected Result: The Alias field should be hidden in SRA workspaces and only displayed in Plus, Track, Collect, Protect, and AFP.

Ảnh nguồn 1

### 163343 Operational Log > New/Edit Log Entry, Revision dialog > Rename "Created By" Column to "Creator" and Display User Alias

Loại Bug   |   Trạng thái Active   |   Module Creator and Alias

Mở work item 163343

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/projects/project/17948/notes

[QA login redacted]

Steps to Reproduce:

- Navigate to Project > Notes > Operational Log.

- Open an existing Operational Log.

- Go to the Log tab and create/edit a Log Entry containing Collects.

- Or go to Revision dialog

- Check the  Created By  column in the Selected Collects table.

Actual Result:

- The column header displays  Created By .

- The column displays the user's name instead of their alias when an alias is available.

Expected Result:

- Rename the column header from  Created By  to  Creator .

- Display the user's  Alias Name  if available.

- If the user has no alias, display their  User Name .

https://qaweb360plus.360awareqa.com/aware/projects/project/17948/notes

Ảnh nguồn 2

Ảnh nguồn 3

### 163110 Project > Notes > Operational Log CSV export omits corresponding Collect Type values

Loại Bug   |   Trạng thái Closed   |   Module Exports and Downloads

Mở work item 163110

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/projects/project/15655/notes

[QA login redacted]

Steps  to  reproduce

- Open  the  synthetic  Operational  Log  >  Log.

- Ensure  ALPHA  contains  three  Collects  of  types  Image,  VideoStream  and  VideoStream.

- Select  Export  current  page  >  CSV.

- Open the downloaded CSV.

- Compare exported Collect names and types against the UI.

Expected  result

CSV  includes  every  full  Collect  name  and  its  corresponding  Collect  Type  in  the  correct  order,  preserving  repeated  type  values.

Actual  result

CSV  contains  only  dateTime,  plainText,  creatorDisplayName  and  collects.  All  three  names  exist  but  the  corresponding  Collect  Type  values  are  absent.

https://qaweb360plus.360awareqa.com/aware/projects/project/15655/notes

Work item tham chiếu: 162320, 163111, 163109

### 163111 Project > Notes > Operational Log Export menu does not support Excel

Loại Bug   |   Trạng thái Closed   |   Module Exports and Downloads

Mở work item 163111

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/projects/project/15655/notes

[QA login redacted]

Steps  to  reproduce

- Open  the  synthetic  Operational  Log  >  Log.

- Click  Export  current  page.

- Inspect  available  export  formats.

Expected  result

Excel  is  available  as  an  export  format  for  Operational  Log  entries.

Actual  result

Only  CSV  and  JSON  appear.  Excel  is  missing.

https://qaweb360plus.360awareqa.com/aware/projects/project/15655/notes

### 163283 Project > Notes > Excel Export > Last Update Column Does Not Follow Date & Time Settings

Loại Bug   |   Trạng thái Resolved   |   Module Exports and Downloads

Mở work item 163283

#### Repro Steps

https://360trainingq3.360awareqa.com/aware/projects/project/17678/notes

[QA login redacted]

Bug Title

Project > Notes > Excel Export > Last Update Column Does Not Follow Date & Time Settings

Steps to Reproduce:

- Open Project > Notes.

- Export the Notes list to Excel/ CSV/ JSON.

- Open the exported file and check the  Last Update  column.

- Compare it with the UI and Workspace Date & Time settings.

Actual Result:

- Last Update values do not follow the configured date format.

- Time information is missing from the exported column.

Expected Result: The Last Update column should include both date and time, formatted according to Workspace Date & Time settings, consistent with the UI.

https://360trainingq3.360awareqa.com/aware/projects/project/17678/notes

Ảnh nguồn 2

### 163307 [NOTE] Project > Notes > Operational Log > Export Does Not Include Unsaved Log Entries and Is Unavailable When Creating a New Operational Log

Loại Bug   |   Trạng thái New   |   Module Exports and Downloads

Mở work item 163307

#### Repro Steps

- https://qaweb360plus.360awareqa.com/aware/projects/project/18338/notes

- [QA login redacted]

Steps to Reproduce:

- Navigate to Project > Notes.

- Open an existing Operational Log and click  Edit .

- Go to the  Log  tab.

- Add a new Log Entry without saving the Operational Log.

- Click  Export  and open the exported Excel file.

- Verify whether the newly added Log Entry is included.

- Create a new Operational Log, add Log Entries, and attempt to export the Log list before saving the Operational Log.

Actual Result:

- Edit Operational Log:  The exported Excel file contains only Log Entries that were previously saved. Newly added, unsaved Log Entries are missing.

- New Operational Log:  The Export button is disabled, preventing users from exporting the Log list before saving the Operational Log.

Expected Result:

- The exported Excel file should include all Log Entries currently displayed in the Log list, including newly added entries that have not yet been saved with the Operational Log.

- The Export button should be enabled when the Log list contains entries, including when creating a new Operational Log.

https://qaweb360plus.360awareqa.com/aware/projects/project/18338/notes

Ảnh nguồn 2

Ảnh nguồn 3

### 163331 Project > Notes > Operational Log > Export Log List > Revision Date & Time Displays Incorrect Value

Loại Bug   |   Trạng thái Closed   |   Module Exports and Downloads

Mở work item 163331

#### Repro Steps

- https://qaweb360plus.360awareqa.com/aware/projects/project/18338/notes

- [QA login redacted]

Steps to Reproduce:

- Navigate to Project > Notes.

- Create or edit an Operational Log.

- Open the  Log  tab.

- Create a Log Entry, modify its Date & Time, and save it.

- Save the Operational Log.

- Export the Log list to Excel.

- Compare the  Revision Date & Time  column in Excel with the  Date & Time Created  value in the Revisions dialog.

Actual Result: The exported  Revision Date & Time  column displays an incorrect date/time value instead of the revision's creation timestamp.

Expected Result: The  Revision Date & Time  column should display the actual date and time when each revision was created, matching the corresponding revision's  Date & Time Created  value, rather than the manually selected Date & Time of the Log Entry.

https://qaweb360plus.360awareqa.com/aware/projects/project/18338/notes

Ảnh nguồn 2

### 163333 Project > Notes > Operational Log > Download All Collects Does Not Include Audio/Video Files

Loại Bug   |   Trạng thái Resolved   |   Module Exports and Downloads

Mở work item 163333

#### Repro Steps

https://360trainingq3.360awareqa.com/aware/projects/project/17678/notes

[QA login redacted]

Steps to Reproduce:

- Navigate to Project > Notes.

- Create or edit an Operational Log containing linked Image, AudioStream, and VideoStream Collects.

- Open the  Log  tab.

- Click  Download All .

- Extract the downloaded ZIP file and inspect its contents.

Actual Result: The ZIP contains the image file, revision folders, and metadata files, but the linked AudioStream and VideoStream media files are missing.

Expected Result: Download All should include all linked Collect media files, including Images, Audio/AudioStream, and Video/VideoStream, in the exported ZIP package.

https://360trainingq3.360awareqa.com/aware/projects/project/17678/notes

Ảnh nguồn 2

### 163336 Export Project Data > Notes Export Is Missing Columns from the Notes List

Loại Bug   |   Trạng thái Resolved   |   Module Exports and Downloads

Mở work item 163336

#### Repro Steps

- https://qaweb360plus.360awareqa.com/aware/projects/project/18338/notes

- [QA login redacted]

Steps to Reproduce:

- Navigate to Project > Notes.

- Verify the columns displayed in the Notes list.

- Click Export Project Data and select Notes for export.

- Export the data as Excel.

- Open the exported file and compare its columns with the Notes list.

Actual Result:

- The exported Excel file only contains  Title, Note, Created By, and Created .

- The export is missing existing list columns, including  Type  and  Last Update .

- The export has not been updated to include the new Operational Log-related data introduced in PLUS-6003.

Expected Result:

- The Notes export should include all applicable columns from the Notes list, including  Type  and  Last Update .

- The export should be updated to support the applicable new Operational Log fields introduced in PLUS-6003.

- Exported data should match the corresponding Notes records.

https://qaweb360plus.360awareqa.com/aware/projects/project/18338/notes

Ảnh nguồn 2

Work item tham chiếu: 162320, 162321

### 163070 Project Notes → Show/Hide Columns > Required user-record columns are missing

Loại Bug   |   Trạng thái Closed   |   Module Project Notes List

Mở work item 163070

#### Repro Steps

https://anna360v21103.360awareqa.com/aware/projects/project/7934/notes

[QA login redacted]

Steps to Reproduce

- Navigate to Anna Project 1 → Notes.

- Open Show/Hide Columns.

- Review the available options.

Actual Result

Only Title, Note, Created by, Created, Type, and Last Update are available.

Full Name, Username, Email, Mobile, and Phone are missing.

Expected Result

The required user-record columns are available through the existing column visibility controls and can be shown or hidden individually.

https://anna360v21103.360awareqa.com/aware/projects/project/7934/notes

Ảnh nguồn 2

### 163104 Project > Notes > Last Update is blank or missing time after editing a Note

Loại Bug   |   Trạng thái Closed   |   Module Project Notes List

Mở work item 163104

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/projects/project/15655/notes

[QA login redacted]

Steps  to  reproduce

- Open  Project  15655  >  Notes.

- Create  and  save  a  Standard  Note.

- Reopen,  modify  its  title,  and  save.

- Check  the  Last  Update  column.

- Edit  and  save  an  Operational  Log  entry,  then  inspect  its  Last  Update.

Expected  result

Last  Update  displays  the  updated  date  and  time  for  both  Standard  Notes  and  Operational  Logs.

Actual  result

After  editing,  Standard  Note  Last  Update  remains  blank.  Operational  Log  shows  10/17/2026  without  a  time.

https://qaweb360plus.360awareqa.com/aware/projects/project/15655/notes

### 163167 Project > Notes > Show/Hide Columns Menu Is Missing Full Name, Username, Email, Mobile, and Phone

Loại Bug   |   Trạng thái Closed   |   Module Project Notes List

Mở work item 163167

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/projects/project/15655/notes

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Project .

- Open a project and select  Notes .

- Open the  Show/Hide Columns  menu.

- Observe the available column options.

❌  Actual Result: The  Show/Hide Columns  menu does not include  Full Name, Username, Email, Mobile,  and  Phone .

✅  Expected Result: The  Show/Hide Columns  menu should include  Full Name, Username, Email, Mobile,  and  Phone  as available column options.

https://qaweb360plus.360awareqa.com/aware/projects/project/15655/notes

Ảnh nguồn 2

Work item tham chiếu: 162320, 162321, 163107, 163168

### 163285 Project > Notes > New Note Menu Icons Do Not Match Figma Design

Loại Bug   |   Trạng thái Resolved   |   Module Project Notes List

Mở work item 163285

#### Repro Steps

https://360trainingq3.360awareqa.com/aware/projects/project/17678/notes

Bug Title

Project > Notes > New Note Menu Icons Do Not Match Figma Design

Steps to Reproduce:

- Open Project > Notes.

- Click the  +  button.

- Compare the Standard and Operational Log icons with the Figma design.

Actual Result: The Standard and Operational Log icons do not match the approved Figma design.

Expected Result: Both icons should match the Figma design in the New Note menu.

https://360trainingq3.360awareqa.com/aware/projects/project/17678/notes

Ảnh nguồn 2

### 163071 Operational Log → Revisions > Selected revision details remain blank

Loại Bug   |   Trạng thái Closed   |   Module Revisions

Mở work item 163071

#### Repro Steps

https://anna360v21103.360awareqa.com/aware/projects/project/7934/notes

[QA login redacted]

Test Record:   QA6000-R2-20261016-1155 No Warrant

Steps to Reproduce

- Open the test log → Log.

- Open the entry’s More actions → Revisions.

- Wait for the version list to load.

- Select the original version.

- Wait until loading finishes.

Actual Result

Two versions are listed with creator and timestamp, but the selected revision’s details remain empty:

- Date & Time displays  — .

- Creator, Note, and Media Description are blank.

Expected Result

Selecting a version displays its saved entry details so users can review the original entry and subsequent revisions.

https://anna360v21103.360awareqa.com/aware/projects/project/7934/notes

Ảnh nguồn 2

### 163168 Project > Notes > Revisions Dialog Displays Blank Notes and Missing Time Values

Loại Bug   |   Trạng thái Closed   |   Module Revisions

Mở work item 163168

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/projects/project/15655/notes

[QA login redacted]

🧭  Steps to Reproduce:

- Navigate to  Project .

- Open a project and select  Notes .

- Open a note with revision history.

- Open the  Revisions  dialog.

- Observe the  Note  and  Date & Time  values for each revision.

❌  Actual Result: The  Note  field is blank for every revision, and the  Date & Time  field displays the date without the time.

✅  Expected Result: The  Note  field should display the corresponding note content for each revision, and the  Date & Time  field should display both the date and time.

https://qaweb360plus.360awareqa.com/aware/projects/project/15655/notes

Ảnh nguồn 2

### 163310 Operational Log > Revisions > Rich Text Editor Toolbar Displayed Instead of Read-Only Note Field

Loại Bug   |   Trạng thái Resolved   |   Module Revisions

Mở work item 163310

#### Repro Steps

Steps to Reproduce:

- Navigate to Project > Notes.

- Edit an Operational Log.

- Open the  Log  tab.

- Open  Revisions .

- Select a revision and check the Note field.

Actual Result: The Note content is displayed inside a rich text editor with formatting toolbar, which does not match the Figma design.

Expected Result: The Revisions dialog should hide the rich text editor toolbar and display the Note content in a read-only field, consistent with Figma.

Ảnh nguồn 1

### 163314 Operational Log > Revisions > Missing Spacing Between Note Field and Collect List

Loại Bug   |   Trạng thái Resolved   |   Module Revisions

Mở work item 163314

#### Repro Steps

https://360trainingq3.360awareqa.com/aware/projects/project/17678/notes

[QA login redacted]

Steps to Reproduce:

- Navigate to Project > Notes.

- Edit an Operational Log.

- Open the  Log  tab.

- Open  Revisions .

- Select a revision containing a Note and attached Collects.

- Check the spacing between the Note field and Collect list.

Actual Result: The Note field and Collect list are displayed too close together, with insufficient spacing.

Expected Result: Add appropriate vertical spacing between the Note field and Collect list in the Revisions dialog to ensure a clear visual separation and consistent UI layout.

https://360trainingq3.360awareqa.com/aware/projects/project/17678/notes

Ảnh nguồn 2

### 163321 [NOTE] Project > Notes > Operational Log > Log Tab > Revisions Do Not Display Previous Log Entry Versions After Editing

Loại Bug   |   Trạng thái New   |   Module Revisions

Mở work item 163321

#### Repro Steps

- https://qaweb360plus.360awareqa.com/aware/projects/project/18338/notes

- [QA login redacted]

Steps to Reproduce:

- Navigate to Project > Notes.

- Create a new Operational Log or open an existing one.

- Switch to the  Log  tab.

- Create a new Log Entry and save it.

- Edit the Log Entry, modify its content, and save the changes.

- Save the Operational Log.

- Reopen the saved Operational Log.

- Navigate to the  Log  tab.

- Open the  Revisions  of the edited Log Entry.

Actual Result: The Revisions dialog only displays one version of the Log Entry. The previous version before editing is missing, even though the Log Entry was modified and saved.

Expected Result: The Revisions dialog should display the complete revision history of the Log Entry, including the original version and all saved edited versions, allowing users to review previous changes.

https://qaweb360plus.360awareqa.com/aware/projects/project/18338/notes

Ảnh nguồn 2

### 163329 Project > Notes > Operational Log > Log Tab > Revisions Do Not Display Saved Media Description

Loại Bug   |   Trạng thái Resolved   |   Module Revisions

Mở work item 163329

#### Repro Steps

- https://qaweb360plus.360awareqa.com/aware/projects/project/18338/notes

- [QA login redacted]

Steps to Reproduce:

- Navigate to Project > Notes.

- Create a new Operational Log or edit an existing one.

- Switch to the  Log  tab.

- Create a new Log Entry and attach Collects.

- Enter text in the  Media Description  field (e.g., "new").

- Save the Log Entry and Operational Log.

- Open the saved Log Entry's  Revisions  dialog.

- Check the Media Description field.

Actual Result: The Media Description field is empty in the Revisions dialog, even though the Log Entry was saved with a Media Description.

Expected Result: The Revisions dialog should display the saved Media Description for the selected Log Entry revision, consistent with the content entered when creating or editing the Log Entry.

https://qaweb360plus.360awareqa.com/aware/projects/project/18338/notes

Ảnh nguồn 2

### 163334 Operational Log > Revisions Dialog > UI Layout Breaks and Revision List Is Not Fully Displayed After Multiple Edits

Loại Bug   |   Trạng thái Resolved   |   Module Revisions

Mở work item 163334

#### Repro Steps

- https://qaweb360plus.360awareqa.com/aware/projects/project/18338/notes

- [QA login redacted]

Steps to Reproduce:

- Navigate to Project > Notes > Operational Log.

- Open an existing Operational Log.

- Edit a Log Entry multiple times and save each change to generate multiple revisions.

- Open the  Revisions  dialog.

- Check the Versions list and dialog layout.

Actual Result:

- The Revisions dialog layout breaks when there are many revisions (e.g., 12 versions).

- The Versions list extends beyond the available dialog height, and some revisions are not visible or accessible.

- The dialog does not provide proper scrolling to access all revisions.

Expected Result:

- The Revisions dialog should maintain a consistent layout regardless of the number of revisions.

- All revisions should remain accessible through scrolling within the Versions list.

- The Versions list should scroll independently without affecting the rest of the dialog layout.

https://qaweb360plus.360awareqa.com/aware/projects/project/18338/notes

Ảnh nguồn 2

### 163359 Rules > Note Submitted > Creating an Operational Log Triggers a Note Submitted Alert

Loại Bug   |   Trạng thái Closed   |   Module Rules and Alerts

Mở work item 163359

#### Repro Steps

Steps to Reproduce:

- Navigate to Project > Rules.

- Create or enable a rule with the trigger  Note Submitted  and an alert action.

- Navigate to Project > Notes.

- Create a new  Operational Log .

- Enter the required information and click Save.

- Check the generated alerts.

Actual Result:

- No alert is sent to the recipient

Expected Result:

- Creating an Operational Log triggers the  Note Submitted  rule and generates an alert.

Work item tham chiếu: 162320

### 163365 Alert Details > Address Displays Incorrect Location Instead of Device's Current Location

Loại Bug   |   Trạng thái Active   |   Module Rules and Alerts

Mở work item 163365

#### Repro Steps

Environment:   https://qaworkspace.360awaredev.com

Affected Alert:   https://qaworkspace.360awaredev.com/aware/alerts/37427411/1035932

Steps to Reproduce:

- Navigate to Alerts.

- Open the affected Alert.

- Check the device's location on the map (currently in the USA).

- Compare the location with the Address displayed in Alert Details.

Actual Result:

- The Address still displays  48 Bạch Đằng, Vietnam , although the device is located in the USA.

Expected Result:

- The Address should display the correct location associated with the Alert (USA), matching the applicable device location coordinates.

https://qaworkspace.360awaredev.com

https://qaworkspace.360awaredev.com/aware/alerts/37427411/1035932

Ảnh nguồn 3

### 163073 Operational Log → Filters > Date and date-range filtering controls are missing

Loại Bug   |   Trạng thái Closed   |   Module Search and Filters

Mở work item 163073

#### Repro Steps

https://anna360v21103.360awareqa.com/aware/projects/project/7934/notes

[QA login redacted]

Steps to Reproduce

- Open an Operational Log → Log.

- Click Filter operational log.

- Review the available controls.

Actual Result

Creator and Has Media controls are available. No date or date-range control is present.

Expected Result

Users can filter entries by a specific date or date range

https://anna360v21103.360awareqa.com/aware/projects/project/7934/notes

Ảnh nguồn 2

### 163080 Operational Log → Filters → Has Media > Audio filter includes an entry without media

Loại Bug   |   Trạng thái Closed   |   Module Search and Filters

Mở work item 163080

#### Repro Steps

https://anna360v21103.360awareqa.com/aware/projects/project/7934/notes

[QA login redacted]

Test Record:   QA6000-R2-20261016-1155 No Warrant

Steps to Reproduce

- Open the test log → Log.

- Confirm that entry  QA6000 R2 BETA  has no attached or linked Collects.

- Open Filters → select Audio.

- Wait for filtering to finish.

Actual Result

The entry without media remains visible while Audio is selected.

Expected Result

Selecting Audio excludes entries without Audio media.

https://anna360v21103.360awareqa.com/aware/projects/project/7934/notes

Ảnh nguồn 2

### 163108 Project > Notes > Operational Log Has Media filter is missing without-media option

Loại Bug   |   Trạng thái Closed   |   Module Search and Filters

Mở work item 163108

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/projects/project/15655/notes

[QA login redacted]

Steps  to  reproduce

- Open  the  synthetic  Operational  Log  >  Log.

- Open  Filter  operational  log.

- Expand  Has  Media.

- Inspect choices and try to filter entries without attached media.

Expected  result

The  filter  supports  entries  with  media  and  entries  without  media.

Actual  result

Only  All,  Audio,  Image  and  Video  are  available.  No  without-media  option  exists.

https://qaweb360plus.360awareqa.com/aware/projects/project/15655/notes

### 163277 Project > Notes > New Operational Log > Filter Is Missing Clear Buttons and Applied Filter Count

Loại Bug   |   Trạng thái Closed   |   Module Search and Filters

Mở work item 163277

#### Repro Steps

Environment:

- URL:  https://qaweb360plus.360awareqa.com/aware/projects/project/18338/notes

- [QA login redacted]

Steps to Reproduce:

- Navigate to Project > Notes.

- Click  New Operational Log .

- Open the  Log  tab.

- Click the  Filter  icon.

- Apply filters for Creator, Date Range, and Media Type.

- Observe the Filter panel and compare it with the existing Collects filter UI.

Actual Result:

- The Filter panel does not display the applied filter count next to the Filter icon.

- Individual filter sections are missing  Clear  buttons.

- Users cannot clear individual filter selections directly.

Expected Result:

- Display the applied filter count next to the Filter icon, consistent with the existing filter UI.

- Provide a  Clear  button for each applicable filter section to reset its selection independently.

- Keep the existing  Clear All  action to reset all applied filters.

- Update the applied filter count dynamically when filters are added or removed.

https://qaweb360plus.360awareqa.com/aware/projects/project/18338/notes

Ảnh nguồn 2

Work item tham chiếu: 162320

### 163278 Project > Notes > Insert Collect > Filters Do Not Apply in Collect Selection

Loại Bug   |   Trạng thái Closed   |   Module Search and Filters

Mở work item 163278

#### Repro Steps

https://360trainingq3.360awareqa.com/aware/projects/project/17678/notes

Steps to Reproduce:

- Open Project > Notes > Create/Edit Standard Note or Operational Log.

- Select Insert Collect > Add from Collect.

- Open Filter and select filter (e.g., Audio).

- Check the displayed Collects.

Actual Result: Filters are not applied. The Collect Selection dialog continues to display all Collects regardless of the selected filter.

Expected Result: Only Collects matching the selected filters should be displayed.

https://360trainingq3.360awareqa.com/aware/projects/project/17678/notes

Ảnh nguồn 2

Work item tham chiếu: 162320

### 163282 Project > Notes > Operational Log > Add from Collects > Device Filter Displays Devices Outside the Current Project

Loại Bug   |   Trạng thái Resolved   |   Module Search and Filters

Mở work item 163282

#### Repro Steps

Steps to Reproduce:

- Navigate to Project > Notes.

- Create or edit an Operational Log.

- Open the  Log  tab and click  Add Log Entry .

- Click  Add from Collects .

- Open the  Filter  panel.

- Expand the  Device Select  dropdown.

- Check the available devices.

Actual Result: The Device Select dropdown displays devices from the workspace, including devices that do not belong to the current project.

Expected Result: The Device Select dropdown should only display devices belonging to the current project. Devices outside the current project should not be available for selection.

Ảnh nguồn 1

Work item tham chiếu: 162320

### 163312 Project > Notes > Operational Log > Log Tab > Filter Panel Typography and Clear Button Layout Issues

Loại Bug   |   Trạng thái Active   |   Module Search and Filters

Mở work item 163312

#### Repro Steps

https://qaweb360plus.360awareqa.com/aware/projects/project/17948/notes

[QA login redacted]

Steps to Reproduce:

- Navigate to Project > Notes.

- Open an existing Operational Log in Edit mode.

- Switch to the  Log  tab.

- Click the  Filter  icon to open the filter panel.

- Apply filters for Creator, Date Range, and Media Type.

- Observe the filter labels and Clear buttons.

Actual Result:

- The filter panel labels, including  Creator ,  Date Range , and  Media Type , use a smaller font size (12px) than the table headers (14px).

- The  Clear  buttons wrap to the next line when filters are applied, causing inconsistent spacing and alignment.

Expected Result:

- Filter panel labels should use the appropriate typography (14px), consistent with the UI design.

- Each  Clear  button should remain on the same line as its corresponding filter label, without wrapping, consistent with the existing filter design.

https://qaweb360plus.360awareqa.com/aware/projects/project/17948/notes

Ảnh nguồn 2

Ảnh nguồn 3

### 163317 Project > Notes > Operational Log > Log Tab > Media Type Filter Does Not Include VideoStream and AudioStream Collects

Loại Bug   |   Trạng thái Closed   |   Module Search and Filters

Mở work item 163317

#### Repro Steps

https://360trainingq3.360awareqa.com/aware/projects/project/17678/notes

[QA login redacted]

Bug Title

Operational Log > Log Tab > Media Type Filter Does Not Include VideoStream and AudioStream Collects

Steps to Reproduce:

- Navigate to Project > Notes.

- Create or edit an Operational Log.

- Open the  Log  tab.

- Open  Filters .

- Select  Video  under Media Type.

- Check the filtered results.

- Repeat with  Audio .

Actual Result:

- Video:  The filter does not return all applicable items containing VideoStream collects.

- Audio:  The filter does not return all applicable items containing AudioStream collects.

- Some matching Operational Log entries are missing from the filtered results.

Expected Result: The Media Type filter should include all applicable collect types, consistent with the Project Info filtering behavior:

- Video:  Display Operational Log entries containing Video or VideoStream collects.

- Audio:  Display Operational Log entries containing Audio or AudioStream collects.

- Entries containing multiple collect types should be included if at least one collect matches the selected media type.

https://360trainingq3.360awareqa.com/aware/projects/project/17678/notes

Ảnh nguồn 2

Work item tham chiếu: 162320

### 163322 Project > Notes > Operational Log > Log Tab > Remove Blue Focus Border from Search Field

Loại Bug   |   Trạng thái Resolved   |   Module Search and Filters

Mở work item 163322

#### Repro Steps

- https://qaweb360plus.360awareqa.com/aware/projects/project/18338/notes

- [QA login redacted]

Steps to Reproduce:

- Navigate to Project > Notes.

- Create a new Operational Log or open an existing one.

- Switch to the  Log  tab.

- Click the  Search by note  field.

- Observe the field border.

Actual Result: A blue focus border appears around the Search field when clicked, which is inconsistent with the expected UI design.

Expected Result: The Search field should not display the blue focus border when clicked. Its appearance should remain consistent with the approved UI design.

https://qaweb360plus.360awareqa.com/aware/projects/project/18338/notes

Ảnh nguồn 2

Work item tham chiếu: 162320

### 163323 Project > Notes > Operational Log > Log Tab > Filter Applied Button Does Not Use the Configured Accent Color

Loại Bug   |   Trạng thái Active   |   Module Search and Filters

Mở work item 163323

#### Repro Steps

https://360trainingq3.360awareqa.com/aware/projects/project/17678/notes

[QA login redacted]

Steps to Reproduce:

- Navigate to Project > Notes.

- Create or edit an Operational Log.

- Open the  Log  tab.

- Open  Filters .

- Apply a filter, such as Media Type > Audio.

- Check the  "1 filter applied"  button.

Actual Result: The Filter Applied button displays a blue icon and text instead of using the configured accent color.

Expected Result: The Filter Applied button should use the configured workspace accent color for its icon and text, consistent with the application's UI theme.

https://360trainingq3.360awareqa.com/aware/projects/project/17678/notes

Ảnh nguồn 2

### 163327 Project > Notes > Operational Log > Date Range Picker Does Not Open When Clicking the Input Field

Loại Bug   |   Trạng thái Resolved   |   Module Search and Filters

Mở work item 163327

#### Repro Steps

https://360trainingq3.360awareqa.com/aware/projects/project/17678/notes

[QA login redacted]

Steps to Reproduce:

- Navigate to Project > Notes.

- Create or edit an Operational Log.

- Open the  Log  tab.

- Open  Filters .

- Click anywhere inside the  Date Range  input field, excluding the calendar icon.

Actual Result: The date picker does not open when clicking the Date Range input field. It only opens when clicking the calendar icon.

Expected Result: The date picker should open when clicking anywhere inside the Date Range input field, including the calendar icon.

https://360trainingq3.360awareqa.com/aware/projects/project/17678/notes

Ảnh nguồn 2

### 162942 Project Note → Create/Edit Note > Missing Top Spacing Above the Create/Edit Note Text

Loại Bug   |   Trạng thái Closed   |   Module UI and UX

Mở work item 162942

#### Repro Steps

Steps to Reproduce:

- Navigate to  Project → Note .

- Click  Create Note  or  Edit Note .

- Observe the spacing above the  Create/Edit Note  text.

Actual Result:

There is insufficient spacing above the Create/Edit Note text.

Expected Result:

Appropriate top spacing should be added above the Create/Edit Note text to ensure consistent UI layout.

https://thu123.360awareqa.com/aware/projects/project/18042/notes

[QA login redacted]

https://thu123.360awareqa.com/aware/projects/project/18042/notes

Ảnh nguồn 2

## Story Mobile liên quan

### 162328 PLUS-6000 R5.0 Projects > [Project] > Notes > Operational Log

Loại User Story   |   Trạng thái Active   |   Module Create and Edit Operational Log

Mở work item 162328

#### Description

As an operational user I can create, collaborate on, and review structured operational logs, so that teams can maintain a complete, time-stamped record of actions, observations, decisions, and media.

Applicable to: Plus, Track, Collect, Protect and AFP

Work item tham chiếu: 162324, 162326, 162327, 162320

## Danh mục trạng thái tại thời điểm thu thập

| Loại | Trạng thái | Số lượng |
| --- | --- | --- |
| Bug | Active | 6 |
| Bug | Closed | 32 |
| Bug | New | 2 |
| Bug | Resolved | 21 |
| Task | Closed | 4 |
| Task | Resolved | 3 |

## Source link destinations

- /360%20Aware%20Web%20Project/_workitems/edit/1/
- /360%20Aware%20Web%20Project/_workitems/edit/2/
- https://360trainingq3.360awareqa.com/aware/projects/project/17678/notes
- https://anna360v21103.360awareqa.com/aware/projects/project/7934/notes
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/028db25c-970c-41ee-baba-79356a5e6013?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/0d9134c2-b10e-4d18-a08a-6b9a259e93a3?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/12d5fd3c-043e-4e92-998d-8929deb15b3e?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/1758d7fe-aa9a-4501-9d53-d55c47bd78d3?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/182b44b5-dd1a-471d-91cb-53eb37c8ba07?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/1cbc6fc6-4b20-4811-af7a-afa92da23ee5?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/24f0be6f-ea84-4c95-9819-5c432f16229c?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/293bb93d-973f-4425-9935-c07830e1e97f?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/2e4f94e6-643c-4a53-8a43-6285722b86f4?fileName=Build875_N1_whitespace_title.jpg
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/31470a93-b95f-4a83-9044-27d57c08caad?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/32cc1abe-0fda-4554-af73-3836567613ea?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/344704a0-55d2-48bc-8fdc-a5a8aa1732fb?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/34a87504-e88d-4bea-babd-735607d9288f?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/35ca4bb1-b921-4dc8-93cb-4e44c4c830b6?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/3dd9588e-62f2-48c1-b582-698002b7f099?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/3f61d203-40fa-457f-89c5-a4ec52214496?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/5367d4ce-1068-4909-af26-20220971923b?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/53a6d300-34d3-420e-a83a-61759ee52d26?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/556c9907-9f6b-4c3d-a51f-42c1c615e8ac?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/56086b99-0b8e-4fee-a7e6-7f28c355398e?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/5d588402-22b1-46e9-9264-f99f68a3bab7?fileName=Recording%202026-10-21%20092219.gif
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/649a9b87-89e7-4d70-9a6a-727a98a55e53?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/65481ff5-11e9-468c-ba74-1b6b96c035e2?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/6a5e5530-c42f-4c21-a97d-9c856243ad34?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/6d23a437-9d49-4dd6-b9d8-72c9b2eb5dd2?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/6fd48c56-ec2b-4cfa-8e0e-02bddc504cde?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/758af602-3603-4728-98c7-36d27ad96eaa?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/783b6ff8-154a-42e3-9043-360c5f727395?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/7c0ff76b-49d9-42b2-8fcb-5563ae74ec7d?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/7d889b5a-293e-49b1-a06d-e86062fe54ef?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/7d8a67a0-8f4e-4616-8902-2fe36b7d1026?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/80481405-0f2a-4d9d-86bf-47028ef20f83?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/81cb2f13-1735-434d-aae4-068a862b2eb7?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/8be1ef19-ec8c-4411-a2f2-20654d056a6c?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/8cb3f8c3-fbdf-4966-b1a7-0b021ede58eb?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/901aa7fb-a2bc-435e-858e-8b5450be86d8?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/907d077c-e970-4d48-8de3-be80377b0a75?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/9a2e770f-de77-4641-b295-3d0498f8bcce?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/a03ed2bb-7852-41a6-b7be-5bfa479a5a14?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/a3ad3eae-4791-4105-b714-a81462af1f6b?fileName=NEW2_delete_no_confirm_paginator_count.jpg
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/a7ffd3b8-9819-414d-b540-3bb26716452c?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/a81ff7b9-59cf-4046-b7bc-55e2c52643a4?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/aa5d82fe-3e26-4e2e-a985-f8992ffac64e?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/ae841be5-90fb-4056-87de-7b97c1153a59?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/b3f019c1-784e-4ce3-97ca-496f275567d5?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/b80ffdf5-0a81-45c1-af03-9eb42d297380?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/bfd3141e-b81e-41c5-8117-b7275d6faf41?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/c1e5e692-3184-4860-96b8-d76cfef838d7?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/c4774465-09c8-4c82-89ec-b09c904a14cf?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/c9ced03d-1807-48d5-9435-8ba2d8e42574?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/ca9d9d8f-477d-4438-8cc3-e471256b9674?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/d35a617c-f3bd-4bfe-9244-fde07814b011?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/d9149599-2c45-4733-a454-9c29fdf27f06?fileName=NEW1_whitespace_title_generic_error.jpg
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/ddb16165-aeef-429a-b6af-c6067a00280e?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/deb79549-e858-46a6-ba04-2ee89834d1a7?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/e45a4a55-81e6-4ebd-b86c-1092ece1c452?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/e81491fa-02c6-410a-8f31-8056664bb7f6?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/e9c6a6d5-95eb-43fe-a45f-5b55144559f5?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/f711aaf8-4e8c-4755-a11a-8935b94732f4?fileName=image.png
- https://appvity.visualstudio.com/0243404a-c1e5-44d5-ab0a-0746dd029559/_apis/wit/attachments/fc2ca86c-eb6e-417c-b669-d8cd100cdc4a?fileName=image.png
- https://appvity.visualstudio.com/360%20Aware%20Mobile%20Project/_workitems/edit/162328
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/1/
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162320
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162321
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162322
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162323
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162434
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162435
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162661
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162664
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/162942
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/163069
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/163070
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/163071
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/163073
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/163074
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/163080
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/163081
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/163104
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/163105
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/163106
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/163107
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/163108
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/163109
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/163110
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/163111
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/163129
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/163167
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/163168
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/163219
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/163220
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/163222
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/163232
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/163250
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/163274
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/163275
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/163276
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/163277
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/163278
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/163281
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/163282
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/163283
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/163284
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/163285
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/163287
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/163288
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/163296
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/163304
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/163306
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/163307
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/163309
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/163310
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/163312
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/163314
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/163316
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/163317
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/163320
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/163321
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/163322
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/163323
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/163327
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/163329
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/163331
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/163333
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/163334
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/163336
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/163337
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/163343
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/163344
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/163359
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/163365
- https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/2/
- https://qaweb360plus.360awareqa.com/aware/projects/project/15655/notes
- https://qaweb360plus.360awareqa.com/aware/projects/project/17948/notes
- https://qaweb360plus.360awareqa.com/aware/projects/project/18338/notes
- https://qaworkspace.360awaredev.com
- https://qaworkspace.360awaredev.com/aware/alerts/37427411/1035932
- https://thu123.360awareqa.com/aware/projects/project/18042/notes
- https://www.figma.com/design/kRKdMmIaBhAVcH9WVmFQFj/PLUS-6000-R5.0-Projects-%3e--Project--%3e-Notes-%3e-Operational-Log?node-id=1-2&t=7NXUyT1z1SWLzWYa-1
