# Spec Pack: <Screen / Function name>

> Template v2 (2026-11-10, khớp GPT Rules V3.5 R1.4-R1.5). **Template không bắt buộc**: ChatGPT nhận Spec Pack ở mọi định dạng (md, docx, pdf, xlsx/csv, pptx, ảnh, zip, text dán vào chat) và gộp nhiều file. Dùng template này khi QA tự soạn để có row ID và tag rõ ràng. Thiếu mục nào thì để trống hoặc ghi "Not supplied"; không bịa cho đủ.
> Không ghi mật khẩu, token, cookie, response link hay đường dẫn `Account\` vào Spec Pack.

| Field | Value |
|---|---|
| Owner (người tạo) | |
| Reviewer | Vu Nguyen |
| Date | YYYY-MM-DD |
| Build (Avatar > About) | |
| Environment | https://qaweb360plus.360awareqa.com/ |
| Account / role used | (tên hiển thị, không ghi mật khẩu) |
| Related ADO items | Story / Task / Bug IDs |
| Status | Draft / Reviewed / Approved |
| Suggested ID prefix | TC-<AREA>- (tùy chọn) |
| Attached files | (liệt kê file đi kèm: screenshot, docx, xlsx...; link Figma/ADO phải kèm bản export, ChatGPT không mở link) |

**Confidence tags (bắt buộc cho mỗi dòng ở mục 1-5):**
`[UI <build>]` = đã thấy trên build ghi ở trên · `[UI old]` = thấy trên build cũ, chưa kiểm lại (ghi build) · `[REQ ADO nnn]` = có trong requirement/comment, ghi ID · `[GUESS]` = suy đoán, cần BA xác nhận (không được viết như sự thật).

**5 thành phần (Rules R1.4):** Requirement (mục 1) · UI (mục 2, 5) · Behavior (mục 3) · Business logic (mục 4) · QA knowledge (mục 10, kèm 7-8). Open questions (mục 6) và test case candidates (mục 9) chỉ là gợi ý, không phải bằng chứng hành vi.

---

## 1. Requirement baseline
| ID | Statement | Source | Tag |
|---|---|---|---|
| R1 | | ADO nnn / file | [REQ] |

## 2. UI inventory (mọi control trên màn hình)
| ID | Control (label) | Type | data-testid | Default state | Visible when / Enabled when | Tag |
|---|---|---|---|---|---|---|
| U1 | | button / field / tab / column / filter / dialog | | | | [UI] |

Screenshot đính kèm: đặt tên file theo ID (ví dụ `U1-U8_List.png`) để ChatGPT trích dẫn được.

## 2B. Impacted areas (mọi nơi hiển thị hoặc dùng function này; bắt buộc, rule impacted-areas)
Nguồn: `360Plus_Impacted_Areas_Map.md`, `Settings_Dependency_Map.md`, bug con của story, và quét bundle (bước 5b của skill `qa-specpack-author`) nếu function dùng component chung. Danh sách trong story/task chỉ là điểm xuất phát.

| # | Surface | Function ảnh hưởng gì ở đây | Probe <date> (build) | Bug liên quan (state, ngày kiểm) | Nhóm TC |
|---|---|---|---|---|---|
| S1 | Màn hình cấu hình | | Đã quét (P…) / NOT PROBED: <lý do + đã thử gì, tối thiểu 3 cách> / OUT OF SCOPE (user rule 2026-12-01) | | A |

Gợi ý các surface cần xét: màn hình cấu hình, list, filter panel, trang chi tiết, dialog, Home widget, Activity, Smart Search, export (Excel/CSV/PDF), email/SMS/push, Security Roles, Dashboards, Audit, loại workspace, quyền theo role. Localization (fr/ar), device Emitter/Receiver/Sensor Kit và workspace ngoài 360 Plus ghi `OUT OF SCOPE (user rule 2026-12-01)`, không ghi NOT PROBED và không viết test case candidate cho chúng.

## 3. Behavior (hành động → kết quả)
| ID | Action | Precondition | Result (UI message, navigation, data change) | Error / empty / loading state | Req link | Tag |
|---|---|---|---|---|---|---|
| B1 | Click <Save> | | | | R1 | [UI] |

## 3B. CRUD matrix (bắt buộc nếu function cho phép Create/Read/Update/Delete; user rule 2026-11-26)
| Thao tác | Cách thực hiện | Kỳ vọng (UI, list, reopen, surface khác) | Probe status |
|---|---|---|---|
| Create + **Save** | | | |
| Read (list, detail, reopen, surface khác) | | | |
| Update + **Save** (từng field, từng option) | | | |
| Delete / disable + **Save** | | | |
| Save thất bại (validation, server, trùng, quá dài) | | | |
| Cancel / đóng không Save (đối chứng) | | | |
Cancel-only không đủ coverage: mỗi hàng Save cần case chạy thật, reload và mở lại. Setting singleton: Create = bật lần đầu + Save, Update = đổi + Save, Delete = tắt + Save.

## 4. Business logic and rules
| ID | Rule (condition → expected) | Roles / permissions | Limits / formula / format | Related screens | Source | Tag |
|---|---|---|---|---|---|---|
| L1 | | | | | | |

## 5. UX / layout (chỉ ghi khi đã đo hoặc có Figma baseline)
| ID | Item | Measured value (px) or Figma ref | Viewport | Tag |
|---|---|---|---|---|
| X1 | | | | |

## 6. Open questions (gửi BA)
| ID | Question | Why it matters (affects which rows) | Asked to / date | Answer |
|---|---|---|---|---|
| Q1 | | | | |

Khi BA trả lời: điền cột Answer rồi chạy revise, hoặc dán vào chat dạng `Q1: <answer>` (ChatGPT ghi thành CLAR-###).

## 7. Known bugs / exclusions
| ADO ID | State (date checked) | Scenario | Exclude from tests? (Yes chỉ khi được duyệt) |
|---|---|---|---|

## 8. Coverage checklist (đánh dấu cho từng control/chức năng)
Display · Default value (read on a newly created item, never a used view) · Valid input · Invalid input · Boundary (min/max/length) · Required vs optional · Permission/role · Empty state · Error state · Loading state · Save then reopen · Cancel/close without saving · Effect on other screens · Time zone/date/format (nếu có) · Notification/export (nếu có)

Checklist này chỉ nhắc ChatGPT đi tìm bằng chứng; nó không tạo ra case khi mục 1-5 không có kết quả tương ứng.

Hai dòng bắt buộc thêm (skill `qa-specpack-author` bước 7b):
- Surfaces found by bundle scan vs probed: <N tìm thấy / N đã probe / N NOT PROBED / N OUT OF SCOPE>
- Saved-then-setting-changed probed per surface (A, B, shared-code C): <surface → đã probe / không áp dụng + lý do>

## 9. Test case candidates (tùy chọn)
| TC ID | Title | Links (R/U/B/L) | Type (Auto / Manual / Semi) | Priority |
|---|---|---|---|---|

## 10. QA knowledge (dùng cho coverage, priority, test data, readiness; không phải Expected Result)
| ID | Kind | Content | Source / date |
|---|---|---|---|
| K1 | Risk area | (chỗ hay lỗi, luồng quan trọng) | |
| K2 | Past defect | (bug cũ + hành vi đã thấy; ChatGPT tạo regression candidate) | ADO nnn |
| K3 | Test data / naming | (quy ước tên record, ví dụ `AI_QA_TEST_<AREA>_<run>`, dữ liệu có sẵn để chọn) | |
| K4 | Approved recipient | (nhãn người nhận được duyệt, KHÔNG ghi địa chỉ; tối đa 1; nếu trống thì mọi case gửi đi chỉ là Pre-send only) | |
| K5 | Environment / setup | (workspace, site/subsite, setting cần có, ai chuẩn bị) | |
| K6 | Cleanup | (cách xóa/hoàn tác record test, ai được phép) | |
| K7 | Out of scope | (phần không test lần này và lý do) | |

## Phụ lục P — Kết quả probe (anchor cho các mục trên)
Ghi môi trường (URL, build, ngày), dữ liệu đã đổi và đã khôi phục (xem `Workspace\Test_Data_Ledger.md`). Mỗi dòng ở mục 1-5 và 2B trích dẫn một anchor P.

| ID | Quan sát (giá trị đo hoặc văn bản thấy) | Môi trường / build / ngày | Anchor (mục 2 / 2B / 3 / 3B) |
|---|---|---|---|
| P1 | | | |

## Knowledge delta (rule specpack-findings-vs-knowledge)
- NEW: <phát hiện chưa có trong knowledge; ghi file note đã sửa>
- CONFIRMS: <khớp knowledge, chỉ thêm ngày bằng chứng>
- DIFFERS: <mâu thuẫn hoặc làm rõ; giữ câu cũ, đánh dấu `SUPERSEDED <date>`> (không có thì ghi "không có")
Quan sát chưa được BA duyệt vẫn là OBSERVED, Expected Result chỉ ghi approved khi có câu trả lời BA hoặc requirement viết.
