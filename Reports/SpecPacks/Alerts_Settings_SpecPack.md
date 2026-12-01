# Spec Pack: Workspace Settings > General > Alerts (additional status for Action Alerts, "Review")

> Template v2. Pack này gồm: baseline requirement từ ADO (story 154633 + task/bug con), **quét UI thật trên build 5.0.0.1215 (vòng 1, chỉ đọc) và default + CRUD Save trên blank workspace build 5.0.0.1219 (vòng 2), 2026-11-26** (mục 2, 3, P1-P12) và **bản đồ impacted areas** (mục 2B) cho mọi nơi hiển thị hoặc dùng setting này. Mục nào chưa probe được ghi `NOT PROBED` kèm lý do, không bịa.
> Không ghi mật khẩu, token, cookie, response link hay đường dẫn `Account\`.

| Field | Value |
|---|---|
| Owner | Claude (đọc ADO + quét UI chỉ đọc) |
| Reviewer | Vu Nguyen |
| Date | 2026-11-26 (vòng 1-2), **2026-12-01 (vòng 3)** |
| Build (Avatar > About) | QA URL 5.0.0.1215 (vòng 1, chỉ đọc + 1 Save khôi phục); blank workspace 5.0.0.1219 (vòng 2, CRUD); **QA URL 5.0.0.1248 (vòng 3: quét bundle, quét surface, save rồi đổi setting, audit)**. Đã ghi `Workspace\QA_Build_Version.md`. Các workspace khác build: ghi rõ khi viết case |
| Environment | https://qaweb360plus.360awareqa.com/ (workspace dùng chung) và workspace blank https://vublankv40.360awareqa.com/ (mục 3B, P15-P28; user đăng nhập sẵn theo yêu cầu 2026-11-26) |
| Account / role used | "Vu Nguyen Testing' User 23" (đọc được Settings > General, Security Roles) |
| Related ADO items | Story 154633 (PLUS-3451, Active); Task 154634 + BE 154648 (PLUS-3452 Settings > General > Alerts > Review); Task 154637 + BE 154651 (PLUS-3467 Review Status Support); Task 154649 (PLUS-3465 Security Roles Action Alerts BE); Task 155021 (PLUS-3621 Requirement Changes); Task 153704; 25 bug ở mục 7 |
| Status | Draft, chờ Vu Nguyen review. Default và CRUD Save đã probe trên blank (build 1219). **Vòng 3 (QA 1248): quét 1391 chunk bundle tìm consumer, save-rồi-đổi-setting trên alert Review có thật (label đổi, Off, On, khôi phục), probe Action Alerts/Detail/History/Home/Security Roles editor/Project Alerts/Activity/Smart Search/Audit.** Còn NOT PROBED: tải file Export (cần go-ahead), icon màu widget Project Overview, Info Alerts, Insights & KPIs, Interactive Dashboards, email/SMS/push (cần send), tạo/sửa role. Localization và workspace type khác = OUT OF SCOPE (rule 2026-12-01) |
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
| U1 | Panel "Alerts" + subtitle "Additional status for action alerts and alert thresholds", icon chuông | mat-expansion-panel (accordion) | workspace-settings-general-alerts-panel (đọc vòng 3, build 1248; vòng 1 ghi "không có testid") | Đóng khi vào trang; là panel đầu tiên; mở panel khác thì panel này đóng (accordion, một panel mở một lúc) | Luôn | [UI 5.0.0.1215] |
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
| S4 | Alert Center > Action Alerts: cột Status, chip, Filters panel, tìm kiếm | Chip status thêm màu amber, lọc theo status | **Đã quét vòng 3 (1248)**: card "Statut de l'examen" (amber) có count, chọn card lọc đúng (1 dòng), cột Status hiện chip amber với label; Filters panel chỉ có Device, Rule Name, Rule Title (**không có bộ lọc Status**, lọc status chỉ qua card); card cắt "Statut de l'exa…" khi panel Filter mở (P29-P31) | 154846, 154848, 155013 | C |
| S5 | Alert Detail toolbar + dialog | Tooltip "Ready for <label>", dialog tiêu đề "Ready for <label>", ô "Resolution Message", Submit disabled khi trống | **Đã quét** (P11) tới Cancel; **chưa Submit** (đổi dữ liệu chung). Vòng 3: alert đang ở Review có toolbar Add Comment, Resolve Alert, Person Details, More (không còn nút Ready for); chip trạng thái ở tiêu đề **bị cắt** (rộng 128 px, chữ cần 179 px); không có dòng "Resolution Message" dưới tiêu đề (154837 không tái hiện) (P32) | 154837, 154870, 154830, 154995, 154820 | D |
| S5b | Alert Detail > tab History / Activity của alert | Dòng lịch sử chuyển sang status thêm dùng label nào | **Đã probe vòng 3 (save rồi đổi setting)**: dòng History cũ "… Statut de l'examen Action Alert …" đổi theo label mới "AI_QA_TEST_REVIEW_B" sau khi đổi setting (**label hiển thị theo setting hiện tại, không lưu tên lúc xảy ra**) (P34) | 154849 | D |
| S6 | Home > Recent Alerts (filter Status) | Chip "Statut de l'examen" giữa Assigned và Resolved | **Đã quét** (P12). Vòng 3: chip có; chọn chip lọc widget; **bộ lọc được lưu qua reload**; Off: chip biến mất nhưng bộ lọc Review cũ **vẫn áp** (không còn chip để bỏ); **hard reload Home (switch On) không có chip Review** cho tới khi vào Action Alerts rồi quay lại Home (P35-P37). Trên blank filter bị disabled vì chưa có alert (P25) | 154838, 154839 | E |
| S7 | Security Roles (Site/Subsite/Team/Project) > Action Alert | Dòng quyền "Unassigned, Assigned, Statut de l'examen" dùng label tùy chỉnh; editor có checkbox status | Dòng tóm tắt **đã thấy** (P13, P22); Off: chỉ Unassigned, Assigned, Resolved (P24). Vòng 3: editor (role "Vu Action Alert - Review") là dropdown nhiều chọn: Unassigned và Assigned đã tick và **disabled**, "Statut de l'examen" tick, Resolved không tick (P33). Tạo/sửa/lưu role **NOT PROBED** (đổi role dùng chung, cần go-ahead) | 154854, 154822, 154845, 154956 | F |
| S8 | Export Action Alerts (Excel/CSV) | Cột Status phải là label tùy chỉnh | **Đã probe vòng 3b (user cho tải, 2026-12-01 22:28, build 1248)**: Export menu có CSV và Excel. Lọc card "Statut de l'examen" (Month, 1 dòng), tải `action-alerts.xlsx` (3,5 KB) và `action-alerts.csv` (1,3 KB), đọc từ bản copy cô lập bằng Excel COM / UTF-8. **Cột Status = "Statut de l'examen" (label tùy chỉnh) ở cả Excel và CSV, 1 dòng dữ liệu = UI 1; bug 161930 không tái hiện.** Sheet "Action Alert List", 27 cột (Status … Boundary Radius), header block (Include Header On, Custom Text "Testing"): Workspace Name, Report/List Name = Action Alert List, Date Range = "2026/11/01 12:00 AM - 2026/11/30 11:59 PM", Export Date/Time. CSV: UTF-8 (không phải UTF-16), 27 cột, không có header block. Cột Date and Time trong file = EST (01:07 AM) còn UI/Rule Title ghi UTC-4 (02:07 AM) (P43). Export Off hoặc label B: NOT TESTED (không đổi setting dùng chung thêm lần nào) | 161930 (comment "vẫn còn trên 5.0.0.315", state Closed) | G | 161930 (comment "vẫn còn trên 5.0.0.315", state Closed) | G |
| S9 | Project > Alerts tab (Action Alerts của project) | Header filter, chip màu | **Đã quét vòng 3**: project "00 Vu Web Plus Project 02/03/23 &" > Alerts > Action Alerts: card All 477, Unassigned 396, Assigned 61, "Statut de l'examen" 6, Resolved 14 (tổng khớp 477), có nút "1 filter applied" và 2 icon tải (P38) | 154848, 155045 | H |
| S10 | Project > Overview > Action Alert widget | Icon màu status thêm | Widget của project này "No action alerts" (alert của người dùng nhận): chưa có alert Review để xem icon. Đã thử: Overview (trống), Alerts tab (có alert nhưng không phải widget). **NOT PROBED** phần icon màu | 154849 | H |
| S11 | Activity panel / Notifications (chuông) | Item alert ở status thêm; ẩn khi switch Off | **Đã quét vòng 3**: panel Activity gồm "Download available" (21), phản hồi Broadcast và vài Action Alert (SOS Nov 23, Note Submitted); **không có dòng nào mang tên status thêm**, alert Review Nov 30 không có trong panel (P39). Hành vi khi Off: chưa có item Review để so sánh | 154849, 154890 | I |
| S12 | Smart Search (Ctrl K) và Recently Visited | Alert ở status thêm không hiện khi Off; mở detail không Access Denied | **Đã probe vòng 3**: Smart Search chỉ trả Recently Visited (trang) và Site Navigation; tìm "Check-in", "SOS", "Statut", "Alert" **không trả bản ghi alert** (không có kết quả dù alert tồn tại). Alert đã mở không vào Recently Visited. Deep link tới trang alert trên URL trả về trang user (không mở được detail) cả khi On lẫn Off (P40) | 154839 | I |
| S13 | Info Alerts, Alert Detail Info, Insights & KPIs | Detail tải được khi chưa từng bật; breadcrumb Info alert; count dashboard | **Đã quét vòng 3b**: Info Alerts (Nov 2026) 167 mục, card theo trigger (All, Check-ins, Collects, Note Submitted, Device Specific, FEMA IPAWS, Geofence, Route), không có card/cột status. Info Alert Detail tải được, breadcrumb "Alert Center > Info Alerts > Missed Check-in Alert", chip "Info Alert", toolbar Add Comment / Person Details / More (không có Ready for, Resolve), tab Comments, History, Device Log. Insights & KPIs (Nov): Info Alerts 167, **Action Alerts 90 = All trong Action Alerts (có tính alert Review)**, biểu đồ theo trigger, không có thành phần status (P44). Switch Off trên Info/Insights: NOT TESTED (không bật Off lần hai) | 154831, 154944 | J |
| S14 | Rule (Alert section, Auto-assignee, Task List) | Không thấy phụ thuộc trực tiếp; kiểm khi alert từ rule chuyển status | Bundle scan 1391 chunk: **không có chunk Rule nào chứa cờ review** (xác nhận gián tiếp, [GUESS] vẫn cần probe alert từ rule) | — | J |
| S15 | Email / SMS / push của alert | Có hiển thị status label không? | **NOT PROBED**, chưa rõ (Q10); cần send thật tới người nhận được duyệt | — | K |
| S16 | Interactive Dashboards: widget Alerts | Status thêm trong dữ liệu widget | **Đã quét vòng 3b**: Dashboards list 126 (63 Personal, 53 Assigned, 10 Global); dashboard "SV1" (Interactive Dashboard) có widget Alerts, tab Info / Actions và nút Filter. **Tab Actions > Filter có nhóm Status gồm Unassigned, Assigned, "Statut de l'examen", Resolved** và nhóm Trigger (P45). **Vòng 3c: tạo dashboard riêng `AI_QA_TEST_ALERTS_WIDGET_20261201` (Interactive, Personal, 1 widget Alerts; đã xóa sau probe).** Time "Last 7 Days", tab Actions: liệt kê alert gồm cả alert Review (Check-in, DATETIME 2026/11/30 02:07 AM UTC-4, icon **amber**); chip Status "Statut de l'examen" chọn thì widget chỉ còn đúng 1 alert đó. **Off (Save 22:34): chip Status còn Unassigned, Assigned, Resolved nhưng widget VẪN liệt kê alert Review (icon amber, "Today at 1:07 AM")**, trong khi Action Alerts list và count All đã ẩn nó (DC-4, khác 154839/154890 ở Home và Activity). Bộ lọc widget (Time, Info/Actions, chip) **không được nhớ** sau khi rời dashboard, khác Home. Danh sách widget tải lười (cuộn mới ra đủ 9 mục trong 7 ngày). Time "Last 24 Hours" chỉ thấy 4 mục đầu khi chưa cuộn (P46-P48). Q11 ANSWERED-OBS | — | K |
| S17 | Audit Logs | Save setting có sinh audit event? | **Đã probe vòng 3**: Reports > Audit Logs > Record Management có dòng `Edit Record`, Entity Type Settings, Entity Name Alerts, "Field(s) Changed: <field>: <cũ> => <mới>", **mỗi field đổi một dòng** (label: 1 dòng, switch: 1 dòng, Save đổi cả hai: 2 dòng) (P41). Q8 ANSWERED-OBS | — | K |
| S18 | Localization (ngôn ngữ giao diện) | — | **OUT OF SCOPE (user rule 2026-12-01)**: không đổi ngôn ngữ fr/ar, không viết case. Họ bug 154602 không dùng làm candidate | 154602 | — |
| S19 | Loại workspace (Protect, Track, SRA, RF) | — | **OUT OF SCOPE (user rule 2026-12-01)**: chỉ 360 Plus. Bug 154822 (SRA) không dùng làm candidate | 154822 | — |
| S20 | Quyền xem/sửa Settings > General | Role nào thấy panel, sửa được | **NOT PROBED** (Q7): cần user đăng nhập role hạn chế (skill qa-role-permission-probe), người probe không tự gán role | — | B |
| S21 | Bundle scan 1391 chunk (vòng 3): consumer của khóa `EnableAlertsReview` / `AlertReviewStatusLabel` | `pp-action-alerts` (Alert Center list), `pp-action-alerts-panther` / `pp-info-alerts-panther` / `pp-insights-dashboard-panther` / `pp-dashboard` / `pp-file-widget` (Project), `pp-security-roles` + `ts-selections-drop-down` (editor quyền status), `s-recent-alerts-widget` (Home), `e-alerts-widget-filter`, `s-alerts-widget`, `pp-widget-settings-drawer` (Interactive Dashboards), `e-alert-activity` (alert detail), `pp-general` + `eneral-settings-alerts-review` (Settings), config service (khóa, giá trị mặc định rỗng). Không có chunk Rule, Smart Search hay Export client nào chứa cờ | Bảng này là danh sách surface đã dùng để lập các dòng S3-S16 | — | — |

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
| **Save rồi đổi setting (a-d, vòng 3, QA 1248, alert Review có thật)** | (a) alert Check-in ở status thêm đã lưu với label "Statut de l'examen"; (b) Save label "AI_QA_TEST_REVIEW_B" 22:16; (c) mở lại: card đổi sang B (count 1), cột Status của dòng đổi sang B, chip và History của alert đổi sang B (**alert theo setting, không giữ tên cũ**); (d) Off + Save 22:18: card status thêm biến mất, **All Statuses 90 → 89** (alert Review không còn được đếm hay liệt kê), không mở được detail bằng deep link; On + label "Statut de l'examen" Save 22:19: card quay lại 1, All Statuses 90 (khôi phục) | **Đã probe** (P34-P36) |
| **Update không đổi** | Toggle Off rồi On về đúng giá trị đã lưu | Form vẫn **dirty** (Save enabled) dù giá trị trùng giá trị đã lưu; Save → OK (204), không lỗi | **Đã probe** (P21) |
| **Delete** (tắt) | Switch On → Off + **Save** | Như Update switch. Blank không có alert; **vòng 3 trên QA 1248 có alert Review thật**: Off ẩn alert khỏi list và count All, On khôi phục nguyên trạng (status alert không đổi, không mất dữ liệu). Khóa vẫn tồn tại, label cũ không bị xóa (không có thao tác xóa thật) | **Đã probe** (vòng 3, P36). Q4 trả lời một phần: alert giữ status, chỉ bị ẩn khi Off; chưa thử resolve alert đó khi đang Off |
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
| Q5 | Đổi tên label: History, comment, email/SMS đã gửi, export cũ dùng tên mới hay tên lúc xảy ra? | L7, S8, S15 | BA | OBSERVED 1248: **History của alert, card, cột Status, chip Detail đều theo label mới** (không lưu tên lúc xảy ra). Email/SMS đã gửi và export cũ: chưa probe |
| Q6 | Có cần cảnh báo unsaved changes khi mở panel khác hoặc rời trang Settings không? (UI hiện bỏ im lặng) | B9, B10 | BA | |
| Q7 | Role nào xem/sửa được Settings > General > Alerts (Main Menu & Toolbars)? Setting áp mọi user của workspace? | Permission, L1, S20 | BA | |
| Q8 | Save setting có tạo audit event (Audit Logs) không? | S17 | BA / probe | ANSWERED-OBS 1248: có, `Edit Record` (Settings > Alerts), một dòng mỗi field đổi, nội dung "<field>: <cũ> => <mới>". BA cần xác nhận đây là hành vi mong muốn (ví dụ có ghi giá trị cũ/mới của label là đủ) |
| Q9 | Label do user nhập có bị dịch theo ngôn ngữ giao diện không? | S18 | — | **OUT OF SCOPE (user rule 2026-12-01)**: không probe fr/ar, không hỏi lại |
| Q10 | Email/SMS/push và Activity của alert có hiển thị status label không? Dùng label tùy chỉnh hay "Review"? | S11, S15 | BA | |
| Q11 | Widget Alerts của Interactive Dashboards có đếm/hiển thị status thêm không? | S16 | BA | ANSWERED-OBS 1248 (P46-P48): On: hiển thị alert Review (icon amber) và lọc được theo chip label; **Off: widget vẫn hiển thị alert Review** (list Action Alerts thì ẩn): cần BA xác nhận mong muốn (DC-4) |
| Q12 | Thông báo sau Save thành công/thất bại (snackbar text, lỗi server khi label quá dài)? | B12 | BA / probe blank | OBSERVED 1219: không có snackbar/toast sau Save thành công (chỉ Save bar biến mất); lỗi server NOT PROBED |
| Q13 | Hai admin sửa cùng lúc: ghi đè hay cảnh báo? | Concurrency | BA | |
| Q-defaults | Default thật trên workspace chưa chạm | R3 | Claude 2026-11-26 | ANSWERED-OBS (blank 1219): switch Off, panel đóng, label không có, Save/Cancel ẩn |
| Q14 | Bộ lọc Status của Home > Recent Alerts được lưu qua reload. Khi switch Off (chip Review biến mất) bộ lọc Review cũ vẫn áp và user không có chip để bỏ: có cần tự xóa giá trị lọc không hợp lệ không? | S6, 154838, 154839 | BA | OBSERVED 1248 (P35-P36), DEFECT CANDIDATE DC-1 |
| Q15 | Hard reload Home khi switch On: chip Review không có trong filter của Recent Alerts cho tới khi user đã vào Action Alerts (hoặc trang tải setting). Đây có phải lỗi tải cấu hình? | S6, 154838 | BA | OBSERVED 1248 (P37), DEFECT CANDIDATE DC-2 |
| Q16 | Label dài làm chip trạng thái ở tiêu đề Alert Detail bị cắt (128 px, chữ 179 px) và card Action Alerts cắt khi mở Filter: có cần tooltip hoặc giới hạn độ dài? | S3, S5, X1 | BA / Figma | OBSERVED 1248 (P32, P30) |
| Q17 | Smart Search không trả bản ghi alert nào (tìm theo tên, trigger, label). Đây là phạm vi mong muốn (chỉ trang và lệnh) hay thiếu? Bug 154839 nhắc Smart Search hiện alert Review | S12 | BA | OBSERVED 1248 (P40) |

### 6b. Danh sách gửi BA đã chốt (2026-12-01, đánh số Q-0xx theo workbook TC-ALSET; đối chiếu với Q1-Q17 ở trên)
Q-001 = Q1 · Q-002 = Q2 · Q-003 = Q3 · Q-004 = Q4 (cập nhật: Off thì alert Review giữ status nhưng không mở được, redirect về Profile không có thông báo; hỏi thêm role có giữ quyền khi bật lại; role editor khi Off chưa mở) · Q-005 = Q5 · Q-006 = Q6 · Q-007 = Q7 · Q-008 = Q8 · Q-010 = Q10 · Q-011 = Q11 · Q-012 = Q12 · Q-013 = Q13 · Q-014 = Q14 · Q-015 = Q15 · Q-016 = Q16 · Q-017 = Q17 · Q-009 = Q9 (OUT OF SCOPE, không tạo case).
Câu bổ sung vòng probe mới:
| ID | Câu hỏi | Tình trạng |
|---|---|---|
| Q-018 | Click All Statuses có bỏ toàn bộ lựa chọn status card không? | **OBSERVED 1248 (P59)**: các card status chọn được nhiều cái cùng lúc (Unassigned + Assigned cùng sáng); click All Statuses bỏ chọn hết và chỉ All sáng. Hành vi này khớp mục tiêu bug 154846; BA chỉ cần xác nhận đây là thiết kế |
| Q-019 | Resolution Message chỉ có khoảng trắng có được phép Submit không? | OBSERVED 1248 (P54): Submit enabled với "   " (không bấm Submit) |
| Q-020 | Giờ trong Rule Title/Message của alert ghi theo múi giờ thiết bị (UTC-4) còn cột Date and Time theo workspace (EST, file export cũng EST): có phải thiết kế chủ đích không? | **Đã sửa câu hỏi**: bản nháp "file EST, UI UTC-4" sai vì UTC-4 nằm trong text của Rule Title/Message, không phải cột Date and Time. Chưa đối chiếu từng ô Date and Time giữa UI và file cho cùng alert |
| Q-021 | (Đề xuất: đồng bộ giữa nhiều tab) | **BỎ**: dựa trên việc click ở tab nền không đổi switch (P58), đó là giới hạn của công cụ, không phải hành vi app. Concurrency đã có Q-013 |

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

Hai dòng bắt buộc (skill 2026-12-01):
- **Surfaces found by bundle scan vs probed:** bundle quét 1391 chunk, 12 chunk consumer. Đã probe: Settings panel, Alert Center Action Alerts (card, cột, Filters), Alert Detail (toolbar, chip, History), Home Recent Alerts, Security Roles (editor và dòng tóm tắt), Project > Alerts > Action Alerts, Activity panel, Smart Search, Audit Logs. Chưa probe: Export (tải file, cần go-ahead), Project Overview widget icon, Info Alerts, Insights & KPIs, Interactive Dashboards widget Alerts (cả ba có chunk consumer), email/SMS/push.
- **Saved-then-setting-changed probed per surface (A, B, shared-code C):** A = "Statut de l'examen", B = "AI_QA_TEST_REVIEW_B", C = Off (setting làm mất status). Surface đã kiểm: card, cột Status, chip + History của alert, Home chip, Security Role editor (Off chưa mở editor), count All. Surface chưa kiểm khi B/C: Project Alerts card, Export, Dashboards, Info/Insights.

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
| K. Kênh khác | TC-058 email/SMS/push chứa status? (Q10); TC-059 Dashboards Alerts widget (Q11); TC-060 Audit Log khi Save: một dòng Edit Record mỗi field đổi (Q8, đã quan sát); ~~TC-061 ngôn ngữ~~ và ~~TC-062 loại workspace khác~~ **OUT OF SCOPE (rule 2026-12-01), không viết**; TC-063 label dài vs layout (X1, Q16) | S15-S17 | Manual/NEEDS CLARIFICATION | Low-Medium |
| L. Save rồi đổi setting (vòng 3) | TC-064 đổi label sau khi có alert Review: card, cột Status, chip Detail, History, Home chip theo label mới; TC-065 Off: alert Review ẩn khỏi list và count All, On khôi phục (không mất status); TC-066 Off rồi On giữ label cũ; TC-067 audit: Save label, Save switch, Save cả hai cho 1, 1, 2 dòng Edit Record; TC-068 Security Role editor: Unassigned và Assigned tick + disabled, status thêm tick được, Save role giữ lựa chọn (154854); TC-069 Project > Alerts > Action Alerts: card có label, tổng khớp; TC-070 bộ lọc Home lưu qua reload và hành vi khi Off (DC-1, Q14); TC-071 hard reload Home: chip Review có mặt (DC-2, Q15); TC-072 chip Detail và card với label dài (Q16); TC-073 Smart Search không trả bản ghi alert (Q17, NEEDS CLARIFICATION); TC-074 Activity panel không chứa dòng status thêm | R12, R13, R16, S3-S7, S9, S11, S12, S17 | Manual (Save thật, khôi phục, đọc lại) | High |

**Defect candidates (chưa xác nhận BA, chưa file bug, đọc lại ADO live trước khi file; các bug liên quan đều Closed theo index):**
- DC-1: Home > Recent Alerts giữ bộ lọc Status = Review sau reload; khi switch Off chip biến mất nhưng bộ lọc vẫn áp và Home vẫn hiện alert Review (liên quan 154839, 154838).
- DC-2: Hard reload Home (switch On, label đã đặt) làm filter Recent Alerts thiếu chip Review cho tới khi mở Action Alerts (liên quan 154838).
- DC-3 (từ vòng 2, vẫn mở): Status Label chấp nhận "   " (khoảng trắng) và 300 ký tự (Q2).
- DC-4 (vòng 3c): Interactive Dashboards > widget Alerts (Actions) vẫn liệt kê alert Review khi switch Off, trong khi Action Alerts list và count All ẩn alert đó (liên quan 154839, 154890; cần BA xác nhận).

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

## Phụ lục P3 — Probe vòng 3 (2026-12-01, build 5.0.0.1248, QA URL): bundle scan, surface scan, save rồi đổi setting
Môi trường: https://qaweb360plus.360awareqa.com/ , build 5.0.0.1248 (Avatar > About). Giá trị gốc đọc lại: switch On, label "Statut de l'examen". **Đã đổi và khôi phục** (3 Save 22:16, 22:18, 22:19 giờ trang, đọc lại sau reload: On, "Statut de l'examen"); xem `Workspace\Test_Data_Ledger.md`. Không tạo record, không gửi gì, không tải file. Alert Review Nov 30 (SV Check-in) chỉ đọc.

| ID | Quan sát | Anchor |
|---|---|---|
| P29 | Action Alerts (Month, Nov 2026): card All 90, Unassigned 80, Assigned 7, "Statut de l'examen" 1, Resolved 2 (tổng khớp). Range All: 4870 = 3863 + 656 + 36 + 315. Chọn card Review lọc đúng 1 dòng, cột Status hiện chip amber "Statut de l'examen" | S3, S4 |
| P30 | Filters panel của Action Alerts chỉ có Device Select, Rule Name Select, Rule Title Select, không có bộ lọc Status. Khi panel mở, card đổi thành "Statut de l'exa…" (cắt) | S4, X1, Q16 |
| P31 | Date range chọn "All" không được nhớ: vào lại Action Alerts là Month | S4 |
| P32 | Alert Detail (Review): toolbar Add Comment, Resolve Alert, Person Details, More; chip trạng thái tiêu đề scrollWidth 179 > clientWidth 128 (cắt); không có "Resolution Message" dưới tiêu đề; tab Details, Task List, Comments, History, Device Log | S5 |
| P33 | Security Roles > "Vu Action Alert - Review": dòng "Action Alert" = dropdown nhiều chọn, Unassigned và Assigned tick + disabled, "Statut de l'examen" tick, Resolved không tick; tùy chọn trên dropdown "Report - Chat" là All/Custom/None (đã mở nhầm, Escape, không đổi) | S7 |
| P34 | **Save label B**: card, cột Status, chip Detail, dòng History của chính alert đều đổi sang "AI_QA_TEST_REVIEW_B"; dòng History cũ cũng theo label mới | S3-S5b, Q5 |
| P35 | Home > Recent Alerts > Filter: nhóm Status có chip "Statut de l'examen"; chọn chip: widget chỉ hiện alert cũ (Sep 8, Jul 5, Jul 3, Jul 2…) và **bộ lọc được giữ qua reload** (đọc lại sau reload: vẫn lọc Review) | S6 |
| P36 | **Off + Save**: Action Alerts chỉ còn 4 card, All 89 (alert Review không đếm, không liệt kê); Home: **không còn chip nhưng widget vẫn lọc Review** (sau reload cũng vậy); deep link vào trang alert trả về trang user. **On + label gốc + Save**: card Review 1, All 90 | S3, S6, Q4, Q14 |
| P37 | Hard reload Home (switch On, label gốc, không chọn gì): filter Recent Alerts **thiếu chip Review** (Info Alerts, Action Alerts, Unassigned, Assigned, Resolved…); vào Action Alerts rồi về Home bằng menu: chip "Statut de l'examen" xuất hiện | S6, Q15 |
| P38 | Project > Alerts > Action Alerts (project "00 Vu Web Plus Project 02/03/23 &"): All 477, Unassigned 396, Assigned 61, "Statut de l'examen" 6, Resolved 14 (tổng khớp); "1 filter applied"; 2 icon tải | S9 |
| P39 | Activity (chuông): "Download available" ×21, phản hồi Broadcast, SOS Action Alert Nov 23, Note Submitted; không có dòng nào chứa label status; alert Review Nov 30 không có | S11 |
| P40 | Smart Search: kết quả chỉ gồm Recently Visited (trang) và Site Navigation (lệnh), không có bản ghi alert; tìm "Check-in Action Alert", "SOS", "Statut", "Alert": không có bản ghi alert. Từ Projects và từ Alert Center cùng kết quả | S12, Q17 |
| P41 | Audit Logs (Reports > Audit Logs > Record Management, tìm "Edit Record"): 10:16 PM "Status Label *: Statut de l'examen => AI_QA_TEST_REVIEW_B"; 10:18 PM "Add an additional status for action alerts: true => false"; 10:19 PM "…: false => true" và "Status Label *: AI_QA_TEST_REVIEW_B => Statut de l'examen"; Entity Type Settings, Entity Name Alerts; cột IP và session có trong log (không ghi lại ở đây) | S17, Q8 |
| P42 | Bundle scan: 1391 chunk, 12 chunk consumer (S21). Giá trị mặc định rỗng trong config service; Alert Center khởi tạo nhãn mặc định từ khóa i18n `alerts.widgetActionAlert.review` khi chưa có label | S21, Q1 |

## Knowledge delta bổ sung (vòng 3)
- NEW: label hiển thị theo setting hiện tại ở History, card, cột, chip (không lưu tên cũ); Off ẩn alert Review khỏi list và count All, On khôi phục; Save tạo `Edit Record` mỗi field đổi (Audit); Home Recent Alerts lưu bộ lọc Status qua reload và giữ bộ lọc Review khi Off; hard reload Home thiếu chip Review; Smart Search không trả bản ghi alert; Filters panel Action Alerts không có Status; editor quyền: Unassigned và Assigned disabled; bundle consumer list; panel có data-testid `workspace-settings-general-alerts-panel`.
- CONFIRMS: Save 2 field (vòng 2) khớp 2 dòng audit; card, Security Roles dùng label (P29, P33); Off bỏ status thêm khỏi Security Roles và card.
- DIFFERS: vòng 1 ghi panel "không có testid" → SUPERSEDED 2026-12-01 bởi testid `workspace-settings-general-alerts-panel` (U1).

## Phụ lục P4 — Probe vòng 3b (2026-12-01, build 5.0.0.1248): Export, Info Alerts, Insights, Dashboards
Môi trường: QA URL, user cho phép tải file Export. Setting dùng chung **không đổi** (Include Header On, Custom Text "Testing", 5 toggle On: đọc ở Settings > Customize > Reports > Exports, không sửa). File tải về (`action-alerts.xlsx`, `action-alerts.csv`) đã **xóa** cùng bản copy sau khi đọc; không sao chép nội dung dòng dữ liệu vào pack (chỉ cột và giá trị Status).

| ID | Quan sát | Anchor |
|---|---|---|
| P43 | Export Action Alerts, lọc card Review (Month, 1 dòng): Excel và CSV, cột Status = "Statut de l'examen"; 27 cột đúng thứ tự: Status, Trigger Condition, Rule Name, Rule Title, Rule SubTitle, Date and Time, Assignee, Device, Speed, Address, Latitude, Longitude, MGRS, Altitude, Heading, Accuracy, Last Fix, Device Status, Recipient Emails, Message, Day, Recipient Names, Recipient Mobile Numbers, Boundary Shape, Trigger, Boundary Coordinates, Boundary Radius. Header block Excel: Testing / Workspace Name: QA web 360plus / Report/List Name: Action Alert List / Date Range: 2026/11/01 12:00 AM - 2026/11/30 11:59 PM / Export Date/Time: 2026/11/30 10:28 PM. CSV UTF-8, hàng 1 là tiêu đề cột. Cột Date and Time: file EST, UI ghi UTC-4 | S8, Q5 |
| P44 | Info Alerts 167 (card theo trigger), Info Alert Detail OK; Insights & KPIs: Info 167, Action 90 (= All của Action Alerts), không có status | S13 |
| P45 | Dashboards list 126; dashboard "SV1" widget Alerts: tab Actions > Filter có chip Status "Statut de l'examen" giữa Assigned và Resolved; đã trả widget về tab Info | S16 |

## Knowledge delta bổ sung (vòng 3b)
- NEW: Export Action Alerts dùng label tùy chỉnh ở Status (Excel + CSV, bug 161930 không tái hiện trên 1248); Insights Action Alerts đếm cả alert Review; Dashboards Alerts widget (Actions) có chip Status theo label.
- DIFFERS (khác `Excel_Export_Header.md` ghi trên build 907): Date Range header nay in theo định dạng workspace `yyyy/MM/dd hh:mm AM/PM` và Month kết thúc 11:59 PM (note cũ: `dd/MM/yyyy HH:mm`, 22:59); CSV Action Alerts là UTF-8. Note cũ giữ nguyên, đánh dấu SUPERSEDED trong note.

## Phụ lục P5 — Probe vòng 3c (2026-12-01, build 5.0.0.1248): dashboard riêng và widget Alerts
Tạo dashboard `AI_QA_TEST_ALERTS_WIDGET_20261201` (New Dashboard: Details, Layout Interactive Dashboard, Access Personal; Edit Mode: 1 Column, thêm widget Alerts, Save). **Đã xóa** sau probe (Dashboards list 126 → 127 → 126). Setting: Off Save 22:34:35, On Save ~22:36 (giá trị gốc), đọc lại sau reload: On, "Statut de l'examen".

| ID | Quan sát | Anchor |
|---|---|---|
| P46 | Dashboard mới chỉ có filter Time (Last 30 Minutes) và widget Alerts (tab Info, Actions, Filter). Time có Last 30 Minutes, 1 Hour, 4 Hours, 12 Hours, 24 Hours, Today, Yesterday, 7 Days, Custom | S16 |
| P47 | On, Actions, Last 7 Days: widget liệt kê alert gồm Check-in 02:07 AM (UTC-4) amber; chọn chip "Statut de l'examen" ở Filter: còn đúng 1 alert đó | S16, Q11 |
| P48 | Off + Save: chip Status của widget = Unassigned, Assigned, Resolved; widget (cuộn đủ 9 mục) vẫn có Check-in 02:07 AM với icon amber "Today at 1:07 AM"; rời dashboard rồi quay lại: Time về Last 30 Minutes, tab Info (bộ lọc không lưu) | S16, DC-4 |

## Knowledge delta bổ sung (vòng 3c)
- NEW: widget Alerts của Interactive Dashboards hiển thị alert Review và lọc theo label khi On; khi Off vẫn hiển thị alert Review (không nhất quán với Action Alerts list); bộ lọc widget không được nhớ.

## Phụ lục P6 — Probe vòng 3d (2026-12-01, build 5.0.0.1248): Project Overview và Info Alerts khi Off
Một chu kỳ Off/On: Save Off ~22:39, Save On (label không đổi) ~22:41, đọc lại sau reload: On, "Statut de l'examen". Xem ledger. Không tạo/xóa record.

| ID | Quan sát | Anchor |
|---|---|---|
| P49 | **Info Alerts (Alert Center), Off**: Nov 2026 = 167 (bằng khi On), card theo trigger như cũ, danh sách giống; Info Alert Detail tải được, breadcrumb "Alert Center > Info Alerts > Missed Check-in Alert", chip "Info Alert", toolbar Add Comment / Person Details / Quick Actions, tab Comments, History, Device Log, không có text status: **không khác khi On** | S13, R11 |
| P50 | **Project > Alerts > Info Alerts, Off** (project "00 Vu Web Plus Project 02/03/23 &"): 4619 mục; On cũng 4619: không đổi | S9, S13 |
| P51 | **Project > Alerts > Action Alerts, Off**: card Review biến mất, All 471 = 396 + 61 + 14 (alert Review không đếm, không liệt kê). On: All 477 = 396 + 61 + 6 + 14 (đọc lại sau khôi phục) | S9, Q4 |
| P52 | **Project > Overview**: widget Info Alerts và Action Alerts ghi "Info alerts / Action alerts you are a recipient of will appear here"; ở 3 project đã mở (00 Vu Web Plus Project, SV Project 4.7; On và Off) hiện "No info alerts / No action alerts" vì tài khoản probe không phải recipient. Alert Review Nov 30 có recipient SV - WPA roles, nên **icon màu của widget không xem được bằng tài khoản này**. NOT PROBED: cần user là recipient (đăng nhập tài khoản đó, user tự làm) hoặc tạo alert mà tài khoản probe là recipient | S10 |
| P53 | Project 4.7 (Action Alerts, On): All 57 = 50 + 7 + 0 + 0, card Review có mặt với count 0 (project không có alert Review) | S9 |

## Knowledge delta bổ sung (vòng 3d)
- NEW: Info Alerts (Alert Center, Project, Detail) không bị ảnh hưởng bởi switch; Project > Action Alerts ẩn alert Review khi Off (count All giảm 477 → 471); widget Overview của project theo recipient nên cần tài khoản recipient để thấy alert Review.

## Phụ lục P7 — Probe vòng 3e (2026-12-01, build 5.0.0.1248): Submit "Ready for", Resolve alert Review, Off
Dữ liệu thật đổi trên alert test do QA tạo trước đó: `Note Submitted ... AI_QA_TEST_20261025_R2_STANDARD_B` (ID trang alert 37502503, 1 trong 8 alert `AI_QA_TEST` ở status Assigned). **Trạng thái cuối: Resolved, không hoàn tác được** (Assigned → Review → Resolved). Alert Review Nov 30 của người khác không đụng tới.

| ID | Quan sát | Anchor |
|---|---|---|
| P54 | **Submit "Ready for"** (On, alert Assigned): nút edit-note trên toolbar mở dialog "Ready for Statut de l'examen" với "Resolution Message*"; **chỉ khoảng trắng "   " làm Submit enabled** (không bấm), text thật thì enabled. Submit: snackbar "Ready for Statut de l'examen"; chip chuyển "Statut de l'…" (cắt); toolbar còn Add Comment, Resolve, More (nút Ready for biến mất); **ở lại trang Detail** (không về list; role có đủ status); không có dòng "Resolution Message" dưới tiêu đề (R17 khớp). Resolution Message lưu thành comment của "Vu Nguyen Testing' User 23" (tab Comments) và dòng History "<user> Statut de l'examen Action Alert <ngày giờ> <message>" | S5, S5b, R5, R17 |
| P55 | Sau Submit, Action Alerts (All range) tìm theo asset: 1 dòng, Status "Statut de l'examen"; card Review = 1 trong kết quả lọc | S3, S4 |
| P56 | **Off (Save 23:31) rồi mở lại alert đang Review bằng điều hướng trong app (Back về /alerts/<id>)**: không mở được detail, **bị chuyển thẳng về trang Profile của user (Manage > Users), không có thông báo**. Cùng alert, khi On thì mở được. Vì vậy **không thể Resolve alert Review khi Off bằng UI**; alert chỉ hiện lại sau khi bật On (Q4: alert giữ status Review, bị chặn truy cập khi Off, không mất dữ liệu). Bấm Resolve qua trang cũ đã mở trước khi Off: không thử (trang không giữ được sau khi đổi setting) | Q4, L6, R12 |
| P57 | **Resolve từ Review (On, Save On 23:32 trước đó)**: nút Resolve Alert mở dialog "Resolve" với "Resolution Message*"; Submit → chip "Resolved" xanh, **dòng "Resolution Message: <text>" hiện dưới tiêu đề** (khác Review), toolbar chỉ còn Add Comment và More; ở lại trang Detail | S5, R8, R17 |
| P58 | Thử bật Off từ tab thứ hai: click không đổi switch (tab nền, đọc lại vẫn On, không có Save/audit); làm lại ở tab chính thì Off lưu đúng | quy trình |

## Knowledge delta bổ sung (vòng 3e)
- NEW: Submit "Ready for" lưu Resolution Message thành comment + dòng History, ở lại Detail; chỉ khoảng trắng đủ để bật Submit (cần BA, liên quan Q2); khi Off, alert đang Review không mở được (redirect về Profile, không có thông báo) nên không resolve được; Resolve từ Review hiện "Resolution Message" dưới tiêu đề.

## Phụ lục P8 — Đồng bộ danh sách BA và probe All Statuses (2026-12-01, build 5.0.0.1248)
Chỉ đọc (không Save, không đổi dữ liệu). Thời điểm probe trang đã sang tháng Dec 2026 nên count = 0, nhưng hành vi chọn card không phụ thuộc count.

| ID | Quan sát | Anchor |
|---|---|---|
| P59 | Action Alerts: chọn card Unassigned rồi Assigned: **cả hai cùng sáng (chọn nhiều)**; click All Statuses: Unassigned và Assigned bỏ chọn, chỉ All sáng | Q-018, 154846 |
| P60 | Hiệu chỉnh P58: dòng "click ở tab nền không đổi switch" là giới hạn công cụ (tab không active), không dùng làm quan sát về app; câu Q-021 đã bỏ. Hiệu chỉnh Q-020: UTC-4 là giờ thiết bị trong text Rule Title/Message | Q-020, Q-021 |

## Knowledge delta bổ sung (vòng 3f)
- NEW: card status Action Alerts là multi-select và All Statuses reset toàn bộ.
- Hiệu chỉnh: bỏ P58 khỏi danh sách quan sát về app; Q-020 viết lại (6b).

## Phụ lục P9 — Đồng bộ workbook Rev3 (2026-12-01)
Không probe thêm. Quan sát P61 lấy từ vòng 3e (đã làm nhưng chưa ghi) và dùng làm anchor cho Q-022.

| ID | Quan sát | Anchor |
|---|---|---|
| P61 | Home > Recent Alerts với filter "Statut de l'examen" (On) không liệt kê alert Review Check-in Nov 30 (P35) và **cũng không liệt kê alert AI_QA_TEST vừa chuyển sang Review ở vòng 3e** (danh sách vẫn bắt đầu từ Sep 8, Jul 5…). Activity panel cũng không có alert Review (P39). Phạm vi alert mà Home Recent Alerts và Activity liệt kê chưa rõ (theo recipient hay theo cách khác) | S6, S11, Q-022 |

Câu hỏi mới của vòng này (bổ sung mục 6b):
| ID | Câu hỏi | Tình trạng |
|---|---|---|
| Q-022 | Home Recent Alerts và Activity liệt kê những alert nào (theo recipient, theo project, theo thời gian)? Alert Review không xuất hiện kể cả khi switch On, nên "ẩn khi Off" (bug 154839/154890) không kiểm được | OPEN (P35, P39, P61) |
| Q-023 | Expected chính xác của các bug role 154995, 154820, 154845, 154956, 155017, 155138, 154944: pack chỉ có tiêu đề bug | OPEN: đọc text Expected trong ADO trước khi viết case |
| Q-024 | Rule option (Auto-assignee, Task List, Alert section) có đổi hành vi khi alert ở status thêm không? (bundle scan không thấy chunk Rule nào dùng setting) | OPEN |

Workbook: `Reports\SpecPacks\GPT\V3.5\ALSET\Alerts_Settings_Test_Cases_TC-ALSET_Rev3.xlsx` (94 case = 83 sửa theo review + 11 case mới 084-094), review `ALSET_TC_Review_20261201.md`.
