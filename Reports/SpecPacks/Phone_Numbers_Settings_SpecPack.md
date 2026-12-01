# Spec Pack: Workspace Settings > General > Phone Numbers

> Template v2. Không ghi mật khẩu, token, cookie, số điện thoại thật hay địa chỉ IP.

| Field | Value |
|---|---|
| Owner | Claude (QA) |
| Reviewer | Vu Nguyen |
| Date | 2026-11-30 |
| Build (Avatar > About) | 5.0.0.1246 trên cả QA và blank (ghi trong `Workspace\QA_Build_Version.md`) |
| Environment | QA https://qaweb360plus.360awareqa.com/ (chỉ đọc, mở dropdown rồi Escape) và workspace trống https://vublankv40.360awareqa.com/ (Save thật 3 lần, đã khôi phục United States +1 và đọc lại sau reload) |
| Account / role used | "Vu Nguyen Testing User 23" (Audit ghi username tài khoản QA mặc định) |
| Related ADO items | Story 129843 "KMI-12735 Phone Number Fields > Country Code Default"; Task 129844 (Impacted Areas), 129845 (Settings > General > Phone Numbers); Bug con 129925, 130044, 130053, 130080, 130081, 130096, 130113, 130117, 130123, 130240; bug sau: 152902, 153179, 157085, 157153 (task), 103434, 129582, 129588, 149520 |
| Status | Draft vòng 2 (2026-12-01), chờ Vu Nguyen review. Vòng 2 đã probe thêm trên QA: S5 Smartphone/Smartwatch, S7 Device Details, S8 Share Live Link, S10 Warrant. S9 Rules probe lần 2 qua trigger Route. OUT OF SCOPE (user rule 2026-12-01): Sensor Kit/Emitter/Receiver (S6), workspace types ngoài 360 Plus (S16), UI fr/ar (S17). NOT PROBED: Create Account page có ô Mobile (welcome-page từ lời mời không có Mobile, cần mật khẩu), Import room, workspace tạo mới hoàn toàn. Lần 3 đã probe thêm S12 Import và một phần S11. User loại khỏi phạm vi: role không có quyền Settings (S15), Save lỗi (B15) |
| Suggested ID prefix | TC-PHONE- |
| Attached files | Không (ảnh chỉ trong phiên) |

Tag: `[UI 1246]` đã thấy · `[REQ ADO nnn]` có trong ADO · `[GUESS]` suy đoán cần BA.
Trạng thái bug lấy từ index ADO lần sync gần nhất; **đọc lại live trước khi loại trừ hoặc báo bug**.

## 0. Scope
- Panel **Phone Numbers** (một select "Country Code Default *") trong Settings > General, và mọi ô số điện thoại MỚI lấy mã quốc gia mặc định từ setting này (danh sách impacted areas của Task 129844).
- Workspace types: chỉ 360 Plus. SRA/Track/Collect/Protect/AFP và Emitter/Receiver/Sensor Kit là OUT OF SCOPE (user rule 2026-12-01). Ghi nhận cũ, không probe lại: pack Devices B63 thấy panel Phone Numbers trên QASRA (build 1224) [UI 1224].
- Ngoài phạm vi: kiểm tra hợp lệ của số (thuộc Settings > General > SMS "Phone Number Validation"), gửi SMS thật, độ dài 50 ký tự (đã có báo cáo riêng `Reports\Phone_Number_50char_Impacted_Areas_Retest_20261120.md`).

## 1. Requirement baseline
| ID | Statement | Source | Tag |
|---|---|---|---|
| R1 | Cho phép đổi mã quốc gia mặc định cho mọi ô số điện thoại. | Task 129845 | [REQ ADO 129845] |
| R2 | Component Expansion Panel, nhãn "Phone Numbers". | Task 129845 | [REQ ADO 129845] |
| R3 | Select List, nhãn "Country Code Default*", danh sách giống Manage User > Mobile. | Task 129845 | [REQ ADO 129845] |
| R4 | Default: United States +1. | Task 129845; bug 129925 (default trống), 130044 (default Canada) | [REQ ADO 129845] |
| R5 | Ô hiển thị **chỉ mã số** (ví dụ "+1"), không hiện tên nước, kể cả khi nhiều nước trùng mã (khách on-premise như AFP biết mình ở nước nào). | Comment PO 2023-02-02 trên 129845 | [REQ ADO 129845] |
| R6 | Số điện thoại **mới** mặc định theo setting tại: Manage User > Phone; New User > Mobile; New Sensor Kit > Phone Number; New Smartphone / Smartwatch / Tracker > Device Mobile Number; Share Live Link > Recipients > Mobile Number; Rules > Recipients > Mobile Number; Warrant > Mobile Number (Warrant được PO xác nhận 2023-02-01). | Task 129844 + comment | [REQ ADO 129844] |
| R7 | Đổi setting phải ghi Audit ở All Events và Record Management. | Bug 130113, 130117 | [REQ ADO 130113] |
| R8 | Tracker > Setup tab > Phone number: mã quốc gia **không** lấy theo setting. | Bug 130240 (Closed Verified 2023) | [REQ ADO 130240] — mâu thuẫn với R6 và quan sát B9, xem Q1 |
| R9 | Đổi mã quốc gia không được hiện icon loading thừa. | Bug 152902 | [REQ ADO 152902] |
| R10 | Trang Create Account: ô Mobile phải theo setting Phone Numbers và SMS. | Bug 153179 (Closed, comment "Not fixed – this is a known issue") | [REQ ADO 153179] |
| R11 | Lưu số không được làm đổi mã quốc gia (ví dụ +1 thành +43 lấy từ 2 chữ số đầu của số). | Bug 157085, task 157153 (khách Toronto, SMS Eagle) | [REQ ADO 157085] |

