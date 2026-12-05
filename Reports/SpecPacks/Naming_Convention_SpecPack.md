# Spec Pack: Workspace Settings > General > Naming Convention

### P-NAM-20261204-09 — Main Map Geofence Create duplicate with Unique Off

QA build 5.0.0.1250, 2026-12-04: reread Require Unique Map Element Names Off in Settings. On Main Map, selected Create a rectangular geofence, drew a rectangle and entered `AI_QA_TEST_NAM_1204_GF1`, already held by Geofences 57706–57708. Next was enabled; selected project `AI_QA_TEST_DEVSET_DEST_20261126` in Access and clicked Create. Project > Map Elements showed new Geofence 57709 alongside 57706–57708 with the same name and project after browser reload. All four records are retained per user instruction. Project search was cleared. No naming setting was changed. Observation covers this Main Map Geofence Create path with Unique Off, not other types or Unique On.

### P-NAM-20261204-08 — Project Geofence Create duplicate with Unique Off

QA build 5.0.0.1250, 2026-12-04: with Require Unique Map Element Names Off as previously recorded, opened Project `AI_QA_TEST_DEVSET_20261126` > Map Elements > New Map Element > Geofence, drew a rectangle, entered `AI_QA_TEST_NAM_1204_GF1` and created the Geofence with that project selected in Access. Project > Map Elements listed new Geofence 57708 alongside 57706 and 57707, all with that name and project; all three remained in the list after reload. The three items are retained per user instruction; Project search was restored to empty. This observation is limited to Project Geofence Create with Unique Off; the setting was not changed or reread immediately before this probe and no Unique On behavior is implied.

### P-NAM-20261204-07 — Geofence Edit duplicate with Unique Off

QA build 5.0.0.1250, 2026-12-04: with Require Unique Map Element Names Off, opened Manage > Map Elements > Geofence 57707 > Overview > Geofence Details. Changed Name from `AI_QA_TEST_NAM_1204_GF1` to `AI_QA_TEST_NAM_1204_GF2` and clicked Save, then changed it back to `AI_QA_TEST_NAM_1204_GF1`, the name already held by Geofence 57706, and clicked Save. After browser reload the Overview for 57707 showed `AI_QA_TEST_NAM_1204_GF1`. Both synthetic items are kept per user instruction. This is direct observation for Manage, Geofence Edit and Unique Off; no Unique On result is implied. No shared setting was changed.

### P-NAM-20261204-06 — Manage Geofence duplicate with Unique Off

QA build 5.0.0.1250, 2026-12-04: with Require Unique Map Element Names Off, Manage > Map Elements > New Map Element > Geofence, drew a rectangle and entered `AI_QA_TEST_NAM_1204_GF1`, already used by Geofence 57706. Next and Create were enabled; saved a second Geofence to the same `AI_QA_TEST_DEVSET_DEST_20261126` project. After reloading the list, both Geofence IDs 57706 and 57707 appeared with the identical name and project. Both are retained per QA lead instruction; map-element search restored to empty. Applies to this entry, same-type name and Unique Off. Geofence Unique On exact missing-message scenario is covered by live ADO bug 164126, State New on 2026-12-04, and was not reprobed.

### P-NAM-20261204-05 — three repeated Parts and single Move

QA build 5.0.0.1250, 2026-12-04: saved Rename On with Model / Model / Model; the settings panel displayed `Model_Model_Model` after Save. In a separate already-open Devices tab, the first Move dialog still showed the previous `Project/Subsite_Model`-based name; after reloading that tab, Manage > Devices > Quick Actions > Move Device > without archive displayed `Smartphone_Smartphone_Smartphone`. Selected `AI_QA_TEST_ROUTE_DEFAULTS_20261119` and saved. After reloading the Devices list, Smartphone ID 143662 was Active in that project with the generated name. This is the observed result for this type, entry and no-archive path; BA intent for Q-004 remains open. No conclusion is made about other entry points or archive mode. The representative-type derivation is permitted by the 2026-12-04 QA lead instruction, and derived cases remain Not Run.

Restored original Naming values by Save and verified after reload: Unique Device On, Rename On, Parts Project/Subsite / Model / Not Used, preview `Project/Subsite_Model`, Unique Map Off. Smartphone 143662 remains at the destination with its generated name per user instruction; audit entries remain. Devices search returned to `AI_QA_TEST_NAM20_CAMERA`.

### P-NAM-20261204-01 — duplicate Parts saved and reloaded

QA build 5.0.0.1250, 2026-12-04: with Rename On, Part 1 Project/Subsite and Part 2 Model, changed Part 3 from Not Used to Model. The preview displayed `Project/Subsite_Model_Model`; Save completed, and after reload and reopening the panel all three Parts and the same preview remained. This is an observation, not BA approval of Q-004. Restored Part 3 to Not Used by Save, reloaded and reread the original switches, Parts and preview. Audit entries remain.

### P-NAM-20261204-02 — representative Smartphone and Manage entry

QA build 5.0.0.1250, 2026-12-04: created Smartphone `AI_QA_TEST_NAM_1204_SP1` (ID 143662, Fixed Asset ID `AI_QA_TEST_NAM_1204_FA1`) in `AI_QA_TEST_DEVSET_DEST_20261126`. Manage > Devices > Quick Actions > Move Device offered Move without archiving and Archive. In the no-archive Access step, with Rename On and Parts Project/Subsite / Model / Not Used, Target None, Device Name displayed `AI_QA_TEST_DEVSET_DEST_20261126_Smartphone`. Cancelled Move; no Move or persistence outcome was observed. Smartphone remains Active per the user instruction to keep probe items.

### P-NAM-20261204-03 — Manage Geofence entry

QA build 5.0.0.1250, 2026-12-04: Manage > Map Elements > New Map Element > Geofence opened a map with polygon, rectangle and circle drawing controls. A drawn rectangle opened New Geofence > Details with Name and Marker Color and an Access tab; the form was cancelled. No Geofence was saved, and duplicate validation and persistence were not probed in this action.

Subsequently drew a small rectangle and created `AI_QA_TEST_NAM_1204_GF1` in `AI_QA_TEST_DEVSET_DEST_20261126`. The list displayed Geofence ID 57706, its name and project. It remains available per user instruction. Unique Map Element Names was Off; only a unique-name creation was observed, not duplicate validation. List search was cleared after inspection.

### P-NAM-20261204-04 — Dashboard entry investigation (partial)

