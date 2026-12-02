# Spec Pack: Workspace Settings > General > Date & Time

**REVISION 2026-11-30 — Spec Pack vẫn chưa đủ bằng chứng full coverage; phần cấu trúc đã được rà soát theo handoff.** Phạm vi: web; Plus, Track, Protect, Collect, AFP, SRA theo ADO; RF cần xác minh; mobile ngoài phạm vi.

| Field | Value |
|---|---|
| Owner | Codex |
| Reviewer | Claude |
| Date | 2026-11-30 (revision; evidence through 2026-11-26) |
| Build QA / blank | 5.0.0.1220 / 5.0.0.1219 (last recorded About reads; no 2026-11-30 UI read) |
| Environment | QA và blank workspace; UI đã truy cập |
| Account / role | Vu Nguyen Testing' User 23; role chưa xác minh |
| Related ADO | 160856–160859, 161479–161482, 162852–162855, 162988 và bảng bugs |
| Status | Draft — PARTIAL; structure revised, live probes pending |
| Suggested ID prefix | TC-DATETIME- |

Yêu cầu lấy từ dossier đồng bộ. Trạng thái 67 bug ở mục 7 đã đối chiếu ADO live ngày 2026-11-26; không loại trừ bug. `[REQ ADO n]` là yêu cầu/tường thuật lịch sử, không chứng minh hành vi hiện tại.

## Đối chiếu Excel và ADO — 2026-11-26

**Kết luận: có lỗi hiển thị quan sát được trong Excel cho mẫu export Broadcast Events ở MM/DD/YYYY + 12-hour.** File `baseline.xlsx`, sheet Broadcast Event, ô J3 (Sent Date) mở bằng Microsoft Excel ở Protected View hiển thị `46345.90764`, trong khi UI nguồn và CSV/JSON ghi `11/19/2026 09:47 PM`. File `comparison.xlsx` cùng ô hiển thị `19-11-2026 21:47` ở DD-MM-YYYY + 24-hour. Hai file được mở chỉ đọc, không Enable Editing hay Save. Dữ liệu XML xác nhận baseline là serial `46345.907638888886`, style General; comparison là chuỗi. Thời điểm serial giải mã là 2026-11-19 21:47; chưa kiểm timestamp nguồn hoặc nhiều record, timezone hay định dạng khác. [UI/file 5.0.0.1219; Excel Protected View, 2026-11-26]

**Đối chiếu yêu cầu:** ADO 161039 quy định danh sách Broadcast Events được export CSV, Excel, JSON và Sent Date là ngày giờ hoạt động gần nhất; ADO 162774 nêu kỳ vọng cột Sent Date xuất cả ngày và giờ (HH:MM). Kết quả baseline Excel hiện số serial thay vì ngày giờ đọc được, không đáp ứng kỳ vọng hiển thị này cho mẫu đã kiểm. ADO 162854 mô tả định dạng giờ workspace tại các vị trí trong inventory; ADO 161482 và 162855 áp dụng cho report được chỉ định nên không tự suy diễn toàn bộ phạm vi Broadcast list. Đây là lỗi quan sát của workbook trên build đã export, chưa xác định nguyên nhân server/client.

**Tìm trùng ADO live 2026-11-26:**

| ID | State | Mức liên quan và khác biệt |
|---|---|---|
| 162774 | Closed | Cùng Broadcast list, Sent Date, CSV/Excel/JSON nhưng triệu chứng cũ chỉ có ngày, thiếu giờ. Lần này Excel hiện số serial; CSV/JSON có cả ngày giờ. Related/possible regression, chưa chứng minh trùng nguyên nhân. |
| 163078 | Closed | Cùng Broadcast Sent Date không theo workspace format trên list; không mô tả Excel serial. Related, chưa xác nhận trùng. |
| 162510 | Closed | Project Data > Collect Detail CSV mở trong Excel tự đổi cách hiển thị ngày; khác export và loại file. Related, chưa xác nhận trùng. |
| 162040 | Closed | Device Log CSV hiển thị ngày sai và lỗi encoding tùy viewer; khác surface và loại file. Related, chưa xác nhận trùng. |

Tìm live theo Broadcast + Excel + Date, Sent Date + export và Excel + serial không tìm thấy ticket mô tả đúng serial trong Broadcast XLSX trong tập kết quả tìm kiếm; không chứng minh toàn bộ ADO không có duplicate. Đã tạo bug 164066, liên kết 162774 và nhúng ảnh Excel; xem mục ADO filing cuối tài liệu.
## Probe export Broadcast — 2026-11-26, blank build 5.0.0.1219

Nguồn: Broadcast Events > All, cùng hai Draft sẵn có, một Sent Date rỗng và một ngày 19 November 2026 21:47. Baseline trước: MM/DD/YYYY, 12-hour, UTC, DST Off. Export CSV/Excel/JSON, Save DD-MM-YYYY + 24-hour (UTC/DST giữ nguyên), export lại cùng All và đối chiếu. Cuối cùng Save lại baseline, reload, mở panel và đọc đúng bốn trường; list về Today. Không gửi hoặc chỉnh hai draft. User cho phép tải qua Downloads rồi chuyển sang F; sáu file tương ứng đã được chuyển, không xóa các file cũ trong Downloads.

| ID | Format | Baseline MM/DD/YYYY + 12-hour | DD-MM-YYYY + 24-hour | Giới hạn / nhận xét |
|---|---|---|---|---|
| P17 | CSV | 2 rows; Sent Date rỗng và `11/19/2026 09:47 PM` | 2 rows; rỗng và `19-11-2026 21:47` | Tệp UTF-16LE không BOM; đọc đúng bằng UTF-16LE. Không suy luận mọi consumer tự nhận encoding. [UI/file 5.0.0.1219] |
| P18 | JSON | 2 objects; Sent Date là chuỗi rỗng và `11/19/2026 09:47 PM` | 2 objects; chuỗi rỗng và `19-11-2026 21:47` | Là chuỗi trình bày trong export Broadcast này; chưa xác nhận schema machine-readable của các export khác. [UI/file 5.0.0.1219] |
| P19 | Excel | J2 rỗng; J3 số `46345.907638888886`, style 0 numFmtId 0 (General), tương ứng `2026-11-19 21:47:00` theo Excel serial | J2 rỗng; J3 shared string `19-11-2026 21:47`, style 0 General | Hai cấu hình tạo kiểu ô khác nhau; baseline lưu serial General có thể hiển thị số thay vì ngày. Excel Protected View xác nhận J3 hiển thị 46345.90764; đối chiếu ADO và duplicate search xem mục trên. [UI/file 5.0.0.1219] |

Bằng chứng: `Reports/SpecPacks/Evidence_DateTime_20261126/{baseline,comparison}.{csv,xlsx,json}`. Chỉ thử một timestamp có dữ liệu, UTC/DST Off và hai tổ hợp format. Không xác nhận timestamp nguồn, timezone, biên DST, export surface khác hay toàn bộ exception. Cần hỏi BA/Dev schema JSON; Excel hiển thị lỗi đã xác nhận theo mẫu, duplicate search đã ghi ở mục trên và cần chạy lại trước khi filing.
## Probe Dashboard, Project và export — 2026-11-26, blank 5.0.0.1219

Avatar > About xác nhận build 5.0.0.1219. Baseline MM/DD/YYYY, 12-hour, UTC, DST Off. Tạo personal Interactive Dashboard `AI_QA_TEST_DATETIME_20261126` (7849), thêm widget Collects. Lưu tạm DD-MM-YYYY + 24-hour để so sánh, rồi khôi phục baseline và đọc lại cả bốn field sau reload. Đã xóa dashboard do lần chạy tạo; danh sách All/Personal trở lại 0. Filter Broadcast trở lại Today. Các Save có thể tạo audit history, không xóa audit.

| ID | Surface | Kết quả | Giới hạn |
|---|---|---|---|
| P13 | Interactive Dashboard > Time > Custom > Start | Chọn 23 November: `11/23/2026 12:00 AM` dưới MM/DD/YYYY + 12-hour; sau Save DD-MM-YYYY + 24-hour và mở dashboard lại, chọn cùng ngày được `23-11-2026 00:00`. Calendar 12h có AM; 24h không hiện AM/PM. [UI 5.0.0.1219] | Chỉ so sánh hiển thị Start ở midnight; chưa áp dụng khoảng hay so sánh truy vấn và giá trị timestamp. |
| P14 | Widget Collects / dashboard list | Widget `No collects` trên blank; dashboard Created hiển thị `26-11-2026` ở DD-MM-YYYY và `11/26/2026` sau khôi phục. [UI 5.0.0.1219] | Không có collect để xác minh custom range lọc dữ liệu hoặc timestamp trong widget; dashboard đã xóa. |
| P15 | Project | Sidebar và Manage > Spaces cho thấy Sites/Subsites, không thấy Project; Manage > Subsites hiển thị `No Subsites`. [UI 5.0.0.1219] | Chưa chứng minh Project không hỗ trợ: có thể phụ thuộc cấu hình hoặc quyền. Project Overview/tabs vẫn NOT PROBED. |
| P16 | Broadcast Events export | Chọn All thấy 2 draft hiện có; menu Export cung cấp CSV, Excel, JSON. Đóng menu, chuyển về Today. [UI 5.0.0.1219] | Kết quả vòng menu ban đầu; các vòng tiếp theo đã tải và đối chiếu CSV/XLSX/JSON tại P17–P19. |
## Probe impacted areas bổ sung — 2026-11-26, blank build 5.0.0.1219

Avatar > About xác nhận 5.0.0.1219. Baseline trước và sau: MM/DD/YYYY, 12-hour, UTC, DST Off. Đã Save tạm DD-MM-YYYY + 24-hour, UTC/DST giữ nguyên; sau kiểm tra đã Save lại baseline, reload và đọc lại cả bốn trường. Không tạo subscription, role hay record; filter Broadcast quay lại Today. Audit do Save vẫn tồn tại.

| ID | Surface / thực nghiệm | Quan sát | Giới hạn |
|---|---|---|---|
| P6 | Report Subscriptions > New, trước và sau Save | Start Time `12:00 AM` ở 12-hour; mở form mới sau Save 24-hour thấy `00:00`. Đóng bằng Cancel, Schedule disabled. | Một giá trị mặc định form, chưa tạo subscription hay kiểm email/schedule. [UI 5.0.0.1219] |
| P7 | Reports > History > Filter Time | Khi 24-hour: dropdown Hour `00`–`23`, không có AM/PM trong tree; sau khôi phục 12-hour: Hour `1`–`12` và có Start/End AM/PM. | Chưa chọn giờ hoặc xác minh query, saved filter, timestamp gốc. Không có device nên report không có kết quả. [UI 5.0.0.1219] |
| P8 | Home và Collects | Recent Alerts: `No alerts`, Filter disabled; Recent Collects và Collects list: `No collects`; Recent Devices `No devices`. | Đã mở, không có dữ liệu timestamp để đối chiếu. [UI 5.0.0.1219] |
| P9 | Dashboard | `No dashboards`, All 0. | Không có dashboard để kiểm custom time filter/widget. [UI 5.0.0.1219] |
| P10 | Security Roles | Site Admin summary có `Main Menu & Toolbars` View All và `Report - History` View All; New Site Security Role editor có các dòng tương ứng; Cancel, không tạo role. | Chưa chứng minh quyền cụ thể chi phối Date & Time; chưa thử role hạn chế hay thay đổi. [UI 5.0.0.1219] |
| P11 | Broadcast Events > All | Hai bản Draft sẵn có; một dòng Sent Date `11/19/2026 9:47 PM` dưới baseline 12-hour/MM/DD/YYYY; trở lại Today. | Chỉ đọc baseline sau khôi phục; chưa đối chiếu cùng dòng dưới 24-hour; không sửa draft. [UI 5.0.0.1219] |
| P12 | Activity | Panel mở, không thấy item trong vùng nội dung. | Không kết luận định dạng Activity hoặc notification. [UI 5.0.0.1219] |

Các diện Project, chi tiết record, export, email/SMS/push, localization, các workspace type khác, permission thực thi và query/timestamp gốc vẫn chưa được xác minh. Không gán PASS cho các diện trống hoặc chưa kiểm.
## Save, reload và downstream — 2026-11-26

Môi trường: `vublankv40.360awareqa.com`, Chrome Your Chrome, build 5.0.0.1219. Baseline được đọc trước thao tác: MM/DD/YYYY, 12-hour, (UTC) Coordinated Universal Time, DST Off. Tài khoản hiển thị Vu Nguyen Testing' User 23; role chưa xác minh. Các kết quả dưới đây chỉ áp dụng tổ hợp và bề mặt đã quan sát.

| Kiểm tra | Kết quả thực tế | Giới hạn |
|---|---|---|
| Save và reload | Đổi đồng thời sang DD-MM-YYYY, 24-hour, (UTC+05:45) Kathmandu, DST On; Save chạy xong, nút Save/Cancel biến mất. Reload và mở lại panel cho thấy cả bốn giá trị vẫn được giữ. | Một tổ hợp, chưa chứng minh từng field hoặc tất cả option riêng lẻ. |
| Preview offset lẻ | Trước Save preview `26-11-2026 12:08:36 (UTC+5.45) Nepal Time`; sau reload `26-11-2026 12:08:57 (UTC+5.45) Nepal Time`. Thời gian quan sát tương ứng khoảng 06:23 UTC, chênh 5 giờ 45 phút. | Chuỗi offset được UI hiển thị `+5.45`; không suy diễn quy ước biểu diễn hoặc hành vi chuyển mùa từ một điểm. Kathmandu không kiểm chứng chuyển mùa DST. |
| Broadcast Templates Created | Cùng dòng template `Vu`: trước đổi `11/23/2026`; sau Save/reload `23-11-2026`; sau khôi phục `11/23/2026`. | So sánh UI ngày; chưa kiểm tra timestamp lưu trữ. Không chỉnh template. |
| Broadcast Templates Created filter | Chọn 23 và 24 November trên calendar; hai input hiển thị `23-11-2026` và `24-11-2026`; dòng `Vu` ngày 23 vẫn xuất hiện. Filter đã Clear All. | Chưa kiểm query UTC, biên chính xác, saved filter hoặc định dạng khác. |
| Record Management audit | Quan sát Edit Record với Entity `Date Format`, thay đổi `mm/dd/yyyy => dd-mm-yyyy`; một dòng khác Entity `Date & Time`, `Respect Daylight Saving Time: false => true`. Cột Date/Time của hai dòng hiển thị `26-11-2026 01:23`. | Không xác nhận đầy đủ audit cho Time Format hoặc timezone; thời điểm audit hiển thị khác preview Nepal, chưa xác định timezone dùng cho report, không kết luận lỗi. |
| Khôi phục | Save lại baseline, reload, mở lại panel: MM/DD/YYYY, 12-hour, UTC, DST Off; preview UTC hiển thị lại. Template Created trở về `11/23/2026`. | Save và khôi phục tạo audit entries; không xóa lịch sử. |