## 2. UI inventory
| ID | Control (label) | Type | data-testid | Default state | Visible / Enabled when | Tag |
|---|---|---|---|---|---|---|
| U1 | Panel "Phone Numbers", mô tả "Configure the default country code for workspace" | mat-expansion-panel | workspace-settings-general-phone-numbers-panel | Đóng khi vào trang; thứ 7 trong 9 panel (Alerts, Date & Time, Devices, Encryption Key, Media Player, Naming Convention, **Phone Numbers**, SMS, Units of Measure) | Luôn | [UI 1246] |
| U2 | "Country Code Default *" | mat-select (không có ô tìm kiếm) | workspace-settings-general-phone-numbers-country-select | QA: "+1" (United States, giá trị team đặt). Blank: "+1" (United States, chưa ai đổi trong ledger) | Luôn enable; `aria-required` = false dù nhãn có dấu * | [UI 1246] |
| U3 | Danh sách quốc gia | mat-option, mỗi dòng "Tên nước" + span `kmi-phone-number-dial-code` "+mã" | (không có testid) | 243 mục, tên không trùng; xếp A-Z nhưng **"Åland Islands" nằm cuối sau Zimbabwe** | Khi mở select | [UI 1246] |
| U4 | Mã dùng chung | — | — | +1 x5 (Canada, Dominican Republic, Jamaica, Puerto Rico, United States), +44 x4, +61 x3, +590 x3, +599/+358/+39/+7/+262/+212/+47 x2 | — | [UI 1246] |
| U5 | Cancel | button | workspace-settings-general-phone-numbers-cancel-button | Ẩn | Chỉ hiện khi chọn nước khác giá trị đã lưu | [UI 1246] |
| U6 | Save | button | workspace-settings-general-phone-numbers-save-button | Ẩn | Như U5; disabled trong lúc lưu | [UI 1246] |
| U7 | i18n | `/assets/i18n/settings/general/en.json` khóa `phoneNumbers.phoneNumbers` "Phone Numbers", `.description`, `.countryCodeDefault` "Country Code Default *"; fr "Les numéros de téléphone", "Code pays par défaut *" | — | — | — | [UI 1246] |
| U8 | Thông báo | Không có toast thành công/thất bại, không có helper text, không tooltip | — | — | — | [UI 1246] |

## 2B. Impacted areas
| ID | Surface | Hiển thị / dùng gì | Probe status | Bug liên quan | Nhóm TC |
|---|---|---|---|---|---|
| S1 | Settings > General > Phone Numbers | Select + Save/Cancel | **Đã probe** QA (chỉ đọc) + blank (Save) 1246 | 129925, 130044, 152902 | A |
| S2 | Manage > Users > Invite User (New User) > Mobile | Mã mặc định của ô Mobile mới | **Đã probe** blank: setting Vietnam → "+84"; setting Canada → "+1" và dropdown chọn **Canada** (B8, B12) | 130080, 130123 | B |
| S3 | User overview / Profile > Mobile, Phone (số đã có) | Giữ mã đã lưu của số | **Đã probe** blank: setting +84 nhưng Profile vẫn "+1" của số đã lưu (B10) | 103434 (New), 157153, 129588 | B |
| S4 | Manage > Devices > New Tracker > Device Mobile Number | Mã mặc định | **Đã probe** blank: chọn Model "Geonautics T4+" → "+84" (B9) — trái R8, Q1 | 130081, 130240, 157085 | C |
| S5 | New Smartphone / Smartwatch > Device Mobile Number | Mã mặc định | **Đã probe** QA 5.0.0.1246 (2026-12-01): setting United States → cả hai hiện "+1"; setting Vietnam → cả hai hiện "+84" (B16) | 130081, 152135 | C |
| S6 | New Sensor Kit > Phone Number (và Emitter, Receiver) | Mã mặc định | **OUT OF SCOPE** (user rule 2026-12-01: không probe Emitter, Receiver, Sensor Kit) | 78326 (cũ) | — |
| S7 | Device Details > Overview > Device Mobile Number (sửa) | Giữ mã đã lưu khi Save | **Đã probe** QA (2026-12-01) trên fixture 141867 `AI_QA_TEST_DEVSET_LISTSEARCH_101`: số trống hiện mã mặc định theo setting (+84); nhập số, Save, reload: "+84 + số" giữ; đổi setting về +1: vẫn "+84" (B17, B18). Phụ: Save số tự điền Carrier (B19) | 157085, 148810 | C |
| S8 | Share Live Link > Recipients > Mobile Number | Mã mặc định của ô | **Đã probe** QA (2026-12-01): mở từ Device Details > Device Map > nút Share Live Link; setting Vietnam → ô Mobile Number "+84"; Cancel (không tạo link) (B20) | 130053, 130123, 35088 | D |
| S9 | Project > Rules > New Rule > Recipients > Mobile Number | Mã mặc định | **Đã probe** QA (2026-12-01, lần 2): project "00 Vu Web Plus Project 02/03/23 &" đã có rule cho SOS, Check-in, Collect, Geofence, FEMA, Device Specific, Note Submitted nên các trigger đó hiện "Conditions in use are disabled" (lần 1 bị chặn). Dùng trigger Route (All devices, Enter Route, route GA-FL Border) qua được Trigger > Alert > bước 4 Recipients: Mobile Number "+84" khi setting Vietnam; Cancel, không lưu rule (B21) | 130096, 129582 | D |
| S10 | Project > Warrants > Mobile Number | Mã mặc định | **Đã probe** QA (2026-12-01): New Warrant, điền Name + Target Singular + Warrant Days + Warrant Number rồi Next sang tab Recipients; setting Vietnam → "+84"; Cancel (không tạo warrant) (B20) | 129844 comment | D |
| S11 | Trang Create Account / welcome-page (đăng ký từ lời mời) > Mobile | Theo setting Phone Numbers + SMS | **Một phần** (2026-12-01): lời mời sinh ra từ Import (S12) tới Outlook của recipient được duyệt; trang welcome-page chỉ có Email (điền sẵn) và Create Password, **không có ô Mobile**, nên không thấy mã nào. Đi tiếp cần nhập mật khẩu (AI không nhập). Trang Create Account có ô Mobile của bug 153179 không tới được từ lời mời này: NOT PROBED (B24) | 153179 | B |
| S18 | Broadcast Events > Create > Recipients > Mobile Number (và template recipients, Smartphone picker) | Mã mặc định; chip đã lưu | **Đã probe** QA (2026-12-01): "+1"/"+84" theo setting; Draft giữ "+84900000012" sau khi đổi setting (B25). Template recipients và gửi thật: NOT PROBED (không gửi) | — | G |
| S19 | Quét bundle app (chunk có `kmi-phone-number`): Create Account / need-an-account, Sensor Kit (3 chunk, OUT OF SCOPE), Profile/update-avatar, Device Details, Device Setup, Worker info, recipients picker, Broadcast recipients, Settings Phone Numbers | Danh sách surface dùng chung component | Quét 1200 chunk (có thể chưa đủ). Chưa có trong pack trước: Broadcast (S18, đã probe), Worker info/Person Details (device: không có ô số, chỉ Full name, Age, Address), SMS configuration (NOT PROBED) | — | G |
| S12 | Import users (Manage > Users > Import > Import Data, Download Template) | Mã khi file thiếu mã | **Đã probe** QA (2026-12-01), setting Vietnam +84: template `users.xlsx` chỉ có 5 cột Name (Required), Email (Required), Title, Mobile và Phone (ghi "including country code, Example: 15712221212"), **không có cột Country code riêng**. Dòng Mobile "84900000002" thành "+84900000002"; dòng Mobile "900000003" (không mã) thành "+900000003": import không áp mã mặc định của setting, chỉ thêm "+" vào chuỗi số, không báo lỗi validation (B22, B23). "Import room" (77271, 149520): NOT PROBED | 77271, 149520 | E |
| S13 | Audit Logs > All Events và Record Management | Edit Record, Entity Type Settings, Entity Name "Phone Numbers", "Field(s) Changed: Phone Numbers: United States => Vietnam" (tên nước, không phải mã) | **Đã probe** blank: 3 lần Save = 3 dòng ở mỗi trang (B13) | 130113, 130117 | A |
| S14 | Settings > General > SMS (Phone Number Validation Strict/Warning) | Kiểm hợp lệ số theo mã đã chọn | NOT PROBED (ngoài phạm vi pack, chỉ ghi phụ thuộc) | 148113, 129582, 129588, 161184 | E |
| S15 | Security Roles: user không có quyền Settings | Ai thấy/sửa panel | NOT PROBED | — | F |
| S16 | Workspace types (SRA, Track, Collect, Protect, AFP) | Panel có mặt không | **OUT OF SCOPE** (user rule 2026-12-01: chỉ probe 360 Plus). Ghi nhận cũ, không probe lại: QASRA có panel (pack Devices B63, build 1224) [UI 1224] | — | — |
| S17 | Localization fr / ar | Nhãn panel | **OUT OF SCOPE** (user rule 2026-12-01: không probe UI fr/ar). Ghi nhận cũ, không probe lại: đã đọc file i18n fr (U7) | — | — |

