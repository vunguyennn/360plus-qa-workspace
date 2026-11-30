# Spec Pack: Workspace Settings > General > Naming Convention

> Template v2. Không ghi mật khẩu, token, cookie, response link.

| Field | Value |
|---|---|
| Owner | Claude (QA) |
| Reviewer | Vu Nguyen |
| Date | 2026-11-30 |
| Build (Avatar > About) | 5.0.0.1240 (QA, đọc lúc bắt đầu; ghi trong `Workspace\QA_Build_Version.md`). v40/v41 cùng ngày đã ghi 1240 trong log |
| Environment | QA https://qaweb360plus.360awareqa.com/ (chỉ đọc + đổi cục bộ rồi Cancel), workspace mới https://vublankv41.360awareqa.com/ (chỉ đọc, mặc định nhà máy), workspace trống https://vublankv40.360awareqa.com/ (5 lần Save thật, đã khôi phục và đọc lại) |
| Account / role used | "Vu Nguyen Testing User 23" (Audit ghi username tài khoản QA mặc định) |
| Related ADO items | Story 134351, 134354, 139874; Task 134352, 134353, 139875, 140386, 134357, 134359, 160002, 162659; Bug 134386, 134389, 134390, 134394, 134401, 134442, 134470, 134538 (New), 140955, 141014, 141022, 141060, 141064, 141135, 141176, 141228, 141344, 141345, 141382, 141624, 141787, 141789, 142463, 142919, 148315, 151835, 152134, 153301, 157134, 158103, 161534, 163670; ADO Test Case 140356-140359 (Design) |
| Status | Draft vòng 1, chờ Vu Nguyen review. NOT PROBED: các bề mặt tiêu thụ (Create/Edit device, Map Elements, Move dialog trên build 1240, Reports), role hạn chế, workspace Track/Collect/AFP/Protect |
| Suggested ID prefix | TC-NAMCONV- |
| Attached files | `Reports\SpecPacks\Evidence_NamingConv_20261130\B12_v40_DefaultDeviceNaming_empty_after_IMEI_part3.jpg` |

Tag: `[UI 1240]` đã thấy · `[UI 1224]` thấy ở build cũ (pack Devices) · `[REQ ADO nnn]` có trong ADO · `[GUESS]` suy đoán cần BA.
Trạng thái bug lấy từ index ADO lần sync gần nhất (đều Closed, trừ 134538 New); **đọc lại live trước khi loại trừ hoặc báo bug**.

## 0. Scope
- Panel **Naming Convention** trong Settings > General: 3 switch (Require Unique Device Names, Rename Device When Moved, Require Unique Map Element Names), 3 select Default Name Part 1-3, ô chỉ đọc Default Device Naming, Save/Cancel.
- Các nơi dùng setting: kiểm tra tên trùng khi tạo/sửa device (mọi loại) và map element (mọi loại), tên mặc định ở Move Device, Audit Record Management, phụ thuộc Portal Targets và Settings > Devices (Fixed Asset ID).
- Workspace types: Plus, Protect, Track, Collect, AFP [REQ ADO 139874]; SRA "will check" [REQ ADO 134351]; QASRA không có panel này [UI 1224, pack Devices B63].
- Ngoài phạm vi vòng này: Emitter/Receiver (user đã loại khỏi pack Devices), REST API.

