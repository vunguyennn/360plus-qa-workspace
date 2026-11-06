# Security Roles và phạm vi Spaces

Snapshot: 2026-10-23 (Asia/Saigon). Nguồn: User Guide được đọc qua Chrome local. Đây là kiến thức tham chiếu, không phải kết quả test hoặc bằng chứng build hiện tại.

## Nguồn

- [Security Model and Roles](https://qaweb360plus.360awareqa.com/idsrv/helpcenter/360plus/User%20Guides/site/redesign-security-model-and-roles.html)
- [Spaces](https://qaweb360plus.360awareqa.com/idsrv/helpcenter/360plus/User%20Guides/site/redesign-manage-spaces.html)
- [Users](https://qaweb360plus.360awareqa.com/idsrv/helpcenter/360plus/User%20Guides/site/redesign-manage-users.html)

## Mô hình dữ liệu

Workspace có thể dùng Site → Subsite, Team → Project hoặc cả hai. Đây là các nhánh phân chia dữ liệu, không phải các tên gọi hoán đổi. Security Role quyết định chức năng; membership và phạm vi Space quyết định dữ liệu được truy cập. Role tùy biến có thể khác role mặc định.

| Role mặc định | Phạm vi được guide mô tả |
|---|---|
| Workspace Admin | Quản lý thiết lập workspace, người dùng và role |
| Site Admin | Quản lý site và child subsites; thêm/xóa thành viên; tạo/sửa/xóa subsite theo quyền |
| Team Admin | Quản lý team và child projects; thêm/xóa thành viên; tạo/sửa/xóa project theo quyền |
| Subsite Owner hoặc Project Owner | Quản lý nội dung và thành viên trong Space được giao theo quyền |
| Editor | Sửa nội dung và command thiết bị trong phạm vi được cấp |
| Viewer | Xem dữ liệu trong phạm vi được cấp, không có thao tác thay đổi theo role mặc định |

Site/Team Admin không tự có quyền tạo thêm Site/Team hoặc xóa chính Site/Team đang quản lý. Owner của Project/Subsite không tự có quyền tạo thêm hoặc xóa chính Space đó; cần quyền cấp cha hoặc workspace. Project có thể đặt ngày hết hạn access.

## Membership và Users

- AD Groups chỉ xuất hiện khi workspace bật AD groups. Guide ghi thành viên AD Group không có email sẽ không được thêm.
- Không gỡ riêng một member được cấp thông qua AD Security Group theo workflow member trực tiếp; cần kiểm tra nguồn cấp quyền.
- User chưa có role vẫn có thể đăng nhập nhưng chỉ vào Home và profile của mình theo guide.
- Guide giới hạn xóa user cho Workspace Admin. Import Users không dùng để thêm/sửa Workspace Admin; cần đọc template và validation trước khi import.

## Gợi ý coverage QA

So sánh role mặc định và custom role; direct membership và AD group; quyền kế thừa; expiry; workspace và Project entry points; account không role. Với nút bị ẩn hoặc Access Denied, xác minh quyền và license trước khi báo bug. Không thay role hoặc tạo user chỉ để thử khi chưa được giao thao tác đó.