Không tạo hoặc chỉnh record khác, không gửi hay tải file. Chưa kiểm downstream toàn hệ thống, chuyển mùa DST, thời gian trong export/email/SMS, giá trị timestamp gốc, phân quyền và lỗi server. Chưa có căn cứ kết luận bug mới hoặc pass toàn bộ phạm vi.

## Probe tiếp nối — 2026-11-26

Nguồn: quan sát trực tiếp UI Chrome profile **Your Chrome**. Hai môi trường About đều hiển thị **5.0.0.1219**; account hiển thị Vu Nguyen Testing' User 23, quyền cụ thể chưa xác nhận. Các mục NOT PROBED bên dưới là trạng thái của bản gốc; các quan sát cụ thể tại đây cập nhật cho các mục tương ứng, không mở rộng sang bề mặt khác.

| Kiểm tra | Quan sát UI | Giới hạn |
|---|---|---|
| Blank: giá trị ban đầu | MM/DD/YYYY; 12-hour (5:30:00 PM); (UTC) Coordinated Universal Time; Respect Daylight Saving Time Off. Preview ví dụ `11/26/2026 6:20:39 AM (UTC+0.00) UTC`. | Chỉ là trạng thái khi mở; chưa xác minh workspace chưa từng chỉnh nên không kết luận factory default. |
| QA: giá trị ban đầu | YYYY/MM/DD; 12-hour (5:30:00 PM); (UTC-04:00) Georgetown, La Paz, Manaus, San Juan; DST On. Preview `2026/11/26 2:21:24 AM (UTC-4.00) Bolivia Time`. | Cấu hình hiện có, không suy luận mặc định. |
| Date Format | Dropdown blank có đủ sáu lựa chọn: MM/DD/YYYY, DD/MM/YYYY, YYYY/MM/DD, MM-DD-YYYY, DD-MM-YYYY, YYYY-MM-DD. Nhãn hiển thị dấu `*`. | Chưa Save từng lựa chọn. |
| Time Format | Dropdown blank có `12-hour (5:30:00 PM)` và `24-hour (17:30:00)`. | Required thực tế và persistence chưa kiểm. |
| Preview / dirty | Chọn DD/MM/YYYY cập nhật ngay preview thành `26/11/2026 ...`; chọn 24-hour chuyển thành `06:20:56`; đổi DST sang On thay nhãn UTC thành Coordinated Universal Time. Save và Cancel xuất hiện sau thay đổi. | Chưa kiểm các mùa, offset và DST thực tế hoặc Save. Preview thay đổi theo giây trong lần quan sát, phù hợp đồng hồ đang chạy; chưa xác minh nguồn thời gian. |
| Cancel | Sau ba thay đổi chưa lưu, Cancel trả form về MM/DD/YYYY, 12-hour, UTC, DST Off; Save/Cancel biến mất. | Chưa reload/reopen sau Cancel. |
| Múi giờ bắt buộc | Clear timezone làm xuất hiện `Default Time Zone is required.`, preview rỗng, Save disabled, Cancel xuất hiện. Cancel trả UTC và preview. | Chưa thử submit lỗi server; không nhấn Save. |
| Timezone options | Có tùy chọn offset lẻ, ví dụ Marquesas −09:30, Kathmandu +05:45, Eucla +08:45; danh sách quan sát từ UTC−12 đến UTC+14. | Có trong danh sách không chứng minh chuyển đổi đúng. |
| Đồng hồ toolbar QA | Toolbar hiển thị EST UTC−5 trong khi preview cấu hình workspace hiển thị Bolivia UTC−4. | Quan sát đồng thời; chưa đổi preference để xác nhận độc lập nhân quả. |

Ở vòng probe trước không Save, gửi hay tải xuống; thay đổi form được Cancel. Vòng kiểm tiếp theo đã Save thử và khôi phục như mục trên. Còn cần kiểm downstream rộng hơn, quyền, các workspace types, và đối chiếu requirement/bug đầy đủ.


## Probe bổ sung — Broadcast History và Smart Search (2026-11-26)

[UI 5.0.0.1219] Blank workspace, About 5.0.0.1219; user hiển thị Vu Nguyen Testing' User 23, role chưa xác minh. Baseline MM/DD/YYYY, 12-hour, UTC, DST Off. Save tạm DD-MM-YYYY + 24-hour; sau kiểm tra Save khôi phục và reload xác nhận lại cả bốn trường. Hai thao tác Save có thể tạo audit history, không xóa audit; các draft chỉ được đọc, không gửi.

| ID | Surface | Quan sát / giới hạn | Tag |
|---|---|---|---|
| P20 | Broadcast list và Event History | Cùng draft 2752: Sent Date trên All và Activity Date dòng Draft Saved trong History đều là 11/19/2026 9:47 PM trước thay đổi và 19-11-2026 21:47 sau Save. Một record, một timestamp, UTC/DST Off; chưa xác minh timestamp gốc hoặc biên DST. | [UI 5.0.0.1219] |
| P21 | Smart Search / Notification | Mở Smart Search: gần đây có Broadcast Events, General, Subsites; tìm AI_QA_TEST_LIST_SPEC_A và Vu đều No results found. Notification mở panel Activity nhưng không thấy item. Không có dữ liệu thời gian để so sánh; không kết luận Search hoặc Activity không hỗ trợ timestamp. | [UI 5.0.0.1219] |
| P22 | data-testid Date & Time | DOM đã thấy panel workspace-settings-general-date-time-panel; date-format-select, time-format-select, default-time-zone-field, default-time-zone-select, date-format-dst-toggle, date-time-preview-container/value (cùng tiền tố workspace-settings-general-); timezone input kmi-multi-select-text-input. Save/Cancel ID chưa xác minh trong trạng thái dirty. | [UI 5.0.0.1219] |

Checklist Part 1: R1–R13 và 22 nhóm impacted area được liệt kê; status là từng phần, không gán PASS cho dữ liệu rỗng. Còn thiếu kiểm Project, Alert/Collect/Device detail có dữ liệu, dashboard có dữ liệu, quyền thực thi, localization, loại workspace khác, thông báo gửi, DST transition, query/raw và lỗi server; factory defaults và role chưa xác minh. QA/BA confirmation vẫn cần cho format export chính xác. Screenshot bug 164066 đã nhúng; ảnh riêng cho mọi UI row và đo layout vẫn thiếu.

## Probe bổ sung — User Detail và dashboard (2026-11-26)

Build có drift: lần About trước vòng này là 5.0.0.1219; sau các quan sát bên dưới, reload rồi About cho thấy 5.0.0.1220. Không biết chính xác thời điểm build đổi; các kết quả trước reload được gắn [UI old/build chưa xác định], cần chạy lại trên 1220. Sau reload ở 1220 đã xác nhận cấu hình khôi phục MM/DD/YYYY, 12-hour, UTC, DST Off.

| ID | Surface | Quan sát và giới hạn | Tag |
|---|---|---|---|
| P23 | Manage > Users list | Cùng user 2747: Last Session 11/26/2026 và Created 09/02/2020 ở baseline; sau Save DD-MM-YYYY + 24-hour hiển thị 26-11-2026 và 02-09-2020. Một user; không kiểm timestamp nguồn. | [UI old] |
| P24 | User Detail > Preferences > Date & Time | Cùng user, Time Zone cá nhân Eastern UTC-05:00, automatic timezone Off và auto DST On; trước thay đổi Date and Time 11/26/2026, 2:25 AM; sau Save format workspace DD-MM-YYYY + 24-hour, đọc 26-11-2026, 2:27 AM, vẫn AM/PM. Đây là hai thời điểm khác nhau; chỉ so sánh cách trình bày. Quy định Time Format cho đồng hồ personal preview cần xác nhận theo Q11; không kết luận bug. Không chỉnh preference cá nhân. | [UI old] |
| P25 | Interactive Dashboard / widget | Tạo personal dashboard AI_QA_TEST_DATETIME_WIDGET_20261126 (7850); trong Edit Mode thêm Device Tracker và quan sát No results found. Alerts, History, Command & Control và Controller hiện disabled; Collects và Camera Stream khả dụng nhưng chưa có dữ liệu xác minh. Cancel edit, xóa dashboard của vòng này; All/Personal trở lại 0. Không có widget có dữ liệu để đối chiếu format. | [UI old] |

Baseline trước Save là MM/DD/YYYY, 12-hour, UTC, DST Off. Sau probe Save lại baseline và đọc lại bốn trường sau reload ở build 1220. Audit có thể phát sinh từ Save/create/delete và được giữ lại. Không gửi thông báo, không sửa user hay draft.

## Kiểm lại User Detail và Dashboard — build 5.0.0.1220

About đầu và cuối lượt đều hiển thị 5.0.0.1220; blank workspace, user Vu Nguyen Testing' User 23, role chưa xác minh. Baseline MM/DD/YYYY, 12-hour, UTC, DST Off. Save DD-MM-YYYY + 24-hour, sau đó Save khôi phục baseline và reload xác nhận đủ bốn trường.

| ID | Surface | Quan sát / giới hạn | Tag |
|---|---|---|---|
| P26 | Users list | Cùng user 2747, Last Session 11/26/2026 → 26-11-2026 và Created 09/02/2020 → 02-09-2020 sau Save. Chỉ một user, không kiểm timestamp nguồn. | [UI 5.0.0.1220] |
| P27 | User Detail > Preferences > Date & Time | Trước Save preview 11/26/2026, 2:34 AM; sau DD-MM-YYYY + 24-hour hiển thị 26-11-2026, 2:35 AM; personal timezone Eastern UTC-05:00, auto DST On, auto timezone Off. Hai thời điểm khác nhau; chỉ so sánh cách trình bày. Giờ vẫn AM/PM khi workspace 24-hour; Q11 về phạm vi personal preview còn mở, không kết luận bug. Không sửa user preferences. | [UI 5.0.0.1220] |
| P28 | Dashboard nguồn và widget | Blank Manage > Devices: All 0, Cameras 0, Trackers 0, No devices; Collects: No collects. Tạo personal interactive dashboard AI_QA_TEST_DT1220_DASH_20261126 id 7851, thêm và Save widget Device Tracker và Collects: lần lượt No results found và No collects. Không có timestamp trong widget để đánh giá tác động/query. | [UI 5.0.0.1220] |
| P29 | Dashboard Time > Custom > Start | Cùng ngày 23 November, ở DD-MM-YYYY + 24-hour: 23-11-2026 00:00; sau khôi phục MM/DD/YYYY + 12-hour và mở lại dashboard: 11/23/2026 12:00 AM. Chỉ chọn Start, không Apply Range; không kiểm query hoặc lọc kết quả có dữ liệu. | [UI 5.0.0.1220] |

Cleanup: dashboard 7851 đã xóa; All/Personal về 0. Cấu hình bốn trường được xác nhận sau reload. Không gửi thông báo hoặc sửa user; các thao tác Save và dashboard có thể tạo audit, giữ nguyên audit.

## Khảo sát workspace QA dùng chung — 2026-11-26

[UI 5.0.0.1220] QA workspace qaweb360plus, About 1220; user Vu Nguyen Testing' User 23, role chưa xác minh. Cấu hình hiện có: YYYY/MM/DD, 12-hour, timezone UTC-04:00 Georgetown/La Paz/Manaus/San Juan, DST On. Đây là giá trị team-set, không phải factory default. Chỉ đọc: không đổi setting, dashboard, filter hay bản ghi; không gửi hoặc tải dữ liệu. Những quan sát một cấu hình không chứng minh tác động sau Save hay giá trị timestamp gốc.

| ID | Surface | Kết quả đọc / giới hạn | Tag |
|---|---|---|---|
| P30 | Dashboard cá nhân hiện có 5943 | Bốn Collects widgets cùng khoảng 2026/11/10–2026/11/11 có dữ liệu: ví dụ thumbnail 2026/11/10 11:15 PM, 9:40 AM; một số Live waiting. Widget có dữ liệu thật cho các vòng sau; chưa so sánh cấu hình khác hoặc timestamp/query nguồn. | [UI 5.0.0.1220] |
| P31 | Project list / Details / Overview | Project thử nghiệm hiện có 27400: list Start Date và Created 2026/11/19; Details Start Date 2026/11/19, End Date rỗng. Overview Info Alerts, Action Alerts, Files và Collects đều rỗng trong mẫu này. Không chỉnh Project. | [UI 5.0.0.1220] |
| P32 | Project Notes | Trong Project 27400, hai Standard notes có Created 2026/11/26; một Operational Log có Created 2026/11/22 và Last Update 2026/11/22 9:54 PM. Chỉ đọc; không kết luận format token/nội dung lịch sử hoặc timestamp nguồn. | [UI 5.0.0.1220] |
| P33 | Collect list / Collect View Info / Device Overview | Cùng một Collect có timestamp 2026/11/25 3:11 AM trên list, Collect View Info và Device Overview > Latest Collects. Chỉ đối chiếu hiển thị cùng dữ liệu ở một cấu hình; không suy luận chuyển timezone hoặc độ chính xác nguồn. | [UI 5.0.0.1220] |

## Khảo sát bổ sung QA dùng chung — Dashboard, Project, Collect (2026-11-26)

[UI 5.0.0.1220] About xác nhận build 1220; cấu hình hiện có YYYY/MM/DD, 12-hour, UTC-04:00 Georgetown/La Paz/Manaus/San Juan, DST On. User Vu Nguyen Testing' User 23; role chưa xác minh. Chỉ đọc bằng tab riêng, không Save hoặc thay đổi filter; dữ liệu và cấu hình là team-set, không phải factory default.

| ID | Surface | Quan sát / giới hạn | Tag |
|---|---|---|---|
| P34 | Dashboard 5943 > Time context filter | Filter đã lưu là Custom, Start 2026/11/10 12:00 AM và End 2026/11/11 12:00 AM; bốn Collects widget ghi tiêu đề 2026/11/10 - 2026/11/11 và có timestamp 2026/11/10 11:15 PM, 9:40 AM. Hai timestamp này cũng thấy ở Collects grid. Click thumbnail 11:15 PM mở player trong widget; không phát hoặc chỉnh. Chưa kiểm query, inclusive/exclusive boundary, dữ liệu gốc hay thay đổi format sau Save. | [UI 5.0.0.1220] |
| P35 | Project 27400 > Rules / Warrants / Targets | Rules: No rules; Warrants: No warrants; Targets: No Target Plural; từng list 0 of 0. Các bề mặt được mở nhưng không có dữ liệu ngày giờ, không kết luận ảnh hưởng hoặc phạm vi các Project khác. | [UI 5.0.0.1220] |
| P36 | Collect View Info | Collect mẫu 304353, list và Info cùng hiển thị 2026/11/25 3:11 AM; Info hiển thị Video Length 50s, là duration quan sát được. Không so sánh giá trị gốc, conversion timezone hoặc nội dung nhạy cảm; không tải file. | [UI 5.0.0.1220] |

