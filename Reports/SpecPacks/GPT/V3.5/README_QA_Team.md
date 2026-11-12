# Quy trình tạo test case bằng ChatGPT (V3.5) — hướng dẫn cho QA Team

Đầu vào: **Spec Pack** của 1 màn hình/chức năng. Đầu ra: **1 file Excel** (1 sheet `Test Cases`, 10 cột gồm cột Tag; mỗi cụm case có 1 hàng tiêu đề nhóm; ID dạng `TC-<PREFIX>-NNN`, ví dụ `TC-PROJECT-001`, `TC-PROJECT-OVERVIEW-003`) kèm danh sách Open Questions. ChatGPT chỉ viết test case, không chạy test.

## 1. Cài đặt ChatGPT Project (làm 1 lần, người quản lý Project)
1. Mở Project "360 Plus Test Case Writer" > Settings > Instructions: xóa nội dung cũ, dán toàn bộ `Project_Instructions_V3_5.md` (bỏ dòng tiêu đề `#` nếu muốn).
2. Project files (Knowledge): **xóa mọi file Rules/Skill cũ** (V1, V2, V3.2, V3.4...), tải lên `GPT_Rules_V3_5.md` và `GPT_Skill_Generate_TestCases_V3_5.md`.
3. Kiểm tra: mở chat mới, hỏi "Bạn đang dùng policy phiên bản nào?" → phải trả lời V3.5 và nêu đúng 2 file.

## 2. Chuẩn bị Spec Pack (QA author)
- Định dạng nào cũng được: md, docx, pdf, xlsx/csv, pptx, ảnh, zip, hoặc dán text vào chat. Có thể đính kèm nhiều file; tất cả file đính kèm trong lượt đó được coi là 1 Spec Pack.
- Nên có đủ 5 phần (thiếu phần nào ChatGPT sẽ ghi là gap, không dừng):

| Phần | Ví dụ | ChatGPT dùng để |
|---|---|---|
| Requirement | User story, AC, BRD, nội dung task ADO | Expected Result |
| UI của màn hình | Screenshot, Figma export, danh sách control/label/testid | Label, control, thứ tự, trạng thái hiển thị |
| Behavior | Hành động → kết quả, lỗi/empty/loading đã quan sát trên build nào | Expected Result (kèm build) |
| Business logic | Rule, phân quyền, giới hạn, công thức, chuyển trạng thái | Expected Result, boundary |
| QA knowledge | Vùng rủi ro, bug cũ, quy ước tên test data, người nhận được duyệt (chỉ nhãn), cách dọn dữ liệu | Coverage, priority, Test Data, readiness — **không** làm Expected Result |

- Template có sẵn (không bắt buộc): `Reports\SpecPacks\_TEMPLATE_SpecPack.md`. Tự kiểm trước bằng Part 1 của `_REVIEW_CHECKLIST.md`.
- Link Figma/ADO/SharePoint: ChatGPT không mở link, hãy đính kèm bản export hoặc ảnh chụp.
- Không đưa mật khẩu, token, response link, địa chỉ email/điện thoại thật vào Spec Pack.

## 3. Tạo test case
Mở chat mới trong Project, đính kèm file, gõ:
```text
tạo test case
```
Tùy chọn thêm: `PREFIX = ROUTES`, `chỉ làm phần List`, `bỏ qua file X.png`.

ChatGPT trả về: dòng đầu `Spec Pack | Build | ID prefix`, số case theo Priority, số smoke, danh sách **Open Questions** (mỗi câu 1 dòng kèm ID case), file không đọc được/thiếu phần nào, và link tải Excel.

## 4. Review (QA author / reviewer)
1. Lưu file Excel vào `Reports\SpecPacks\GPT\Pilot\` (hoặc thư mục của feature).
2. Chạy kiểm tra cấu trúc:
   ```text
   powershell -File F:\Claude\knowledge\tools\check_tc_xlsx.ps1 -Path <file.xlsx>
   ```
   Mọi dòng phải PASS. FAIL nào thì yêu cầu ChatGPT sửa đúng lỗi đó (dán tên check và ID case).
3. Review nội dung theo Part 2 của `_REVIEW_CHECKLIST.md` (tối thiểu 10-15 case, tất cả case Critical).
4. Gửi Open Questions cho BA.

## 5. Sửa case khi BA trả lời
Mở chat trong Project, đính kèm **workbook cũ** + Spec Pack (bản mới nếu có), gõ:
```text
Revise TC-ROUTES theo workbook đính kèm. Clarifications:
Q-001: <câu trả lời của BA>
Q-002: <câu trả lời của BA>
Giữ nguyên ID, chỉ sửa case liên quan, liệt kê ID đã thêm/sửa/retire.
```
Chạy lại validator và kiểm tra: ID cũ giữ nguyên, chỉ case liên quan thay đổi.

## 6. Sau khi duyệt
- Case được duyệt mới đem đi chạy (manual hoặc Playwright). Cột `Auto` do người phụ trách execution điền.
- `@smoke` = mọi case Critical/High, hiển thị ở cột `Tag` riêng; đó là nhãn kế hoạch, không có nghĩa là case đã sẵn sàng chạy (xem `Readiness` trong Note).
- Case có `NEED VERIFICATION` chưa phải bug; không file ADO từ case đó khi chưa có câu trả lời của BA.

## Lỗi thường gặp
| Hiện tượng | Cách xử lý |
|---|---|
| ChatGPT báo không mở được file Rules/Skill | Kiểm tra lại mục 1.2; tên file phải đúng `_V3_5` |
| Workbook có nhiều sheet hoặc có cột Result | Yêu cầu "xuất lại đúng 1 sheet Test Cases, 10 cột theo R8.1a" |
| Steps bắt đầu bằng "Preconditions" | Yêu cầu sửa theo R4.1 |
| Expected Result có nội dung không có trong Spec Pack | Hỏi "case này dựa trên anchor nào?"; nếu không có thì yêu cầu đổi thành NEEDS CLARIFICATION |
| Câu trả lời bị cắt giữa chừng | Gõ "tiếp tục phần còn lại, giữ ID" |
