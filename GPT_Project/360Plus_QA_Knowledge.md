# 360 Plus / 360 Aware — QA Knowledge Base (for ChatGPT Project)

Tổng hợp từ kho knowledge của workspace QA (snapshot chính 2026-10-23, bổ sung đến 2026-11-13). Đây là **kiến thức tham chiếu**, không phải requirement mới và không phải bằng chứng về build hiện tại.

**Nhãn nguồn:** VERIFIED = đã quan sát trên QA; USER-PROVIDED = người dùng cung cấp; INFERRED = suy luận; UNKNOWN = chưa biết. Không ghi nhãn = từ User Guide / ADO snapshot.
**Luôn kiểm tra lại trước khi kết luận:** trạng thái bug, số build, requirement hiện hành, license/role/setting của workspace.
**Không có trong file này (cố ý):** credentials, token, password, link phản hồi có token.

## Mục lục
A. Sản phẩm và môi trường · B. Navigation & UI chung · C. Security, Roles, Spaces · D. Settings, Date/Time · E. Dashboards · F. Map, Collects, Live Links · G. Alert Center & Rules · H. Reports, Exports, Audit Logs · I. Devices & Integrations · J. 360 Reach — Broadcast Events · K. Operational Log (Project Notes) · L. Routes / Map Elements · M. Chuẩn UI (filter chips, Figma, responsive, time, export) · N. Mẫu lỗi (defect patterns) · O. Dữ liệu biên/âm · P. Câu hỏi BA đang mở · Q. Quy ước test data & thông báo · R. Thuật ngữ & ID tham chiếu · S. Giới hạn của file này

---

## A. Sản phẩm và môi trường