## Project có Rules, Warrants và Targets — QA 2026-11-26

[UI 5.0.0.1220] Workspace dùng chung; About cuối lượt 1220, user Vu Nguyen Testing' User 23, role chưa xác minh. Project 15655 có dữ liệu hiện hữu. Cấu hình Date & Time đã đọc ở lượt QA ngay trước đó: YYYY/MM/DD, 12-hour, UTC-04:00, DST On; không đọc lại bốn trường trong lượt này nên không khẳng định setting không bị người khác thay đổi giữa hai lượt. Các kết quả dưới đây là trình bày tại một thời điểm, không chứng minh tác động của thay đổi setting. Tìm Project bằng ô search và trả lại chuỗi search ban đầu; mở các dialog chỉ đọc rồi Cancel, không sửa hay gửi.

| ID | Surface | Quan sát / giới hạn | Tag |
|---|---|---|---|
| P37 | Project 15655 > Rules | Danh sách có 11 rules, ví dụ rule Note Submitted Inactive hiển thị Created 2026/09/22; một rule SOS hiển thị Created 2025/10/15. Chưa trigger rule, chưa xác minh token DATETIME trong alert hoặc timestamp nguồn. | [UI 5.0.0.1220] |
| P38 | Project 15655 > Warrants | Danh sách 31 mục; Warrant mẫu list Start Date 2026/06/28, End Date 2026/06/30. Edit Warrant > Details cùng mẫu: Valid From 12:00 AM on 2026/06/28, Valid To 11:59 PM on 2026/06/30, Time Zone Eastern UTC-05:00, hai checkbox Adjust for Daylight Saving Time Off, Warrant Days 3; nhãn Deactivate Device(s) on Expiry hiển thị 2026/07/01. Cancel, không Save. Không kiểm timestamp gốc, đổi timezone, chuyển mùa hoặc reminder delivery. | [UI 5.0.0.1220] |
| P39 | Project 15655 > Targets | List 33 mục; Target mẫu Created 2023/11/22. Detail > Personal có Date of Birth nhưng mẫu này để trống; All Files 0, không có Date Added để đối chiếu. Cancel không Save. Không kết luận Date of Birth hoặc Files hoạt động theo format. | [UI 5.0.0.1220] |
| P40 | Project 15655 > Overview | Files có thời gian ví dụ 2026/11/11 2:31 AM; Collects có dữ liệu ví dụ 2026/10/22 6:52 AM. Chỉ đọc, không tải hoặc mở nội dung. | [UI 5.0.0.1220] |

## Target có Date of Birth và Files — QA 2026-11-26

[UI 5.0.0.1220] Workspace QA dùng chung, About 1220 và Date & Time đọc sau probe: YYYY/MM/DD, 12-hour, UTC-04:00 Georgetown/La Paz/Manaus/San Juan, DST On. User Vu Nguyen Testing' User 23; role chưa xác minh. Project 15655, Target hiện có tên Target: chỉ đọc list và dialog, Cancel, không Save hay tải file. Các giá trị ở một cấu hình; không xác nhận format khác, raw timestamp hoặc timezone conversion.

| ID | Surface | Quan sát / giới hạn | Tag |
|---|---|---|---|
| P41 | Target > Date of Birth | Target mẫu có Date of Birth 2026/05/13 ở list và Personal detail, cùng dạng YYYY/MM/DD. Không chỉnh giá trị hoặc lưu; không kiểm các format khác, biên múi giờ hay default. | [UI 5.0.0.1220] |
| P42 | Target > All Files | Cùng Target: All 10, Personal 1, Vehicle 3, Supporting 3, Files 3. Cột Date Added của ba file lần lượt 2026/05/12 3:02 AM, 2026/05/04 10:06 PM, 2026/05/12 3:03 AM: dạng YYYY/MM/DD và 12-hour AM/PM. Chỉ xem metadata; không mở hay tải file, chưa kiểm nguồn timestamp và format khác. | [UI 5.0.0.1220] |

Đã dùng sort Date of Birth để tìm dữ liệu; trạng thái ban đầu của sort chưa được ghi lại, sau lượt kiểm tra sort hiển thị ascending và có thể còn được lưu theo preference. Không thay đổi nội dung Target hay setting Date & Time.

## Đối chiếu Target DOB / Files với ADO và Project Files — 2026-11-26

[UI 5.0.0.1220] QA dùng chung; About đọc trong lượt xác nhận 1220. Các kết quả Target P41–P42 được quan sát tại cấu hình YYYY/MM/DD + 12-hour ở lượt trước; không thay đổi setting để thực hiện so sánh. ADO đọc live 2026-11-26:

| ID | Nguồn / bề mặt | Đối chiếu và phạm vi | Tag |
|---|---|---|---|
| P43 | ADO 161479, 161481 | Story 161479 yêu cầu các ngày thuộc phạm vi hiển thị/nhập theo Date Format workspace; task 161481 nêu phần ngày của hiển thị ngày hoặc ngày giờ dùng Date Format, giữ hành vi giờ và timezone hiện có. Đây là baseline tổng quát, cần đối chiếu inventory và exception cho từng surface. | [REQ ADO 161479] [REQ ADO 161481] |
| P44 | Target Date of Birth / bug 159017 | Bug Closed, live 2026-11-26: Date of Birth ở Create/Edit Target > Personal phải theo Workspace Date Format. Mẫu P41 hiển thị YYYY/MM/DD giống cấu hình đã quan sát ở list và detail; phù hợp cho một mẫu/một format, không chứng minh sửa triệt để hoặc kết luận các format khác. | [REQ ADO 159017] [UI 5.0.0.1220] |
| P45 | Target All Files / bug 161829 | Bug Closed, live 2026-11-26: phần ngày Date Added phải theo Workspace Date Format, giữ hành vi giờ hiện có; bug nêu ví dụ YYYY-MM-DD. P42 có ba giá trị YYYY/MM/DD + AM/PM phù hợp cấu hình đã quan sát; chỉ một format, không kiểm ví dụ YYYY-MM-DD của bug, raw timestamp hay tác động sau Save. Time Format có requirement riêng ở 162854; không suy từ bug 161829 rằng mọi time behavior thay đổi theo Date Format. | [REQ ADO 161829] [REQ ADO 162854] [UI 5.0.0.1220] |
| P46 | Project 15655 > Files | Overview Files hiển thị một file video ở 2026/11/11 2:31 AM; Files table Date Added hiển thị cùng tên và thời gian đó, card Uploaded chỉ hiển thị 2026/11/11. Hai file trùng tên có thời gian khác nhau (2:31 và 2:30), nên chưa chứng minh danh tính bằng ID; không mở/tải file. Một cấu hình, chưa kiểm Purge Date hay raw timestamp. | [UI 5.0.0.1220] |

Các bug Closed là lịch sử liên quan, không được loại khỏi regression. Không chỉnh setting, dữ liệu Project/Target, không tải file. Cần chạy các format khác và đối chiếu sau Save trên workspace an toàn trước khi đánh giá hồi quy đầy đủ.
## Probe YYYY-MM-DD trên blank — 2026-11-26

[UI 5.0.0.1220] Blank `vublankv40.360awareqa.com`, Chrome Your Chrome; About đầu lượt 5.0.0.1220, account Vu Nguyen Testing' User 23, role chưa xác minh. Baseline đọc trước thao tác: MM/DD/YYYY, 12-hour, (UTC) Coordinated Universal Time, DST Off. Save tạm YYYY-MM-DD, giữ ba trường còn lại; rời trang và mở lại Date & Time thấy YYYY-MM-DD vẫn được lưu. Không xác nhận reload trình duyệt trong lượt này. Sau probe Save lại baseline, rời trang rồi mở lại xác nhận đủ bốn trường. Các lần Save có thể tạo audit history; không xóa audit, không tạo hoặc sửa record, không gửi.

| ID | Surface | Quan sát / đối chiếu | Giới hạn |
|---|---|---|---|
| P47 | Date & Time / Broadcast Events > All | Preview sau chọn YYYY-MM-DD có dạng `2026-11-26 8:15:39 AM (UTC+0.00) UTC`. Sau Save, Broadcast Events > All có hai draft hiện hữu, một Sent Date `2026-11-19 9:47 PM`; trường còn lại rỗng. Sau rời và mở lại Settings, Date Format vẫn YYYY-MM-DD. | Chỉ một timestamp, 12-hour/UTC/DST Off; không kiểm nguồn timestamp hoặc reload trình duyệt. Draft chỉ được đọc. [UI 5.0.0.1220] |
| P48 | Target > Personal Date of Birth / All Files | Không thấy Project trên sidebar hoặc Manage > Spaces; Manage chỉ hiển thị Sites và Subsites, Subsites `0 of 0`. Vì chưa có đường UI tới Project/Target, không quan sát được DOB hay Date Added dưới YYYY-MM-DD tại blank. | BLOCKED / NOT PROBED, không kết luận pass/fail 159017 hoặc 161829. Chưa xác định thiếu module, cấu hình hay quyền; không chứng minh Project không hỗ trợ. Mẫu QA P41–P42 chỉ ở YYYY/MM/DD, không thay thế phép kiểm này. [UI 5.0.0.1220] [REQ ADO 159017] [REQ ADO 161829] |

Bước còn thiếu: tại blank có Project/Target khả dụng, tạo dữ liệu tổng hợp được phép (DOB và file), lưu YYYY-MM-DD rồi đối chiếu Create/Edit Personal và Target All Files Date Added với 159017/161829; kiểm thêm các format khác, khôi phục setting và xóa fixture của lượt kiểm. Không thay setting workspace dùng chung để suy ra kết quả blank.

## Tìm đường vào Project trên blank — tiếp nối 2026-11-26

[UI 5.0.0.1220] About trên blank xác nhận build 5.0.0.1220, account Vu Nguyen Testing' User 23. Date & Time hiện có MM/DD/YYYY, 12-hour, UTC, DST Off. Smart Search với từ `Project` hiển thị vùng kết quả trống tại thời điểm quan sát; không thấy đường vào Project. Tham khảo P48: sidebar/Manage không có Project và Subsites 0 of 0. Không đủ căn cứ kết luận module bị tắt hoặc tài khoản thiếu quyền.

Kết nối điều khiển Chrome sau đó hết thời gian chờ khi lấy trạng thái dịch vụ; việc kiểm tra tiếp cấu trúc Spaces/quyền bị gián đoạn. Không thực hiện Save, tạo hoặc sửa record trong lượt tiếp nối này. Target Personal Date of Birth và Target Files với YYYY-MM-DD theo 159017/161829 vẫn BLOCKED / NOT PROBED; không có kết luận pass/fail. Khi kết nối phục hồi, tiếp tục kiểm tra đường vào qua giao diện và quyền chỉ đọc; nếu có Project thì tạo fixture tổng hợp, đối chiếu hai bug, khôi phục Date & Time và xóa fixture.

## 1. Requirement baseline
| ID | Statement | Source | Tag |
|---|---|---|---|
| R1 | Admin cấu hình default timezone; email/SMS alert sử dụng timezone workspace; dữ liệu Device Forward tiếp tục UTC. | Dossier 160856 | [REQ ADO 160856] |
| R2 | Default Time Zone là single-select bắt buộc; yêu cầu mặc định UTC; danh sách theo timezone được hỗ trợ. | Dossier 160857 | [REQ ADO 160857] |
| R3 | Collect/Protect/SRA đổi panel thành Date & Time, có Default Time Zone và Respect Daylight Saving Time; yêu cầu default DST Off. | Dossier 160858 | [REQ ADO 160858] |
| R4 | Date Format gồm MM/DD/YYYY, DD/MM/YYYY, YYYY/MM/DD, MM-DD-YYYY, DD-MM-YYYY, YYYY-MM-DD; giữ lựa chọn hiện có khi nâng cấp. | Dossier 161480 | [REQ ADO 161480] |
| R5 | Áp dụng Date Format cho hiển thị và input thuộc phạm vi Plus, Track, Protect, Collect, AFP, SRA. | Dossier 161479 | [REQ ADO 161479] |
| R6 | Các report được chỉ định và export hỗ trợ Date Format; chỉ đổi trình bày, không đổi giá trị gốc. | Dossier 161482 | [REQ ADO 161482] |
| R7 | Workspace Time Format hỗ trợ 12/24 giờ, độc lập preference đồng hồ toolbar cá nhân. | Dossier 162852 | [REQ ADO 162852] |
| R8 | Time Format bắt buộc; lựa chọn 12-hour (5:30:00 PM), 24-hour (17:30:00); yêu cầu default 12-hour cho workspace hiện có. | Dossier 162853 | [REQ ADO 162853] |
| R9 | Date and Time Preview phản ánh Date Format, Time Format, Default Time Zone và DST. | Dossier 162853 | [REQ ADO 162853] |
| R10 | Các location được liệt kê dùng Workspace Time Format, giữ độ chính xác giây và timestamp gốc; toolbar, duration, raw payload và nội dung tài liệu thuộc ngoại lệ. | Dossier 162854 | [REQ ADO 162854] |
| R11 | Reports, export và subscription thuộc phạm vi dùng Time Format; tuân thủ schema và ngoại lệ machine-readable. | Dossier 162855 | [REQ ADO 162855] |
| R12 | Bảy report filters được nêu chuyển 12/24-hour, giữ precision, query và saved filter; xác nhận ngoại lệ kỹ thuật. | Dossier 162988 | [REQ ADO 162988] |
| R13 | Email/SMS alert dùng timezone và DST của workspace; DST supplement to R1. | Dossier 160859 | [REQ ADO 160859] |

