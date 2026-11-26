# Spec Pack: Workspace Settings > General > Alerts (additional status for Action Alerts, "Review")

> Template v2. Pack này gồm: baseline requirement từ ADO (story 154633 + task/bug con), **quét UI thật trên build 5.0.0.1215 (vòng 1, chỉ đọc) và default + CRUD Save trên blank workspace build 5.0.0.1219 (vòng 2), 2026-11-26** (mục 2, 3, P1-P12) và **bản đồ impacted areas** (mục 2B) cho mọi nơi hiển thị hoặc dùng setting này. Mục nào chưa probe được ghi `NOT PROBED` kèm lý do, không bịa.
> Không ghi mật khẩu, token, cookie, response link hay đường dẫn `Account\`.

| Field | Value |
|---|---|
| Owner | Claude (đọc ADO + quét UI chỉ đọc) |
| Reviewer | Vu Nguyen |
| Date | 2026-11-26 |
| Build (Avatar > About) | QA URL 5.0.0.1215 (vòng 1, chỉ đọc + 1 Save khôi phục); blank workspace 5.0.0.1219 (vòng 2, CRUD). Đã ghi `Workspace\QA_Build_Version.md`. Hai workspace khác build: ghi rõ khi viết case |
| Environment | https://qaweb360plus.360awareqa.com/ (workspace dùng chung) và workspace blank https://vublankv40.360awareqa.com/ (mục 3B, P15-P28; user đăng nhập sẵn theo yêu cầu 2026-11-26) |
| Account / role used | "Vu Nguyen Testing' User 23" (đọc được Settings > General, Security Roles) |
| Related ADO items | Story 154633 (PLUS-3451, Active); Task 154634 + BE 154648 (PLUS-3452 Settings > General > Alerts > Review); Task 154637 + BE 154651 (PLUS-3467 Review Status Support); Task 154649 (PLUS-3465 Security Roles Action Alerts BE); Task 155021 (PLUS-3621 Requirement Changes); Task 153704; 25 bug ở mục 7 |
| Status | Draft, chờ Vu Nguyen review. Default và CRUD Save đã probe trên blank (build 1219). Còn NOT PROBED: export, Project tab, Activity, Smart Search, email/SMS, Dashboards, audit, ngôn ngữ, loại workspace khác |
| Suggested ID prefix | TC-ALSET- |
| Attached files | Không có (screenshot chỉ xem, chưa lưu file; số liệu DOM ghi trong mục P) |

**Tags:** `[UI 5.0.0.1215]` đã thấy trên build này · `[REQ ADO nnn]` có trong requirement/comment/bug · `[GUESS]` suy đoán, cần BA xác nhận.
**ADO state** lấy từ index đồng bộ gần nhất (`ado_item_index.sh`), **chưa đọc lại live** hôm nay: đọc lại trước khi lọc, retest hoặc báo bug.
**Scope:** story áp dụng Plus, Track, Protect, Collect, UTP (154633). QA chỉ test 360 Plus trên QA URL; sản phẩm khác = ngoài phạm vi (K7).

---

## 1. Requirement baseline
| ID | Statement | Source | Tag |
|---|---|---|---|
| R1 | Workspace admin có thể cấu hình thêm một status cho Action Alert để alert được team khác review trước khi đóng. | Story 154633 | [REQ ADO 154633] |
| R2 | Ở Workspace Settings > General có expansion panel tên "Alerts", xếp theo thứ tự alphabet. | 154634 UI/UX | [REQ ADO 154634] |
| R3 | Panel có switch "Add an additional status for action alerts", mặc định **Off**. | 154634 | [REQ ADO 154634] |
| R4 | Text field "Status Label *" chỉ hiện khi switch On. User tự đặt tên label cho status thêm (mặc định khái niệm là "Review"). | 154634 + comment 2025-09-18 (Chuck Corcoran: "users can define the 'Review' status label") | [REQ ADO 154634] |
| R5 | Khi status thêm được bật, alert ở trạng thái Assigned có nút toolbar "Ready for [additional status]" (theo role). Nút mở dialog bắt buộc nhập resolution comment trước khi chuyển sang status thêm. | 154637 | [REQ ADO 154637] |
| R6 | Toolbar Alert Detail có "Add Comment" (luôn hiện) và "Resolve Alert" (hiện khi alert Assigned, theo role). | 154637 | [REQ ADO 154637] |
| R7 | Header filter của Action Alerts chỉ hiện status mà role truy cập được (ví dụ role chỉ có Unassigned, Assigned thấy All Statuses, Unassigned, Assigned). | 155021 | [REQ ADO 155021] |
| R8 | User cần chuyển được sang Review khi chỉ có quyền (Unassigned, Assigned), và sang Resolved khi chỉ có (Unassigned, Assigned, Review). Nếu sau chuyển user không có quyền status đích thì quay về Alert Center > Action Alerts list. | 155021 | [REQ ADO 155021] |
| R9 | Có thể comment trên alert Resolved. | 153704 | [REQ ADO 153704] |
| R10 | Tắt switch phải Save được dù Status Label để trống. | Bug 154813 (Expected) | [REQ ADO 154813] |
| R11 | Workspace chưa từng bật switch: Action Alert Detail và Info Alert Detail vẫn tải được; breadcrumb Info Alert đúng "Info alert". | Bug 154831 (Expected) | [REQ ADO 154831] |
| R12 | Switch Off: alert có status Review không hiển thị trên Home, Smart Search và Activity (không mở được detail bị Access Denied). | Bug 154839, 154890 (Expected) | [REQ ADO 154839, 154890] |
| R13 | Switch On: Status filter của Home > Recent Alerts có chip status thêm. | Bug 154838 (Expected) | [REQ ADO 154838] |
| R14 | Export Action Alerts: cột Status dùng label tùy chỉnh, khớp với list. | Bug 161930 (Expected) | [REQ ADO 161930] |
| R15 | Security Roles (Site/Subsite/Team/Project) có quyền Action Alert theo status, gồm status thêm; lưu rồi mở lại vẫn giữ. | Task 154649, bug 154854 | [REQ ADO 154854] |
| R16 | Chip/icon màu status thêm (amber) nhất quán ở list, Project list, widget Overview, Activity. | Bug 154848, 154849 | [REQ ADO 154848, 154849] |
| R17 | Alert chuyển sang Review không hiện dòng "Resolution Message" dưới tiêu đề (và không đổi sau reload). | Bug 154837 (Expected) | [REQ ADO 154837] |

## 2. UI inventory (Settings > General > Alerts) — quét DOM thật
| ID | Control (label) | Type | data-testid | Default / state đã thấy | Visible / Enabled when | Tag |
|---|---|---|---|---|---|---|
| U1 | Panel "Alerts" + subtitle "Additional status for action alerts and alert thresholds", icon chuông | mat-expansion-panel (accordion) | (header, không có testid) | Đóng khi vào trang; là panel đầu tiên; mở panel khác thì panel này đóng (accordion, một panel mở một lúc) | Luôn | [UI 5.0.0.1215] |
| U2 | Form | form | workspace-settings-general-alerts-review-form | — | Khi panel mở | [UI 5.0.0.1215] |
| U3 | Switch "Add an additional status for action alerts" | mat-slide-toggle | workspace-settings-general-alerts-review-enable-toggle | **Factory default = Off** (đọc trên blank, build 1219, trước khi chạm). Workspace QA: On (team đặt) | Luôn | [UI 5.0.0.1219] [UI 5.0.0.1215] |
| U4 | "Status Label*" | input text, required | workspace-settings-general-alerts-review-status-label-input | **Default khi bật lần đầu = rỗng** (không phải "Review"), Save disabled tới khi nhập. Không có thuộc tính maxlength; server lưu được 300 ký tự. QA: "Statut de l'examen" (team nhập) | Chỉ khi U3 On (Off thì bị gỡ khỏi DOM) | [UI 5.0.0.1219] |
| U5 | Lỗi "Status Label is required." | mat-error | — | Hiện khi U4 rỗng và đã blur | U3 On | [UI 5.0.0.1215] |
| U6 | Cancel | button | workspace-settings-general-alerts-review-cancel-button | Không hiện khi form sạch | Hiện khi form dirty; enabled | [UI 5.0.0.1215] |
| U7 | Save | button | workspace-settings-general-alerts-review-save-button | Không hiện khi form sạch | Hiện khi dirty; **disabled** khi U4 rỗng và U3 On; enabled ở mọi giá trị còn lại | [UI 5.0.0.1215] |
| U8 | Các panel còn lại cùng trang: Date & Time, Devices, Encryption Key, Media Player, Naming Convention, Phone Numbers, SMS, Units of Measure | expansion panels | — | Đóng; xếp alphabet cùng Alerts | Luôn | [UI 5.0.0.1215] |

Chuỗi i18n gốc (`/assets/i18n/settings/general/en.json`, khóa `alerts`): alerts "Alerts", description "Additional status for action alerts and alert thresholds", review "Review", statusLabel "Status Label", addAdditionalStatus "Add an additional status for action alerts". Khóa `review: "Review"` gợi ý label mặc định là "Review" (chưa xác nhận, Q1). Subtitle nhắc "alert thresholds" nhưng panel không có control threshold (Q3).

## 2B. Impacted areas (mọi nơi hiển thị hoặc dùng setting này)
Nguồn: `360Plus_Impacted_Areas_Map.md` (Alerts, Workspace Settings, Home and Chat, Security Roles, Interactive Dashboards), `Settings_Dependency_Map.md`, bug con của story 154633. "Probe" = trạng thái trong lần quét này.

| # | Surface | Setting ảnh hưởng gì | Probe 2026-11-26 (build 1215) | Bug liên quan (đều Closed theo index) | Nhóm TC |
|---|---|---|---|---|---|
| S1 | Settings > General > Alerts (panel) | Switch, Status Label, Save/Cancel | **Đã quét** (P1-P9) và **CRUD Save đã probe** (P15-P21) | 154813 | A |
| S2 | Settings > General (các panel khác, điều hướng) | Dirty state giữa các panel và các trang Settings | **Đã quét** (P6, P7) | 64464 (cũ, Cancel/Save của panel khác) | B |
| S3 | Alert Center > Action Alerts: card header status | Card hiện "Statut de l'examen" giữa Assigned và Resolved, có count | **Đã quét** (P10) + label mới cập nhật ngay sau Save (P18); Off còn 4 card (P24); label dài bị cắt "…" (P19) | 155017, 155013, 155031 | C |
| S4 | Alert Center > Action Alerts: cột Status, chip, Filters panel, tìm kiếm | Chip status thêm màu amber, lọc theo status | Card đã thấy; cột/chip/Filters **NOT PROBED** (không đổi status alert dùng chung) | 154846, 154848, 155013 | C |
| S5 | Alert Detail toolbar + dialog | Tooltip "Ready for <label>", dialog tiêu đề "Ready for <label>", ô "Resolution Message", Submit disabled khi trống | **Đã quét** (P11) tới Cancel; **chưa Submit** (đổi dữ liệu chung) | 154837, 154870, 154830, 154995, 154820 | D |
| S6 | Home > Recent Alerts (filter Status) | Chip "Statut de l'examen" giữa Assigned và Resolved | **Đã quét** (P12). Trên blank filter bị disabled vì chưa có alert (P25) | 154838, 154839 | E |
| S7 | Security Roles (Site/Subsite/Team/Project) > Action Alert | Dòng quyền "Unassigned, Assigned, Statut de l'examen" dùng label tùy chỉnh; editor có checkbox status | Dòng tóm tắt **đã thấy** (P13, P22); Off: chỉ Unassigned, Assigned, Resolved (P24). Editor checkbox/tạo role/lưu role **NOT PROBED** | 154854, 154822, 154845, 154956 | F |
| S8 | Export Action Alerts (Excel/CSV) | Cột Status phải là label tùy chỉnh | **NOT PROBED** (cần tải file; xin go-ahead) | 161930 (comment "vẫn còn trên 5.0.0.315", state Closed) | G |
| S9 | Project > Alerts tab (Action Alerts của project) | Header filter, chip màu | **NOT PROBED** | 154848, 155045 | H |
| S10 | Project > Overview > Action Alert widget | Icon màu status thêm | **NOT PROBED** | 154849 | H |
| S11 | Activity panel / Notifications (chuông) | Item alert ở status thêm; ẩn khi switch Off | **NOT PROBED** | 154849, 154890 | I |
| S12 | Smart Search (Ctrl K) và Recently Visited | Alert ở status thêm không hiện khi Off; mở detail không Access Denied | **NOT PROBED** | 154839 | I |
| S13 | Info Alerts, Alert Detail Info, Insights & KPIs | Detail tải được khi chưa từng bật; breadcrumb Info alert; count dashboard | **NOT PROBED** | 154831, 154944 | J |
| S14 | Rule (Alert section, Auto-assignee, Task List) | Không thấy phụ thuộc trực tiếp; kiểm khi alert từ rule chuyển status | **NOT PROBED**, nghi không bị ảnh hưởng ([GUESS]) | — | J |
| S15 | Email / SMS / push của alert | Có hiển thị status label không? | **NOT PROBED**, chưa rõ (Q10) | — | K |
| S16 | Interactive Dashboards: widget Alerts | Status thêm trong dữ liệu widget | **NOT PROBED**, chưa rõ (Q11) | — | K |
| S17 | Audit Logs | Save setting có sinh audit event? | **NOT PROBED** (Q8) | — | K |
| S18 | Localization (ngôn ngữ giao diện) | Label do user nhập, không dịch; chữ cố định (Review, Ready for, Resolution Message) dịch theo ngôn ngữ | **NOT PROBED** (cần đổi ngôn ngữ user) | họ bug dịch Pháp/Ả Rập (154602) | K |
| S19 | Loại workspace (Protect, Track, SRA, RF) | Panel/role Action Alert có hiện không | **NOT PROBED**; SRA role bỏ Action Alert (154822) | 154822 | K |
| S20 | Quyền xem/sửa Settings > General | Role nào thấy panel, sửa được | **NOT PROBED** (Q7) | — | B |

## 3. Behavior (hành động → kết quả) — đã quan sát trên QA, KHÔNG Save
| ID | Action | Precondition | Result quan sát | Req link | Tag |
|---|---|---|---|---|---|
| B1 | Vào Settings > General | Workspace QA | Mọi panel đóng, Alerts đầu tiên | R2 | [UI 5.0.0.1215] |
| B2 | Mở Alerts | Panel đóng | Hiện switch (On) và field "Status Label*" = "Statut de l'examen"; chưa có Cancel/Save | R3, R4 | [UI 5.0.0.1215] |
| B3 | Tắt switch (chưa Save) | Switch On | Field Status Label biến mất khỏi DOM; Cancel và Save xuất hiện, cả hai enabled | R3, R4 | [UI 5.0.0.1215] |
| B4 | Bật lại switch (chưa Save) | Sau B3 | Field hiện lại, giá trị cũ "Statut de l'examen" được giữ; Cancel/Save vẫn hiện | — | [UI 5.0.0.1215] |
| B5 | Xóa trắng Status Label (switch On) | Sau B4 | Hiện "Status Label is required."; Save **disabled**, Cancel enabled | R4 | [UI 5.0.0.1215] |
| B6 | Nhập chỉ khoảng trắng "   " | Switch On | **Không có lỗi, Save enabled** | R4 | [UI 5.0.0.1215] — xem Q2 (defect candidate) |
| B7 | Nhập 1 ký tự, 50, 51, 255, 256 ký tự, và chuỗi có `<b>`, `&`, `"`, é, 日本語, emoji | Switch On | Không giới hạn client-side, không lỗi, Save enabled ở mọi trường hợp. Giới hạn phía server chưa biết | R4 | [UI 5.0.0.1215] — Q2 |
| B8 | Bấm Cancel khi dirty | Có thay đổi | Khôi phục giá trị đã lưu (switch On, label "Statut de l'examen"); thanh Cancel/Save biến mất; panel vẫn mở | — | [UI 5.0.0.1215] |
| B9 | Mở panel khác khi Alerts dirty | Alerts dirty | Alerts tự đóng (accordion); Cancel/Save biến mất; **không có cảnh báo**. Mở lại Alerts: giá trị dirty còn đó (switch Off), Cancel/Save hiện lại | — | [UI 5.0.0.1215] — Q6 |
| B10 | Rời sang Settings > Customize khi dirty | Alerts dirty | Chuyển trang ngay, **không có hộp thoại unsaved changes**; quay lại General thì thấy giá trị đã lưu (switch On, label cũ): thay đổi bị bỏ im lặng | — | [UI 5.0.0.1215] — Q6 |
| B11 | Reload trang | Form sạch | Panel đóng lại; giá trị đã lưu hiển thị khi mở | — | [UI 5.0.0.1215] |
| B12 | Save (switch On + label hợp lệ) | — | Save bar biến mất, không có snackbar/toast/dialog; 2 POST PatchOrgSetting 204; card, tooltip, Security Roles cập nhật ngay không reload (xem mục 3B) | R4 | [UI 5.0.0.1219] [UI 5.0.0.1215] |
| B13 | Save (switch Off, label trống) | Bug 154813 | Save được, không lỗi (bug 154813 không tái hiện) | R10 | [UI 5.0.0.1219] |
| B14 | Đổi label rồi xem các surface (card, Home chip, tooltip, dialog, Security Roles) | Label đang dùng | Cả 5 nơi dùng đúng label đã lưu "Statut de l'examen" (P10-P13); đổi label mới chưa thử | R13 | [UI 5.0.0.1215] |

