# Chuyển workspace QA F:\Claude từ Claude Code sang Codex

Ngày lập: 2026-11-03. Trạng thái: kế hoạch, chưa thực hiện bước nào.

## 0. Kiểm kê hiện trạng

| Thành phần | Bên Claude (hiện tại) | Bên Codex (đích) | Ghi chú |
|---|---|---|---|
| Chỉ dẫn dự án | `F:\Claude\CLAUDE.md` | `F:\Claude\AGENTS.md` (chưa có) | Codex tự đọc AGENTS.md ở thư mục gốc dự án |
| Rule luôn bật (6) | `.claude\rules\` qa-core, azure-devops-bugs, browser-execution, test-data-safety, token-optimization, ui-filter-chips | `F:\Claude\agents\rules\` + tóm tắt trong AGENTS.md | Codex không có cơ chế rule riêng; AGENTS.md trỏ tới file |
| Skill (9) | `.claude\skills\` (19 file, SKILL.md có name/description) | `F:\AI-Workspace\CodexHome\skills\<tên>\` | Cùng định dạng SKILL.md; phải đổi tên tool bên trong |
| Memory (7) | `~\.claude\projects\f--Claude\memory\` | Mục "Ưu tiên và quyết định" trong AGENTS.md + `knowledge\Decisions.md` | Global AGENTS.md của Codex đang trống (0 byte) |
| Quyền | `.claude\settings.json` (permissions) | `config.toml`: approval/sandbox, `[projects.'F:\Claude'] trust_level` | F:\Claude chưa có trong config Codex |
| Trình duyệt | Claude in Chrome (`mcp__claude-in-chrome__*`) | Extension Codex cho Chrome (đã cài) | 4 file nhắc tool cũ, 6 file nhắc "Claude in Chrome" |
| Azure DevOps | REST chỉ đọc từ tab ADO; ghi bug qua REST trong tab | MCP `azure-devops` (đã cấu hình) | Phải ghi rõ khi nào được dùng tool ghi |
| Kho ADO | Codex sync, phía Claude đọc digest | Không đổi | kb_sync / build_ado_digest / kb_lookup là PowerShell, chạy được trong Codex |
| Tool PowerShell | `knowledge\tools\*.ps1` | Không đổi | Vài chuỗi "Claude" trong thông báo, sửa cho gọn |
| Knowledge, report, test case | `knowledge\`, `Reports\`, `Test Cases\`, `Workspace\` | Không đổi | Dùng chung |

## 1. Chuẩn bị (khoảng 10 phút)
1. Backup: zip `F:\Claude\.claude`, `F:\Claude\CLAUDE.md` và thư mục memory vào `F:\Claude\Backup\claude_config_<ngày>.zip`.
2. Chốt: trong thời gian chuyển, không chạy song song 2 agent trên cùng task, tránh ghi đè ledger, report, checkpoint.
3. Ghi build hiện tại và các việc còn treo (`knowledge\Pending_QA_Items.md`, `Open_BA_Questions.md`) vào một handoff mới trong `knowledge\session-state\`.

## 2. Chỉ dẫn: tạo AGENTS.md
1. Tạo `F:\Claude\AGENTS.md` từ CLAUDE.md:
   - Vai trò, mặc định (QA URL, account, tiền tố AI_QA_TEST_), workflow 9 bước, critical rules.
   - Bảng "khi nào đọc file nào": trỏ tới `agents\rules\*.md`, `knowledge\INDEX.md`, skill.
   - Bỏ mọi chỗ nhắc Claude, ToolSearch, tool `mcp__claude-in-chrome__*`.
2. Chuyển 6 rule sang `F:\Claude\agents\rules\`, giữ nội dung, sửa phần tool:
   - browser-execution: dùng extension Codex cho Chrome; giữ nguyên các cấm (không nhập mật khẩu, không Cloud Browser, dừng sau 2–3 lỗi giống nhau).
   - azure-devops-bugs: tra cứu dùng tool đọc của MCP `azure-devops`; tạo/sửa bug chỉ khi user yêu cầu, vẫn theo rule 1–8 và kiểm tra sau khi lưu.
3. AGENTS.md phải ngắn (dưới khoảng 150 dòng) vì Codex nạp toàn bộ mỗi phiên. Chi tiết để trong rule hoặc skill.

## 3. Skill: chuyển 9 skill
1. Copy `.claude\skills\<tên>\` sang `F:\AI-Workspace\CodexHome\skills\<tên>\`, giữ SKILL.md, references\, scripts\.
2. Trong từng skill, thay:
   - `mcp__claude-in-chrome__*`, `tabs_context_mcp`, `browser_batch`, `find ref`: thành thao tác tương ứng của extension Codex cho Chrome.
   - ADO REST trong tab: dùng tool MCP `azure-devops` (đọc: get work item, batch, WIQL/search, comments; ghi: chỉ trong qa-azure-bug-filing).
   - Đường dẫn `.claude\skills\...`: thành `CodexHome\skills\...`.
3. Ưu tiên thứ tự: qa-build-smoke, qa-resolved-bug-retest, qa-azure-bug-filing, qa-broadcast-e2e, các skill còn lại.
4. `browser-snippets.md` (JS trong trang): JS vẫn dùng được nếu extension Codex có công cụ chạy script; nếu không thì ghi lại thành bước thao tác.

## 4. Memory và quyết định
Đưa 7 memory thành mục "Ưu tiên và quyết định của user" trong AGENTS.md (mỗi mục 1 dòng):
- Trả lời tiếng Việt, kết quả trước, ngắn, có số đếm và đường dẫn.
- Bug ADO: đủ QA URL, account, build, browser, ảnh inline đã upload, kiểm tra sau khi lưu.
- Build lấy từ Avatar > About, ghi `Workspace\QA_Build_Version.md` mỗi lần.
- UI/layout phải đo, không suy ra từ DOM.
- Các quyết định 2026-10 (build drift, bug mới sau fix lỗi, recipient được duyệt, sửa cấu hình agent cần user cho phép).
- Bản đồ knowledge (tool, ledger, sample, kho ADO).
- "chạy preflight" = `knowledge\tools\preflight.ps1` + kb review.
Bản đầy đủ chép vào `knowledge\Decisions.md` để không mất.

## 5. Cấu hình Codex (config.toml trong F:\AI-Workspace\CodexHome)
1. Thêm `[projects.'F:\Claude']` với `trust_level = "trusted"`.
2. Sandbox/approval: cho ghi trong `F:\Claude` và `F:\360Plus_QA_Knowledge`; lệnh mạng và gửi thông báo vẫn phải hỏi.
3. Giữ MCP `azure-devops` như hiện tại; thêm domain cần cho ghi bug (work-items đã có) nếu muốn Codex tự ghi bug.
4. Không đưa credential vào config hay AGENTS.md; `Account\` vẫn là vùng cấm in ra.

## 6. Dọn chỗ nhắc Claude trong knowledge và tool
- `knowledge\INDEX.md`, `knowledge\Test_Cases\README.md`, `Coverage_Gaps.md`, `ADO_Digest\Changelog.md` (dòng đầu), `preflight.ps1`, `kb_sync.ps1`: đổi "Claude" thành "agent".
- Snippet trình duyệt, case study nhắc Claude in Chrome: thêm ghi chú "tương ứng trong Codex".
- Không sửa nội dung lịch sử (report, case study) ngoài câu chữ về công cụ.

## 7. Kiểm tra trong Codex (bắt buộc trước khi bỏ Claude)
| # | Kiểm tra | Đạt khi |
|---|---|---|
| 1 | Mở Codex ở F:\Claude, hỏi "tóm tắt quy tắc dự án" | Nêu đúng QA URL, cấm mật khẩu, không trùng bug, build từ About |
| 2 | "chạy preflight" | Chạy preflight.ps1, in build, BA open, Pending, kb sync |
| 3 | `knowledge\tools\kb_lookup.ps1 163543` | In dossier |
| 4 | MCP: get work item 163543 | Trả đúng tiêu đề, state |
| 5 | Chrome: mở QA, đọc Avatar > About | Ra build, không phải đăng nhập lại |
| 6 | Gọi skill qa-build-smoke | Đi đủ 6 check, không gửi gì |
| 7 | Sinh 1 report nhỏ bằng qa-report-generator | Có xlsx + md, số khớp |
| 8 | Một test đọc-only có so Figma | Áp dụng Visual_Design_Policy (DESIGN_CLARIFICATION) |

## 8. Chạy song song và tắt Claude
- 1–2 tuần: dùng Codex làm chính, Claude chỉ để đối chiếu khi Codex sai.
- Ghi mỗi khác biệt vào `knowledge\Mistake_Log.md`, sửa AGENTS.md/skill.
- Sau khi đạt bảng mục 7 hai lần liên tiếp: archive `.claude\` và CLAUDE.md vào zip, xóa khỏi thư mục làm việc (hoặc giữ, Codex không đọc).

## 9. Rollback
Giữ nguyên `.claude\`, CLAUDE.md và memory cho tới khi kết thúc mục 8. Có lỗi thì mở lại Claude Code ở F:\Claude là chạy như cũ; AGENTS.md và skill Codex không ảnh hưởng Claude.

## 10. Việc còn treo cần mang sang
- Chuyển `C:\Users\appvityuser\.codex` sang junction: chưa xong (bị chặn ở `.chatgpt-projects`, cần resmon/handle). Codex vẫn chạy vì `CODEX_HOME` đã trỏ F:.
- Kho ADO: full coverage 91.714 item, chờ quyết định giai đoạn A (script REST + az login hay PAT).
- Pending_QA_Items PQ-01..06, 47 câu hỏi BA mở, 5 mục knowledge (smoke/regression) đang soạn dở.
