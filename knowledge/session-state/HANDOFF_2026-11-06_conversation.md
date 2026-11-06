# Handoff - toàn bộ conversation Claude Code (2026-10-29 → 2026-11-06)

Dành cho: agent tiếp nhận workspace QA 360 Plus (Codex là agent chính từ 2026-11-03). Đọc `F:\Claude\AGENTS.md` trước. Mọi con số bên dưới là trạng thái đã kiểm lúc viết (2026-11-06); build, trạng thái bug, kết nối Chrome phải đọc lại trước khi dùng.

## 1. Quy ước làm việc đã chốt với user
- Trả lời tiếng Việt, kết quả trước, ngắn, có số đếm và đường dẫn; ticket và report viết tiếng Anh.
- Không in/chép credential trong `Account\`; không nhập mật khẩu (user tự đăng nhập). Không đổi State/Reason/Priority/Severity của bug có sẵn.
- Việc xóa vĩnh viễn, sửa config của agent khác (`config.toml` của Codex), mọi thao tác gửi thông báo hoặc tạo lịch gửi: hỏi user trước. Tool kiểm quyền của Claude Code chặn việc ghi config Codex, user phải tự sửa.
- Tài liệu PLUS-6317 gửi ra ngoài: không nhắc "MCP", "ADO MCP", "Claude", "Codex".
- Recipient được duyệt: vunguyen@appvity.com (email), +15202762353 (SMS), user fixture; đọc số ở bước Review trước khi gửi. Quy tắc đếm: Email luôn +1/user, SMS +1 nếu profile có số, Push theo số lần đăng nhập app (15 Push cho 1 user là bình thường).

## 2. Đã hoàn thành (có file kiểm được)
| Hạng mục | Kết quả | Vị trí |
|---|---|---|
| Thư viện test case | 35 file, 5.625 case (thêm 286 case ngày 10-30: Projects tabs, Shell UI, Reports, Map, Portal, Route, PTT, REST API) | `knowledge\Test_Cases\README.md`, `Reports\*_TC\*.txt` |
| Regression story 161037 (build 1016→1019) | F-1, F-6/F-7, Q-05, Q-08, follow-up/complete/cancel PASS; F-5 và F-3 còn FAIL | `Reports\Broadcast_Regression_1016\` |
| Bug 163543 (apostrophe trong ô tìm user) | đã ghi, New, đã kiểm | ADO |
| Task 162331 (Routes) | INCONCLUSIVE: 11 PASS, 1 PASS/PARTIAL, 5 NOT TESTED trên 17 yêu cầu | `Reports\Task_162331_Route_Create_Edit\` |
| Knowledge mới | Routes UI notes, Visual_Design_Policy (DESIGN_CLARIFICATION), Pending_QA_Items, Mistake_Log +7 dòng, Decisions +7 dòng | `knowledge\` |
| PLUS-6317 (Word tiếng Việt, 9 trang) | Chỉ còn bản ở `Reports\PLUS-6317\`; bản ở thư mục gốc F:\Claude đã bị xóa. Số liệu task 162331 trong file là số đúng (không phải 13/17) | `Reports\PLUS-6317\PLUS-6317_Danh_gia_QA_AI_VI.docx` |
| Kho ADO `F:\360Plus_QA_Knowledge` | Dọn từ 6,4 GB xuống 0,63 GB (user tự chạy `ado_store_cleanup.ps1 -Apply`); backup zip trong `backup\`; digest kiểm lại giống hệt trước khi dọn | `knowledge\tools\ado_store_cleanup.ps1`, `ado_paths.ps1` |
| README sync viết lại (33 KB → ~5 KB) | Lấy N ticket mới đổi nhất, ghi in-place, không copy đầy đủ; có mục FULL COVERAGE | `F:\360Plus_QA_Knowledge\Sync_State\README_Resume.md`; lịch sử: `Resume_History.md`; prompt: `Reports\ADO_Sync_Restructure\Prompt_for_sync_tool.md` |
| Chuyển sang Codex | `AGENTS.md`, 6 rule trong `agents\rules\`, 9 skill trong `F:\AI-Workspace\CodexHome\skills\`, memory → AGENTS.md + Decisions.md; Claude config vẫn còn nguyên để rollback | `Reports\Migrate_to_Codex\Migration_Flow.md`, `Backup\claude_config_20261103.zip` |
| Project Playwright `F:\360Plus_Playwright` | Broadcast Events: toàn bộ 98 test regression không gửi gì: 93 pass, 5 skip, 0 fail (build 1082, 2026-11-06) | `F:\360Plus_Playwright\HANDOFF_CODEX.md` (đọc theo dòng "Read order", mục 19 là mới nhất) |

## 3. Việc còn treo (cần quyết định hoặc hành động)
1. **Junction `C:\Users\appvityuser\.codex`** → `F:\AI-Workspace\CodexHome`: chưa xong, hiện vẫn là thư mục thường (C: còn 9,8 GB). Rename bị chặn ở `.codex\.chatgpt-projects` dù đã đóng Chrome/VS Code/dừng service. Cần xác định process giữ handle (Resource Monitor > Associated Handles, hoặc Sysinternals `handle.exe`). Script `F:\AI-Workspace\move_codex_junction.ps1` đã sẵn; log cùng thư mục. Chưa có gì thay đổi trên C:.
2. **Config Codex:** `config.toml` đã có `[projects.'F:\Claude']` và `writable_roots` cho `F:\Claude` + `F:\360Plus_QA_Knowledge`; **chưa có** `F:\360Plus_Playwright` (trust + writable_roots). User tự thêm. Bản backup `config.toml.bak_20261103`.
3. **Kho ADO full coverage:** project có 91.714 work item (Bug 32.247, Task 11.503, Test Case 45.253, User Story 2.084...), kho mới có khoảng 3.300 (batch 139). Đề xuất A+B0+B chưa được duyệt: script đọc REST dựng raw toàn bộ (cần `az login` — Azure CLI **chưa cài** — hoặc PAT chỉ đọc do user tự tạo), tự sinh dossier cơ bản, AI chỉ viết rule/gap cho ticket ưu tiên (Story/Bug/Task 2025-2026). Test Case 45K chỉ dựng chỉ mục.
4. **Knowledge smoke/regression khi release (mục 1, 2, 4, 6, 8) chưa viết:** `Release_Smoke_Checklist.md`, `Regression_Tiers.md`, `Module_Impact_Map.md`, `Release_Exclusions.md`, `Release_Exit_Criteria.md` (đều chưa tồn tại). Dữ liệu nguồn: danh sách case Critical mỗi digest `TC_*.md` (mục "Critical cases") và 33 bug New/Active trong kho (cần chạy lại, file trung gian nằm ở scratchpad cũ và có thể đã mất).
5. **Pending_QA_Items (7 OPEN):** PQ-01 (F-5), PQ-02 (F-3), PQ-03/PQ-04 (2 bug ứng viên Routes), PQ-05 (5 yêu cầu Routes chờ dev), PQ-06 (xóa route test 29168), PQ-07 (tắt hết kênh vẫn bấm Next, ADO 161040). **47 câu hỏi BA OPEN** (`Open_BA_Questions.md`).
6. **Bug ứng viên từ Playwright, chưa ghi (cần tìm trùng trên ADO live trước):** 069 (=PQ-07), 132 (dialog follow-up để mọi kênh Off), 021 (Need Help = 0 với event Questionnaire), 045, AUDIT-008 (dòng Delete trống Additional Information), AUDIT-014 (Session ID trống), 162 (xóa Subtitle khóa Next).
7. **Test cần gửi thật (mỗi test = 1 email, cần user duyệt từng test):** BC-LIFE-02 (lên lịch rồi hủy), BC-FOLLOWUP-01, BC-LIFE-03/04, Need Help và câu trả lời questionnaire trên trang response, fixture Active/Scheduled cho case 048/049/051.
8. **Bước viết Playwright tiếp theo:** step 6 batch A (wizard Details defaults, token, boundary), rồi 7 (Draft của mình), 8 (History), 9 (Export).
9. **Chuyển Codex:** chạy 8 kiểm tra ở mục 7 của `Migration_Flow.md` (preflight, kb_lookup, MCP get item, đọc build qua Chrome, smoke, report, so Figma); đạt 2 lần liên tiếp mới archive `.claude\`. `preflight` hiện báo changelog digest có batch 137-139 chưa review (skill `qa-kb-review`).

## 4. Dữ liệu test còn trong QA
- Route `AI_QA_TEST_ROUTE_FS_1030` (map element 29168) chờ user duyệt rồi xóa.
- Event 2391 `AI_QA_TEST_SEND_20261103_211046` (Completed); events 2319, 2363, 2364, 2365 (`Workspace\Test_Data_Ledger.md`). Draft test của Playwright đã xóa (leftover = 0).

## 5. Trả lời đã cung cấp trong chat (chưa lưu thành file riêng)
- 14 màn hình hiển thị Collects và 4 chỗ chỉ cấu hình Collects (từ User Guide + digest ADO + test case, chưa xác minh trên UI; cần xác minh: tab Collects riêng ở device details).
- 11 chỗ có Routes trên 360 Plus (Manage > Map Elements, wizard Create Route, Main Map, Subsite/Project Map Elements, shared/live map, dashboard map, Rules trigger Route, Alert Center, Insights, Export Project Data). Rule B136-ROUTE-TRANSPARENCY (ADO 163589): Transparency 100% = route ẩn hoàn toàn.
- Giải thích ID ADO lớn ≠ số ticket: ID chung cả organization.

## 6. Bài học kỹ thuật đã gặp
- PowerShell không phân biệt hoa/thường: biến `$P` trùng `$p` gây lỗi (đã đổi `$AdoP`).
- `Compress-Archive`/`Remove-Item` vào thư mục scratchpad hệ thống có thể bị chặn; ghi file mới dùng .NET với UTF-8 không BOM, `Set-Content` không `-Encoding UTF8` làm hỏng chữ Unicode.
- Script dọn tưởng file mình ghi vào kho là "sync đang chạy": đã loại 3 file chỉ dẫn khỏi kiểm tra.
- `workflows.json` phải là mảng JSON phẳng (PowerShell 5 `ConvertTo-Json` bọc `{"value":[...]}`).
- Playwright: app có `data-testid` cho mọi control; app có thể tự chuyển về trang đã xem lần trước (goto thử lại); `retries 0`, `workers 1` có chủ đích.
