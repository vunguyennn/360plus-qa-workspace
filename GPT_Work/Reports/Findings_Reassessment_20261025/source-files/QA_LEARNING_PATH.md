# QA Learning Path

Chương trình đề xuất; chưa bắt đầu giảng dạy và chưa thực hiện bài tập. Bài đọc offline không cần live environment. Bài UI chỉ chạy khi có QA environment, account/role, fixture và ủy quyền phù hợp. Không tự gửi thông báo/command hoặc đổi permission.

## BEGINNER

### BEG-01: Navigation, context và common UI

| Thành phần | Nội dung |
|---|---|
| Learning objectives | Tìm màn hình, xác định context và thao tác trên danh sách. Phân biệt claim nguồn với current expected result. |
| Prerequisites | Đọc README và Source Precedence; không cần biết sản phẩm trước |
| Source documents | [01_Navigation_and_Common_UI.md](01_Navigation_and_Common_UI.md); 01_Navigation_and_Common_UI.md, L1; [snapshot](references/markdown/01_Navigation_and_Common_UI.md); [EXCEL_COVERAGE_CATALOG.md](EXCEL_COVERAGE_CATALOG.md) |
| Concepts | Sidebar, Smart Search và Account Menu là các điểm vào được User Guide mô tả. Sidebar; Smart Search; Search; Filter; Quick Actions; Show/Hide Columns; Secondary Toolbar |
| Important workflows | Mở Account Menu, chọn Profile rồi Preferences. → Đọc thiết lập hiện có; guide mô tả Remember Filters và các preference cá nhân. → Khi được giao thay đổi, Save rồi kiểm tra lại đúng màn hình chịu ảnh hưởng. |
| Business rules | BR-NAV-001, BR-NAV-002 |
| Practical QA example | So sánh filter sau khi rời trang với Remember Filters on/off. Tách keyword, filter, bulk selection và Quick Actions. |
| Quiz | Chọn một expected result, nêu source/status và điều kiện chưa được chứng minh; xem answer key trong QA_ASSESSMENT_PLAN. |
| Hands-on offline | Đọc 2 row Excel thuộc module; truy về C/D/G và viết 1 positive, 1 negative, 1 missing-coverage question. Không cần live QA. |
| Hands-on live (optional) | Dùng fixture/account được cấp để quan sát route/filter tương ứng; thao tác write/send/restart cần task riêng. Bài này chưa chạy. |
| Completion criteria | Trích đúng ít nhất 2 locator; không biến checklist thành AC; viết scenario có preconditions/expected/source; liệt kê ít nhất 1 gap. Reviewer kiểm tra câu trả lời dựa nguồn, không dựa điểm tự chấm. |

### BEG-02: Workspace, Spaces và Roles

| Thành phần | Nội dung |
|---|---|
| Learning objectives | Phân biệt quyền chức năng với phạm vi dữ liệu. Phân biệt claim nguồn với current expected result. |
| Prerequisites | Đọc README và Source Precedence; hoàn thành bài trước và hiểu role/Space/context |
| Source documents | [02_Security_and_Spaces.md](02_Security_and_Spaces.md); 02_Security_and_Spaces.md, L1; [snapshot](references/markdown/02_Security_and_Spaces.md); [EXCEL_COVERAGE_CATALOG.md](EXCEL_COVERAGE_CATALOG.md) |
| Concepts | Site/Subsite và Team/Project là hai cây tổ chức khác nhau, không phải tên gọi thay thế. Security Roles; Site; Subsite; Team; Project; membership; custom roles |
| Important workflows | Xác định workspace và cây Site/Subsite hoặc Team/Project đang sử dụng. → Đối chiếu chức năng của role và membership trong Space cần kiểm tra. → So sánh dữ liệu bằng các account được cấp sẵn; không tự đổi quyền để hoàn thành bài tập. |
| Business rules | BR-SEC-001, BR-SEC-002 |
| Practical QA example | Lập ma trận account × role × Space; so sánh direct membership và AD group; kiểm tra hết hạn access và account không role. |
| Quiz | Chọn một expected result, nêu source/status và điều kiện chưa được chứng minh; xem answer key trong QA_ASSESSMENT_PLAN. |
| Hands-on offline | Đọc 2 row Excel thuộc module; truy về C/D/G và viết 1 positive, 1 negative, 1 missing-coverage question. Không cần live QA. |
| Hands-on live (optional) | Dùng fixture/account được cấp để quan sát route/filter tương ứng; thao tác write/send/restart cần task riêng. Bài này chưa chạy. |
| Completion criteria | Trích đúng ít nhất 2 locator; không biến checklist thành AC; viết scenario có preconditions/expected/source; liệt kê ít nhất 1 gap. Reviewer kiểm tra câu trả lời dựa nguồn, không dựa điểm tự chấm. |