- Sản phẩm: **360 Plus** (web, hãng/nhóm Appvity; module nền tảng "360 Aware"). Phạm vi tính năng theo story có ghi "Plus, Track, Protect, Collect và AFP" (các sản phẩm/edition cùng nền tảng).
- Release đang test trong kho: **R5.0 (build 5.0.0.xxx)**. Các build đã ghi nhận: 895, 907, 920, 942, 951, 972, 1016, 1019 (build tăng theo thời gian; luôn đọc build thực tế).
- **QA URL:** https://qaweb360plus.360awareqa.com/ . Route mẫu: `/aware/alerts-center/broadcast-events/list`, `/aware/workspace-settings/customize-reports`.
- **Số build:** Avatar > About → "Version 5.0.0.xxx". Dùng làm "Found In" cho bug.
- Workspace QA là **dùng chung** nhiều tester; sự kiện/data của người khác có thể xuất hiện. Tên workspace hiện thấy trong header export: `QA web 360plus` (chưa đối chiếu với nhãn UI — UNKNOWN).
- Đồng hồ header QA hiển thị **EST (UTC-5)**; người test ở **UTC+7** (lệch 12 giờ). Luôn ghi timezone khi nêu giờ.
- Tool phụ trợ: **Azure DevOps** (https://appvity.visualstudio.com/, project "360 Aware Web Project") cho story/task/bug; Figma cho mockup; Outlook + RingCentral để nhận email/SMS khi test Broadcast.
- Chủ test mặc định gán bug: Vu Nguyen. Tag trên bug: `Vu Nguyen`.
- Entry points phụ thuộc **license và setting**: Reach (Broadcast Events) cần license cho environment *và* bật cho workspace trong System Admin Portal; không thấy menu ≠ regression. Mapping/3D (Cesium)/Street View là add-on.

## B. Navigation và UI chung

- Điểm vào: sidebar/menu, Smart Search, toolbar. Nếu tên trong requirement khác UI → xác minh menu thực tế và workspace.
- Home: các khối Recent và Snapshot; nội dung phụ thuộc dữ liệu, quyền và tùy biến.
- Thao tác chung: search, filter, export, Quick Actions (menu theo hàng), Show/Hide Columns, Share Live Link — hiện/ẩn tuỳ màn hình, loại dữ liệu, quyền.
- Phân biệt: **filter** (tìm dữ liệu), **checkbox chọn hàng** (bulk action), **Quick Actions** (một hàng). Không giả định cả ba dùng cùng tập dữ liệu.
- Cách test list: đối chiếu số đếm, pagination, sort, selection, filter, export **sau khi dữ liệu tải xong**. Search: keyword đầy đủ, cắt chuỗi, xoá keyword, kết hợp filter; không kết luận Fail chỉ vì một keyword không có dữ liệu. Save → reopen để kiểm tra persistence; Cancel test riêng. Không suy hành vi giữa module chỉ vì UI giống nhau.
- Theme: Avatar > Theme Preferences — màu nhấn (blue, purple, **pink = mặc định**, orange, teal, black). Màu chip/nút/link theo theme của user, không cố định hồng.
- Responsive: xem mục M.4.

## C. Security, Roles, Spaces

- Mô hình dữ liệu: Workspace dùng **Site → Subsite**, **Team → Project**, hoặc cả hai. Đây là hai nhánh phân chia khác nhau, không hoán đổi tên.
- **Security Role** quyết định chức năng; **membership + phạm vi Space** quyết định dữ liệu. Role tùy biến có thể khác mặc định.

| Role mặc định | Phạm vi |
|---|---|
| Workspace Admin | Quản lý thiết lập workspace, user, role |
| Site Admin | Quản lý site và subsite con; thêm/xoá thành viên; tạo/sửa/xoá subsite theo quyền |
| Team Admin | Quản lý team và project con; thành viên; tạo/sửa/xoá project theo quyền |
| Subsite Owner / Project Owner | Quản lý nội dung và thành viên trong Space được giao |
| Editor | Sửa nội dung, command thiết bị trong phạm vi |
| Viewer | Chỉ xem trong phạm vi |

- Site/Team Admin **không tự có** quyền tạo thêm Site/Team hay xoá chính Site/Team mình quản lý. Owner Project/Subsite không tự tạo thêm/xoá chính Space đó. Project có thể đặt **ngày hết hạn access**.
- AD Groups chỉ hiện khi workspace bật AD groups; thành viên AD Group không có email thì không được thêm. Không gỡ riêng một member được cấp qua AD Security Group bằng workflow member trực tiếp.
- User chưa có role vẫn đăng nhập được nhưng chỉ vào Home và profile của mình. Chỉ Workspace Admin xoá user. Import Users không dùng để thêm/sửa Workspace Admin.
- Nút bị ẩn / Access Denied → xác minh quyền và license **trước** khi báo bug.
- Coverage gợi ý: role mặc định vs custom; direct membership vs AD group; quyền kế thừa; expiry; account không role.
- Bộ test case team (Spaces): Sites, Site Details, Subsites, Subsite Details, Teams, Team Details, Projects, Project Overview, Manage Map Elements, Manage Users. (Chi tiết từng case nằm ngoài file này.)

## D. Settings, Date/Time

- **Settings > General > Date & Time:** Date Format, Time Format (12h mặc định / 24h), Default Time Zone, Respect Daylight Saving Time; Preview cập nhật trước Save.
- Đổi format chỉ đổi **cách hiển thị**, không đổi timestamp/timezone/DST/filter range/schedule của subscription. Áp dụng cho màn hình và export hỗ trợ (kể cả Reports & Analytics, report trong Project). Không tự thêm giây nếu dữ liệu gốc chỉ có giờ/phút.
- **Account > Preferences > Date & Time > Use a 24-hour clock** chỉ điều khiển đồng hồ toolbar, **độc lập** với Time Format workspace.
- Ngoại lệ: date-only, duration, Original Record, raw source, timestamp bắt buộc fixed format. Device Forward dùng UTC.
- Setting workspace cần ghi lại khi test: Allow Device Move Without Archiving; Require Fixed Asset ID (thiết bị cũ thiếu ID có thể không Save Edit được); Require Unique Device / Map Element Names; Rename Device When Moved; SMS validation (Strict từ chối / Warning cảnh báo nhưng nhận / Disabled); Portal SMS inheritance; Media Player Ultra Low Latency (WebRTC; Firefox không hỗ trợ trong workflow này); Live Link policies (PIN, verification, expiry); mapping providers/add-ons.
- **Integrations:** cấu hình + Test Connection dịch vụ ngoài. Nút Test Connection **không read-only** (có thể gọi dịch vụ/gửi thông báo). Không sao chép credential.
- **Export header setting:** Workspace Settings > Customize > Reports > Exports — xem mục M.5. (Setting dùng chung: khôi phục sau test; trạng thái gốc từng ghi: OFF, Custom Text "Testing".)

## E. Dashboards (Interactive Dashboards, story 160260 / PLUS-4884)

- Layout: Full Screen Map, Split Screen Map, Custom Grid (legacy) **khác** Interactive Dashboard — không áp shared controls của Interactive cho widget legacy. Phạm vi dashboard: **Personal** (người tạo), **Assigned** (gắn Subsite/Project), **Global** (màn hình Dashboards). Availability không cấp thêm quyền dữ liệu/command.
- **Ma trận shared controls:**

| Widget | Scope | Time | Locations | Collect Type |
|---|---|---|---|---|
| Device Tracker | Có | Không | Không | Không |
| History | Có | Có | Có | Không |
| Collects | Có | Có | Không | Có |
| Camera Stream | Có | Không | Không | Không |
| Command & Control | Có | Không | Không | Không |
| Controller | Có | Không | Không | Không |
| Alerts | Không | Có | Không | Không |

- Control chỉ hiện khi ≥1 widget hỗ trợ; đổi control cập nhật **mọi widget tương thích** (kể cả nhiều instance cùng loại), không cần nối thủ công.
- **Scope:** chỉ chọn hierarchy/device có quyền; mở từ Project/Subsite thì bị giới hạn context đó; Clear xoá chọn, Apply áp dụng.
- **Time:** mặc định **Last 30 Minutes** (trừ Saved View khôi phục). Rolling kết thúc ở hiện tại; Today/Yesterday theo timezone workspace; Custom dùng Apply Range.
- **Locations** = giới hạn số record gần nhất **cho mỗi device** (không phải geographic filter): 1,2,3,5,10,20,30,All; default All. Thứ tự: Scope chọn device → Time chọn record hợp lệ → Locations cắt số record. History List/Map/Split phải cùng tập record.
- **Collect Type:** All collects, Video, Audio, Image. Collects cần device trong Scope; chỉ đổi Time không tự lấy collect của mọi device.
- Camera Stream bỏ qua device không camera; "Access Denied" khác "No camera selected". Alerts không đổi theo Scope; click alert không điều khiển widget khác. Device Tracker là current/latest-known nên không đổi theo Time.
- **Editor:** Auto Fit / Resize Manually có giới hạn riêng; đổi New row layout không sắp lại row cũ; Duplicate Widget tạo instance độc lập (giữ type/size/settings/toolbar); Save giữ layout+config, Cancel bỏ thay đổi, Preview ẩn công cụ sửa.
- **Saved View:** lưu shared controls + presentation hỗ trợ; không tạo dashboard mới; relative time vẫn relative khi restore, Custom giữ start/end; không mở rộng quyền/scope. **Default View không xoá được.** Xoá view cần quyền Edit dashboard (Assigned dùng "Dashboards (Assigned) Edit", không cần Delete dashboard). Xoá view Assigned/Global ảnh hưởng mọi người dùng view đó.
- Regression gợi ý: hai instance cùng loại; control không được hỗ trợ; restore view có device mất quyền; dữ liệu ngoài Project; Save/Cancel; đổi row layout; relative vs custom time.
- Kho lịch sử: story có 33 task / 235 bug (tham chiếu riêng, V5.0 scope).

## F. Map, Collects, Live Links

- Map hiển thị device, map elements (geofence, POI, route), collects, overlays trên basemap. Basemap/overlay phụ thuộc Portal/license; Cesium 3D là add-on; KML Network Links quản lý riêng.
- **Collects** có 4 view: Grid (thumbnail), List (chi tiết), Map, Split (đồng bộ list+map). Filter: Date Range, Device Select, Collect Type, keyword.
- Collects **Split View:** pan/zoom **không tự áp** vùng; phải bấm **Search This Area**; sau đó có indicator + số kết quả; xoá indicator chỉ bỏ geographic filter, giữ filter khác. Không áp quy tắc này cho map khác.
- Collect viewer: phát audio/video, chuyển collect, Info, thêm Note. Địa chỉ, GPS/MGRS (MGRS theo preference), device, timestamp là dữ liệu nguồn cần đối chiếu.
- **Downloads:** thường tải trực tiếp; cấu hình hashing/password protection chuyển sang Activity + ZIP bảo vệ; download trong Activity có hạn **14 ngày** (kiểm tra build/setting); Collect Genetec có thể "Queued" và màn hình download riêng. Không suy ra thành công từ toast — kiểm tra file thực tế.
- **Live Links:** Manage > Live Links quản lý link có sẵn; tạo từ item muốn chia sẻ. Recipients: mobile, email, registered user. Permissions: **PIN 4 số**, expiry theo policy, có Preview trước Share. Cảnh báo "unverified recipient" theo policy verification (user có email+mobile có thể phải verify cả hai). Reset PIN / Delete là thao tác thay đổi. Link Genetec collect: live feed có thể bị gián đoạn/tiếp quản tạm thời (đặc thù provider).
- Chỉ gửi link tới recipient QA được duyệt.

## G. Alert Center và Rules

- **Rules** tạo trong Subsite hoặc Project; wizard: Details → Trigger → Alert → Recipients. Trigger/Conditions quyết định khi nào có alert; Actions có thể phát command tới thiết bị. Chỉ tạo rule hoặc mở trang cũng có thể gây side effect khi trigger hoạt động.
- Nhóm trigger: Check-in, Collect, Note Submitted, Geofence, Proximity, Route, SOS, Device Specific, FEMA IPAWS — mỗi nhóm có field/điều kiện riêng, không tái dùng expected result giữa các nhóm.
- Check-in vs **Missed Check-in** (hiệu lực ngay khi tạo rule, không cần check-in ban đầu). **Ignore Duplicates** giảm cảnh báo trùng trong khoảng cấu hình (không đồng nghĩa mất event hợp lệ). C2 device/model đích phải phù hợp capability, permission, ngữ cảnh; "Trigger Device" có quy tắc riêng.
- **Note Submitted:** xét **new note** trong đúng Subsite/Project; lọc theo một/nhiều Note Template; bỏ trống template = mọi new note trong context; **edit note cũ không trigger**. Operational Log có trigger hay không phải theo story/bug hiện tại.
- **Alert Center:** *Info Alerts* (thông tin) vs *Action Alerts* (cần ownership; trạng thái Unassigned, Assigned, Resolved + custom). **Resolve cần resolution message.** Gán Action Alert có thể gửi email/SMS cho assignee. *Insights and KPIs:* range Month/Quarter/Year/custom, so sánh kỳ trước. Filter/search theo field; Rule Name có thể ẩn mặc định; multi-status filter phải test cùng date/device/rule filter.
- Alert details: live map, device, last known location, alert location, collect, activity — phân biệt **vị trí tại lúc alert** vs **last/current device location**.
- Tránh kích hoạt SOS/command thật ngoài phạm vi test. Broadcast Events không hiện → kiểm tra license Reach.

## H. Reports, Exports, Audit Logs

- **Report families:** Movement & History (Common Stops, History, LBS, Stops); Alerts & Events (Alerts, Events); Evidence (Chat, Collects Detail, Collects Summary, Logs, RF Survey); Sharing (Device Forward, Live Links); **Audit Logs** (All Events, Access Control, Login, Record Management, Sharing and Downloads). Mỗi report có filter và ý nghĩa record riêng (Stops ≠ raw History; event date ≠ last-update date).
- Workflow: chọn report → context/device/time/filter → list hoặc map → export. Report hỗ trợ map filtering: đọc hướng dẫn apply trước khi kết luận.
- **Subscriptions:** Start Time, Duration, Deliver Time, Last Run Result, creator/device/format. So với timezone & time format **workspace**, không dùng preference đồng hồ toolbar.
- **Verification export:** lấy expected dataset từ filter đã áp; kiểm tra row count + giá trị trong file; schema riêng cho CSV/Excel/JSON; hidden columns có thể ảnh hưởng khác theo format (Users guide chỉ bảo đảm Show/Hide Columns tác động CSV); phân biệt export trực tiếp vs ZIP bảo vệ/Activity.
- Audit: kiểm tra actor, action, đối tượng, thời điểm, loại audit. History nghiệp vụ ≠ Record Management audit.
- Chat report: cột Date là UTC hay giờ user? (BA-30 mở).

### H.1 Audit Logs > Record Management > Broadcast Events — format kỳ vọng (USER-PROVIDED workbook mẫu, 2026-10-29)
Cột: Username | Event Name | Event Description | Entity Type | Entity Name | Additional Information | IP Address | Session ID | Date/Time.

| Hành động | Username | Event Name | Entity Type | Entity Name | Additional Information | Session ID |
|---|---|---|---|---|---|---|
| Create event | email user | Create Record | Broadcast Event | event id | tiêu đề event | UI session id |
| Edit event | email user | Edit Record | Broadcast Event | event id | `Field(s) Changed: [Field]: [Previous] => [New]` (vd `Priority: Critical => High`) | UI session id |
| Delete event | email user | Delete Record Permanent | Broadcast Event | event id | tiêu đề event | UI session id |
| Response bởi UI user | email user | Create Record | Broadcast Event Response | event id | `[Response] - [Comment]` | UI session id |
| Response qua email link | email người nhận | Create Record | Broadcast Event Response | event id | như trên | `N/A - Email link submission` |
| Response qua SMS link | số mobile người nhận | Create Record | Broadcast Event Response | event id | như trên | `N/A - SMS link submission` |
| Response qua push | email user | Create Record | Broadcast Event Response | event id | như trên | `N/A - Push submission` |

- Event Description: "Log entry for each time a user creates a new record." / "...edits an existing record." / "...permanently deletes a record."
- Mong đợi từ ADO: 163466 (email response: Username = email dùng để phản hồi, không phải "mobile"); 163467 (SMS: Username = số điện thoại); 163468 (questionnaire: `[Question] - [Answer] - [Comment]`); 163501 (Edit hiển thị tên field Category/Priority và giá trị dễ đọc, không phải `categoryId`); 163389 (Create Record: Additional Information = tiêu đề event); 163229 (response phải được audit; entity type "Broadcast Event Response"). Phần lớn Closed — **Closed không phải bằng chứng đã fix: retest**.
- Quan sát build 942 (VERIFIED): Username "mobile", Session ID trống, Additional Information "Acknowledged Message - " (thiếu comment); Create Record thiếu title; Entity Type filter đã có "Broadcast Event Response". Chưa test: SMS, push, Edit Record, Delete Record Permanent.
- Chưa rõ (BA): "Acknowledge Message" (mẫu) vs "Acknowledged Message" (build) (BA-05); giá trị Session ID "N/A - …" chỉ có trong workbook mẫu (BA-15).
- Cách tìm: Reports > Audit Logs > Record Management, tìm theo event id.

## I. Devices và Integrations

- Nhóm thiết bị: Cameras, Sensor Kits, Smartphones, Smartwatches, Trackers — mỗi loại có workflow tạo/đăng ký, tab chi tiết, capability khác nhau. Không giả định command/config tồn tại trên mọi model.
- Manage > Devices: quản lý record thiết bị (mặc định mở với 3 filter Status: Active, Inactive, Deleted; dữ liệu QA ~1.5K thiết bị). Có 84 trang deviceHelp theo model (chưa review từng trang).
- Test theo capability: ghi device type/model/app/firmware, online state, project/subsite, quyền command. Phân biệt: **lưu cấu hình ở web → command enqueue/sent → ACK → cấu hình thực sự áp dụng**; UI Save không chứng minh thiết bị đã nhận.
- Move/archive, fixed asset validation: đọc setting workspace trước.
- Camera/streaming: xác minh provider, camera capability, credentials (do người dùng quản lý), permission, live/recorded.
- Integrations: ghi provider + trạng thái kết nối; không copy secret; Test Connection/command chỉ khi được giao phạm vi.
- Ghi chú tester (chưa xác minh): validate số điện thoại (vd `123ABC`), Web Service URL không hợp lệ, email message trống, mask password ở Device Forward (BA-21, BA-31).

## J. 360 Reach — Broadcast Events (story 161037 / PLUS-5207, R5.0)

Phạm vi snapshot: 1 story, 34 task, 181 bug. Phần lớn bug lịch sử đã Closed.

### J.1 Điều kiện và flow
- Cần license Reach (environment) + bật Reach cho workspace (System Admin Portal). Workspace Admin hoặc user được chỉ định qua *Broadcast Event Management* quản lý Broadcast. Không thấy menu không đủ chứng minh regression (xem bug 162963/162394/162557).
- Chuẩn bị: **Recipient Lists** (Settings > Customize), **Broadcast Templates** (Settings > Templates > Broadcasts). Tạo event ở Alert Center > Broadcast Events.
- Wizard: **Details → [Questionnaire] → Recipients → Review → Send hoặc Schedule** (Save Draft có sẵn). Dialog = `mat-dialog-container`. Nút tạo event = **`+`** góc trên phải list (click lần đầu có thể chỉ hiện tooltip).
- Details: Broadcast Template (combobox, QA có ~88 option), Title/Subtitle/Message, kênh Push/Email/SMS (switch), Response Mode, Upload PDF, **Category** và **Priority** (Priority mặc định theo Category; Next bị disable đến khi chọn cả hai). Template **ghi đè** giá trị mặc định/dữ liệu đã nhập. Chỉ có một template mặc định.
- Kênh: Activity and Push, Email, SMS (mặc định bật cả ba). Tắt hết → validation + chặn điều hướng đến khi bật ≥1 kênh; Cancel vẫn dùng.
- **Response Mode:** None, Standard Response, Questionnaire.
- **Questionnaire:** loại câu hỏi Short text, Single select, Multi-select; Required mặc định off; **Display Rule** dùng câu trước đó (không nhất thiết câu liền trước; không áp cho câu đầu). Reorder bằng kéo; không cho đưa câu lên trên câu nguồn rule ("can not be moved ... display rule dependencies"); không xoá câu đang dùng làm nguồn rule. Edit nạp giá trị, Save disabled đến khi có thay đổi. Add Question với Single selection không có option bị chặn "Invalid Answers" (build ≥1016; trước đó BA-04). Next cần ≥1 câu hỏi.
- Hiện thông tin: Task 161134 ghi Make a Copy mở **Info** step, bug 162353 yêu cầu mở **Details**; bug 162350 yêu cầu bỏ tab Info — mâu thuẫn nguồn, xác nhận baseline.
- Priority/Category: tham chiếu 161040, 161751, 162079.

### J.2 Recipients và Estimated Reach
- Chọn: User, AD Group, Security Role, Smartphone, số điện thoại, email, Recipient List. "Include all workspace users" làm User/AD Group và Security Role search unavailable; "Include all workspace smartphones" làm Smartphone search unavailable.
- **Estimated Reach** đếm duy nhất recipient có ≥1 kênh khả dụng trong các kênh đang bật. Delivery loại trùng theo kênh; AD Group/Security Role là **nguồn động** — resolve khi gửi, kể cả Scheduled (task 161203; mô tả trong vài task nói "lúc tạo" → điểm cần thống nhất khi test Scheduled).
- Recipient List: tên duy nhất trong workspace, có trạng thái active/deactivated, không xoá khi đang dùng.
- UI: thêm email/mobile bằng ô nhập + **Enter**; dropdown "Recipient List" có checkbox (tick = thêm list; Escape giữ dialog); checkbox header chọn tất cả, "Remove selected" xoá hàng đã chọn.
- **Đếm ở Review** (rule từ user 2026-10-30): mỗi user chọn → **Email +1** (username là email); **SMS +1 chỉ khi profile có số điện thoại**; **Push** tính khi user đã đăng nhập mobile app — một user có thể hiện Push = 15 và **đó là bình thường, không phải bug** (BE không biết đăng nhập ở đâu). Chỉ so Email (1/user) và SMS (có/không số).
- Mobile VoIP: Enter lần 1 hiện "Warning - Invalid mobile number, type is VoIP." và chưa thêm; Enter lần 2 thêm (BA-47 mở).
- Tìm user có dấu nháy đơn (`Testing' User 23`) **không bao giờ trả kết quả** → bug 163543 (New) — dùng từ khoá không có dấu `'`.
- **Template có thể tự thêm recipient** (QA từng gặp: template thêm 21 người, Review Total 22; BA-08 mở). Sau chọn template luôn đọc Review; xoá hàng thừa ở bước Recipients (chọn tất cả, bỏ tick hàng của mình, Remove selected) và đọc lại Total.
- Bug mở liên quan: 162999 (list recipient của template hiện user/smartphone inactive).

### J.3 Vòng đời event
- Trạng thái: **Draft**, **Scheduled**, **Active**, **Completed**, **Canceled**.
- Quick Actions theo trạng thái (VERIFIED): Draft = Edit, Make a Copy, History, Delete; Scheduled thêm Cancel; Active = Make a Copy, View Details, History, Complete, Cancel, Send Follow-Up; Completed = Make a Copy, View Details, History, Send Follow-Up; Canceled = Make a Copy, View Details, History.
- **Make a Copy** tạo Draft ngay (kể cả khi huỷ dialog); copy giữ channels + Response Mode (bug 163340 fixed ở 942) và Draft hiện ngay không cần reload (163341). Recipients có/không được copy: BA-09. Tự xoá bản copy của mình.
- **Schedule:** thời điểm quá khứ được chấp nhận và gửi ngay (BA-01, không dùng); date picker làm xám ngày quá khứ, ô ngày không nhận gõ tay; ô giờ nhận gõ (hh:mm + nút AM/PM).
- **Follow-up / Complete / Cancel:** Complete và Cancel mặc định "Send Follow-up" (cần reason; Recipients "All original recipients (N)"; kênh điền sẵn từ gốc; title điền sẵn bằng title mới nhất). "No Follow-up" ẩn form + thông báo "No follow-up message will be broadcasted to recipients." Send Follow-Up trên event Completed mở với mọi kênh tắt và Response Mode None. Follow-up có thể chọn nhóm recipient.
- Activity hiện tại được **cập nhật** (không tạo item mới): user recipient chỉ có **một** item/event; follow-up đổi thành "Updated Broadcast - <title mới>" (B002-REACH-11). Push mới trỏ vào Activity đó; SMS/Email mới phát sinh. Chỉ **user recipient** có Activity item (recipient chỉ email/SMS thì không).
- Phản hồi: response mới nhất của recipient là response hiện tại; thời gian, comment, thống kê cập nhật real-time khi Active. Link phản hồi gốc của event đã Complete/Cancel chỉ hiện nội dung (không control, không message). Response page: `/broadcast-event-response` (mở từ nút email "Respond to Broadcast", tab mới).
- Bug mở (loại trừ khi test, trạng thái ghi nhận 2026-10-30, **re-check**): 163539 (Share Live Link, user nhiều location), 163542 (Recipients Location hiện >6 chữ số thập phân), 162999, 163509 (response page tải mãi sau khi license Reach hết hạn).

### J.4 List, Details, History
- List: `/aware/alerts-center/broadcast-events/list`; Details `/<id>/list`; History `/<id>/history`. List range: Today / Week / Month / All (+ "..." > Date Range); sort + range lưu theo user; "All" (~430 event) tải 10–25 giây.
- List hiện cập nhật gần nhất của event; search theo title; chip filter Category/Priority; card trạng thái chọn được; Export (CSV/Excel, Broadcast Events và Recipients còn JSON); Show/Hide Columns.
- Hành vi sort đã biết (không phải bug): server collation (title trống lên đầu), Priority theo alphabet, Delivery Channels không sort được.
- Details (operator): bảng recipients + Response, Response Time, Additional Comments; đáp án Questionnaire là các cột Question 1..N (theo thứ tự câu hỏi đã sắp lại). User nhiều device hiện Location = "Multiple" + icon info. Cột Recipients Location/Address/Reported Ago là "—" nếu response page không nhận được vị trí trình duyệt (response từ automation → "—"; điện thoại thật chia sẻ vị trí → có toạ độ) — BA-46 mở.
- **History** (mặc định mới nhất trước): Draft Saved, Event Scheduled, Event Sent, Follow-Up Sent, Event Completed, Event Canceled. **Complete/Cancel kèm follow-up = MỘT dòng** ("Event Completed"/"Event Canceled"), không có "Follow-Up Sent" riêng (B003-HIST-02); follow-up độc lập = "Follow-Up Sent". Reason gắn vào activity và export đầy đủ. Routine edits không tạo entry mới. Activity Date đúng khi có gửi; **không follow-up thì giữ giờ gửi cuối** (failure F-5).
- **Lỗi còn tái hiện ở build 1016 (VERIFIED):** Complete không cập nhật Activity Date của History và Sent Date của list (rule B002-REACH-04, B003-HIST-03; bug 163339 New — lần đọc 2026-10-30 gặp TF401232, xem lại quyền trước khi file lại); dòng "Event Sent" hiện Response Rate / Need Help **hiện tại** thay vì tại thời điểm hoạt động (BA-48).
- Đã **fix/PASS** ở 1016: số đếm header = số dòng khi lọc Category/Priority (162344); Make a Copy giữ channels/Response Mode (163340); Draft hiện ngay (163341); Add Question Single-select không option bị chặn; đáp án questionnaire hiện thành cột.

### J.5 An toàn khi gửi (xem thêm mục Q)
- Email trực tiếp tới recipient QA được duyệt: Review 1 / Push 0 / Email 1 / SMS 0; email đến Outlook ~2 phút. Complete/Cancel không follow-up thì không gửi gì. Draft/Cancel không lưu là an toàn; "Send Now" không hoàn tác.
- Escape khi menu hàng câu hỏi đang mở sẽ đóng cả wizard mà không lưu (như Cancel, không hỏi xác nhận).

### J.6 Token thay thế và nội dung
- Subtitle/Message hỗ trợ token (vd `[category]`, `[priority]`, `[Workspace Name]`) — token đã biết được thay (quan sát trên response page/Activity; bug lịch sử 162340 token hiện thô). Token lạ giữ nguyên (cần quan sát).
- Typo lịch sử trong tên template: "Questionaire" (CS-013).

## K. Operational Log (story 162320 / PLUS-6000, Projects Notes R5.0)

Phạm vi snapshot: 7 task, 61 bug, 1 story Mobile liên quan. Guide người dùng **không** có mục Operational Log — dùng story 162320.

- **Loại note:** New Note có *Standard* và *Operational Log*; tiêu đề dialog đổi theo loại/trạng thái tạo-sửa. List có cột Type (bên phải Title) và Last Update (ngày giờ sửa gần nhất). (Tasks 162321, 162434)
- **Info tab:** title, nội dung note chung, Note Template, Warrant (theo quyền/validation của Standard Note). Template và Warrant áp dụng cho cả log; Warrant không bắt buộc. Entries/media/revisions ở **Log tab**. (162322, 162435)
- **Entry:** Date and Time mặc định hiện tại; Note text lớn; Collect hiện có hoặc media upload mới + mô tả media; Creator và Date/Time Created tự gán. Chỉnh sửa tạo **revision mới**, giữ entry gốc; nhiều người thêm/sửa/xoá entry trong cùng log.
- **Alias:** user có Alias thì entry/revision chỉ hiện Alias; không có thì hiện tên thật. Notes list có thêm Full Name, Title, Username, Email, Mobile, Phone trong Show/Hide Columns. (162661, 162664)
- **Table only** (Timeline đã loại khỏi scope). Cột: Date and Time Created, Note, Creator, Collect Name, Collect Type. **Một entry = một hàng** kể cả nhiều Collect; hiện đầy đủ tên Collect cách nhau dấu phẩy, từng tên click mở Collect; Type theo cùng thứ tự, giữ type lặp, không gom, không "+N"; không có Collect → gạch ngang dài ở cả hai cột. Hover Note bị rút gọn xem đầy đủ.
- **Search/filter:** keyword theo Note; filter Creator, date/range, có/không có media.
- **Revisions & export:** mặc định hiện revision mới nhất, xem được revision trước + Creator + thời điểm; Export Excel/CSV; chỉ export revisions khi đang hiển thị revisions; mỗi entry/revision giữ đủ cặp Collect Name–Type đúng thứ tự, không cắt.
- Bug lịch sử đáng nhớ: Collect name không click riêng (163105), cột bị clip (163106), ô Collect rỗng thiếu em dash (163107), tên hiển thị Collect tuỳ chỉnh bị thay bằng tên file nội bộ sau khi lưu & mở lại (163129).
- Ticket [NOTE] về export dữ liệu chưa lưu/revision trước khi lưu: đọc cả discussion, đừng tự biến thành yêu cầu bắt buộc. Một số bug phụ thuộc (Alert Details, Alias trong SRA) nằm trong story nhưng không hẳn là UI Operational Log.
- Note Submitted rule có áp dụng cho Operational Log không → xác minh theo story/bug hiện tại.

## L. Routes / Map Elements (story 162329; task 162331 PLUS-6015; BE 162433; mockup 162332 / Figma PLUS-6016) — build 5.0.0.1019, VERIFIED

- **Dev note:** tạo bằng bản đồ, vẽ tay, thêm/di chuyển/xoá điểm, tuỳ biến đường, preview *chưa giao* khi test → ghi **NOT TESTED**, không FAIL, đến khi dev xác nhận đã giao.
- Flow: Details (Name*, hai thẻ "Follow streets" / "Draw manually") → Route step → Create. Follow streets: Add Destination (Places autocomplete, địa chỉ thay text gõ); Add Destination disabled đến khi hàng cuối điền; Next chỉ bật khi có đủ 2 destination; xoá còn 1 hàng thì trash và Next bị disable. Hàng destination: tay kéo, pin, input, trash, đường nối chấm.
- Line style (7, single-select): Solid, Dash, Dash Dot, Dotted, Arrows, Cordon Inner, Cordon Outer — lưu và khôi phục ở Overview/Edit. Màu: gồm Bright Yellow (255,255,0), Brown (139,69,19). Thickness 1–20 px bước 1; Transparency 0–100% bước 1 ("Transparency 100%" = đục).
- Route đã lưu xuất hiện ở Manage > Map Elements (icon vàng); Overview sửa được (Cancel/Save); form Edit Route trên map chính (Edit mode > click route). Sau Create: panel đóng, ở lại add map, không message/redirect.
- Khác biệt với Figma = **DESIGN_CLARIFICATION**: stepper "Details" vs "Detail"; không có hàng destination rỗng mặc định; placeholder "Enter location or destination" vs "Choose destination"; mặc định 5 px vs 3 px; màu mặc định Blue; swatch White không có viền (20×20, border 0, vô hình trên nền trắng — nên hỏi Design); không redirect sau Create.
- Ứng viên lỗi hành vi (chưa file): Overview không highlight màu đã lưu (Edit Route thì có vòng); map chính vẽ nét liền bất kể line style.
- Bẫy khi automate: ô search Manage > Map Elements giữ text cũ (xoá trước khi gõ); `.click()` JS trên nút line style hiện 2 nút sáng, click thật mới single-select; kéo destination xuống không reorder (do tool), kéo lên được; right-click map chỉ hiện menu chung (Chat from Map, Create Map Element, New Bookmark, New Emitter Location...).
- Mẫu bug Route edit (R5.0 Route Enhancements): 163706, 163732, 163733, 163734 (Closed), 163739 (Active); trạng thái Maps 163599–163659.

## M. Chuẩn UI và quy tắc kiểm tra

### M.1 Filter chips (VERIFIED 2026-10-22; DOM `mat-chip-listbox[aria-multiselectable]`)
- Nhóm có **đúng 2 chip → single select** (Shared & Forwarded, Assignment, Last Reported). Nhóm **>2 chip → multi select** (Status, Collect Type, Category, Priority, Layout, Type). **Ngoại lệ:** nhóm preset date-range (Today / Yesterday / Previous 30 Days / Date Range) là single select dù có 4 chip. Trang vi phạm = defect (báo tên nhóm, số chip, mode quan sát).
- Single: click chip để chọn; click chip kia thay thế (không bao giờ cả hai); click lại chip đang chọn = xoá (không filter nhóm đó). Multi: mỗi click toggle riêng chip; mọi tập con hợp lệ (kể cả rỗng); rỗng = không giới hạn (không phải "hiện không gì").
- Mỗi lựa chọn cập nhật list, stat cards, row count **ngay**, không reload.
- Trạng thái: có filter → nút header "N filters applied" (số ít "1 filter applied"), tiêu đề panel "Filters (N)", link "Clear All", nhãn nhóm có "(n)" + "Clear", chip chọn có màu nhấn + dấu check; không filter → nút "Filter", "Filters", không Clear All, chip xám. "Clear All" ≠ mặc định của trang (Manage > Devices mở với 3 filter Status; Clear All hiện toàn bộ ~1532 hàng).

### M.2 So sánh Figma / mockup (Visual Design Policy)
- **FAIL** chỉ cho hành vi/usability (cắt, chồng, control vô hình/không truy cập, vỡ responsive, sai state hover/disabled/empty/loading/error, sai dữ liệu) hoặc khác biệt ghi trong AC. **DESIGN_CLARIFICATION** cho text/spacing/size/default/màu/layout khi không có Figma đã duyệt hoặc tolerance. **Không tính:** anti-aliasing, màu theo theme, độ dài nội dung. **NOT TESTED** nếu không đo / không full-scale.
- Báo cáo: mỗi dòng một khác biệt (element, giá trị UI đo được px/rgb/nhãn, giá trị Figma, phân loại); nêu tên frame Figma và bản đã duyệt hay chưa; ghi browser, viewport, zoom. Hành vi phát hiện trong lúc check visual → báo riêng thành candidate bug.

### M.3 Layout / dialog (CS-004, bài học PLUS-5791)
- Đo `getBoundingClientRect` (tiêu đề/field vs nút footer) và so với dialog anh em; báo px. Chỉ nhìn DOM không đủ để khẳng định UI/UX.

### M.4 Responsive (task 162729 / PLUS-6058)
- 6 lớp: **<600, 600–959, 960–1279, 1280–1439, 1440–1599, ≥1600 px** (viewport).
- <1280: navigation chính ẩn mặc định, mở dạng overlay nổi; dim phủ trang mà không đẩy/resize nội dung. ≥1280: navigation cố định, secondary menu đã chọn được ghim. Có control mở navigation ở chế độ overlay (từng regression: drawer gộp legacy quay lại dưới 1280).
- Cách test: resize cặp biên (599/600, 959/960, 1279/1280, 1439/1440, 1599/1600), đọc `innerWidth` bằng JS; mỗi độ rộng kiểm: overlay vs cố định, nội dung không bị dịch (so `left`), không cuộn ngang (`scrollWidth <= innerWidth`); dialog Broadcast Create + Review ở 1280 và 1600 (nút canh với mép nội dung); khôi phục kích thước cửa sổ; ghi viewport. Nút Next ở Review có thể đổi vị trí theo chiều cao → chụp trước khi click.

### M.5 Excel/CSV export header (VERIFIED build 907, bug 163174 / PLUS-6200)
- Setting: Workspace Settings > Customize > Reports > Exports. Chuẩn tham chiếu: **Alert Center > Action Alerts > Export > Excel** (người dùng xác nhận đúng); mọi export khác phải khớp. Không có requirement viết — đây là expectation làm việc.
- **Include Header OFF:** không khối header; hàng 1 = tiêu đề cột. **ON:** Custom Text + 5 toggle (Workspace Name, Report/List Name, Devices, Date Range, Export Date/Time); mỗi toggle chỉ điều khiển dòng của nó; Custom Text luôn in; tất cả toggle tắt → header chỉ Custom Text (vẫn merged hàng 1, tiêu đề cột ở hàng 2). Toggle Devices không in dòng `Devices:` ở các export list (Action Alerts, Broadcast Events, recipients/history, Recipient Lists, Manage > Devices) — coi như không áp dụng.
- Layout ON: hàng 1 = một ô merged A1→cột cuối nhiều dòng (Custom Text, `Workspace Name:`, `Report/List Name:`, `Date Range:`, `Export Date/Time:`); hàng 2 = tiêu đề cột; dữ liệu từ hàng 3; số hàng = dữ liệu + 2 (có thể thừa 1 hàng trống). Đọc file bằng Excel COM (parse XML tay làm lẫn shared string).
- **Date Range** `dd/MM/yyyy HH:mm - dd/MM/yyyy HH:mm` theo giờ workspace (EST):

| Preset UI | Giá trị header |
|---|---|
| Today (Broadcast Events) | 00:00 → 23:59 cùng ngày |
| Week | Chủ nhật 00:00 → Thứ bảy 23:59 |
| Month | 01/mm 00:00 → ngày cuối **22:59** (22:59, không phải 23:59; Action Alerts cũng vậy ⇒ chuẩn) |
| Quarter (Action Alerts) | 01/10 00:00 - 31/12 23:59 |
| Year (Action Alerts) | 01/01 00:00 - 31/12 23:59 |
| Custom | start 00:00 → end 23:59 |
| All | dòng `Date Range:` để TRỐNG |

  List không có date filter (event Recipients, event History, Manage > Devices) cũng in `Date Range:` trống. Recipient Lists dùng filter Created.
- Số hàng dữ liệu phải bằng count UI cùng filter. Report/List Name: Broadcast Events = `Broadcast Event`; event Recipients = `Broadcast Recipient Response`; History = `Broadcast Event History`; Recipient Lists = `Recipient List Template`; Action Alerts = `Action Alert List`.
- UI (không phải lỗi export): nhãn Quarter "Oct - Jan 2026", Year "Jan - Jan 2026" nhưng range export đúng. Toolbar: icon Export → CSV/Excel; menu "..." có Date Range (click start rồi end rồi OK). CSV Broadcast có UTF-16 (mẫu lỗi lịch sử).
- Test nhanh: bật Include Header + Save → export từng preset (cách nhau 4–5 giây, click trong batch có thể bị bỏ) → đọc từng file → so header + số hàng với UI → **khôi phục setting**.

### M.6 Thời gian / timezone
- Header QA = EST (UTC-5); user UTC+7. Audit Log Date/Time và operator Response Time dùng cùng đồng hồ với header, định dạng `yyyy-mm-dd hh:mm`.
- Lỗi lịch sử: filter ngày của Audit Logs gửi sai UTC start/end khi DST bật (160972, Closed); license expiry hiển thị sớm một ngày khi test timezone/DST (163095); 163697 (Active, offset trang report khi DST), 163757 (New, export cố định UTC-6 Alberta), 163721 (EPS support). DST Mỹ đổi đầu tháng 11 ⇒ retest filter ngày và schedule quanh mốc đó.
- Evidence thời gian: ghi giờ header, range đã chọn, timezone trình duyệt (`Intl.DateTimeFormat().resolvedOptions().timeZone`), format workspace/user (khôi phục nếu đổi). Timezone tham chiếu cho evidence/schedule: BA-14 mở.

## N. Mẫu lỗi (từ ~758 bản ghi ADO + phiên 2026-10/11) — khi thấy 1 lỗi thì quét 4–5 màn anh em

| Mẫu | Quét gì | Ví dụ |
|---|---|---|
| Count/badge/header ≠ số dòng (nhất là khi lọc) | card header, "N filters", row count sau mỗi filter | 162344 |
| List/card không refresh sau hành động | Make a Copy, Cancel, Complete, delete, save draft | 163341 |
| Mất dữ liệu khi copy/clone | channels, response mode, recipients, PDF, questions | 163340 |
| Audit log thiếu/sai actor/sai text/ID thay vì text/trùng | Create/Edit/Delete, Username, Additional Information, Session ID | 163229, 163389, 163466–163468, 163501, 163230, 163231 |
| Date/time/timezone/DST | filter UTC, export header, schedule, expiry | 160972, 163095, 163174 |
| Export header/file | Include Header on/off, cột, số hàng vs UI, UTF-16 CSV | 163174 |
| Permissions/roles | mỗi role × action; license Reach ẩn entry | 162963 |
| Responsive/layout | 6 lớp độ rộng | 162729 |
| Wording/icon/tooltip/placeholder | typo template, tooltip, dialog xoá | CS-013 |
| Template ghi đè/copy | template đặt mode/channel/recipient/PDF | CS-011 |
| Notification channel mismatch | Push/SMS/Email vs Review, text Activity, layout SMS | CS-007 |
| Route edit trên map | kéo destination, vẽ lại sau Pen drag, màu | 163706, 163732–163739 |
| Checkbox/selection state không phản ánh | tick trong picker, dropdown | 163355 |
| (Ghi chú tester, chưa xác minh) Validation input | số điện thoại, URL, file type, field trống | SITE-DETAILS-AUTO-327, 649, 618 |
| (idem) Unicode | tên/mô tả có dấu, CJK | SITE-AUTO-068; SUBSITE-AUTO-011 |
| (idem) Overlay/menu focus | một menu một lúc, click ngoài/Escape không áp dụng | SITE-AUTO-105, 109 |
| (idem) Paging state | đổi page size về trang 1, total đúng | SITE-AUTO-173 |
| (idem) Mask credential | password trong form được mask | SITE-DETAILS-AUTO-650 |

Công thức quét: tìm cùng từ khoá trong index bug → liệt kê màn liên quan → chạy mỗi màn một lần cùng dữ liệu → ghi P/F từng màn → file hoặc comment theo quy tắc bug (không trùng).

## O. Dữ liệu biên / âm (prefix `AI_QA_TEST_`; expected viết từ requirement, nếu không có → NEEDS CLARIFICATION)

| ID | Field | Giá trị thử | Kỳ vọng |
|---|---|---|---|
| TC-NEG-01 | Title | rỗng; 1 ký tự; >300; chỉ khoảng trắng; HTML `<b>x</b>`; emoji; tiếng Việt có dấu | bắt buộc theo label; không vỡ layout; escape trong email và response page |
| TC-NEG-02 | Token Subtitle/Message | `[category]`, `[priority]`, `[Workspace Name]`, `[foo]` | token biết được thay, lạ giữ nguyên (cần quan sát) |
| TC-NEG-03 | PDF | sai loại (.png), 0 KB, rất lớn, 2 file | chỉ PDF, 1 file; lỗi rõ (giới hạn size cần BA) |
| TC-NEG-04 | Email recipient | sai format, trùng, trùng email user | sai bị từ chối; trùng không đếm đôi ở Total |
| TC-NEG-05 | Mobile | số được duyệt, VoIP, có/không mã quốc gia | VoIP có thể bị cảnh báo (BA-47) |
| TC-NEG-06 | Schedule | quá khứ, ngay bây giờ, xa tương lai, ngày ranh giới DST | quá khứ cần BA, không dùng để gửi |
| TC-NEG-07 | Questionnaire | không câu hỏi; single không option; required chưa trả lời; 8+ câu; câu hỏi dài | Next cần ≥1 câu; Submit chặn đến khi trả lời required |
| TC-NEG-08 | Response | submit đôi; mở lại link sau submit; submit sau Cancel/Complete | cần quan sát; link gốc sau Complete chỉ hiện nội dung |
| TC-NEG-09 | Filters | Clear All, từng chip, mọi chip, search ký tự đặc biệt | theo M.1 |
| TC-NEG-10 | Date range | list rỗng, Today qua nửa đêm, header Month 22:59 | theo M.5/M.6 |

Kế hoạch tổ hợp (pairwise gọn): Response Mode (None/Standard/Questionnaire) × kênh (Email/SMS/Push) × hành động (Send/Follow-up/Cancel/Complete) = 36 tổ hợp đầy đủ; chạy bộ phủ pairwise 9 case. SMS/Push BLOCKED đến khi có route recipient thật.

**Ma trận role × action (kế hoạch, chưa chạy):** xem menu Broadcast; tạo/gửi/cancel/complete; xem recipients/responses; export; mở Audit Logs > Record Management; thấy entity type Broadcast Event / Broadcast Event Response; trả lời qua email link không cần login — cho các role Admin / Operator có Broadcast access / User không có Reach. Cần user cho biết account đại diện từng role; không tạo/sửa Security Role để thử.

## P. Câu hỏi BA đang MỞ (không coi là requirement; không bịa đáp án)

- **Broadcast:** BA-01 schedule quá khứ gửi ngay là đúng ý? · BA-02/03/48 Response Rate trên dòng "Event Sent" là giá trị hiện tại hay lúc gửi; "Responded" reset sau follow-up trong khi Details giữ response cũ? · BA-04 Single selection cần option? (đã chặn từ 1016) · BA-05 "Acknowledge" vs "Acknowledged Message" · BA-07 SMS/push/Edit/Delete audit cùng format mẫu? · BA-08 Template tự thêm recipient có chủ đích? · BA-09 Make a Copy có copy recipients? · BA-15 Session ID "N/A - …" bắt buộc? · BA-46 Recipients Location lấy từ đâu (browser geolocation vs smartphone) và response page làm gì khi bị từ chối vị trí · BA-47 VoIP có được phép; từ "invalid"? · BA-49 Complete/Cancel có cập nhật Activity Date/Sent Date (B002-REACH-04)?
- **Chung:** BA-14 timezone tham chiếu cho evidence/schedule · BA-12 tên workspace, Devices export option, Event History global không có date filter · BA-21 validation SĐT/URL/email trống/mask password · BA-30 cột Date của Chat là UTC hay giờ user · BA-31 mask Password của Web Service forward · BA-27 pagination (story 160429) · BA-28 Google APIs ở màn nào · BA-29 mặc định của user tự đăng ký · BA-32 ngưỡng thời gian load 10K breadcrumb points (đo 4 phút 50 giây trước thay đổi, task 160001).
- **Spaces/Projects:** BA-16 sort danh sách Project (End date trống, cột Photo, giữ sort sau refresh, thứ tự Status) · BA-17 thứ tự Action Alerts ở Project Overview · BA-18 upload/preview DOCX · BA-19 >10 email/mobile ở Live Link · BA-20 bulk rule và danh sách Repeat Options · BA-22 TEAM-DETAILS-AUTO là bản sao 1:1 SITE-DETAILS-AUTO — case nào thật sự áp dụng cho Team · BA-23 UI keyword search (story 161424 Active) · BA-24 hai warrant chồng nhau cùng hết hạn · BA-25 Location bắt buộc khi tạo PDF Form? · BA-26 warrant mục tiêu: tự chọn mới nhất hay chọn từ list.
- **Map/Route/Portal/PTT/API:** BA-33 Cesium (story 152586, 23 bug New) · BA-34 đo 3D · BA-35 danh sách icon (24 stamp, 22 POI, CCTV) · BA-36 API Keys (4.6 vs scope mới) · BA-37 FEMA IPAWS retention · BA-38 Google Analytics (story 160250) · BA-39 Okta tenant/test user · BA-40/41 phạm vi task 162331, đổi route từ street-based sang vẽ tay · BA-42 stories PTT 161329/161367/161397/161417/161444 · BA-43 xoá channel khi xoá project · BA-44 giải phóng subscription Zello · BA-45 spec REST API R5.0 (tasks 162821–162823, 163063).
- **Quy trình:** BA-10 bug 162344 Closed — mở lại/đổi assignee là quyết định của user · BA-11 password dạng plain text trong Repro Steps của 162654 và 163355 (chủ ticket nên xoá; không lặp lại).

## Q. Quy ước test data và thông báo (an toàn)

- Prefix synthetic `AI_QA_TEST_` (kèm hậu tố task, vd `AI_QA_TEST_AUDIT_161047_`). Chỉ sửa/xoá bản ghi tạo trong run này; không đụng bản ghi người khác, setting workspace hay security role không liên quan; khôi phục setting đã đổi (vd Time Format, Include Header). Giữ evidence lỗi trước khi dọn; liệt kê test data và trạng thái dọn trong report. Không xoá history/audit.
- Thông báo (SMS/Email/Push) chỉ tới recipient QA được kiểm soát và chỉ khi yêu cầu hiện tại cho phép. Yêu cầu test/retest một flow cần gửi ("test luôn", retest bug gửi/phản hồi) cho phép **MỘT** lần gửi tới **một** recipient đã duyệt; rộng hơn (thêm recipient, SMS, follow-up cho người khác) cần "yes" rõ ràng. Trước khi gửi đọc Review (Total/Push/Email/SMS); nếu lớn hơn số recipient đã chọn → **không gửi**. Không spam tester khác (workspace dùng chung, cùng điện thoại/mailbox).
- Event QA lịch sử (đừng gửi lại/xoá; history phải giữ): 2319 `AI_QA_TEST_AUDIT_RETEST942_RESP` (email, nay Completed + follow-up), 2320 `AI_QA_TEST_QUESTEASY_PDF_942` (questionnaire), 2363 `AI_QA_TEST_REG1016_QUEST` (Canceled), 2364 `AI_QA_TEST_REG1016_SMS` (Completed), 2365 (Canceled); map element 29168 `AI_QA_TEST_ROUTE_FS_1030`. Event "Emergency Alert Standard Response" và `AI_QA_TEST_BT_DRAFT_*` thuộc tester khác.
- Không bao giờ in/ghi credential. Không nhập password hộ người dùng; yêu cầu họ tự đăng nhập.

## R. Thuật ngữ và ID tham chiếu

- **Story/Task/Bug ID (ADO):** Broadcast Events story 161037 (PLUS-5207, 360 Reach R5.0; tasks chính 161038/161040/161448 Details, 161134 Quick Actions/Make a Copy, 161136 follow-up, 161203/161204/161205 recipients/response, 161602 History, 161986 list, 161048/161250 audit, 161047 admin audit visibility) · Operational Log story 162320 (PLUS-6000; tasks 162321, 162322, 162434, 162435, 162661, 162664) · Interactive Dashboards story 160260 (PLUS-4884) · Route Enhancements story 162329, task 162331 (PLUS-6015) · Responsive nav task 162729 (PLUS-6058) · Export header bug 163174 (PLUS-6200) · Tracker/Reach license gating 162963.
- **PLUS-xxxx** = key ngoài Azure; **CS-xxx** = case study nội bộ (CS-004 layout, CS-007 notification/recipient, CS-010 spec-before-PASS, CS-011 template recipients, CS-012 build drift, CS-013 questionnaire/typo, CS-016 duplicate search sau khi file).
- **Estimated Reach:** số recipient duy nhất có ≥1 kênh khả dụng. **Activity (bell):** panel thông báo trong app. **Response page:** trang công khai trả lời broadcast từ link email/SMS. **Recipient List:** danh sách người nhận tái sử dụng. **Broadcast Template:** mẫu nội dung/cấu hình. **Quick Actions:** menu thao tác theo hàng. **Space:** Site/Subsite/Team/Project. **C2:** Command & Control. **MGRS:** hệ lưới quân sự. **SRA:** (xuất hiện trong ghi chú Operational Log; ý nghĩa chưa xác nhận — UNKNOWN).
- **Release Notes 2026** có mục December v5.0 (sau ngày snapshot) — không coi là đã deploy hay bug đã fix trên build QA.

## S. Giới hạn của file này

- Không có: danh sách đầy đủ 181 bug Broadcast + 61 bug Operational Log + 235 bug Interactive Dashboards (chỉ nêu các bug tiêu biểu); nội dung từng trang deviceHelp (84 model); nội dung ảnh/video/Figma/SharePoint; test case chi tiết của bộ Spaces; chi tiết Dashboard lịch sử.
- Trạng thái bug/build nêu ở đây là **thời điểm ghi** (chủ yếu 2026-10-22 → 2026-11-03); các thay đổi sau đó chưa có.
- Khi người dùng hỏi điều ngoài file: nói rõ "knowledge chưa có", đề nghị dán requirement/bug/screenshot liên quan; không suy diễn thành sự thật.