## 3. Behavior
| ID | Action | Precondition | Result | Req | Tag |
|---|---|---|---|---|---|
| B1 | Mở panel | — | Hiện select với giá trị đã lưu dạng "+mã"; không có nút | R2, R5 | [UI 1246] |
| B2 | Mở select | — | 243 nước, mục đã lưu có dấu tick; không ô tìm kiếm; Escape đóng không đổi gì, không gửi request | R3 | [UI 1246] |
| B3 | Chọn nước khác | — | Ô hiện mã mới ("+84"), hiện Cancel + Save; không tự lưu | — | [UI 1246] |
| B4 | Cancel | B3 | Trở về giá trị đã lưu (kể cả khi đổi United States → Canada cùng +1: sau Cancel dropdown chọn lại United States), nút ẩn | — | [UI 1246] |
| B5 | Save | B3 | POST `SEPAGlobalSettings/SE.PatchOrgSetting` = 204, rồi GET `GetOrgSettingByKey(Key='PhoneNumbers')`; spinner trong panel ~0.5 s, Save disabled khi đang lưu; nút ẩn; **không toast** | R1 | [UI 1246] |
| B6 | Reload sau Save | B5 Vietnam | "+84", dropdown chọn Vietnam | R1 | [UI 1246] |
| B7 | Save nước trùng mã | Lưu Canada | Sau reload ô hiện "+1" và dropdown chọn **Canada** (lưu theo nước, không chỉ mã) | R5 | [UI 1246] |
| B8 | New User > Mobile | Setting Vietnam | Ô Mobile mới "+84", helper "Select country code and enter mobile number." | R6 | [UI 1246] |
| B9 | New Tracker > Device Mobile Number | Setting Vietnam; chọn Model Geonautics T4+ (chưa lưu) | "+84" | R6 vs R8 | [UI 1246] |
| B10 | Profile > Mobile, Phone (số đã lưu) | Setting Vietnam | Vẫn "+1" của số đã có | R6 (chỉ số mới) | [UI 1246] |
| B11 | Đóng panel / mở panel SMS khi đang dirty | B3 | Không hỏi; mở lại Phone Numbers vẫn giữ giá trị chưa lưu và nút Cancel/Save | — | [UI 1246] |
| B12 | Rời trang (Customize) khi đang dirty | B3 | **Không có cảnh báo unsaved changes**, chuyển trang luôn; giá trị chưa lưu bị bỏ (reload thấy United States) | — | [UI 1246], Q4 |
| B13 | Audit | B5 | Mỗi Save một dòng Edit Record ở All Events và Record Management, ghi tên nước cũ => mới | R7 | [UI 1246] |
| B14 | Khôi phục Canada → United States | Canada đã lưu | Chọn trong cùng form Canada → Vietnam → United States rồi Save: một dòng audit "Canada => United States" | — | [UI 1246] |
| B15 | Lỗi Save (server, mất mạng) | — | NOT PROBED: không có thông điệp lỗi trong i18n cho panel này | — | [GUESS], Q3 |
| B16 | New Smartphone / Smartwatch > Device Mobile Number | Setting US rồi Vietnam | "+1" rồi "+84" trên cả hai form | R6 | [UI 1246 QA] |
| B17 | Device Details > Device Mobile Number khi số trống | Setting Vietnam | Ô hiện "+84" (mã mặc định theo setting); số trống, sau khi xoá số và Save, reload với setting +1 hiện "+1" | R6 | [UI 1246 QA] |
| B18 | Device Details: số đã lưu "+84 900000001", rồi đổi setting về United States | Save số, reload, đổi setting | Giữ "+84" và số; mã đã lưu không bị đổi theo setting | R11, L1 | [UI 1246 QA] |
| B19 | Device Details: Save số "+84" | Carrier trống | Sau Save Carrier tự thành "Mobile Mobifone" (hệ thống tự điền theo số). Phải xoá tay để khôi phục | — | [UI 1246 QA], Q9 |
| B20 | Share Live Link và New Warrant > Recipients > Mobile Number | Setting Vietnam | "+84" ở cả hai | R6 | [UI 1246 QA] |
| B22 | Manage > Users > Import: template và cột số | Download Template | users.xlsx 6.8 KB: Name (Required), Email (Required), Title, Mobile (including country code), Phone (including country code); không có cột Country code | R6 | [UI 1246 QA] |
| B23 | Import dòng số có và không có mã, setting Vietnam | Mobile "84900000002" và "900000003" | List Mobile hiện "+84900000002" và "+900000003": setting Phone Numbers không dùng khi import (số không mã không nhận +84); Bulk Import báo "Data validation is completed", tổng user 336 thành 338; mỗi user nhận email "You have been invited to 360° Plus 2" | R6 | [UI 1246 QA], Q10 |
| B24 | Welcome-page từ email mời (Accept Invite) | User tạo bằng Import | Chỉ Email (readonly) + Create Password + Sign In; không có ô Mobile | R10 | [UI 1246 QA], Q7 |
| B25 | Broadcast Events > Create > Recipients > Mobile Number | Setting US rồi Vietnam | "+1" rồi "+84". Gõ số rồi **Tab** mới thành chip ("+84900000012"); Enter và dấu phẩy không thêm chip. Draft lưu 1 recipient, mở lại sau khi setting về +1 vẫn "+84900000012" (Type Mobile Number) | R6 | [UI 1246 QA] |
| B26 | User > Profile > Mobile, Phone sau khi đổi setting | U1 tạo khi setting Vietnam, Mobile "+84 900000011"; setting về US | Mobile giữ "+84 900000011"; ô Phone (trống) hiện "+1" theo setting hiện tại | L1 | [UI 1246 QA] |
| B27 | Warrant và Rule: chip recipient đã lưu rồi đổi setting | Chip "+84900000013" (Warrant) và "+84900000014" (Rule, Save but Don't Activate); setting về US | Chip giữ nguyên; ô Mobile Number mới hiện "+1" | L1 | [UI 1246 QA] |
| B30 | User > Profile > Mobile: số bắt đầu bằng chữ số của mã khác ("4312345678", mã +1), rồi chỉ đổi mã (số giữ nguyên) | Setting US | Tạo user: danh sách "+14312345678", Profile "+1 4312345678" (mã không bị đổi theo 2 chữ số đầu, bug 157085/103434). Sau đó chỉ đổi mã sang +44: **Save bị disabled**; nếu Save cùng thay đổi khác (Phone) thì Phone được lưu còn Mobile quay về +1 (mất thay đổi mã) | R11 | [UI 1246 QA], Q13 |
| B31 | User > Profile: đổi cả mã và số | +44 và 7911123456 | Save được, reload giữ "+44 7911123456"; hiện cảnh báo "Warning - Invalid mobile number" dưới ô Mobile nhưng Save vẫn bật | R6 | [UI 1246 QA], Q14 |
| B32 | User > Profile: xoá số Mobile rồi Save | Mã +44 | Reload: Mobile trống, mã hiện +1 (mặc định hiện tại); Phone giữ nguyên | L1 | [UI 1246 QA] |
| B33 | User > Profile: Mobile và Phone độc lập | Mobile +44 7911123456, Phone +1 2025550199 | Mỗi ô giữ mã và số riêng; danh sách hiện Phone "+12025550199" | L1 | [UI 1246 QA] |
| B34 | Users list: tìm theo số Phone | 2025550199 | Khớp với "2025550199", "+12025550199", "12025550199", "025550199"; **không** khớp "+1 2025550199" (có dấu cách, "No results found", Q15). Ô tìm kiếm ghi "mobile" nhưng khớp được Phone | R6 | [UI 1246 QA], Q15 |
| B35 | Users > Import/Export > Export > CSV | Search "vunguyen" (2 user) | users.csv chỉ có các dòng đang lọc (2 dòng); cột Name, Username, Email, Tags, Title, Mobile, Phone, Status, Last Session, Created; Phone ghi "+12025550199" | R6 | [UI 1246 QA] |
| B36 | Device Details: số đã dùng ở device khác | Mobile +1 2025550101 | Helper "The Device Mobile Number is already in use." và Save disabled; số khác (2025550177) lưu được | R11 | [UI 1246 QA] |
| B37 | Device Details: đổi riêng mã (số giữ nguyên) | +1 → +44, số 2025550177 | Save **bật**; reload giữ "+44 2025550177" (khác User > Profile B30); cảnh báo "Invalid mobile number" cũng hiện | R6 | [UI 1246 QA], Q13 |
| B38 | Setting Canada: nước được tick | Canada +1 | New Smartphone và Broadcast Recipients tick **Canada** (không phải United States) | R5, L2 | [UI 1246 QA] |
| B39 | Setting Jersey: nước được tick | Jersey +44 | New Smartphone và New User tick **Jersey** (không phải United Kingdom) | R5, L2 | [UI 1246 QA] |
| B41 | New Tracker > Device Mobile Number và tab Setup | Setting US; Model Geonautics T4+ (ô Serial*, Device Mobile Number* hiện sau khi chọn Model); số 2025550203 | Tạo được (cần chọn project ở tab Access). Danh sách hiện "+12025550203"; Device Details "+1 2025550203"; tab Setup > General "Phone Num*" "+1 2025550203" | R6, R8 | [UI 1246 QA] |
| B42 | New Smartphone, New Smartwatch với Device Mobile Number | Setting US; số 2025550201 / 2025550202; Fixed Asset ID và project bắt buộc | Danh sách "+12025550201" / "+12025550202"; sau reload Device Details "+1" và số | R6 | [UI 1246 QA] |
| B43 | Tab Setup của Tracker sau khi đổi setting sang Vietnam | Tracker tạo lúc US | "Phone Num" vẫn "+1 2025550203" | L1, R8 | [UI 1246 QA] |
| B44 | Share Live Link > Mobile Number | Setting US | Mã "+1". Gõ "2025550211,2025550212": Tab không tạo chip (chữ vẫn trong ô, Recipients trống, Share disabled); **Enter** tạo 2 chip "+12025550211" và "+12025550212" và Share bật. Không bấm Share | R6 | [UI 1246 QA] |
| B45 | Xoá thiết bị test: danh sách > chọn > "..." > Delete > gõ Delete | 3 thiết bị | Trạng thái Deleted, tên thêm hậu tố "- Deleted 12/01/2026" (bản ghi vẫn còn) | — | [UI 1246 QA] |
| B46 | Settings > General > SMS: ô "Enter a mobile phone number to receive confirmation SMS" (mã + số + nút Test) | Setting US rồi Vietnam | Mã "+1" rồi "+84" theo setting. Phone Number Validation trên QA = **Warning** (giải thích cảnh báo "Invalid mobile number" ở B31/B37). Không bấm Test; không ghi lại giá trị Twilio/gateway | R6, S14 | [UI 1246 QA] |
| B47 | Settings > Templates > Broadcasts > New: Info, Details, Recipients, Review | Setting US; số 2025550301 + Tab | Mobile Number mặc định "+1"; Tab tạo chip; Review: Total Selected 1, Push 0, Email 0, SMS 1, Estimated Reach 100%; Save; mở lại: bảng Recipients "+12025550301", Mobile Number, Count 1 | R6 | [UI 1246 QA] |
| B48 | Template đã lưu sau khi đổi setting sang Vietnam | Chip +12025550301 | Giữ nguyên "+12025550301" | L1 | [UI 1246 QA] |
| B29 | Setting: Save một nước thuộc mã dùng chung ngoài +1, reload | Jersey (+44), Christmas Island (+61), Saint Martin (+590), từng lần Save rồi reload | Ô hiện "+44" / "+61" / "+590" và dropdown tick đúng nước đã lưu (Jersey, Christmas Island, Saint Martin), không rơi về nước đầu bảng (United Kingdom, Australia, Guadeloupe) | R5, L2 | [UI 1246 QA] |
| B28 | User Mobile "+1": nước được chọn khi mở lại | U2 lưu khi setting US; U3 lưu khi setting Canada (cùng mã +1); mở lại khi setting Canada | Cả hai tick **United States +1**: số lưu chỉ giữ mã, không giữ nước đã chọn; chọn Canada trong form rồi Save không giữ được Canada (Q11) | L2 | [UI 1246 QA] |
| B21 | New Rule > Recipients > Mobile Number | Setting Vietnam; trigger Route | "+84"; trigger đã có rule dùng điều kiện (SOS, Check-in...) bị khoá "Conditions in use are disabled", route đã dùng cũng bị khoá | R6 | [UI 1246 QA] |

## 3B. CRUD matrix
Setting singleton: Create = lần đầu có giá trị (factory), Update = đổi + Save, Delete = không có (không xóa/để trống được).

| Thao tác | Cách thực hiện | Kỳ vọng | Probe status |
|---|---|---|---|
| Create (giá trị mặc định workspace mới) | Đọc trên workspace mới | United States +1 (R4) | Một phần: blank (chưa đổi trong ledger) = United States +1 [UI 1246]; workspace tạo mới hoàn toàn NOT PROBED |
| Read (panel, reload, surface khác) | Mở panel, reload, New User, New Tracker, Profile, Audit | Như B6-B10, B13 | **Đã probe** blank |
| Update + **Save** | US → Vietnam; Vietnam → Canada; Canada → US | Lưu, reload đúng nước, audit mỗi lần | **Đã probe** blank (3 lần Save) |
| Update nước trùng mã + Save | US → Canada (+1 → +1) | Lưu Canada, reload chọn Canada | **Đã probe** (B7) |
| Delete / để trống | Không có lựa chọn rỗng | Không xóa được (select bắt buộc) | Đã xem: không có mục rỗng [UI 1246] |
| Save thất bại | Lỗi server / mất mạng / phiên hết hạn | Q3 | NOT PROBED |
| Cancel / đóng không Save (đối chứng) | B4, B11, B12 | Giá trị lưu không đổi | **Đã probe** |

## 4. Business logic and rules
| ID | Rule | Roles | Limits / format | Related | Source | Tag |
|---|---|---|---|---|---|---|
| L1 | Setting áp dụng cho **số mới** (ô trống); số đã lưu giữ mã của chính nó. | Admin Settings | — | S2-S10 | 129844, B8, B10 | [REQ ADO 129844] [UI 1246] |
| L2 | Lưu theo **nước** (Canada khác United States dù cùng +1); ô chỉ hiện mã. | — | 243 nước | S1, S2 | R5, B7 | [UI 1246] |
| L3 | Audit ghi tên nước, nhãn field "Phone Numbers". | — | — | S13 | B13 | [UI 1246] |
| L4 | Tracker có dùng setting không: R8 nói không, build 1246 dùng. | — | — | S4 | 130240, B9 | [GUESS] Q1 |
| L5 | Sắp xếp danh sách: theo tên A-Z (Åland Islands ở cuối là sắp xếp theo mã ký tự). | — | — | U3 | B2 | [GUESS] Q2 |

## 5. UX / layout
Không đo trong vòng này. Pack Encryption Key P21 đã đo: panel Phone Numbers x 344-1674, field x 360-1658, đồng nhất với các panel khác [UI 1240].

## 6. Open questions
| ID | Question | Ảnh hưởng | Asked to / date | Answer |
|---|---|---|---|---|
| Q1 | New Tracker > Device Mobile Number lấy mã theo setting (B9) trong khi bug 130240 (2023) yêu cầu tracker **không** lấy theo setting. Hành vi nào đúng ở R5.0? Áp dụng cho cả LBS/UTP? | R8, S4, L4 | BA, 2026-11-30 | |
| Q2 | "Åland Islands" nằm cuối danh sách (sau Zimbabwe). Có cần sắp xếp theo locale (đứng sau Afghanistan) không? Cùng danh sách dùng ở New User > Mobile. | U3, L5 | BA | |
| Q3 | Save không có toast thành công; khi Save lỗi (server/mất mạng) panel phải hiện gì? | B5, B15 | BA | |
| Q4 | Rời trang khi có thay đổi chưa lưu không có cảnh báo (B12). Có yêu cầu guard không (các panel General khác cũng vậy)? | B11, B12 | BA | |
| Q5 | Nhãn có dấu * nhưng `aria-required` = false. Có cần cho chọn rỗng / thông báo required không, hay * chỉ là hình thức? | U2 | BA | |
| Q6 | Mã trùng nhiều nước (+1 x5, +44 x4...): chỉ hiện "+1" làm user không biết đang chọn nước nào. R5 (2023) giữ nguyên quyết định này? | R5, U4 | BA | |
| Q7 | Trang Create Account có theo setting không (153179 đóng với ghi chú "known issue")? | R10, S11 | BA | |
| Q8 | Workspace mới tạo hoàn toàn có default United States +1 trên mọi workspace type? | R4, CRUD Create | BA / probe khi có workspace mới | |
| Q13 | User > Profile: đổi riêng mã Mobile (số giữ nguyên) làm Save bị disabled, và nếu Save cùng thay đổi khác thì mã bị mất (về +1); Device Details cho lưu thay đổi chỉ-mã. Hành vi nào đúng? | B30, B37 | BA, 2026-12-01 | |
| Q14 | Cảnh báo "Invalid mobile number" hiện cho +44 7911123456 (và +44 2025550177 trên device) dù Save vẫn bật. Quy tắc validation theo nước là gì, có đúng cho số UK này? (thuộc pack SMS) | B31, B37 | BA, 2026-12-01 | |
| Q15 | Tìm Users theo "+1 2025550199" (có dấu cách giữa mã và số) cho "No results found", trong khi "+12025550199" khớp. Có cần bỏ qua dấu cách? | B34 | BA, 2026-12-01 | |
| Q12 | Mã dùng chung ngoài +1 (+44: Guernsey, Isle of Man, Jersey, United Kingdom; +61: Australia, Christmas Island, Cocos Islands; +590: Guadeloupe, Saint Barthélemy, Saint Martin): Save một nước (ví dụ Jersey) rồi reload thì dropdown phải tick đúng nước đã lưu như +1 Canada (B7)? Lần đầu lệnh Save bị hệ thống chặn; sau khi user cho phép (2026-12-01) đã probe. | B7, L2, U4 | BA, 2026-12-01 | ANSWERED-OBS 2026-12-01 (B29, P36-P39): Jersey, Christmas Island, Saint Martin đều được giữ sau reload; BA chỉ cần xác nhận đó là mong muốn |
| Q11 | Số "+1" lưu không giữ nước (Canada mở lại thành United States, B28). Đây có phải hành vi mong muốn khi setting lưu theo nước (L2) nhưng số chỉ lưu mã? Có ảnh hưởng validation SMS theo nước (Canada khác US)? | B28, L2 | BA, 2026-12-01 | |
| Q10 | Import users: số không có mã quốc gia (ví dụ "900000003") được lưu thành "+900000003", không dùng Country Code Default. Hành vi này đúng hay import phải áp mã mặc định / báo lỗi? | S12, B23 | BA, 2026-12-01 | |
| Q9 | Lưu Device Mobile Number tự điền Carrier (B19, ví dụ "Mobile Mobifone" cho +84). Đây là hành vi mong muốn (tra cứu carrier theo số) hay thay đổi ngoài ý muốn của Save? | B19, S7 | BA, 2026-12-01 | |

## 7. Known bugs / exclusions
| ADO ID | State (index sync, đọc lại live trước khi dùng) | Scenario | Exclude? |
|---|---|---|---|
| 103434 | New (Investigation Complete) | User overview: nhập số trùng đầu với mã quốc gia → Save → số bị nhảy vào mã | Không (chưa duyệt) |
| 152902 | Closed (Verified) | Đổi mã trong Settings > Phone Number hiện loading icon | Không |
| 153179 | Closed (comment "known issue") | Create Account > Mobile không theo setting Phone Numbers và SMS | Không, Q7 |
| 157085 / 157153 | Closed | Lưu số làm đổi mã quốc gia (+1 → +43) | Không |
| 130240 | Closed (Verified, 2023) | Tracker Setup tab không lấy setting | Không, Q1 |
| 129925, 130044, 130053, 130080, 130081, 130096, 130113, 130117, 130123 | Closed (2023) | Default trống/Canada, chip undefined, không tạo được user, device/rule không áp default, audit thiếu, chip sai mã | Không, dùng làm regression |
| 129582, 129588, 161184 | Closed | SMS Strict + đổi mã: số sai vẫn nhận / Save không xám; 400 thay vì dialog | Không |

## 8. Coverage checklist
Display ✔ · Default (blank United States) ✔ một phần · Valid input (chọn nước) ✔ · Invalid/empty ✘ (không có lựa chọn rỗng, Q5) · Required ✔ (không xóa được) · Permission/role ✘ · Empty state — · Error state ✘ (Q3) · Loading ✔ (spinner ~0.5 s) · Save then reopen ✔ · Cancel ✔ · Dirty + navigate ✔ (không guard) · Effect on other screens ✔ 9/12 (New User, Tracker, Profile, Smartphone, Smartwatch, Device Details, Share Live Link, Warrant, Rules; Import probe; Create Account một phần; SMS Validation ngoài phạm vi) · Audit ✔ · Localization OUT OF SCOPE (S17) · Workspace types OUT OF SCOPE (S16).

## 9. Test case candidates
| TC ID | Title | Links | Type | Priority |
|---|---|---|---|---|
| A-01 | Panel Phone Numbers: nhãn, mô tả, vị trí thứ 7, select hiện "+mã", không có nút khi chưa đổi | U1-U2, U5-U6 | Auto | High |
| A-02 | Danh sách 243 nước, mỗi dòng tên + mã, nước đã lưu có tick, thứ tự A-Z (Åland theo Q2) | U3, Q2 | Auto | Medium |
| A-03 | Chọn nước khác hiện Cancel/Save; Cancel trả về giá trị lưu | B3, B4 | Auto | High |
| A-04 | Save đổi nước (US → Vietnam), reload và mở lại panel vẫn Vietnam +84 | B5, B6 | Auto | Critical |
| A-05 | Save nước trùng mã (US → Canada): reload chọn đúng Canada; Cancel từ Canada về US chọn lại US | B4, B7, L2 | Auto | High |
| A-06 | Audit: mỗi Save một dòng Edit Record ở All Events và Record Management, "Phone Numbers: <cũ> => <mới>" | B13, R7 | Auto | High |
| A-07 | Dirty rồi đóng panel / mở panel khác / rời trang: giá trị lưu không đổi (kỳ vọng guard theo Q4) | B11, B12 | Auto | Medium |
| A-08 | Save lỗi (chặn request) hiện thông báo theo Q3 và không đổi giá trị | B15 | Manual | Medium |
| A-09 | Workspace mới: default United States +1 | R4, Q8 | Manual | High |
| B-01 | New User > Mobile lấy mã theo setting (Vietnam → +84), dropdown chọn đúng nước (Canada) | B8, R6 | Auto | Critical |
| B-02 | Số đã lưu (Profile, User overview) giữ mã của nó khi setting đổi | B10, L1 | Auto | High |
| B-03 | Tạo user với Mobile dùng mã mặc định khác +1, Save, mở lại: mã không bị đổi (157085, 103434) | R11 | Auto | High |
| B-04 | Create Account page > Mobile theo setting | R10, Q7 | Manual | Medium |
| C-01 | New Tracker > Device Mobile Number theo Q1 | B9, R8 | Auto | High |
| C-02 | New Smartphone / Smartwatch > Device Mobile Number lấy mã theo setting | R6, S5 | Auto | High |
| C-04 | Device Details > sửa Device Phone Number rồi Save: mã giữ nguyên | R11, S7 | Auto | High |
| D-01 | Share Live Link > Mobile Number: chip mới lấy mã theo setting, hiển thị đúng mã | R6, S8 | Auto | High |
| D-02 | Rules > Recipients > Mobile Number lấy mã theo setting | R6, S9 | Auto | High |
| D-03 | Warrant > Mobile Number lấy mã theo setting | R6, S10 | Auto | Medium |
| E-01 | SMS Validation Strict + mã mặc định khác +1: số hợp lệ của nước đó được nhận, số sai bị chặn | S14 | Auto | Medium |
| E-02 | Import user thiếu cột mã: kỳ vọng theo BA | S12 | Manual | Low |
| F-01 | Role không có quyền Settings không thấy/không sửa được panel | S15 | Manual | Medium |

## 10. QA knowledge
| ID | Kind | Content | Source / date |
|---|---|---|---|
| K1 | Risk area | Mã trùng nhiều nước (+1, +44, +61): UI chỉ hiện mã nên dễ lưu sai nước mà không thấy; bug 157085 đổi mã khi Save; số trùng đầu với mã (103434) | ADO, probe 2026-11-30 |
| K2 | Past defect | 2023: default trống/Canada, nhiều surface không áp default, audit thiếu. 2025-2026: loading icon, Create Account, mã đổi khi Save (khách Toronto). Báo cáo 50 ký tự 2026-11-20: Settings > Phone Numbers không có ô nhập số | ADO, `Reports\Phone_Number_50char_Impacted_Areas_Retest_20261120.md` |
| K3 | Test data | Không cần record; nếu tạo user/device thì tên `AI_QA_TEST_PHONE_<run>` | — |
| K4 | Approved recipient | Không gửi SMS trong pack này | — |
| K5 | Environment | Save chỉ làm trên blank vublankv40 (setting toàn workspace, ảnh hưởng mọi tester ở QA). Blank chỉ có New Device Camera/Tracker/LBS, không có device active, không có rule | probe 2026-11-30 |
| K6 | Cleanup | Khôi phục United States +1 bằng Save, reload, mở dropdown kiểm tick United States. Lưu ý: đổi Canada → United States trong một lần chọn vẫn hiện Save (re-check 2026-11-30) | B4, B14 |
| K7 | Out of scope | Số hợp lệ/độ dài (SMS pack), gửi SMS, đo layout | — |

## Appendix P: probe log (2026-11-30, build 5.0.0.1246)
| # | Bước | Kết quả | Dùng ở |
|---|---|---|---|
| P1 | QA: mở panel, đọc testid, mở dropdown, đếm option, Escape | 1 select, 243 nước, chọn United States, không request ghi | U1-U4 |
| P2 | QA: reload, đọc request khi mở panel | GET `GetOrgSettingByKey(Key='PhoneNumbers')` | B5 |
| P3 | QA: đọc i18n en/fr | U7 | U7 |
| P4 | Blank: giá trị gốc United States +1 | Ghi ledger trước khi đổi | CRUD |
| P5 | Blank: chọn Vietnam → Cancel | Về +1, nút ẩn | B4 |
| P6 | Blank: chọn Vietnam → Save | PatchOrgSetting 204, không toast; reload +84 Vietnam | B5, B6 |
| P7 | Blank: Invite User > Mobile (+84) rồi Cancel | B8 | S2 |
| P8 | Blank: New Tracker, Model Geonautics T4+ (+84) rồi Cancel | B9 | S4 |
| P9 | Blank: Profile Mobile/Phone (+1 số đã có) | B10 | S3 |
| P10 | Blank: New Rule mở rồi Cancel (không tới bước Recipients) | S9 NOT PROBED | S9 |
| P11 | Blank: Save Canada, reload chọn Canada; Invite User > Mobile chọn Canada rồi Cancel | B7 | S2 |
| P12 | Blank: chọn United States khi Canada đang lưu | Lần đầu không hiện Save. **Re-check**: click của tôi không chọn được United States (tick vẫn ở Canada). Lặp lại US → Canada hiện Save bình thường; rút lại, không phải lỗi | K6 |
| P13 | Blank: Canada → Vietnam → United States trong form, Save; reload, tick United States | Khôi phục xong | B14 |
| P14 | Blank: dirty + đóng panel / mở SMS / rời sang Customize | B11, B12 | |
| P15 | Blank: Audit All Events và Record Management | 3 dòng mỗi trang (9:23, 9:28, 9:30 AM) | B13 |

## Appendix P2: probe log vòng 2 (2026-12-01, QA https://qaweb360plus.360awareqa.com/, build 5.0.0.1246 đọc lại Avatar > About, user: "dùng site chung này, không cần Emitter, Receiver, Sensor Kit")
| # | Bước | Kết quả | Dùng ở |
|---|---|---|---|
| P16 | QA: giá trị gốc Country Code Default = United States +1 (tick đọc từ dropdown); New Smartphone và New Smartwatch Cancel | Cả hai "+1" | S5, B16 |
| P17 | QA: Vietnam, Save (21:06 giờ trang) | Panel "+84", không còn nút | B5 |
| P18 | QA: New Smartphone, New Smartwatch (Cancel) | Cả hai "+84" | S5, B16 |
| P19 | Fixture 141867: Device Mobile Number trống hiện "+84"; gõ số synthetic, Save; reload | "+84 + số" giữ; Carrier tự thành "Mobile Mobifone" | S7, B17, B19 |
| P20 | Share Live Link (Device Map) và New Warrant > Recipients (Cancel cả hai) | Cả hai "+84"; không tạo link/warrant | S8, S10, B20 |
| P21 | New Rule: trigger SOS và Check-in, All devices và device 1212 | "Conditions in use are disabled", không tới bước Recipients; Cancel | S9 NOT PROBED |
| P22 | QA: khôi phục United States, Save, reload, mở dropdown | Tick United States, "+1", không nút | cleanup |
| P23 | Fixture 141867 với setting +1: vẫn "+84 + số"; xoá số và Carrier, Save, reload | Số trống hiện "+1", Carrier trống | B18, cleanup |

| P24 | QA lần 2 (user: project "00 Vu Web Plus Project 02/03/23" là của user, được thử tất cả): Vietnam Save 21:14 (reload đọc "+84"); New Rule trigger Route, All devices, Enter Route, route GA-FL Border, Next tới Recipients; Cancel (danh sách vẫn 11 rule) | Mobile Number "+84" | S9, B21 |
| P25 | QA: khôi phục United States, Save 21:17; reload, mở dropdown | "+1", tick United States, không có Save | cleanup |

| P26 | QA lần 3 (user: probe tất cả phần còn lại, trừ S15, S16, S17, B15): Download Template, đọc từ bản copy riêng (users.xlsx 6.8 KB) | 5 cột, không cột Country code | S12, B22 |
| P27 | QA: Vietnam Save; upload `AI_QA_TEST_PHONE_import.xlsx` (2 dòng, email vunguyen+aiqaphone1/2@appvity.com) qua Import Data, Import | 2 user tạo, Mobile "+84900000002" và "+900000003" | S12, B23 |
| P28 | Outlook của recipient được duyệt: 2 email mời 9:27 PM; mở thư của _B, Accept Invite | welcome-page chỉ Email + Create Password; không nhập mật khẩu | S11, B24 |
| P29 | Xoá 2 user bằng Bulk delete (gõ Delete); search cho 0 kết quả | Đã xoá | cleanup |
| P30 | QA: khôi phục United States, Save; reload, dropdown | "+1", tick United States, không Save | cleanup |

| P31 | Quét JS (GET tĩnh) tìm chunk dùng `kmi-phone-number` | Danh sách surface (S19) | S19 |
| P32 | Vòng 1 setting Vietnam (21:38): tạo U1 (Invite User, AD off, không gửi mail, Mobile mặc định "+84" + 900000011); Broadcast Draft recipient 900000012; Warrant (chip 900000013, Save); Rule Route (chip 900000014, Save but Don't Activate) | Tất cả lưu "+84..." | B25-B27 |
| P33 | Vòng 2 setting United States (21:42): mở lại Warrant, Rule, Draft, U1; U2 tạo với "+1 2025550123" | Chip và Mobile giữ "+84..."; ô mới "+1" | B26, B27 |
| P34 | Vòng 3 setting Canada: U2 mở lại tick United States; U3 tạo (Canada) rồi mở lại tick United States | Nước không được lưu | B28 |
| P36 | QA (user đồng ý chạy probe, 2026-12-01): Save Jersey, reload, mở dropdown | "+44", tick Jersey | B29, Q12 |
| P37 | QA: Save Christmas Island, reload, mở dropdown | "+61", tick Christmas Island | B29, Q12 |
| P38 | QA: Save Saint Martin, reload, mở dropdown | "+590", tick Saint Martin | B29, Q12 |
| P39 | QA: Save United States (khôi phục), reload, mở dropdown | "+1", tick United States, không Save | cleanup |
| P40 | QA vòng 3 (user: "làm tất cả", 2026-12-01), setting US: Invite User R3A (AD off, không gửi mail) Mobile +1 4312345678 | Danh sách "+14312345678", Profile "+1 4312345678" | B30 |
| P41 | Profile R3A: đổi mã Mobile sang +44 (số giữ nguyên) + nhập Phone 2025550199, Save, reload | Phone "+1 2025550199" lưu, Mobile về "+1 4312345678"; lần sau chỉ đổi mã: Save disabled | B30, Q13 |
| P42 | Profile R3A: +44 và số 7911123456, Save, reload | "+44 7911123456" giữ; cảnh báo Invalid mobile number | B31, Q14 |
| P43 | Profile R3A: xoá số Mobile, Save, reload | Trống, mã +1, Phone giữ | B32 |
| P44 | Danh sách Users, cột Phone | "+12025550199" | B33 |
| P45 | Tìm "2025550199", "+12025550199", "12025550199", "+1 2025550199", "025550199" | 4 khớp, "+1 2025550199" không khớp | B34, Q15 |
| P46 | Export CSV (users.csv 678 byte, đọc từ bản copy rồi xoá) | 2 dòng đang lọc, Phone "+12025550199" | B35 |
| P47 | Device Details fixture 141867: gõ +1 2025550101 | "already in use", Save disabled | B36 |
| P48 | Device Details: lưu +1 2025550177; reload; đổi mã sang +44 (Save bật), lưu, reload | "+44 2025550177" | B37 |
| P49 | Device Details: xoá số, Save, reload | Trống, mã +1, Carrier trống | cleanup |
| P50 | Setting Canada: New Smartphone, Broadcast Recipients, mở dropdown (Cancel) | Tick Canada +1 | B38 |
| P51 | Setting Jersey: New Smartphone, New User (Cancel); khôi phục United States, reload, tick | Tick Jersey +44; khôi phục xong | B39, cleanup |
| P52 | QA vòng 4 (user: probe Tracker, Live Link và tạo mới device), setting US: tạo Smartphone AI_QA_TEST_PHONE_R4_Smartphone, số 2025550201, project AI_QA_TEST_DEVSET_DEST_20261126 | Danh sách "+12025550201"; reload Device Details "+1 2025550201" | B42 |
| P53 | Tạo Smartwatch AI_QA_TEST_PHONE_R4_Smartwatch, số 2025550202 | Danh sách "+12025550202"; reload "+1 2025550202"; dropdown tick United States | B42 |
| P54 | Tạo Tracker AI_QA_TEST_PHONE_R4_Tracker (Model Geonautics T4+, Serial AIQAR4TRK001, số 2025550203) | Danh sách "+12025550203" | B41 |
| P55 | Tracker 142525: Device Details và tab Setup | Cả hai "+1 2025550203" | B41 |
| P56 | Setting Vietnam: tab Setup Tracker 142525; khôi phục US, reload, tick | Vẫn "+1 2025550203"; setting đã khôi phục | B43 |
| P57 | Share Live Link trên Smartphone 142523: mã mặc định; gõ 2 số, Tab, rồi Enter; Cancel (không Share) | "+1"; Tab không tạo chip; Enter tạo 2 chip | B44 |
| P58 | Xoá 3 thiết bị R4 bằng bulk Delete (gõ Delete) | Deleted; ô tìm kiếm danh sách trả lại "OFF_1201" | B45, cleanup |
| P59 | Quét bundle lần 2 (GET tĩnh, 1391 chunk, hàng đợi hết): chunk dùng component số điện thoại = Create Account, Sensor Kit, Profile (avatar), form New User, form tạo Smartphone/Smartwatch/Tracker, Device Details, Device Setup, Worker info, recipients picker, Broadcast (recipients, template recipients, smartphone), Settings Phone Numbers, SMS | Không còn surface ngoài danh sách đã có | S19 |
| P60 | Settings > General > SMS (setting US): đọc ô số xác nhận, mã và Phone Number Validation (không ghi Twilio/gateway, không bấm Test) | Mã "+1", validation "Warning" | B46 |
| P61 | Setting Vietnam: ô số xác nhận SMS | "+84" | B46 |
| P62 | Settings > Templates > Broadcasts > New: Info, Details (Category Emergency), Recipients | Mobile Number "+1" | B47 |
| P63 | Template AI_QA_TEST_PHONE_TPL_R5: số 2025550301 + Tab; Review; Save | Chip; Total Selected 1, SMS 1; template lưu | B47 |
| P64 | Mở lại template: bảng Recipients | "+12025550301" Mobile Number Count 1 | B47 |
| P65 | Setting Vietnam: mở lại template | Vẫn "+12025550301" | B48 |
| P66 | Xoá template (row menu > Delete, confirm nêu đúng tên); khôi phục US, reload, tick | Đã xoá; setting khôi phục | cleanup |
| P35 | Xoá Warrant, Rule, Draft, U1, U2, U3 (mỗi cái đúng bản của tôi); khôi phục United States Save, reload, tick | Dọn xong | cleanup |

## Knowledge delta
- CONFIRMS: 2 (default United States +1 R4; audit ghi ở cả hai trang R7).
- NEW: 6 (lưu theo nước không chỉ mã B7; số đã lưu giữ mã L1; không toast B5; không guard rời trang B12; danh sách 243 nước với Åland cuối U3; New User chọn đúng nước trùng mã B8).
- DIFFERS: 1 (bug 130240 "tracker không lấy setting" vs New Tracker lấy setting trên 1246, Q1; không đổi rule hay test-case Expected nào).
- Vòng 2 (2026-12-01): CONFIRMS 1 (R6 mã mặc định ở Smartphone, Smartwatch, Share Live Link, Warrant, Rules Recipients); NEW 3 (Device Details giữ mã đã lưu khi setting đổi B18; số trống hiện mã mặc định B17; Save số tự điền Carrier B19, Q9); DIFFERS 0.
- Vòng 3 (2026-12-01): CONFIRMS 0; NEW 3 (template import không có cột Country code B22; import không áp mã mặc định, số không mã thành "+số" B23, Q10; welcome-page từ lời mời không có ô Mobile B24); DIFFERS 1 (pack/map ghi "User template có cột Country code", template build 1246 chỉ có Mobile và Phone "including country code"; đã sửa S12).
- Vòng 4 (2026-12-01, quét surface + đổi setting sau khi lưu số): CONFIRMS 1 (L1: số/chip đã lưu giữ mã khi setting đổi, nay cho User, Warrant, Rule, Broadcast Draft, Device); NEW 3 (Broadcast Recipients theo setting, chip cần Tab B25; số +1 không giữ nước, Canada thành United States B28, Q11; Person Details không có ô số); DIFFERS 0.
- File: `knowledge\360Plus_Impacted_Areas_Map.md` (mục Phone Numbers), `Workspace\Test_Data_Ledger.md`, `Workspace\QA_Build_Version.md`.
