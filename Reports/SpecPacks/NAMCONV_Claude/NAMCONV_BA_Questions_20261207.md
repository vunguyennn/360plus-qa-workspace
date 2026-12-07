# NAMCONV: 19 câu hỏi cần BA / Product / Dev quyết định

Ngày 2026-12-07. Nguồn: `NAMCONV_B10_Reconciliation_20261207.md` và `NAMCONV_Open_Questions.md`. Workbook hiện tại: `Naming_Convention_Test_Cases_NAMCONV_B09_Partial.xlsx` (1.577 case, chưa chạy case nào, chưa phát hành).
"Quan sát" chỉ là điều QA thấy trên build đã probe, không phải yêu cầu đã duyệt. Cột "Case" là số case bị chặn hoặc phụ thuộc, tính theo danh sách trong Open Questions.
Các câu hỏi không có đề xuất kèm theo: QA không tự đoán Expected.

## Ưu tiên cao: ảnh hưởng nhiều case

| Q | Câu hỏi | Quan sát | Case | Cần |
|---|---|---|---|---|
| Q-031 | Create và Edit map element có ở loại nào, từ entry nào (Manage, Project, Subsite, Main Map, Control Panel)? | Geofence Create/Edit thấy ở Manage, Project, Subsite. Main Map Edit chỉ thấy toolbar, chưa thấy editor/popup/Control Panel. | 640 (301–940) | Product/Dev: bảng loại x entry hỗ trợ |
| Q-023 | Quy tắc đặt tên cho bản ghi Active và Archived sau khi Archive Move | Một lần Manage Smartphone Archive Move: ID gốc Active ở đích, ID mới Archived ở nguồn sau reload. Quy tắc tên chưa rõ, các chế độ khác chưa thấy. | 290 | BA/Product: tên của bản Active và bản Archived |
| Q-028 | Map Move có ở loại thiết bị nào và đặt tên ra sao? | On/Off uniqueness đã chấp nhận (CLAR-NAMCONV-040). Entry, quyền, archive chưa rõ. | 204 | Product/Dev: entry và loại thiết bị hỗ trợ |
| Q-029 | Dashboard Move có tương đương Manage Move về đặt tên và validation không? | Thấy Move từ Manage Device và từ widget Actions Menu, chỉ xem preview, đã hủy. Chưa Save, chưa thử loại khác. | 195 | Product/Dev: tương đương hay khác, loại hỗ trợ |
| Q-018 | Sửa tên map element sang tên đang dùng khi Unique Map On: kỳ vọng là gì? | Server trả 400 nhưng UI không báo lỗi và hiện như đã lưu (bug 164128). Sau reload tên về giá trị cũ. Yêu cầu hiện giữ: chặn phía client và báo "The Name is already in use." | 157 tham chiếu | BA/Product: xác nhận thông báo và nơi hiển thị; Dev: tình trạng bug |
| Q-036 | Giá trị Part rỗng hoặc không có thì xử lý và dùng dấu phân cách thế nào? | Target None: preview không thêm dấu phân cách thừa (Manage Smartphone, không Archive). Trường hợp khác chưa thấy. | 137 | BA/Product |
| Q-038 | Rename kết hợp uniqueness với tên trùng do tự sinh hoặc nhập tay: kết quả? | Chỉ thấy Manage Smartphone không Archive. Reload, Archive, entry khác chưa thấy. | 137 | BA/Product + Dev |
| Q-037 | Bulk Move đặt tên thế nào khi Rename On hoặc Off? | Camera và Smartphone không Archive giữ nguyên tên. Smartphone Archive, Rename On, Unique Off giữ tên. Tổ hợp khác chưa thấy. | 134 | BA/Product |
| Q-030 | Sửa Device Name có sẵn và lưu được ở Site, Subsite, Team, Project cho loại nào? | Smartphone thấy ở Site, Subsite, Team, Project (Project mới thấy entry). Duplicate On thấy ở Site, Subsite. Loại khác, vai trò khác chưa thấy. | 72 | Product/Dev: ma trận loại x scope |

## Ưu tiên trung bình: một nhóm nhỏ case

| Q | Câu hỏi | Quan sát | Case | Cần |
|---|---|---|---|---|
| Q-033 | Danh sách, tìm kiếm và nhãn map hiển thị tên trùng ra sao? | Đã thấy Control Panel, Smart Search, Manage, Subsite theo scope hẹp. Phạm vi tìm kiếm và nhãn map chưa rõ. | 10 (945–954) | BA/Product |
| Q-024 | Danh sách và export tên thiết bị: trường nào, làm mới khi nào? | Team Smartphone: ID và tên đúng sau Move và reload. File export thật chưa kiểm tra. | 4 (095–098) | BA/Product: schema, định dạng; QA lead: cho phép tải file |
| Q-026 | Alert và report cũ giữ tên cũ (snapshot) hay theo tên hiện tại? | Chưa có probe. | 4 (101–104) | BA/Product |
| Q-034 | Rules, Reports, Audit: tên và snapshot hoạt động thế nào? | Chưa có probe. | 4 (955–958) | BA/Product |
| Q-032 | Annotation có tên sửa được và áp dụng uniqueness không? | Chưa có probe. | 4 (941–944) | BA/Product |
| Q-025 | Smart Search và nhãn Map cập nhật khi nào, và tên cũ còn tìm được không? | Chưa có probe. | 2 (099–100) | BA/Product |

## Ưu tiên thấp: từng case riêng

| Q | Câu hỏi | Quan sát | Case | Cần |
|---|---|---|---|---|
| Q-013 | Thông báo trùng tên chuẩn là gì? | New Tracker: "Device Name is already in use."; New Camera và Move: "The Device Name is already in use."; Route: "The Name is already in use."; Device Details và New POI chỉ tô đỏ, không có câu. | 1 (062) | BA/Product + Dev: chuẩn câu và vị trí |
| Q-039 | Khi Unique Device Names On, so sánh tên có bỏ qua hoa thường và cắt khoảng trắng hai đầu không? | New Tracker bị từ chối trên build 1240. CLAR-NAMCONV-039/040 chưa nói rõ chuẩn hóa. | 1 (039) | BA/Dev |
| Q-019 | Khi Save settings thất bại thì báo lỗi gì và form ở trạng thái nào? | Chưa có probe lỗi server. | 1 (030) | BA/Dev: phản hồi và cách tạo lỗi an toàn |
| Q-022 | Baseline responsive và spacing đã duyệt là gì? | Chưa có baseline. | 1 (066) | Product/Design |

## Cần QA lead (không phải BA)
- Chọn fixture an toàn cho Move, Bulk, Archive và giá trị Part rỗng.
- Cho phép tải file export nếu cần kiểm tra Q-024 và Q-034.
- Camera 23331: lệnh xóa đã gửi nhưng chưa xác minh trực tiếp trạng thái Deleted.

## Ngoài phạm vi
Q-021, Q-027, Q-035 và 9 case role đã loại khỏi phạm vi (chỉ Admin). ID 105/106, 299/300, 959/960, 1443/1444 không tồn tại theo đúng quyết định đó.
