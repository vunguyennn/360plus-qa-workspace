# Map Collects và Live Links

Snapshot: 2026-10-23 (Asia/Saigon). Nguồn: User Guide được đọc qua Chrome local. Đây là kiến thức tham chiếu, không phải kết quả test hoặc bằng chứng build hiện tại.

## Nguồn

- [Map](https://qaweb360plus.360awareqa.com/idsrv/helpcenter/360plus/User%20Guides/site/redesign-map.html)
- [Collects](https://qaweb360plus.360awareqa.com/idsrv/helpcenter/360plus/User%20Guides/site/redesign-collects.html)
- [Live Links](https://qaweb360plus.360awareqa.com/idsrv/helpcenter/360plus/User%20Guides/site/redesign-manage-live-links.html)
- [Map Elements](https://qaweb360plus.360awareqa.com/idsrv/helpcenter/360plus/User%20Guides/site/redesign-manage-map-elements.html)
- [KML Network Links](https://qaweb360plus.360awareqa.com/idsrv/helpcenter/360plus/User%20Guides/site/redesign-manage-kml-network-links.html)

## Map và Collects

Map hiển thị device, map elements, collects và overlays trên basemap. Basemap và overlay phụ thuộc Portal/license; Cesium 3D là add-on. Map elements có geofence, POI, route; KML Network Links là nguồn liên kết được quản lý riêng.

Collects có Grid, List, Map và Split. Grid dùng thumbnails, List dùng dữ liệu chi tiết, Map theo vị trí collect; Split đồng bộ list và map. Filter theo Date Range, Device Select, Collect Type và keyword.

Trong Collects Split View, pan/zoom **không tự áp** vùng geographic. Phải bấm Search This Area; sau đó có indicator và số matching results. Xóa indicator chỉ bỏ geographic filter, vẫn giữ filter khác. Đừng áp quy tắc này cho mọi map khác nếu chưa đọc module tương ứng.

Collect viewer cho phát audio/video, chuyển collect, xem Info, thêm Note và thao tác phù hợp quyền. Địa chỉ, GPS/MGRS, device và timestamp là dữ liệu nguồn cần đối chiếu; MGRS phụ thuộc preference.

## Downloads

- Flow thường tải trực tiếp, nhưng cấu hình hashing/password protection có thể chuyển sang Activity và ZIP bảo vệ.
- Guide ghi download trong Activity có thời hạn 14 ngày; cần kiểm tra build/setting trước test expiry.
- Collect Genetec có thể qua trạng thái Queued và màn hình download riêng.
- Không suy ra download thành công từ toast hoặc click; kiểm tra file thực tế, nội dung, dung lượng và record tương ứng khi được giao test export.

## Live Links

Manage > Live Links quản lý link đã có; tạo link mới từ item muốn chia sẻ. Recipients nhận mobile, email hoặc registered user; Permissions cấu hình PIN bốn số và expiry theo policy, có Preview trước Share. Link dùng cho người đăng ký hoặc chưa đăng ký theo cấu hình.

Warning unverified recipient phản ánh chính sách verification workspace. Users có email và mobile có thể phải verify cả hai theo guide. PIN và expiry có thể bắt buộc. Reset PIN và Delete link là thao tác thay đổi, không nằm trong lượt đọc knowledge này.

Guide cảnh báo khi người nhận mở live link collect của Genetec, live feed có thể bị gián đoạn hoặc bị tiếp quản tạm thời; đây là behavior đặc thù provider, cần đọc đúng nguồn khi test streaming.

## Gợi ý coverage QA

So sánh cùng record ở các view; filter kết hợp; Search This Area chỉ khi Apply; tọa độ không có dữ liệu; hash/protected ZIP; expiry/PIN/verification; media đang live và recorded. Chỉ gửi link tới recipient được người dùng chấp thuận; tài liệu không cấp quyền gửi.
