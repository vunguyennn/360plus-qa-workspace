# Devices Tracker và Integrations

Snapshot: 2026-10-23 (Asia/Saigon). Nguồn: User Guide được đọc qua Chrome local. Đây là kiến thức tham chiếu, không phải kết quả test hoặc bằng chứng build hiện tại.

## Nguồn

- [Device Types](https://qaweb360plus.360awareqa.com/idsrv/helpcenter/360plus/User%20Guides/site/redesign-device-types.html)
- [Manage Devices](https://qaweb360plus.360awareqa.com/idsrv/helpcenter/360plus/User%20Guides/site/redesign-manage-devices.html)
- [Tracker Setup and Info](https://qaweb360plus.360awareqa.com/idsrv/helpcenter/360plus/User%20Guides/site/tracker-setup.html)
- [Tracker Commands and Configuration](https://qaweb360plus.360awareqa.com/idsrv/helpcenter/360plus/User%20Guides/site/redesign-device-reference.html)
- [Integrations](https://qaweb360plus.360awareqa.com/idsrv/helpcenter/360plus/User%20Guides/site/redesign-integrations.html)

## Kiến thức sử dụng

Guide tách Cameras, Sensor Kits, Smartphones, Smartwatches và Trackers. Mỗi loại có workflow tạo/đăng ký, detail tabs và capability khác nhau. Không coi cùng một command hoặc config tồn tại trên mọi model.

Manage > Devices quản lý record thiết bị; Device Types giải thích từng nhóm; Tracker Setup and Info chứa chi tiết thiết lập theo model. Tracker Commands and Configuration dẫn đến trang deviceHelp cụ thể khi cần cấu hình hoặc command.

## Gợi ý test theo capability

1. Ghi device type/model/app/firmware, online state, project/subsite và quyền command.
2. Phân biệt lưu cấu hình ở web, command được enqueue/sent, ACK và cấu hình thiết bị thực sự áp dụng. UI Save không đủ chứng minh device đã nhận.
3. Với move/archive hoặc fixed asset validation, đọc workspace settings trước.
4. Với camera/streaming, xác minh provider, camera capability, credentials do người dùng quản lý, permission và live/recorded state.
5. Với integrations, ghi provider và trạng thái kết nối; không sao chép secret vào knowledge. Test connection hoặc gửi command chỉ khi được giao rõ phạm vi.

## Giới hạn truy cập nguồn

Đã truy cập nội dung Tracker Setup and Info tổng hợp và trang dẫn Commands and Configuration. Có 84 link deviceHelp riêng được phát hiện nhưng **chưa mở từng link**; không tuyên bố đã review từng model đó. Danh sách ở `DEVICE_REFERENCE_LINKS.md`. Khi test model cụ thể, mở đúng link đó và xác minh thông số hiện tại.