## 1. Requirement baseline
| ID | Statement | Source | Tag |
|---|---|---|---|
| R1 | Cho phép dùng lại tên device ở project/subsite khác (target quay lại sau nhiều năm). Ràng buộc tên duy nhất cũ làm lộ thông tin (gõ tên để dò). | Story 134351 | [REQ ADO 134351] |
| R2 | Switch "Require Unique Device Names", mặc định **On**; kiểm soát tên device có phải duy nhất khi tạo hoặc sửa. Áp dụng cho mọi loại device (On: duy nhất trên mọi loại; Off: được trùng). | Task 134352 + comment 2023-06-15 | [REQ ADO 134352] |
| R3 | Switch "Require Unique Map Element Names", mặc định **On**; áp dụng mọi loại map element. Off: có thể đặt Geofence và POI cùng tên "White House". | Task 134353 | [REQ ADO 134353] |
| R4 | Comment 2023-06-14: "check for uniqueness across all Device and Map Element Types". Áp dụng cả Collect workspace. | Task 134353, Story 134354 | [REQ ADO 134353] |
| R5 | Switch "Rename Device when Moved", mặc định **Off**, đặt dưới Require Unique Device Names. Khi Off người dùng vẫn sửa tên tay khi Move. | Task 139875 | [REQ ADO 139875] |
| R6 | Help popup "?" bên phải switch Rename: "Specify up to three fields to be included in the default name of the device." | Task 139875 | [REQ ADO 139875] |
| R7 | Default Name Part 1, 2, 3: single select; lựa chọn Not Used, Device ID (đổi thành Fixed Asset ID theo bug 141135), IMEI/Serial, Model, Project/Subsite, [Target ID] (= Target Name trong Portal); mặc định Not Used. Part 1 chỉ hiện khi Rename On; Part 2 chỉ hiện khi Part 1 khác Not Used; Part 3 tương tự theo Part 2 (dossier cắt giữa mô tả Part 3). | Task 139875, Bug 141135, 141787, 141789 | [REQ ADO 139875] |
| R8 | Lựa chọn Target chỉ có khi Portal bật Targets; tắt Targets thì ẩn Target ID và Fixed Asset ID khỏi lựa chọn và khỏi Default Device Naming. | Bug 141014, 141022, 141176, 142463 | [REQ ADO 142463] |
| R9 | Mọi thay đổi switch phải ghi Audit log. | Bug 134389, 134390, 141344, 151835 | [REQ ADO 151835] |
| R10 | Workspace cũ: Rename Device When Moved mặc định Off. | Bug 141060 | [REQ ADO 141060] |
| R11 | Panel phải dịch (không hiện chuỗi chưa dịch). | Bug 141382 | [REQ ADO 141382] |
| R12 | Default Device Naming phản ánh đúng các Part đã chọn, kể cả Fixed Asset ID và Target Name. | Bug 157134 | [REQ ADO 157134] |
| R13 | Move Device: Device Name dùng quy ước (vd `[Target Name]_[Fixed Asset ID]`), lấy giá trị Fixed Asset ID/Target của device. | Bug 161534, Task 162659 | [REQ ADO 161534] |
| R14 | Save phải thành công khi tắt cả hai switch Unique (lỗi cũ trên workspace mới và gov.us). | Bug 152134, 158103 | [REQ ADO 158103] |
| R15 | Rename Off: Move Device hiện tên mặc định là tên device hiện tại; đổi target không làm đổi tên. | Bug 142919, 148315 | [REQ ADO 148315] |
| R16 | Unique On phải chặn trùng ở mọi nơi sửa tên: Map Elements Create/Edit (134386), Route/Overlay Edit Name (134394), device Setup Edit Name (134442, 134538), Move > Device Name (141228, 141345). Unique Off phải cho trùng: device Setup (134401), Emitter/Receiver (153301), Route Name (163670). | Các bug nêu | [REQ ADO 163670] |

