# Video Flow Guide Playbook — video hướng dẫn từng component/flow của 360 Plus (cầu nối Claude · Codex · agy)

**Cầu nối cách dựng (Vu 2026-12-17): trước khi dựng, đọc `knowledge\Video_Build_Method_Bridge.md` — cách Claude dựng v19/v20 (Remotion + kit, giọng từng câu, hiệu ứng neo theo từ, cổng nghiệm thu) và vì sao bản Codex v1–v18 kém hơn. Làm giống 100%.**

Vu 2026-12-16 (lead yêu cầu). Khi Vu nói **"làm video flow guide"** và đưa các bước dạng bullet, agent nào cũng làm theo file này, không hỏi lại cách làm. Kỹ thuật dựng (Remotion, giọng, nhạc, render, kiểm, commit) nằm ở `knowledge\Video_Production_Playbook.md`: đọc nó một lần, đặc biệt mục 17 (ngang 16:9), 18 (style hình), 19 (lỗi đã gặp). File này chỉ thêm phần riêng của flow guide.

## 1. Ý tưởng
Mỗi flow = một file mô tả (flow spec). Mỗi step = một scene dùng lại loại scene có sẵn. Video mới chỉ cần spec mới; UI đổi thì sửa đúng một step.

## 2. Vu đưa gì, agent làm gì
Vu chỉ cần: tiêu đề flow + các bước bullet (nên kèm tên nút/field thật trên UI). Agent:
1. Đọc cả hai playbook (1 lần), `Workspace\qa-shorts\HANDOFF.md` chỉ khi cần.
2. Chốt đầu vào chưa nói, hỏi MỘT lần gộp: ngôn ngữ (mặc định: ngôn ngữ Vu viết bullet; clip 12/16 là tiếng Anh), khung (mặc định 16:9 wide 1920x1080, mục 17 cấp B; dọc 1080x1920 chỉ khi Vu nói), độ dài mong muốn. Vu đã trả lời trong cùng tin thì không hỏi.
3. Viết flow spec `Workspace\qa-shorts\flows\<flow-id>.md` (mẫu mục 4) + storyboard + lời thoại. **DỪNG, đưa Vu duyệt.** Chưa render.
4. Sau khi Vu duyệt storyboard: dựng composition `flow-<id>` theo mẫu v8 ở mục 5 và hướng dẫn kỹ thuật ở mục 18 của playbook chính, render tờ khung/preview ngắn (mục 7 playbook chính), đợi Vu góp ý. Render đầy đủ chỉ khi Vu nói "ok render".
5. Kiểm trước khi giao (mục 10 playbook chính), commit + push từng batch (COMMIT.md), checkpoint `knowledge\session-state\QA_REMOTION_VIDEO_FLOW_<id>_<date>.md`.

## 3. Sáu loại scene (dùng lại, không phát minh loại mới trừ khi cần)
| Loại | Dùng khi | Thành phần |
|---|---|---|
| `goal` | Mở đầu: video giúp làm gì | thẻ tiêu đề + icon + 1 câu |
| `step` | Một hành động trên một màn hình (web HOẶC mobile) | cửa sổ laptop/khung điện thoại cách điệu (`web.tsx`), con trỏ `kit/Pointer` bay đến và bấm, ring highlight, chip nhãn bước "Step n" |
| `locate` | Chỉ chỗ tìm một thông tin (VD cột Invite Code) | phóng to vùng, mũi tên, thẻ nổi hiện giá trị mẫu |
| `handoff` | Dữ liệu đi từ web sang app (copy mã) | laptop hiển thị web bên trái, điện thoại hiển thị app bên phải, chip giá trị bay qua đường chấm |
| `result` | Kết quả/đồng bộ thành công | hai bên cùng đổi trạng thái, mũi tên sync, dấu tick |
| `recap` | Tóm tắt các bước + EndCard | chuỗi node nối nhau |

Kết hợp chuyển cảnh, hiệu ứng thao tác và chuyển động nền nhẹ theo mẫu v8. Dữ liệu minh họa dùng tên và giá trị mẫu như “Kelly’s Smartphone”, “Demo Project A” và `DEMO123`. Dựng các màn web/app theo cấu trúc và hành vi đã xác nhận trong prototype. Ảnh công khai do Vu cung cấp có thể dùng trong khung thiết bị sau khi kiểm nội dung hiển thị.

