# Handoff 2026-11-10 — Spec Packs (Routes, Broadcast Events) + GPT V3.2

## Mục tiêu pipeline
Spec Pack theo từng màn hình (AI quét) -> review -> ChatGPT project (rules/skill md) sinh test case -> QA review -> sau đó Playwright.
Build đang test: 5.0.0.1105. QA clock hiện "(UTC-7.00) PST" (trước đó MST UTC-6).

## Đã xong
- `Reports\SpecPacks\Routes_SpecPack.md` (v3): quét trên 1104/1105. Route test AI_QA_TEST_ROUTE_SPEC_1110 (29587) và _FS_1110 (29589) đã xóa.
- `Reports\SpecPacks\Broadcast_Events_SpecPack.md` (v4): thêm các mục Update 2026-11-10 (a)(b)(c), Test data cleanup (4 draft đã xóa).
- GPT V3.2: `Reports\SpecPacks\GPT\V3.2\` (GPT_Rules_V3.2, GPT_Skill_Generate_TestCases_V3.2, Project_Instructions_V3.2). Bản gốc V3 giữ nguyên ở Downloads. Cũng sửa `GPT\GPT_Instructions_Short.md` (rule 11) và `GPT\GPT_Rules.md` (mục 10 sample style).
- Đã review bộ 338 case GPT vs workbook 196 case cũ.

## Đang dở: quét phần còn lại của Broadcast (user cho phép gửi tới vunguyen@appvity.com, check Outlook, test Activity panel thoải mái)
Event test: **AI_QA_TEST_BE_ACT_1110** (scheduleId 3719), đã Send Now, trạng thái **Active**, vẫn tồn tại trên QA.
- Review lúc gửi: Total Selected 1, Push 0, Email 1, SMS 0, Estimated Reach 100%. List: Category Operational, Priority Normal, Recipients "1 of 1", Response Mode Standard Response.
- Activity panel: không có item mới cho recipient chỉ-email.
- Outlook (vu.nguyen@appvity.com): email 360° Aware tới lúc 11:18 PM, có logo, title, subtitle, message đã thay token, "Category Operational - Priority Normal", "Additional Info", nút "Respond to Broadcast".
- Trang response: "Respond to Broadcast"; hiện title/subtitle/message, Category, Priority; "Select a response" có "Acknowledge Message" và "Need Help"; "Submit Response" disabled lúc đầu, bật sau khi chọn. Đã chọn Acknowledge + Submit -> "Response submitted successfully." Sau submit trang vẫn hiện 2 lựa chọn và Submit vẫn enabled (chưa thử gửi lần 2). Không ghi token/URL vào bất kỳ file nào.
- Test ids trang response: broadcast-event-route-page, -content, -dialog-title, -form, -title, -issuer, -message, -category, -priority, -response-group, -response-acknowledge-button, ... (danh sách bị cắt).

## Chặn hiện tại
Tab QA (1291905713) bị 403 khi mở thẳng URL /aware/alerts-center/broadcast-events/list và trang gốc "/" chỉ hiện thanh loading, DOM rỗng. Nghi session hết hạn. **User cần đăng nhập lại** (không được tự đăng nhập). Tab response 1291905720 và Outlook 1291905719 còn mở.

## Việc tiếp theo (theo thứ tự)
1. Sau khi user báo đã đăng nhập: đọc lại build (Avatar > About), mở Broadcast Events list từ menu (không dùng deep link trực tiếp).
2. Event AI_QA_TEST_BE_ACT_1110: xem Details (Response Rate, bảng recipients), History.
3. Send Follow-Up: chỉ 1 recipient (vunguyen@appvity.com); đọc Review/Recipients count, nếu Total > 1 thì KHÔNG gửi. Xem email follow-up trong Outlook.
4. Complete (có/không follow-up), xem History rows (Event Sent / Follow-Up Sent / Event Completed / Reason), Audit Logs > Record Management (dòng response, L8), Export CSV/Excel/JSON.
5. Ghi kết quả vào `Broadcast_Events_SpecPack.md` (thêm mục mới), `Workspace\Test_Data_Ledger.md` (event AI_QA_TEST_BE_ACT_1110 + trạng thái), `Workspace\QA_Build_Version.md` (dòng 1105 cho lần quét/gửi này).
6. Không xóa event nếu user chưa đồng ý.

## Open items khác
- Q9 (time zone/clock) cần kiểm lại với clock PST mới. Q10 (History event 2595) còn mở.
- Chưa file ADO (chỉ khi user yêu cầu): PQ-07 (tắt hết channel, Next vẫn enabled, không có helper text) và lỗi "Save as Draft + Schedule for Later + ngày trống tạo draft rỗng".
- Chưa chạy V3.2 với GPT: user dán Project_Instructions V3.2, thay 2 file md, đính kèm Spec Pack, nói "tạo test case", rồi review kết quả.
- Gom danh sách Q gửi BA; có thể làm bảng so sánh case cũ vs V3.
- File còn chưa commit (Reports\SpecPacks\, knowledge\UTC_Offset_Display_Locations.md, Workspace logs); chỉ commit/push khi user yêu cầu.

## Quy tắc cần nhớ
Không bao giờ nhập mật khẩu/đăng nhập thay user; chỉ gửi tới 1 recipient được duyệt và đọc Review Total trước khi gửi; tiền tố AI_QA_TEST_; không ghi token/response link; trả lời user bằng tiếng Việt, ngắn, kết quả trước.

## Transcript đầy đủ
C:\Users\appvityuser\.claude\projects\f--Claude\c7b51ad2-5a12-4e2e-98c5-39c861f3a275.jsonl