## 2. UI inventory
| ID | Control (label) | Type | data-testid (tiền tố `workspace-settings-general-naming-convention-`) | Default state | Visible / Enabled when | Tag |
|---|---|---|---|---|---|---|
| U1 | Panel "Naming Convention" + mô tả "Define naming conventions and uniqueness rules", icon # | mat-expansion-panel | `workspace-settings-general-naming-convention-panel` | Đóng khi vào trang; thứ 6/9 (Alerts, Date & Time, Devices, Encryption Key, Media Player, **Naming Convention**, Phone Numbers, SMS, Units of Measure) | Luôn (Plus); không có trên QASRA | [UI 1240] |
| U2 | Form | form | `form` | — | Khi panel mở; lúc đang tải có `loading` + `progress-bar` | [UI 1240] |
| U3 | Require Unique Device Names | mat-slide-toggle | `devices-toggle` | Nhà máy On (v41 mới); QA On; v40 On | Luôn | [UI 1240] |
| U4 | Rename Device When Moved + icon "?" (popover khi hover) | mat-slide-toggle + mat-icon `mat:help` | `rename-toggle` | Nhà máy **Off** (v41); QA On (giá trị team) | Luôn | [UI 1240] |
| U5 | Popover "Specify up to three fields to be included in the default name of the device." | popover hover | — | Ẩn | Hover "?" | [UI 1240] |
| U6 | Default Name Part 1 | mat-select | `part1-select` | Khi bật Rename lần đầu (v41, v40): **Not Used**. QA: Project/Subsite | Rename On | [UI 1240] |
| U7 | Default Name Part 2 | mat-select | `part2-select` | QA: Model | Rename On và Part 1 ≠ Not Used | [UI 1240] |
| U8 | Default Name Part 3 | mat-select | `part3-select` | QA: Not Used | Rename On và Part 2 ≠ Not Used | [UI 1240] |
| U9 | Default Device Naming | input disabled (chỉ đọc), không maxlength | `default-naming-input` | QA `Project/Subsite_Model` | Rename On và Part 1 ≠ Not Used | [UI 1240] |
| U10 | Require Unique Map Element Names | mat-slide-toggle | `map-elements-toggle` | Nhà máy On (v41); QA **Off** (team); v40 On | Luôn | [UI 1240] |
| U11 | Cancel | button | `cancel-button` | Không có trong DOM | Chỉ khi form dirty | [UI 1240] |
| U12 | Save | button | `save-button` | Không có trong DOM | Chỉ khi form dirty; enabled ngay cả khi Rename On + Part 1 Not Used | [UI 1240] |
| U13 | Lựa chọn của Part 1-3 (giống nhau cả 3 Part) | mat-option | — | — | QA (Targets bật): Not Used, Fixed Asset ID, IMEI/Serial, Model, Project/Subsite, **Target Singular** (tên Target do Portal đặt). v40, v41 (không có Targets): chỉ Not Used, IMEI/Serial, Model, Project/Subsite | [UI 1240] |

Chuỗi i18n gốc (`/assets/i18n/settings/general/en.json`, khóa `namingConvention`): "Naming Convention", "Define naming conventions and uniqueness rules", "Require Unique Map Element Names", "Require Unique Device Names", "Rename Device When Moved", cardContent (popover), "Default Name Part 1/2/3", "Default Device Naming", valueDafault: Not Used, Fixed Asset ID, IMEI/Serial, Model, Project/Subsite, **Target ID** (UI thay bằng tên Target của Portal). [UI 1240]