## 2. UI inventory
Các nhãn và control dưới đây đã thấy trên UI 1219; xem hai mục probe ở đầu. Một số data-testid đã xác minh qua DOM; type HTML chi tiết, maxlength và factory default thực tế chưa kiểm chứng.
| ID | Control | Type theo ADO | data-testid / default / trạng thái | Tag |
|---|---|---|---|---|
| U1 | Date Format * | Single select | Blank hiện tại MM/DD/YYYY; 6 options; data-testid workspace-settings-general-date-format-select | [UI 5.0.0.1219] [REQ ADO 161480] |
| U2 | Time Format | Single select | Blank hiện tại 12-hour; có 12/24-hour; data-testid workspace-settings-general-time-format-select | [UI 5.0.0.1219] [REQ ADO 162853] |
| U3 | Default Time Zone | Searchable single select | UTC; clear báo required và Save disabled; data-testid workspace-settings-general-default-time-zone-select (wrapper), kmi-multi-select-text-input (input) | [UI 5.0.0.1219] [REQ ADO 160857] |
| U4 | Respect Daylight Saving Time | Switch | Blank hiện tại Off; data-testid workspace-settings-general-date-format-dst-toggle | [UI 5.0.0.1219] [REQ ADO 160858] |
| U5 | Date and Time Preview | Display | Cập nhật theo form; data-testid workspace-settings-general-date-time-preview-value | [UI 5.0.0.1219] [REQ ADO 162853] |
| U6 | Save / Cancel | Buttons | Hiện khi dirty; ẩn sau Save/Cancel; data-testid collected at P22; selector not recorded | [UI 5.0.0.1219] [REQ ADO 152089] |

## 2B. Impacted areas
Trạng thái từng phần: xem các mục probe đầu tài liệu; bề mặt rỗng chỉ xác nhận trạng thái rỗng, chưa xác minh tác động. Nhóm tương ứng tại mục 9. Quan hệ được dẫn từ ADO hoặc là bề mặt cần xác định, không mặc định mọi bề mặt chịu ảnh hưởng.
| ID | Surface | Nội dung cần xác minh | Probe | ADO | Nhóm |
|---|---|---|---|---|---|
| S1 | Cấu hình Date & Time | Chọn ngày, giờ, múi giờ, DST và preview | PROBED một tổ hợp + reload, blank 1219 | 160857, 162853 | Xem mục 9 |
| S2 | Lists và cards | Ngày/giờ ở Broadcast, Alert, Collect, Devices | PROBED một phần: Broadcast Templates Created; Broadcast list cùng record đổi theo hai format (P20); Users list Last Session/Created đối chiếu lại trên 1220 tại P26; Collects trống | 161481, 162854 | Xem mục 9 |
| S3 | Filter và date/time picker | Khoảng ngày; giờ 12/24 và giá trị truy vấn | PROBED một phần: template Created filter và History Time 12/24 (P7); query chưa kiểm | 161809, 162988 | Xem mục 9 |
| S4 | Detail, toolbar và dialog | Alert Detail, Collect, Device, Files, warrants | PROBED một phần: Broadcast Event History có Activity Date (P20); User Detail Preferences so sánh trên blank (P27); Collect View Info và Device Overview Latest Collects có dữ liệu QA (P33/P36), chỉ đọc một format; Alert/Files/warrants chưa kiểm | 161813, 162854 | Xem mục 9 |
| S5 | Home widgets | Recent Alerts và thời điểm | ĐÃ MỞ: Recent Alerts rỗng, không có timestamp (P8); tác động NOT PROBED | 163243 | Xem mục 9 |
| S6 | Project Overview | Alerts, Files, Collects | PROBED một phần trên QA: Overview Project 27400 rỗng (P31); Project 15655 có Files/Collects (P40); chưa so sánh format; blank chưa thấy Project | 162854 | Xem mục 9 |
| S7 | Project tabs và widget | Files, Notes, Targets, Rules, Reports, Warrants | PROBED một phần trên QA: Project 15655 có Rules/Warrants/Targets, dates và Warrant detail (P37–P39); Target khác có DOB và Files ở một format (P41–P42), đối chiếu bug 159017/161829 (P44–P45); Project Files một phần (P46); chưa so sánh sau Save; Project 27400 rỗng (P35) | 161481, 162854 | Xem mục 9 |
| S8 | Activity và Notifications | Thời gian Activity; nội dung thông báo | ĐÃ MỞ Activity: không thấy item (P12); nội dung/thời gian NOT PROBED | 160859, 162854 | Xem mục 9 |
| S9 | Smart Search | Ngày/giờ nếu có, phạm vi chưa xác nhận | ĐÃ MỞ và thử hai truy vấn, đều không có kết quả (P21); timestamp NOT PROBED | — | Xem mục 9 |
| S10 | Export Excel/CSV | Định dạng, giá trị gốc, header và exceptions | PROBED một phần Broadcast CSV/Excel, hai tổ hợp (P17/P19); export khác chưa kiểm | 161482, 162855 | Xem mục 9 |
| S11 | Export JSON/XML/KML | Schema, timestamps máy và ngoại lệ | PROBED một phần Broadcast JSON (P18); schema kỳ vọng và XML/KML chưa kiểm | 162855 | Xem mục 9 |
| S12 | Email/SMS/push | Workspace timezone/DST và format; push chưa rõ | NOT PROBED: chưa kiểm trong vòng này | 160859, 163152 | Xem mục 9 |
| S13 | Security Roles summary | Khả năng xem cấu hình, vai trò liên quan | PROBED một phần Site Admin (P10); quyền thực thi chưa xác minh | — | Xem mục 9 |
| S14 | Security Roles editor | Quyền truy cập màn hình cấu hình | PROBED một phần New Site Role, Cancel (P10); quyền Date & Time chưa xác định | — | Xem mục 9 |
| S15 | Dashboard | Widget, time filter và custom range | PROBED một phần: Custom Start so sánh lại trên 1220 (P29); blank widgets trống (P28); QA Collects có dữ liệu và Custom range đã lưu (P30/P34); so sánh đổi setting, query và ranh giới NOT PROBED | 163132, 163192 | Xem mục 9 |
| S16 | Audit Logs | Sự kiện thay đổi setting, thời gian và filter | PROBED một phần: Date Format và DST, blank 1219 | 152593, 160972 | Xem mục 9 |
| S17 | Localization | Nhãn, lựa chọn, định dạng, ngôn ngữ | NOT PROBED: chưa kiểm trong vòng này | 156587 | Xem mục 9 |
| S18 | Workspace types | Plus, Track, Protect, Collect, AFP, SRA; RF chưa xác nhận | NOT PROBED: chưa kiểm trong vòng này | 161479, 160858 | Xem mục 9 |
| S19 | Quyền config | Admin và role khác có/không quyền | NOT PROBED: chưa kiểm trong vòng này | 160856 | Xem mục 9 |
| S20 | Reports & subscriptions | Report, filter, export, lịch Start/Deliver | PROBED một phần form Start Time và History filter (P6/P7); schedule/export chưa kiểm | 161482, 162855, 162988 | Xem mục 9 |
| S21 | Rule tokens và Device Forward | DATETIME; dữ liệu raw Device Forward giữ UTC | NOT PROBED: chưa kiểm trong vòng này | 162854, 160856 | Xem mục 9 |
| S22 | Mobile app | Ngoài phạm vi web; không suy luận | NOT PROBED: ngoài phạm vi web | — | Xem mục 9 |

## 3. Behavior
| ID | Hành động | Kết quả theo nguồn; runtime | Tag |
|---|---|---|---|
| B1 | Chọn Date Format | Preview đổi ngay; sau Save/reload template Created đổi từ 11/23/2026 sang 23-11-2026 | [UI 5.0.0.1219] [REQ ADO 161481] |
| B2 | Chọn 24-hour | Preview đổi sang 24 giờ với giây; downstream khác chưa kiểm | [UI 5.0.0.1219] [REQ ADO 162854] |
| B3 | Đổi setting | Preview cập nhật ngay date, time, timezone và DST trong các tổ hợp đã thử | [UI 5.0.0.1219] [REQ ADO 162853] |
| B4 | Chọn timezone/DST: alert email/SMS dùng giá trị workspace; runtime NOT PROBED | Không có quan sát UI | [REQ ADO 160859] |
| B5 | Save và Cancel | Save giữ một tổ hợp sau reload; Cancel hoàn tác form; server error chưa kiểm | [UI 5.0.0.1219] [REQ ADO 152089] |

## 3B. CRUD matrix
| Thao tác | Kế hoạch / actual | Probe status | Tag |
|---|---|---|---|
| Create | Singleton; chưa xác nhận có create hoặc bật lần đầu | NOT PROBED | [REQ ADO 160857] |
| Read | Đọc các field tại QA và blank; factory default và đa số surface chưa kiểm | PROBED một phần 1219 | [REQ ADO 162853] |
| Update + Save | Một tổ hợp bốn trường; reload/reopen, template/filter/audit và khôi phục | PROBED một tổ hợp blank 1219; từng option chưa probe | [REQ ADO 162853] |
| Delete / disable + Save | DST Off + Save khi khôi phục; reload đọc lại | PROBED một phần 1219; delete singleton chưa xác nhận | [REQ ADO 160858] |
| Re-enable + Save | DST On cùng ba thay đổi khác; reload/reopen | PROBED một tổ hợp 1219; chưa tách riêng field | [REQ ADO 160858] |
| Save không đổi | Kiểm trạng thái nút và kết quả | NOT PROBED | [REQ ADO 152089] |
| Save lỗi | Clear timezone báo required, Save disabled; server failure chưa kiểm | PROBED validation một phần 1219 | [REQ ADO 160857] |
| Cancel | Đổi form, Cancel, kiểm form khôi phục | PROBED blank 1219; reload riêng sau Cancel chưa kiểm | [REQ ADO 152090] |

## 4. Business logic
| ID | Rule | Source | Tag |
|---|---|---|---|
| L1 | Workspace Time Format độc lập preference đồng hồ cá nhân; giữ timestamp và timezone gốc. | 162852/162853 | [REQ ADO 162852] |
| L2 | Các location trong inventory giữ precision giây/phút; date-only, duration, raw payload, filename có cấu trúc không thuộc thay đổi. | 162854 | [REQ ADO 162854] |
| L3 | Default timezone và DST workspace dùng cho alert email/SMS; Device Forward giữ UTC theo story. | 160856/160859 | [REQ ADO 160856] |
| L4 | Các report đã chỉ định và export hỗ trợ format; trường có schema bắt buộc phải được nhận diện làm ngoại lệ. | 162855 | [REQ ADO 162855] |
| L5 | DST cho warrant có lịch sử phụ thuộc setting; bug 152142/152573 cũ khác yêu cầu 160858/160992 sau này; xác minh scope hiện tại Q3. | 152138/160858/160992 | [REQ ADO 160858] |

## 5. UX / layout
| ID | Item | Giá trị đo | Viewport | Tag |
|---|---|---|---|---|
| X1 | Preview, fields và validation | NOT TESTED: chưa đo | NOT PROBED | [REQ ADO 162853] |

## 6. Open questions
| ID | Câu hỏi | Trạng thái |
|---|---|---|
| Q1 | Giá trị factory thực tế của từng trường trong workspace blank chưa từng chỉnh là gì? | Chưa trả lời / chưa probe |
| Q2 | Save, Cancel, dirty state, cảnh báo rời trang, validation và lỗi server thực tế ra sao? | Một phần đã probe; cảnh báo rời trang, validation khác và lỗi server chưa kiểm |
| Q3 | Phạm vi hiển thị DST khi Warrant bị tắt và giữa các loại workspace hiện tại là gì? Xem 160858 và 160992; 152142 và 152573 là lịch sử cũ. | Chưa trả lời / chưa probe |
| Q4 | Smart Search, push, Home, Security Roles, audit event và localization áp dụng những trường nào? | Chưa trả lời / chưa probe |
| Q5 | Giới hạn, timezone hỗ trợ, non-hour offset và hành vi chuyển DST như thế nào? | Chưa trả lời / chưa probe |
| Q6 | FEMA reference và input Effective/Onset/Expires giữ 24h theo tích hợp hay không? | Chưa trả lời / chưa probe |
| Q7 | Các exception export machine-readable, schema và Device Forward cụ thể theo từng trường là gì? | Chưa trả lời / chưa probe |
| Q8 | Phân quyền xem/sửa, xung đột khi hai admin cùng Save và thông báo lỗi thế nào? | Chưa trả lời / chưa probe |
| Q9 | RF workspace có các thiết lập và phạm vi như Plus hay không? | Chưa trả lời / chưa probe |
| Q10 | Preview dùng thời điểm hiện tại hay thời điểm mẫu; đối chiếu requirement 162853 và bug 163000. | Chưa trả lời / chưa probe |

| Q11 | User Detail > Preferences > Date & Time preview có phải dùng Workspace Time Format hay tuân theo quy tắc đồng hồ cá nhân? | Chưa trả lời; P27 xác nhận AM/PM khi workspace 24-hour trên build 1220; chưa kết luận lỗi |