**Quy tắc khung thiết bị:** Khi video flow guide hiển thị web và app cùng lúc, đặt giao diện web trong khung laptop có viền màn hình và chân đế, đặt giao diện app trong khung điện thoại dọc. Với cảnh chuyển dữ liệu, đặt laptop bên trái và điện thoại bên phải, cho điểm nhấn chạy từ màn hình nguồn đến đúng ô trên màn hình đích. Dùng chính các khung thiết bị đó ở cảnh chỉ có web hoặc app. Bỏ nhãn “Illustration” và “Minh họa” trên toàn bộ video.

**Tỷ lệ và phóng to thao tác:** Dùng tỷ lệ màn hình laptop **16:10** và điện thoại dọc **9:19.5** ở mọi cảnh. Khi hai thiết bị cùng xuất hiện ở cùng tỷ lệ, bề ngang điện thoại khoảng **1/4** bề ngang màn hình laptop. Khi cần đọc chữ hoặc thấy rõ thao tác trên điện thoại, đặt một ô cận cảnh riêng cạnh máy và nối ô cận cảnh với vùng tương ứng. Ở flow đăng ký, phóng to ô **Invite Code** và nút **Register** trong cảnh nhập mã, giữ trạng thái nhập mã đồng bộ giữa điện thoại và ô cận cảnh, rồi dùng ô cận cảnh để chỉ thao tác bấm Register.

## 4. Mẫu flow spec (`flows\<flow-id>.md`)
```
# Flow: <tên>
id: <flow-id> | khung: 16:9 | ngôn ngữ: <vi|en> | giọng: <giọng đang dùng của clip cùng ngôn ngữ>
Mục tiêu người xem: <1 câu>
Nguồn bước: Vu bullet <ngày>; nhãn UI đã xác nhận: <danh sách hoặc "chưa xác nhận">
| # | Scene | Actor | Màn hình / việc làm | Nhãn UI thật | Điểm nhấn | Lời thoại | Ghi chú |
```
Mọi nhãn UI Vu chưa nói = đánh `?` và hỏi Vu, không đoán. Nếu cần xác nhận nhãn trên UI thật thì probe QA UI read-only (rule `browser-execution`, `probe-fullscreen`), không tạo dữ liệu trừ khi Vu cho phép; ảnh chụp có dữ liệu thật giữ cục bộ, không commit.

## 5. Phong cách mặc định đã duyệt — Smartphone Registration v8