## 2B. Impacted areas
| ID | Surface | Thể hiện / tiêu thụ | Probe status | Bug liên quan | Nhóm TC |
|---|---|---|---|---|---|
| S1 | Settings > General > Naming Convention | Cấu hình | **Đã probe** QA (cục bộ), v41 (đọc), v40 (Save x5) build 1240 | 152134, 158103, 157134, 141060 | A, B, C, D |
| S2 | Audit Logs > Record Management | Edit Record, Entity Type Settings, Entity Name "Naming Convention", một dòng mỗi field | **Đã probe** v40 1240 (11 dòng) | 134389, 134390, 141344, 151835 | E |
| S3 | Manage > Devices > New Device (mọi loại) | Kiểm tra tên trùng theo U3 | NOT PROBED vòng này (cần tạo device; làm ở v40 vòng sau) | 134386, 153301 | F |
| S4 | Device detail > Setup/Overview > Edit Name | Kiểm tra trùng theo U3 | NOT PROBED | 134401, 134442, 134538 (New) | F |
| S5 | Move Device (đơn) > bước Access > Device Name | Tên mặc định theo Part 1-3 khi U4 On; tên hiện tại khi Off; kiểm tra trùng | Bằng chứng cũ [UI 1224] pack Devices B60 (`<project>_Smartwatch_<Fixed Asset ID>`); chưa probe lại trên 1240 | 140955, 141228, 141345, 142919, 148315, 161534, 162659 | G |
| S6 | Bulk Move | Không có Device Name (Rename chỉ ở Move đơn) | [UI 1223] pack Devices vòng 7 | — | G |
| S7 | Map Elements Create/Edit (Geofence, POI, Route, Overlay, ...) | Kiểm tra trùng theo U10 | NOT PROBED | 134386, 134394, 163670 | H |
| S8 | Main Map > Control Panel | Hiển thị map element khi trùng tên | NOT PROBED | 134470 | H |
| S9 | Portal Targets (licence) | Có/không lựa chọn Target Singular và Fixed Asset ID | Gián tiếp: QA có, v40/v41 không có [UI 1240] | 141014, 141022, 141176, 142463, 141787 | C |
| S10 | Settings > General > Devices | v41 chỉ có switch "Allow device move without archiving" (không có Require Fixed Asset ID) cùng lúc thiếu Fixed Asset ID trong Part | Quan sát v41 [UI 1240] | 141135 | C |
| S11 | Reports (History, Events, Common Stops) | Tên device mặc định | NOT PROBED | 141064 | G |
| S12 | Workspace types | QASRA không có panel [UI 1224]; Track/Collect/AFP/Protect | NOT PROBED vòng này | — | I |
| S13 | Localization | Chuỗi dịch fr/ar | NOT PROBED | 141382, 141624 | I |
| S14 | Security Roles / người không có quyền Settings | Ai sửa được panel | NOT PROBED | — | I |

## 3. Behavior
| ID | Action | Precondition | Result | Error / empty / loading | Req | Tag |
|---|---|---|---|---|---|---|
| B1 | Mở panel | — | Hiện U3, U4, U10 (+ U6-U9 khi Rename On). Không có Save/Cancel | Panel hiện `loading` + progress bar khi đang tải (v40 lần đầu vài giây) | — | [UI 1240] |
| B2 | Đổi bất kỳ control | — | Save và Cancel xuất hiện trong panel, Save enabled | — | — | [UI 1240] |
| B3 | Đổi rồi đổi lại đúng giá trị cũ | — | Save/Cancel **vẫn hiện** (form không so với gốc) | — | Q5 | [UI 1240] |
| B4 | Rename On → Off | QA (On) | Ẩn Part 1-3 và Default Device Naming. Bật lại On: Part và preview trở lại giá trị trước đó | — | R7 | [UI 1240] |
| B5 | Rename Off → On lần đầu | v41, v40 (chưa từng bật) | Chỉ hiện Part 1 = Not Used; Part 2, 3, preview ẩn; Save enabled | — | R5, R7 | [UI 1240] |
| B6 | Part 1 = Not Used | Part 1 có giá trị | Ẩn Part 2, Part 3 và **cả** Default Device Naming | — | R7 | [UI 1240] |
| B7 | Part 1 Not Used → Model | Trước đó Part 2 = Model | Part 2 hiện lại = **Not Used** (giá trị cũ bị xoá), Part 3 ẩn, preview "Model" | — | Q3 | [UI 1240] |
| B8 | Part 2 = Not Used rồi chọn lại Fixed Asset ID | Trước đó Part 3 = Project/Subsite | Part 3 hiện lại **giữ** Project/Subsite (khác B7) | — | Q3 | [UI 1240] |
| B9 | Chọn cùng một giá trị cho nhiều Part | — | Được: Model, Model, Model → preview `Model_Model_Model`, Save enabled (không lưu thử) | — | Q4 | [UI 1240] |
| B10 | Preview Default Device Naming | — | Ghép nhãn các Part khác Not Used bằng "_" (vd `Model_Fixed Asset ID_Project/Subsite`, `Model_Model_Target Singular`), cập nhật ngay | Không sửa được (disabled) | R12 | [UI 1240] |
| B11 | Cancel | Dirty (2 switch + 3 Part) | Mọi control về giá trị đã lưu, Save/Cancel biến mất | — | — | [UI 1240] |
| B12 | **Save Model, Project/Subsite, IMEI/Serial** | v40 | Lưu được, nhưng ô Default Device Naming **trống** ngay sau Save và sau reload (trước Save preview là `Model_Project/Subsite_IMEI/Serial`). Đổi Part 3 = Not Used + Save: preview `Model_Project/Subsite` hiện lại; IMEI/Serial ở Part 1 một mình: preview `IMEI/Serial` đúng. Ảnh: Evidence B12 | Ứng viên lỗi (R12), chưa thu hẹp: Q8 | R12 | [UI 1240] |
| B13 | Save | Dirty | Thanh loading ~1 s, Save/Cancel biến mất, **không có toast** | — | Q6 | [UI 1240] |
| B14 | Mở panel khác (SMS) khi đang dirty | — | Naming Convention thu lại (accordion), giữ thay đổi chưa lưu, không cảnh báo | — | Q7 | [UI 1240] |
| B15 | Rời trang (Settings > Customize) khi dirty | — | Không có hộp thoại "unsaved changes"; quay lại General thấy giá trị đã lưu (thay đổi mất) | — | Q7 | [UI 1240] |
| B16 | Save Rename On + Part 1 Not Used | v40 | Lưu được; reload: Rename On, chỉ Part 1 Not Used, không preview. Audit 1 dòng | Ảnh hưởng tới Move: Q2 | R5 | [UI 1240] |
| B17 | Save tắt Unique Map Element (On → Off) cùng đổi 3 Part | v40 | Thành công (không lỗi như 152134/158103) | — | R14 | [UI 1240] |
| B18 | Part 3 = Fixed Asset ID + Save, mở Move không archive | QA | Preview `Project/Subsite_Model_Fixed Asset ID`; tên mặc định ở Move = `<project>_Smartwatch_<Fixed Asset ID>` | — | R13 | [UI 1224] |

