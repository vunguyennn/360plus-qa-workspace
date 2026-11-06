# Alert Center và Rules

Snapshot: 2026-10-23 (Asia/Saigon). Nguồn: User Guide được đọc qua Chrome local. Đây là kiến thức tham chiếu, không phải kết quả test hoặc bằng chứng build hiện tại.

## Nguồn

- [Alert Center](https://qaweb360plus.360awareqa.com/idsrv/helpcenter/360plus/User%20Guides/site/redesign-alert-center.html)
- [Rules](https://qaweb360plus.360awareqa.com/idsrv/helpcenter/360plus/User%20Guides/site/redesign-rules.html)

## Workflow

Rules được tạo trong Subsite hoặc Project, cấu hình Details → Trigger → Alert → Recipients. Trigger và Conditions quyết định khi nào có alert; Actions có thể phát command tới thiết bị. Chỉ mở trang hoặc tạo rule cũng có thể có side effect nếu trigger bắt đầu hoạt động.

Guide mô tả các nhóm Check-in, Collect, Note Submitted, Geofence, Proximity, Route, SOS, Device Specific, FEMA IPAWS. Mỗi nhóm có điều kiện và field khác nhau; không tái dùng toàn bộ expected result giữa chúng.

- Check-in phân biệt Check-in và Missed Check-in. Missed Check-in có hiệu lực ngay khi rule được tạo, không cần initial check-in theo guide.
- Ignore Duplicates giảm cảnh báo trùng trong khoảng cấu hình; không đồng nghĩa mất event hợp lệ.
- C2 device type/model và device đích phải phù hợp capabilities, permission và ngữ cảnh. Chọn Trigger Device làm lựa chọn đích có quy tắc riêng.
- Note Submitted xét **new note** trong đúng Subsite/Project. Có thể lọc theo một hoặc nhiều Note Template; bỏ trống template nghĩa là mọi new note trong context. Edit note cũ không trigger theo guide. Việc Operational Log có trigger hay không phải đối chiếu story và bug hiện tại, không tự suy rộng từ chữ note.

## Alert Center

Info Alerts cung cấp thông tin. Action Alerts cần ownership và xử lý, có các trạng thái Unassigned, Assigned, Resolved và custom status nếu được cấu hình. Resolve yêu cầu resolution message. Gán Action Alert có thể phát email/SMS tới assignee theo guide.

Insights and KPIs dùng range Month/Quarter/Year hoặc custom để đếm và so sánh kỳ trước. Info và Action Alerts có filter/search theo các field phù hợp, Rule Name có thể ẩn mặc định. Multi-status filter phải kiểm tra cùng date/device/rule filters.

Chi tiết alert có live map, device, last known location, alert location, collect và activity. Cần phân biệt **vị trí tại lúc alert** và **last/current device location** khi đối chiếu tọa độ hoặc địa chỉ.

## Gợi ý coverage QA

Kiểm tra rule scope, condition không được chọn, dedup interval, disabled rule, recipients, trạng thái alert và activity; tránh kích hoạt SOS hoặc command thật ngoài phạm vi test được giao. Kiểm tra license Reach riêng khi Broadcast Events không xuất hiện.