## 7. Known bugs / exclusions
Các dòng sau là kết quả tìm theo index, không đầy đủ mọi bug liên quan. Đã đọc live trạng thái 67 ID ngày 2026-11-26: 67 bug lịch sử Closed; bug 164066 mới New; dữ liệu mô tả lịch sử vẫn theo index, dossier chi tiết chưa được đọc hết. Không loại trừ bất kỳ scenario nào.
| ADO | State live 2026-11-26 | Lần thay đổi trong index | Scenario theo index | Exclude |
|---|---|---|---|---|
| 152089 | Closed | 2025-04-14 | Workspace Settings > General > Date & Time > Turn on/ off toggle Respect Daylight Saving Time > But not show button cancel and save | No |
| 152090 | Closed | 2025-04-14 | Workspace Settings > General > Date & Time > Turn on/ off toggle Respect Daylight Saving Time > Click cancel but still show button Cancel and Save | No |
| 152136 | Closed | 2025-04-16 | Workspace Settings > General > Date & Time > Turn on/ off toggle Respect Daylight Saving Time > Click save: Should not flashing button cancel and save | No |
| 152138 | Closed | 2025-04-28 | Setting > Date & Time > Turn on/off toggle daylight > Edit warrant should default check/ uncheck check box  Adjust for Daylight Saving Time | No |
| 152142 | Closed | 2025-04-28 | [Workspace SRA, Collect, Protect ] > Settings > General > Date & Time > The Daylight Saving Time toggle should be removed and The label should be changed to "Date Format" | No |
| 152573 | Closed | 2025-05-05 | Workspace setting > Should hide toggle  'Respect Daylight Saving Time' > When portal turn off warrant | No |
| 152574 | Closed | 2025-05-07 | Project > Warrants that have never been edited before > the Time Zone field and the Adjust for Daylight Saving Time toggle automatically change when the user updates “Respect Daylight Saving Time” toggle and user UTC | No |
| 152593 | Closed | 2025-05-07 | Setting > General > Date & time > Turn on/off toggle Respect Daylight Saving Time > Audit log > Column Entity Name should change from 'General' to 'Date & time' | No |
| 156515 | Closed | 2026-01-07 | Manage > Device List > Export to CSV > Date format does not follow workspace settings | No |
| 156560 | Closed | 2026-01-07 | Report > Chat > Export to CSV > Date format does not follow workspace settings | No |
| 156587 | Closed | 2026-01-12 | PLUS-4150 Workspace Settings > General > Date & Time – Date format options display in lowercase instead of uppercase | No |
| 159017 | Closed | 2026-05-20 | Project Target > Create/Edit Target > Date of Birth field does not follow Workspace Date Format setting | No |
| 159040 | Closed | 2026-05-18 | Project > Targets > Export > Export file displays incorrect date format, missing height/weight unit, and shows Created time | No |
| 159608 | Closed | 2026-06-03 | Tracker > Command Tab > Command Queue> Exported Command Queue does not follow Date & Time format configured in Settings | No |
| 160530 | Closed | 2026-07-17 | Workspace Settings > File Templates > Created date does not follow the configured Date Format | No |
| 160918 | Closed | 2026-07-28 | Workspace Settings > General > Date & Time > Save button remains enabled when Default Time Zone is blank | No |
| 160925 | Closed | 2026-07-28 | 360º Collect/Protect/SRA > Workspace Settings > General > Date & Time > Default Time Zone field is missing | No |
| 160941 | Closed | 2026-07-29 | Reports/ Alerts list > Export Displays Incorrect UTC Offset for Time Zones with Non-Hour Offsets | No |
| 160972 | Closed | 2026-07-29 | Audit Logs/ Record Management Report > Date filters send incorrect UTC Start/End values when Daylight Saving Time is enabled | No |
| 160992 | Closed | 2026-07-31 | Workspace Settings > General > Date & Time > "Respect Daylight Saving Time" Switch Missing When Warrant Is Disabled | No |
| 161561 | Closed | 2026-09-07 | Alert Details > Recent Stops > Date does not follow configured Date Format | No |
| 161734 | Closed | 2026-09-10 | Settings > Templates > Export Templates > Create/Edit Template > Custom Report Date Range does not use the Date Format configured in Settings | No |
| 161737 | Closed | 2026-09-16 | Export Project Data > Exported Excel header does not use the configured Date Format | No |
| 161802 | Closed | 2026-10-01 | [SRA] Setting > General > Date & Time > Unsupported new Date Format options are displayed | No |
| 161807 | Closed | 2026-09-10 | Collects > Map/Split (popup) & Collect Detail > Created Date does not follow configured Workspace Date Format | No |
| 161809 | Closed | 2026-09-09 | Filter Panel > Date Range does not follow configured Workspace Date Format | No |
| 161812 | Closed | 2026-09-10 | Project> Files> PDF Form Detail> Info Panel > “Date Added” does not follow configured Date Format | No |
| 161813 | Closed | 2026-09-16 | Alert detail > Last know location info/ Alert location info/ Comment/ History/ Device Log/ FEMA info/Attachment > Date does not follow configured Workspace Date Format | No |
| 161814 | Closed | 2026-09-10 | Project > Notes > Upload New Collect > Collect date does not follow configured Date Format | No |
| 161818 | Closed | 2026-09-10 | Alert List > Export > Date fields do not follow configured Workspace Date Format | No |
| 161824 | Closed | 2026-09-09 | Device Detail/ Map element detail/Project detail > Files > Uploaded Date does not follow configured Workspace Date Format | No |
| 161829 | Closed | 2026-09-10 | Project > Target > Create/Edit > Files > Date Added does not follow configured Workspace Date Format | No |
| 161830 | Closed | 2026-09-10 | Main Reports / Project Reports > Date fields do not follow configured Workspace Date Format | No |
| 161832 | Closed | 2026-09-18 | Main Reports / Project Reports > Date fields do not follow configured Workspace Date Format | No |
| 161833 | Closed | 2026-09-09 | Main Reports / Project Reports > Map/Split View > Location Popup > Date does not follow configured Workspace Date Format | No |
| 161836 | Closed | 2026-09-17 | Rules > [DATETIME] Token > Triggered Alert Date does not follow configured Workspace Date Format | No |
| 161838 | Closed | 2026-09-10 | FEMA IPAWS > List > Sent date does not follow configured Workspace Date Format | No |
| 161840 | Closed | 2026-09-10 | User Preferences ( user detail, setting)> Date & Time > Reference Date does not follow configured Workspace Date Format | No |
| 161849 | Closed | 2026-09-09 | Settings > Templates > Broadcasts > Created date does not follow configured Workspace Date Format | No |
| 161889 | Closed | 2026-09-11 | Playback Mode > From/To date format is not updated immediately after changing Workspace Date Format | No |
| 161898 | Closed | 2026-09-10 | Reports > History / RF Survey > Date Format column does not follow configured Workspace Date Format | No |
| 161902 | Closed | 2026-09-16 | Projects > Export Project Data > Exported date/time does not follow configured Date & Time Format | No |
| 161947 | Closed | 2026-09-11 | FEMA IPAWS > List > Expand row > date does not follow configured Workspace Date Format | No |
| 161961 | Closed | 2026-09-16 | Email Notifications > Device Forward / Warrant > Date does not follow configured Workspace Date Format | No |
| 161968 | Closed | 2026-09-14 | Device Details > Command > Command Queue date group does not follow configured Date Format | No |
| 162016 | Closed | 2026-09-16 | Project > Project Detail > Export project data > Export csv file date fields do not follow configured Workspace Date Format | No |
| 162040 | Closed | 2026-09-16 | Device > Log > CSV export has incorrect date format and malformed content depending on how the file is opened | No |
| 162059 | Closed | 2026-09-18 | FEMA IPAWS > Export > Sent date does not follow configured Date Format and applied Date Range is missing from Excel export | No |
| 162510 | Closed | 2026-10-01 | Export Project Data > Collect Detail > CSV > Created date/time format is inconsistent when opened in Excel | No |
| 162519 | Closed | 2026-10-01 | Export Project Data > Report History/RF Survey > Excel/ CSV/ JSON/ XML> Date Format value does not match expected format | No |
| 162986 | Closed | 2026-10-16 | PLUS-6166 Alert Center > Alert Detail > Recent Stops > Time Does Not Follow Workspace Time Format | No |
| 163000 | Closed | 2026-10-16 | Workspace Settings > General > Date & Time > Preview Displays Incorrect Date and Time for Selected Time Zone | No |
| 163082 | Closed | 2026-10-20 | Report Subscriptions > Start Time Does Not Follow Workspace Time Format | No |
| 163132 | Closed | 2026-10-20 | Interactive Dashboard > Time > Custom Range Does Not Respect Workspace Time Format Settings | No |
| 163140 | Closed | 2026-10-20 | Report Subscription > Email > Start Time Does Not Follow Workspace Time Format | No |
| 163142 | Closed | 2026-10-20 | Project > Create/Edit Warrant > Date Field Labels Do Not Follow Workspace Time Format | No |
| 163143 | Closed | 2026-10-20 | Broadcast Event > Step 4 > Schedule Time Does Not Follow Workspace Time Format | No |
| 163145 | Closed | 2026-10-20 | Broadcast Event > Event History > Activity Date Does Not Follow Workspace Date & Time Format | No |
| 163150 | Closed | 2026-10-20 | Manage > KML Network Link > Expiry Hour Does Not Follow Workspace Time Format | No |
| 163152 | Closed | 2026-10-20 | Warrant > Expiry Warning Email Does Not Follow Workspace Time Format | No |
| 163188 | Closed | 2026-10-20 | Alert Center > FEMA IPAWS Alert Details Do Not Follow Workspace Date/Time Format | No |
| 163192 | Closed | 2026-10-21 | Interactive Dashboard > Time Filter Does Not Follow Workspace Date Format | No |
| 163213 | Closed | 2026-10-21 | PLUS-6228 Reports & Analytics > History > KML Export Description Does Not Follow Workspace Time Format | No |
| 163242 | Closed | 2026-10-21 | Reports > Stops / Common Stops > KML Export Does Not Respect Workspace Date & Time Format | No |
| 163243 | Closed | 2026-11-06 | Recent Alerts and Project Overview > Alert Timestamps Display Incorrectly for UTC-5 Without Daylight Saving Time | No |
| 163697 | Closed | 2026-11-10 | Reports > Date Time Column > Incorrect UTC Offset Is Displayed for Users in Pacific, Central, and Mountain Time Zones | No |
| 163741 | Closed | 2026-11-10 | # ADO 163741: Project > Notes > Operational Logs > New Log Entry > Date & Time Displays One Hour Ahead for Users in Pacific, Central, and Mountain Time Zones | No |

| 164066 | New | 2026-11-26 | Broadcast Events XLSX Sent Date hiển thị serial General; screenshot inline và workbook gốc đính kèm | No |

## 8. Coverage checklist
| Diện | Trạng thái |
|---|---|
| Yêu cầu, yêu cầu con và comments | Một phần; còn dossier/task/bug chưa đọc hết |
| Control, default, quyền, layout | Control một phần PROBED 1219; factory default, role, layout NOT PROBED |
| Save, reload, downstream, Cancel, lỗi | Một tổ hợp Save/reload và template/filter/audit PROBED; Cancel và required timezone PROBED; server failure và downstream khác NOT PROBED |
| Send/download | NOT PROBED; cần user go-ahead |
| Bugs và trạng thái | 67 trạng thái đã đọc live 2026-11-26; danh sách chưa đầy đủ |
| Tất cả workspace types | NOT PROBED |

## 9. Test case candidates theo impacted area
Các dòng là nhóm ứng viên, chưa phải test case. Save phải khôi phục giá trị ban đầu; chỉ chạy tại environment được phép.
| ID | Nhóm | Candidates |
|---|---|---|
| C1 | A. Cấu hình | Inventory, required, từng option ngày/giờ/múi giờ/DST, preview; defaults blank |
| C2 | A. Cấu hình | UPDATE từng field và option + Save, reload, reopen, so sánh downstream, khôi phục |
| C3 | A. Cấu hình | DST disable/re-enable + Save, reload và khôi phục; Create/Delete chỉ nếu UI hỗ trợ |
| C4 | A. Cấu hình | Save không đổi; field trống, invalid, lỗi server, Cancel, dirty và rời trang |
| C5 | B. Múi giờ | UTC, DST on/off, chuyển mùa, ngày nhuận, midnight, non-hour offset và preview |
| C6 | C. Phân quyền | Admin và role không có quyền; độc lập đồng hồ toolbar cá nhân |
| C7 | D. Lists/cards | Đổi format + Save rồi kiểm Broadcast, Alert, Device, Collect, sau reload |
| C8 | E. Filters | Đổi format + Save rồi so sánh date range, 12/24 giờ và query/saved filter |
| C9 | F. Details | Đổi format + Save rồi kiểm Alert Detail, Device, Collect, file và dialogs |
| C10 | G. Projects | Đổi format + Save rồi kiểm Overview, Files, Notes, Targets, Rules, Warrants |
| C11 | H. Home | Đổi format + Save rồi kiểm widgets và Recent Alerts |
| C12 | I. Activity/Search | Đổi format + Save rồi kiểm Activity và Smart Search nếu có ngày giờ |
| C13 | J. Reports | Đổi format + Save rồi kiểm reports, time filters, subscription và giá trị gốc |
| C14 | K. Export | Đổi format + Save rồi kiểm Excel/CSV/JSON/XML/KML; user đã cho phép download qua Downloads và chuyển sang F |
| C15 | L. Kênh | Đổi timezone/format + Save rồi kiểm email/SMS/push; gửi cần phê duyệt |
| C16 | M. Security Roles | Đổi setting + Save, kiểm summary/editor và quyền config không sửa role |
| C17 | N. Dashboard/Audit | Đổi format + Save, kiểm widgets, filter, audit và event |
| C18 | O. Locale/types | Đổi format + Save, kiểm locale và từng workspace type được truy cập |
| C19 | P. Ngoại lệ | Đổi format + Save, kiểm toolbar, duration, raw payload, filename, FEMA |
| C20 | Q. Hồi quy | Chạy các kịch bản bug có liên kết sau khi xác nhận trạng thái live |

## 9B. Bổ sung test case candidates từ probe 1219
| ID | Candidate | Liên kết | Ưu tiên |
|---|---|---|---|
| C21 | Save tổ hợp date/time/timezone/DST, reload/reopen, kiểm template Created và khôi phục | R2-R4, R8-R9, S1 | High |
| C22 | Kathmandu +05:45 preview và đối chiếu một thời điểm thực tế, sau reload | R2, R9, Q5 | High |
| C23 | Date range filter 23–24 November với dữ liệu đã chuẩn bị; đối chiếu query và các biên | R5, S3, Q5 | High |
| C24 | Save từng field riêng, kiểm audit Date Format, Time Format, timezone, DST; xác định timezone của audit | S16, Q4, Q8 | High |
| C25 | Sau khôi phục, reload và đối chiếu lại giá trị form và Created tại template | S1, S2 | High |
| C26 | Report Subscription Start Time 12 AM / 00:00, Save/reload riêng và delivery/schedule khi có dữ liệu | R11, S20, P6 | High |
| C27 | History Time Hour 1–12 + AM/PM so với 00–23; đối chiếu query và kết quả trên device tổng hợp | R12, S3, P7 | High |

| C28 | Bổ sung cho C1–C20: cùng record Broadcast list / Event History: Save 2 format, so sánh Sent Date và Activity Date, reload và restore | S2, S4, P20 | High |

## 10. QA knowledge
| ID | Kind | Nội dung |
|---|---|---|
| K1 | Risk | Setting ảnh hưởng xuyên suốt hệ thống; thời điểm, timezone và precision phải được so sánh riêng. |
| K2 | History | Các bug lịch sử trong mục 7 là regression candidates, không chứng minh build hiện tại. |
| K3 | Test data | Chỉ tạo dữ liệu AI_QA_TEST_; không chỉnh record người khác. |
| K4 | Recipient | Không gửi; chờ phê duyệt riêng nếu cần kiểm email/SMS/push. |
| K5 | Environment | QA và blank build 1219; account hiển thị đã ghi header, role chưa xác minh. |
| K6 | Cleanup | Ghi giá trị ban đầu, khôi phục, reload/re-read và cập nhật ledger khi thực sự chạy. |
| K7 | Scope | Mobile ngoài phạm vi; download qua Downloads rồi chuyển F đã được user cho phép; gửi thông báo chưa được phép trong vòng này. |