## 3B. CRUD matrix (setting singleton)
| Thao tác | Cách thực hiện | Kỳ vọng | Probe status |
|---|---|---|---|
| Create + **Save** (bật Rename lần đầu, chọn Part) | Rename Off → On, Part 1 Not Used (B16) rồi Model/Project/Subsite/IMEI (B12) | Reload giữ đúng; Audit 1 dòng mỗi field; Move dùng tên mới | **Đã probe** v40 (Save, reload, Audit). Move: NOT PROBED trên 1240 |
| Read | Reload, mở lại panel, Audit, Move dialog, Create/Edit device, Map Elements | Đúng giá trị đã lưu | Panel + Audit đã probe; các surface S3-S8 NOT PROBED |
| Update + **Save** (từng field) | Đổi Part 3 (B12 → Not Used), Part 1/Part 2 (S4 v40), Unique Map Off | Như trên | **Đã probe** v40 (Part 1, 2, 3, Map Element). Unique Device Off + Save: NOT PROBED (chỉ cục bộ) |
| Delete / disable + **Save** | Rename On → Off; Map Element Off → On (khôi phục) | Ẩn Part; Move dùng tên hiện tại (R15); Part lưu ẩn | **Đã probe** v40 (lần khôi phục, Audit 3 dòng). Giá trị Part khi Off rồi On lại sau reload: Q9 |
| Save thất bại | Tắt cả hai switch Unique cùng Save (152134, 158103); lỗi server | Lưu được / thông báo lỗi | Một phần: v40 Unique Map Off + Save thành công; tắt cả hai cùng lúc NOT PROBED |
| Cancel / rời trang (đối chứng) | B11, B14, B15 | Không lưu | **Đã probe** QA |

