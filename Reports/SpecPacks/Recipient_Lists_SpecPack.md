# Spec Pack: Workspace Settings > Customize > Recipient Lists

> Template v2. Không ghi mật khẩu, token, cookie, response link, địa chỉ IP hay email/số điện thoại thật của người dùng. Email/số điện thoại trong pack là giá trị test `ai_qa_test_rl*@example.com` và `+1 202 555 0123`, chỉ nằm trong dòng local hoặc list `AI_QA_TEST_` đã xóa; không gửi gì.

| Field | Value |
|---|---|
| Owner | Claude (QA) |
| Reviewer | Vu Nguyen |
| Date | 2026-12-01 |
| Build (Avatar > About) | 5.0.0.1250 (đọc 2026-12-01 trước khi probe, ghi trong `Workspace\QA_Build_Version.md`) |
| Environment | QA https://qaweb360plus.360awareqa.com/ (shared). Vòng 2 dùng thêm workspace trống https://vublankv40.360awareqa.com/ (build 1250, đã đăng nhập sẵn; chỉ tạo và xóa `AI_QA_TEST_`, trả về rỗng). Mọi Save là record `AI_QA_TEST_` do chính run này tạo và xóa (rule test-data-safety); giá trị đọc trên QA là "team-set", factory default lấy từ workspace trống (xem K5) |
| Account / role used | Tài khoản QA mặc định, workspace admin (Audit ghi "workspace admin views a page") |
| Related ADO items | Story 162082 (PLUS-5884); Task 162083 (List), 162084 (Create/Edit), 162085 (Mockup), 162090 / 162091 (BE twins), 162821 (REST API); Bug con 162269, 162273, 162274, 162275, 162276, 162280, 162285, 162286, 162356, 162359, 162944; bug liên quan 162287, 162484, 162647, 162799, 162920, 162929, 162950, 163164, 163818 |
| Status | Draft vòng 2 (2026-12-01), chờ Vu Nguyen review. Vòng 2: Draft Event dùng list, Edit Name/Description, nhiều Smartphone, Copy suffix, Smart Search/Home, workspace trống (empty state, mặc định). Vòng 3: tên 500 ký tự, đổi tên/Deactivate list đang được Template dùng, AD Group, Role picker. Vòng 4 (user cho phép gửi và tải file): Export 3 định dạng, Include Header, gửi thật Send Now và Schedule, Audit Event |
| Suggested ID prefix | TC-RECIP- |
| Attached files | Không (ảnh chỉ trong phiên). Figma PLUS-5884 được link trong ADO nhưng chưa export vào workspace (design clarification, không phải rule) |

Tag: `[UI 1250]` đã thấy trên build 1250 · `[REQ ADO nnn]` có trong ADO · `[GUESS]` suy đoán cần BA · `[UI old]` ghi nhận cũ chưa kiểm lại.
Trạng thái bug lấy từ index ADO lần sync gần nhất (task REST API refresh batch 168, 2026-11-06); **đọc lại live trước khi loại trừ, báo bug hoặc retest**.

## 0. Scope
- Màn Settings > Customize > Recipient Lists: list, filter, export, favorite, dialog New/Edit/Copy (2 bước Info, Recipients), Activate/Deactivate, Delete, và mọi surface dùng Recipient List (Broadcast Event, Broadcast Template, Favorites/Smart Search, Audit, REST API).
- Standing exclusions (user rule 2026-12-01): chỉ 360 Plus; story ghi "Applicable to Plus, Track, Collect, Protect and AFP" nhưng Track/Collect/Protect/AFP là `OUT OF SCOPE (user rule 2026-12-01)`; Emitter/Receiver/Sensor Kit và UI fr/ar (bug 162280, 162286 chỉ ghi để biết) cũng `OUT OF SCOPE`.
- Ngoài phạm vi: gửi Broadcast thật, nội dung file export (xem 2B, cần cho phép tải), kiểm tra hợp lệ số điện thoại theo quốc gia (thuộc pack Phone Numbers).

## 1. Requirement baseline
| ID | Statement | Source | Tag |
|---|---|---|---|
| R1 | Workspace Admin tạo và quản lý Recipient List: nhóm người nhận dùng lại cho Event và workflow khác | ADO 162082 | [REQ ADO 162082] |
| R2 | List cho phép: xem, favorite/unfavorite, lọc theo Created Date, tìm theo Name (keyword), export, tạo mới, sửa, xóa nếu không được dùng nơi khác, Active/Inactive, chọn dòng để sửa | ADO 162083, 162090 | [REQ ADO 162083] |
| R3 | Toolbar: More Actions (Favorite/Unfavorite), Filter. Header: Export khi không chọn dòng (CSV, Excel, JSON, theo search và filter hiện tại); khi chọn 1 dòng: Copy (mở bản copy như draft, thêm "Copy of" trước tên, giống Note Template copy), Edit, Delete (mở confirm) | ADO 162083 | [REQ ADO 162083] |
| R4 | Cột: Name, Description (mục đích), Status (Active/Inactive), Created (ngày tạo), Actions (Deactivate/Activate, hoặc Delete) | ADO 162083 | [REQ ADO 162083] |
| R5 | Dialog "New Recipient List" / "Edit Recipient List", stepper Info -> Recipients | ADO 162084 | [REQ ADO 162084] |
| R6 | Info: "Recipient List Name*" (placeholder), tên trùng trong cùng workspace hiện helper "The Recipient List Name is already in use."; "Description" tùy chọn | ADO 162084, bug 162269 | [REQ ADO 162084] |
| R7 | Recipients: "Add recipients - Search and add users, AD groups, security roles, mobile numbers, or email addresses". Trường User or AD Group, Security Role (mọi user thuộc role tại thời điểm tạo broadcast), Mobile Number (SMS trực tiếp), Email Address (email trực tiếp), Smartphone (smartphone active) | ADO 162084 | [REQ ADO 162084] |
| R8 | "Include all workspace users" và "Include all workspace smartphones": mặc định Off; bật thì thêm dòng "All Workspace Users/Smartphones", tắt thì bỏ dòng. User/AD Group và Security Role chỉ bật khi "Include all workspace users" tắt; Smartphone chỉ bật khi "Include all workspace devices" tắt | ADO 162084 | [REQ ADO 162084] |
| R9 | Bảng đã chọn: checkbox, Name, Type (User, Smartphone, AD Group, Security Role, Mobile Number, Email Address), Contact/Identifier, Count (số recipient mà dòng đại diện), Quick Actions (Remove); nút Remove Selected | ADO 162084 | [REQ ADO 162084] |
| R10 | Cancel đóng không lưu; Back hiện khi không ở bước đầu; Next hiện khi không ở bước cuối; Save hiện ở bước cuối ("Saves the template" là copy-paste của task Template) | ADO 162084 | [REQ ADO 162084] |
| R11 | Màn này "rất giống" recipient list trong Broadcast Template và Broadcast | ADO 162085 | [REQ ADO 162085] |
| R12 | REST API `SERecipientListTemplates`: GetList (header search, status Active/Inactive, StartDate/EndDate, OrderBy, Skip/Top), ExportList (csv/xlsx/json; $select name, description, status, created; cùng search/status/date/order với GetList), Create (name, description, active), PATCH (không đổi identity/recipient), DELETE (xóa dây chuyền group và recipient), CopyTemplate (copy metadata, status, group, recipient; tên "Copy of {name} (1), (2)..."), AddRecipients/RemoveRecipients (groupType All Workspace Users, All Devices, User, AD Group, Security Role~Custom/Standard~Team/Project/Site/Subsite, Phone, Email, Device), GetRecipientList; quyền Organization Admin; `ExistsData` kiểm tra tên trùng | ADO 162821 (file đính kèm), 163164 | [REQ ADO 162821] |
| R13 | Bug-derived: bỏ tick Include all users/smartphones lưu được không lỗi API (162274); list mới xuất hiện ngay sau Save, không cần F5 (162356); dropdown Recipient List của Template chọn được khi đã chọn All Smartphones và All Users, là multi-select (162287, 162484); đổi tên/icon Favorites/Recently Visited đúng "Recipient Lists" (162275) | ADO bug | [REQ ADO bug] |

## 2. UI inventory
Nguồn: DOM + i18n `settings/customize/recipient-lists/en.json` (đọc tĩnh) trên build 1250. Dialog dùng lại component của Broadcast ("settings-broadcast-event-*"), xem R11.

