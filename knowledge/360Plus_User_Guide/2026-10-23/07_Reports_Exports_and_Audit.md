# Reports Exports và Audit Logs

Snapshot: 2026-10-23 (Asia/Saigon). Nguồn: User Guide được đọc qua Chrome local. Đây là kiến thức tham chiếu, không phải kết quả test hoặc bằng chứng build hiện tại.

## Nguồn

- [Reports](https://qaweb360plus.360awareqa.com/idsrv/helpcenter/360plus/User%20Guides/site/redesign-reports.html)
- [Settings](https://qaweb360plus.360awareqa.com/idsrv/helpcenter/360plus/User%20Guides/site/redesign-settings.html)

## Chọn đúng report family

| Family | Report guide liệt kê |
|---|---|
| Movement and History | Common Stops, History, LBS, Stops |
| Alerts and Events | Alerts, Events |
| Evidence | Chat, Collects Detail, Collects Summary, Logs, RF Survey |
| Sharing | Device Forward, Live Links |
| Audit Logs | All Events, Access Control, Login, Record Management, Sharing and Downloads |

Mỗi report có bộ filter và record meaning riêng. Không coi Stops giống raw History hoặc event date giống last-update date. Quyền và project entry point ảnh hưởng record được thấy.

## Reporting workflow

Chọn report → đặt context/device/time/filter → đọc list hoặc map theo hỗ trợ → export đúng format. Khi report hỗ trợ map filtering, đọc đúng hướng dẫn apply trước khi kết luận tập kết quả. Subscription là cấu hình chạy/gửi định kỳ; không tạo subscription chỉ để đọc knowledge.

Report Subscriptions có Start Time, Duration, Deliver Time, Last Run Result và các field người tạo/device/format. So sánh schedule và delivery với workspace timezone/time format, không dùng toolbar clock preference làm expected result.

## Gợi ý verification export

- Lấy expected dataset từ bộ filter đã áp dụng, kiểm tra row count và field values trong file, không chỉ thông báo tải thành công.
- Kiểm tra schema riêng của CSV, Excel, JSON; hidden columns có thể tác động khác nhau theo module/format. Ví dụ Users guide chỉ bảo đảm Show/Hide Columns ảnh hưởng CSV, không được suy ra cho Excel/JSON.
- Date-only, duration, raw/fixed-format timestamp có ngoại lệ; không ép mọi field qua 12h/24h giống nhau.
- Phân biệt export trực tiếp với protected ZIP/Activity download, metadata, hashing và password policy.
- Audit cần kiểm tra actor, action, đối tượng, thời điểm và loại audit cụ thể. History nghiệp vụ và record-management audit có mục đích khác nhau.

Đọc kèm `F:\Claude\knowledge\Excel_Export_Header.md`, requirement Date and Time trong Requirements và family report lịch sử phù hợp. Đây là đề xuất coverage; không khẳng định toàn bộ format/field có mặt trên mọi report.