### BEG-03: Devices và bằng chứng cấu hình

| Thành phần | Nội dung |
|---|---|
| Learning objectives | Quản lý record thiết bị và phân biệt web configuration với trạng thái thiết bị thật. Phân biệt claim nguồn với current expected result. |
| Prerequisites | Đọc README và Source Precedence; hoàn thành bài trước và hiểu role/Space/context |
| Source documents | [08_Devices_and_Integrations.md](08_Devices_and_Integrations.md); 08_Devices_and_Integrations.md, L1; [snapshot](references/markdown/08_Devices_and_Integrations.md); [EXCEL_COVERAGE_CATALOG.md](EXCEL_COVERAGE_CATALOG.md) |
| Concepts | Cameras, Sensor Kits, Smartphones, Smartwatches và Trackers có capability/flow khác nhau. Device detail; model/type; configuration; commands; Device Types; Tracker Setup and Info |
| Important workflows | Ghi device type/model/app/firmware và Space. → Đọc cấu hình, capability và quyền hiện có. → Nếu có task command riêng, theo dõi web Save, enqueue/sent, ACK và device-applied state như các bước chứng minh riêng. → Không kết luận device áp dụng cấu hình từ UI Save. |
| Business rules | Chưa có rule nguyên tử đủ evidence; dùng checklist lịch sử có nhãn. |
| Practical QA example | Online/offline; model hỗ trợ/không hỗ trợ; persistence web khác ACK; cấu hình provider không đưa secret vào knowledge. |
| Quiz | Chọn một expected result, nêu source/status và điều kiện chưa được chứng minh; xem answer key trong QA_ASSESSMENT_PLAN. |
| Hands-on offline | Đọc 2 row Excel thuộc module; truy về C/D/G và viết 1 positive, 1 negative, 1 missing-coverage question. Không cần live QA. |
| Hands-on live (optional) | Dùng fixture/account được cấp để quan sát route/filter tương ứng; thao tác write/send/restart cần task riêng. Bài này chưa chạy. |
| Completion criteria | Trích đúng ít nhất 2 locator; không biến checklist thành AC; viết scenario có preconditions/expected/source; liệt kê ít nhất 1 gap. Reviewer kiểm tra câu trả lời dựa nguồn, không dựa điểm tự chấm. |

### BEG-04: Map và record meaning