| ID | Control (label) | Type | data-testid | Default state | Visible / enabled when | Tag |
|---|---|---|---|---|---|---|
| U1 | Breadcrumb Workspace Settings > Customize > Recipient Lists | breadcrumb | `breadcrumbs-item-2` | | luôn | [UI 1250] |
| U2 | Search by name | text input | `workspace-settings-recipient-list-search-input` | rỗng | luôn; tìm theo Name, không phân biệt hoa thường, bỏ khoảng trắng đầu/cuối | [UI 1250] |
| U3 | More Actions (menu "Favorite") | button | `main-layout-quick-actions-button`, `main-layout-toggle-favorite-button` | | luôn; nhãn đổi Favorite/Unfavorite | [UI 1250] |
| U4 | Filter (panel "Filters", nhóm "Created", Start date / End date, nút Clear) | button + panel | `main-layout-filter-button`, `date-filter-range-start-input`, `date-filter-range-end-input`, `end-panel` | ô trống | định dạng nhập yyyy/MM/dd; có badge "Created (1)" khi lọc | [UI 1250] |
| U5 | Export (menu CSV, Excel, JSON) | button + menu | (không có testid) aria-label "Export" | | chỉ khi không chọn dòng; xám khi 0 kết quả | [UI 1250] |
| U6 | New Recipient List (+) | button | `recipient-list-new-button` | | luôn | [UI 1250] |
| U7 | Show/Hide Columns (Select All, Name, Description, Status, Created, Cancel, OK) | button + menu | `menu-columns-open-button` | | luôn | [UI 1250] |
| U8 | Bảng: checkbox header (chọn dòng trang hiện tại), cột Name, Description, Status (chip Active xanh / Inactive vàng), Created (yyyy/MM/dd), Quick Actions (...) | table | `recipient-list-id-cell`, `recipient-list-dynamic-column-cell`, `column-table-base-text`, `column-table-base-status`, `recipient-list-indicators-cell` | không có chỉ báo sort khi chưa chọn cột | click vào ô Name mở Edit | [UI 1250] |
| U9 | Header khi chọn đúng 1 dòng: Edit Recipient List, Copy Recipient List, Deactivate/Activate, Delete | buttons | (header) | ẩn | 1 dòng; chọn 2 dòng: không còn action nào, Export cũng ẩn | [UI 1250] |
| U10 | Quick Actions mỗi dòng: Edit Recipient List, Copy Recipient List, Deactivate (Activate nếu Inactive), Delete Recipient List | menu | `recipient-list-edit-button`, `recipient-list-copy-button`, `recipient-list-delete-button` | | mỗi dòng | [UI 1250] |
| U11 | Paginator Items per page 5, 10, 25, 50, 100, 250, First/Prev/Next/Last, "1 - 25 of 30" | paginator | `recipient-list-paginator`, `paginator-page-size`, `paginator-range` | 10 trên workspace trống (factory); 25 trên QA là team-set | luôn | [UI 1250] |
| U12 | Empty state "No results found / Try adjusting your search or filter options to find what you're looking for. / Clear Filters" | state | `workspace-settings-recipient-list-toolbar-no-value` | | search/filter không có kết quả | [UI 1250] |
| U13 | Empty state không có list nào: icon, "No recipient lists", "Get started by creating a new recipient list.", nút "+ New Recipient List"; ô Search bị tắt, Export tắt, "0 of 0" | state | `workspace-settings-recipient-list-toolbar-no-value` | | workspace chưa có list (đọc trên workspace trống) | [UI 1250] |
| U14 | Dialog title "New Recipient List" / "Edit Recipient List" | dialog | `settings-broadcast-event-dialog-title` | | | [UI 1250] |
| U15 | Stepper Info, Recipients | stepper | `settings-broadcast-event-dialog-stepper` | | | [UI 1250] |
| U16 | Recipient List Name* | text input (không maxlength, không placeholder text) | `workspace-settings-export-templates-dialog-name-input` | rỗng, required | | [UI 1250] |
| U17 | Description | textarea (không maxlength) | `workspace-settings-export-templates-dialog-description-textarea` | rỗng | tùy chọn | [UI 1250] |
| U18 | Cancel / Next (bước 1) | buttons | `settings-broadcast-event-dialog-cancel-button`, `-next-button` | Next disabled khi Name rỗng hoặc trùng | | [UI 1250] |
| U19 | Add recipients (card) | section | `settings-broadcast-event-dialog-recipients-add-card` | | bước 2 | [UI 1250] |
| U20 | User or AD Group | combobox search (autocomplete) | (không testid) | rỗng | tắt khi Include all users bật | [UI 1250] |
| U21 | Security Role | combobox search | `settings-broadcast-event-security-role-search-input` | rỗng | tắt khi Include all users bật; liệt kê 20 role (xem Q13) | [UI 1250] |
| U22 | Smartphone | combobox search | `settings-broadcast-event-smartphone-search-input` | rỗng | tắt khi Include all smartphones bật; liệt kê 100 mục đầu | [UI 1250] |
| U23 | Mobile Number (mã quốc gia "+1" + ô "Phone number", maxlength 48) | select + input | (aria-label "Phone number") | +1 | commit bằng Tab; số sai hiện "Warning - Invalid mobile number." | [UI 1250] |
| U24 | Email Address | input type search | `settings-broadcast-event-dialog-recipients-email-input` | rỗng | commit bằng Enter; sai hiện "Invalid email address." | [UI 1250] |
| U25 | Include all workspace users (+ info "Includes all current workspace users when the broadcast is created. Individual users, AD groups, and security roles are already included.") | checkbox | `settings-broadcast-event-dialog-recipients-include-all-checkbox` | Off | | [UI 1250] |
| U26 | Include all workspace smartphones (+ info "...Smartphones are already included.") | checkbox | `...-include-all-smartphones-checkbox` | Off | | [UI 1250] |
| U27 | Bảng đã chọn (Name, Type, Contact / Identifier, Count, Quick Actions "Remove"), phân trang 10 | table | `settings-broadcast-event-dialog-recipients-table`, `broadcast-event-dialog-*-cell` | "No selected recipients" | | [UI 1250] |
| U28 | "N selected recipients" + Remove selected | button | `settings-broadcast-event-dialog-recipients-remove-selected-button` | ẩn | khi tick dòng | [UI 1250] |
| U29 | Cancel / Back / Save (bước 2) | buttons | `...-recipients-cancel-button`, `-back-button`, `-save-button` | Save disabled khi chưa có recipient, hoặc khi mở Edit chưa đổi gì | | [UI 1250] |
| U30 | Confirm "Make Inactive?" / "Make Active?" (Cancel, Make Inactive/Make Active) | dialog | `confirm-cancel-button`, `confirm-confirm-button` | | | [UI 1250] |
| U31 | Confirm "Delete selected recipient list <name>?" (Cancel, Delete) | dialog | `confirm-confirm-button` | | | [UI 1250] |

## 2B. Impacted areas (rule impacted-areas, bundle scan bước 5b)
Bundle scan (đọc tĩnh 1200 chunk `.js`): chunk `customize-recipient-list` và `customize-recipient-dialog` (màn này), `ts-broadcast-event-recipients` + `ts-broadcast-event-template-recipients` + `ts-broadcast-event-security-role/smartphone` (component recipients dùng chung Event và Template, có xử lý groupType "Recipient List"), `broadcast-event-dialog` và `broadcast-event-template-dialog` (Create Event và Template), `broadcast-event-review-step`, `app-customize` (card Customize), `ts-show-favorites`/`ts-show-recently-visited`/`ts-smart-search`, `ts-breadcrumb(s)`. Các chunk `kmi-user-recipients-picker` và `app-reports-subscription-info` chỉ khớp class CSS `recipient-list` (không phải tính năng này); Reports Subscription không dùng Recipient List theo scan.

| ID | Surface | Cái gì hiện / dùng | Probe status (build 1250) | Bug liên quan | Nhóm test case |
|---|---|---|---|---|---|
| S1 | Settings > Customize (card "Recipient Lists") | Card dẫn vào màn | PROBED: link `workspace-settings-customize-customize-recipient-lists-link` mở màn | | G1 |
| S2 | Màn list (search, filter Created, columns, sort, paging, chọn dòng, row click) | Xem U2-U13 | PROBED | 162273, 162276 (scrollbar Filter: NOT TESTED, chưa đo) | G2-G4 |
| S3 | Dialog New/Edit/Copy | Xem U14-U29 | PROBED (Create, Edit x2, Copy, lỗi Save) | 162269, 162274, 162356, 162359, 162944 | G5-G9 |
| S4 | Activate/Deactivate | Confirm, chip Status, picker | PROBED (đổi trạng thái thật, đọc lại) | | G10 |
| S5 | Delete (confirm, list đang được Template dùng) | Xem B30-B32 | PROBED (xóa thật, đọc Template sau đó) | | G11 |
| S6 | Favorites, Recently Visited, Smart Search | Thanh Favorites, Smart Search > Show Favorites, Smart Search Recently Visited và Home > Recently Visited đều ghi "Recipient Lists" (đường dẫn con "Workspace Settings > Recipient Lists", không có "Customize") | PROBED (Favorite rồi Unfavorite 2 lần, 13 bookmark trước/sau; toast "Favorite has been added") | 162275 | G12 |
| S7 | Broadcast Event > Create > Recipients (ô "Recipient List" multi-select checkbox) + Review + Draft | Chỉ list Active; dòng "Recipient List" Count = số recipient hiện tại; Review: Total Selected, Email/SMS/Push, Estimated Reach; Draft lưu tham chiếu list | PROBED với Draft thật: lưu Draft, mở lại, list đổi 4 -> 3 recipient thì Draft/Review đổi theo, list bị xóa thì "Unknown Recipient List" 0 và vẫn tới được "Send Broadcast Now" (đã KHÔNG bấm); History của Draft: 1 dòng "Draft Saved", breadcrumb "Event History". Vòng 4: Send Now và Schedule thật tới 1 người nhận được duyệt (B67-B69), dialog Follow-up (B68); chưa gửi Follow-up thật | 162799, 162920, 162929, 162647, 163818 | G13 |
| S8 | Settings > Templates > Broadcasts > Create/Edit > Recipients | Dòng list 1 hàng, Count; Review Total | PROBED với Save thật: Count theo list live, list bị xóa -> "Unknown Recipient List" | 162287, 162484, 163818 | G14 |
| S9 | Export CSV/Excel/JSON của list | Menu có 3 định dạng; file đọc từ bản sao cô lập | PROBED vòng 4 (user cho phép tải 2026-12-01): 3 định dạng x (không filter, search, filter Created + sort) x Include Header On/Off, xem B59-B66; chưa probe: tài khoản role hạn chế | 162273, 162285, 162286 (fr, out of scope) | G15 |
| S10 | Audit Logs > Record Management | Có dòng "View Page / Page: Recipient Lists"; KHÔNG có dòng Create/Edit/Delete Record cho Recipient List dù Template thì có (Create/Delete Record "Broadcast Template") | PROBED (đọc 100 dòng mới nhất sau 9 thao tác) | | G16 |
| S11 | Security Roles / quyền xem-sửa màn | Không thấy quyền riêng "Recipient Lists" trong bảng role | ANSWERED-CLAR 2026-12-02 (CLAR-001, user): chỉ workspace admin vào được Workspace Settings, user không phải admin không mở được màn này; không cần tài khoản role hạn chế. Test case: 1 case xác nhận theo CLAR-001 | | G17 |
| S12 | REST API SERecipientListTemplates | Xem R12 | NOT PROBED (rule browser-execution: không dùng REST thay UI; user cho phép gửi và tải file, không cho phép gọi API; chỉ đọc tài liệu ADO 162821). Bug 163164 (active -1 báo sai) để API test sau | 163164 | G18 |
| S13 | Home widgets / Dashboards / Activity / email / SMS / push | Chưa thấy chunk liên quan; nội dung gửi là của Broadcast | NOT PROBED: không có bằng chứng surface này dùng list ngoài Event/Template | | |
| S14 | Workspace type Track/Collect/Protect/AFP, Emitter/Receiver/Sensor Kit, fr/ar | | OUT OF SCOPE (user rule 2026-12-01) | 162280, 162286 | |

