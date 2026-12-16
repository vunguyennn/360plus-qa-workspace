# Video Flow Guide Playbook — video hướng dẫn từng component/flow của 360 Plus (cầu nối Claude · Codex · agy)

Vu 2026-12-16 (lead yêu cầu). Khi Vu nói **"làm video flow guide"** và đưa các bước dạng bullet, agent nào cũng làm theo file này, không hỏi lại cách làm. Kỹ thuật dựng (Remotion, giọng, nhạc, render, kiểm, commit) nằm ở `knowledge\Video_Production_Playbook.md`: đọc nó một lần, đặc biệt mục 17 (ngang 16:9), 18 (style hình), 19 (lỗi đã gặp). File này chỉ thêm phần riêng của flow guide.

## 1. Ý tưởng
Mỗi flow = một file mô tả (flow spec). Mỗi step = một scene dùng lại loại scene có sẵn. Video mới chỉ cần spec mới; UI đổi thì sửa đúng một step.

## 2. Vu đưa gì, agent làm gì
Vu chỉ cần: tiêu đề flow + các bước bullet (nên kèm tên nút/field thật trên UI). Agent:
1. Đọc cả hai playbook (1 lần), `Workspace\qa-shorts\HANDOFF.md` chỉ khi cần.
2. Chốt đầu vào chưa nói, hỏi MỘT lần gộp: ngôn ngữ (mặc định: ngôn ngữ Vu viết bullet; clip 12/16 là tiếng Anh), khung (mặc định 16:9 wide 1920x1080, mục 17 cấp B; dọc 1080x1920 chỉ khi Vu nói), độ dài mong muốn. Vu đã trả lời trong cùng tin thì không hỏi.
3. Viết flow spec `Workspace\qa-shorts\flows\<flow-id>.md` (mẫu mục 4) + storyboard + lời thoại. **DỪNG, đưa Vu duyệt.** Chưa render.
4. Sau khi Vu duyệt storyboard: dựng composition `flow-<id>` theo style mục 18 của playbook chính, render tờ khung/preview ngắn (mục 7 playbook chính), đợi Vu góp ý. Render đầy đủ chỉ khi Vu nói "ok render".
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

Mỗi scene ≥3 thứ chuyển động (mục 18.1). Mọi dữ liệu là generic ("Kelly's Smartphone", mã mẫu `A1B2-C3D4`), không dữ liệu thật (mục 18.2). Không dựng giao diện giả theo ảnh chụp thật (mục 18.3): dùng hình minh họa cách điệu.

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

## 5. Flow mẫu đầu tiên: `device-register-mobile` (Vu 2026-12-16)
Đăng ký smartphone với 360 Plus, 8 bước: (1) Mobile: tải app "360 Plus" từ Play Store; (2) Web: Manage > Devices; (3) Web: tạo device loại Smartphone, App Name = 360 Plus; (4) Web: device xuất hiện trên grid; (5) Web: tìm cột Invite Code và đọc mã (`locate`); (6) Mobile: mở app, nhập invite code (`handoff`); (7) Mobile: Register; (8) Cả hai: web và app đồng bộ thành công (`result`). Spec đầy đủ: `Workspace\qa-shorts\flows\device-register-mobile.md`.

## 6. Giới hạn
- Video chỉ nói điều Vu cho trong bullet; không bịa tính năng, màn hình, số. Hành vi chưa chắc = hỏi Vu.
- Không đăng nhập, không nhập mật khẩu, không gửi gì; nếu probe UI: chỉ đọc.
- Agent khác (Codex/agy) làm agent chính cho video theo ngoại lệ ở đầu `Video_Production_Playbook.md`; ngoài ngoại lệ đó, helper chỉ nhận việc cơ học (rule `codex-helpers`, `agy-helpers`).