Vu duyệt **v8** làm bản chốt và mẫu cho các video flow guide tiếp theo. Bản mẫu có 10 cảnh, 65 giây, ngang 1920×1080, 30 fps, giọng Ava tiếng Anh Mỹ và phụ đề tiếng Anh. Giữ hình thức của v8, còn ngôn ngữ, thời lượng và nội dung theo từng flow. [MP4 đã duyệt](../Reports/360Plus_QA_Device_Register_Mobile_Ava_Full_v8.mp4) · [Phụ đề](../Reports/360Plus_QA_Device_Register_Mobile_Ava_Full_v8.srt) · [Flow spec](../Workspace/qa-shorts/flows/device-register-mobile.md) · [Storyboard Figma](https://www.figma.com/design/untXC3f3vDuq33BRiCfYhc/360-Plus-Flow?node-id=2-318)

### Hình ảnh và chuyển động

- Mở đầu chia mảng xanh navy và xanh tím, tiêu đề trái, thiết bị phải. Phần hướng dẫn dùng nền chuyển sắc sáng xanh ngọc, xanh lam nhạt, tím nhạt và cam kem. Họa tiết nền chuyển động nhẹ ở rìa. Tiêu đề, icon, thanh tiến độ và từ khóa phụ đề dùng màu nhấn theo cảnh. Chữ nội dung dùng xanh đậm hoặc màu có đủ tương phản.
- Giữ thiết bị đúng tỷ lệ ở mục 3. Dùng đường chấm để nối nguồn và đích, cho mã di chuyển rồi xuất hiện đồng thời trên máy và ô cận cảnh. Khi người xem cần đọc chữ nhỏ, phóng to đúng vùng thao tác ở ô riêng. Ưu tiên lần lượt hiện nội dung, di chuyển một con trỏ đến đích, vòng nhấn và đổi trạng thái. Cho người xem đủ thời gian đọc chi tiết trước khi chuyển cảnh.
- Slide tổng kết dùng nền sáng và một đường nối các biểu tượng. Với v8 là tải xuống, tạo thiết bị, kính lúp tìm mã và dấu xác nhận đăng ký. Mỗi bước có biểu tượng dễ phân biệt, màu riêng, một nhãn hành động và một dòng ngữ cảnh ngắn. Các bước xuất hiện theo lời dẫn.
- Phụ đề nổi ở đáy khung, vừa vùng an toàn, tối đa hai dòng. Dùng màu nhấn cho từ khóa cuối cụm. Khi sửa lời một cảnh, dựng lại đúng đoạn audio cần thay, đo lại thời lượng và cập nhật JSON cue cùng SRT.

### Bám prototype từ đầu vào đến bản dựng

- Đọc từng frame Figma và lời dẫn/chỉ dẫn chuyển động. Xem thêm ảnh hoặc video app để xác định thứ tự thao tác, vị trí nút, nhóm menu và trạng thái sau bấm. Dùng cảnh có nhiều chi tiết nhất để làm bản kiểm ở 1080p trước khi xuất đầy đủ.
- Dùng chung layout web xuyên các cảnh liên quan. Với Devices, giữ hai lớp điều hướng: rail ngoài có icon và sidebar Manage có icon, nhóm chức năng và mục Devices đang chọn. Giữ thanh lệnh, breadcrumb, thẻ tổng quan theo loại thiết bị, tìm kiếm, Filter, nút **+**, cột, checkbox, icon loại thiết bị, trạng thái, menu từng hàng và phân trang. Menu **+** mở ngay dưới nút, làm nổi **Smartphone** trước khi chuyển sang form. Tiếp tục dùng cùng lưới khi tìm hàng mới, lấy **Invite Code** và kiểm **Last Report**.
- Khi form dài, chuyển cả form thành cảnh cận để thấy đủ nhãn và giá trị. **New Smartphone → Details** hiện Device Name, App Name, Device Template, Device Mobile Number, Email, Fixed Asset ID, Marker Color và Marker Icon. Clip v8 để **Fixed Asset ID** trống, nhãn theo đúng UI, lời đọc chỉ hướng dẫn nhập Device Name, chọn **360° Plus Mobile** và rà soát các trường khác. Tab **Access** hiện Search, radio chọn project/subsite, Back, Save and Create Another và Save.
- Với cảnh cài app, dùng ảnh App Store Vu gửi đã cắt vào vùng trang sản phẩm, làm nổi nút tải, đồng thời ghi hai lựa chọn **Android · Google Play** và **iPhone · App Store**. Tra listing chính thức trước khi chốt lời. Các cảnh app đăng ký bám thứ tự và bố cục tham chiếu: Invite Code, Domain Name, REGISTER, Registering Device, Welcome. Dùng mã, domain và dữ liệu demo trong các cảnh dựng lại.
- Nguồn tái dựng: [composition Full.tsx](../Workspace/qa-shorts/src/clips/device-register-mobile/Full.tsx), [layout DevicesWeb.tsx](../Workspace/qa-shorts/src/clips/device-register-mobile/DevicesWeb.tsx), [kịch bản Ava](../Workspace/qa-shorts/src/clips/device-register-mobile/full.en.json), [cue đã đo](../Workspace/qa-shorts/src/clips/device-register-mobile/full-timing.json) và [script tạo lời đọc](../Workspace/qa-shorts/scripts/device-register-mobile-full.py). Tham khảo mẫu để triển khai từng cảnh theo UI của flow mới.

## 6. Giới hạn
- Video chỉ nói điều Vu cho trong bullet; không bịa tính năng, màn hình, số. Hành vi chưa chắc = hỏi Vu.
- Không đăng nhập, không nhập mật khẩu, không gửi gì; nếu probe UI: chỉ đọc.
- Agent khác (Codex/agy) làm agent chính cho video theo ngoại lệ ở đầu `Video_Production_Playbook.md`; ngoài ngoại lệ đó, helper chỉ nhận việc cơ học (rule `codex-helpers`, `agy-helpers`).

## 7. Bài học từ v1 đến v8

| Vướng ở bản trước | Cách làm đã chốt |
|---|---|
| Khung laptop lùn, điện thoại rộng gần bằng laptop | Đặt tỷ lệ ngay trong component dùng chung. Kiểm cả cảnh hai thiết bị và cảnh một thiết bị. Dùng ô cận cảnh riêng khi cần đọc thao tác trên điện thoại. |
| Bản dựng ban đầu dùng thẻ đơn giản nên khó nhận ra giao diện thật | Đối chiếu ảnh Figma theo từng cảnh. Vẽ rail ngoài, sidebar trong, nhóm icon, grid và menu trong cùng layout. Dùng dữ liệu demo để giữ hướng dẫn dễ theo và tránh đưa dữ liệu workspace vào video. |
| Form Details rút gọn làm mất trường. Lời dẫn từng yêu cầu điền Fixed Asset ID | Kiểm nguyên form và xác nhận yêu cầu field cho flow trước khi thu lời. Mở cảnh cận cho đủ trường. Dùng đúng nhãn hiển thị và để trống những trường không cần điền trong ví dụ. |
| Bố cục giống App Store nhưng gọi chung là Play Store, lời dẫn ban đầu chỉ nói Android | Tách lời dẫn và nhãn cho từng nền tảng. Ghi rõ Google Play trên Android và App Store trên iPhone. Chỉ dùng ảnh store đúng ngữ cảnh. |
| Nền phẳng, chữ một màu, slide cuối tối và bốn hộp chữ | Dùng nền sáng chuyển sắc ở phần hướng dẫn và tổng kết. Mỗi cảnh có màu nhấn. Cảnh kết dùng timeline biểu tượng sáng, với một hình dễ nhận diện cho mỗi bước. |
| Hai con trỏ cùng hiện ở bước **+ → Smartphone** | Giới hạn thời gian sống của mỗi con trỏ theo nhịp bấm. Kết thúc con trỏ nút **+** trước khi con trỏ chọn Smartphone xuất hiện. Kiểm một khung trước, trong và sau mỗi điểm bấm. |
| Một câu Ava vượt vùng thời gian; kiểm SRT từng báo sai vì đọc sai encoding | Đo mỗi MP3 theo frame và kiểm không lấn cue kế tiếp. Rút gọn câu hoặc điều chỉnh nhịp cảnh nếu cần. Đọc JSON/SRT bằng UTF-8 khi kiểm, nhất là với dấu nháy cong. |
| Chrome headless đi kèm Remotion từng báo `spawn EPERM` hoặc hết giờ kết nối | Dùng Chrome đã cài với `--browser-executable` và `--chrome-mode=chrome-for-testing` theo môi trường cho phép. Xem quy trình render, kiểm media và lỗi TypeScript cũ ở [playbook sản xuất](Video_Production_Playbook.md). |

**Checklist trước khi giao:** kiểm 1–2 khung 1080p ở mỗi cảnh khó, đặc biệt menu, toàn bộ form, lúc nhập mã và slide cuối. Giải mã cả MP4 từ đầu đến cuối, kiểm thông số và số frame theo thời lượng, đối chiếu SRT với lời đọc, đo các mốc tiếng trong video, kiểm tên phiên bản và các tệp giao có thật. Với v8 đã kiểm 1.950 frame, 16 khung mẫu, hai khung cỡ thật và 12 cue lời đọc.

## 8. Bài học từ flow Set Up a Rule, Receive an Alert

Vu chốt preview v11. Xem [lịch sử sửa v1–v11 và các điểm kiểm trước khi giao](Video_Production_Playbook.md#20-bài-học-từ-preview-v1-đến-v11--set-up-a-rule-receive-an-alert-2026-12-17) cho các flow có wizard, mobile và thông báo. Đây là mốc tham chiếu cho việc bám prototype, phụ đề Move Device v5 cỡ 33 px và chuyển động giữ khung UI ổn định.