## 4. Business logic and rules
| ID | Rule | Roles | Limits / format | Related | Source | Tag |
|---|---|---|---|---|---|---|
| L1 | Phạm vi duy nhất: trên toàn bộ loại device (U3) và toàn bộ loại map element (U10); có so chéo device vs map element không? | Admin Settings | — | S3, S4, S7 | 134352, 134353 comment | [REQ ADO 134353] + Q1 |
| L2 | Phạm vi theo workspace hay theo project/subsite khi U3 On (Story nói muốn dùng lại tên ở project khác) | — | — | S3 | 134351 | [GUESS] Q1 |
| L3 | Tên mặc định = giá trị của Part 1_Part 2_Part 3 (dấu "_"), bỏ Part Not Used | — | Tối đa 3 Part | S5 | 139875, B10, B18 | [UI 1240] |
| L4 | Lựa chọn Target và Fixed Asset ID phụ thuộc Portal Targets (và có thể Require Fixed Asset ID) | — | — | S9, S10 | 142463, 141176 | [REQ ADO 142463] + Q10 |
| L5 | Mỗi Save ghi một dòng Edit Record cho mỗi field đổi: "Field(s) Changed: <Nhãn>: <cũ> => <mới>" (nhãn: Rename Device When Moved On/Off, Require Unique Map Element Names On/Off, Default Name Part N: <giá trị>) | — | — | S2 | 151835 | [UI 1240] |
| L6 | Rename Off không chặn sửa tên tay khi Move | — | — | S5 | 139875 | [REQ ADO 139875] |

## 5. UX / layout
Chưa đo. Pack Encryption Key P21 đo panel Naming Convention cùng x 344-1674 (rộng 1330), header 69 px, padding body 0 16 16 như các panel khác [UI 1238]. Hàng Part 1-3 + preview nằm trên một dòng 4 cột ở 1568 px (ảnh B12). Responsive: NOT TESTED.

## 6. Open questions
| ID | Question | Ảnh hưởng | Asked to / date | Answer |
|---|---|---|---|---|
| Q1 | U3 On: duy nhất trên toàn workspace hay trong project/subsite? So chéo device với map element (comment 2023-06-14) hay riêng từng nhóm? | L1, L2, nhóm F, H | BA, 2026-11-30 | |
| Q2 | Rename On + Part 1 Not Used lưu được (B16): Move dùng tên gì? Có nên chặn Save? | B16, nhóm G | BA | |
| Q3 | Khi một Part về Not Used rồi chọn lại, Part sau có giữ giá trị không? B7 xoá, B8 giữ: hành vi nào đúng? | B7, B8 | BA | |
| Q4 | Có cho chọn trùng giá trị giữa các Part (Model_Model_Model)? | B9 | BA | |
| Q5 | Đổi rồi đổi lại giá trị gốc: Save/Cancel có nên ẩn (form sạch)? | B3 | BA | |
| Q6 | Save thành công có cần toast? (Devices panel cũng không có toast) | B13 | BA | |
| Q7 | Có cần cảnh báo unsaved changes khi rời trang/mở panel khác? | B14, B15 | BA | |
| Q8 | B12: Part 3 = IMEI/Serial (với Model, Project/Subsite) làm preview trống sau Save. Lỗi preview hay dữ liệu lưu sai? Cần thử IMEI/Serial ở Part 2, Part 3 với tổ hợp khác và xem Move dùng tên gì | B12, R12 | QA vòng sau + BA | |
| Q9 | Rename Off rồi On lại sau reload: Part cũ còn không (B4 chỉ thấy cục bộ)? | CRUD Delete | QA vòng sau | |
| Q10 | Fixed Asset ID có trong lựa chọn chỉ khi Portal Targets bật, hay theo Require Fixed Asset ID? (v41 thiếu cả hai) | L4, S9, S10 | BA | |
| Q11 | i18n giữ khóa "Target ID" nhưng UI hiện tên Target của Portal ("Target Singular" trên QA). Đúng theo 141787? | U13 | BA | |
| Q12 | Đổi U3 từ Off sang On khi đã có tên trùng: dữ liệu cũ xử lý thế nào (134538 New)? | Nhóm F | BA | |