## Phụ lục P — Probe
| ID | Kết quả | Build / ngày |
|---|---|---|
| P1 | Vòng trước: Browser không khởi tạo do thiếu browser-service.mjs của phiên bản plugin được yêu cầu. Không truy cập môi trường, không sửa dữ liệu. | Không rõ / 2026-11-26 |
| P2 | Nguồn: dossier đồng bộ ADO 160856, 160857, 160858, 160859, 161479–161482, 162852–162855, 162988; index bug. | Không áp dụng / 2026-11-26 |
| P3 | Chưa xác minh đăng nhập; không kết luận đã đăng xuất. | Không rõ / 2026-11-26 |

## Knowledge delta lịch sử — trước probe 1219
- CONFIRMS: 0 quan sát mới; tài liệu ADO tái xác nhận phạm vi lịch sử nhưng chưa có probe.
- NEW: 0 quan sát mới.
- DIFFERS: 0 quan sát mới. Khác biệt lịch sử 152142/152573 so với 160858/160992 đã nêu, không kết luận runtime.
- Chưa cập nhật module note hoặc map vì không có phát hiện mới từ probe; chưa hoàn thành audit ADO.


- P4: ADO live 2026-11-26: 67 bug trong bảng đều Closed; 163697 và 163741 thay đổi so với index Active. Không có kiểm tra UI.

## Knowledge delta — probe 1219
- CONFIRMS: 2 nhóm: bốn control/preview và định dạng ngày template/filter phù hợp guide và dependency map, giới hạn trong tổ hợp được kiểm.
- NEW: Save/reload tổ hợp Kathmandu +05:45; validation UTC required; Cancel; audit Date Format/DST; restore và downstream đã ghi vào probe đầu tài liệu và module note.
- DIFFERS: 0 kết luận; timestamp audit cần xác định timezone trước khi đánh giá.
- Tham chiếu kiến thức: knowledge/360Plus_User_Guide/2026-10-23/03_Settings_DateTime_and_Dependencies.md; knowledge/360Plus_Impacted_Areas_Map.md.

## Tự kiểm checklist Part 1 — 2026-11-26

- Header: build 1219 đọc từ About; account hiển thị và môi trường đã ghi; role thực tế chưa xác minh.
- Traceability: R1–R13 có nguồn ADO; trạng thái 67 bug theo lần đọc live đã ghi ngày. Dossier/task/comment và mô tả tất cả bug chưa được rà hết; chưa đủ xác nhận toàn bộ citation/AC.
- UI/behavior: 6 nhóm control có nguồn; data-testid chính đã thu thập tại P22; một số thuộc tính DOM và đo layout chưa thu thập. Không suy luận factory default từ workspace đã dùng.
- CRUD: có Save, reload, Cancel, validation timezone và khôi phục; từng option, Save lỗi server, concurrency và nhiều downstream còn thiếu.
- Impacted areas: 22 nhóm được liệt kê; một số đã kiểm một phần, nhiều nhóm rỗng hoặc chưa kiểm. Không coi mở màn hình rỗng là kiểm ảnh hưởng thành công.
- Known gaps: export Broadcast CSV/XLSX/JSON đã kiểm một phần; export surface khác, gửi, Project, dashboard có dữ liệu, permissions thực thi, localization, workspace type khác, raw/query và DST transition còn NOT PROBED; mobile ngoài scope web. Chưa có BA approval cho các câu hỏi mở.
- Evidence: kết quả UI được ghi theo build và probe; ảnh Excel được nhúng trong bug 164066 và workbook export đã đính kèm. Chưa có screenshot cho toàn bộ UI; không có test case workbook.

## Knowledge delta bổ sung — History và subscription
- CONFIRMS: 2 quan sát phù hợp phạm vi requirement Time Format (Report Subscription và History filter), giới hạn UI form trên build 1219.
- NEW: chi tiết Start Time 12:00 AM / 00:00 và Hour 1–12 + AM/PM / 00–23 đã bổ sung vào module note Date & Time; audit query và tác động thực tế chưa xác nhận.
- DIFFERS: 0 kết luận; các màn hình rỗng và quyền chưa được suy diễn.
## Knowledge delta — dashboard probe 1219
- CONFIRMS: dashboard Custom Start phản ánh Date/Time format trong tổ hợp đã thử.
- NEW: cùng ngày 23/11 hiển thị 11/23/2026 12:00 AM và 23-11-2026 00:00; Created dashboard cũng đổi format. Widget không có dữ liệu, chưa kiểm query.
- DIFFERS: 0 kết luận. Project chưa thấy trong navigation không chứng minh không hỗ trợ.

## Knowledge delta — export Broadcast 1219
- CONFIRMS: CSV và JSON của mẫu thử đổi chuỗi Sent Date theo hai tổ hợp format đã lưu.
- NEW: CSV UTF-16LE không BOM; Excel baseline lưu serial General, tổ hợp so sánh lưu text; đã xác minh Excel Protected View và ghi bug 164066; expected format chi tiết cần BA xác nhận.
- DIFFERS: chưa kết luận, vì source timestamp và schema yêu cầu chưa được đối chiếu đầy đủ.

## Knowledge delta — Excel thực tế
- CONFIRMS: baseline Excel hiển thị serial General; comparison hiển thị chuỗi ngày giờ đúng mẫu trên Excel Protected View.
- NEW: lỗi hiển thị Excel baseline đã quan sát trực tiếp, cùng bề mặt ADO 162774 nhưng khác triệu chứng; chưa xác định duplicate hay nguyên nhân.
- DIFFERS: kết luận cũ 'có thể hiển thị số' được làm rõ bằng quan sát Excel; không sửa expected của workbook test case.

### ADO filing — Excel Sent Date serial (2026-11-26)
- New bug [164066](https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/164066), New, build 5.0.0.1219, blank workspace. Excel Protected View shows Sent Date J3 as 46345.91; stored numeric value 46345.907638888886 has General format. The actual exported baseline workbook is attached to the bug.
- Duplicate search across work-item states found no confirmed match for the numeric-serial symptom. Related: closed bug 162774 (date-only exports), closed bug 163078 (list date formatting), task 161039; parent story 161037. These are linked in ADO.
- Evidence: Excel screenshot bug164066_excel_sent_date.png is embedded inline in bug 164066 and the original workbook remains attached. Verified after reload: one image rendered at 1555 x 732; the ADO attachment download returned image/png. State, priority, severity, tag and related links remained unchanged. Exact desired export format requires BA confirmation. The primary QA environment was not reproduced for this finding.
## Knowledge delta — Broadcast History, 2026-11-26

- CONFIRMS: 1 nhóm — Broadcast list và Event History phản ánh date/time format trong mẫu đã kiểm (P20); không suy diễn query hay timestamp gốc.
- NEW: 2 nhóm — hai giá trị Activity Date của cùng draft và các data-testid P22; Smart Search thử hai truy vấn không có kết quả (P21).
- DIFFERS: 1 cập nhật bằng chứng — mô tả cũ Excel có thể hiển thị serial được thay bằng quan sát trực tiếp và bug 164066; không thay đổi expected test-case workbook.
- Knowledge: 03_Settings_DateTime_and_Dependencies.md; ledger ghi Save/restore, audit giữ lại.
## Knowledge delta — User Detail / Dashboard, 2026-11-26

- CONFIRMS: 0 kết luận mới trên build xác định; các quan sát trước reload cần xác minh lại sau build drift.
- NEW: P23–P25 là quan sát có điều kiện về Users list, personal Date & Time preview và widget rỗng; không đưa thành expected đã phê duyệt. Q11 cần BA/Dev xác nhận.
- DIFFERS: 0 kết luận; không sửa expected của workbook test case. Tham chiếu module note DateTime và test-data ledger.
## Knowledge delta — kiểm lại build 1220

- CONFIRMS: 3 nhóm quan sát trước đó — Users list đổi Date Format (P26), personal preview giữ AM/PM khi workspace 24-hour (P27), Dashboard Custom Start đổi format (P29).
- NEW: 1 nhóm — nguồn blank có 0 devices và No collects; hai widget tương ứng rỗng (P28), không suy diễn tác động trên dữ liệu.
- DIFFERS: 0; Q11 cần BA/Dev xác nhận, không thay expected trong test-case workbook.
## Knowledge delta — khảo sát QA dùng chung 1220

- CONFIRMS: 1 nhóm — dashboard Collects và Collect View/Device Overview hiển thị ngày giờ theo mẫu YYYY/MM/DD + 12-hour đang cấu hình, chỉ quan sát trình bày.
- NEW: 3 nhóm — dashboard 5943 có dữ liệu (P30), Project 27400 Details/Notes có ngày (P31–P32), cùng Collect hiển thị nhất quán trên ba bề mặt (P33).
- DIFFERS: 0 kết luận; chưa đổi cấu hình QA, không xác nhận quan hệ nhân quả, raw timestamp, timezone hay query. Knowledge note được cập nhật; không sửa test-case workbook.
## Knowledge delta — QA dashboard / Project / Collect bổ sung

- CONFIRMS: 2 nhóm — Custom range của dashboard 5943 có Collects hiển thị trong ngày quan sát; Collect list và Info hiển thị cùng một timestamp mẫu (P34/P36). Đây là quan sát UI, không xác nhận boundary hay timestamp nguồn.
- NEW: 1 nhóm — Project 27400 Rules/Warrants/Targets rỗng (P35); không suy diễn cho Project khác. Info có duration 50s (P36), chưa kiểm ngoại lệ ở format khác.
- DIFFERS: 0; chưa thay đổi expected trong test-case workbook.
## Knowledge delta — Project Rules, Warrants, Targets 1220

- CONFIRMS: 1 nhóm — Project Overview có Files/Collects với timestamp theo hình thức hiển thị đang thấy (P40); chưa xác nhận conversion.
- NEW: 3 nhóm — Rules Created (P37), Warrant list/detail với timezone và DST riêng (P38), Target Created và các trường rỗng (P39). Đây là quan sát một thời điểm, không phải BA approval.
- DIFFERS: 0 kết luận. Chưa thay đổi expected của workbook; cần mẫu DOB có dữ liệu và đối chiếu sau Save trên môi trường an toàn.
## Knowledge delta — Target DOB và Files, 2026-11-26

- CONFIRMS: 1 nhóm — DOB trong list và Personal detail trùng nhau ở mẫu đã kiểm.
- NEW: 1 nhóm — cùng Target có ba file với Date Added YYYY/MM/DD + 12-hour (P42).
- DIFFERS: 0; chưa kết luận nguyên nhân hay thay expected test-case workbook. Cần so sánh thêm các format và timestamp nguồn trong môi trường an toàn.
## Knowledge delta — đối chiếu Target và Project Files

- CONFIRMS: 2 nhóm — P41/P42 phù hợp kỳ vọng phần ngày của bug 159017/161829 tại một format; Project Files hiển thị date-only ở card và date/time ở table (P46), chưa chứng minh cùng ID.
- NEW: 1 nhóm — baseline yêu cầu phân biệt Date Format (161481) với Time Format (162854), và ví dụ bug 161829 cần kiểm YYYY-MM-DD riêng.
- DIFFERS: 0 kết luận; trạng thái Closed không chứng minh toàn bộ hồi quy, không sửa expected workbook.
## Knowledge delta — YYYY-MM-DD trên blank

- CONFIRMS: Settings giữ YYYY-MM-DD sau rời trang/mở lại; một Sent Date Broadcast hiển thị dạng YYYY-MM-DD + 12-hour (P47). Không xác nhận reload trình duyệt hay timestamp nguồn.
- NEW: Project/Target vẫn chưa có đường UI quan sát được trên blank build 1220; Subsites 0 of 0 (P48). DOB và Files ở YYYY-MM-DD theo 159017/161829 vẫn BLOCKED / NOT PROBED.
- DIFFERS: 0 kết luận về hai bug. Baseline được khôi phục và đọc lại sau điều hướng; không tạo fixture.
## Revision control — handoff 2026-11-30

### Coverage worklist status
| ID | Trạng thái | Ghi chú bằng chứng |
|---|---|---|
| A1 | PARTIAL | Có một Save/reload đồng thời bốn field trên blank; chưa tách từng option/field và downstream. |
| A2 | NOT PROBED | No-change, server/offline và hai-tab concurrency chưa thực hiện. |
| A3 | PARTIAL | Audit Date Format và DST đã thấy; Time Format/Timezone chưa có dòng riêng. |
| A4 | NOT PROBED | Chưa đổi User Preferences của account hiện tại và chưa so sánh user/workspace TZ. |
| A5 | NOT PROBED | Giả thuyết UTC-5 chưa được kiểm chứng bằng Save mới và UTC đồng thời. |
| A6 | PARTIAL | QA có dữ liệu đọc một format (P30–P46); chưa before/after Save và restore QA. |
| A7 | NOT PROBED | Chưa mở read-only ở SRA, Collect, Protect, Track, AFP trong lượt này. |
| A8 | PARTIAL | Site Admin summary/editor đã đọc; role hạn chế và quyền thực thi chưa probe. |
| A9 | NOT PROBED | Chưa probe biên DST tại timezone có DST. |
| A10 | DONE | Q15 NEEDS CLARIFICATION; không tạo được workspace mới. |
| A11 | DONE | Email/SMS/push, rule token, Device Forward, localization, mobile vẫn NOT PROBED với lý do. |
| A12 | NOT PROBED | Chưa có getBoundingClientRect/viewport measurement; mục 5 giữ NOT TESTED. |

### Structure worklist status
| ID | Trạng thái | Ghi chú |
|---|---|---|
| B1 | BLOCKED | ACL từ chối tạo index.lock; không claim commit/push. |
| B2 | DONE | Header đã nêu Owner/Reviewer/Status, build và mốc evidence. |
| B3 | DONE | Q11, 164066 và C28 đã rà lại với nhãn/dòng phân cách. |
| B4 | DONE | Canonical P1–P48 anchor index được thêm; probe dài giữ làm chi tiết. |
| B5 | DONE | U6 sửa thành “đã thu thập tại P22; selector chưa ghi lại”. |
| B6 | DONE | Có một khối Knowledge delta authoritative ở cuối; các khối cũ giữ provenance. |
| B7 | DONE | R13 ghi rõ là DST supplement của R1. |
| B8 | DONE | 9B ghi C21–C28 là bổ sung cho C1–C20; C24/C28 có Save thật. |
| B9 | DONE | Q12–Q15 chính thức hóa audit TZ, user/workspace TZ, DST transition, factory default. |

