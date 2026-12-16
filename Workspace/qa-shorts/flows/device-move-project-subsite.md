# Flow: Chuyển thiết bị sang Project hoặc Subsite khác

ID: device-move-project-subsite | Khung: 16:9 | Lời dẫn: tiếng Việt | Nhãn UI: tiếng Anh | Thời lượng dự kiến: 85–95 giây

Mục tiêu: Người vận hành có quyền Move biết chọn cách chuyển một thiết bị, chọn đúng đích và kiểm tra kết quả sau Save.

Tham chiếu hình ảnh: [Workflow Move Device và màn hình tham chiếu](https://www.figma.com/design/untXC3f3vDuq33BRiCfYhc/360-Plus-Flow?node-id=8-2). Ảnh Devices xác nhận menu dấu ba chấm ở cuối hàng có mục **Move Device**. Hai ảnh wizard xác nhận thứ tự **Archive → Access** và placeholder **Type Archive**. Dùng dữ liệu demo trong bản dựng.

Hai ví dụ độc lập trong cùng workspace. Kelly’s Smartphone đi từ Demo Project A sang Demo Project B. Bob’s Smartphone đi từ Demo Project A sang Demo Subsite B. UI của hai radio lấy từ ảnh Vu gửi. Các hành vi sau Save dựa trên QA Spec Pack Round 54, B29–B31. B30 ghi nhận kết quả khi chuyển sang Project. Cảnh chuyển sang Subsite dùng chung wizard và cần xác nhận đích cùng kết quả trên bản dựng dùng để quay.

| Mốc | Scene | Hình và thao tác | Lời dẫn |
|---|---|---|---|
| 00–08 | goal | Hai thẻ kết quả: một thiết bị Active ở đích, hoặc một bản Archived ở nguồn và một bản Active ở đích. | “Khi chuyển một thiết bị sang Project hoặc Subsite khác, bạn có thể giữ nguyên bản ghi thiết bị hoặc lưu một bản Archived tại nơi cũ.” |
| 08–17 | step | Web. Mở **Manage → Devices**. Tìm Kelly’s Smartphone đang **Active** ở Demo Project A. Mở menu dấu ba chấm cuối hàng → **Move Device**. | “Vào Manage, mở Devices, tìm thiết bị cần chuyển. Mở menu dấu ba chấm ở cuối hàng rồi chọn Move Device.” |
| 17–26 | step | Cận hai radio trên ảnh. Chọn **Move the device without archiving**, rồi chọn **Next**. | “Nếu muốn chuyển chính thiết bị hiện tại sang nơi mới, chọn ‘Move the device without archiving’, rồi bấm Next.” |
| 26–39 | step | Bước **Access**. Giữ nguyên **Workspace**, thay đích trong **Subsite & Project** bằng Demo Project B. Rà **Device Name**, bấm **Save**. | “Trong bước Access, giữ nguyên workspace và chọn Project mới trong mục Subsite & Project. Kiểm tra tên thiết bị rồi bấm Save.” |
| 39–47 | result | Kelly ở Demo Project B, trạng thái **Active**. Một thẻ thiết bị di chuyển từ nguồn sang đích. | “Mở Project đích để kiểm tra. Thiết bị vẫn Active và vẫn là bản ghi bạn vừa chuyển.” |
| 47–60 | step | Mở **Move** cho Bob’s Smartphone. Chọn **Archive the device as part of the move process**. Rà **Archive Name** và cảnh báo về dữ liệu đã tải lên. Nhập đúng `Archive` rồi bấm **Next**. | “Nếu cần giữ một bản Archived ở nơi cũ, chọn ‘Archive the device as part of the move process’. Kiểm tra dữ liệu đã được tải lên và xem lại tên bản lưu. Nhập Archive với chữ A viết hoa, rồi bấm Next.” |
| 60–73 | step | Bước **Access**. Giữ nguyên **Workspace**, chọn Demo Subsite B trong **Subsite & Project**, rà **Device Name** rồi bấm **Save**. | “Trong Access, chọn Subsite đích. Kiểm tra tên của bản ghi thiết bị sẽ được tạo ở nơi mới, rồi bấm Save.” |
| 73–86 | result | Hai thẻ: Demo Project A có bản **Archived**, Demo Subsite B có bản **Active**. Hiện trạng thái hoàn tất sau khi archive xử lý xong. | “Khi quá trình lưu trữ hoàn tất, kiểm tra cả hai nơi. Project cũ giữ bản Archived. Subsite đích có bản ghi thiết bị mới ở trạng thái Active.” |
| 86–94 | recap | Hai lựa chọn bên cạnh kết quả tương ứng. | “Muốn chuyển cùng một bản ghi, chọn move without archiving. Muốn giữ bản Archived tại nguồn, chọn archive as part of the move.” |

## Ghi chú dựng

- Cảnh chọn hai radio dùng workspace đã bật **Allow device move without archiving**. Nếu tùy chọn này tắt, wizard đi thẳng vào bước Archive. Quyền **Move** quyết định người dùng có thấy thao tác hay không.
- **Device Name** có thể được điền theo cấu hình đặt tên. Giữ lời dẫn ở mức kiểm tra tên trước Save. Dùng một tên demo hợp lệ cho từng ví dụ.
- Cần xác nhận trước khi ghi hình: vị trí thao tác Move cho một Smartphone, cách chọn Subsite trong Access và kết quả nhánh Archive với đích Subsite trên build quay. QA đã quan sát nhánh Archive sang Project tạo bản Active mới ở đích và giữ bản Archived ở nguồn.
- Nguồn: [Devices Settings Spec Pack Round 54](../../../Reports/SpecPacks/Devices_Settings_SpecPack_Round54_20261203.md#vòng-4), [Manage Devices UI Notes](../../../knowledge/Manage_Devices_UI_Notes.md#settings--general--devices-spec-pack-2026-11-26-build-5001220-source-reportsspecpacksdevices_settings_specpackmd).
