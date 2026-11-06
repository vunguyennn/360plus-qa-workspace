# Settings và các điều kiện ảnh hưởng expected result

Snapshot: 2026-10-23 (Asia/Saigon). Nguồn: User Guide được đọc qua Chrome local. Đây là kiến thức tham chiếu, không phải kết quả test hoặc bằng chứng build hiện tại.

## Nguồn

- [Settings](https://qaweb360plus.360awareqa.com/idsrv/helpcenter/360plus/User%20Guides/site/redesign-settings.html)
- [Integrations](https://qaweb360plus.360awareqa.com/idsrv/helpcenter/360plus/User%20Guides/site/redesign-integrations.html)

## Date và Time

- Settings > General > Date & Time cấu hình Date Format, Time Format, Default Time Zone và Respect Daylight Saving Time.
- Time Format workspace có 12h và 24h; mặc định guide mô tả là 12h. Preview cập nhật theo tổ hợp date, time, timezone và DST trước Save.
- Đổi format chỉ thay cách hiển thị, không thay timestamp, timezone, DST, filter range hoặc subscription schedule.
- Workspace format áp dụng cho màn hình và exports được hỗ trợ, gồm Reports & Analytics và màn hình report trong Project. Giữ nguyên độ chính xác hiện có: dữ liệu vốn chỉ có giờ/phút không tự thêm giây.
- Account > Preferences > Date & Time > Use a 24-hour clock chỉ điều khiển toolbar clock, độc lập với Time Format workspace.
- Date-only, duration, Original Record, raw source và timestamp bắt buộc fixed format được loại trừ. Device Forward dùng UTC theo guide.

## Các cấu hình cần ghi lại khi test

| Cấu hình | Ảnh hưởng cần kiểm tra |
|---|---|
| Allow Device Move Without Archiving | Có bắt archive trước khi move thiết bị hay không |
| Require Fixed Asset ID | Thiết bị cũ thiếu ID cũng có thể không Save Edit được khi setting bật |
| Require Unique Device / Map Element Names | Validation tên trùng có phụ thuộc workspace |
| Rename Device When Moved | Tên mới tạo từ các field cấu hình; Target ID phụ thuộc targets được bật |
| SMS validation | Strict từ chối số không hợp lệ; Warning cảnh báo nhưng nhận; Disabled không validation |
| Portal SMS inheritance | Workspace có thể dùng cấu hình kế thừa hoặc tùy chỉnh |
| Media Player Ultra Low Latency | Guide mô tả WebRTC; có lưu ý Firefox không hỗ trợ trong workflow này |
| Live Link policies | PIN, verification, expiry và recipient availability |
| Mapping providers và add-ons | Basemap, overlays, 3D và Street View phụ thuộc cấu hình/license |

Integrations gồm cấu hình và test kết nối với dịch vụ ngoài. Không sao chép credential hoặc coi nút Test Connection là read-only: có thể gọi dịch vụ hoặc gửi thông báo. Các lưu ý hỗ trợ browser trong guide phải xác minh theo build và requirement hiện tại nếu có khác biệt.
