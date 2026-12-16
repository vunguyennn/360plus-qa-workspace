# Flow: Register a smartphone with 360 Plus
id: device-register-mobile | khung: 16:9 | ngôn ngữ: chưa chốt | giọng: theo ngôn ngữ chốt
Mục tiêu người xem: tạo device Smartphone trên web, lấy Invite Code, đăng ký trên app mobile để hai bên đồng bộ.
Nguồn bước: Vu bullet 2026-12-16; nhãn UI xác nhận: Manage > Devices, App Name, Invite Code, Register (chưa kiểm trên UI thật; các nhãn khác `?`)
Trạng thái: CHỜ VU DUYỆT STORYBOARD (chưa viết lời thoại, chưa dựng)

| # | Scene | Actor | Màn hình / việc làm | Nhãn UI thật | Điểm nhấn | Lời thoại | Ghi chú |
|---|---|---|---|---|---|---|---|
| 0 | goal | - | Mục tiêu: kết nối điện thoại với 360 Plus | - | thẻ tiêu đề | ? | |
| 1 | step | Mobile | Play Store, tìm và cài app 360 Plus | "360 Plus" | con trỏ bấm Install | ? | |
| 2 | step | Web | Menu Manage > Devices | Manage, Devices | ring vào menu | ? | |
| 3 | step | Web | Tạo device: Type Smartphone, App Name 360 Plus | ? (tên nút/field tạo device) | điền field | ? | cần Vu/UI xác nhận nhãn |
| 4 | step | Web | Device mới hiện trên grid | ? | hàng mới sáng lên | ? | tên generic "Kelly's Smartphone" |
| 5 | locate | Web | Tìm cột Invite Code, đọc mã | Invite Code | zoom cột + thẻ nổi mã mẫu | ? | mã mẫu, không mã thật |
| 6 | handoff | Cả hai | Mở app, nhập Invite Code | ? (tên màn nhập mã) | chip mã bay web→phone | ? | |
| 7 | step | Mobile | Bấm Register | Register | con trỏ bấm, sóng | ? | |
| 8 | result | Cả hai | Device web và app đồng bộ | ? (trạng thái sau sync) | hai bên cùng đổi, mũi tên sync, tick | ? | cần Vu nói trạng thái hiển thị sau sync |
| 9 | recap | - | Tóm tắt 4 ý + EndCard | - | chuỗi node | ? | |