## 7. Known bugs / exclusions (index sync gần nhất; đọc lại live trước khi dùng)
| ADO ID | State | Scenario | Exclude? |
|---|---|---|---|
| 134538 | **New** (từ 2023) | U3 On, sửa tên Camera/Sensor kit trùng không báo, vẫn Save | Chỉ đúng kịch bản này, khi được duyệt |
| 157134 | Closed | Default Device Naming không phản ánh Fixed Asset ID, Target | Không; regression (liên quan B12) |
| 161534 / 162659 | Closed | Move không áp Fixed Asset ID / Target Name | Không; regression |
| 152134, 158103 | Closed | Save lỗi khi tắt switch | Không; regression |
| 151835, 141344, 134389, 134390 | Closed | Audit | Không |
| 163670, 153301, 134401 | Closed | Unique Off vẫn chặn trùng (Route, Emitter/Receiver, Setup) | Không |
| Còn lại ở header | Closed | — | Không |

## 8. Coverage checklist
Display ✓ · Default (v41 mới, v40) ✓ · Valid input ✓ · Invalid input (Rename On không Part: B16) ✓ · Boundary: tối đa 3 Part ✓ · Required: Q2 · Permission/role ✗ (S14) · Empty state: n/a · Error state: Save lỗi ✗ · Loading ✓ · Save then reopen ✓ · Cancel ✓ · Effect on other screens: Audit ✓, S3-S8 ✗ · Localization ✗ · Export n/a.

## 9. Test case candidates
| Nhóm | Case | Links | Type | Priority |
|---|---|---|---|---|
| A. Hiển thị & mặc định | 001 Panel, mô tả, thứ tự 9 panel; 002 mặc định workspace mới On/Off/On (R2, R3, R5); 003 popover "?" đúng chữ; 004 Rename On lần đầu: Part 1 Not Used, Part 2/3/preview ẩn | U1-U10, B5 | Auto | High |
| B. Hiện/ẩn | 005 Rename Off ẩn Part + preview; 006 Part 1 Not Used ẩn Part 2, 3, preview; 007 Part 2 Not Used ẩn Part 3; 008 giữ/xoá giá trị Part sau (Q3) | B4, B6-B8 | Auto | Medium |
| C. Lựa chọn & preview | 009 Danh sách lựa chọn khi Targets bật (6) và tắt (4); 010 preview ghép "_" theo thứ tự; 011 chọn trùng (Q4); 012 nhãn Target theo Portal (Q11) | U13, B9, B10, R8 | Auto | Medium |
| D. Save/CRUD | 013 Create: bật Rename + 3 Part + Save + reload; 014 Update từng Part + Save; 015 Unique Device Off + Save + reload; 016 Unique Map Off + Save; 017 tắt cả hai Unique cùng Save (R14); 018 Delete: Rename Off + Save, On lại sau reload (Q9); 019 Save Rename On + Part 1 Not Used (Q2); **020 preview sau Save với IMEI/Serial ở Part 3 (B12, Q8)**; 021 Cancel; 022 đổi rồi đổi lại (Q5); 023 rời trang khi dirty (Q7) | CRUD, B11-B17 | Auto | Critical/High |
| E. Audit | 024 Mỗi field một dòng Edit Record đúng nhãn và cũ => mới; 025 đổi 3 field một Save → 3 dòng | S2, L5 | Auto | High |
| F. Unique device | 026 On: tạo device trùng tên (cùng loại, khác loại) bị chặn; 027 Off: được trùng; 028 Edit Name ở Setup On/Off; 029 bật On khi đã có trùng (Q12, 134538) | S3, S4, R16 | Manual/Auto | High |
| G. Move Device | 030 Rename On: tên mặc định theo 3 Part với Fixed Asset ID, Target, IMEI, Model, Project/Subsite; 031 Rename Off: tên hiện tại, đổi target không đổi tên; 032 sửa tay vẫn được khi Off; 033 tên mặc định trùng khi Unique On; 034 Reports dùng tên mới | S5, S11, R13, R15 | Manual | High |
| H. Unique map element | 035 On: Geofence và POI trùng tên bị chặn (Create/Edit, Route, Overlay); 036 Off: cho trùng (163670); 037 Control Panel hiện đủ element trùng tên | S7, S8, R3 | Auto | High |
| I. Phạm vi | 038 workspace Track/Collect/AFP/Protect có panel; SRA không; 039 bản dịch fr/ar; 040 role không quyền Settings | S12-S14 | Manual | Low |

