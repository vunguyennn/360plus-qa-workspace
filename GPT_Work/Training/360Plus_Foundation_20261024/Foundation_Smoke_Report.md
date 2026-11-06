# 360 Plus Foundation smoke và phạm vi video

Ngày thực hiện: 2026-10-24, Asia/Saigon. Môi trường: https://qaweb360plus.360awareqa.com/. Chrome local, phiên đang đăng nhập. About hiển thị build **5.0.0.942**. Tài khoản UI là Vu Nguyen Testing' User 23. Tên workspace chính xác chưa được xác minh độc lập; không suy ra từ hostname hoặc nhãn Project tùy biến.

Đây là smoke kiểm tra navigation, tìm kiếm và filter phục vụ video onboarding. Không phải full regression hoặc xác nhận mọi chức năng nền tảng đều đạt. Nội dung lý thuyết về Workspace, Space hierarchy và roles dựa trên User Guide đã tổng hợp ngày 2026-10-23.

| ID | Kiểm tra đã thực hiện | Expected | Actual | Kết quả | Evidence |
|---|---|---|---|---|---|
| F01 | Avatar > About | Đọc được version | 5.0.0.942 | Pass | 01-about.png |
| F02 | Mở Home | Route và nội dung Home tải | Có Recent, What's New, Snapshot | Pass | 02-home.png |
| F03 | Manage > Projects | Mở đúng list Project | List có Project, Team, status; labels tùy biến | Pass | 03-manage-menu.png |
| F04 | Search Project | Có kết quả khớp keyword đã biết | `00 Vu Web Plus Project` trả 1 dòng, paginator 1 of 1 | Pass | 04-project-search.png |
| F05 | Row click Project | Mở detail của Project đã chọn | Project 15655, breadcrumb và các tab tương ứng | Pass | 05-project-context.png |
| F06 | Project > Devices | Mở list trong Project 15655 | Route chứa /projects/project/15655/devices | Pass | 06-project-devices.png |
| F07 | Search Device | Tìm tên có sẵn | `bi test 1` trả 1 smartphone, count/paginator cùng 1 | Pass | 07-device-search.png |
| F08 | Project Collects Grid > List | Đổi được view | List hiển thị các cột Type, Size, Length, Created | Pass | 08-collects-list.png |
| F09 | Collects Filter > Video | Kết quả chỉ loại Video | Hai dòng đều Type Video; paginator 1–2 of 2 | Pass | 09-collects-video-filter.png |
| F10 | Mở Map | Map hiển thị sau khi load | Ban đầu nền trống, sau đó tiles đã xuất hiện | Pass cho page-load cuối | 10-map.png và 11-map-layers.png |
| F11 | Mở Layers | Xem được basemap/overlay controls | Có OpenStreetMap Standard và Transparency | Pass | 11-map-layers.png |
| F12 | Mở Dashboards list | List có layout và availability | Có Personal/Assigned/Global và Interactive Dashboard | Pass | 12-dashboards.png |
| F13 | Mở Vu Interactive | Detail/dashboard và shared controls tải | Dashboard 5666, Scope/Time/Collects Type, Alerts và Collects | Pass cho mở trang | 13-interactive-dashboard.png |
| F14 | Mở Reports | Navigation nhóm reports và màn hình tải | Mở route audit Record Management, có dữ liệu | Pass cho navigation | 14-reports-menu.png |
| F15 | Mở Alert Center | Có các lựa chọn alert và broadcast | Broadcast Events Today hiện 0, Info/Action menu có mặt | Pass cho navigation | 15-alert-center.png |
| F16 | Mở Settings Templates | Các nhóm template tải | Broadcasts, Device Configs, Exports, Files, Notes, Task Lists | Pass cho navigation | 16-settings.png |
| F17 | Mở Security Policies | Trang dẫn đến policy và roles | Có Access Control, Data Retention, Live Links, Roles, User Management | Pass cho navigation | 17-security.png |

## Những gì chưa được kiểm chứng

| Phạm vi | Trạng thái | Ghi chú |
|---|---|---|
| Phân quyền giữa nhiều tài khoản, inheritance, expiry | Not Tested | Một account đăng nhập không đủ chứng minh access control |
| Gửi command hoặc kiểm tra ACK/config của thiết bị | Not Tested | Không gửi command |
| Tạo, sửa, xóa business records | Not Tested | Chỉ dùng data có sẵn để search và điều hướng |
| Gửi Broadcast, Live Link, SMS, email, push | Not Tested | Không gửi trong lượt foundation này |
| Export file và kiểm tra nội dung | Not Tested | Chưa tải/đối chiếu file |
| Media playback, streaming, download | Not Tested | Collects Grid có một ô live hiển thị Unable to play media; chưa chạy flow playback hoặc xác minh stream/device nên không kết luận nguyên nhân hay bug |
| Kiểm chứng tập dữ liệu của widget Collects đang trống | Not Tested | Dashboard 5666 hiện No collects với state đang khôi phục; chưa đối chiếu eligibility |
| Độ chính xác tọa độ, marker và toàn bộ map tools | Not Tested | Chỉ xác minh map page cuối cùng có tiles và mở Layers |

## Ghi chú bằng chứng và video

- Có 17 screenshot gốc trong thư mục đầu ra. Video dựng từ các screenshot sau thao tác thật, có chương, khung nhấn mạnh và thuyết minh; không phải quay liên tục toàn phiên.
- Video che thông tin username, địa chỉ/IP/session trong một số màn hình và làm mờ vùng bản đồ chi tiết. Screenshot gốc là evidence nội bộ, không dùng để phát hành công khai.
- Map tiles xuất hiện sau độ trễ nên không mở bug từ trạng thái trống tạm thời.
- Chưa xác minh build/environment khác, không coi kiến thức User Guide là kết quả test.
- Không thay cấu hình hoặc credential, không cập nhật Azure DevOps. Tab đã được đưa về màn hình Broadcast Templates ban đầu.

Nguồn lý thuyết: `F:\Claude\knowledge\360Plus_User_Guide\2026-10-23\README.md` và các module Navigation, Security/Spaces, Map/Collects, Dashboards, Alerts/Rules, Reports.