### Appendix P — canonical anchor index
| ID range | Surface / result | Build / date | Detail |
|---|---|---|---|
| P1–P5 | Bootstrap, ADO baseline, sign-in state, live bug states, control inventory | 1219 / 2026-11-26 | Corresponding probe sections above |
| P6–P12 | Reports subscription/history, Home, Dashboard, Roles, Broadcast, Activity | 1219 / 2026-11-26 | Impacted areas probe |
| P13–P20 | Dashboard/project/export/CSV/JSON/Excel/History | 1219 / 2026-11-26 | Dashboard/export/history sections |
| P21–P22 | Smart Search and DOM/test-id collection | 1219 / 2026-11-26 | Search/self-check |
| P23–P29 | Users, personal preview, widgets, build-1220 retests | 1220 / 2026-11-26 | User Detail/build drift sections |
| P30–P36 | QA dashboard, Project, Collect, custom range | 1220 / 2026-11-26 | QA read-only sections |
| P37–P46 | QA Project Rules/Warrants/Targets/Files | 1220 / 2026-11-26 | QA project sections |
| P47–P48 | YYYY-MM-DD and blank navigation | 1220 / 2026-11-26 | YYYY-MM-DD section |
| P1–P48 | Canonical index maps each anchor to the detailed probe with same ID; no new observation implied. | 1219/1220 / 2026-11-26 | This table supersedes scattered ordering |

### Knowledge delta — authoritative revision 2026-11-30
- **CONFIRMS (8):** four-field panel/preview; one blank Save/reload combination; Broadcast Templates/List/History formatting; Reports Subscription/History UI; Dashboard Custom Start; Broadcast CSV/JSON behavior; Excel serial observation; QA populated-surface read-only inventory.
- **NEW (6):** explicit per-field CRUD gaps; missing Time Format/Timezone audit evidence; user-vs-workspace timezone questions; canonical P1–P48 anchors; QA populated-surface inventory; bug 164066 as distinct Excel serial symptom.
- **DIFFERS (1):** U6 provenance corrected from NOT PROBED to collected at P22 with selector not recorded; R13 clarified as DST supplement to R1.
- **Files touched:** pack, module note, impacted-areas map, and Test_Data_Ledger.
- **SUPERSEDES:** wording implying full CRUD/full impacted-surface coverage; pack remains PARTIAL until A1–A9/A12 are probed.

### Open questions formalized
| ID | Question | Status |
|---|---|---|
| Q12 | Audit timestamp uses User Time Zone or Workspace Time Zone? | NEEDS CLARIFICATION; A5 not probed |
| Q13 | When User TZ differs from Workspace TZ, which TZ drives audit, Reports Date Time, Operational Log New Log Entry and toolbar? | NEEDS CLARIFICATION; A4 not probed |
| Q14 | Does a DST transition at the boundary render preview/timestamps correctly? | NEEDS CLARIFICATION; A9 not probed |
| Q15 | What are factory defaults on a genuinely new workspace? | NEEDS CLARIFICATION; no new workspace created |


## Revision 2026-12-01 — đọc ADO scope trước, probe tiếp trên blank (build 5.0.0.1250)

Ngày 2026-12-01 · Environment: blank https://vublankv40.360awareqa.com/ · build 5.0.0.1250 (Avatar > About) · Owner: Vu Nguyen · Reviewer: user · Status: Draft, vẫn PARTIAL.
Theo user (2026-12-01): đọc task/story trước khi probe. Nguồn: dossier `Sources\162854`, `162855`, `162988`, `161479`, `161481`, `161482`, `160856`, `160859` (ADO_Knowledge). Skill qa-specpack-author 2026-12-01: scope **360 Plus only**. A7 (SRA/Collect/Protect/Track/AFP) và S17 (Localization fr/ar) là `OUT OF SCOPE (user rule 2026-12-01)`, không phải NOT PROBED.

### D1. Setting này áp dụng cho mục nào (theo ADO)
| Nguồn | Áp dụng | Ngoại lệ |
|---|---|---|
| 161479/161481 Date Format | Hiển thị và nhập ngày toàn app: Collects Map/Split/Detail Created, Action Alerts, Project Controller Created, Project Files Recent File Date, Map Elements Uploaded/Created, PDF Form Detail Date Added, Target Files, Playback From/To, Reports | Giá trị gốc không đổi, chỉ trình bày |
| 161482 Date Format trong Reports | Alerts, Common Stops, Events, History, LBS, Live Links, Logs, Stops, RF Survey + Project Reports List, on-screen và export | Time/seconds/TZ giữ nguyên |
| 162854 Time Format ngoài Reports (35 vị trí "Affected Location Inventory") | Collects grid/map/detail, Chat, Device Popup Breadcrumbs, Project Overview (Alerts, Files, Collects), Project > Device > Collects, Info/Action Alerts, Files Date Added, PDF Form Info Panel, Notes Upload New Collect, Targets Files, Rules `[DATETIME]` token, Alert Center + Alert Detail (Last Known Location, Comments, History, Device Log, FEMA, Attachments), Device Overview Latest Collects/Last Report/Last Location tooltip/Command/Log/Files, Tracker Battery Last IP, Map Elements Files, Sticky Notes, KML Network Links Expiry, FEMA IPAWS List/Detail/Export, Playback, Broadcast Event List Sent Date, Activity panel | Toolbar clock, preview trong User Preferences, date-only, duration, raw payload, nội dung PDF/document, filename máy đọc, FEMA Reference, FEMA IPAWS Create/Edit Effective/Onset/Expires (chờ xác nhận 24h) |
| 162855 Time Format trong Reports & Analytics | 15 report + Audit Logs (All Events, Access Control, Login, Record Management, Sharing & Downloads) + Report Subscriptions + Project Reports List, display và export (CSV, Excel, JSON, XML, KML) | machine-readable, schema |
| 162988 Time-entry filters | Hour/Minute filter của Common Stops, History, LBS, Stops, Alerts, Events, Logs: 12h = 1–12 + AM/PM, 24h = 00–23; saved filter không bị lệch giờ | Cần Eng xác nhận 0–23 có bắt buộc kỹ thuật |
| 160856/160859 Default Time Zone + DST | **Chỉ** email/SMS alert dùng timezone + DST workspace (định dạng `hh:mm (UTC offset) abbreviation`); Device Forward giữ UTC (Product trả lời 2026-07-30: giữ nguyên) | Story không nêu UI nào khác phải theo Default Time Zone → Q16 |

### D2. Probe 2026-12-01 (P49–P60), blank 1250
Giá trị gốc đọc trước khi đổi: Date Format MM/DD/YYYY, Time Format 12-hour, Default Time Zone (UTC) Coordinated Universal Time, Respect DST Off (khớp baseline 2026-11-26).
| ID | Bề mặt / hành động | Kết quả | Tag |
|---|---|---|---|
| P49 | Save RIÊNG Time Format 12→24h, reload, mở lại panel | Giữ 24-hour sau reload; preview `09:07:21`; **không có dòng audit** (tìm "Time Format" 0 kết quả) | [UI 5.0.0.1250] [REQ ADO 162853] |
| P50 | Save RIÊNG từng Date Format: DD/MM, YYYY/MM/DD, MM-DD-YYYY, DD-MM-YYYY, YYYY-MM-DD (rồi MM/DD khi restore); mỗi lần đọc Manage > Projects (Start Date, Created) | Cả 6 option đổi đúng: 26/11/2026, 2026/11/26, 11-26-2026, 26-11-2026, 2026-11-26, 11/26/2026. Mỗi Save = 1 dòng audit Entity "Date Format" (`mm/dd/yyyy` sang `dd/mm/yyyy`…, giá trị chữ thường) | [UI 5.0.0.1250] [REQ ADO 161481] |
| P51 | Save RIÊNG Default Time Zone: Kathmandu (offset lẻ), rồi Sydney (vùng có DST) | Preview `14:58:53 (UTC+5.45) Nepal Standard Time` khớp UTC 09:13:53 + 5:45; Sydney DST Off `UTC+10.00 AUS Eastern Standard Time`; **không có dòng audit cho Timezone** | [UI 5.0.0.1250] [REQ ADO 160857] |
| P52 | Sydney + bật DST rồi Save | Preview `20:14 (UTC+11.00) Australian Eastern Daylight Time` (+1h so với DST Off); audit 1 dòng Entity "**Date & Time**" `Respect Daylight Saving Time: false → true` (khác Entity "Date Format" ở P50) | [UI 5.0.0.1250] [REQ ADO 160858] |
| P53 | Audit Logs > Record Management, cột Date/Time | Save lúc 09:10–09:16 UTC hiển thị `04:10`–`4:16 AM` = **UTC-5**, không đổi khi workspace là UTC, Kathmandu hay Sydney; đổi theo Date Format (`01-12-2026 04:11` và `12/01/2026 4:16 AM`) và Time Format. User Preferences của account: Time Zone (UTC-05:00) Eastern Time, DST tự động On, Set time zone automatically Off → giả thuyết A5: audit theo User Time Zone, KHÔNG theo Workspace Default Time Zone (chưa tách khỏi "EST cố định", xem P56) | [UI 5.0.0.1250] OBSERVED |
| P54 | Alert Center > Broadcast Events, All, cột Sent Date của `AI_QA_TEST_LIST_SPEC_A` (record 2) | Sydney + DST On + 24h + DD-MM-YYYY: `19-11-2026 21:47`. UTC + 12h + MM/DD/YYYY: `11/19/2026 9:47 PM` = cùng 21:47 → Sent Date **không đổi theo Default Time Zone** (UTC và Sydney lệch 11h); Date/Time Format thì theo | [UI 5.0.0.1250] OBSERVED |
| P55 | User Preferences > Date & Time, preview | `01-12-2026, 4:13 AM (UTC-5.00) Eastern Standard Time`: ngày theo Date Format workspace (DD-MM), giờ giữ 12h khi workspace 24h (đúng ngoại lệ 162854; panel không có toggle "Use a 24-hour clock", chỉ "Display clock in toolbar") | [UI 5.0.0.1250] [REQ ADO 162854] |
| P56 | Đổi Time Zone của chính account (gõ Kathmandu), chưa Save | Banner đỏ "Change will take effect on next Sign In." Hủy bằng Cancel, Eastern còn nguyên. Không Save vì hiệu lực chỉ sau đăng nhập lại mà tôi không được đăng nhập thay user → phần tách user TZ khỏi EST cố định = NOT PROBED, cần user đăng xuất/đăng nhập | [UI 5.0.0.1250] |
| P57 | Manage > Users list Last Session/Created; Devices list Created; Projects list | Date-only theo Date Format. Tên thiết bị đã xóa có hậu tố `- Deleted 12/01/2026` cố định MM/DD/YYYY nằm trong tên (không đổi theo format) → Q17 | [UI 5.0.0.1250] |
| P58 | KML Network Link > New > Expiry (dialog, Cancel) | 12h: Hour 1–12 + nút AM/PM; 24h: 00–23, không AM/PM | [UI 5.0.0.1250] [REQ ADO 162854] |
| P59 | Reports > Stops > Filter > Time Hour | 12h: 1–12 + AM/PM; 24h: 00–23 (162988). Query và saved filter chưa kiểm | [UI 5.0.0.1250] [REQ ADO 162988] |
| P60 | A2: (a) đổi rồi đổi lại; (b) rời trang khi dirty; (c) preview khi gõ tìm timezone | (a) Nút Save/Cancel **biến mất** khi giá trị trở lại gốc → "Save không đổi" không thực hiện được qua UI; (b) bấm Customize khi dirty: **không có cảnh báo**, thay đổi bị bỏ im lặng (đọc lại giá trị cũ); (c) khi đang gõ chữ tìm (chưa chọn) preview nhảy sang timezone khác (UTC, rồi Central Standard Time) → OBSERVED, Q18 | [UI 5.0.0.1250] |

Surface trống trên blank (chỉ xác nhận trạng thái rỗng, KHÔNG suy ra tác động): Device Overview/Log/Command/Latest Collects (thiết bị đều Deleted, "No log", "No command queue"), Collects, KML Network Links list, Broadcast "Today".

### D3. Trạng thái A1–A12 sau 2026-12-01
| ID | Trạng thái | Ghi chú |
|---|---|---|
| A1 | DONE (blank) | Save riêng 6 Date Format, Time Format, Timezone lẻ (Kathmandu) và có DST (Sydney), DST Off→On→Off; downstream: Projects list, Users, Devices, audit, Broadcast list, KML, Reports filter. Chưa đọc Broadcast Templates Created. |
| A2 | PARTIAL | Save không đổi = không thể (nút ẩn); rời trang dirty = không guard. NOT PROBED: lỗi server/offline và hai tab cùng Save (rủi ro ghi đè cài đặt dùng chung, chưa làm). |
| A3 | DONE | Date Format và DST có audit (Entity khác nhau); Time Format và Timezone không có audit; Q19. |
| A4 | PARTIAL | Đọc User Preferences; đổi TZ user cần sign-in lại (P56) → cần user. |
| A5 | PARTIAL | Audit lệch workspace TZ, khớp UTC-5 của user; chưa phân biệt user TZ với EST cố định (Q12). |
| A6 | NOT PROBED lần này | QA shared chưa Save; blank có Project/Team nhưng chưa mở Overview/Files/Targets. Việc tiếp theo. |
| A7 | OUT OF SCOPE | Standing rule 2026-12-01: chỉ 360 Plus. |
| A8 | PARTIAL | Giữ nguyên (role hạn chế cần user). |
| A9 | PARTIAL | Sydney DST Off/On cho thấy +1h đúng ở thời điểm hiện tại; biên chuyển mùa NOT PROBED (không đổi được ngày hệ thống). |
| A10 | DONE | Q15 giữ NEEDS CLARIFICATION. |
| A11 | DONE | Giữ NOT PROBED: email/SMS/push (cần go-ahead gửi), `[DATETIME]` token, Device Forward UTC; Localization = OUT OF SCOPE; Mobile ngoài phạm vi web. |
| A12 | NOT PROBED | Chưa đo getBoundingClientRect. |

### D4. Open questions mới
| ID | Câu hỏi | Trạng thái |
|---|---|---|
| Q16 | Story 160856/160859 chỉ nêu email/SMS dùng Default Time Zone. UI (Broadcast Sent Date P54, audit P53) hiển thị giờ không theo workspace TZ: thiết kế (theo User TZ) hay lỗi? Task 162854 ghi "Default Time Zone and DST continue to apply". | NEEDS CLARIFICATION (BA) |
| Q17 | Hậu tố ngày trong tên thiết bị đã xóa (`- Deleted MM/DD/YYYY`) có phải theo Workspace Date Format không? | NEEDS CLARIFICATION |
| Q18 | Preview Date and Time đổi timezone khi người dùng đang gõ chữ tìm (chưa chọn option) có đúng thiết kế không? | NEEDS CLARIFICATION |
| Q19 | Đổi Time Format và Default Time Zone có cần ghi Audit như Date Format và DST không? Entity Name "Date Format" so với "Date & Time" (bug 152593 yêu cầu "Date & time")? Giá trị audit chữ thường (`mm/dd/yyyy`) có chấp nhận không? | NEEDS CLARIFICATION |