## 3B. CRUD matrix (bắt buộc cho mọi function cho phép CRUD; yêu cầu của user 2026-11-26)
Function này là **setting singleton** của workspace: không có danh sách bản ghi, không có nút Create/Delete riêng. CRUD ánh xạ như sau. Mỗi ô **Save** phải có case chạy thật (Save, reload, mở lại, kiểm các surface), không chỉ Cancel.

| Thao tác | Ánh xạ trong function | Kết quả thật (blank 5.0.0.1219 trừ khi ghi khác) | Trạng thái |
|---|---|---|---|
| **Create** (bật lần đầu) | Switch Off → On, nhập Status Label, **Save** | Bật On: label **rỗng**, Save disabled. Nhập "AI_QA_TEST_Review" + Save → Save bar biến mất, form tái tạo ở trạng thái pristine, **không có snackbar/toast/dialog** (MutationObserver 3,5 s). Mỗi Save gọi 2 request `POST /v2/web/odata/SEPAGlobalSettings/SE.PatchOrgSetting` (khóa `EnableAlertsReview`, `AlertReviewStatusLabel`), đều 204, rồi GET lại 2 khóa. Reload: giữ On + label. Action Alerts hiện card thứ 4 giữa Assigned và Resolved | **Đã probe** (P15-P17) |
| **Read** | Mở panel, reload, xem ở S3-S8 | Giá trị đã lưu hiển thị đúng sau reload. Card, tooltip, Security Roles dùng label | **Đã probe** (P1, P10-P13, P21-P23) |
| **Update** label | Đổi Status Label + **Save** | QA 1215: "Statut de l'examen" → "AI_QA_TEST_Review": card đổi **ngay** không cần reload, tooltip "Ready for AI_QA_TEST_Review"; aria-label của nút toolbar vẫn là "Review" cố định. Blank: đổi sang "AI_QA_TEST_Review2" OK. **Khoảng trắng "   " được Save (204)**. **300 ký tự được Save và đọc lại đủ 300** (không giới hạn). Card header cắt bằng dấu "…" khi dài | **Đã probe** (P18, P19, P22) |
| **Update** switch | On → Off + **Save** (label có giá trị, hoặc rỗng) | Off + Save OK, Cancel/Save biến mất. Off khi label đã xóa trắng (Save bar enabled) cũng Save được: **bug 154813 không tái hiện trên 1219**. Off: card header chỉ còn 4 (All, Unassigned, Assigned, Resolved); Security Roles Site Admin "Unassigned, Assigned, Resolved" | **Đã probe** (P20, P24) |
| **Update** switch | Off → On, **Save** lần nữa (re-enable) | Server **giữ label cũ** (300 x) khi tắt rồi bật lại, kể cả sau Off với label trống: bật On sau reload hiện lại label cũ, Save enabled | **Đã probe** (P20) |
| **Update không đổi** | Toggle Off rồi On về đúng giá trị đã lưu | Form vẫn **dirty** (Save enabled) dù giá trị trùng giá trị đã lưu; Save → OK (204), không lỗi | **Đã probe** (P21) |
| **Delete** (tắt) | Switch On → Off + **Save** | Như Update switch. Không có dữ liệu alert để thử "alert đang Review" (blank không có alert): Q4 vẫn mở. Khóa vẫn tồn tại, label cũ không bị xóa (không có thao tác xóa thật) | **Đã probe** (không có alert Review) |
| Save thất bại | Label rỗng khi On | Chặn phía client (Save disabled). Server không từ chối khoảng trắng hay 300 ký tự. Lỗi server (4xx/5xx, mất mạng): **NOT PROBED** | Một phần |
| Cancel (đối chứng) | Cancel khi dirty | Khôi phục giá trị đã lưu | **Đã probe** (B8) |

