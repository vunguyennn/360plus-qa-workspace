# Dashboards và framework điều khiển widget

Snapshot: 2026-10-23 (Asia/Saigon). Nguồn: User Guide được đọc qua Chrome local. Đây là kiến thức tham chiếu, không phải kết quả test hoặc bằng chứng build hiện tại.

## Nguồn

- [Dashboards](https://qaweb360plus.360awareqa.com/idsrv/helpcenter/360plus/User%20Guides/site/redesign-dashboards.html)

## Layout và availability

Guide tách Full Screen Map, Split Screen Map, Custom Grid khỏi Interactive Dashboard. Không áp logic shared controls của Interactive cho widget legacy. Personal chỉ cho người tạo; Assigned gắn với Subsite/Project; Global dùng qua màn hình Dashboards với quyền tương ứng. Availability không cấp thêm quyền truy cập dữ liệu hoặc command.

## Ma trận shared controls

| Widget | Scope | Time | Locations | Collect Type |
|---|---|---|---|---|
| Device Tracker | Có | Không | Không | Không |
| History | Có | Có | Có | Không |
| Collects | Có | Có | Không | Có |
| Camera Stream | Có | Không | Không | Không |
| Command & Control | Có | Không | Không | Không |
| Controller | Có | Không | Không | Không |
| Alerts | Không | Có | Không | Không |

Control chỉ hiện khi ít nhất một widget hỗ trợ. Đổi control cập nhật mọi widget tương thích, kể cả nhiều instance cùng loại; không cần nối widget thủ công. Đây là behavior được guide mô tả, không phải chứng cứ về tên event hay implementation broadcast nội bộ.

- Scope chỉ cho phép chọn hierarchy và device có quyền; mở từ Project/Subsite thì bị giới hạn trong context đó. Clear xóa selection, Apply áp dụng.
- Time mặc định Last 30 Minutes trừ Saved View/state khôi phục. Các khoảng rolling kết thúc ở hiện tại; Today và Yesterday theo timezone workspace; Custom dùng Apply Range.
- Locations là giới hạn số record gần nhất **cho mỗi device**, không phải geographic filter. Giá trị 1, 2, 3, 5, 10, 20, 30, All; default All. Scope chọn device → Time chọn record hợp lệ → Locations cắt số record. History List/Map/Split phải cùng tập record.
- Collect Type gồm All collects, Video, Audio, Image. Collects cần device trong Scope; chỉ đổi Time không tự lấy collect của mọi device.
- Camera Stream bỏ qua device không có camera; Access Denied và No camera selected có nguyên nhân khác nhau.
- Alerts không thay đổi theo Scope và click alert không tự điều khiển các widget khác. Device Tracker là current/latest-known nên không thay theo Time.

## Editor và Saved Views

Auto Fit và Resize Manually có giới hạn riêng; đổi New row layout không sắp lại các row đã tồn tại. Duplicate Widget tạo instance cấu hình độc lập, giữ type/size/settings/toolbar của nguồn. Save giữ layout và config; Cancel bỏ thay đổi chưa lưu; Preview ẩn công cụ chỉnh sửa.

Saved View giữ các shared controls và presentation được hỗ trợ; không tạo dashboard mới. Relative time vẫn relative khi restore; Custom giữ start/end cụ thể. View không mở rộng quyền hoặc scope context. Default View không xóa được. Xóa view cần quyền Edit dashboard; Assigned dùng Dashboards (Assigned) Edit, không cần Delete dashboard. Xóa view Assigned/Global ảnh hưởng mọi người dùng view đó; xóa view đang áp dụng không reset state hiện tại.

## Đọc kèm

`F:\Claude\GPT_Work\PLUS-4884_Interactive_Dashboards_Knowledge.md` là kiến thức story. Đối chiếu task hiện tại trước khi kết luận bug. Gợi ý regression: hai instance cùng loại, control không hỗ trợ, restore view có device mất quyền, dữ liệu ngoài Project, Save/Cancel, đổi row layout và relative/custom time.