| Thành phần | Nội dung |
|---|---|
| Learning objectives | Đặt devices, map elements, collects và overlays trong cùng ngữ cảnh bản đồ. Phân biệt claim nguồn với current expected result. |
| Prerequisites | Đọc README và Source Precedence; hoàn thành bài trước và hiểu role/Space/context |
| Source documents | [05_Map_Collects_and_LiveLinks.md](05_Map_Collects_and_LiveLinks.md); 05_Map_Collects_and_LiveLinks.md, L1; [snapshot](references/markdown/05_Map_Collects_and_LiveLinks.md); [EXCEL_COVERAGE_CATALOG.md](EXCEL_COVERAGE_CATALOG.md) |
| Concepts | Basemap/overlay và 3D availability phụ thuộc Portal, license và provider. Basemap; overlays; device markers; map element popup; geofence; POI; route |
| Important workflows | Xác định context map và tập dữ liệu đang có quyền xem. → Đọc filter/provider hiện hành và so sánh marker với record tương ứng. → Đối chiếu vị trí tại thời điểm record với current/last-known location. |
| Business rules | Chưa có rule nguyên tử đủ evidence; dùng checklist lịch sử có nhãn. |
| Practical QA example | So sánh map/list trên cùng record; missing coordinates; long labels; provider unavailable; không suy rộng Search This Area của Collects sang mọi map. |
| Quiz | Chọn một expected result, nêu source/status và điều kiện chưa được chứng minh; xem answer key trong QA_ASSESSMENT_PLAN. |
| Hands-on offline | Đọc 2 row Excel thuộc module; truy về C/D/G và viết 1 positive, 1 negative, 1 missing-coverage question. Không cần live QA. |
| Hands-on live (optional) | Dùng fixture/account được cấp để quan sát route/filter tương ứng; thao tác write/send/restart cần task riêng. Bài này chưa chạy. |
| Completion criteria | Trích đúng ít nhất 2 locator; không biến checklist thành AC; viết scenario có preconditions/expected/source; liệt kê ít nhất 1 gap. Reviewer kiểm tra câu trả lời dựa nguồn, không dựa điểm tự chấm. |

## INTERMEDIATE

### INT-01: Date & Time dependencies

| Thành phần | Nội dung |
|---|---|
| Learning objectives | Xác định cấu hình làm thay đổi expected result. Phân biệt claim nguồn với current expected result. |
| Prerequisites | Đọc README và Source Precedence; hoàn thành bài trước và hiểu role/Space/context |
| Source documents | [03_Settings_DateTime_and_Dependencies.md](03_Settings_DateTime_and_Dependencies.md); 03_Settings_DateTime_and_Dependencies.md, L1; [snapshot](references/markdown/03_Settings_DateTime_and_Dependencies.md); [EXCEL_COVERAGE_CATALOG.md](EXCEL_COVERAGE_CATALOG.md) |
| Concepts | Date format, Time Format, timezone và DST cần được ghi riêng khi phân tích report hoặc schedule. Date Format; Time Format; Default Time Zone; Respect Daylight Saving Time; Preview; Save |
| Important workflows | Mở Settings > General > Date & Time bằng account đã được cấp quyền. → Ghi tổ hợp Date Format, Time Format, timezone và DST hiện có. → Đối chiếu Preview; nếu được giao thay đổi, Save rồi đối chiếu một màn hình và một export được guide hỗ trợ. |
| Business rules | BR-SET-001, BR-SET-002, BR-SET-003, BR-SET-004 |
| Practical QA example | Tách format hiển thị khỏi timestamp thực. Bao phủ 12h/24h, timezone/DST, date-only và raw/fixed-format ngoại lệ. |
| Quiz | Chọn một expected result, nêu source/status và điều kiện chưa được chứng minh; xem answer key trong QA_ASSESSMENT_PLAN. |
| Hands-on offline | Đọc 2 row Excel thuộc module; truy về C/D/G và viết 1 positive, 1 negative, 1 missing-coverage question. Không cần live QA. |
| Hands-on live (optional) | Dùng fixture/account được cấp để quan sát route/filter tương ứng; thao tác write/send/restart cần task riêng. Bài này chưa chạy. |
| Completion criteria | Trích đúng ít nhất 2 locator; không biến checklist thành AC; viết scenario có preconditions/expected/source; liệt kê ít nhất 1 gap. Reviewer kiểm tra câu trả lời dựa nguồn, không dựa điểm tự chấm. |

### INT-02: Interactive widgets và Saved Views