## 3. Behavior (hành động -> kết quả), build 1250
| ID | Action | Precondition | Result | Error / empty / loading | Req | Tag |
|---|---|---|---|---|---|---|
| B1 | Mở màn lần đầu trong phiên | QA, 29 list | Bảng 25 dòng, "1 - 25 of 29", thứ tự giống Created giảm dần nhưng KHÔNG có chỉ báo sort | | R2, R4 | [UI 1250] |
| B2 | Gõ "ai_qa_test_rl_spec" (chữ thường) vào Search | 1 list khớp | 1 dòng, không phân biệt hoa thường | | R2 | [UI 1250] |
| B3 | Search theo nội dung Description ("Spec pack probe") | list có description đó | 0 kết quả: chỉ tìm theo Name | "No results found" | R2 | [UI 1250] |
| B4 | Search "  Vu list  " (khoảng trắng 2 đầu) | | khớp "Vu List" | | R2 | [UI 1250] |
| B5 | Search "%" | | trả đủ 29 (không lọc): ký tự % bị bỏ qua hoặc coi là wildcard | | R2 | [UI 1250] (Q11) |
| B6 | Click header Name, Name, Status, Created, Description | | Mỗi cột sort asc rồi desc phía server toàn bộ list (không chỉ trang); không có trạng thái "none" sau khi đã sort; sort được nhớ sau reload | | R2 | [UI 1250] |
| B7 | Filter Created: nhập "12/01/2026" vào Start | | hiểu thành 2012/01/20; chỉ nhận yyyy/MM/dd; "2026/12/01"-"2026/12/01" cho 1 dòng, badge "Created (1)"; filter KHÔNG giữ sau reload | | R2 | [UI 1250] |
| B8 | Chọn 1 dòng | | Header chỉ còn Edit, Copy, Deactivate, Delete; Export ẩn | | R3 | [UI 1250] |
| B9 | Chọn 2 dòng | | không action nào (không bulk) | | R3 | [UI 1250] |
| B10 | Click ô Name của dòng | | mở dialog Edit Recipient List | | R2 | [UI 1250] |
| B11 | Bấm New: Name rỗng | | Next disabled | | R6 | [UI 1250] |
| B12 | Name "Vu list" / "vu list" / "Vu list " (trùng) | list "Vu List" tồn tại | Helper "The Recipient List Name is already in use." (đỏ, dưới ô), Next disabled; không phân biệt hoa thường, bỏ khoảng trắng cuối; helper chỉ hiện sau khi chạm/blur ô | | R6 | [UI 1250] |
| B13 | Name = 3 dấu cách | | Next ENABLED (không validate trim); Save -> POST 400, dialog đóng, không tạo record, không thông báo | Q2 | R6 | [UI 1250] |
| B14 | Name 500 ký tự | | Next enabled (chưa Save) | | R6 | [UI 1250] |
| B15 | Name 501 ký tự + 1 email, Save | | POST SERecipientListTemplates -> 400; dialog đóng NGAY, không thấy toast hay lỗi, list không đổi (29); API doc 163164 cho thấy giới hạn 500 | Q2, Q3 | R6 | [UI 1250] |
| B16 | Description 2000 ký tự | | nhập được, không giới hạn phía client | | R5 | [UI 1250] |
| B17 | Bước 2, chưa thêm recipient | | Save disabled, bảng "No selected recipients" | | R10 | [UI 1250] |
| B18 | Gõ "vu" vào User or AD Group | | Autocomplete có avatar + tên; kết quả gồm cả user không chứa "vu" trong tên (NPC #2, O'Connor): có thể khớp email | | R7 | [UI 1250] |
| B19 | Chọn user | | Dòng Type "User", Contact = email, Count 1; Save enabled | | R9 | [UI 1250] |
| B20 | Chọn smartphone | | Dòng Type "Smartphone", Contact = tên, Count 1 | | R9 | [UI 1250] |
| B21 | Chọn security role (role không có user) | | Dòng Type "Security Role", Count 0; sau Save + mở lại, Contact trống | Q7 | R9 | [UI 1250] |
| B22 | Email "not-an-email" + Tab | | "Invalid email address.", không thêm dòng | | R7 | [UI 1250] |
| B23 | Email hợp lệ + Enter | | Dòng Type "Email Address", Count 1; ô email được xóa | | R7 | [UI 1250] |
| B24 | Mobile "123" + Tab | | "Warning - Invalid mobile number.", không thêm dòng | | R7 | [UI 1250] |
| B25 | Mobile 2025550123 (+1) + Tab | | Dòng Type "Mobile Number", tên/Contact "+12025550123", Count 1 | | R7 | [UI 1250] |
| B26 | Tick Include all workspace users | | thêm dòng "All Workspace Users" (Type All Workspace Users, Contact "Current Workspace", Count 242); User or AD Group, Security Role bị tắt, hiện info xanh; các dòng đã chọn riêng lẻ (user, role) VẪN CÒN trong bảng; Mobile và Email vẫn bật | | R8 | [UI 1250] |
| B27 | Tick Include all workspace smartphones | | thêm dòng "All Workspace Smartphones" (Count 315); Smartphone bị tắt; smartphone đã chọn vẫn còn | | R8 | [UI 1250] |
| B28 | Bỏ tick cả hai | | hai dòng "All Workspace" bị xóa, ô được bật lại, các dòng khác còn nguyên | | R8 | [UI 1250] |
| B29 | Tick header checkbox rồi Remove selected / Quick Actions > Remove | | "5 selected recipients"; Remove selected xóa hết; Save lại disabled; Quick Actions chỉ có "Remove" | | R9 | [UI 1250] |
| B30 | Back từ bước 2 | | Name, Description giữ nguyên, Next enabled | | R10 | [UI 1250] |
| B31 | Cancel khi dialog đang dirty (bước 1 hoặc 2) | | đóng ngay, không có confirm "unsaved changes" | | R10 | [UI 1250] |
| B32 | Copy một list | list Inactive | Dialog tên "New Recipient List" (không phải "Copy Recipient List"), Name "Copy of <Name> (1)", Description và recipient giữ, Save enabled ngay; Save tạo list mới với trạng thái của nguồn (Inactive), nằm đầu bảng; copy lần nữa ra "(1)" tiếp (suffix chưa kiểm) | Q6 | R3 | [UI 1250] |
| B33 | Deactivate | list Active | Confirm chỉ ghi "Make Inactive?" (không có tên list dù i18n có `{{recipient}}`); chip -> Inactive, ngày giữ; menu đổi thành "Activate"; Activate: "Make Active?" | Q5 | R2 | [UI 1250] |
| B34 | Delete (confirm "Delete selected recipient list <name>?") một list đang được Template dùng | Template đã Save với list | XÓA ĐƯỢC, không có chặn hay cảnh báo; list biến mất, tổng 30 -> 29 | Q1 | R2 | [UI 1250] |
| B35 | Mở Template sau B34 -> bước Recipients | | Dòng "Unknown Recipient List", Type Recipient List, Count 0 (tham chiếu treo) | Q1, Q9 | R2, R12 | [UI 1250] |
| B36 | Template Save với list có 1 recipient; sau đó thêm 1 email vào list, Save; mở lại Template | | Dòng list Count 1 -> 2; Review "Total Selected 2, Email 2": Template theo list LIVE, không giữ snapshot | Q9 | R11 | [UI 1250] |
| B37 | Event Create > Recipients, ô Recipient List | list Active và Inactive cùng tồn tại | multi-select có checkbox; tìm theo tên; list Inactive không được đề xuất (AI_QA_TEST_RL_CLARIFY_20261117 vắng đúng chỗ thứ tự chữ cái; Inactive SPEC_A chưa kiểm trực tiếp) | | R11 | [UI 1250] |
| B38 | Chọn list "Ashley Recipients" (2 recipient) trong Event | | 1 dòng "Recipient List", Count 2; Review: Total Selected 2, Email 2, Push 0, SMS 0, Estimated Reach 100% | | R11 | [UI 1250] |
| B39 | Favorite màn | | Thanh Favorites thêm "Recipient Lists" (đúng tên); Unfavorite bỏ lại; 13 bookmark trước và sau | | R13 | [UI 1250] |
| B40 | Smart Search "Recipient" | | Recently Visited: "Recipient Lists - Workspace Settings > Recipient Lists" (không có "Customize" trong đường dẫn); không có kết quả record theo tên list | Q15 | R13 | [UI 1250] |
| B41 | Tạo list có 2 Smartphone + User + Email, Save (bug 162356) | | Save thành công không lỗi 500; list hiện ngay ở đầu bảng; mở lại đủ 4 dòng; dòng Smartphone "A50 Protect (FB)" có Count trống (dòng kia Count 1) | Q21 | R13 | [UI 1250] |
| B42 | Edit: đổi Name sang tên list khác / giữ tên của chính nó | | Tên list khác: helper "already in use" + Next disabled; tên chính nó: Next enabled; đổi Name + Description rồi Save: lưu, mở lại đúng | | R6 | [UI 1250] |
| B43 | Copy một list, Copy của bản copy, Copy lại bản gốc | | "Copy of X (1)", "Copy of Copy of X (1) (1)", rồi "Copy of X (2)" (suffix tăng 1 mỗi lần, copy của copy thêm "(1)" cuối) | Q6 | R3 | [UI 1250] |
| B44 | Event Create > Recipients > Save as Draft với list 4 recipient | | Draft vào list Event (Status Draft); cột Recipients của dòng Draft = 0; mở Edit: dòng "Recipient List" Count 4, Review Total Selected 4, Push 2, Email 2 | Q19 | R11 | [UI 1250] |
| B45 | Sau khi list đổi từ 4 xuống 3 recipient (bỏ 1 smartphone), mở lại Draft | | Dòng list Count 3, Review Total Selected 3, Push 1, Email 2: Draft theo list live | Q9 | R11 | [UI 1250] |
| B46 | Xóa list, mở lại Draft | Draft dùng list | Dòng "Unknown Recipient List" Count 0; Review Total Selected 0 nhưng vẫn ghi "All 0 recipients will receive this broadcast", Estimated Reach 100%; Next vẫn bật; bước Send or Schedule vẫn có "Send Broadcast Now" bật (không bấm) | Q1, Q18 | R11 | [UI 1250] |
| B47 | History của Draft | | 1 dòng "Draft Saved", breadcrumb "Alert Center > Broadcast Events > Event History" | | R13 | [UI 1250] |
| B48 | Smart Search > Show Favorites, Home > Recently Visited sau khi Favorite màn | | Cả hai ghi "Recipient Lists" (không còn "Settings"/"Customize" sai như bug 162275) | | R13 | [UI 1250] |
| B49 | Workspace trống: mở màn | 0 list | Empty state (U13); Search disabled; Export disabled; page size 10; không có chỉ báo sort | | R2 | [UI 1250] |
| B50 | Workspace trống: tạo list đầu tiên chỉ bằng Include all users + smartphones | | Mặc định hai checkbox Off; picker Role 5 mục, Smartphone 0 mục; dòng All Workspace Users Count 1, All Workspace Smartphones Count 0; Save thành công, Status Active, Created "12/01/2026" (định dạng của workspace) | | R8 | [UI 1250] |
| B51 | Mở lại/copy list đã lưu có Include all smartphones | | Dòng Type đổi thành "All Devices" (trước khi lưu là "All Workspace Smartphones"); checkbox vẫn tick | Q17 | R8 | [UI 1250] |
| B52 | Filter Created trên workspace trống | | Nhập "12/01/2026" (MM/dd/yyyy theo workspace) lọc đúng 2 dòng; trên QA định dạng yyyy/MM/dd: định dạng ngày của Created và ô filter theo Date & Time của workspace | Q20 | R2 | [UI 1250] |
| B53 | Tên list đúng 500 ký tự + Include all smartphones, Save | | Save thành công (khác 501 ở B15), tên đủ 500 ký tự đọc lại sau mở Edit; ô Name hiển thị cắt; đổi tên ngắn rồi Save OK | Q3 | R6 | [UI 1250] |
| B54 | Đổi tên list đang được Template dùng, mở lại Template | | Dòng list trong Template đổi sang tên mới (tham chiếu theo id) | Q9 | R11 | [UI 1250] |
| B55 | Deactivate list đang được Template dùng, mở lại Template và Review | | Không đổi: dòng list vẫn còn, Count giữ nguyên, Review giữ nguyên (list Inactive chỉ bị ẩn khỏi picker). Mong đợi theo bug 164176 (2026-12-03): list bị Deactivate phải tự bị gỡ khỏi Step 2 Recipients của Event và Template liên quan; build 1250 chưa làm | Q23 | R11 | [UI 1250] |
| B56 | Template dùng list có "All Devices" 315: so sánh Count | | Dòng list trong Template ghi Count 1725, Review Total Selected 315 (Push 315), dialog list ghi All Devices 315: Count của dòng list lệch Review | Q22 | R11 | [UI 1250] |
| B57 | Picker Security Role: cuộn và gõ tìm | | Mở ra 20 role, cuộn không tải thêm; gõ "Site Custom" trả 19 kết quả (khớp mờ, có cả "Bi test 12"): phải gõ để tìm role ngoài 20 mục đầu | Q13 | R7 | [UI 1250] |
| B58 | Picker User or AD Group, Save với AD Group | | Rỗng: 32 user; gõ "group" ra 8 AD Group; chọn "AD Group 10": Type AD Group, Count 3; sau Save + mở lại, Contact hiện GUID thay cho tên | Q24 | R7, R9 | [UI 1250] |
| B59 | Export Excel, không filter, page size 25, Include Header On (Custom Text "Testing", cả 5 toggle On) | 30 list | File Recipient_List.xlsx, sheet "Recipient List Template", merged A1:D1 gồm Custom Text, Workspace Name, Report/List Name "Recipient List Template", Date Range (rỗng), Export Date/Time; hàng 2 = Name, Description, Status, Created; 30 dòng dữ liệu = UI 30 (không giới hạn theo trang 25); không có dòng trống cuối | | R3 | [UI 1250] |
| B60 | Export CSV và JSON cùng điều kiện | | CSV mã hóa UTF-16 LE, không có header block, 31 dòng + 1 dòng trống cuối, Name luôn có dấu nháy kép còn Status thì không; JSON là mảng 30 object (Name, Description, Status, Created), không header block; thứ tự giống lưới | Q25 | R3 | [UI 1250] |
| B61 | Name có dấu nháy kép, dấu phẩy, Unicode (AI_QA_TEST_RL_EXP "q", é 中) | | JSON giữ đúng "q"; CSV và Excel đổi dấu nháy kép thành nháy đơn ('q'), Description cũng ('quotes'); phẩy, é và 中 giữ đúng | Q25 | R3 | [UI 1250] |
| B62 | Cột Created trong file | | Chuỗi "2026/12/01 " có khoảng trắng cuối ở cả 3 định dạng (Excel là text, không phải ngày) | Q25 | R3 | [UI 1250] |
| B63 | Export khi Search "Copy of" (5 kết quả) | | 5 dòng = UI 5; Date Range rỗng | | R3 | [UI 1250] |
| B64 | Export khi filter Created 2026/10/19 và sort Name tăng | | 8 dòng = UI 8, đúng thứ tự Name tăng; Date Range "2026/10/19 12:00 AM - 2026/10/19 11:59 PM" | | R3 | [UI 1250] |
| B65 | Include Header Off (Save), export 3 định dạng | | Excel: dòng 1 = Name, Description, Status, Created, 30 dòng dữ liệu (31 dòng); CSV và JSON không đổi; Include Header khôi phục On, 5 toggle On, Custom Text "Testing", đọc lại sau reload | | R3 | [UI 1250] |
| B66 | Chọn dòng / 0 kết quả | | Export ẩn khi chọn dòng; xám khi 0 kết quả (B8, U12) | | R3 | [UI 1250] |
| B67 | Gửi thật qua Recipient List (Send Now) tới 1 người nhận được duyệt | list AI_QA_TEST_RL_SEND (bản copy của list có 1 email) | Review Total Selected 1, Email 1; sau Send: Status Active, cột Recipients "0 of 1", History "Event Sent ... 1 of 1"; trang chi tiết event liệt kê recipient đã bung ra từng người (email), không có dòng list; xóa list sau khi gửi không đổi danh sách recipient của event | Q26 | R11 | [UI 1250] |
| B68 | Send Follow-Up trên event đó (chỉ mở dialog, không gửi) | | Mục Recipients "All original recipients (1)"; không có lựa chọn theo Recipient List | | R11 | [UI 1250] |
| B69 | Schedule cho 8:53 AM, sau đó xóa list trước giờ gửi | | Event Scheduled, Sent Date 8:53 AM, Recipients 0; sau khi xóa list: Edit event "Unknown Recipient List" 0; đúng 8:53 event tự chuyển Active, Recipients "0 of 0", History "Event Scheduled" rồi "Event Sent ... 0 of 0": gửi cho 0 người, không báo lỗi, không có ai nhận, chi tiết event không có recipient. Dialog Cancel Broadcast mặc định chọn "Send Follow-up" (phải đổi sang "No Follow-up"). Event Canceled không còn Delete (chỉ Make a Copy, View Details, History) | Q27 | R11 | [UI 1250] |
| B70 | Mở Show/Hide Columns | 4 cột đang hiện | Menu có Select All, Name, Description, Status, Created, Cancel, OK, tất cả đang tick; bỏ tick Description: Select All thành trạng thái một phần, bảng CHƯA đổi cho tới khi bấm OK | | R4, U7 | [UI 1250] |
| B71 | Bỏ tick Description rồi Cancel; mở lại menu | | Cancel giữ nguyên 4 cột; menu mở lại hiện cả 4 đã tick | | U7 | [UI 1250] |
| B72 | Bỏ tick Description rồi OK | | Cột Description biến mất khỏi header và các dòng; số dòng và paginator không đổi | | U7 | [UI 1250] |
| B73 | Bỏ tick Select All | | Mọi cột bỏ tick và nút OK bị disabled: không thể ẩn hết cột | | U7 | [UI 1250] |
| B74 | Ẩn cột Name rồi click ô còn lại của dòng | | Cột Name ẩn được; click ô text của dòng vẫn mở "Edit Recipient List" với Name đúng | | U7, B10 | [UI 1250] |
| B75 | Reload trang khi đang ẩn Name | | Header vẫn là Description, Status, Created: lựa chọn cột được nhớ theo user (phải khôi phục sau probe) | Q28 | U7 | [UI 1250] |
| B76 | Export Excel khi Name đang ẩn | | File vẫn có đủ 4 cột Name, Description, Status, Created và 29 dòng: Export không theo cột đang hiện | Q28 | R3, U7 | [UI 1250] |
| B77 | Checkbox header: không chọn, chọn 1, 2, 3 dòng | trang 25 dòng | Header ở trạng thái một phần khi chọn 1 đến 24 dòng; hiện chữ "1 item selected", "2 items selected", "3 items selected"; 1 dòng hiện Edit, Copy, Deactivate, Delete; 2 dòng trở lên không có action nào; Export ẩn | | R3, U9 | [UI 1250] |
| B78 | Click checkbox header khi đang một phần, rồi click lại | | Lần 1 chọn cả 25 dòng của trang ("25 items selected", header checked); lần 2 bỏ chọn hết, Export hiện lại | | U8 | [UI 1250] |
| B79 | Chọn dòng rồi đổi trang (1 -> 2 -> 1) | 29 list, 25 dòng/trang | Đổi trang xóa lựa chọn: tick 25 dòng ở trang 1 sang trang 2 không còn dòng nào được chọn, quay lại trang 1 cũng không còn; chọn 1 dòng ở trang 2 rồi về trang 1 cũng mất | Q29 | U8 | [UI 1250] |
| B80 | Định dạng ngày sau khi workspace đổi Date Format | | Cột Created hiện "17-11-2026" (dd-MM-yyyy) thay cho "2026/11/17"; Export Excel in "Export Date/Time: 01-12-2026 21:22" cùng định dạng: Created và file export theo cài đặt Date & Time của workspace | Q20 | L11 | [UI 1250] |
| B81 | Chọn dòng rồi đổi page size, đổi sort, hoặc đặt filter Created | 3 dòng đang chọn | Mỗi thay đổi đều xóa lựa chọn (không còn dòng tick, chữ "N items selected" biến mất) | Q29 | U8 | [UI 1250] |
| B82 | Chọn dòng khi đang có ô Search | | Khi có dòng được chọn, ô "Search by name" bị thay bằng chữ "N items selected" (không gõ được); bỏ chọn thì ô Search hiện lại với nội dung cũ. Gõ "Copy of" trước (5 kết quả) rồi tick checkbox header: chọn đúng 5 dòng đang hiện ("5 items selected") | | U2, U8 | [UI 1250] |
| B83 | Bảng recipients trong dialog (12 smartphone, 10 dòng/trang, "1 - 10 of 12"): tick 1 dòng; tick header | | 1 dòng: "1 selected recipient" + nút Remove selected; tick header khi một phần: tick 10 dòng của trang nhưng chữ ghi "12 selected recipients"; đổi sang trang 2 hoặc quay lại: lựa chọn bị xóa | Q30 | U27, U28 | [UI 1250] |
| B84 | Tick header ở trang 1 (10 dòng thấy) rồi bấm Remove selected | 12 recipient | Bảng rỗng ("No selected recipients"): xóa cả 12 recipient, kể cả 2 dòng ở trang 2 chưa từng hiển thị khi chọn | Q30 | R9, U28 | [UI 1250] |

## 3B. CRUD matrix
| Thao tác | Cách thực hiện | Kỳ vọng (UI, list, reopen, surface khác) | Probe status |
|---|---|---|---|
| Create + **Save** | New, Name+Description, bước 2 thêm User, Security Role, Mobile, Email (có thể thêm Smartphone và Include all), Save | Dialog đóng, list thêm dòng ĐẦU bảng ngay (không F5), Status Active, Created = hôm nay, total +1; mở lại: đủ recipient | PROBED (AI_QA_TEST_RL_SPEC_A, total 29 -> 30). Quan sát khác: sau Save + mở lại thứ tự dòng và Contact của role đổi (B21) |
| Read (list, reopen, surface khác) | Mở lại Edit; mở Event/Template Recipients, Review | Giá trị giữ; Count list trên Template/Event = số recipient hiện tại | PROBED (B35-B38) |
| Update + **Save** | Edit: xóa 1 recipient (mobile), thêm Include all users, Save; mở lại; bỏ Include all users, Save | Thay đổi lưu; mở lại thấy dòng All Workspace Users + picker bị tắt; bỏ tick lưu không lỗi UI (162274, request chưa đọc mã trạng thái) | PROBED. Vòng 2: đổi Name + Description, Save; list nhảy về đầu bảng với tên mới, mở lại giữ Name, Description, 4 recipient; đổi tên trùng list khác bị chặn, giữ nguyên tên của chính nó thì không; Save bật khi chỉ đổi Name/Description |
| Delete / disable + **Save** | Deactivate rồi Activate; Delete từ Quick Actions; copy bị xóa | Chip đổi; list ẩn khỏi picker khi Inactive; Delete xóa hẳn | PROBED. Delete hàng loạt: không có. Delete khi list đang dùng: B34-B35 |
| Save thất bại (validation, server, trùng, quá dài) | Name 500 (OK) và 501 ký tự; Name 3 dấu cách; Name trùng; mobile/email sai | Mong đợi: thông báo lỗi hoặc chặn Next | PROBED: trùng chặn Next kèm helper; 501 và dấu cách: 400 không thông báo (B13, B15); mobile/email sai: cảnh báo nhưng không thêm dòng |
| Cancel / đóng không Save | Cancel khi dirty ở cả hai bước | Không lưu, không hỏi | PROBED (B31) |

## 4. Business logic and rules
| ID | Rule | Roles | Limits / formula / format | Related screens | Source | Tag |
|---|---|---|---|---|---|---|
| L1 | Tên list duy nhất trong workspace, không phân biệt hoa thường, bỏ khoảng trắng cuối; kiểm bằng `ExistsData` template_recipientlist_name | | tối đa 500 ký tự (server, qua thông báo API 163164) | Create, Edit, Copy | ADO 162084, 162821, 163164 | [REQ] + [UI 1250] |
| L2 | Chỉ list Active được đề xuất ở Event và Template | | | S7, S8 | Templates pack Q17 (2026-11-22), B37 | [UI 1250] |
| L3 | Template tham chiếu list (không snapshot): Count và Review theo list hiện tại; list bị xóa thành "Unknown Recipient List" 0 | | | S8 | B35, B36 | [UI 1250] (DIFFERS ghi nhận 2026-11-17) |
| L4 | API xóa dây chuyền group và recipient; không có điều kiện "đang dùng" trong tài liệu API | Organization Admin | | S5 | ADO 162821 | [REQ] |
| L5 | "Delete nếu không dùng nơi khác" là yêu cầu của task, nhưng build 1250 vẫn cho xóa list đang dùng bởi Template | | | S5 | ADO 162083 vs B34 | [REQ] vs [UI 1250], Q1 |
| L6 | Include all workspace users: thêm 1 dòng tổng (Count = số user hiện tại, 242 lúc đọc); không xóa các dòng riêng lẻ | | | Event, Template | ADO 162084, B26 | [UI 1250] |
| L7 | Số recipient của dòng Security Role đọc 0 khi role không có user; ý nghĩa Count của role chưa rõ (tại thời điểm tạo broadcast?) | | | | ADO 162084 | [GUESS] Q7 |
| L8 | Sort phía server, nhớ theo user, không có trạng thái bỏ sort; filter ngày không nhớ | | | S2 | B6, B7 | [UI 1250] |
| L9 | Không có bản ghi Audit Create/Edit/Delete cho Recipient List | | | S10 | Appendix P | [UI 1250] (Q4) |
| L10 | Event Draft và Template cùng tham chiếu list live (Count, Review đổi theo); list bị xóa thành "Unknown Recipient List" 0 và Event vẫn gửi được tới bước Send | | | S7, S8 | B44-B46 | [UI 1250] (Q1, Q9, Q18) |
| L12 | Audit Logs > Record Management ghi Create Record cho Broadcast Event (id, tiêu đề) và Edit Record cho Settings Reports (Include Header: On => Off), nhưng không ghi Recipient List | | | S10 | Appendix P | [UI 1250] |
| L11 | Created và ô filter ngày theo định dạng Date & Time của workspace (yyyy/MM/dd trên QA, MM/dd/yyyy trên blank) | | | S2 | B52 | [UI 1250] |

## 5. UX / layout
OUT OF SCOPE (user 2026-12-02): layout và Figma không cần probe. Không đo trong vòng này. Figma PLUS-5884 chưa được export (design clarification). Bug 162276 (thanh cuộn dọc dư trong Filter panel): ảnh chụp không thấy thanh cuộn nhưng chưa đo; NOT TESTED. Layout dialog (căn lề nút, kích thước) cần probe riêng bằng skill qa-ui-layout-probe.

## 6. Open questions (gửi BA)
| ID | Question | Why it matters | Asked to / date | Answer |
|---|---|---|---|---|
| Q1 | Delete có phải bị chặn khi list đang dùng bởi Template/Event (task 162083: "if not in use elsewhere"), hay được xóa và Template hiện "Unknown Recipient List"? Template chứa dòng treo sẽ gửi thế nào? | B34, B35, G11 | user 2026-12-02 | ANSWERED-CLAR-004 (QA owner): list vẫn xóa được khi Template/Draft đang dùng; khi list đã chọn trong Draft hoặc Template bị xóa thì list đó bị gỡ khỏi recipient list của Draft/Template, không được giữ dòng "Unknown Recipient List" Count 0. Build 1250 hiện vẫn giữ dòng treo: bug ADO 164165 (2026-12-02). Scheduled event chưa được trả lời (Q-034 của bộ test case) |
| Q2 | Save bị server từ chối (400: tên 501 ký tự hoặc chỉ khoảng trắng) mà dialog đóng không thông báo: có phải lỗi? Cần thông báo gì? | B13, B15 | bug ADO 164154 filed 2026-12-01 | |
| Q3 | Giới hạn Name phía client (500?) và Description; Name chỉ khoảng trắng có hợp lệ không? | B13-B16 | chưa hỏi | |
| Q4 | Create/Edit/Delete Recipient List có cần ghi Audit Logs > Record Management (như Broadcast Template)? | S10, L9 | bug ADO 164155 filed 2026-12-01 | |
| Q5 | Confirm Deactivate/Activate có phải ghi tên list ("Make <name> Inactive?" theo i18n) không? | B33 | chưa hỏi | |
| Q6 | Copy: tiêu đề dialog là "New Recipient List" hay "Copy Recipient List"; copy kế thừa trạng thái Inactive hay phải là draft/Active ("mở như draft"); Copy chỉ lưu khi Save (khác Template Make a Copy lưu ngay)? Suffix (1),(2) | B32 | chưa hỏi | |
| Q7 | Count của dòng Security Role và AD Group nghĩa là gì; vì sao Contact của role trống sau khi mở lại và thứ tự dòng đổi? | B21, L7 | chưa hỏi | |
| Q8 | Thứ tự dòng trong bảng recipients (mới nhất lên đầu khi thêm, nhưng thứ tự khác khi mở lại) | B21 | chưa hỏi | |
| Q9 | Template tham chiếu list live (1250) hay giữ snapshot (ghi nhận 2026-11-17 trên 1160)? Cái nào là intended? Sau khi list đổi, event đã Schedule/Draft thì sao? | B35, B36, S7, S8 | chưa hỏi | |
| Q10 | API GetList có lọc Status, UI Filter chỉ có Created: có cần filter Status? | U4 | chưa hỏi | |
| Q11 | Search "%" trả toàn bộ: ký tự đặc biệt bị bỏ qua hay wildcard? Search có cần tìm Description? | B3, B5 | chưa hỏi | |
| Q12 | Sort mặc định (chưa chọn cột) là gì và có cần chỉ báo; sort được nhớ giữa các phiên, không thể bỏ sort | B1, B6 | chưa hỏi | |
| Q13 | Picker Security Role chỉ đề xuất 20 role và Smartphone 100 mục: đủ hay phải tìm (lazy load)? | U21, U22 | chưa hỏi | |
| Q14 | Quyền: ai xem/sửa màn này (Security Roles không có dòng riêng; API ghi Organization Admin)? | S11 | user 2026-12-02 | ANSWERED-CLAR-001: chỉ workspace admin vào được Workspace Settings |
| Q15 | Đường dẫn Recently Visited "Workspace Settings > Recipient Lists" thiếu "Customize" có đúng không; Smart Search có tìm record list theo tên không? | B40 | chưa hỏi | |
| Q17 | Dòng Include all smartphones có nhãn "All Workspace Smartphones" lúc tạo nhưng "All Devices" khi mở lại hoặc copy: nhãn nào đúng? | B51 | chưa hỏi | |
| Q18 | Event Draft có list bị xóa (0 recipient) vẫn cho "Send Broadcast Now" và Review ghi "All 0 recipients will receive": có phải chặn gửi không? | B46 | chưa hỏi | |
| Q19 | Cột Recipients của dòng Draft hiển thị 0 dù Review ghi 4: đúng không? | B44 | chưa hỏi | |
| Q20 | Định dạng ngày nhập ở filter Created có phải luôn theo workspace (B7: "12/01/2026" bị hiểu thành 2012/01/20 trên QA)? | B7, B52 | chưa hỏi | |
| Q21 | Dòng Smartphone "A50 Protect (FB)" có Count trống thay vì 1: do dữ liệu smartphone hay lỗi hiển thị? | B41 | chưa hỏi | |
| Q22 | Dòng "Recipient List" của Template ghi Count 1725 trong khi Review ghi 315 (list All Devices 315): Count tính theo gì (device, user của device)? | B56 | chưa hỏi | |
| Q23 | List Inactive đang nằm trong Template/Draft: vẫn gửi tới list đó hay bỏ qua? | B55 | user 2026-12-03 | ANSWERED-bug 164176 (QA owner): list bị Deactivate phải tự bị gỡ khỏi Step 2 Recipients của Event và Template liên quan; build 1250 vẫn giữ dòng. Phạm vi Scheduled / đã gửi / Activate lại chưa trả lời (Q-035 của bộ test case) |
| Q24 | Contact của AD Group hiện GUID sau khi lưu: đúng ("group identifier" trong task) hay phải là tên? | B58 | chưa hỏi | |
| Q25 | Export Excel/CSV đổi dấu nháy kép trong Name/Description thành nháy đơn, JSON giữ đúng; cột Created có khoảng trắng cuối và là text; CSV UTF-16 LE không header block: đúng chủ ý? | B60-B62 | chưa hỏi | |
| Q26 | Event đã gửi lưu danh sách người nhận đã bung (không giữ tham chiếu list): đúng chủ ý? Cột Recipients "0 of 1" trên list Event và "1 of 1" trong History khác nhau thế nào? | B67 | chưa hỏi | |
| Q27 | Event Schedule trỏ tới list bị xóa vẫn chạy đúng giờ, "gửi" cho 0 người và báo Event Sent 0 of 0: có nên chặn lúc xóa list hoặc cảnh báo/Fail khi tới giờ? | B69 | chưa hỏi | |
| Q28 | Cột đang hiện (Show/Hide Columns) được nhớ theo user sau reload nhưng Export vẫn xuất đủ 4 cột: đúng chủ ý? | B75, B76 | chưa hỏi | |
| Q29 | Lựa chọn dòng bị xóa khi đổi trang: đúng chủ ý, và có cần chọn nhiều trang? | B79 | chưa hỏi | |
| Q30 | Bảng recipients trong dialog: tick header chọn 10 dòng trang hiện tại nhưng đếm "12 selected recipients" và Remove selected xóa cả 12 (cả trang 2): đúng chủ ý, hay chỉ nên chọn/xóa dòng của trang hiện tại? | B83, B84 | user 2026-12-02 | ANSWERED-CLAR-003: văn bản "N selected recipients" phải đúng số item được chọn, 12 so với 10 tick là bug (QA owner đã tạo bug, ADO id bổ sung sau); header chọn dòng của trang hiện tại như grid (U8); Remove selected chỉ xóa dòng đã chọn |
| Q31 | Sau khi đổi search, filter Created hoặc sort khi đang ở trang 2, lưới có về trang 1 không? | B6, B7 | chưa hỏi (TC-RECIP-147) | |
| Q32 | Thêm trùng cùng một Email (kể cả viết hoa) hoặc cùng một User: từ chối, gộp hay thêm dòng thứ hai? | B19, B23 | chưa hỏi (TC-RECIP-152) | |
| Q33 | Hai list cùng có một recipient trong một Event: Review Total Selected đếm người đó một hay hai lần? | B38 | chưa hỏi (TC-RECIP-154) | |
| Q16 | Cảnh báo "Warning - Invalid mobile number." có chặn thêm không (hiện không thêm dòng)? Format hợp lệ theo quốc gia? | B24 | chưa hỏi | |

## 7. Known bugs / exclusions (state theo index ADO, đọc lại live trước khi dùng)
| ADO ID | State (check date) | Scenario | Exclude from tests? |
|---|---|---|---|
| 162269 | Closed (index) | Tên trùng không có helper | Không; B12 retest trên 1250: helper hiện |
| 162273 | Closed | Thiếu Export | Không; menu Export có và 3 file đọc đúng số dòng (B59-B66) |
| 162274 | Closed | Lỗi khi bỏ tick Include all | Không; Appendix P: lưu không lỗi UI (mã request chưa đọc) |
| 162275 | Closed | Tên/icon trong Favorites, Recently Visited | Không; B48: Favorites, Smart Search, Home đúng tên "Recipient Lists"; đường dẫn con thiếu "Customize" (Q15) |
| 162276 | Closed | Thanh cuộn dọc dư ở Filter panel | Không; NOT TESTED (chưa đo) |
| 162280, 162286 | Closed | fr: nhãn và file export chưa dịch | OUT OF SCOPE (fr/ar) |
| 162285 | Closed | JSON export có dấu nháy thừa | Không; vòng 4 (B61): JSON sạch, Name giữ đúng "q"; nhưng Excel/CSV đổi " thành ' (Q25) |
| 162356 | Closed | Save lỗi 500 với nhiều Smartphone; list chỉ hiện sau F5 | Không; vòng 2 (B41): 2 Smartphone Save không lỗi, list hiện ngay |
| 162359 | Closed | PLUS-6033 Create/Edit Issues (chưa đọc nội dung chi tiết) | Không |
| 162944 | Closed | Bước 2 thiếu trường chọn recipient | Không; đủ trường trên 1250 |
| 162287, 162484 | Closed | Template Step 4: dropdown Recipient List multi-select, chọn được khi All Smartphones + All Users | Không |
| 162647, 162799, 162920, 162929, 162950 | Closed | Event: Clear Filters, breadcrumb History, follow-up options, tooltip Response, Export Additional Comments | Không; thuộc pack Broadcast Events |
| 163164 | Resolved -> Closed (refresh batch 168, 2026-11-06) | API active không phải Boolean trả thông báo sai | Không; NOT PROBED (API) |
| 163818 | Active theo retest 2026-11-17 (không có trong index) | List bị bung thành từng recipient | Không; 1250 thấy 1 dòng "Recipient List" (B38), cần đọc state live |
| 162821 | Closed (batch 168) | Task REST API (tài liệu) | |

## 8. Coverage checklist
Display PROBED · Default value đọc trên workspace trống (item mới): Status Active, Include all Off, page size 10, không sort (B49-B50); trên QA 25 là team-set · Valid input PROBED · Invalid input PROBED (trùng, rỗng, khoảng trắng, 501, mobile, email) · Boundary: 500 Save OK, 501 lỗi 400 (B15, B53), Description không giới hạn client · Required vs optional PROBED · Permission/role NOT PROBED (S11) · Empty state: "No results" và "No recipient lists" PROBED (workspace trống) · Error state PROBED (400 không thông báo) · Loading state: có progress bar khi mở dropdown · Save then reopen PROBED · Cancel without saving PROBED · Effect on other screens PROBED (S7, S8, S10), Event Draft/History/Send/Schedule PROBED (B44-B47, B67-B69) · Time zone/date: định dạng yyyy/MM/dd theo Date & Time workspace chưa đối chiếu · Notification/export: export NOT PROBED, không gửi.
- Surfaces found by bundle scan vs probed: bundle scan ra 8 nhóm surface (màn list, dialog New/Edit, card Customize, Event Create/Review, Template Create/Edit, Favorites/Smart Search/breadcrumb) cộng Audit (đọc DOM) và REST (tài liệu). Trạng thái: PROBED S1-S8, S10; NOT PROBED S11 (role, cần tài khoản bị hạn chế do người thật gán), S12 (API, user không cho phép gọi), S13 (không có bằng chứng surface), email đến hộp thư người nhận (chưa xác minh: Outlook đang đăng nhập là hộp thư appvity, Gmail đang đăng nhập là tài khoản khác); S14 OUT OF SCOPE.
- Saved-then-setting-changed (A, B, C) per surface: ở đây "setting" là nội dung list mà Template/Event tham chiếu. Template PROBED: A = Save template với list 1 recipient; B = thêm 1 email vào list, Save; mở lại Template: Count 2 (theo live); C = xóa list: Template hiện "Unknown Recipient List". Event Draft PROBED với cùng chuỗi A, B, C (B44-B46: Count 4, đổi 3, xóa Unknown 0). Send Now và Schedule thật: PROBED vòng 4 (B67-B69).

## 9. Test case candidates
| TC ID | Title | Links | Type | Priority |
|---|---|---|---|---|
| G1 TC-RECIP-001 | Card Recipient Lists trong Customize mở đúng màn, breadcrumb đúng | S1, U1 | Auto | Medium |
| G2 TC-RECIP-002..008 | List: dòng mặc định, cột, search (hoa thường, trim, không tìm Description, "%", không kết quả), Clear Filters | B1-B5, U12 | Auto | High |
| G3 TC-RECIP-009..013 | Sort từng cột (asc/desc toàn list), sort nhớ sau reload, không có "none" | B6, L8 | Auto | Medium |
| G4 TC-RECIP-014..019 | Filter Created (định dạng, range, badge, Clear), paging 5-250, Show/Hide Columns, chọn 1 và 2 dòng, click ô Name | B7-B10, U7, U9, U11 | Auto | High |
| G5 TC-RECIP-020..027 | Create: tên rỗng/trùng/khoảng trắng/500/501, Description dài, Back giữ giá trị, Cancel dirty | B11-B16, B30, B31 | Auto | High |
| G6 TC-RECIP-028..040 | Recipients: từng loại (User, AD Group, Role, Smartphone, Mobile hợp lệ/sai, Email hợp lệ/sai), Count, bảng, Remove, Remove selected | B17-B25, B29 | Auto | High |
| G7 TC-RECIP-041..046 | Include all users/smartphones: bật/tắt, picker bị tắt, dòng riêng lẻ giữ, lưu, mở lại, bỏ tick lưu không lỗi (162274) | B26-B28 | Auto | High |
| G8 TC-RECIP-047..052 | Create + Save thật: list ở đầu bảng ngay, Active, Created, mở lại đủ recipient | CRUD Create/Read | Auto | Critical |
| G9 TC-RECIP-053..058 | Edit + Save thật: đổi Name, Description, thêm/xóa recipient, Save disabled khi chưa đổi, trùng tên khi Edit | CRUD Update | Auto | Critical |
| G10 TC-RECIP-059..063 | Deactivate/Activate (confirm, chip, ẩn khỏi picker Event/Template) | B33, B37 | Auto | High |
| G11 TC-RECIP-064..068 | Delete: confirm, Cancel, list không dùng; list đang dùng bởi Template (Q1); Template sau khi xóa | B34, B35 | Auto/Manual | High |
| G12 TC-RECIP-069..071 | Favorite/Unfavorite, nhãn trên Favorites, Smart Search Recently Visited | B39, B40 | Auto | Medium |
| G13 TC-RECIP-072..078 | Event Create: chọn list, nhiều list, Review counts, list Inactive vắng, list rồi thêm recipient thủ công; Draft/Details/History (sau khi cho phép Draft) | B37, B38, S7 | Manual/Auto | High |
| G14 TC-RECIP-079..084 | Template: list live (Count 1 -> 2), list bị xóa, Save/Reopen, Review | B35, B36 | Auto | High |
| G15 TC-RECIP-085..090 | Export CSV/Excel/JSON: header, cột, filter/search, trống, nhãn (cần cho phép tải; skill qa-export-verify) | S9 | Manual | High |
| G16 TC-RECIP-091..093 | Audit Logs: Create/Edit/Delete Record Recipient List (chờ Q4) | S10 | Manual | Medium |
| G17 TC-RECIP-094..096 | Role bị hạn chế (skill qa-role-permission-probe, cần người thật gán role) | S11 | Manual | High |
| G18 TC-RECIP-097..099 | REST API: Create/PATCH/Delete/Copy/AddRecipients, active không Boolean (163164) | S12 | Manual/API | Medium |
| G19 TC-RECIP-100..102 | Copy: tiêu đề, Name "Copy of ... (1)", trạng thái kế thừa, copy của copy | B32 | Auto | High |
| G20 TC-RECIP-103 | Lỗi Save 400 phải có thông báo (Q2) | B13, B15 | Auto | High |
Cần thêm test data trước G13-G14: list `AI_QA_TEST_` có 2+ recipient.

## 10. QA knowledge
| ID | Kind | Content | Source / date |
|---|---|---|---|
| K1 | Risk area | Delete không kiểm "đang dùng" và Template giữ tham chiếu treo; Save lỗi 400 im lặng; Audit không ghi; Copy kế thừa Inactive; quyền chưa rõ | probe 2026-12-01 |
| K2 | Past defect | 162269 (trùng tên), 162274 (bỏ Include all), 162356 (Save 500), 162287/162484 (picker Template), 163818 (list bung), 162799 (breadcrumb History) | ADO |
| K3 | Test data / naming | `AI_QA_TEST_RL_<case>`; list có sẵn do Claude tạo: `AI_QA_TEST_163818_SEND1` (1 email = người nhận được duyệt), `AI_QA_TEST_RL_CLARIFY_20261117` (Inactive); không đụng list của người khác | ledger |
| K4 | Approved recipient | 1 người nhận duyệt (đã nằm trong `AI_QA_TEST_163818_SEND1`); mọi case gửi đi chỉ gửi tới người này | rule test-data-safety |
| K5 | Environment / setup | QA 5.0.0.1250, 29 list ban đầu, page size 25 là team-set. Workspace trống https://vublankv40.360awareqa.com/ (1250): 0 list, page size 10, không sort, Role picker 5, Smartphone 0, All Users Count 1, định dạng ngày MM/dd/yyyy | probe vòng 2 |
| K6 | Cleanup | Vòng 4: đã xóa list AI_QA_TEST_RL_SEND (sau khi gửi) và AI_QA_TEST_RL_EXP; 2 event `AI_QA_TEST_RL_SEND event` (đã gửi 1 email tới người nhận được duyệt) và `AI_QA_TEST_RL_SCHED event` (gửi 0 người) đã Cancel với "No Follow-up" nhưng KHÔNG xóa được (RESIDUE, record Canceled còn trong list Event); Include Header khôi phục On/Testing; file tải về và bản sao đã xóa; Audit page size trả 10; list sort đặt Created giảm dần; tổng list 29. Vòng 3: đã xóa list R3b (tên 500 ký tự đổi thành R3), template R3_TPL, list PICK; tổng 29. Vòng 2: đã xóa list R2b, 3 bản copy, Draft `AI_QA_TEST_RL_R2 draft`, 2 list blank; blank về 0 list; Favorite bật rồi tắt (13 bookmark). Vòng 1: đã xóa list SPEC_A, bản copy, 2 template `AI_QA_TEST_RL_SPEC_TPL(2)`; list SEND1 khôi phục về 1 member; tổng 29 = ban đầu; sort list nhớ: không chọn -> Created giảm dần (RESIDUE, cùng thứ tự nhìn); Audit page size trả 10; Favorite bật rồi tắt | `Workspace\Test_Data_Ledger.md` |
| K7 | Out of scope | Track/Collect/Protect/AFP; Emitter/Receiver/Sensor Kit; fr/ar; gửi broadcast thật | user rule 2026-12-01 |

## Appendix P: probe results (2026-12-01, build 5.0.0.1250, QA)
- Create AI_QA_TEST_RL_SPEC_A (Description "Spec pack probe 20261201") với User, Security Role (Vu Chat Role), Mobile (+12025550123), Email; Save: list top, Active, total 29 -> 30.
- Edit: bỏ mobile + bật All Users, Save; mở lại: All Workspace Users, 2 picker bị tắt; bỏ tick + Save: không lỗi UI.
- Deactivate (confirm "Make Inactive?") -> Inactive; Copy -> "Copy of AI_QA_TEST_RL_SPEC_A (1)" Inactive; Delete copy (confirm có tên); Activate (confirm "Make Active?").
- Template TPL (list SPEC_A, Count 2) Save; xóa list SPEC_A (đang dùng) thành công; Template mở lại: "Unknown Recipient List" 0; xóa Template.
- Template TPL2 (list SEND1, Count 1); list thêm 1 email -> Template Count 2, Review Total 2; khôi phục list (1 member), xóa Template.
- Save lỗi: tên 501 ký tự và tên 3 dấu cách: POST SERecipientListTemplates trả 400, dialog đóng, không record, không thông báo.
- Audit (100 dòng mới nhất): Template Create/Delete Record có; Recipient List chỉ có "View Page / Page: Recipient Lists".
- Event Create tới Review: list "Ashley Recipients": Count 2, Total Selected 2, Email 2.
- Sort nhớ: Description tăng dần sau reload; khôi phục bằng Created giảm dần.
- Vòng 2: list R2 (2 Smartphone, User, Email) Save OK; đổi tên R2b + Description; Copy x3 ("(1)", "Copy of Copy ... (1) (1)", "(2)"), đã xóa; Draft Event dùng R2b (Count 4 -> 3 -> Unknown 0), Send Now vẫn bật (không bấm), History "Draft Saved", Draft đã xóa; Show Favorites và Home Recently Visited ghi "Recipient Lists"; blank: empty state, mặc định, tạo/copy/xóa list với Include all, nhãn "All Devices" sau khi lưu.
- Vòng 3: list tên 500 ký tự Save OK, đổi tên, Template dùng list (Count 1725 vs Review 315), đổi tên và Deactivate list: Template giữ nguyên, Role picker 20 mục cố định, gõ tìm ra 19; AD Group 10 Count 3 và Contact GUID sau khi mở lại.
- Vòng 4 kết quả Schedule: đúng 8:53 AM event tự thành Active "0 of 0", History "Event Scheduled" rồi "Event Sent ... 0 of 0" dù list đã bị xóa; Audit ghi Create Record cho 2 event và Edit Record cho Include Header.
- Vòng 4 (user cho phép gửi và tải): Export 3 định dạng đọc từ bản sao cô lập (Compare-ExcelExport + giải mã UTF-16); Include Header Off rồi khôi phục On/Testing; gửi thật 1 email qua list AI_QA_TEST_RL_SEND tới người nhận được duyệt; Schedule 8:53 AM rồi xóa list trước giờ gửi.
- Vòng 5 (2026-12-02): Show/Hide Columns, chọn nhiều dòng trong list và trong bảng recipients của dialog (B70-B84). Follow-Up thật CHƯA probe: ngày 2026-12-02 khoảng 21:35 EST backend QA treo (SE.GetList và SE.PingUser pending hơn 30 giây, picker Recipient List không ra option), đã Cancel wizard, chưa tạo event; list AI_QA_TEST_RL_SEND (1 email người nhận được duyệt) còn lại để dùng lần sau.
- Ảnh chụp chỉ trong phiên; không lưu file.

## Knowledge delta
- CONFIRMS (10, thêm vòng 4: Audit Create Record cho Broadcast Event đúng định dạng id + tiêu đề; kèm: thêm vòng 2: Favorites/Smart Search/Home đúng tên (162275); 2 Smartphone Save OK (162356); breadcrumb History "Event History" (162799)); gốc vòng 1 (6): inactive list không hiện trong picker (Templates pack Q17, 2026-11-22); duplicate name helper (162269); Export có CSV/Excel/JSON (162273); list hiện ngay sau Save (162356); Favorite đúng tên (162275); Template/Event hiện 1 dòng "Recipient List" với Count (163818 retest 2026-11-17).
- NEW (vòng 4 thêm 9: Export Excel/CSV đổi " thành ' trong Name/Description; Created có khoảng trắng cuối; CSV UTF-16 không header; Export không giới hạn theo trang; event đã gửi lưu recipient đã bung; Schedule tới giờ vẫn chạy với list bị xóa và báo 0 of 0; Cancel Broadcast mặc định Send Follow-up; event Canceled không xóa được; Follow-up không có tùy chọn list) (vòng 3 thêm 5: giới hạn tên 500 OK; đổi tên và Deactivate list không phá Template; Count Template 1725 lệch Review 315; Role picker 20 mục phải gõ tìm; AD Group Contact thành GUID) (13, thêm vòng 2: Draft theo list live và còn gửi được khi list bị xóa; nhãn "All Devices" sau khi lưu; Created và filter theo định dạng ngày workspace; Copy suffix "(2)" và "(1) (1)"; Count trống của một Smartphone); gốc vòng 1 (8): Delete list đang dùng thành công và Template hiện "Unknown Recipient List" 0; Save 400 (501 ký tự, khoảng trắng) đóng dialog không thông báo; Name toàn dấu cách qua được Next; không có Audit Create/Edit/Delete cho Recipient List; Deactivate/Activate confirm không có tên; Copy kế thừa Inactive và dialog "New Recipient List"; sort nhớ không có trạng thái none, filter ngày không nhớ; Include all không xóa dòng riêng lẻ.
- DIFFERS (1): `Broadcast_Templates_Clarification_Probe_20261117.md` Q-017.2 (Template giữ snapshot member, build 1160) bị thay bằng B36: Template theo list live (build 1250); cần BA (Q9). Ghi vào note module, không sửa test case workbook.