Quy trình đã chạy: QA 1215 ghi giá trị gốc (On, "Statut de l'examen") → Update label → Save → kiểm card/tooltip → **Save lại giá trị gốc, reload, đọc lại đúng**. Blank 1219: Create → Update ×3 → Off → On → Off+label trống → Save không đổi → Off. Trạng thái cuối blank: **Off** (có residue: label "AI_QA_TEST_Review" còn lưu trên server, ghi trong `Workspace\Test_Data_Ledger.md`).

## 4. Business logic and rules
| ID | Rule | Roles | Limits / format | Related screens | Source | Tag |
|---|---|---|---|---|---|---|
| L1 | Setting nằm ở Workspace Settings: áp cho cả workspace (mọi user, mọi project). Không thấy tùy chọn theo project | Admin sửa; role khác chưa rõ | — | S3-S13 | Vị trí menu | [GUESS] (Q7) |
| L2 | Switch Off ⇒ không có status thêm: list chỉ Unassigned, Assigned, Resolved; role không còn quyền Review | Theo role | — | S3, S6, S7 | 154634, 154839 | [REQ ADO 154634] |
| L3 | Switch On ⇒ status thêm nằm giữa Assigned và Resolved (card, chip Home) và dùng tên do admin đặt | Theo role | Label bắt buộc khi On, không bắt buộc khi Off | S3, S6, S7 | 154634, [UI] | [REQ ADO 154634] [UI 5.0.0.1215] |
| L4 | Chuyển Assigned → status thêm cần nhập Resolution Message (Submit disabled khi trống) | Role có quyền status | — | S5 | 154637, [UI] | [REQ ADO 154637] [UI 5.0.0.1215] |
| L5 | Header filter chỉ hiện status role xem được; chuyển tới status không có quyền thì quay về list | Theo role | — | S3, S5 | 155021 | [REQ ADO 155021] |
| L6 | Tắt switch khi đang có alert ở status thêm: alert bị ẩn ở Home, Smart Search, Activity (không Access Denied) | Mọi role | — | S11, S12 | 154839, 154890 | [REQ ADO 154839] — hành vi dữ liệu còn lại: Q4 |
| L7 | Đổi tên label: mọi nơi dùng label mới, gồm export | Mọi role | — | S3-S8 | 161930 | [REQ ADO 161930] — dữ liệu lịch sử: Q5 |
| L8 | Quyền status thêm nằm ở Security Roles > Action Alert (Site/Subsite/Team/Project) | Admin | — | S7 | 154649, 154854 | [REQ ADO 154854] |