| Thành phần | Nội dung |
|---|---|
| Learning objectives | Theo dõi nhiều widget trong cùng context và cùng bộ control được hỗ trợ. Phân biệt claim nguồn với current expected result. |
| Prerequisites | Đọc README và Source Precedence; hoàn thành bài trước và hiểu role/Space/context |
| Source documents | [04_Interactive_Dashboards.md](04_Interactive_Dashboards.md); 04_Interactive_Dashboards.md, L1; [snapshot](references/markdown/04_Interactive_Dashboards.md); [EXCEL_COVERAGE_CATALOG.md](EXCEL_COVERAGE_CATALOG.md) |
| Concepts | Interactive Dashboard có shared controls. Legacy Full Screen Map, Split Screen Map và Custom Grid giữ context riêng. Scope; Time; Locations; Collect Type; Device Tracker; History; Collects; Camera Stream; Alerts; Saved Views |
| Important workflows | Xác định Interactive hay legacy layout và availability Personal/Assigned/Global. → Chọn Scope hợp lệ, Time và các control được widget hỗ trợ. → Đối chiếu các widget tương thích; ghi các widget không hỗ trợ control. → Nếu được giao Save View, lưu state rồi restore và kiểm tra relative/custom time. |
| Business rules | BR-DASH-001, BR-DASH-002, BR-DASH-003, BR-DASH-004 |
| Practical QA example | Hai instance cùng loại; widget không hỗ trợ; restore device mất quyền; Locations mỗi device; Save/Cancel; relative/custom time. |
| Quiz | Chọn một expected result, nêu source/status và điều kiện chưa được chứng minh; xem answer key trong QA_ASSESSMENT_PLAN. |
| Hands-on offline | Đọc 2 row Excel thuộc module; truy về C/D/G và viết 1 positive, 1 negative, 1 missing-coverage question. Không cần live QA. |
| Hands-on live (optional) | Dùng fixture/account được cấp để quan sát route/filter tương ứng; thao tác write/send/restart cần task riêng. Bài này chưa chạy. |
| Completion criteria | Trích đúng ít nhất 2 locator; không biến checklist thành AC; viết scenario có preconditions/expected/source; liệt kê ít nhất 1 gap. Reviewer kiểm tra câu trả lời dựa nguồn, không dựa điểm tự chấm. |

### INT-03: Collects và download evidence

| Thành phần | Nội dung |
|---|---|
| Learning objectives | Tìm, xem và đối chiếu nội dung collect với metadata. Phân biệt claim nguồn với current expected result. |
| Prerequisites | Đọc README và Source Precedence; hoàn thành bài trước và hiểu role/Space/context |
| Source documents | [05_Map_Collects_and_LiveLinks.md](05_Map_Collects_and_LiveLinks.md); 05_Map_Collects_and_LiveLinks.md, L1; [snapshot](references/markdown/05_Map_Collects_and_LiveLinks.md); [EXCEL_COVERAGE_CATALOG.md](EXCEL_COVERAGE_CATALOG.md) |
| Concepts | Collects có Grid, List, Map và Split; các view trình bày cùng loại dữ liệu theo cách khác nhau. Grid; List; Map; Split; Date Range; Device Select; Collect Type; keyword; Search This Area; Info; Note |
| Important workflows | Ghi Date Range, Device Select, Collect Type và keyword. → Trong Split View, pan/zoom tới vùng cần xét rồi bấm Search This Area để áp geographic filter. → Kiểm tra indicator và matching results; khi xóa indicator, đối chiếu các filter còn lại. → Khi được giao download, kiểm tra file thực và đối chiếu record; không dùng toast làm bằng chứng file hợp lệ. |
| Business rules | BR-COL-001, BR-COL-002 |
| Practical QA example | Kết hợp filter; clear geographic filter giữ filter khác; media rỗng/hỏng; đối chiếu metadata và nội dung file. |
| Quiz | Chọn một expected result, nêu source/status và điều kiện chưa được chứng minh; xem answer key trong QA_ASSESSMENT_PLAN. |
| Hands-on offline | Đọc 2 row Excel thuộc module; truy về C/D/G và viết 1 positive, 1 negative, 1 missing-coverage question. Không cần live QA. |
| Hands-on live (optional) | Dùng fixture/account được cấp để quan sát route/filter tương ứng; thao tác write/send/restart cần task riêng. Bài này chưa chạy. |
| Completion criteria | Trích đúng ít nhất 2 locator; không biến checklist thành AC; viết scenario có preconditions/expected/source; liệt kê ít nhất 1 gap. Reviewer kiểm tra câu trả lời dựa nguồn, không dựa điểm tự chấm. |