## 10. QA knowledge
| ID | Kind | Content | Source / date |
|---|---|---|---|
| K1 | Risk area | Preview Default Device Naming và tên ở Move là nơi lỗi lặp lại (157134, 161534, 162659 từ khách hàng RCMP, Surete); Save lỗi theo workspace (152134 workspace mới, 158103 gov.us) | ADO |
| K2 | Past defect | Audit thiếu dòng cho switch (151835, 2025) | ADO 151835 |
| K3 | Test data | Device/map element `AI_QA_TEST_NAMCONV_<run>`; tên trùng cố ý `AI_QA_TEST_NAMCONV_DUP` | — |
| K4 | Approved recipient | Không cần gửi | — |
| K5 | Environment | QA giá trị team 2026-11-30: Unique Device On, Rename On, Part Project/Subsite, Model, Not Used, Unique Map Element Off; Portal Targets bật ("Target Singular"). v40/v41 không có Targets: case Fixed Asset ID/Target phải chạy trên QA (khôi phục ngay, ảnh hưởng mọi tester) | Probe 2026-11-30 |
| K6 | Cleanup | Khôi phục bằng Save rồi reload đọc lại (rule settings-probe-restore); Audit không xoá được (RESIDUE) | — |
| K7 | Out of scope | Emitter/Receiver, REST | User 2026-11-27 |

## Appendix P. Probe log (2026-11-30, build 1240)
| ID | Môi trường | Kết quả | Ref |
|---|---|---|---|
| P1 | QA, chỉ đọc | Giá trị: On / On / Off; Part Project/Subsite, Model, Not Used; preview `Project/Subsite_Model` (disabled) | U3-U10 |
| P2 | QA, cục bộ rồi Cancel | B2-B11, B14, B15; đọc lại sau khi rời trang: giá trị không đổi | B |
| P3 | v41 (workspace mới, Targets tắt), chỉ đọc + bật Rename cục bộ rồi Cancel | On / Off / On; Part 1 Not Used khi bật; 4 lựa chọn; Devices panel chỉ có switch Move | A, S10 |
| P4 | v40, Save x5 (02:44-02:47 giờ workspace) | S1 Rename On (Part 1 NU); S2 Model/Project/Subsite/IMEI + Map Off (preview trống, B12); S3 Part 3 NU (preview hiện); S4 Part 1 IMEI, Part 2 NU (preview `IMEI/Serial`); S5 khôi phục Part 1 NU, Rename Off, Map On | CRUD |
| P5 | v40 Audit Record Management | 11 dòng Edit Record "Naming Convention" khớp từng field của 5 lần Save. Cùng lúc có dòng Media Player Ultra Low Latency 02:43-02:45 của phiên khác (không phải probe này) | S2 |
| P6 | v40 sau khôi phục | Reload: On / Off / On; bật Rename cục bộ: Part 1 Not Used; Cancel | RESTORED |

## Knowledge delta
- CONFIRMS: mặc định switch (R2, R3, R5) trên workspace mới; Audit một dòng mỗi field (cùng mẫu Devices B14); lựa chọn Part 6 giá trị trên QA (Devices B44/B60).
- NEW: hiện/ẩn theo Part (B6-B8, preview ẩn khi Part 1 Not Used), chọn trùng được, Save/Cancel chỉ khi dirty và không tự sạch, không có guard unsaved, Save lưu được Rename On không có Part, workspace không Targets chỉ có 4 lựa chọn, ứng viên lỗi B12 (preview trống với IMEI/Serial ở Part 3).
- DIFFERS: không có.
- File: pack này, `knowledge\360Plus_Impacted_Areas_Map.md` (mục Naming Convention), `Workspace\Test_Data_Ledger.md`, `Workspace\QA_Build_Version.md`.