## 5. UX / layout (chưa đo)
| ID | Item | Measured value / Figma ref | Viewport | Tag |
|---|---|---|---|---|
| X1 | Label dài trong card header, chip Home, tooltip, dialog title, cột Status, Security Roles | **NOT TESTED** (cần đo ở viewport 1568 và breakpoint mobile). Không có Figma baseline trong thư mục `Figma\` cho panel Alerts | — | NOT TESTED |
| X2 | Căn chỉnh thanh Cancel/Save so với panel | **NOT TESTED** | — | NOT TESTED |

## 6. Open questions (gửi BA)
| ID | Question | Why it matters (ảnh hưởng) | Asked to / date | Answer |
|---|---|---|---|---|
| Q1 | Khi bật switch lần đầu, Status Label có giá trị mặc định ("Review") hay để trống? | Default value, B13 trên workspace blank; i18n có khóa `review: "Review"` | BA, 2026-11-26 | OBSERVED 1219: để trống, Save disabled tới khi nhập. Cần BA xác nhận có đúng ý |
| Q2 | Status Label: tối đa bao nhiêu ký tự? Chuỗi chỉ có khoảng trắng có hợp lệ không, có trim không? Có được trùng tên status hệ thống (Unassigned, Assigned, Resolved) hoặc ký tự đặc biệt/HTML không? UI hiện không giới hạn và chấp nhận "   " | Boundary, invalid input, layout (X1), có thể là defect | BA | OBSERVED 1219: server lưu "   " và 300 ký tự (204, đọc lại đủ); card cắt bằng "…". Chưa thử trùng tên status hệ thống |
| Q3 | Subtitle "…and alert thresholds": có control threshold nào thuộc panel này không (hiện không có)? | Thiếu requirement hoặc text thừa | BA | |
| Q4 | Tắt switch khi đang có alert ở status thêm: alert đó mang status gì khi bật lại, role có còn quyền, alert có resolve được không? | Dữ liệu mồ côi, L6 | BA | MỘT PHẦN 1219: tắt rồi bật lại, server giữ label cũ. Alert đang Review: blank không có alert nên chưa biết |
| Q5 | Đổi tên label: History, comment, email/SMS đã gửi, export cũ dùng tên mới hay tên lúc xảy ra? | L7, S8, S15 | BA | |
| Q6 | Có cần cảnh báo unsaved changes khi mở panel khác hoặc rời trang Settings không? (UI hiện bỏ im lặng) | B9, B10 | BA | |
| Q7 | Role nào xem/sửa được Settings > General > Alerts (Main Menu & Toolbars)? Setting áp mọi user của workspace? | Permission, L1, S20 | BA | |
| Q8 | Save setting có tạo audit event (Audit Logs) không? | S17 | BA | |
| Q9 | Label do user nhập có bị dịch theo ngôn ngữ giao diện không? Chữ cố định "Ready for…", "Resolution Message" dịch thế nào? | S18 | BA | |
| Q10 | Email/SMS/push và Activity của alert có hiển thị status label không? Dùng label tùy chỉnh hay "Review"? | S11, S15 | BA | |
| Q11 | Widget Alerts của Interactive Dashboards có đếm/hiển thị status thêm không? | S16 | BA | |
| Q12 | Thông báo sau Save thành công/thất bại (snackbar text, lỗi server khi label quá dài)? | B12 | BA / probe blank | OBSERVED 1219: không có snackbar/toast sau Save thành công (chỉ Save bar biến mất); lỗi server NOT PROBED |
| Q13 | Hai admin sửa cùng lúc: ghi đè hay cảnh báo? | Concurrency | BA | |
| Q-defaults | Default thật trên workspace chưa chạm | R3 | Claude 2026-11-26 | ANSWERED-OBS (blank 1219): switch Off, panel đóng, label không có, Save/Cancel ẩn |

## 7. Known bugs / exclusions (index đồng bộ, **chưa đọc lại live ngày 2026-11-26**)
Không thấy bug Active/New nào theo từ khóa "Alert" + "Review" + "status label". Story 154633 còn **Active** (đổi lần cuối 2025-11-05). Mọi bug dưới đây **Closed** (Verified): dùng làm regression candidate, **không** loại trừ kịch bản nào (chưa có exclusion được duyệt).

| ADO ID | State | Scenario | Exclude? |
|---|---|---|---|
| 154813 | Closed | Alerts > bật rồi tắt toggle, để trống label → không Save được | No |
| 154831 | Closed | Workspace chưa từng bật toggle → Alert Detail không tải, breadcrumb Info sai | No |
| 154838 | Closed | Home > Recent Alerts > Status filter thiếu chip status thêm | No |
| 154839 | Closed | Tắt toggle → alert Review vẫn hiện ở Home/Smart Search, mở ra Access Denied | No |
| 154890 | Closed | Tắt toggle → Activity phải ẩn alert Review | No |
| 154837 | Closed | Chuyển Review → còn hiện "Resolution Message" dưới tiêu đề | No |
| 154846 | Closed | Action Alerts list: chọn All không bỏ chọn status Review | No |
| 154848 | Closed | Project > Action alert list: chip Review thiếu màu | No |
| 154849 | Closed | Project Overview widget/Activity: icon màu sai cho alert Review | No |
| 154854 | Closed | Security Role tạo/sửa: quyền Review không giữ sau Save | No |
| 154870 | Closed | Add Comment trên toolbar xám tới khi reload (alert Resolved) | No |
| 154830 | Closed | Project > Alert > Detail > Assign: thiếu nút Comment, Resolve, Review | No |
| 154995 | Closed | Role custom site/subsite: alert Assign không được có Resolve/Review | No |
| 154820 | Closed | Role Unassigned: nút Assigned User phải ẩn | No |
| 154845 | Closed | Role Unassigned không thấy Action Alert | No |
| 154944 | Closed | Insights & KPIs không hiện count (Unassigned ở Project A, Resolved ở B) | No |
| 154956 | Closed | Role Unassigned ở A, Resolved ở B: A vẫn hiện nút Assign Alert | No |
| 155013 | Closed | Action Alerts list > Status issue (PLUS-3611) | No |
| 155017 | Closed | Role Assigned: header filter có count nhưng list trống | No |
| 155031 | Closed | List > Resolved status không hiển thị (PLUS-3623) | No |
| 155045 | Closed | Non-admin > Project > Action Alert list: header filter không hiện (thỉnh thoảng) | No |
| 155138 | Closed | Role Alert Center + All status: resolve xong phải về list | No |
| 154822 | Closed | SRA workspace: Security Role không nên có Action Alert | No |
| 154877 | Closed | Mobile breakpoint, Alert Detail Resolved: Assignee bị lặp | No |
| 161930 | Closed | Export Action Alerts: cột Status hiện "Review" thay vì label tùy chỉnh. Comment 2026-09-15, 2026-09-16 vẫn lặp lại trên 5.0.0.315 trước khi Closed: **đọc live trước khi dùng làm expected** | No |

## 8. Coverage checklist
| Control / function | Display | Default | Valid | Invalid | Boundary | Required | Role | Empty | Error | Save→reopen | Cancel | Other screens |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Panel Alerts | P | P | — | — | — | — | Q7 | — | — | P | P | S3-S13 |
| Switch | P | P (Off) | P | — | — | — | Q7 | — | — | P | P | S3-S13 |
| Status Label | P | P (rỗng) | P | P (whitespace, 300) | P (300 ok, giới hạn BA Q2) | P | Q7 | P | P | P | P | S3-S8 |
| Save | P | — | P | P | P | P | Q7 | — | NP (lỗi server) | P | — | — |
| Cancel | P | — | — | — | — | — | — | — | — | — | P | — |
P = đã quan sát lần này · NP = NOT PROBED · Q = chờ BA/probe.

## 9. Test case candidates (nhóm theo impacted area; ~65 case; số thứ tự chỉ là gợi ý, ID thật cấp khi viết workbook, nhóm A tới TC-024 nên các nhóm sau lệch số)
Mỗi nhóm phải có case Save thật (Create/Update/Delete theo mục 3B) ở mọi surface nơi setting đổi dữ liệu hiển thị, không chỉ Cancel.
| Nhóm | TC (tiêu đề ngắn) | Links | Type | Priority |
|---|---|---|---|---|
| A. Panel Alerts | TC-ALSET-001 Panel Alerts đầu tiên, xếp alphabet; TC-002 subtitle/icon; TC-003 accordion một panel mở; TC-004 default factory (Off, đóng) trên workspace blank; TC-005 switch On hiện Status Label; TC-006 switch Off gỡ field; TC-007 bật lại giữ giá trị cũ; TC-008 label mặc định lần bật đầu (Q1); TC-009 label rỗng → lỗi + Save disabled; TC-010 chỉ khoảng trắng (Q2); TC-011 độ dài 1/50/255/256+ (Q2); TC-012 ký tự đặc biệt/HTML/Unicode/emoji; TC-013 trùng tên status hệ thống (Q2); TC-014 **CREATE**: bật lần đầu + label + Save, snackbar (Q12); TC-015 **UPDATE label**: đổi label + Save, reload, mở lại; TC-016 **UPDATE switch**: Off + Save (label có giá trị); TC-017 Off + label trống + Save (154813); TC-018 **re-enable** Off→On + Save, label cũ còn hay mất (Q4); TC-019 Save không đổi gì; TC-020 **DELETE** (tắt) khi có alert ở status thêm (Q4); TC-021 Save lỗi (label quá dài/server) giữ form (Q2, Q12); TC-022 Cancel khôi phục; TC-023 Save/Cancel ẩn khi sạch; TC-024 sau mỗi Save kiểm S3, S5, S6, S7 ngay (không reload) và sau reload | R1-R4, R10, U1-U7, B1-B14, mục 3B | Manual (Save thật, khôi phục giá trị gốc) | High |
| B. Điều hướng/permission | TC-020 mở panel khác khi dirty (Q6); TC-021 rời trang khi dirty (Q6); TC-022 Cancel/Save không lẫn sang panel khác; TC-023 role không có quyền Settings > General (Q7); TC-024 hai admin sửa đồng thời (Q13) | B9, B10, S2, S20 | Manual | Medium |
| C. Action Alerts list | TC-025 card header hiện label giữa Assigned và Resolved + count; TC-026 chọn card lọc đúng, All bỏ chọn status (154846); TC-027 cột Status/chip/màu amber; TC-028 Filters panel; TC-029 đổi label → list cập nhật; TC-030 Off → card/chip biến mất, count All đúng; TC-031 workspace chưa từng bật (154831) | R7, R13, R16, S3, S4 | Manual | High |
| D. Alert Detail | TC-032 tooltip "Ready for <label>" khi Assigned + có quyền; TC-033 nút ẩn khi Unassigned/Resolved/không quyền/Off; TC-034 dialog tiêu đề, Resolution Message, Submit disabled khi trống; TC-035 Submit → status Review, không hiện Resolution Message dưới tiêu đề (154837); TC-036 Resolve từ Review; TC-037 comment ở Resolved (153704); TC-038 role thiếu quyền status đích → về list (155021) | R5, R6, R8, R17, S5 | Manual | High |
| E. Home | TC-039 Recent Alerts filter Status có chip label (154838); TC-040 Off → chip biến mất; TC-041 đổi label cập nhật chip | R13, S6 | Manual | Medium |
| F. Security Roles | TC-042 dòng quyền Action Alert dùng label tùy chỉnh; TC-043 editor checkbox status; TC-044 tạo role, mặc định, Save, mở lại (154854); TC-045 Off → quyền status biến mất; TC-046 SRA workspace không có Action Alert (154822) | R15, S7 | Manual | High |
| G. Export | TC-047 export Status dùng label tùy chỉnh (161930); TC-048 Off, export chỉ 3 status | R14, S8 | Manual (cần go-ahead tải file) | High |
| H. Project | TC-049 Project > Alerts tab chip/header; TC-050 widget Overview icon màu (154849); TC-051 role non-admin header filter (155045) | R16, S9, S10 | Manual | Medium |
| I. Activity / Search | TC-052 Activity item status thêm; TC-053 Off → Activity ẩn (154890); TC-054 Smart Search ẩn khi Off, mở được khi On (154839) | R12, S11, S12 | Manual | Medium |
| J. Info / Insights / Rules | TC-055 Info/Action Detail tải khi chưa từng bật, breadcrumb (154831); TC-056 Insights & KPIs count (154944); TC-057 alert từ rule chuyển status | S13, S14 | Manual | Medium |
| K. Kênh khác | TC-058 email/SMS/push chứa status? (Q10); TC-059 Dashboards Alerts widget (Q11); TC-060 Audit Log khi Save (Q8); TC-061 ngôn ngữ (Q9); TC-062 loại workspace khác; TC-063 label dài vs layout (X1) | S15-S19 | Manual/NEEDS CLARIFICATION | Low-Medium |

Mỗi case Save phải **khôi phục** giá trị gốc (switch On, label "Statut de l'examen") hoặc dùng workspace blank.

## 10. QA knowledge
| ID | Kind | Content | Source / date |
|---|---|---|---|
| K1 | Risk area | Setting đổi status của luồng Action Alert ở nhiều nơi: story 154633 sinh 25+ bug ở list, detail, Home, Project, Security Roles, Activity, Search, export. Test mỗi surface ở cả Off và On | ADO 154633 |
| K2 | Past defect | Họ bug "ẩn khi Off" (154839, 154890) và "dùng label tùy chỉnh" (154838, 161930) tái diễn: luôn kiểm lại từng surface sau khi đổi label/switch | ADO |
| K3 | Test data | Không cần tạo record. Nếu cần alert ở status thêm, dùng alert `AI_QA_TEST_` do rule test tạo; không đổi status alert của người khác | rule test-data-safety |
| K4 | Approved recipient | Chưa cần: không có send trong nhóm A-J. Nhóm K (email/SMS) chỉ Pre-send/NEEDS CLARIFICATION cho tới khi user duyệt một lần gửi | — |
| K5 | Environment / setup | Giá trị gốc ở QA 2026-11-26 build 1215: switch **On**, label "Statut de l'examen" (ghi lại để khôi phục). Workspace dùng chung: nhiều role "Vu Action Alert - ..." đã tạo sẵn. Khi chạy trình duyệt, vào Alert Center bằng menu trong app: dán URL trực tiếp `/aware/home` và `/aware/alerts-center/action-alerts` trả 403 trong phiên này (trang Settings thì mở được); đợi i18n tải xong (lúc đầu hiện key thô) | probe 2026-11-26 |
| K6 | Cleanup | Khôi phục switch/label về giá trị gốc trước khi rời; không để alert ở status thêm do mình đổi; ghi `Workspace\Test_Data_Ledger.md` | — |
| K7 | Out of scope | Mobile app (bug 154877 là mobile breakpoint, không thuộc web), sản phẩm Track/Protect/Collect/UTP, REST API contract (chưa bắt network GET/PUT của setting) | story 154633 |

---

## Phụ lục P — Kết quả probe UI (2026-11-26, build 5.0.0.1215, QA URL, chỉ đọc, không Save)
Không có dữ liệu nào bị đổi: mọi chỉnh sửa form đều hủy (Cancel / rời trang) và đã kiểm lại giá trị đã lưu: switch On, label "Statut de l'examen". Không tạo record, không gửi gì.

| ID | Quan sát | Anchor |
|---|---|---|
| P1 | Panel Alerts đầu tiên, các panel xếp alphabet, mặc định đóng | U1, U8, B1 |
| P2 | Data-testid và thuộc tính control (required, không có maxlength) | U2-U7 |
| P3 | Tắt switch: field gỡ khỏi DOM, hiện Cancel/Save | B3 |
| P4 | Bật lại: giữ label cũ | B4 |
| P5 | Label rỗng: "Status Label is required." + Save disabled | B5 |
| P6 | Mở panel khác khi dirty: Alerts đóng, dirty giữ, không cảnh báo | B9 |
| P7 | Rời trang khi dirty: không cảnh báo, bỏ thay đổi | B10 |
| P8 | Khoảng trắng và chuỗi dài/đặc biệt: Save vẫn enabled | B6, B7 |
| P9 | Cancel khôi phục giá trị đã lưu | B8 |
| P10 | Action Alerts list: card "All Statuses 22, Unassigned 21, Assigned 1, Statut de l'examen 0, Resolved 0" (card ở giữa Assigned và Resolved, icon amber) | S3 |
| P11 | Alert Detail (Assigned): toolbar có Add Comment, nút Edit-note tooltip "Ready for Statut de l'examen", Resolve (dấu tích xanh), More; dialog "Ready for Statut de l'examen" với "Resolution Message", Cancel, Submit (disabled khi trống); đã Cancel | S5 |
| P12 | Home > Recent Alerts > Filter: nhóm Status = Unassigned, Assigned, Statut de l'examen, Resolved; nhóm Type (Info Alerts, Action Alerts); nhóm Trigger | S6 |
| P13 | Security Roles (role "Vu Action Alert - Review - Alert Center"): dòng tóm tắt "Action Alert: Unassigned, Assigned, Statut de l'examen" | S7 |
| P14 | Workspace blank lần đầu hiện trang đăng nhập (idsrv); sau khi user đăng nhập thì probe được (P15+) | Q-defaults |

## Knowledge delta (rule specpack-findings-vs-knowledge)
- NEW: Alerts panel có 3 data-testid + form; Save disabled khi label trống; khoảng trắng và chuỗi rất dài được chấp nhận phía client; không có unsaved-changes guard (mở panel khác hoặc rời trang đều bỏ im lặng); card header, Home chip, tooltip/dialog "Ready for", Security Roles đều dùng label tùy chỉnh.
- CONFIRMS: `Settings_Dependency_Map` dòng "Settings > General > Alert (Review Alert name)" nay có phạm vi đo thật (card header, Home filter, Detail, Security Roles).
- DIFFERS: không có.

## Phụ lục P2 — Probe vòng 2 (2026-11-26): default và CRUD Save
Môi trường: blank workspace https://vublankv40.360awareqa.com/ (build 5.0.0.1219, user đã đăng nhập) và QA URL (build 5.0.0.1215). Dữ liệu đã đổi và đã khôi phục: xem `Workspace\Test_Data_Ledger.md` (QA khôi phục đúng giá trị gốc, blank kết thúc ở Off, còn residue label).

| ID | Quan sát | Anchor |
|---|---|---|
| P15 | Default chưa chạm (blank): panel Alerts đóng, switch **Off**, không có field label, không có Save/Cancel | U3, Q-defaults |
| P16 | Bật On lần đầu (chưa Save): label **rỗng**, Save disabled, không hiện lỗi cho tới khi blur | U4, Q1 |
| P17 | **Create**: label "AI_QA_TEST_Review" + Save: không snackbar/toast/dialog, Save bar ẩn, form pristine. Request: 2 `POST SEPAGlobalSettings/SE.PatchOrgSetting` (204) và GET lại `GetOrgSettingByKey` với khóa `EnableAlertsReview` và `AlertReviewStatusLabel`. Reload: giữ On + label | 3B |
| P18 | **Update label** (QA 1215): card header đổi sang "AI_QA_TEST_Review" ngay, tooltip nút toolbar "Ready for AI_QA_TEST_Review"; aria-label nút vẫn "Review" (cố định, không theo label: a11y/i18n candidate, Q9) | S3, S5 |
| P19 | **Update** label "   " và 300 x được Save (6 POST, 204); reload: label dài đọc lại đủ 300; card header cắt "xxxxxxxxxxxxxxxx…" (dấu …) | Q2, X1 |
| P20 | **Update switch**: Off + Save; bật lại: server giữ label cũ (300 x), kể cả sau Off với label trống; **bug 154813 không tái hiện** (Off + label trống Save OK) | R10, Q4 |
| P21 | Off rồi On về đúng giá trị đã lưu: form vẫn dirty (Save enabled); Save không lỗi | 3B |
| P22 | Security Roles (Site Admin, blank) khi On: "Action Alert: Unassigned, Assigned, AI_QA_TEST_Review, Resolved" | S7 |
| P23 | Khôi phục QA: Save lại "Statut de l'examen"; reload đọc lại đúng (On, "Statut de l'examen") | K5 |
| P24 | **Delete/Off** (blank): Action Alerts còn 4 card (All, Unassigned, Assigned, Resolved); Security Roles "Unassigned, Assigned, Resolved" | S3, S7 |
| P25 | Home > Recent Alerts trên blank: nút Filter **disabled** (chưa có alert), không xem được chip | S6 |
| P26 | Blank Action Alerts: empty state "No action alerts"; tiêu đề trang "Today" + Month/Quarter/Year/All khi On; "All Action Alerts" không có bộ chọn khoảng ngày khi Off (chưa rõ do setting hay do trạng thái, **không kết luận**) | S3 |
| P27 | Build: QA URL 1215, blank 1219 (khác build trong cùng ngày) | K5 |
| P28 | Không probe: Export (tải file), Project tab, Activity, Smart Search, email/SMS, Dashboards, Audit, ngôn ngữ, loại workspace khác, tạo/sửa role, lỗi server khi Save | 2B |

## Knowledge delta bổ sung (vòng 2)
- NEW: default Off; bật lần đầu label rỗng; Save = 2 POST PatchOrgSetting (khóa `EnableAlertsReview`, `AlertReviewStatusLabel`); không có snackbar; label không bị server giới hạn tới 300 ký tự và chấp nhận khoảng trắng; tắt không xóa label (server giữ); Off + label trống Save được; form dirty dù trở về giá trị cũ; aria-label nút toolbar cố định "Review".
- CONFIRMS: card/tooltip/Security Roles dùng label ngay sau Save (không cần reload).
- DIFFERS: không có (bug 154813 đã Closed, không tái hiện trên 1219).