### INT-04: Rules, trigger và Alert Center

| Thành phần | Nội dung |
|---|---|
| Learning objectives | Cấu hình điều kiện event dẫn đến alert và action được hỗ trợ. Phân biệt claim nguồn với current expected result. |
| Prerequisites | Đọc README và Source Precedence; hoàn thành bài trước và hiểu role/Space/context |
| Source documents | [06_Alerts_and_Rules.md](06_Alerts_and_Rules.md); 06_Alerts_and_Rules.md, L1; [snapshot](references/markdown/06_Alerts_and_Rules.md); [EXCEL_COVERAGE_CATALOG.md](EXCEL_COVERAGE_CATALOG.md) |
| Concepts | Rules được guide đặt trong Subsite/Project; mỗi nhóm trigger có fields và conditions riêng. Details; Trigger; Conditions; Alert; Recipients; Ignore Duplicates; Trigger Device |
| Important workflows | Xác định Project/Subsite, quyền và device capability. → Đọc Details, Trigger và Conditions của rule được cấp để review. → Đọc Alert, Recipients và Actions; đánh dấu thao tác có thể gửi notification/command. → Chỉ tạo/kích hoạt rule hoặc phát trigger khi có môi trường và ủy quyền thực thi riêng. |
| Business rules | BR-RULE-001, BR-RULE-002 |
| Practical QA example | Trigger đúng/sai context; new/edit note; dedup interval; disabled rule; thiếu recipients; không tạo SOS hoặc command thật. |
| Quiz | Chọn một expected result, nêu source/status và điều kiện chưa được chứng minh; xem answer key trong QA_ASSESSMENT_PLAN. |
| Hands-on offline | Đọc 2 row Excel thuộc module; truy về C/D/G và viết 1 positive, 1 negative, 1 missing-coverage question. Không cần live QA. |
| Hands-on live (optional) | Dùng fixture/account được cấp để quan sát route/filter tương ứng; thao tác write/send/restart cần task riêng. Bài này chưa chạy. |
| Completion criteria | Trích đúng ít nhất 2 locator; không biến checklist thành AC; viết scenario có preconditions/expected/source; liệt kê ít nhất 1 gap. Reviewer kiểm tra câu trả lời dựa nguồn, không dựa điểm tự chấm. |

## ADVANCED

### ADV-01: Broadcast và source precedence

| Thành phần | Nội dung |
|---|---|
| Learning objectives | Chuẩn bị recipient/template và quản lý vòng đời broadcast trong phạm vi được cấp. Phân biệt claim nguồn với current expected result. |
| Prerequisites | Đọc README và Source Precedence; hoàn thành bài trước và hiểu role/Space/context |
| Source documents | [09_Reach_Broadcast.md](09_Reach_Broadcast.md); 09_Reach_Broadcast(3).md, L1; [snapshot](references/markdown/09_Reach_Broadcast.md); [EXCEL_COVERAGE_CATALOG.md](EXCEL_COVERAGE_CATALOG.md) |
| Concepts | Feature có điều kiện license/enable và quyền Broadcast Event Management. Recipient Lists; Broadcast Templates; Review; Save Draft; Send; Schedule; Follow-Up; Complete; Cancel; Response modes |
| Important workflows | Xác nhận license environment, enable workspace và quyền quản lý Broadcast. → Review Recipient Lists ở Settings > Customize; template ở Settings > Templates > Broadcasts. → Tạo/review nội dung, recipients, channels và response mode trong task được cấp. → Save Draft hoặc Send/Schedule chỉ khi được giao thao tác tương ứng; theo dõi response/follow-up theo AC hiện hành. |
| Business rules | BR-REACH-001, BR-REACH-002, BR-REACH-003, BR-REACH-004 |
| Practical QA example | Không có menu cần kiểm tra license/permission; channel tất cả off; scheduled membership; display rule câu trước đủ điều kiện. Không gửi broadcast trong bài học đọc tài liệu. |
| Quiz | Chọn một expected result, nêu source/status và điều kiện chưa được chứng minh; xem answer key trong QA_ASSESSMENT_PLAN. |
| Hands-on offline | Đọc 2 row Excel thuộc module; truy về C/D/G và viết 1 positive, 1 negative, 1 missing-coverage question. Không cần live QA. |
| Hands-on live (optional) | Dùng fixture/account được cấp để quan sát route/filter tương ứng; thao tác write/send/restart cần task riêng. Bài này chưa chạy. |
| Completion criteria | Trích đúng ít nhất 2 locator; không biến checklist thành AC; viết scenario có preconditions/expected/source; liệt kê ít nhất 1 gap. Reviewer kiểm tra câu trả lời dựa nguồn, không dựa điểm tự chấm. |