### D5. Test-case candidates bổ sung (nhóm theo vị trí 162854/162988)
C29 Save riêng từng Date Format (6) rồi Projects/Users/Devices/Broadcast list theo format · C30 Save Time Format 12↔24 rồi audit Date/Time, KML Expiry, Stops/Alerts/Events/… Hour filter, Report Subscriptions Start Time · C31 Timezone lẻ (Kathmandu) và có DST (Sydney) Save, reload, preview · C32 DST Off→On Save, audit Entity "Date & Time" · C33 Audit không có dòng cho Time Format/Timezone (Q19) · C34 Đổi rồi đổi lại thì Save/Cancel ẩn · C35 Rời trang khi dirty (không guard, OQ) · C36 User Preferences preview theo Date Format workspace, giữ giờ cá nhân (ngoại lệ) · C37 Sent Date/Audit theo user TZ không theo Default Time Zone (Q16).

### D6. Settings đã đổi và restore (rule settings-probe-restore)
Blank: Save lần lượt Time Format 24h; Date Format x5 (DD/MM, YYYY/MM/DD, MM-DD, DD-MM, YYYY-MM-DD) rồi lặp lại 3 lần (YYYY/MM/DD, MM-DD, DD-MM) để đọc downstream; Kathmandu; Sydney; DST On; restore 3 trường (UTC, DST Off, MM/DD/YYYY, 12h); Time Format 24h rồi 12h. Đọc lại sau reload: MM/DD/YYYY, 12-hour, (UTC) Coordinated Universal Time, DST Off = giá trị gốc. RESIDUE: 11 dòng audit (270 → 281): 8 Date Format, 1 DST true, 2 khi restore (DST false, Date Format sang mm/dd/yyyy); Time Format và Timezone không sinh dòng. User Preferences không đổi (Cancel). Không gửi, không export, không tạo dữ liệu.

### D7. Knowledge delta 2026-12-01
CONFIRMS 3 (Date Format và DST có audit; preview cập nhật theo field; Users/Broadcast list theo format) · NEW 8 (Time Format/Timezone không audit; audit theo UTC-5 không theo workspace TZ; Sent Date không theo workspace TZ; User TZ đổi cần sign-in lại; không guard rời trang dirty; Save/Cancel ẩn khi pristine; KML/Stops Hour theo Time Format; Entity "Date Format" khác "Date & Time") · DIFFERS 0.

## A6 — QA 2026-12-02, trước/sau Save (build 5.0.0.1250)

Môi trường: https://qaweb360plus.360awareqa.com/ (workspace dùng chung), account ntranhoang.vu@gmail.com (Vu Nguyen Testing' User 23), user go-ahead "probe tiếp A6 trên QA". Chỉ đổi Date Format và Time Format (một lần Save), không đổi Time Zone/DST. Trạng thái A (gốc, team-set, không phải factory default): YYYY/MM/DD, 12-hour, (UTC-04:00) Georgetown, La Paz, Manaus, San Juan, DST On. Trạng thái B: DD-MM-YYYY, 24-hour, Time Zone và DST giữ nguyên, Save lúc 2026-12-02T02:19:48Z. Chỉ đọc dữ liệu Project 15655, mở dialog rồi Cancel. **Đã restore và đọc lại (xem mục Restore cuối).**

Phạm vi theo ADO (D1): 161481 (Date Format: Project Controller/Files/Collects), 162854 (35 vị trí Time Format: Project Overview Files + Collects, Notes, Targets Files Date Added, Collects grid), 162854 ngoại lệ (nội dung do người dùng nhập, date-only không đổi giờ).

| ID | Bề mặt | A (gốc) | B (DD-MM-YYYY + 24h) | Kết luận |
|---|---|---|---|---|
| P61 | Project 15655 > Overview > Files | `2026/11/30 5:19 AM`, `2026/11/11 2:31 AM`, `2026/09/10 11:36 PM` | `30-11-2026 05:19`, `11-11-2026 02:31`, `10-09-2026 23:36` | Theo format, giờ không đổi, không thêm giây [UI 1250] [REQ 162854] |
| P62 | Project 15655 > Overview > Collects | `2026/10/22 2:48 AM`, `2026/10/19 10:39 PM` | `22-10-2026 02:48`, `19-10-2026 22:39` | Theo format [UI 1250] [REQ 162854] |
| P63 | Project > Rules (cột Created) | `2026/09/22`, `2025/10/15` | `22-09-2026`, `15-10-2025` | Date-only theo Date Format [UI 1250] |
| P64 | Project > Warrants (Start/End) | `2026/06/28`, `2026/06/30` | `28-06-2026`, `30-06-2026` | Theo Date Format [UI 1250] |
| P65 | Project > Warrants > Edit Warrant (Cancel) | `Valid From 12:00 AM on` `2026/06/28`, `Valid To 11:59 PM on` `2026/06/30` | `Valid From 00:00 on` `28-06-2026`, `Valid To 23:59 on` `30-06-2026` | Nhãn giờ và ngày theo format (liên quan bug 163142) [UI 1250] |
| P66 | Project > Targets (cột Created, Date of Birth) | Created `2023/11/22`; Target `Target` DOB `2026/05/13` (đọc 2026-11-26) | Created `22-11-2023`; DOB `13-05-2026`, Vu Target 9 DOB `09-01-1992` | DOB và Created theo Date Format (liên quan bug 159017) [UI 1250] |
| P67 | Target `Target` > Personal / All Files (Cancel) | DOB `2026/05/13`; Date Added `2026/05/12 3:02 AM`, `2026/05/04 10:06 PM`, `2026/05/12 3:03 AM` (đọc 2026-11-26) | DOB `13-05-2026`; Date Added `12-05-2026 03:02`, `04-05-2026 22:06`, `12-05-2026 03:03` | Theo format; cùng giờ (liên quan bug 161829) [UI 1250] |
| P68 | Project > Notes (cột Created, Last Update) | Created `2026/11/23`, Last Update `2026/11/23 3:31 AM` | Created `23-11-2026`, Last Update `23-11-2026 03:31` | Cột hệ thống theo format [UI 1250] |
| P69 | Project > Notes (cột Note, nội dung đã lưu) | chuỗi trong nội dung như `2026/11/23 3:26 AM` | vẫn `2026/11/23 3:26 AM`, `2026-11-18 11:05 AM` | Văn bản đã lưu không đổi theo setting (khớp ngoại lệ "User-entered text" của 162854, chờ BA xác nhận nội dung do token sinh) [UI 1250] |
| P70 | Collects > Grid | (không đọc ở A hôm nay; 2026-11-26: `2026/11/25 3:11 AM`) | tiêu đề nhóm `December 01` giữ nguyên chữ; thumbnail `01-12-2026 05:44`, `05:39`, `05:34` | Giờ theo 24h; nhãn ngày dạng chữ giữ nguyên (khớp 162854 "relative wording") [UI 1250] |
| P71 | Project > Overview > Info Alerts / Action Alerts | `No info alerts`, `No action alerts` | không đổi | Rỗng, KHÔNG kết luận tác động |

Bề mặt chưa đọc được ở B vì mất kết nối Chrome: Collects List/Collect View Info, Device Overview Latest Collects/Last Report, Project > Files tab (trang trả về rỗng khi đọc trực tiếp), Alert Detail (không có alert), Rules DATETIME token, Chat/Activity, KML/FEMA. Trạng thái: NOT PROBED (extension mất kết nối).

### Restore A6 (settings-probe-restore)
Extension Chrome mất kết nối khoảng 02:21Z–02:23Z (list_connected_browsers trả về rỗng) khi QA đang ở trạng thái B; sau khi kết nối lại đã Save YYYY/MM/DD + 12-hour lúc 02:24:43Z, reload và đọc lại bốn trường: YYYY/MM/DD, 12-hour, (UTC-04:00) Georgetown, La Paz, Manaus, San Juan, DST On = giá trị gốc. QA hiển thị DD-MM-YYYY và 24-hour cho mọi tester trong khoảng 02:19:48Z–02:24:43Z (khoảng 5 phút). RESIDUE: 2 dòng audit Date Format (YYYY/MM/DD sang DD-MM-YYYY và ngược lại), Time Format không ghi audit. Collects List ở B: cột Created `01-12-2026`. NOT PROBED còn lại: Collect View Info, Device Overview Latest Collects/Last Report, Project Files tab, Alert Detail (không có alert), token DATETIME.

## A12 (layout), A8 (quyền), A6 phần còn lại — QA 2026-12-02, build 5.0.0.1250

Môi trường: https://qaweb360plus.360awareqa.com/ (workspace dùng chung), Chrome 158, cửa sổ outer 1536x816, innerWidth 1707 x 748, devicePixelRatio 1.125. Không Save, không đổi setting trong đợt này (chỉ thay đổi cục bộ trên form rồi Cancel).

### A12 — Layout đo bằng getBoundingClientRect (skill qa-ui-layout-probe)
Cửa sổ KHÔNG resize được (`resize_window` không đổi innerWidth), nên các độ rộng nhỏ được mô phỏng bằng iframe cùng origin (inner 423, 596, 956, 1279); native app, cảm ứng thật, dark mode = NOT TESTED.

| ID | Trạng thái | Giá trị đo (px) | Kết luận |
|---|---|---|---|
| X1 | Panel Date & Time mở, 1707 | Panel 344→1673.8 (rộng 1329.8); body 344→1673.8; 3 form field cùng left 360, right 1657.8 (inset trái/phải 16/16); toggle DST left 360 (inset 16); preview box 360→1657.8, cao 89.8 (inset 16/16); khoảng cách dọc giữa field 60 và 52 | PASS căn lề, không tràn (scrollWidth bằng clientWidth) |
| X2 | Sibling panel Alerts | slide-toggle inset 16/16, form-field inset 16/16 | Cùng pattern 16 px với Date & Time: PASS |
| X3 | Trạng thái dirty (đổi Time Format cục bộ) | Cancel 1513.8→1577.8, Save 1593.8→1657.8, rộng 64, cao 36, gap Cancel-Save 16; mép phải Save trùng mép phải field (lệch 0), cách mép body 16, cách đáy body 24; elementFromPoint tại tâm Save là Save | PASS |
| X4 | Trạng thái lỗi (xóa Default Time Zone, không Save) | Thông báo "Default Time Zone is required." hiện một lần ở dưới field, field viền đỏ, Save disabled, preview rỗng; danh sách option mở che thông báo và preview cho đến khi Escape | PASS về căn lề; hành vi preview rỗng ghi nhận |
| X5 | Responsive 599 (inner 596) | Menu Settings thành nút hamburger; fields 16/16, toggle 16; không tràn ngang; preview không bị cắt | PASS |
| X6 | Responsive 427 (inner 423, phone emulation) | Không tràn ngang; fields 16/16; **Default Time Zone hiển thị bị cắt**: input scrollWidth 392 > clientWidth 270 ("(UTC-04:00) Georgetown, La Paz, Ma..."); preview cao 56 (xuống dòng) | DESIGN_CLARIFICATION: văn bản timezone bị cắt ở màn hình phone, chưa có Figma/AC; không phải lỗi hành vi |
| X7 | 959 (inner 956) và 1279 (inner 1279) | Không tràn ngang; fields 16/16; sidenav ở -78→0 (overlay ẩn, nội dung không bị đẩy) | PASS |

NOT TESTED: 600/960/1280/1440/1600 sát ranh (chỉ đo 596/956/1279), dark mode, mobile thật, so sánh Figma (chưa có frame được chỉ định).

### A8 — Quyền cấu hình (đọc, không sửa)
| ID | Quan sát | Tag |
|---|---|---|
| P72 | Settings > Security Policies > Security Roles: Site Custom Roles gồm Site Custom Admin, Site Custom Viewer và 8 role "Vu Action Alert …". Bảng quyền của Site Custom Admin và Site Custom Viewer đều có 24 dòng (Sites, Subsites, Devices, Map Elements, Collects, Files, Rules, Dashboards, Members, Main Menu & Toolbars, 14 Report, Action Alert…) và **không có dòng nào cho Workspace Settings hoặc Date & Time**. Văn bản role nói Admin "full access in its Site Custom". | [UI 5.0.0.1250] |
| P73 | Settings > Security Policies > User Management > Workspace Admin Configuration "Who can be Workspace Admin": danh sách khoảng 35 user cá nhân (gồm account test Vu Nguyen Testing' User 23); không có checkbox theo role. Giả thuyết: truy cập Workspace Settings được cấp theo danh sách Workspace Admin, không theo ma trận Security Roles. | [UI 5.0.0.1250] OBSERVED |
| P74 | Quyền xem/sửa panel Date & Time của user KHÔNG phải Workspace Admin | NOT PROBED: cần user đăng nhập một account không thuộc danh sách Workspace Admin (qa-role-permission-probe, cần người). Q8 vẫn mở. | |

### A6 phần còn lại
| ID | Bề mặt | A (YYYY/MM/DD, 12-hour) | B (DD-MM-YYYY, 24-hour, đọc lúc 02:2x Z hôm nay) |
|---|---|---|---|
| P75 | Collects > Grid | `2026/12/01 5:44 AM`, `5:39 AM`, `5:34 AM` | `01-12-2026 05:44`, `05:39`, `05:34` (tiêu đề nhóm `December 01` không đổi) |
| P76 | Collect View > Info (collect 59013, device 23161) | `2026/12/01` và `5:44 AM` (hai dòng) | NOT PROBED ở B: trình duyệt treo trước khi đọc lại |
| P77 | Device Overview (Latest Collects, Last Report) 23161 | NOT PROBED: trang không tải được (tab treo, điều hướng lần 2 không hoàn tất) | NOT PROBED |
| P78 | Collects List > menu Quick Actions | Chỉ có Share Live Link, Download, Delete (không có View Info); View Info nằm trong player. Không chọn hành động nào. | — |

Còn NOT PROBED: Project > Files tab, Alert Detail (QA không có alert), token `[DATETIME]` (cần trigger alert), Collect View Info B, Device Overview. Lý do: trình duyệt treo sau khi mở trang video (CDP Runtime.evaluate timed out 45s trên tab cũ; tab mới không điều hướng được); đã thử đóng tab, mở tab mới, điều hướng hai lần.

### Settings đã đổi và restore (đợt A12/A8/A6)
Không Save lần nào. A12: đổi Time Format cục bộ và xóa Default Time Zone cục bộ rồi Cancel, reload đọc lại YYYY/MM/DD, 12-hour, (UTC-04:00) Georgetown, La Paz, Manaus, San Juan, DST On = giá trị gốc. A8, P78: chỉ đọc, không chọn Delete/Download/Share.