QA build 5.0.0.1250, 2026-12-04: opened the existing `Vu Dashboard 1223` and inspected an existing Smartphone widget's Quick Actions. The menu offered Manage Device, which opened an Overview dialog with Device Details. No device values were changed and no Move was attempted. This inspection did not establish the planned Dashboard Device Tracker Move entry or its behavior; Q-029 remains open.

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
| Status | Draft vòng 5 (2026-11-30; vòng 5 v40 1246: R14, Geofence, sửa tên POI, Control Panel. Vòng 4 vòng 4 QA 1243: Q10, Move thật có Target, i18n; chỉ 360 Plus theo user). Trước đó vòng 3 (2026-11-30): vòng 2 probe v40 (Q8, Q2, Q9, Create/Edit device, Move, POI/Route); vòng 3 Fixed Asset ID/Target trên QA build 1243 (B32-B38). Chờ Vu Nguyen review. Đã probe vòng 5: tạo Geofence và kiểm tra trùng, sửa tên POI, Main Map Control Panel (B44-B47); vòng 4: Move thật có Target và Q10 (B39-B41). Còn NOT PROBED: Overlay, sửa tên Geofence/Route, Reports, role hạn chế, hiển thị localization trên UI; workspace Track/Collect/AFP/Protect ngoài phạm vi |
| Suggested ID prefix | TC-NAMCONV- |
| Attached files | `Reports\SpecPacks\Evidence_NamingConv_20261130\`: B12_v40_DefaultDeviceNaming_empty_after_IMEI_part3.jpg, R2_B23_EditName_duplicate_no_message.jpg, R2_POI_duplicate_no_message.png |

Tag: `[UI 1240]` đã thấy · `[UI 1224]` thấy ở build cũ (pack Devices) · `[REQ ADO nnn]` có trong ADO · `[GUESS]` suy đoán cần BA.
Trạng thái bug lấy từ index ADO lần sync gần nhất (đều Closed, trừ 134538 New); **đọc lại live trước khi loại trừ hoặc báo bug**.

## 0. Scope

**2026-12-05 user direction:** Test-case suite covers workspace admin only. Restricted-role/permission cases are out of scope; Q21, Q27 and Q35 remain unanswered, not passed. Removed TC-065, 105–106, 299–300, 959–960 and 1443–1444 from the working suite without renumbering remaining IDs.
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
| S3 | Manage > Devices > New Device (mọi loại) | Kiểm tra tên trùng theo U3 | **Đã probe vòng 2** v40 1240 (Tracker tạo thật, Camera tới bước nhập tên): B22, B23 | 134386, 153301 | F |
| S4 | Device detail > Overview > Device Details > Device Name | Kiểm tra trùng theo U3 | **Đã probe vòng 2** (B24: trùng thì không có câu báo; device đã trùng sẵn sửa được) | 134401, 134442, 134538 (New) | F |
| S5 | Move Device (đơn) > bước Access > Device Name | Tên mặc định theo Part 1-3 khi U4 On; tên hiện tại khi Off; kiểm tra trùng | **Đã probe vòng 2** v40 1240 (B25-B27, Move thật 1 lần). Fixed Asset ID/Target: **đã probe vòng 3 trên QA 1243** (B32-B36, chỉ tới bước Access, không Move thật) | 140955, 141228, 141345, 142919, 148315, 161534, 162659 | G |
| S6 | Bulk Move | Không có Device Name (Rename chỉ ở Move đơn) | [UI 1223] pack Devices vòng 7 | — | G |
| S7 | Map Elements Create/Edit (Geofence, POI, Route, Overlay, ...) | Kiểm tra trùng theo U10 | **Đã probe vòng 2**: POI tạo thật (B28, B29), Route tới bước Details (B30); vòng 5: Geofence tạo thật và chặn trùng (B44, B46), sửa tên POI (B47: 400 im lặng). Geofence Edit: Manage P-NAM-20261204-18, Project P-NAM-20261205-07, Subsite P-NAM-20261205-11/12 (same-type only); Route/Overlay Edit and cross-type collision remain unverified | 134386, 134394, 163670 | H |
| S8 | Main Map > Control Panel | Hiển thị map element khi trùng tên | **Đã probe vòng 5** v40 1246 (B45) | 134470 | H |
| S9 | Portal Targets (licence) | Có/không lựa chọn Target Singular và Fixed Asset ID | Gián tiếp: QA có, v40/v41 không có [UI 1240] | 141014, 141022, 141176, 142463, 141787 | C |
| S10 | Settings > General > Devices | v41 chỉ có switch "Allow device move without archiving" (không có Require Fixed Asset ID) cùng lúc thiếu Fixed Asset ID trong Part | Quan sát v41 [UI 1240] | 141135 | C |
| S11 | Reports (History, Events, Common Stops) | Tên device mặc định | NOT PROBED | 141064 | G |
| S12 | Workspace types | QASRA không có panel [UI 1224]; Track/Collect/AFP/Protect | **Ngoài phạm vi** (user 2026-11-30: chỉ làm 360 Plus) | — | — |
| S13 | Localization | Chuỗi dịch fr/ar | **Đã probe vòng 4** (i18n tĩnh, B42): fr, ar đủ khoá và đã dịch; không có es/de/vi. Hiển thị UI khi đổi ngôn ngữ user: NOT PROBED (đổi Preferences của tài khoản) | 141382, 141624 | I |
| S14 | Security Roles / người không có quyền Settings | Ai sửa được panel | OUT OF SCOPE for admin-only suite; NOT PROBED | — | — |

### 2C. Vị trí bổ sung từ đối chiếu Settings > Devices (2026-12-03)

Các vị trí dưới đây là **coverage candidates**, đối chiếu `Devices_Settings_SpecPack_Round54_20261203.md` S3-S5, S8-S9, S13, S16-S17 và phần Round 54; không phải kết quả probe mới của Naming Convention. Expected chưa có nguồn vẫn cần BA xác nhận.

| ID | Surface / liên hệ | Trạng thái đối với Naming Convention | Hướng coverage |
|---|---|---|---|
| S15 | Map > device > Manage Device > Access > Move | P-NAM-20261204-13: one Smartphone List View search returned no result, cause unknown; Move entry/persistence not established | Keep Q-028; verify a map-visible fixture and entry before Move/reload |
| S16 | Dashboard > Device Tracker > Quick Actions > Manage Device > Access > Move; widget Actions Menu > Move Device | P-NAM-20261205-20/21: existing Smartphone Manage Device entry and preview; P-23: owned synthetic Smartphone direct widget Move entry and destination preview, both cancelled without Save | Q-029 remains for combinations, other types and saved Move/reload |
| S17 | Site / Subsite / Team / Project > Device Details | Smartphone entry observed at Site P-20261205-17/18, Subsite P-14/15/16, Team P-01/03/04 and Project P-20261204-11; unique Save/reload observed at Site/Subsite/Team, Project entry only | Duplicate On directly seen at Site/Subsite; other types, roles, Project/Team duplicate and unobserved variants remain open |
| S18 | Single Move có Archive > destination Active and source Archived | P-ARCH12: one Manage Smartphone manual-name Move, original ID Active at destination and a new ID Archived at source after reload; supplementary Smartwatch observation separately recorded | Q-023 remains open for generated names, Rename Off, other entries/types and expected archive naming |
| S19 | Manage > Devices list and candidate CSV/Excel/JSON export | P-20261205-02/05: Team list displayed Smartphone ID/name and destination after Move/reload; no Naming export examined | Q-024 remains open for Manage list timing, format availability, exported name field and schema; do not assume JSON exists |
| S20 | Smart Search và Map label | NOT PROBED sau Rename/Move; Devices S13 quan sát tìm theo tên | Tìm tên mới, hiển thị trên Map; Q25 cho xử lý tên cũ và thời gian cập nhật |
| S21 | Alert Detail > Device Info | NOT PROBED; Devices S13 nêu surface, không có alert test | Kiểm tra tên sau Rename/Move; Q26 cho tên lịch sử/snapshot |
| S22 | Security Roles > Devices > Actions > Move / Edit | OUT OF SCOPE for admin-only suite; NOT PROBED with Naming Convention | Q27 retained historically without a role verdict |

Q23: **PARTIAL observation; intent OPEN.** P-ARCH12 recorded one manually named Manage Smartphone Archive Move with original ID Active at destination and new ID Archived at source; generated names, Rename Off and other scopes remain open.
Q24: **PARTIAL list observation; export OPEN.** P-20261205-02/05 reread the Team Smartphone ID/name after Move; required export formats, field and timing have not been verified.
Q25: Smart Search và Map cập nhật tên mới khi nào; tên cũ có còn tìm được không? **OPEN**.
Q26: Alert cũ và Reports lịch sử hiển thị snapshot hay tên hiện tại sau Rename/Move? **OPEN**.
Q27: Role có Move nhưng không Edit được đổi Device Name khi Move không; role không Move thấy gì? **OUT OF SCOPE** for admin-only suite; no permission verdict.
Q28: Map Move có khả dụng cho từng loại device trong phạm vi và dùng cùng quy tắc tên/kiểm tra trùng của single Move không? **OPEN**.
Q29: **PARTIAL.** P-NAM-20261205-20/21 and P-23 observed Dashboard Smartphone Manage Device and direct widget Move entries and destination-change previews only; toggle combinations, validation and Save/reload remain OPEN.
Q30: **PARTIAL.** Smartphone edit entry observed Site P-20261205-17/18, Subsite P-14/15/16, Team P-01/03/04 and Project P-20261204-11. Unique Save/reload at Site/Subsite/Team, Project entry only; duplicate On at Site/Subsite, other cases and roles remain open.

**Unique Device Names — ma trận case Round 3 (2026-12-03):** Create tại Manage > Devices; Edit tại Manage và Site/Subsite/Team/Project; single Move tại Manage, Map và Dashboard Device Tracker, cả không archive và có archive, cho Camera/Smartphone/Smartwatch/Tracker. Mỗi tổ hợp có On + tên hợp lệ, On + tên trùng bị chặn rồi Save tên hợp lệ, Off + tên hợp lệ và Off + Save tên trùng; reload và đối chiếu ID/tên. Role Move không Edit có case Save khi quyền cho phép. Theo CLAR-NAMCONV-039/040, không cần probe thêm các tổ hợp này chỉ để suy ra expected On/Off. Những vị trí chưa xác nhận vẫn phụ thuộc Q23, Q27-Q30 về entry, quyền và archive. Không bao gồm Sensor Kit, Emitter, Receiver hoặc workspace ngoài 360 Plus. Các case là thiết kế, chưa được xác nhận PASS; riêng Smartphone Create được probe một phần tại P-SP1–P-SP4.

### 2D. Unique Map Element Names — ma trận Round 4

Coverage candidates từ S7-S8 và `Routes_SpecPack.md` U4, U25-U26, B24, P-R4b/P-R4d (quan sát Routes trên build 1104-1190; không chứng minh parity cho các loại khác): Create tại Manage, Project, Subsite và Main Map right-click; Edit tại Overview, Main Map edit mode, popup và Control Panel, Project/Subsite entry. Với POI, Geofence, Route, Overlay: xét On/Off, tên hợp lệ, tên trùng cùng loại và khác loại; On trùng phải bị chặn rồi dùng tên hợp lệ để Create/Save thật, Off trùng Create/Save thật; reload và đối chiếu tên theo ID. Entry chưa xác minh được giữ NEEDS CLARIFICATION. Annotation là loại có trên list nhưng tính áp dụng và entry Create/Edit Name chưa xác định. Downstream candidates: list/search, Control Panel, Map, Rules, Reports, Audit và role. Không có probe mới.

Q31: **PARTIAL.** Manage/Project/Subsite Geofence Create/Edit and Main Map Create probes are scoped in P anchors; P-20261205-19 exposed the Main Map Edit mode toolbar only. Item editor, popup, Control Panel and other unobserved type/entry combinations remain open.
Q32: Annotation có tên chỉnh sửa được và chịu Require Unique Map Element Names tại những entry nào? **OPEN**.
Q33: **PARTIAL.** P-NAM-20261204-21/22/23 observed four duplicate-name Control Panel rows, a Smart Search no-result and five matching IDs in Manage list search; P-NAM-20261205-11 observed two duplicate IDs in the Subsite list. Search scope, differing counts, map labels, refresh and intended behavior remain OPEN; no defect verdict.
Q34: Rules/Reports và Audit hiển thị tên hiện tại hay snapshot; Audit cần các field nào? **OPEN**.
Q35: Quyền Create/Edit Map Elements có ảnh hưởng khả năng Save tại từng entry như thế nào? **OUT OF SCOPE** for admin-only suite; no permission verdict.

### 2E. Rename Device When Moved — ma trận Round 5

Coverage candidates: single Move từ Manage/Device Details, Map và Dashboard Device Tracker; Camera, Smartphone, Smartwatch, Tracker; có và không archive khi entry hỗ trợ. Rename On: từng Part 1/2/3 với IMEI/Serial, Model, Project/Subsite, Fixed Asset ID và Target, cùng các nhánh Not Used; Rename Off: giữ tên hiện tại hoặc sửa tay. Mỗi case Save setting, reload, Move/Save thật, reload và đối chiếu record; dùng Q23/Q28/Q29 cho archive và entry chưa xác minh. Đối chiếu R5/R7/R8/R12/R13/R15, B25-B27/B32-B41. Đó là thiết kế, không phải probe mới.

Q36: **PARTIAL.** P-NAM13-1 and P-NAM16 observed Target None omitted without extra underscores at Part 1, 2 or 3 in cancelled Manage Smartphone no-archive previews; other missing values, saved behavior and intended validation remain OPEN.
Q37: **PARTIAL.** Camera no-archive Rename On/Off and Smartphone no-archive Rename Off retained names; P-NAM14 Smartphone Archive Rename On/Unique Off retained original Active names and produced Archived source IDs. P-NAM-20261204-16 Save disabled with cause unknown. Other modes, entries and BA intent remain OPEN.
Q38: **PARTIAL.** P-NAM13-2/3 observed Rename On generated duplicate rejection/acceptance under Unique On/Off; P-NAM17/19 observed scoped Rename Off manual cross-type duplicate rejection/acceptance. Reload is not established for P-NAM13-3; Archive, other entries and remaining combinations remain OPEN. R2/R13/R16 remain the uniqueness baseline.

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
| B12 | **Save Model, Project/Subsite, IMEI/Serial** | v40 | Lưu được, nhưng ô Default Device Naming **trống** ngay sau Save và sau reload (trước Save preview là `Model_Project/Subsite_IMEI/Serial`). Đổi Part 3 = Not Used + Save: preview `Model_Project/Subsite` hiện lại; IMEI/Serial ở Part 1 một mình: preview `IMEI/Serial` đúng. Ảnh: Evidence B12. **Vòng 2 đã thu hẹp (B20): không phải do IMEI/Serial** | Ứng viên lỗi, xem B20 | R12 | [UI 1240] |
| B13 | Save | Dirty | Thanh loading ~1 s, Save/Cancel biến mất, **không có toast** | — | Q6 | [UI 1240] |
| B14 | Mở panel khác (SMS) khi đang dirty | — | Naming Convention thu lại (accordion), giữ thay đổi chưa lưu, không cảnh báo | — | Q7 | [UI 1240] |
| B15 | Rời trang (Settings > Customize) khi dirty | — | Không có hộp thoại "unsaved changes"; quay lại General thấy giá trị đã lưu (thay đổi mất) | — | Q7 | [UI 1240] |
| B16 | Save Rename On + Part 1 Not Used | v40 | Lưu được; reload: Rename On, chỉ Part 1 Not Used, không preview. Audit 1 dòng | Ảnh hưởng tới Move: Q2 | R5 | [UI 1240] |
| B17 | Save tắt Unique Map Element (On → Off) cùng đổi 3 Part | v40 | Thành công (không lỗi như 152134/158103) | — | R14 | [UI 1240] |
| B18 | Part 3 = Fixed Asset ID + Save, mở Move không archive | QA | Preview `Project/Subsite_Model_Fixed Asset ID`; tên mặc định ở Move = `<project>_Smartwatch_<Fixed Asset ID>` | — | R13 | [UI 1224] |

### 3A. Kết quả probe vòng 2 (v40, build 1240, 2026-11-30, user cho phép)
| ID | Action | Precondition | Result | Req | Tag |
|---|---|---|---|---|---|
| B19 | Save Model, Project/Subsite, IMEI/Serial (chỉ đổi Rename + Part) | Rename Off, chưa có Part | Preview đúng `Model_Project/Subsite_IMEI/Serial` ngay sau Save và sau reload. Lặp lại từ trạng thái Rename On + Part 1 Not Used đã lưu: vẫn đúng | R12 | [UI 1240] |
| B20 | **Save đổi Part 3 cùng lúc đổi một switch Unique** | Preview đã lưu `Model_Project/Subsite_IMEI/Serial` | (a) Part 3 = Model + Unique Map Element On → Off: Part lưu là Model nhưng preview **vẫn** `Model_Project/Subsite_IMEI/Serial` sau Save và sau reload. (b) Part 3 = Project/Subsite + Unique Device On → Off: preview vẫn giá trị cũ. (c) Đối chứng: chỉ đổi Part 3 = Model: preview cập nhật `Model_Project/Subsite_Model`. Kết luận: Save có kèm thay đổi switch Unique thì Default Device Naming không cập nhật (giữ giá trị lần trước). Đây là nguyên nhân B12 (vòng 1 trước đó preview rỗng). Ảnh hưởng thực tế tới tên ở Move khi preview cũ: NOT PROBED (Q8) | R12 | [UI 1240] |
| B21 | Rename On → Off + Save, reload, bật lại cục bộ | Part Model, Project/Subsite, Model | Part vẫn được giữ (ẩn) trên server; bật lại hiện đủ 3 Part và preview. Audit ghi cả thay đổi Part khi Rename Off (lúc khôi phục: "Default Name Part 1: Model => Not Used") | Q9 | [UI 1240] |
| B22 | Tạo Tracker trùng tên khi Unique Device **Off** | Đã có Tracker `AI_QA_TEST_NAMCONV_DUP` | Tạo được Tracker thứ hai cùng tên. Dialog New Camera với cùng tên: không báo lỗi | R1, R16 | [UI 1240] |
| B23 | Tạo device trùng tên khi Unique Device **On** | 2 Tracker cùng tên | New Tracker: "Device Name is already in use.", Next disabled. Không phân biệt hoa thường; có trim khoảng trắng đầu/cuối. New Camera (khác loại): "**The** Device Name is already in use." (chữ khác Tracker). Tên của device đã Deleted (`... - Deleted <ngày>`) dùng lại được | R2, R16 | [UI 1240] |
| B24 | Sửa tên ở Device Details khi Unique On | Device 1 và 2 cùng tên `AI_QA_TEST_NAMCONV_DUP` | (a) Device 1 đổi sang `ai_qa_test_namconv_dup` (trùng device 2, khác hoa thường): **không báo, Save lưu được** (giống bug 134538: device đã trùng sẵn thì sửa không bị chặn). (b) Đổi device 2 thành `AI_QA_TEST_NAMCONV_B` rồi sửa device 1 sang `AI_QA_TEST_NAMCONV_B` / chữ thường / có khoảng trắng: ô đỏ, Save disabled, **không có câu báo lỗi** (dialog Create có câu báo). Ảnh R2_B23 | R16, Q13 | [UI 1240] |
| B25 | Move không archive, Rename On, Part Project/Subsite, Model, IMEI/Serial | Device 2 ở project DEVSET | Bước Access: Device Name điền sẵn `<project hiện tại>_Iridium Extreme_<IMEI>`; đổi Subsite & Project sang project đích thì tên cập nhật `AI_QA_TEST_NAMCONV_PROJ2_Iridium Extreme_AIQANAMCONV1130B`. Nhập tên của device khác (hoa/thường): "The Device Name is already in use.", Save disabled; tên của chính nó: hợp lệ; rỗng: "Device Name is required.". Save: device giữ id, sang project mới, tên mới | R13, R16 | [UI 1240] |
| B26 | Move khi Rename On + Part 1 Not Used (đã lưu) | — | Device Name = tên hiện tại của device | Q2 | [UI 1240] |
| B27 | Move khi Rename Off (Part ẩn Model, Model, IMEI/Serial) | — | Device Name = tên hiện tại; project đích để sẵn project hiện tại | R15 | [UI 1240] |
| B28 | Tạo POI trùng tên khi Unique Map Element **Off** | Đã có POI `AI_QA_TEST_NAMCONV_ME` | Tạo được POI thứ hai cùng tên. Tên POI trùng tên device: không báo | R3 | [UI 1240] |
| B29 | Tạo POI trùng tên khi Unique Map Element **On** | 2 POI cùng tên | Ô Name đỏ, Next disabled, **không có câu báo lỗi** (cả chữ thường, có khoảng trắng). Ảnh R2_POI | R3, Q13 | [UI 1240] |
| B30 | New Route (khác loại) tên trùng POI khi On | — | "The Name is already in use.", Next disabled (cả chữ thường). Tên trùng tên device: hợp lệ | R3, R4, Q1 | [UI 1240] |
| B31 | Audit vòng 2 | — | 22 dòng Edit Record "Naming Convention" (mỗi field một dòng); thêm Create Record/Assign to Project (POI), Delete Record Permanent (POI, Project), Delete Record Partial (Tracker) | R9 | [UI 1240] |

### 3C. Kết quả vòng 3 trên QA (build **5.0.0.1243**, 2026-11-30, user cho phép Save trên QA)
Build QA đổi từ 1240 (vòng 1) sang 1243. Gốc đọc lại trước khi đổi: Unique Device On, Rename On, Part Project/Subsite | Model | Not Used, Unique Map Element Off; Settings > Devices: Move without archiving On, Require Fixed Asset ID On; Portal Targets bật. Setting bị đổi trong 15:20:43-15:24:42 (giờ máy), 3 lần Save, chỉ đổi Part. Device fixture: Smartphone `AI_QA_TEST_DEVSET_LISTSEARCH_101` (id 141867, Fixed Asset ID `AI_QA_TEST_FAID_LIST_101`, project AI_QA_TEST_DEVSET_DEST_20261126). Move chỉ mở tới bước Access rồi Cancel, **không Move thật**.
| ID | Action | Precondition | Result | Req | Tag |
|---|---|---|---|---|---|
| B32 | Save Part = Target Singular, Fixed Asset ID, Not Used | QA | Preview `Target Singular_Fixed Asset ID` sau Save | R7, R12 | [UI 1243] |
| B33 | Move (không archive) bước Access, Target = None | B32 | Device Name = `AI_QA_TEST_FAID_LIST_101` (bỏ phần Target khi None) | R13 | [UI 1243] |
| B34 | Đổi project đích sang "00 Vu Project 06/25/2024", chọn Target "Alpha", rồi "Nguyễn-Zoë 2", rồi None | B32 | `Alpha_AI_QA_TEST_FAID_LIST_101`; `Nguyễn-Zoë 2_AI_QA_TEST_FAID_LIST_101` (giữ Unicode, khoảng trắng); None: về `AI_QA_TEST_FAID_LIST_101`. Đúng định dạng `[Target Name]_[Fixed Asset ID]` của task 162659 (RCMP) | R13, 162659 | [UI 1243] |
| B35 | Save Part = Fixed Asset ID, Target Singular, Project/Subsite; mở Move | QA | Preview `Fixed Asset ID_Target Singular_Project/Subsite`. Ban đầu: `AI_QA_TEST_FAID_LIST_101_AI_QA_TEST_DEVSET_DEST_20261126`; đổi project: `AI_QA_TEST_FAID_LIST_101_00 Vu Project 06/25/2024`; chọn Alpha: `AI_QA_TEST_FAID_LIST_101_Alpha_00 Vu Project 06/25/2024` (đúng thứ tự Part) | R13, 161534 | [UI 1243] |
| B36 | Sửa tay Device Name (`AI_QA_TEST_NAMCONV_MANUAL`) rồi đổi Target | B35 | Tên sửa tay **bị ghi đè** bằng tên mặc định (`AI_QA_TEST_FAID_LIST_101_00 Vu Project 06/25/2024`) | R5 ("vẫn sửa tay được"), Q15 | [UI 1243] |
| B37 | Audit QA (8 dòng Edit Record "Naming Convention") | B32, B35, khôi phục | Nhãn không khớp UI: Target ghi giá trị mới là khoá thô **`targetID`** ("Project/Subsite Singular -> targetID", "Fixed Asset ID -> targetID") nhưng giá trị cũ là "Target Name" ("Target Name -> Model"); Project/Subsite ghi "Project/Subsite Singular". UI hiện "Target Singular" và "Project/Subsite" | R9, Q16 | [UI 1243] |
| B38 | Khôi phục | — | Save Project/Subsite, Model, Not Used; reload từ gốc: On, On, Off; preview `Project/Subsite_Model`. Ô tìm của Manage > Devices được nhớ giữa các lần vào trang: đã xoá về rỗng (Smartphones, 25/trang, như cũ) | — | [UI 1243] |

### 3D. Kết quả vòng 4 trên QA (build 5.0.0.1243, 2026-11-30 tối, user "tiếp tục làm những việc còn lại", chỉ 360 Plus)
Gốc đọc lại trước khi đổi: như 3C. Settings > Devices Require Fixed Asset ID bị tắt 20:39:03-20:39:37 (giờ máy); Part bị đổi 20:39:57-20:43:20.
| ID | Action | Precondition | Result | Req | Tag |
|---|---|---|---|---|---|
| B39 | **Q10**: Require Fixed Asset ID On → Off + Save, mở Part 1 (trước và sau reload) | QA, Portal Targets bật | Lựa chọn vẫn đủ 6: Not Used, Fixed Asset ID, IMEI/Serial, Model, Project/Subsite, Target Singular. Kết luận: Fixed Asset ID trong Part **không** phụ thuộc Require; phụ thuộc Portal Targets (v40/v41 không Targets thì không có). Bật lại On + Save | L4, Q10 | [UI 1243] |
| B40 | **Move thật** có Target: Part Target Singular, Fixed Asset ID; Move không archive fixture 141867 sang "00 Vu Project 06/25/2024", Target Alpha | QA | Tên lưu `Alpha_AI_QA_TEST_FAID_LIST_101`, project mới, Target Alpha. Audit: "Move Smartphone" (Old Project/New Project) và "Assign Target to Device" (Target Alpha). Ngay sau Save: breadcrumb đổi tên nhưng **thẻ project trên Overview vẫn hiện project cũ tới khi reload** (UI không làm mới) | R13, 162659 | [UI 1243] |
| B41 | Move trả về (project DEST, Target None, gõ lại tên gốc) | Device đang Target Alpha | Bước Access hiện Target = **None** dù device đang gắn Alpha (không điền sẵn Target hiện tại); Save: tên `AI_QA_TEST_DEVSET_LISTSEARCH_101`, project DEST, Device Details Target Singular None. Audit chỉ có "Move Smartphone", **không có dòng gỡ Target** (Assign có, Unassign không) | R9, Q17 | [UI 1243] |
| B42 | i18n tĩnh `/assets/i18n/settings/general/{fr,ar}.json` khóa `namingConvention` | — | Đủ 16 khóa như en, không chuỗi nào giữ nguyên tiếng Anh. fr: "Convention de dénomination", Target = "ID cible"; dùng lẫn "périphérique" và "appareil" | R11 | [UI 1243] |

### 3E. Kết quả vòng 5 trên v40 (build **5.0.0.1246**, 2026-11-30, sau khi user đăng nhập lại v40)
Gốc: Unique Device On, Rename Off (Part Not Used), Unique Map Element On. 3 Save setting + khôi phục. Tạo rồi xoá: Geofence `AI_QA_TEST_NAMCONV_GF` (id 57691), POI `AI_QA_TEST_NAMCONV_GF` (82015), POI `AI_QA_TEST_NAMCONV_P1` (82016), project AI_QA_TEST_DEVSET_V40_PROJ.
| ID | Action | Precondition | Result | Req | Tag |
|---|---|---|---|---|---|
| B43 | **R14**: tắt cả hai Unique (Device On → Off, Map On → Off) trong **một** Save | v40 | Lưu được, không lỗi, không toast; reload: Off, Off. Kịch bản bug 152134/158103 không tái hiện | R14 | [UI 1246] |
| B44 | Unique Map Off: tạo Geofence (hình chữ nhật) và POI **cùng tên** `AI_QA_TEST_NAMCONV_GF` | — | Cả hai tạo được (khác loại, trùng tên) | R3 | [UI 1246] |
| B45 | Main Map > Control Panel > Filter > team > project > Map Elements | 2 element trùng tên + 1 POI khác | Cây hiện đủ: Geofences (1: GF), Points of Interest (2: GF, P1). Bug 134470 không tái hiện. Tên dài bị cắt `AI_QA_TES...`. List View bên trái chỉ hiện device mặc định ("Show map elements in list" tắt, giá trị user đã nhớ) | 134470 | [UI 1246] |
| B46 | Unique Map On: New Geofence tên `AI_QA_TEST_NAMCONV_P1` (trùng POI) và `ai_qa_test_namconv_gf` | — | Ô đỏ, Next disabled, **không có câu báo** (giống POI B29) | R3, Q13 | [UI 1246] |
| B47 | **Unique Map On: sửa tên POI P1 (Point of Interest Details) thành `AI_QA_TEST_NAMCONV_GF`** | Tên đã dùng bởi Geofence và POI khác | Client không chặn (không đỏ, Save enabled). Bấm Save: `CheckExistItems` trả 204, `PATCH SEPois(82016)` trả **400**; UI **không báo lỗi**, Save/Cancel biến mất, ô Name vẫn hiện tên mới như đã lưu, breadcrumb giữ P1; reload: tên vẫn P1. Lặp lại lần 2: giống hệt. **Ứng viên lỗi: lưu thất bại im lặng** (người dùng tưởng đã đổi tên). Ảnh R5_POI_edit_duplicate_400_silent | R3, R16, Q18 | [UI 1246] |

## 3B. CRUD matrix (setting singleton)
| Thao tác | Cách thực hiện | Kỳ vọng | Probe status |
|---|---|---|---|
| Create + **Save** (bật Rename lần đầu, chọn Part) | Rename Off → On, Part 1 Not Used (B16) rồi Model/Project/Subsite/IMEI (B12, B19) | Reload giữ đúng; Audit 1 dòng mỗi field; Move dùng tên mới | **Đã probe** v40 (Save, reload, Audit, Move B25) |
| Read | Reload, mở lại panel, Audit, Move dialog, Create/Edit device, Map Elements | Đúng giá trị đã lưu | **Đã probe**: panel, Audit, Move (B25-B27), Create/Edit device (B22-B24), POI/Route (B28-B30). Geofence và Control Panel đã probe vòng 5 (B44-B46); Overlay, sửa tên Geofence/Route và Reports: NOT PROBED |
| Update + **Save** (từng field) | Đổi từng Part, Unique Device On/Off, Unique Map On/Off, đổi Part kèm switch | Như trên | **Đã probe** v40. Đổi Part kèm switch Unique trong một Save: preview không cập nhật (B20) |
| Delete / disable + **Save** | Rename On → Off; Unique Off | Ẩn Part (Part vẫn lưu, B21); Move dùng tên hiện tại (B27); Unique Off cho trùng (B22, B28) | **Đã probe** v40 |
| Save thất bại | Tắt cả hai switch Unique cùng Save (152134, 158103); lỗi server | Lưu được / thông báo lỗi | **Đã probe** v40 1246 (B43: lưu được). Lỗi server của setting: NOT PROBED (không gây được lỗi qua UI) |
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
| Q2 | Rename On + Part 1 Not Used lưu được (B16): Move dùng tên gì? Có nên chặn Save? | B16, nhóm G | BA | OBSERVED vòng 2 (B26): Move giữ tên hiện tại. Còn hỏi BA có nên chặn Save |
| Q3 | Khi một Part về Not Used rồi chọn lại, Part sau có giữ giá trị không? B7 xoá, B8 giữ: hành vi nào đúng? | B7, B8 | BA | P-NAM-20261204-14: hidden Part 3 retained through Part 2 Not Used Save/reload and reselection; BA intent OPEN |
| Q4 | Có cho chọn trùng giá trị giữa các Part (Model_Model_Model)? | B9 | BA | P-NAM-20261204-01/05: repeated Parts saved; one Smartphone no-archive Move persisted Smartphone_Smartphone_Smartphone; BA intent OPEN |
| Q5 | Đổi rồi đổi lại giá trị gốc: Save/Cancel có nên ẩn (form sạch)? | B3 | BA | |
| Q6 | Save thành công có cần toast? (Devices panel cũng không có toast) | B13 | BA | |
| Q7 | Có cần cảnh báo unsaved changes khi rời trang/mở panel khác? | B14, B15 | BA | |
| Q8 | Save đổi Part kèm switch Unique thì Default Device Naming không cập nhật (B20). Lúc đó Move dùng preview cũ hay Part mới? | B12, B20, R12 | QA + Dev | Thu hẹp vòng 2: không do IMEI/Serial mà do Save kèm switch Unique. Ứng viên lỗi; chưa tạo bug (chờ user) **Bug 164125 (New, 2026-11-30, tái hiện trên 1246)** |
| Q9 | Rename Off rồi On lại sau reload: Part cũ còn không? | CRUD Delete | QA | OBSERVED vòng 2 (B21): còn (Part lưu ẩn, Audit vẫn ghi khi đổi Part lúc Rename Off). BA xác nhận ý đồ |
| Q10 | Fixed Asset ID có trong lựa chọn chỉ khi Portal Targets bật, hay theo Require Fixed Asset ID? (v41 thiếu cả hai) | L4, S9, S10 | BA | OBSERVED vòng 4 (B39): theo Portal Targets, không theo Require. BA xác nhận |
| Q17 | Move bỏ Target (Alpha → None) không ghi Audit gỡ Target, và bước Access không điền sẵn Target hiện tại (B41). Đúng thiết kế? | R9, nhóm G | BA | |
| Q18 | Sửa tên map element sang tên đang dùng khi Unique Map On: server trả 400 nhưng UI không báo và hiện như đã lưu (B47). Expected: chặn phía client và báo câu như Route ("The Name is already in use.") | R3, nhóm H | BA + Dev | Ứng viên lỗi, chưa tạo bug **Bug 164128 (New, 2026-11-30, tái hiện trên 1246)** |
| Q11 | i18n giữ khóa "Target ID" nhưng UI hiện tên Target của Portal ("Target Singular" trên QA). Đúng theo 141787? | U13 | BA | |
| Q12 | Đổi U3 từ Off sang On khi đã có tên trùng: dữ liệu cũ xử lý thế nào (134538 New)? | Nhóm F | BA | |
| Q13 | Câu báo trùng tên không thống nhất: New Tracker "Device Name is already in use.", New Camera và Move "The Device Name is already in use.", Route "The Name is already in use."; Device Details và New POI chỉ tô đỏ, không có câu (B23, B24, B29, B30). Chuẩn là gì? | Nhóm F, H | BA | **Bug 164126 (New, 2026-11-30): trên 1246 New POI và Device Details (Smartphone, QA) đã có câu báo; còn New Geofence không có câu, và chữ Tracker khác Camera/Move/Details** |
| Q15 | Move: người dùng sửa tay Device Name rồi đổi Target thì tên tay bị ghi đè (B36). Có nên giữ tên tay? | R5, nhóm G | BA | |
| Q16 | Audit ghi Target là khoá thô `targetID` (giá trị mới) và "Target Name" (giá trị cũ), Project/Subsite là "Project/Subsite Singular" (B37). Nhãn đúng phải là tên hiển thị (Target Singular / Project/Subsite)? Ứng viên lỗi | R9, nhóm E | BA + Dev | **Bug 164127 (New, 2026-11-30, tái hiện trên QA 1246)** |
| Q14 | Device đã trùng sẵn (tạo khi Off) sửa sang biến thể chữ thường của tên trùng thì không bị chặn khi On (B24a, giống bug 134538 New): đúng không? Map element có phải so với tên device (comment 134353 "across all Device and Map Element Types"; quan sát: không so, B28, B30)? | Q1, nhóm F, H | BA | |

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
Display ✓ · Default (v41 mới, v40) ✓ · Valid input ✓ · Invalid input (Rename On không Part: B16) ✓ · Boundary: tối đa 3 Part ✓ · Required: Q2 · Permission/role ✗ (S14) · Empty state: n/a · Error state: Save lỗi ✗ · Loading ✓ · Save then reopen ✓ · Cancel ✓ · Effect on other screens: Audit ✓; S3-S8 đã probe một phần (Geofence và Control Panel: B44-B46; sửa POI: B47); Overlay, sửa Geofence/Route và Reports NOT PROBED · Localization: fr/ar tĩnh đã kiểm tra B42; UI NOT PROBED · Export n/a.

## 9. Test case candidates
| Nhóm | Case | Links | Type | Priority |
|---|---|---|---|---|
| A. Hiển thị & mặc định | 001 Panel, mô tả, thứ tự 9 panel; 002 mặc định workspace mới On/Off/On (R2, R3, R5); 003 popover "?" đúng chữ; 004 Rename On lần đầu: Part 1 Not Used, Part 2/3/preview ẩn | U1-U10, B5 | Auto | High |
| B. Hiện/ẩn | 005 Rename Off ẩn Part + preview; 006 Part 1 Not Used ẩn Part 2, 3, preview; 007 Part 2 Not Used ẩn Part 3; 008 giữ/xoá giá trị Part sau (Q3) | B4, B6-B8 | Auto | Medium |
| C. Lựa chọn & preview | 009 Danh sách lựa chọn khi Targets bật (6) và tắt (4); 010 preview ghép "_" theo thứ tự; 011 chọn trùng (Q4); 012 nhãn Target theo Portal (Q11) | U13, B9, B10, R8 | Auto | Medium |
| D. Save/CRUD | 013 Create: bật Rename + 3 Part + Save + reload; 014 Update từng Part + Save; 015 Unique Device Off + Save + reload; 016 Unique Map Off + Save; 017 tắt cả hai Unique cùng Save (R14); 018 Delete: Rename Off + Save, On lại sau reload (Q9); 019 Save Rename On + Part 1 Not Used (Q2); **020 Save đổi Part kèm switch Unique: preview phải cập nhật (B20, Q8)**; 020b Rename Off + Save rồi On lại thấy Part cũ (B21); 021 Cancel; 022 đổi rồi đổi lại (Q5); 023 rời trang khi dirty (Q7) | CRUD, B11-B17 | Auto | Critical/High |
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
| P7 | v40 vòng 2 (02:51-03:14 giờ workspace) | 14 lần Save setting (B19-B21; bật/tắt Unique cho nhóm F/H; đặt Part cho Move; khôi phục). Tạo: Tracker `AI_QA_TEST_NAMCONV_DUP` x2 (id 141923, 141924; IMEI AIQANAMCONV1130A/B), project `AI_QA_TEST_NAMCONV_PROJ2`, POI `AI_QA_TEST_NAMCONV_ME` x2. Move thật 1 lần (141924). Dọn: xoá 2 POI, 2 Tracker (còn dòng "Deleted"), xoá vĩnh viễn project. Khôi phục On / Off / On, Part Not Used, reload đọc lại; Audit 22 dòng Naming Convention | B19-B31 |

## Knowledge delta
- Cập nhật 2026-12-03: bổ sung S15-S22 và Q23-Q30 từ đối chiếu Devices Spec Pack Round 54; tại thời điểm đó là coverage candidates / NOT PROBED. Các quan sát giới hạn sau đó tại S15–S19 và P-ARCH12, P-NAM-20261204-11/13, P-NAM-20261205-01–05/14–18/20–21 được ghi trong impacted-areas map; không suy ra BA approval, các entry khác hoặc kết quả test case.
- CONFIRMS: mặc định switch (R2, R3, R5) trên workspace mới; Audit một dòng mỗi field (cùng mẫu Devices B14); lựa chọn Part 6 giá trị trên QA (Devices B44/B60).
- NEW: hiện/ẩn theo Part (B6-B8, preview ẩn khi Part 1 Not Used), chọn trùng được, Save/Cancel chỉ khi dirty và không tự sạch, không có guard unsaved, Save lưu được Rename On không có Part, workspace không Targets chỉ có 4 lựa chọn, ứng viên lỗi B12. Vòng 2: nguyên nhân B12 là Save kèm switch Unique làm preview không cập nhật (B20; giả thuyết IMEI/Serial bị loại), Part lưu ẩn khi Rename Off (B21), kiểm tra trùng không phân biệt hoa thường và có trim (B23), câu báo trùng không thống nhất hoặc thiếu (Q13), device đã trùng sửa sang biến thể không bị chặn (B24a), Move cập nhật tên theo project đích (B25), Rename On + Part 1 Not Used thì Move giữ tên (B26), map element không so với tên device (B28, B30).
- NEW vòng 5 (v40 1246): tắt cả hai Unique một Save lưu được (B43, CONFIRMS sửa 152134/158103); Control Panel hiện đủ element trùng tên (B45, CONFIRMS 134470); Geofence chặn trùng không có câu báo (B46); sửa tên POI sang tên trùng: 400 im lặng (B47, Q18).
- NEW vòng 4 (QA 1243): Fixed Asset ID trong Part theo Portal Targets, không theo Require (B39); Move thật lưu tên Target_FixedAssetID và gán Target (B40); thẻ project không làm mới sau Move, bước Access không điền Target hiện tại, không có Audit gỡ Target (B40, B41, Q17); fr/ar đủ bản dịch (B42). Workspace khác: ngoài phạm vi theo user.
- NEW vòng 3 (QA 1243): tên Move theo Target và Fixed Asset ID đúng thứ tự Part, Target None bị bỏ khỏi tên (B33-B35); sửa tay rồi đổi Target thì tên tay bị ghi đè (B36, Q15); Audit ghi khoá thô `targetID` và nhãn "Project/Subsite Singular" (B37, Q16). CONFIRMS: 161534, 162659 đã sửa trên 1243.
- CONFIRMS vòng 2: Unique Off cho trùng (R1, R3, bug 153301, 163670), Unique On chặn khác loại (R2, R3), Rename Off giữ tên khi Move (R15, 142919), Move kiểm tra trùng (141228).
- DIFFERS: không có.
- File: pack này, `knowledge\360Plus_Impacted_Areas_Map.md` (mục Naming Convention), `Workspace\Test_Data_Ledger.md`, `Workspace\QA_Build_Version.md`.

### 2G. Smartphone Create uniqueness probe (2026-12-03)

Source: real Chrome UI, QA https://qaweb360plus.360awareqa.com/, build 5.0.0.1250. Observations are not BA approval.
- P-SP1: With Require Unique Device Names On, created Smartphone 143260 named AI_QA_TEST_NAMCONV_SP_1203_REF. In a second New Smartphone, entering the identical name and a distinct Fixed Asset ID then clicking Next kept the Details step open, disabled Next and showed `The Device Name is already in use.` Changing the name to AI_QA_TEST_NAMCONV_SP_1203_ON allowed Save; list showed ID 143261 and its name, alongside reference 143260.
- P-SP2: With Unique Device Off, saved and re-read after reload, created Smartphone 143280 with the same name as 143260 and a different Fixed Asset ID. Reloaded list displayed both IDs and identical names. A second unique Smartphone 143282 saved under AI_QA_TEST_NAMCONV_SP_1203_OFF; list displayed the new name and ID. Its list was not separately reloaded before cleanup; individual Device Details were not reopened for any fixture.
- P-SP3: Smartphone Details required Device Name and Fixed Asset ID in this environment; App Name and Device Template were preselected, and an Access project selection was required for Save. Reference project AI_QA_TEST_DEVSET_DEST_20261126 was used. No invite/send action was performed.
- P-SP4: Original QA values: Unique Device On, Rename On, Parts Project/Subsite / Model / Not Used, preview Project/Subsite_Model, Unique Map Off. Unique Device Off was saved and re-read, then On was saved; all original fields were re-read after navigating from root and matched. Four devices 143260, 143261, 143280, 143282 were deleted and re-read as Deleted after reload; soft-deleted records and audit history remain. Original device-list search `rtmp` was restored.
- Scope: same-type duplicate and list persistence only. Cross-type, cross-project, individual Details reopen, Audit content and other entry points were NOT TESTED. Existing cases retain their expected requirements; observations support steps and validation text, not unobserved outcomes.

CLAR-NAMCONV-039 (2026-12-03, QA lead): Apply the observed On/Off uniqueness outcome as the expected rule across the device types and Create, Edit and single Move entry points in the existing device matrix. When On, a duplicate name is rejected and a valid name can be saved; when Off, a duplicate name can be saved; valid unique names can be saved in either setting. Verify persistence using record IDs. This direction sets the test expectation; it is not evidence that other device types or entry points were executed, nor does it establish identical error wording, entry availability, role permissions or archive behavior. Keep Q-027 through Q-030 where applicable and check live bug 134538 before its exact scenario.

CLAR-NAMCONV-040 (2026-12-03, QA lead): Record the already-updated expectations in this Spec Pack and do not probe each corresponding device type/location again merely to determine that On/Off expected result. Coverage: TC-NAMCONV-034–038, 040, 072, 075, 078, 081, 084, 089–092 and 107–300 (209 cases in Round 7; 205 generalized in Round 7 plus four Smartphone cases updated in Round 6). This is an expected-behavior decision, not execution evidence or a PASS verdict. Q28/Q29/Q30 uniqueness parity is covered by the decision; the existence of entry points, permissions, archive behavior, exact messages, actual persistence, Q23 and Q27 remain separate and unverified. When a future execution is explicitly requested, test the case as written and apply the existing-bug rule.

Remaining clarification probes, excluding the accepted On/Off expectation: (1) availability of Map/Dashboard Move and Site/Subsite/Team/Project Edit for the relevant device types (Q28–Q30); (2) archive name and Active/Archived records, and Move/Edit role visibility and permissions (Q23, Q27); (3) Part values missing for a device, separators, bulk Move and Rename/Unique interaction outside the accepted generic uniqueness rule (Q36–Q38); (4) list/export, Smart Search/Map and historical Alerts/Reports after rename or move (Q20, Q24–Q26); (5) Map Element Create/Edit entries, Annotation applicability, downstream refresh and roles (Q31–Q35); (6) controlled Settings save-failure behavior and measured layout/localization only when the required setup or baseline is available (Q19, Q21–Q22, S13). BA/Dev decisions about desired behavior remain separately open where observations alone cannot decide them.

### Probe Q36–Q38 — 2026-12-03, build 5.0.0.1250
- QA, account Vu Nguyen Testing User 23. Before: Unique Device On; Rename On; parts Project/Subsite, Model, Not Used; preview Project/Subsite_Model; Unique Map Off.
- Q36 partial: New RTMP Camera 23326 had blank Model on creation, but its device list Model/Type displayed Camera. Single Move without archive generated `AI_QA_TEST_DEVSET_DEST_20261126_Camera`; this does not prove treatment of an actually empty naming part. No Save in this single Move.
- Q38 partial: with Rename On and Unique Device On, manually entering the name of camera 23325 into Move for 23326 showed `The Device Name is already in use.` and disabled Save. Cancelled.
- Q37 partial: two cameras 23325 and 23326, Rename On and Unique On, bulk moved without archive from AI_QA_TEST_DEVSET_DEST_20261126 to AI_QA_TEST_ROUTE_DEFAULTS_20261119. After Save both IDs remained Active and retained their original names, with destination updated. The bulk Access step had no Device Name field. With Rename Off and Unique On, bulk moved both back without archive; both remained Active with the same names and source project restored. Archive path, Unique Off, generated duplicates and empty/unavailable parts remain NOT TESTED. BA confirmation of expected behavior remains open.
- Rename was temporarily saved Off, then restored On by Save; after reload all original values above were reread. The list search was returned to `rtmp`. Audit residue from setting saves and device moves remains.
- Test data: camera 23325 AI_QA_TEST_NAMMOVE_1203_A and camera 23326 AI_QA_TEST_NAMMOVE_1203_B remain Active in AI_QA_TEST_DEVSET_DEST_20261126. Bulk Delete dialog was cancelled because recoverability was not established. No ADO write.

### Naming Convention unsaved form probe — 2026-12-03

QA https://qaweb360plus.360awareqa.com/, build 5.0.0.1250, Chrome, signed-in user Vu Nguyen Testing' User 23. These are observations, not BA-approved requirements.
- P-FORM1 (Q-004): Starting with Parts Project/Subsite, Model, Not Used, selected Model for Part 3. The form accepted the selection and preview displayed `Project/Subsite_Model_Model`; Save was enabled. Save was not clicked, so persistence and downstream naming were not tested.
- P-FORM2 (Q-005): Changed Part 3 from Not Used to Model, then back to Not Used. The preview returned to `Project/Subsite_Model`, while Save and Cancel remained visible. Cancel discarded the form changes. Whether a clean form should hide the buttons remains open.
- P-FORM3 (Q-003): Chose IMEI/Serial in Part 3, changed Part 2 from Model to Not Used: Part 3 disappeared and preview became `Project/Subsite`. Re-selected Model in Part 2: Part 3 reappeared as IMEI/Serial and preview became `Project/Subsite_Model_IMEI/Serial`. Cancel restored the displayed saved values. This does not settle the intended behavior or test persistence after Save/reload.
- Initial and post-Cancel values displayed: Unique Device On, Rename On, Parts Project/Subsite / Model / Not Used, preview Project/Subsite_Model, Unique Map Off. No settings were saved and no test records created.
- ADO checked 2026-12-03: 134538 New, 164128 New, 134353 Closed. Exact open-bug scenarios not executed in this probe.

### P-FORM4 — Unsaved changes and navigation (2026-12-03)
- On QA build 5.0.0.1250, initial values were Unique Device On, Rename On, Parts Project/Subsite / Model / Not Used, preview Project/Subsite_Model, Unique Map Off. Changed Part 3 to IMEI/Serial without Save. Opening Devices collapsed Naming Convention without a warning; reopening Naming Convention retained the unsaved Part and preview, with Save and Cancel visible. Cancel restored the original displayed values.
- Changed Part 3 to IMEI/Serial again and navigated from General to Customize. No warning appeared. Returning to General and reopening Naming Convention displayed the original Part 3 Not Used and original preview, with all switches unchanged. The temporary change was discarded. No Save or test record creation occurred. Whether a warning is required remains Q-007, NEEDS CLARIFICATION.

### P-MAP1 — Manage Map Elements entry menu (2026-12-03)
- Read-only on QA build 5.0.0.1250, user Vu Nguyen Testing' User 23: Manage > Map Elements > New Map Element menu displayed Geofence, Point of Interest, Route and Overlay. Annotation was not shown in this menu; the list itself displayed an Annotation count. This does not establish Annotation creation or editing through other entry points, permissions, uniqueness validation, or Save behavior. Q-031 and Q-032 remain open.

### P-MAP2 — Overlay and Annotation entry probes (2026-12-03)
- On QA build 5.0.0.1250, Manage > Map Elements > New > Overlay opened New Overlay. Details showed editable Name, Source File and Description, an initially disabled Next, and an Access step. Cancel closed the form; no file was uploaded and no Save or uniqueness validation was attempted.
- Main Map > Annotate opened Assign Annotations to..., listing Projects and Subsites. Selecting the existing AI_QA_TEST_DEVSET_DEST_20261126 project enabled Start Annotating, which opened the drawing toolbar; its close control exited the mode. No drawing or Save occurred. This establishes an entry point only; editable annotation names, uniqueness, permissions and persistence remain unverified (Q-032).
- Follow-up: selected the same project, drew a temporary stroke, and exited with the drawing toolbar close control without Save. The drawing toolbar closed and the stroke was no longer visible. No annotation name field or uniqueness behavior was established.

### P-ARCH12 — Representative single Move with Archive (2026-12-03)
- QA build 5.0.0.1250, Manage > Devices, user Vu Nguyen Testing' User 23. Created Smartphone 143344 AI_QA_TEST_NAMR12_A in AI_QA_TEST_DEVSET_DEST_20261126. Rename On, Unique Device On and Parts Project/Subsite / Model / Not Used were the previously observed settings; no settings were changed in this probe.
- Move with Archive defaulted Archive Name to `AI_QA_TEST_NAMR12_A - Archived 2026/12/03` and required typing Archive. Destination AI_QA_TEST_ROUTE_DEFAULTS_20261119 generated `AI_QA_TEST_ROUTE_DEFAULTS_20261119_Smartphone`; after destination loaded, Save was disabled, with no cause established. Changed Device Name manually to `AI_QA_TEST_NAMR12_ACTIVE`, Save enabled and submitted.
- After reload, original ID 143344 was Active with the manual name at the destination; new ID 143345 was Archived with the default Archive Name at the source. This proves only this single Manage/Smartphone scenario; generated-name uniqueness, Bulk Move and other entry points or device types were not tested.
- Cleanup: deleted IDs 143344 and 143345; both displayed Deleted in the list. Audit and deleted records remain. List search `rtmp` was restored and re-read after reload.

### P-NAM13 — Missing Target and generated duplicate (2026-12-03)
QA build 5.0.0.1250, Chrome, Manage > Devices, signed-in QA user. Created Smartphone 143346 with Fixed Asset ID AI_QA_TEST_NAMCONV_R13_A in AI_QA_TEST_DEVSET_DEST_20261126; Target None. Initial naming settings Unique Device On, Rename On, Parts Project/Subsite / Model / Not Used; Unique Map Off.
- P-NAM13-1 (Q-036): Saved Parts Project/Subsite / Model / Target. In the single Move without archive wizard, Target None generated AI_QA_TEST_DEVSET_DEST_20261126_Smartphone; selecting AI_QA_TEST_ROUTE_DEFAULTS_20261119 generated AI_QA_TEST_ROUTE_DEFAULTS_20261119_Smartphone. No trailing underscore. Cancelled without moving. Separately saved Parts Project/Subsite / Target / Model: same source-project name was generated with a single separator and no empty middle segment. Cancelled. This establishes only the displayed values for absent Target in these two Smartphone/Manage combinations; not persistence or other missing parts, placements, types or entry points.
- P-NAM13-2 (Q-038): Under original Parts, Rename On, Unique On, single Move without archive to AI_QA_TEST_ROUTE_DEFAULTS_20261119 generated AI_QA_TEST_ROUTE_DEFAULTS_20261119_Smartphone. Existing Active Smartphone 141125 had that name. After destination loaded Save became disabled; after focus/blur the field displayed The Device Name is already in use. Cancelled. This demonstrates an actual collision in a related no-archive probe; P-ARCH12 previously showed the same generated text and disabled Save but its precise cause was not independently established in that earlier run.
- P-NAM13-3 (Q-038): Saved Unique Device Off, retaining Rename On and original Parts. The same move without archive generated the duplicate and Save remained enabled after destination loaded. Save completed; list displayed 143346 and existing 141125 Active under the same name and destination. The list was not reloaded before deletion; persistence beyond the displayed post-save list was not independently verified.
- Cleanup: 143346 deleted and displayed Deleted after reload, while 141125 remained Active; audit and deleted-record residue remain. Original settings restored via Save and reread after reload: Unique Device On, Rename On, Parts Project/Subsite / Model / Not Used, Unique Map Off. Search rtmp restored and reread after reload. No ADO write. Results are observations, not blanket parity or BA approval.

### P-NAM14 — Bulk Smartphone Move with Archive (2026-12-03)
QA build 5.0.0.1250, Manage > Devices. Two newly created Active Smartphones 143347 and 143348 with distinct names AI_QA_TEST_NAM13_BULK_A/B were selected. Rename On, Unique Device On, Parts Project/Subsite / Model / Not Used: with Archive and destination AI_QA_TEST_ROUTE_DEFAULTS_20261119, the Access step had no Device Name field; after destination loaded, Save became disabled without a displayed explanation. Cancelled; cause not established. With only Unique Device changed and saved Off, same two devices and destination, Archive selected and Target None, Save enabled after loading; the Move completed. After reload and eventual completion, original IDs 143347/143348 were Active at destination with their original names, and new IDs 143349/143350 were Archived in source AI_QA_TEST_DEVSET_DEST_20261126 with original name plus ` - Archived 2026/12/03`. This establishes only this two-Smartphone Manage case and Unique Off; no approved expected rule or cross-type parity inferred. Cleanup: all four IDs displayed Deleted after bulk deletion and reload. Unique Device restored On via Save and all naming fields reread after reload; search rtmp restored and reread. Deleted records and audit residue remain.

### P-NAM15 â€” Representative evidence and derived test design (2026-12-03)
CLAR-NAMCONV-041 (QA lead, 2026-12-03): use representative probe outcomes to derive expectations for the scoped Camera, Smartphone, Smartwatch and Tracker cases across Manage, Main Map and Dashboard, without repeating the same probe for every type and entry. Derived expectations are test design, not proof of execution or entry-point availability.
- Q-036: P-NAM13-1 directly observed Target None omitted at Part 2 and Part 3, with a single underscore between Project and Model, in a cancelled Smartphone single Move without Archive. The same displayed-name expectation is derived for matching Target None cases across the scoped types and entries. First-position Target, other missing values and saved-name persistence were not observed by this probe.
- Q-037: Camera bulk Move without Archive retained original names with Rename On and Off, Unique On; Smartphone bulk Move with Archive retained the original names with Rename On, Unique Off (P-NAM14). The matching no-archive bulk name expectation is derived across scoped types and entries, conditional on the action being available. Other archive/toggle combinations are not established by these observations.
- Q-038: P-NAM13-2/3 observed a generated duplicate rejected with Unique On and accepted with Unique Off, both Rename On, Smartphone single Move without Archive. Matching expectations are derived across scoped types and entries; the On observation includes the message after blur, but exact message, save/reload persistence and other toggle/Archive combinations are not generalized. Existing written R2/R16 and CLAR-NAMCONV-039/040 govern uniqueness expectations.
- Smartwatch supplementary observation from the interrupted 2026-12-03 probe: single Move with Archive from Manage generated the destination Project_Smartwatch name; after Save and reload original ID 143351 appeared at the destination with that name while initially Archiving in progress, and new ID 143352 appeared Archived at the source with the default archive name. The original later displayed Active. Both were soft-deleted, and both displayed Deleted after reload. No other type or entry was directly tested by this observation.

### P-NAM16 — Target None in first position (2026-12-03)
On QA build 5.0.0.1250, Unique Device On, Rename On, saved Parts Target / Model / Project/Subsite. A new Smartphone 143353 in 00 Vu Project 06/25/2024 had Target None. Manage single Move without Archive displayed `Smartphone_00 Vu Project 06/25/2024`, with no leading underscore and one separator. Cancelled without Save; persistence is not established. Under CLAR-NAMCONV-041, derive the matching displayed-name expectation for the scoped device types and entries, without claiming those cases were executed. Settings were restored and reread after reload before starting the next probe. Subsequently Rename was saved Off for Q-038 and browser access became unavailable before it could be restored; fixture 143353 remained Active at its source. Restore Rename On and clean the fixture after reconnecting.

### P-NAM17 - Rename Off, manual duplicate and unchanged name (2026-12-03)
QA build 5.0.0.1250, Manage > Devices, Smartphone 143354, Rename Off and Require Unique Device Names On. In single Move without Archive from 00 Vu Project 06/25/2024 to AI_QA_TEST_DEVSET_DEST_20261126, the original name remained in the name field. Manually entering the name of an existing Active Camera in that destination showed 'The Device Name is already in use.' and disabled Save. Restoring the original unique name enabled Save; after Save and reload, ID 143354 remained Active at the destination with the original name. Cross-type manual duplicate observation only; generated duplicate, Unique Off, Archive and other entry availability remain open. Under CLAR-NAMCONV-041 the matching manual-duplicate expectation is derived for scoped types and entry points; these cases remain Not Run. Rename restored On by Save and reread after reload; fixture soft-deleted and reread Deleted; search rtmp restored and reread. Audit and deleted record remain.

### P-NAM19 - Rename Off and Unique Off, manually entered duplicate (2026-12-03)
On QA build 5.0.0.1250, Manage > Devices, Smartphone 143356 was moved without Archive from 00 Vu Project 06/25/2024 to AI_QA_TEST_DEVSET_DEST_20261126 with Rename Device When Moved Off and Require Unique Device Names Off. Its original name was displayed initially; a manually entered name matching Active Cameras in the destination left Save enabled. After Save and reload, Smartphone 143356 and Cameras 23152 and 23153 were Active at the destination with the same name. Under CLAR-NAMCONV-041, derive the manual-name expectation for the scoped types and entries where the same flow is available; this is test design, not execution or proof of availability. Archive, other collision scopes and generated-name behavior are not established by this probe. Both switches restored On via Save and reread after reload; all original Parts and Unique Map were reread. Fixture 143356 soft-deleted and reread Deleted after reload; search rtmp restored and reread. Audit and deleted-record residue remain.

### P-NAM20 - Blank Camera Serial input is not a missing effective value (2026-12-03)
QA build 5.0.0.1250: New IP Camera 23331 had Serial Number left blank at creation and appeared Active in the list with Serial 23331. With Rename On, Unique Device On and Parts Project/Subsite / IMEI-Serial / Not Used, Manage single Move without Archive showed 00 Vu Project 06/25/2024_23331 at the initial Access step. Cancelled; no Move Save or missing-effective-value behavior was established. A blank input alone is not a suitable empty-Serial fixture for this observed Camera flow. Other device types and entries are not established. Part 2 was saved back to Model but post-reload reread and camera cleanup remain pending due to browser disconnection; search restore also pending.

### P-NAM21 - Tracker LBS missing-identifier fixture feasibility (2026-12-03)
QA build 5.0.0.1250, Manage > Devices > New Tracker: entered a synthetic name and selected model LBS. The identifier label changed from IMEI to CaseId or Phone. Leaving it blank and blurring showed 'CaseId or Phone is required'; Next remained disabled. Cancelled; no record created or Move attempted. This does not establish whether an effective IMEI/Serial can be missing or what Naming generates; other Tracker models and entries remain unverified.

### P-NAM-20261204-10 — Main Map right-click Geofence duplicate with Unique Off

QA build 5.0.0.1250, 2026-12-04: user opened Main Map right-click > Create Map Element > Geofence > Rectangular and returned control. With Require Unique Map Element Names Off reread in Settings, drew a rectangle; the New Geofence Details accepted `AI_QA_TEST_NAM_1204_GF1` and enabled Next. Selected project `AI_QA_TEST_DEVSET_DEST_20261126` in Access and clicked Create. Manage > Map Elements listed new Geofence 57710 alongside Geofences 57706–57709, with the same name and project; all five appeared after reloading the list. The list search was cleared and reread empty. All records are retained at the user's direction. No saved Naming setting changed. This observation covers the right-click rectangular Geofence entry with Unique Off and same-type duplicates only; other types, other entries, Unique On and validation wording are not directly observed. Main Map original extent remains unknown.

### P-NAM-20261204-11 — Project Devices entry to Smartphone details

QA build 5.0.0.1250, 2026-12-04: in project `AI_QA_TEST_ROUTE_DEFAULTS_20261119` > Devices, searching `Smartphone_Smartphone_Smartphone` returned Active Smartphone 143662 with that name, the same project and Fixed Asset ID `AI_QA_TEST_NAM_1204_FA1`. Its row Quick Actions included Move Device. Clicking its name opened Overview with the project return path; expanding Device Details showed Device Name as an editable field containing `Smartphone_Smartphone_Smartphone`. No edit or Move was saved. The original project Devices search `AI_QA_TEST_R49_WATCH_1203` was restored and visually reread. This establishes the entry and field availability for this user and Smartphone only, not Edit validation, save, other roles, types or entry points.

### P-NAM-20261204-12 — Project Devices Smartphone Move without Archive

QA build 5.0.0.1250, 2026-12-04; Settings reread Unique Device On, Rename On, Parts Project/Subsite / Model / Not Used. In `AI_QA_TEST_ROUTE_DEFAULTS_20261119` > Devices, opened Quick Actions > Move Device for Active Smartphone 143662 `Smartphone_Smartphone_Smartphone`, selected Move without archiving and destination `AI_QA_TEST_DEVSET_DEST_20261126`. The generated name `AI_QA_TEST_DEVSET_DEST_20261126_Smartphone` initially showed Save enabled; after destination finished loading Save was disabled, and on blur the field displayed `The Device Name is already in use.` No independent lookup established the conflicting record. Replaced the name with `AI_QA_TEST_NAM_1204_PROJECT_MOVE`; Save completed. After reloading Manage > Devices, ID 143662 was Active with that manually entered name and destination project. The device is retained there per user instruction. Project Devices search was restored to `AI_QA_TEST_R49_WATCH_1203`; Manage Devices search restored to `AI_QA_TEST_NAM20_CAMERA`, both visually reread. No setting was changed; audit residue remains. This does not establish behavior for Archive, Rename Off, other entries, types or roles.

### P-NAM-20261204-13 — Main Map List View lookup limitation

QA build 5.0.0.1250, 2026-12-04: opened Main Map List View at the then-current world-scale extent and searched for the renamed Smartphone `AI_QA_TEST_NAM_1204_PROJECT_MOVE` (143662). The panel displayed `No results, zoom out on the map or adjust the filter.` Its Overview had shown No Data Available on its device map in P-11; the reason for the missing Map List View result was not established. Move entry, label behavior and persistence on Main Map are therefore NOT VERIFIED; no defect verdict. Cleared the list search and closed List View, restoring its initial closed state. Original map extent from before P-09 remains unknown.

### P-NAM-20261204-14 — Part 3 retention across Part 2 Not Used Save/reload

QA build 5.0.0.1250, 2026-12-04. Original Settings: Unique Device On, Rename On, Parts Project/Subsite / Model / Not Used, preview Project/Subsite_Model, Unique Map Off. Set Part 3 IMEI/Serial and saved; set Part 2 Not Used, which hid Part 3, and saved. After reloading Settings, Part 2 remained Not Used and Part 3 was hidden; choosing Model for Part 2 showed Part 3 IMEI/Serial and preview Project/Subsite_Model_IMEI/Serial. This establishes the prior Part 3 value was retained through the intervening save/reload for this exact sequence; BA intended behavior remains Q-003. Restored Parts Project/Subsite / Model / Not Used by Save, reloaded and reread both switches, all three Parts, preview and Unique Map; all matched original. Audit entries are expected residue but were not inspected in this probe.

### P-NAM-20261204-15 — Site Custom Viewer role definition only

QA build 5.0.0.1250, 2026-12-04: privileged account opened Settings > Security Policies > Security Roles > Site Custom Viewer. The definition states read-only access and inheritance to child Subsites. Its Devices row showed View All, Edit None, Create unchecked, Actions Custom and Archive All; Map Elements showed View checked, Edit and Create unchecked, Actions Custom and Delete unchecked; Main Menu & Toolbars View All. Custom action details were not opened. This is a role definition observation, not a restricted-user session or a Naming/Move/Edit permission verdict. Assignment, effective permissions, overlap with other roles, Settings access and actual entry behavior remain unverified. Role was collapsed again and not modified.

### P-NAM-20261204-16 — Bulk Smartphone Move without Archive: Save disabled

QA build 5.0.0.1250, 2026-12-04; Unique Device On, Rename On, Parts Project/Subsite / Model / Not Used. Created two synthetic Smartphones in `AI_QA_TEST_DEVSET_DEST_20261126`: 143709 `AI_QA_TEST_NAM_1204_BULK1` and 143710 `AI_QA_TEST_NAM_1204_BULK2`, both Active. Filtered list to these two, used Bulk Select, confirmed `2 items selected`, opened Move Device, chose without archiving and destination `AI_QA_TEST_ROUTE_DEFAULTS_20261119`. Save briefly appeared enabled during destination loading, then disabled once Target None appeared. First click did not complete a move; cancelled. After reload both IDs remained Active at source with original names. Repeated the same selection and destination once after reload; Save again became disabled after loading, so cancelled. Cause and expected behavior not established; actual bulk move and destination persistence NOT TESTED. The two records are retained per user instruction. Manage Devices search restored to `AI_QA_TEST_NAM20_CAMERA` and visually reread; no Naming setting changed.

### P-NAM-20261204-17 — Bulk Smartphone Move, Rename Off, without Archive

QA build 5.0.0.1250, 2026-12-04. With Unique Device On, Rename Device When Moved saved Off, selected Smartphones 143709 `AI_QA_TEST_NAM_1204_BULK1` and 143710 `AI_QA_TEST_NAM_1204_BULK2` in Manage > Devices; moved both without Archive from `AI_QA_TEST_DEVSET_DEST_20261126` to `AI_QA_TEST_ROUTE_DEFAULTS_20261119`. After Save and reload both original IDs appeared Active at the destination with their original names. Both retained per user instruction. Restored Rename On by Save, reloaded and reread Unique Device On, Rename On, Parts Project/Subsite / Model / Not Used, preview Project/Subsite_Model, Unique Map Off. Manage search was reset to `AI_QA_TEST_NAM20_CAMERA` but not reread after this probe. Audit residue expected, not inspected. Other settings, archive modes, entries and types remain unverified; representative derivation is not execution.

### P-NAM-20261204-18 — Manage Geofence Edit, Unique Map On

QA build 5.0.0.1250, 2026-12-04. Original Unique Map Off; enabled and saved On. Manage > Map Elements > Geofence 57710 details: edited `AI_QA_TEST_NAM_1204_GF1` to `AI_QA_TEST_NAM_1204_GF_UNIQUE`, saved, reloaded and reread the unique name on the same ID. Then entered `AI_QA_TEST_NAM_1204_GF1`, already held by Geofences 57706–57709 in the same project; after blur no visible validation message and Save was enabled. Clicked Save: input still showed the attempted duplicate and Save/Cancel disappeared without a visible error in the observed UI; after reload the stored name remained `AI_QA_TEST_NAM_1204_GF_UNIQUE`. No network response was inspected, and this observation does not establish the error cause or intended feedback; Q-018 and existing bug 164128 remain relevant. Restored Unique Map Off by Save/reload and reread all original Naming values. Restored Geofence 57710 name to `AI_QA_TEST_NAM_1204_GF1` and reread after reload; all fixtures retained. Map Elements search restored empty and reread after reload. Audit changes remain; audit not inspected. This is one Geofence Manage Details scenario only; other entries, collision scopes and types are not directly observed.

### P-NAM-20261204-19 — Project Map Elements Geofence Edit, Unique Off

QA build 5.0.0.1250, 2026-12-04; Unique Map Off restored and reread in P-18. Opened project `AI_QA_TEST_DEVSET_DEST_20261126` > Map Elements, selected Geofence 57710 through its name. Overview retained the Project return path and exposed Geofence Details > Name. Changed `AI_QA_TEST_NAM_1204_GF1` to `AI_QA_TEST_NAM_1204_PROJECT_EDIT`, saved and reread that name after reloading the detail. Changed it back to `AI_QA_TEST_NAM_1204_GF1`, already held by Geofences 57706–57709 in the same project; saved and reread the duplicate name on ID 57710 after reload. All items retained. Project Map Elements search and Project list search restored empty and reread after reload. No shared setting changed; audit residue expected and not inspected. This observation concerns the Project entry to the Geofence detail and same-type duplicate under Unique Off, not other types, entries or Unique On.

### P-NAM-20261204-20 — Project Devices single Move, Rename Off

QA build 5.0.0.1250, 2026-12-04: original Naming values were Unique Device On, Rename On, Project/Subsite / Model / Not Used, Unique Map Off. Saved Rename Off. Project `AI_QA_TEST_DEVSET_DEST_20261126` > Devices > Quick Actions > Move Device for Active Smartphone 143662 `AI_QA_TEST_NAM_1204_PROJECT_MOVE`; selected Move without archiving and destination `AI_QA_TEST_ROUTE_DEFAULTS_20261119`. The existing name remained in Device Name after destination loaded; saved without editing. Manage > Devices after reload showed the same ID Active at the destination with the same name. Retained per user direction. Rename restored On by Save; after reload all Naming values and preview matched original. Manage Devices search restored `AI_QA_TEST_NAM20_CAMERA` and Project 29217 Devices search restored empty; both reread after reload. Audit residue expected, not inspected. This is one Smartphone Project entry with Rename Off, Unique On and no Archive; it does not establish other settings, archive modes or entries.

### P-NAM-20261204-21 — Main Map Control Panel duplicate-name tree

QA build 5.0.0.1250, 2026-12-04: opened the initially closed Main Map Control Panel, expanded the existing mixed-selection `00 Bi Team` > `AI_QA_TEST_DEVSET_DEST_20261126` > Map Elements > Geofences without changing checkboxes. The tree displayed four visible child rows named `AI_QA_TEST_NAM_1204_GF1`, each with a Jump action. The Project and Manage lists previously displayed five Geofence IDs 57706–57710 with that name; no row IDs were visible in the tree, and loading/filtering/cause of the differing counts were not established. No verdict about completeness or defect is justified. Collapsed the expanded tree branches and closed the Control Panel; no checkbox changed and map extent was not changed by this observation. Original pre-P-09 map extent remains unknown. This shows the observed names in the tree only; actual map label, selecting items and other types remain unverified.

### P-NAM-20261204-22 — Smart Search for Geofence name

QA build 5.0.0.1251, 2026-12-04: from Main Map, entered exact synthetic Geofence name AI_QA_TEST_NAM_1204_GF1 in global Smart Search. It displayed No results found after loading. The previous build 1250 list observations showed IDs 57706–57710 with that name, but their current list state was not rechecked in this probe. Search scope, indexing, cause and expected result are not established; no defect verdict. Cancel Smart Search returned the global field to empty. No setting or fixture changed. The prior Main Map extent before P-09 remains unknown.


### P-NAM-20261204-23 — Manage list lookup for duplicate Geofences

QA build 5.0.0.1251, 2026-12-04: Manage > Map Elements initially had empty search. Five Geofence rows 57706–57710 showed AI_QA_TEST_NAM_1204_GF1 and project AI_QA_TEST_DEVSET_DEST_20261126. Searching that name displayed 5 Total and the same five IDs. Search was cleared and reread empty after reload. No fixture or setting changed. This confirms list presence at this time, but does not establish Smart Search scope or why P-22 returned no results.


### P-NAM-20261205-01 — Team Devices entry for Smartphone

QA build 5.0.0.1251, 2026-12-05. Original Naming settings read Unique Device On, Rename On, Parts Project/Subsite / Model / Not Used and Unique Map Off. Manage > Teams > 00 Bi Team (6269) > Devices: search found Active Smartphone 143662 AI_QA_TEST_NAM_1204_PROJECT_MOVE in AI_QA_TEST_ROUTE_DEFAULTS_20261119. Quick Actions > Move Device opened the Archive step, initially Archive selected; selecting Move without archiving and Next opened Access with destination unchanged, Target None and Device Name AI_QA_TEST_ROUTE_DEFAULTS_20261119_Smartphone. Cancelled without Save. Clicking the name opened Overview with Team Devices return path; Device Details exposed the editable current Device Name. No name edit, validation, destination change or Move was saved. Team Devices search restored to AI_QA_TEST_R49_TRACKER_1203 and reread after reload; Team list search remained 00 Bi Team. These observations establish the Team entry and displayed name only; no saved result, other type or location is implied.


### P-NAM-20261205-02 — Team Devices single Move without Archive

QA build 5.0.0.1251, 2026-12-05; Unique Device On, Rename On, Parts Project/Subsite / Model / Not Used, Unique Map Off as read in P-01. Team 00 Bi Team > Devices > Smartphone 143662 AI_QA_TEST_NAM_1204_PROJECT_MOVE, originally Active in AI_QA_TEST_ROUTE_DEFAULTS_20261119: Quick Actions > Move Device, selected Move without archiving, chose destination AI_QA_TEST_DEVSET_DEST_20261126. Device Name generated AI_QA_TEST_DEVSET_DEST_20261126_Smartphone; after destination loaded and field blur Save was enabled. Saved without changing the generated name. Team Devices list search showed ID 143662 Active at that destination with the generated name; same fields reread after reload. Retained per user. Team Devices search restored AI_QA_TEST_R49_TRACKER_1203 and reread after reload. No setting changed; audit residue expected, audit not inspected. Only this Team entry, Smartphone and configuration observed; other types derived only under QA lead decision, not directly tested.


### P-NAM-20261205-03 — Team Devices Smartphone unique-name Edit

QA build 5.0.0.1251, 2026-12-05; Unique Device On as read in P-01. Team 6269 > Devices > Smartphone 143662 > Overview > Device Details: saved AI_QA_TEST_NAM_1205_TEAM_EDIT, reread after reload on that ID. Saved original AI_QA_TEST_DEVSET_DEST_20261126_Smartphone back and reread Device Name after reload. Team Devices search restored AI_QA_TEST_R49_TRACKER_1203 and reread after reload. No settings changed; fixture kept at destination from P-02. Audit residue expected, not inspected. This observes unique-name edit via Team, not duplicate validation, other types or roles.


### P-NAM-20261205-04 — Team Devices Smartphone name under Unique Off

QA build 5.0.0.1251, 2026-12-05. Baseline Unique Device On, Rename On, Parts Project/Subsite / Model / Not Used, Unique Map Off. Saved Unique Device Off. From Team 6269 Devices, Smartphone 143662 Overview > Device Details: saved AI_QA_TEST_NAM_1204_BULK1 and reread that value after reload; then saved original AI_QA_TEST_DEVSET_DEST_20261126_Smartphone and reread after reload. After restoration, Manage Devices list search showed Smartphone 143709 Active with AI_QA_TEST_NAM_1204_BULK1 in AI_QA_TEST_ROUTE_DEFAULTS_20261119. Reference was not independently reread during the temporary rename, so simultaneous duplicate state is not proven. Unique Device restored On by Save, reload and reread; Rename On, all three Parts and Unique Map Off matched original. Team search AI_QA_TEST_R49_TRACKER_1203 and Manage search AI_QA_TEST_NAM20_CAMERA restored and reread after reload. Records retained; audit residue expected, not inspected. Exact scope: Team entry, one Smartphone edit under Unique Off; no uniqueness verdict for concurrent records.


### P-NAM-20261205-05 — Team Devices single Move, Rename Off

QA build 5.0.0.1251, 2026-12-05. Original Naming Unique Device On, Rename On, Parts Project/Subsite / Model / Not Used, Unique Map Off. Saved Rename Off. Team 6269 > Devices: Smartphone 143662 initially Active in AI_QA_TEST_DEVSET_DEST_20261126 as AI_QA_TEST_DEVSET_DEST_20261126_Smartphone. Quick Actions > Move Device > Move without archiving > Access: chose AI_QA_TEST_ROUTE_DEFAULTS_20261119, retained the original Device Name, and saved without manual edit. Team list after reload showed the same ID and name Active at the new destination. Kept per user. Team Devices search restored AI_QA_TEST_R49_TRACKER_1203 and reread after reload. Rename restored On by Save/reload and all original settings and preview reread. Audit residue expected; audit not inspected. This observation is limited to Team entry, one Smartphone, Rename Off / Unique On, no archive.


### P-NAM-20261205-06 — Project Geofence Create under Unique On

QA build 5.0.0.1251, 2026-12-05. Baseline Unique Device On, Rename On, Parts Project/Subsite / Model / Not Used, Unique Map Off; saved Unique Map On. Project AI_QA_TEST_DEVSET_DEST_20261126 > Map Elements list displayed Geofences 57706–57710 named AI_QA_TEST_NAM_1204_GF1. New Map Element > Geofence, drew a rectangle; entered that same-type duplicate. After blur and validation settled, Next was disabled with no visible message. Changed to AI_QA_TEST_NAM_1205_PROJECT_UNIQUE; Next enabled, Access selected the same project, Create saved; Geofence 57711 appeared with that name, type and project in Project list after reload. Retained per user. Unique Map restored Off by Save/reload; all original Naming values and preview reread. Project Map Elements search was empty before/after; no filter changed. Audit residue expected, not inspected. Prior pre-P-09 Main Map extent remains unknown; this was Project creation map. This does not establish intended validation message or another type/entry. Bug 164126 concerns Manage New Geofence missing-message case; its exact Manage scenario was not repeated.


### P-NAM-20261205-07 — Project Geofence duplicate-name Edit under Unique On

QA build 5.0.0.1251, 2026-12-05. Saved Unique Map On. Project 29217 > Map Elements > Geofence 57711 AI_QA_TEST_NAM_1205_PROJECT_UNIQUE: changed Name to same-type AI_QA_TEST_NAM_1204_GF1. After blur Save was enabled, with no visible validation; clicked Save. The attempted text remained displayed and Save/Cancel disappeared without visible error. After reloading the Geofence detail, the original AI_QA_TEST_NAM_1205_PROJECT_UNIQUE appeared: the attempted duplicate did not persist. Network response and intended feedback were not established; do not assume a shared cause with 164128. Unique Map restored Off by Save/reload; full baseline reread: Unique Device On, Rename On, Parts Project/Subsite / Model / Not Used, Unique Map Off. Geofence 57711 and the other fixtures retained; audit residue expected, not inspected. This observation is limited to the Project entry and Geofence edit.

### P-NAM-20261205-08 — Main Map toolbar Geofence Create under Unique On

QA build 5.0.0.1251, 2026-12-05. Original Naming settings Unique Device On, Rename On, Parts Project/Subsite / Model / Not Used, Unique Map Off; saved Unique Map On. Main Map toolbar > Create a rectangular geofence, drew a rectangle and entered existing same-type AI_QA_TEST_NAM_1204_GF1. After leaving the Name field by Tab, Next was disabled and the visible message was "The Name is already in use." Replaced it with AI_QA_TEST_NAM_1205_MAIN_UNIQUE; Next enabled, selected project AI_QA_TEST_DEVSET_DEST_20261126 in Access and clicked Create. Manage > Map Elements after reload showed Geofence 57712 with that name and project. Retained; 57706–57710 also visible with original name. Unique Map restored Off via Save/reload and all Naming values reread. Manage Map Elements search restored empty and reread after reload. No deliberate pan or zoom; pre-P-09 map extent remains unknown. Audit residue expected, audit not inspected. Observation is Main Map toolbar entry, same-type duplicate and unique replacement only; right-click and other types are not directly established by this probe. Intended wording is not established by observation alone.

### P-NAM-20261205-09 — Subsite Geofence Create under Unique Off

QA build 5.0.0.1251, 2026-12-05. Baseline from P-08: Unique Device On, Rename On, Parts Project/Subsite / Model / Not Used, Unique Map Off; no settings changed during this probe. Created and retained Site 28658 AI_QA_TEST_NAM_1205_SITE and child Subsite 40529 AI_QA_TEST_NAM_1205_SUBSITE. Subsite > Map Elements > New Map Element > Geofence: chose rectangular geometry, drew on creation map, entered AI_QA_TEST_NAM_1204_GF1 already used by Geofences 57706–57710 in a different Project; after Tab, Next was enabled. Access preselected the synthetic Subsite; Create saved. Subsite list showed Geofence 57713 with that name and Subsite after reload. Kept all fixtures. Site list search restored Blank Site 3 and Subsite list search Blank Subsite; latter reread after reload and Site search reread on return. Subsite Map Elements search remained empty. Audit residue expected, not inspected; no notification sent. Observation covers Subsite Create with same-type duplicate across different access scopes under Unique Off; no same-Subsite reference was present, and Unique On, edit, other types and intended scope remain unverified.

### P-NAM-20261205-10 — Subsite Geofence Create under Unique On

QA build 5.0.0.1251, 2026-12-05. Original Naming Unique Device On, Rename On, Parts Project/Subsite / Model / Not Used, Unique Map Off; saved Unique Map On. Subsite 40529 Map Elements listed Geofence 57713 AI_QA_TEST_NAM_1204_GF1. New Map Element > Geofence > rectangular geometry: entered that same-type name, pressed Tab and waited for validation. Next became disabled, Name had red outline and no readable error message was visible in the screenshot or accessibility state. Replaced name with AI_QA_TEST_NAM_1205_SUB_UNIQUE; Next enabled, Access preselected the same Subsite and Create saved. Subsite list after reload showed original 57713 and new Geofence 57714 with their names and Subsite. Both retained. Unique Map restored Off by Save/reload; all original Naming values and preview reread. Subsite list search remained empty; no filter changed. Audit residue expected, not inspected. Observation is this Subsite Create entry, same-type duplicate and unique replacement only. Intended feedback wording/presentation and other types remain open.

### P-NAM-20261205-11 — Subsite Geofence Edit under Unique Off

QA build 5.0.0.1251, 2026-12-05. Naming baseline after P-10: Unique Device On, Rename On, Parts Project/Subsite / Model / Not Used, Unique Map Off; no settings changed. Subsite 40529 > Map Elements > Geofence 57714 Overview: changed Name from AI_QA_TEST_NAM_1205_SUB_UNIQUE to AI_QA_TEST_NAM_1204_GF1, already held by Geofence 57713 in the same Subsite. Save succeeded and the new name persisted on 57714 after reload. Returned to the Subsite list: both IDs 57713 and 57714 simultaneously showed AI_QA_TEST_NAM_1204_GF1 as Geofence in that Subsite. Reopened 57714, restored AI_QA_TEST_NAM_1205_SUB_UNIQUE via Save and reread after reload. Both retained; Subsite list search remained empty. Audit residue expected, audit not inspected. Unique On edit and other element types remain unverified.

### P-NAM-20261205-12 — Subsite Geofence duplicate-name Edit under Unique On

QA build 5.0.0.1251, 2026-12-05. Original Naming Unique Device On, Rename On, Parts Project/Subsite / Model / Not Used, Unique Map Off; saved Unique Map On. Opened Geofence 57714 via Subsite 40529 return path; its original Name was AI_QA_TEST_NAM_1205_SUB_UNIQUE. Changed Name to AI_QA_TEST_NAM_1204_GF1 held by same-Subsite Geofence 57713, pressed Tab; Save enabled without visible error. Clicked Save: attempted text remained in the field while Save/Cancel disappeared, with no visible error. Reload restored the original unique name on 57714; duplicate did not persist. Network response and intended feedback were not inspected; do not assume a common cause with another bug. Unique Map restored Off by Save/reload and all baseline values reread. Both Geofences retained, no search changed. Audit residue expected, audit not inspected. Unique-name edit under Unique On and other types remain unverified.

### P-NAM-20261205-13 — Subsite same-type duplicate Create under Unique Off

QA build 5.0.0.1251, 2026-12-05; Unique Map Off reread after P-12, no settings changed. In Subsite 40529 Map Elements, Geofence 57713 already had AI_QA_TEST_NAM_1204_GF1. New Map Element > Geofence > rectangular geometry: first drawing showed Invalid coordinates and was cancelled without saving; a second rectangle opened Details. Entered the same name and pressed Tab; Next enabled. Access preselected the Subsite and Create saved. After reload the Subsite list showed IDs 57713 and 57715 with the same name, Geofence type and Subsite; 57714 retained its unique name. All fixtures retained; list search empty. Audit residue expected, not inspected. This observes same-type same-Subsite Create with Unique Off only.
### P-NAM-20261205-14 — Subsite Smartphone edit entry

On QA build 5.0.0.1251, Subsite 40529 Devices initially showed an empty search and no devices. New Device > Smartphone created and retained Active Smartphone 144112 `AI_QA_TEST_NAM_1205_SUB_PHONE`, Fixed Asset ID `AI_QA_TEST_NAM_1205_SUB_FAID`, under `AI_QA_TEST_NAM_1205_SUBSITE`; the list showed its ID, name, status and access after reload. Opening the name from Subsite Devices led to Overview > Device Details with an editable Device Name. Saved `AI_QA_TEST_NAM_1205_SUB_EDIT`, reloaded and reread that name; restored `AI_QA_TEST_NAM_1205_SUB_PHONE` with Save and reread after reload. The Subsite Devices list subsequently showed the original name and Active ID, with search empty. No Naming settings were changed or reread during this probe; no inference is made about the current toggle values, duplicate validation, other types, roles or entries. Audit residue is expected but was not inspected. Subsite Map Elements was returned to its original tab and empty search. This is an observation, not a test-case execution.
### P-NAM-20261205-15 — Subsite Smartphone duplicate edit

On QA build 5.0.0.1251, Naming was reread before the probe: Unique Device On, Rename On, Parts Project/Subsite / Model / Not Used, preview Project/Subsite_Model, Unique Map Off. Created and kept Active reference Smartphone 144113 `AI_QA_TEST_NAM_1205_SUB_REF` in Subsite 40529, Fixed Asset ID `AI_QA_TEST_NAM_1205_SUB_REF_FAID`. Subsite Devices listed reference 144113 and subject 144112 with distinct names. From subject Overview > Device Details entered the reference name and moved focus away: the field had a red outline and Save was disabled; no readable message appeared in the visible field area or accessibility tree. Cancelled without Save. Following reload, the list showed both IDs Active with their original distinct names. No Naming setting changed. Both fixtures retained, Subsite Devices and Map Elements searches empty, and original Map Elements tab restored. Audit residue from reference creation expected, not inspected. This observes one Subsite Smartphone duplicate edit under Unique On; it does not establish other types, roles, wording requirements, or server behavior after an attempted Save.
### P-NAM-20261205-16 — Subsite Smartphone duplicate edit with Unique Off

On QA build 5.0.0.1251, original Naming settings were Unique Device On, Rename On, Parts Project/Subsite / Model / Not Used, preview Project/Subsite_Model and Unique Map Off. Saved Unique Device Off and reread it after reload. Subsite 40529 Devices listed Active Smartphones 144112 `AI_QA_TEST_NAM_1205_SUB_PHONE` and 144113 `AI_QA_TEST_NAM_1205_SUB_REF` before the edit. Through 144112 Overview > Device Details, changed its name to the reference name and saved. After reload, the subject showed that name; the Subsite Devices list then simultaneously showed both Active IDs with `AI_QA_TEST_NAM_1205_SUB_REF`. Restored 144112 to `AI_QA_TEST_NAM_1205_SUB_PHONE` by Save and reread after reload. Restored Unique Device On by Save and reread all original Naming values after reload. Both fixtures retained, Subsite Devices and Map Elements searches empty, original Map Elements tab restored. Audit residue expected, not inspected. This observes one Subsite Smartphone duplicate edit under Unique Off, not other types, roles or entry points.
### P-NAM-20261205-17 — Site Smartphone edit entry

On QA build 5.0.0.1251, Site 28658 Devices showed Active Smartphones 144112 and 144113 belonging to its Subsite 40529; the Site Devices search was empty. From Site Devices, opened 144112 Overview > Device Details and saved unique name `AI_QA_TEST_NAM_1205_SITE_EDIT`; the name was reread after reload. Restored its original `AI_QA_TEST_NAM_1205_SUB_PHONE` with Save and reread after reload. No Naming setting changed during this probe; the prior P-16 restore established Unique Device On, Rename On, Parts Project/Subsite / Model / Not Used and Unique Map Off. Manage Sites search `Blank Site 3` was restored and reread after reload; original Subsite Map Elements tab and its empty search were restored. Both Smartphones kept, audit residue expected but not inspected. This observation establishes one Site entry and unique edit only, not duplicate validation, other types or roles.
### P-NAM-20261205-18 — Site Smartphone duplicate edit

On QA build 5.0.0.1251, Site 28658 Devices showed Active subject 144112 `AI_QA_TEST_NAM_1205_SUB_PHONE` and reference 144113 `AI_QA_TEST_NAM_1205_SUB_REF`. The prior P-16 restore established Unique Device On; no Naming settings changed since. Through Site Devices > subject Overview > Device Details entered the reference name and moved focus away: the field showed a red outline, Save was disabled, and no readable message appeared in the visible field area or accessibility tree. Cancelled without Save; after list reload both IDs appeared Active with their distinct original names. No setting or search changed; Site Devices and Subsite Map Elements searches empty and original Map Elements tab restored. Both fixtures retained. No new audit change was inspected. This is one Site Smartphone duplicate edit; intended feedback, other types and roles remain unverified.

### P-NAM-20261205-19 — Main Map Edit mode toolbar, entry-only observation

QA build 5.0.0.1251, 2026-12-05 approximately 21:59–22:00 ICT. Opened a temporary Chrome tab on the QA environment and navigated to Main Map. The drawing toolbar exposed a link labelled Edit mode. Clicked it twice; the accessibility text did not establish its active state, and no Geofence or other item editor was opened. No name, setting or fixture was changed and no case was executed. The map initially displayed a world-scale extent while loading and later displayed a local extent without a deliberate pan/zoom; the exact historical pre-P-09 extent is unknown and restoration cannot be claimed. Closed the temporary tab. Q-031 remains open for selecting a specific element, editor availability, Save and persistence at this entry, popup and Control Panel.
### P-NAM-20261205-20 — Dashboard Device Tracker Smartphone Move entry and preview

QA build 5.0.0.1251, 2026-12-05 approximately 22:18–22:20 ICT. In the existing Vu Dashboard 1223 (ID 8002), the Device Tracker widget displayed an existing non-synthetic Smartphone. Quick Actions > Manage Device opened its modal; under Overview, the access entry Actions Menu > Move opened the single Move wizard. Archive was initially selected; selecting Move without archiving and Next opened Access. Once loaded, the current Project and Target None were shown, and Device Name displayed the current Project name joined to Smartphone with an underscore; Save was enabled. Cancelled without Save, closed the device modal and temporary tab. No destination, device name, shared setting or record was changed, no command/notification was sent. Naming settings were not read during this observation, so do not infer the active switch or exact Parts. This establishes this Dashboard Smartphone entry and one current-project preview only; destination change, other types, Rename/Unique combinations, Archive and Save/reload persistence remain open. Dashboard list search remained the previously observed Vu Dashboard 1223; map view state was not deliberately changed and historical pre-P-09 extent remains unknown. Q-029 is partial, not resolved.

### P-NAM-20261205-21 — Dashboard Smartphone destination preview

QA build 5.0.0.1251, 2026-12-05 around 22:28 ICT. In Dashboard 8002 Device Tracker, Quick Actions > Manage Device > Overview access Actions Menu > Move, select Move without archiving and Next. The existing non-synthetic Smartphone initially showed current Project and a Project_Smartphone Device Name. Selecting the existing AI_QA_TEST_DEVSET_DEST_20261126 destination changed the displayed Device Name to AI_QA_TEST_DEVSET_DEST_20261126_Smartphone. Cancelled the wizard and closed the modal and temporary tab; no Save, device move, notification, command or setting change. Naming switches and Parts were not reread. This observes preview only for this device and destination, not persistence, validation, other types or settings; Q-029 remains partial. Historical Main Map extent remains unknown.


### P-NAM-20261205-22 — v41 default-state reread

2026-12-05 approximately 23:17 ICT, user-designated v41 workspace, build 5.0.0.1251, Vu Nguyen Testing User 23: Naming Convention showed Require Unique Device Names On, Rename Device When Moved Off and Require Unique Map Element Names On. Locally enabling Rename without Save showed Part 1 Not Used; Part 2, Part 3 and Default Device Naming were not displayed. Cancel returned Rename to Off; both Unique switches remained On. Panel and temporary tab closed; no Save or data creation. Earlier B5 had already observed an unsaved first-enable flow on this workspace, so this is a repeat observation, not proof of a first-ever interaction. The test cases remain Not Run.


### P-NAM-20261205-23 — Owned Dashboard Device Tracker direct Move preview

QA build 5.0.0.1251, 2026-12-05 approximately 23:25 ICT. Created authorized synthetic Smartphone 144114 AI_QA_TEST_NAMCONV_DASH_PHONE_20261205, Active at AI_QA_TEST_DEVSET_DEST_20261126, and added its Device Tracker widget to owned Personal Dashboard 8558. Widget Actions Menu > Move Device opened single Move. With no Archive, selecting AI_QA_TEST_NAM_1205_SUBSITE displayed AI_QA_TEST_NAM_1205_SUBSITE_Smartphone with Save enabled. Save was rejected by automatic review because that specific destination was not explicitly approved; wizard cancelled. No Move was saved, no notification or device command was sent. Current Naming values were Unique Device On, Rename On, Parts Project/Subsite / Model / Not Used, Unique Map Off; no settings changed. This establishes a separate direct Dashboard widget entry and a preview for this fixture only; persistence, other types and modes remain Q-029. Fixture and Dashboard retained. The previously recorded Manage Devices search was set back but not independently reread.