### ADV-02: Reports/export/audit cross-module

| Thành phần | Nội dung |
|---|---|
| Learning objectives | Truy xuất record theo report family, xuất dữ liệu và theo dõi audit. Phân biệt claim nguồn với current expected result. |
| Prerequisites | Đọc README và Source Precedence; hoàn thành bài trước và hiểu role/Space/context |
| Source documents | [07_Reports_Exports_and_Audit.md](07_Reports_Exports_and_Audit.md); 07_Reports_Exports_and_Audit.md, L1; [snapshot](references/markdown/07_Reports_Exports_and_Audit.md); [EXCEL_COVERAGE_CATALOG.md](EXCEL_COVERAGE_CATALOG.md) |
| Concepts | History, Stops, Alerts, Collects và Audit Logs có record meaning khác nhau. Context/device/time/filter; report list/map; Export; Report Subscriptions; Start Time; Duration; Deliver Time; Last Run Result |
| Important workflows | Chọn đúng report family và xác định mỗi row đại diện dữ liệu gì. → Đặt context/device/time/filter; ghi tập dữ liệu đã áp dụng. → Nếu được giao export, chọn format được màn hình hỗ trợ và so file với tập dữ liệu đó. → Với subscription được giao review, đối chiếu schedule, delivery và timezone workspace; không tự tạo subscription. |
| Business rules | Chưa có rule nguyên tử đủ evidence; dùng checklist lịch sử có nhãn. |
| Practical QA example | Đối chiếu CSV/Excel/JSON độc lập; count/field values; hidden columns từng format; date-only/raw timestamp; không dùng grid toast thay file thực. |
| Quiz | Chọn một expected result, nêu source/status và điều kiện chưa được chứng minh; xem answer key trong QA_ASSESSMENT_PLAN. |
| Hands-on offline | Đọc 2 row Excel thuộc module; truy về C/D/G và viết 1 positive, 1 negative, 1 missing-coverage question. Không cần live QA. |
| Hands-on live (optional) | Dùng fixture/account được cấp để quan sát route/filter tương ứng; thao tác write/send/restart cần task riêng. Bài này chưa chạy. |
| Completion criteria | Trích đúng ít nhất 2 locator; không biến checklist thành AC; viết scenario có preconditions/expected/source; liệt kê ít nhất 1 gap. Reviewer kiểm tra câu trả lời dựa nguồn, không dựa điểm tự chấm. |

### ADV-03: Permission và sharing isolation

