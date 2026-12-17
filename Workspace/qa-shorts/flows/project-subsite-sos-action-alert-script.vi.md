# 360° Plus | Từ Project/Subsite đến SOS Action Alert

Kịch bản tiếng Việt, khung 16:9, dự kiến 2–2,5 phút. Giữ nguyên nhãn UI tiếng Anh. [Storyboard Figma](https://www.figma.com/design/untXC3f3vDuq33BRiCfYhc/360-Plus-Flow?node-id=10-2)

## Mở đầu và vào Rules

| Cảnh | Hình ảnh | Lời thoại |
|---|---|---|
| Giới thiệu | Laptop mở Project. Điện thoại, biểu tượng SOS và thẻ Action Alert lần lượt xuất hiện. | Trong video này, bạn sẽ tạo một Rule trong Project hoặc Subsite, chọn Trigger phù hợp, rồi theo dõi cách một sự kiện SOS tạo Action Alert. |
| Mở Rules | Highlight **Manage**, danh sách Project, rồi **Settings → Rules** từ **Overview**. Bấm **+** để mở **New Rule**. | Vào Manage và mở Project hoặc Subsite cần cấu hình. Từ Overview, chọn Settings, rồi Rules. Nhấn dấu cộng để mở New Rule. |

## Cấu hình New Rule

### Step 1 · Details

**Hình ảnh** — Highlight **Name**, **Description** và **Next**.

**Lời thoại** — Nhập tên cho Rule. Bạn có thể thêm mô tả để người quản trị biết Rule dùng cho tình huống nào. Sau đó nhấn Next.

### Step 2 · Trigger

**Hình ảnh** — Mở danh sách Trigger và hiện từng thẻ theo lời đọc. Dùng biểu tượng điện thoại có dấu xác nhận cho smartphone đã đăng ký app. Với Geofence, Proximity và Route, giữ biểu tượng điện thoại trên màn hình và hiện thêm Map Element tương ứng.

**Lời dẫn** — Trigger xác định sự kiện nào có thể kích hoạt Rule. Trước khi chọn, hãy kiểm tra bạn cần thiết bị hay Map Element nào để tạo được sự kiện đó.

| Trigger | Chữ trên màn hình | Lời thoại |
|---|---|---|
| Check-in | Smartphone đã đăng ký app | Với Check-in, dùng smartphone đã đăng ký app để thực hiện check-in theo điều kiện của Rule. |
| Collect | Smartphone đã đăng ký app | Với Collect, dùng smartphone đã đăng ký app để gửi dữ liệu Collect phù hợp với điều kiện đã chọn. |
| Geofence | Smartphone đã đăng ký app + Map Element → Geofence | Với Geofence, chuẩn bị smartphone đã đăng ký app và tạo một Geofence trong Map Element. Vị trí thiết bị phải đáp ứng điều kiện đã chọn cho vùng đó. |
| Proximity | Smartphone đã đăng ký app + Map Element → POI | Với Proximity, chuẩn bị smartphone đã đăng ký app và tạo một POI trong Map Element. Sự kiện dựa trên khoảng cách giữa thiết bị và POI theo điều kiện của Rule. |
| Route | Smartphone đã đăng ký app + Map Element → Route | Với Route, chuẩn bị smartphone đã đăng ký app và tạo một Route trong Map Element. Vị trí của thiết bị so với tuyến đường phải đáp ứng điều kiện của Rule. |
| SOS | Smartphone đã đăng ký app | Với SOS, dùng smartphone đã đăng ký app để phát sự kiện SOS. Đây là trigger mình sẽ minh họa trong phần tiếp theo. |
| Device Specific | Smartphone đã đăng ký app | Với Device Specific, chuẩn bị smartphone đã đăng ký app và chọn điều kiện thiết bị cần đáp ứng. |
| FEMA IPAWS | Đăng ký app tùy chọn | Với FEMA IPAWS, đăng ký app là tùy chọn. Sự kiện kích hoạt là cảnh báo FEMA IPAWS đáp ứng điều kiện của Rule. |
| Note Submitted | Tạo Note mới trong Project | Với Note Submitted, chỉ cần tạo một Note mới trong Project. Trigger này không yêu cầu smartphone đã đăng ký app. |

**Trở lại wizard** — Highlight **SOS → When These Devices → Meet These Conditions**. Lời thoại — Trong ví dụ này, chọn SOS. Ở When These Devices, chọn thiết bị sẽ phát sự kiện. Ở Meet These Conditions, chọn điều kiện SOS cần áp dụng, rồi nhấn Next.

### Step 3 · Alert

**Hình ảnh** — Chọn **Action Alert** và làm nổi tùy chọn **Collect and Map Live Link** theo storyboard.

**Lời thoại** — Trong bước Alert, chọn Action Alert. Chọn Collect and Map Live Link như trong ví dụ, rồi nhấn Next.

### Step 4 · Recipients

**Hình ảnh** — Lần lượt làm nổi **User or AD Group**, **Email Address**, **Mobile Number** và lựa chọn theo **Security Role**. Dùng dữ liệu mẫu.

**Lời thoại** — Thêm người nhận qua User or AD Group, Email Address hoặc Mobile Number. Bạn cũng có thể chọn theo Security Role. Kiểm tra danh sách người nhận trước khi lưu.

## Lưu Rule và xử lý sự kiện SOS

| Cảnh | Hình ảnh | Lời thoại |
|---|---|---|
| Lưu và kích hoạt | Bấm **Save and Activate** và làm nổi trạng thái **Active**. Hiện nhánh **Save but Don't Activate → Inactive**. | Chọn Save and Activate để lưu và bật Rule. Nếu chọn Save but Don't Activate, Rule được lưu ở trạng thái Inactive và chưa gửi Alert. |
| Phát SOS | Điện thoại đã đăng ký phát SOS trong tình huống minh họa. Nối sự kiện từ điện thoại đến Rule. | Khi smartphone đã chọn phát SOS, hệ thống kiểm tra trạng thái Rule, thiết bị và điều kiện đã cấu hình. |
| Xử lý điều kiện | Nhánh khớp điều kiện hiện **SOS Action Alert** và các kênh đã cấu hình. Nhánh không khớp dừng tại Rule. | Nếu Rule đang Active và sự kiện khớp điều kiện, hệ thống tạo SOS Action Alert và gửi theo các kênh đã cấu hình. Nếu sự kiện không khớp, Rule này không gửi Alert. |

## Xác nhận Alert đã đến

| Cảnh | Hình ảnh | Lời thoại |
|---|---|---|
| Activity | Highlight mục **SOS Action Alert** trong **Activity** trên web. | Trên web, mở Activity và tìm SOS Action Alert. |
| Email | Highlight tiêu đề **SOS Action Alert** và nút **Open 360° Plus 2** trong Outlook. | Nếu đã cấu hình email, kiểm tra thư SOS Action Alert và nút Open 360° Plus 2. |
| SMS | Highlight nội dung Alert, Live Link và thông tin vị trí trong tin nhắn. | Nếu đã cấu hình SMS, kiểm tra nội dung Alert, Live Link và thông tin vị trí trong tin nhắn. |
