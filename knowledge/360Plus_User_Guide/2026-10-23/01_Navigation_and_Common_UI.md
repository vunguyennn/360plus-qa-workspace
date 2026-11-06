# Navigation và thao tác UI dùng chung

Snapshot: 2026-10-23 (Asia/Saigon). Nguồn: User Guide được đọc qua Chrome local. Đây là kiến thức tham chiếu, không phải kết quả test hoặc bằng chứng build hiện tại.

## Nguồn

- [Navigation Menu](https://qaweb360plus.360awareqa.com/idsrv/helpcenter/360plus/User%20Guides/site/redesign-navigation-menu.html)
- [Home Screen](https://qaweb360plus.360awareqa.com/idsrv/helpcenter/360plus/User%20Guides/site/redesign-home-screen.html)
- [Getting Started](https://qaweb360plus.360awareqa.com/idsrv/helpcenter/360plus/User%20Guides/site/redesign-getting-started.html)

## Kiến thức từ guide

- Menu/sidebar, Smart Search và các toolbar là điểm vào các module. Khi tên trong requirement khác giao diện, xác minh menu thực tế và ngữ cảnh workspace trước.
- Home có các khối recent và snapshot; phạm vi nội dung phụ thuộc dữ liệu, quyền và cách người dùng tùy biến Home.
- Các thao tác thường gặp gồm search, filter, export, Quick Actions, Show/Hide Columns và Share Live Link. Sự xuất hiện và lựa chọn của chúng phụ thuộc màn hình, loại dữ liệu và quyền.
- Phân biệt filter tìm dữ liệu, chọn checkbox cho bulk actions và Quick Actions của một hàng. Không mặc định ba cơ chế dùng cùng tập dữ liệu.

## Gợi ý thiết kế test của QA

1. Ghi workspace, URL, account role, build và trạng thái dữ liệu trước khi thao tác.
2. Đối chiếu navigation, breadcrumb, row click và Back với đúng điểm vào của case.
3. Với search: thử keyword đầy đủ, cắt chuỗi, xóa keyword và kết hợp filter; ghi nguyên giá trị tìm kiếm và số kết quả. Không kết luận Fail chỉ từ một keyword không có dữ liệu.
4. Với list: đối chiếu số đếm, pagination, sort, selection, filter và export sau khi dữ liệu tải xong.
5. Save rồi reopen để xác minh persistence; Cancel phải được kiểm tra riêng. Không suy ra behavior giữa các module chỉ vì UI giống nhau.

Các bước QA trên là đề xuất coverage, không phải yêu cầu mới của sản phẩm.