| Thành phần | Nội dung |
|---|---|
| Learning objectives | Chia sẻ live location, alert hoặc media với registered/non-registered recipients theo policy. Phân biệt claim nguồn với current expected result. |
| Prerequisites | Đọc README và Source Precedence; hoàn thành bài trước và hiểu role/Space/context |
| Source documents | [05_Map_Collects_and_LiveLinks.md](05_Map_Collects_and_LiveLinks.md); 05_Map_Collects_and_LiveLinks.md, L1; [snapshot](references/markdown/05_Map_Collects_and_LiveLinks.md); [EXCEL_COVERAGE_CATALOG.md](EXCEL_COVERAGE_CATALOG.md) |
| Concepts | Manage > Live Links quản lý link có sẵn; tạo link từ item cần chia sẻ. Share Live Link; Recipients; Permissions; four-digit PIN; expiry; Preview; Share |
| Important workflows | Mở item nguồn và Share Live Link khi được phép. → Trong Recipients, chọn người nhận QA đã được chấp thuận. → Đọc Permissions và policy PIN/expiry; xem Preview. → Share là bước phát thông tin ra ngoài và chỉ thực hiện khi có ủy quyền riêng. |
| Business rules | BR-LINK-001, BR-LINK-002 |
| Practical QA example | PIN sai/đúng; expiry; recipient verification; Preview trước Share. Không gửi thật trong lượt tối ưu knowledge. |
| Quiz | Chọn một expected result, nêu source/status và điều kiện chưa được chứng minh; xem answer key trong QA_ASSESSMENT_PLAN. |
| Hands-on offline | Đọc 2 row Excel thuộc module; truy về C/D/G và viết 1 positive, 1 negative, 1 missing-coverage question. Không cần live QA. |
| Hands-on live (optional) | Dùng fixture/account được cấp để quan sát route/filter tương ứng; thao tác write/send/restart cần task riêng. Bài này chưa chạy. |
| Completion criteria | Trích đúng ít nhất 2 locator; không biến checklist thành AC; viết scenario có preconditions/expected/source; liệt kê ít nhất 1 gap. Reviewer kiểm tra câu trả lời dựa nguồn, không dựa điểm tự chấm. |

### ADV-04: Portal integration và regression theo capability

| Thành phần | Nội dung |
|---|---|
| Learning objectives | Quản lý record thiết bị và phân biệt web configuration với trạng thái thiết bị thật. Phân biệt claim nguồn với current expected result. |
| Prerequisites | Đọc README và Source Precedence; hoàn thành bài trước và hiểu role/Space/context |
| Source documents | [08_Devices_and_Integrations.md](08_Devices_and_Integrations.md); 08_Devices_and_Integrations.md, L1; [snapshot](references/markdown/08_Devices_and_Integrations.md); [EXCEL_COVERAGE_CATALOG.md](EXCEL_COVERAGE_CATALOG.md) |
| Concepts | Cameras, Sensor Kits, Smartphones, Smartwatches và Trackers có capability/flow khác nhau. Device detail; model/type; configuration; commands; Device Types; Tracker Setup and Info |
| Important workflows | Ghi device type/model/app/firmware và Space. → Đọc cấu hình, capability và quyền hiện có. → Nếu có task command riêng, theo dõi web Save, enqueue/sent, ACK và device-applied state như các bước chứng minh riêng. → Không kết luận device áp dụng cấu hình từ UI Save. |
| Business rules | Chưa có rule nguyên tử đủ evidence; dùng checklist lịch sử có nhãn. |
| Practical QA example | Online/offline; model hỗ trợ/không hỗ trợ; persistence web khác ACK; cấu hình provider không đưa secret vào knowledge. |
| Quiz | Chọn một expected result, nêu source/status và điều kiện chưa được chứng minh; xem answer key trong QA_ASSESSMENT_PLAN. |
| Hands-on offline | Đọc 2 row Excel thuộc module; truy về C/D/G và viết 1 positive, 1 negative, 1 missing-coverage question. Không cần live QA. |
| Hands-on live (optional) | Dùng fixture/account được cấp để quan sát route/filter tương ứng; thao tác write/send/restart cần task riêng. Bài này chưa chạy. |
| Completion criteria | Trích đúng ít nhất 2 locator; không biến checklist thành AC; viết scenario có preconditions/expected/source; liệt kê ít nhất 1 gap. Reviewer kiểm tra câu trả lời dựa nguồn, không dựa điểm tự chấm. |
