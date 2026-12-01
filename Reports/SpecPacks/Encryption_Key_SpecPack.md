# Spec Pack: Workspace Settings > General > Encryption Key

> Template v2. Không ghi key, mật khẩu, token. Giá trị key đang lưu trên QA chỉ được mô tả bằng độ dài và loại ký tự, không chép lại.

| Field | Value |
|---|---|
| Owner | Claude (QA) |
| Reviewer | Vu Nguyen |
| Date | 2026-11-30 (vòng 1-5); 2026-12-01 (vòng 6, rà soát theo skill qa-specpack-author đã sửa) |
| Build (Avatar > About) | Vòng 1-2: 5.0.0.1238. Vòng 3-5: 5.0.0.1240. **Vòng 6 (2026-12-01): 5.0.0.1250** (đọc ở Avatar > About trên blank v40; các kết quả ghi 1238/1240 chưa chạy lại toàn bộ). Đều ghi trong `Workspace\QA_Build_Version.md` |
| Environment | https://qaweb360plus.360awareqa.com/ (QA, workspace dùng chung, chỉ đọc + nhập cục bộ) và workspace trống https://vublankv40.360awareqa.com/ (vòng 2, 2026-11-30, build 1238, Save thật; **blank hiện đã có key, xem K5 và RESIDUE**) |
| Account / role used | "Vu Nguyen Testing User 23" |
| Related ADO items | Task 139193 (FE) + 139195 (BE) "KMI-15806 Workspace Settings > General > Encryption Key", parent Story 139062 "KMI-15760 Device Forward > Remote Server". Bug 139251, 139256, 139275, 139298, 139299, 139301, 139316, 139720, 139802, 139803, 163645. Task 153940 (PLUS-3185). Bug template/report: 156713-156894, 158368, 158396 |
| Status | Draft, chờ Vu Nguyen review. Vòng 1: QA chỉ đọc. Vòng 2: Save/CRUD thật trên blank (mục 3B, B13-B21). Vòng 3 (QA, chỉ đọc): đủ 14 template, giá trị và sort report, tab Setup, layout đo (P17-P21). Vòng 4 (blank 1240, Vu cho phép): Forward Device Activate thật với Workspace Default và Custom (B23-B29). Vòng 5 (workspace mới vublankv41 chưa có key, 1240): Forward Device khi chưa có key (B30-B32). Vòng 6 (blank v40, 1250, theo skill mới): quét bundle tìm mọi surface dùng key (P28), New Tracker và tab Setup Landguard (key thiết bị, B34-B36), probe "save rồi đổi key workspace" A -> B -> A (B37-B40), thử lỗi Save bằng key 10000 ký tự (B41). Còn NOT PROBED: Security Roles bằng user thật, export, Save lỗi server (không giả lập được), Cancel khi workspace chưa có key. **OUT OF SCOPE (user rule 2026-12-01)**: workspace type ngoài 360 Plus (SRA/QASRA, AFP, Track, Protect), localization fr/ar, thiết bị Emitter/Receiver/Sensor Kit |
| Suggested ID prefix | TC-ENCKEY- |
| Attached files | Không có (probe bằng DOM text, không lưu ảnh) |

Tag: `[UI <build>]` đã thấy · `[REQ ADO nnn]` có trong ADO · `[GUESS]` suy đoán cần BA.
Trạng thái bug lấy từ index ADO lần sync gần nhất (đều Closed); **đọc lại live trước khi loại trừ hoặc báo bug**.

## 0. Scope
- Panel **Encryption Key** trong Settings > General, các surface dùng key này (Device Forward Remote Server: template, dialog Forward Device, report). Chỉ 360 Plus (QA và blank). Workspace type khác (SRA/QASRA, AFP, Track, Protect): **OUT OF SCOPE (user rule 2026-12-01)**, không probe, không viết case.
- Ngoài phạm vi: localization fr/ar và thiết bị Emitter/Receiver/Sensor Kit (user rule 2026-12-01), nội dung và giải mã dữ liệu forward phía server, "Exports & Downloads" (mật khẩu file, tính năng khác, xem Q8).

## 1. Requirement baseline
| ID | Statement | Source | Tag |
|---|---|---|---|
| R1 | Cho phép đặt khóa AES256 mặc định cho workspace. | Task 139193 | [REQ ADO 139193] |
| R2 | Component Expansion Panel, label "Encryption Key", đặt theo thứ tự alphabet (lưu ý các panel General hiện chưa theo alphabet). | Task 139193 | [REQ ADO 139193] |
| R3 | Component Text Field, label "AES256 Encryption Key *" (bắt buộc). | Task 139193 | [REQ ADO 139193] |
| R4 | Helper text khi nhập sai số ký tự: "Key must be 64 hexadecimal characters." | Task 139193 | [REQ ADO 139193] |
| R5 | Không hiện/enable Save khi giá trị không phải hex; hiện helper text khi không phải 64 ký tự hex. | Bug 139251, 139256 | [REQ ADO 139251] |
| R6 | Nhập giá trị rồi Cancel phải trả về giá trị đã lưu (blank thì về blank). | Bug 139299 | [REQ ADO 139299] |
| R7 | Nhập đủ 64 ký tự rồi Save phải lưu được, nút Save có trạng thái loading khi đang lưu. | Bug 139275, 139720 | [REQ ADO 139275] |
| R8 | Workspace chưa có key: Forward Remote Server với "AES256 Workspace Default" không được kích hoạt, phải báo lỗi; với "AES256 Custom"/"None" thì không báo lỗi. | Bug 139298, 139316 | [REQ ADO 139298] |
| R9 | Forward Remote Server "AES256 Custom": Activate bị disable khi key trống hoặc ít hơn 64 ký tự hex. | Bug 139301, 139802 | [REQ ADO 139301] |
| R10 | Chọn Encryption khác phải đủ giá trị "Every Fix" và "10 Seconds" ở Frequency. | Bug 139803 | [REQ ADO 139803] |
| R11 | ~~Mô tả panel tiếng Pháp phải dịch "Device Forward"~~ **OUT OF SCOPE (user rule 2026-12-01, localization)**; giữ làm tham chiếu, không viết case. | Bug 163645 | [REQ ADO 163645] |
| R12 | Template Device Forward: cột Encryption và Encryption Key; Encryption bắt buộc với Remote Server; không lưu được "AES256 Workspace Default" khi workspace chưa có key; key không hợp lệ phải disable Save; cột Encryption/Maintain Connection trống với Email/Web Service. | Bug 156713, 156721, 156723, 156733, 156736, 156737 | [REQ ADO 156737] |
| R13 | Report Device Forward: cột Encryption đúng giá trị, không sort được. | Bug 158368, 158396 | [REQ ADO 158396] |
| R14 | Thiết bị dùng Encryption Key phải luôn hiện tab Setup (kể cả Landguard RF). | Task 153940 | [REQ ADO 153940] |

## 2. UI inventory (panel, QA 1238)
| ID | Control (label) | Type | data-testid | Default state | Visible when / Enabled when | Tag |
|---|---|---|---|---|---|---|
| U1 | Panel "Encryption Key" + mô tả "Manage encryption key for Device Forward" | mat-expansion-panel | workspace-settings-general-encryption-key-panel | Đóng khi vào trang; thứ 4 trong 9 panel (Alerts, Date & Time, Devices, Encryption Key, Media Player, Naming Convention, Phone Numbers, SMS, Units of Measure). Accordion: mở panel khác thì panel này đóng | Luôn (QA/Plus); SRA/QASRA không có | [UI 1238] |
| U2 | Form | form, autocomplete off | workspace-settings-general-encryption-key-form | | | [UI 1238] |
| U3 | "AES256 Encryption Key *" | input type=text (không mask), required, **không có maxlength** | workspace-settings-general-encryption-key-input | Hiển thị giá trị đã lưu bằng chữ rõ (workspace QA có key 67 ký tự hex, team-set, không phải mặc định) | Luôn sửa được | [UI 1238] |
| U4 | Cancel | button | workspace-settings-general-encryption-key-cancel-button | Không có trong DOM khi form sạch | Có khi dirty và không rỗng | [UI 1238] |
| U5 | Save | button | workspace-settings-general-encryption-key-save-button | Không có trong DOM khi form sạch | Có khi dirty; **enable chỉ khi giá trị >= 64 ký tự và toàn hex** (B4) | [UI 1238] |
| U6 | Lỗi bắt buộc "AES256 Encryption Key is required." | mat-error | | | Khi xóa trống (khi đó Cancel và Save đều biến mất khỏi DOM) | [UI 1238] |
| U7 | Helper text "Key must be 64 hexadecimal characters." | mat-hint | | | Khi giá trị **có ký tự không phải hex** (mọi độ dài); **không hiện** với chuỗi hex ngắn (1, 63 ký tự) | [UI 1238] |
| U8 | Chuỗi i18n (chỉ đọc en.json lấy nhãn chính xác; fr/ar OUT OF SCOPE) | `/assets/i18n/settings/general/en.json` khóa `encryptionKey` | | 4 chuỗi: tiêu đề, description, aes256EncryptionKey, hint. Không có chuỗi toast thành công/lỗi | | [UI 1238] |

## 2B. Impacted areas (rule impacted-areas)
| ID | Surface | Hiển thị / dùng key thế nào | Probe status | Bug liên quan | Nhóm test case |
|---|---|---|---|---|---|
| S1 | Settings > General > Encryption Key (panel) | Nhập, lưu, hiển thị key | Đã quét (QA 1238) + Create/Update/Save thật trên blank 1238 (B13-B17) | 139251, 139256, 139275, 139299, 139720, 163645 | A |
| S2 | Settings > Templates > Device Forward (list) | Cột Encryption và Encryption Key; 14 template: 7 Email, 3 Web Service, 4 Remote Server. Cả 4 Remote Server có Encryption = "None", cột Encryption Key trống; Email/Web Service để trống 2 cột. QA **không có template AES256 Custom hay Workspace Default** (dữ liệu Custom/Default chỉ thấy trên blank, B18-B20) | Đã quét đủ 14 template qua các trang, page size không đổi (QA 1240, vòng 3, P17) | 156713, 156721, 156723, 156772 | B |
| S3 | Settings > Templates > Device Forward > New (dialog Detail) | Remote Server: Server, Port, Maintain Connection, **Encryption** (mặc định None; None / AES256 Custom / AES256 Workspace Default), Format, Frequency (mặc định 1 Minute). AES256 Custom thêm "Encryption Key" bắt buộc ("Encryption Key is required."); Workspace Default không có field | QA: quét tới Cancel. Blank 1238: Save thật 2 template (B18-B20), đã xóa, list về 0 | 156733, 156736, 156737, 156765, 156769, 156866, 156894 | C |
| S4 | Manage > Devices > Quick Actions > Device Forward (dialog) | Cùng 3 lựa chọn Encryption khi chọn Remote Server; Custom có field key; Activate disable khi Server/Port/Maintain Connection trống | QA: quét tới Cancel. **Blank 1240 (vòng 4): Activate thật** 3 forward trên Tracker `AI_QA_TEST_ENCKEY_FWD_TRK` (Workspace Default; Custom key không hex; Custom 64 hex), reopen, report, audit, Deactivate (B23-B29). Workspace **chưa có key**: đã probe vòng 5 (v41, B30-B32). **Vòng 6 (blank 1250): save rồi đổi key workspace A -> B -> A, forward đang Active (B37-B39)** | 139298, 139301, 139316, 139802, 139803 | D |
| S5 | Reports & Analytics > Device Forward (report) | Cột Encryption (không có cột key); 2 dòng: TestIncomingGG (Tracker, Remote Server) = "None", Na new 179 (Smartphone, Email) = trống. Header Encryption **không sort được** (không có aria-sort, click 3 lần thứ tự không đổi), các cột khác có aria-sort; khớp R13 | Đã quét giá trị và sort (QA 1240, vòng 3, P18). Giá trị AES256 Custom / Workspace Default trên report **NOT PROBED** (QA không có forward dùng 2 loại này) | 158368, 158396 | E |
| S6 | Export template Device Forward (nút Export ở S2) | Cột Encryption/Frequency/Delivery trong file | **NOT PROBED**: cần duyệt tải file (skill qa-export-verify) | 156758 | F |
| S7 | Device detail > tab Setup (PLUS-3185) | Task 153940: **key riêng của thiết bị** (Landguard RF), **không phải** key panel workspace. Bundle: tab Setup hiện khi `hasEncryptionKey` hoặc model 30198 (`se-setup-device`, `app-device-setup`). QA: Tracker 106554 và Smartphone 107349 không có Setup. **Blank 1250 (vòng 6)**: Tracker Landguard B30 tạo với Encryption Key 32 hex -> có tab Setup, ô Encryption Key hiện **chữ rõ** đúng giá trị đã nhập, độc lập với key workspace (B34-B36) | Đã probe (QA 1240 P19; blank 1250 P29). Model 30198 (RF) chưa xác định: B60/B62/B63R RF không có ô Encryption Key khi tạo. Đề nghị suite Devices giữ, không thuộc suite panel (Q13) | 153940 | G |
| S8 | Reports > Audit Logs > Record Management | Mỗi Save key ghi 1 "Edit Record", entity "Settings > Encryption Key", Additional Information chứa key cũ và key mới **ở dạng rõ, đủ độ dài** (B21); tạo template ghi "Create Record" không có key | Đã quét trên blank (1238) | — | H |
| S9 | Security Roles (quyền sửa panel) | Ai xem/sửa Encryption Key | Đọc chỉ-đọc (QA 1240, answer round): role Site Custom Admin không có dòng Settings/Encryption; "Report - Device Forwards" là quyền role riêng. **Chưa probe bằng user bị giới hạn**: đã thử đọc bảng role, còn thiếu user thật; cần QA lead gán role Custom (skill qa-role-permission-probe), việc cần người | — | I |
| S10 | Workspace type khác (SRA/QASRA, AFP, Track, Protect) | Panel có hay không | **OUT OF SCOPE (user rule 2026-12-01)**: chỉ 360 Plus. Ghi chú cũ (QASRA không có panel, pack Devices B63) giữ làm tham chiếu | 139298 | — |
| S11 | Workspace trống (chưa có key) | Trạng thái ban đầu (B13), Create lần đầu (B15), template Workspace Default khi chưa có key (B18) | Đã quét trên blank (1238). Forward Device khi chưa có key: **đã probe** trên workspace mới https://vublankv41.360awareqa.com/ (1240, vòng 5, B30-B32); v41 vẫn chưa có key sau probe | 139298, 139316, 156737 | K |
| S12 | Localization fr/ar | Chuỗi panel | **OUT OF SCOPE (user rule 2026-12-01)**: không probe hiển thị, không viết case | 163645 | — |
| S13 | Collects > Download, Reports/Lists > Exports "Prompt for Hashing and Encryption" | Tính năng mã hóa khác (task 131532/131533) | **NOT PROBED**: bundle scan (P28) không thấy chunk export dùng `encryptionKeyDeviceForward`; answer round: dùng Zip Password riêng (Q8). Cần duyệt tải file mới xác nhận bằng file (qa-export-verify) | 131532, 131533 | — |
| S14 | Manage > Devices > New Tracker / LBS (dialog Details) — **surface mới từ bundle scan (vòng 6)** | Model Landguard B30, B301, B34, B341, B40, B41, B42, B421, B422, B441, B71, B71R, B801 có ô **Encryption Key** và **Passphrase** (không bắt buộc, không maxlength, không hint, rỗng mặc định, autocomplete off); Landguard B60/B601/B62/B621/B631R/B63R RF chỉ có Serial. Key này là key thiết bị (S7), không lấy key workspace | Đã probe: QA 1250 (dialog tới Cancel), blank 1250 (tạo Landguard B30 có key 32 hex, Save được, B34-B36). Chưa thử giá trị không hex/độ dài khác | 153940 | M |
| S15 | Bundle scan: chunk `ts-list-device-forwarding`, `ts-dialog-device-forwarding`, `app-forward-device`, báo cáo `device-forwards`, `app-encryption-key` (module General) | Chỉ các surface đã ở S1-S5, S7, S14. Cài đặt workspace có trường `encryptionKeyDeviceForward` (hằng `AES256Key`); không có chunk Home/Activity/Smart Search/Dashboard dùng key | Đã quét 1300 chunk (QA 1250, P28) | — | — |

## 3. Behavior (probe cục bộ, không Save, giá trị đã lưu được khôi phục)
| ID | Action | Precondition | Result | Error / empty / loading | Req link | Tag |
|---|---|---|---|---|---|---|
| B1 | Mở panel | Workspace có key đã lưu | Hiện key đã lưu bằng chữ rõ trong ô text; không có nút Cancel/Save | — | R1, R3 | [UI 1238] |
| B2 | Xóa hết ký tự | Có key | Lỗi "AES256 Encryption Key is required."; Cancel và Save đều **biến mất** (không thể Cancel) | Ô đỏ | R3 | [UI 1238] — Q3 |
| B3 | Nhập 1 và 63 ký tự hex | Dirty | Cancel hiện; Save **disable**; **không có helper text** | Không báo lỗi gì | R4 | [UI 1238] — Q1 |
| B4 | Nhập 64, 65, 128, 256, 1000 ký tự hex (hoa, thường, lẫn) | Dirty | Save **enable** ở mọi độ dài >= 64; không có giới hạn trên | — | R7 | [UI 1238] — Q2 |
| B5 | Nhập ký tự không hex: "G" cuối (63 hoặc 100+1), "!@#$", "é中", khoảng trắng đầu/cuối hoặc giữa, "0x" đầu, dấu "-" giữa, "ZZZ" | Dirty | Hiện "Key must be 64 hexadecimal characters."; Save disable. Không tự trim khoảng trắng | — | R4, R5 | [UI 1238] |
| B6 | Nhập xuống dòng ở cuối | Dirty | Ô input bỏ ký tự xuống dòng, coi như hex hợp lệ | — | | [UI 1238] |
| B7 | Cancel khi dirty (nhập "ABC") | Dirty | Giá trị trở lại đúng key đã lưu (so khớp), form render lại, Cancel/Save biến mất, panel vẫn mở | — | R6 | [UI 1238] |
| B8 | Dirty rồi mở panel khác (Media Player) | Dirty | Panel Encryption Key tự đóng, **không cảnh báo**; mở lại vẫn giữ giá trị dirty, Cancel/Save còn | — | | [UI 1238] — Q4 |
| B9 | Dirty rồi chuyển menu Settings sang Customize (trong app) | Dirty | **Không có dialog cảnh báo**; quay lại General: panel đóng, giá trị là key đã lưu (dirty bị bỏ) | — | | [UI 1238] — Q4 |
| B10 | Mở dialog New Device Forward Template > Detail > Remote Server | Đã nhập tên | Server, Port, Maintain Connection, Format báo "is required"; Encryption mặc định None; Frequency 1 Minute | — | R12 | [UI 1238] |
| B11 | Chọn Encryption = AES256 Custom (template và dialog Forward Device) | | Hiện ô "Encryption Key" (template: "Encryption Key is required."); không hiện khi Workspace Default hoặc None | — | R8, R9 | [UI 1238] |
| B12 | Chọn "AES256 Workspace Default" khi **workspace có key** | | Không có helper text nào về key workspace; không hiện ô key | — | R8 | [UI 1238] — Q5 |

### Vòng 2: blank workspace https://vublankv40.360awareqa.com/ (build 1238, Save thật)
| ID | Action | Precondition | Result | Error / empty / loading | Req link | Tag |
|---|---|---|---|---|---|---|
| B13 | Mở panel lần đầu | Workspace chưa từng đặt key | Ô rỗng, **không lỗi, không Cancel/Save**; form ng-invalid nhưng chưa touched. Empty state danh sách template: "No device forward templates / Get started by creating a new device forward template." | — | R3 | [UI 1238 blank] |
| B14 | Save template Remote Server + "AES256 Workspace Default" khi **chưa có key** | Template đủ Server/Port/Maintain Connection | Save bấm được, lập tức hiện dialog **"Error: Key must be 64 hexadecimal characters."** (OK), template không được tạo, form còn mở. Thông báo là câu hint của panel, không nói "workspace chưa có key" | Error dialog | R8, R12 | [UI 1238 blank] — Q11 |
| B15 | **Create**: nhập 64 hex (hoa), Save | Chưa có key | Save hiện spinner khoảng vài giây, **không có toast**, form về sạch (Cancel/Save biến mất). Reload: key còn đó, 64 hex | Spinner | R7 | [UI 1238 blank] — Q6 |
| B16 | **Update**: đổi sang key 64 hex khác (chữ thường), Save, reload | Đã có key | Lưu, reload đúng giá trị mới (so khớp) | — | R7 | [UI 1238 blank] |
| B17 | Update sang key **65** và **1000** ký tự hex, Save | Đã có key | Server **chấp nhận cả hai**, không lỗi; reload: giữ nguyên độ dài (65 rồi 1000). Không có giới hạn trên | — | R7 | [UI 1238 blank] — Q2 |
| B18 | Save template Remote Server + Workspace Default khi **đã có key** | Đã có key | Lưu được; list: Encryption = AES256 Workspace Default, cột Encryption Key **trống** (không hiện key workspace) | — | R12 | [UI 1238 blank] |
| B19 | Template dialog, Encryption = AES256 Custom: ô "Encryption Key" | Dialog Detail | Rỗng: "Encryption Key is required." và Save disable; 8 ký tự: Save disable; 63 ký tự hex: Save disable; **>= 64 ký tự: Save enable** kể cả chứa "G", khoảng trắng đầu/cuối (**khác panel**, không có hint, xem Q12) | — | R12 | [UI 1238 blank] |
| B20 | Save template Custom với key 64 hex | | Lưu được; list: Encryption = AES256 Custom, cột "Encryption Key" hiển thị **đúng key chữ rõ** (không mask) | — | R12 | [UI 1238 blank] — Q7 |
| B21 | Audit Logs > Record Management sau 5 lần Save key và 2 template | | 5 dòng "Edit Record / Settings / Encryption Key", Additional Information "Field(s) Changed: AES256 Encryption Key: <cũ> -> <mới>" (lần đầu "None -> key"), **key đầy đủ cả cũ và mới, kể cả key 1000 ký tự**; 2 dòng "Create Record / Device Forward Template" không có key. Username = tài khoản đã Save | — | | [UI 1238 blank] — Q10 |
| B22 | Xóa template qua Quick Actions > Delete | Template do mình tạo | Dialog "Confirm Delete selected template <tên>?" Cancel/Delete; xóa xong list về 0 (empty state), không toast | — | | [UI 1238 blank] |

### Vòng 4: Forward Device thật trên blank (build 5.0.0.1240, workspace đã có key 64 hex từ vòng 2)
Thiết bị: Tracker `AI_QA_TEST_ENCKEY_FWD_TRK` (Iridium Extreme, project AI_QA_TEST_DEVSET_V40_PROJ, tạo cho vòng này). Blank chỉ cho tạo Camera và Tracker/LBS. Server đích 192.0.2.1 (dải TEST-NET tài liệu, không có máy nhận), Port 9997-9999, Maintain Connection No, Format XML.

| ID | Action | Precondition | Observed | Bug | Requirement | Tag |
|---|---|---|---|---|---|---|
| B23 | Mở Quick Actions > Device Forward | Tracker Active | Dialog "Device Forward <tên>", 5 tab Forward 1-5 (toggle off), Delivery mặc định Email; chọn Remote Server hiện Server, Port, Maintain Connection (Yes/No), Encryption (mặc định None; None / AES256 Custom / AES256 Workspace Default), Format (XML / Cursor on Target TAK / JSON / CSV), Frequency (1 Minute). Nút Save As Template, Cancel, "Activate Forward N" | — | R8 | [UI 1240 blank] |
| B24 | AES256 Custom: ma trận key, xem Activate | Đã điền Server/Port/MC/Format | Ô "Encryption Key" text (không mask), required, không maxlength. Rỗng: Activate khóa + "Encryption Key is required."; 1 và 63 hex: khóa, không hint; **64, 65, 128, 1000 hex, chữ thường: mở**; **64 ký tự có G, có khoảng trắng, "0x"+62 hex: mở, không hint** | 139301, 139802 | R9 (chỉ nói độ dài) | [UI 1240 blank] — Q12 |
| B25 | AES256 Workspace Default, Activate (Forward 1) | Workspace có key | Không có ô key, không hint; Activate mở; bấm thì tab Forward 1 toggle on, nút đổi thành "Deactivate Forward 1" + "Close"; không toast. Các field vẫn sửa được khi đang active | 139298 (trường hợp có key) | R8 | [UI 1240 blank] |
| B26 | AES256 Custom với key 64 ký tự kết thúc "G", Activate (Forward 2) | | **Activate thành công**, không lỗi phía server. Reload, mở lại: key lưu 64 ký tự, không toàn hex, ký tự cuối G | 139802 (Closed) | R9 | [UI 1240 blank] — Q12, Q14 |
| B27 | AES256 Custom với 64 hex ngẫu nhiên, Activate (Forward 3) | | Activate thành công; 3 tab Forward 1-3 toggle on | — | R9 | [UI 1240 blank] |
| B28 | Report Device Forward; Audit Record Management | 3 forward active | Report: 3 dòng cùng thiết bị, Encryption "AES256 Workspace Default", "AES256 Custom", "AES256 Custom"; không có cột key. Audit: 3 dòng "Create Record", Entity Type "Device Forward", Entity Name tên thiết bị, **Additional Information trống (không ghi key)**. Danh sách Devices: Status vẫn "Active", icon thiết bị có badge | 158368, 158396 | R13 | [UI 1240 blank] |
| B29 | Deactivate Forward 1-3 | | Không có hộp xác nhận; toggle off; **cấu hình (kể cả key Custom) được giữ**, nút trở lại Cancel/Activate; report Device Forward trống | — | | [UI 1240 blank] |

### Vòng 5: workspace mới chưa có key https://vublankv41.360awareqa.com/ (build 5.0.0.1240, Vu tạo cho vòng này)
Trước khi làm: panel Encryption Key rỗng, không nút (chưa có key); 0 thiết bị, 0 Site, 0 Subsite. Không Save key (giữ trạng thái chưa có key). Để tạo thiết bị phải tạo `AI_QA_TEST_ENCKEY_SITE` và `AI_QA_TEST_ENCKEY_SUBSITE` (bước Access của New Tracker cần Subsite), rồi Tracker `AI_QA_TEST_ENCKEY_NOKEY_TRK`. Server đích 192.0.2.1 (TEST-NET).

| ID | Action | Precondition | Observed | Bug | Requirement | Tag |
|---|---|---|---|---|---|---|
| B30 | Forward 1: Remote Server, **AES256 Workspace Default**, Activate | Workspace chưa có key | Trước khi bấm: không hint, không ô key, **Activate vẫn mở**. Bấm Activate: dialog **"Error / Key must be 64 hexadecimal characters." / OK**; forward không kích hoạt (toggle off, nút vẫn Activate). Ảnh: `Reports\SpecPacks\Evidence_EncKey_20261130\B30_v41_NoKey_WorkspaceDefault_Activate_Error.jpg` | 139298 | R8 | [UI 1240 v41] — Q11 |
| B31 | Sau OK, đổi Forward 1 sang AES256 Custom (64 hex ngẫu nhiên), Activate | Chưa có key | Activate thành công, không lỗi | 139316 | R8 | [UI 1240 v41] |
| B32 | Forward 2: Remote Server, Encryption mặc định **None**, Activate | Chưa có key | Activate thành công, không lỗi. Deactivate cả 2 sau đó (không xác nhận) | 139316 | R8 | [UI 1240 v41] |
| B33 | Dọn dẹp: Delete thiết bị; Delete Subsite | | Thiết bị: Confirm có tên thiết bị và Subsite, thành "Deleted 11/30/2026". Subsite: dialog **xóa vĩnh viễn** "To delete , type Delete, then click Permanently Delete" (**thiếu tên Subsite** trong câu); đã Cancel, chờ Vu quyết | — | | [UI 1240 v41] — Q15 |

### Vòng 6: blank v40, build 5.0.0.1250 (2026-12-01; skill mới: bundle scan, save rồi đổi setting, thử 3 cách trước NOT PROBED)
Dữ liệu: Tracker `AI_QA_TEST_ENCKEY_PERSIST_TRK` (Landguard B30, Serial/IMEI AIQAENCKEYPERSIST1, project AI_QA_TEST_DEVSET_V40_PROJ, key thiết bị 32 hex), 2 forward tới 192.0.2.1 (TEST-NET): Forward 1 :9999 AES256 Workspace Default, Forward 2 :9998 AES256 Custom (key riêng Kc 64 hex). Key workspace gốc A (64 hex chữ hoa, không ghi ở đây) -> B (64 hex chữ thường) -> A.

| ID | Action | Precondition | Observed | Bug | Requirement | Tag |
|---|---|---|---|---|---|---|
| B34 | New Tracker, model Landguard B30 | Dialog Details | Ô Serial, **Encryption Key**, Passphrase, IMEI. Ô key rỗng mặc định, không required, không hint; Next bật với key 32 hex. Landguard B60 RF: chỉ Serial | 153940 | R14 | [UI 1250] — Q16 |
| B35 | Save tracker Landguard B30 có key thiết bị | Access: chọn project | Tạo được, trạng thái Active | | R14 | [UI 1250 blank] |
| B36 | Mở device detail | Tracker B35 | Tab **Setup** có (Overview/Command/Config/Log/Setup); ô Encryption Key hiện đúng key 32 hex đã nhập, chữ rõ, cùng Passphrase, IMEI, Offscreen Arrow. Không liên hệ với key workspace | 153940 | R14 | [UI 1250 blank] |
| B37 | **(c)** Save Forward 1 Workspace Default và Forward 2 Custom Kc khi workspace key = A, reload | Key = A | Forward 2 lưu Kc (64). Forward 1: đúng 1 click Activate (bấm đôi làm Deactivate: UI render chậm vài giây, ghi nhận hành vi UI, không phải lỗi key) | | R8, R9 | [UI 1250 blank] |
| B38 | **(b)** Đổi key workspace A -> B, Save, reload; reopen Forward 1/2 (Forward 1 đã Activate lại dưới B) | Có forward | Panel hiện B sau reload. Forward 2: vẫn Active, Encryption Custom, key vẫn Kc. Không có chỗ nào trên dialog thể hiện key workspace | 139298 | Q5 | [UI 1250 blank] — Q5 |
| B39 | **(d)** Đổi B -> A, Save (khôi phục), reload; reopen forward, Report Device Forward | Forward 1 Active dưới B | Panel đọc lại đúng A. Forward 1 **vẫn Active**, Encryption = "AES256 Workspace Default", không lưu key; Forward 2 Custom giữ Kc. Report 2 dòng: Workspace Default (9999) và Custom (9998). **Server dùng key nào để mã hóa forward đang chạy không quan sát được từ UI** (cần máy nhận, Q5) | | Q5, R13 | [UI 1250 blank] — Q5 |
| B40 | Cleanup | | Deactivate Forward 1 và 2 (đọc lại: cả hai "Activate Forward n"); Delete thiết bị (Confirm nêu đúng tên và project) -> "Deleted 12/01/2026" | | | [UI 1250 blank] |
| B41 | Save key **10000** ký tự hex (thử giới hạn server) | Có key A | Save enable, **server nhận**, không dialog lỗi; reload: giữ nguyên 10000 ký tự. Không đo được giới hạn trên; không có đường lỗi Save khả thi qua UI (đã thử: 65, 1000, 10000 ký tự; mất mạng/lỗi server không giả lập được từ tool) | | R7 | [UI 1250 blank] — Q2 |

## 3B. CRUD matrix
| Thao tác | Cách thực hiện | Kỳ vọng (UI, reopen, surface khác) | Probe status |
|---|---|---|---|
| Create + **Save** | Workspace chưa có key (blank): nhập 64 hex, Save | Save có spinner (R7), không toast; reload đúng key; Edit Record "None -> key" trong Audit; template Workspace Default lưu được sau đó | **Đã probe** blank 1238 (B15, B18, B21). Forward Device dùng key (Workspace Default và Custom): **đã probe** blank 1240 (B25-B27) |
| Read | Mở panel; reload; mở lại; xem S2-S5, S7 | Hiển thị đúng key đã lưu mọi nơi; key hiện chữ rõ trên panel (Q7) | Panel và S2-S5 đã đọc (1238); S6-S9 NOT PROBED |
| Update + **Save** | Đổi sang key 64 hex khác, Save; thử 65 và 1000 ký tự | Reload đúng giá trị; mỗi Save thêm 1 dòng Audit (cũ -> mới); forward "Workspace Default" đã có dùng key mới hay giữ key cũ (Q5) | **Đã probe** blank 1238 (B16, B17, B21): 64, 65, 1000 đều lưu được; blank 1250: 10000 ký tự lưu được (B41); A -> B -> A lưu và đọc lại đúng (B38, B39). Forward đang Active giữ cấu hình, Workspace Default không lưu key, Custom giữ Kc (B38-B39). **Server dùng key nào khi mã hóa: không quan sát được** (cần máy nhận giải mã, Q5) |
| Delete / xóa key | Không có nút Xóa; xóa trống làm mất Save | **Không xóa được key** qua UI (B2). Hệ quả: blank workspace không thể trở lại "chưa có key" (RESIDUE) | UI đã đọc; có cho xóa không là Q3 |
| Save thất bại | Server lỗi, mất mạng, nhiều admin cùng sửa | Form giữ dirty, có thông báo | **NOT PROBED**, đã thử: (1) key 65/1000/10000 ký tự (server nhận hết, B17, B41), (2) ký tự không hex (chặn ở client, B5), (3) Workspace Default khi chưa có key (lỗi dialog Error, B14/B30, đây là lỗi của template/forward chứ không phải của panel). Mất mạng và lỗi 5xx không giả lập được bằng tool; cần Dev bật lỗi hoặc môi trường test |
| Cancel đối chứng | B7, B8, B9 | Giá trị trở về key đã lưu | Đã probe (1238) |
Save mỗi hàng cần case chạy thật, reload và mở lại; Cancel-only không đủ.

## 4. Business logic and rules
| ID | Rule | Roles | Limits / format | Related | Source | Tag |
|---|---|---|---|---|---|---|
| L1 | Save enable khi giá trị >= 64 ký tự và /^[0-9A-Fa-f]+$/ | Admin (chưa probe role) | Không có giới hạn trên (1000 ký tự vẫn enable); khác văn bản "64 hexadecimal characters" | S1 | UI | [UI 1238] — Q1, Q2 |
| L2 | Hex hoa, thường, lẫn đều hợp lệ | | | S1 | UI | [UI 1238] |
| L3 | Helper text chỉ hiện khi có ký tự không hex, không hiện khi ngắn | | | S1 | UI vs R4 | [UI 1238] — Q1 |
| L4 | Encryption có 3 giá trị: None (mặc định), AES256 Custom (key riêng 1 forward/template), AES256 Workspace Default (dùng key panel này) | | Custom hiện ô key bắt buộc | S3, S4 | UI + ADO 139298/156737 | [UI 1238] |
| L5 | Workspace chưa có key thì không được forward/lưu template với Workspace Default | | | S3, S4, S11 | Bug 139298, 156737 | [REQ ADO 156737] |
| L6 | Panel không có ở SRA/QASRA | | | S10 | Pack Devices B63 | [UI 1224] |

## 5. UX / layout
Đo bằng getBoundingClientRect (QA 1240, vòng 3, P20-P21; viewport 1707 px, Chrome desktop; không lưu ảnh vì màn hình hiện key QA dạng rõ).

| Đo | Encryption Key | So với panel khác | Kết luận |
|---|---|---|---|
| Panel | x 344-1674 (rộng 1330); header cao 69; body padding 0 16 16 | Phone Numbers, Media Player, Naming Convention, Devices: cùng x 344-1674, cùng padding | Đồng nhất |
| Ô key (mat-form-field) | x 360-1658 (lề trái 16 = cạnh trái icon header 360; lề phải 16); cao 84; input Roboto 16px | Phone Numbers: field x 360-1658 | Đồng nhất |
| Nút khi dirty | Cancel x 1514-1578, Save x 1594-1658 (mỗi nút 64x36, cách nhau 16); cạnh phải Save = cạnh phải ô key; đáy nút cách đáy panel 24 | Devices (dirty bằng 1 switch, rồi Cancel): Cancel 1514-1578, Save 1594-1658, cách đáy 24 | Đồng nhất |
| Hint | Không có ở key hex 65 ký tự (đúng B3/Q1) | | |

Chưa đo (**NOT TESTED**): responsive/mobile width, dialog template và dialog Forward Device (icon helper lệch của bug 156866), dark theme. Muốn đo dùng skill qa-ui-layout-probe.

## 6. Open questions (gửi BA)
| ID | Question | Why it matters | Asked to / date | Answer |
|---|---|---|---|---|
| Q1 | Helper text "Key must be 64 hexadecimal characters" chỉ hiện khi có ký tự không hex, không hiện khi hex nhưng quá ngắn (1, 63 ký tự) dù Save bị disable. Task 139193 ghi helper text cho "Wrong number of characters entered". Đây là đúng hay lỗi? | B3, L3, TC helper text | BA | |
| Q2 | Save enable cho key dài hơn 64 ký tự hex (65, 128, 1000; key đã lưu trên QA dài 67). Có chấp nhận key > 64 không, giới hạn trên là bao nhiêu? AES256 cần đúng 64 hex. | B4, L1, TC boundary | BA | |
| Q3 | Xóa trống làm mất Cancel và Save (không thể Cancel, không thể xóa key). Có cho xóa key về trống không? Nếu không, thông báo mong đợi là gì? | B2, mục 3B Delete | BA | |
| Q4 | Dirty rồi mở panel khác hoặc rời trang: không có cảnh báo, giá trị bị bỏ khi rời trang. Có cần dialog cảnh báo thay đổi chưa lưu? | B8, B9 | BA | |
| Q5 | "AES256 Workspace Default" khi workspace có key: kỳ vọng dùng key panel tại thời điểm Activate (key đổi sau đó có ảnh hưởng forward cũ không)? | B12, Update | BA | |
| Q6 | Save thành công/thất bại có toast nào, nội dung gì (i18n không có chuỗi)? | 3B Create/Update/failure | BA | |
| Q7 | Key hiển thị chữ rõ (không mask) cho mọi admin: chủ ý hay cần che? Cột "Encryption Key" ở danh sách template cũng vậy? | S1, S2, quyền xem | BA | |
| Q8 | "Prompt for Hashing and Encryption" ở Collects Download và Reports/Lists Exports (task 131532/131533) có dùng key này không? | S13 | BA | |
| Q9 | Ai được xem/sửa panel (Security Roles)? SRA/AFP/Track/Protect có panel không? | S9, S10 | BA | |
| Q10 | Audit Edit Record ghi **key cũ và key mới ở dạng rõ** (cả key 1000 ký tự). Chủ ý hay cần che/không ghi giá trị (rủi ro lộ key cho người có quyền xem Audit)? | S8, B21 | BA | |
| Q11 | Save template Workspace Default **và Activate Forward Device Workspace Default (B30)** khi workspace chưa có key đều trả "Key must be 64 hexadecimal characters." (dialog Error). Đây là thông báo mong đợi cho bug 156737 / 139298, hay phải nói rõ workspace chưa có Encryption Key? Ngoài ra dialog không cảnh báo trước khi bấm Activate (không hint, Activate vẫn mở) | B14, B30 | BA | |
| Q12 | Dialog template (AES256 Custom) bật Save với key >= 64 ký tự dù có ký tự không hex (G, khoảng trắng) và không hint; panel thì chặn. Có cần cùng quy tắc? (bug 156736 Closed nói "Invalid Encryption Key Does Not Disable Save Button") | B19, S3 | BA | |
| Q14 | Forward Device chấp nhận và **kích hoạt** forward AES256 Custom với key không phải hex (64 ký tự có G, khoảng trắng, "0x"); server không chặn (B24, B26). Đây là lỗi (key AES256 không dùng được) hay cho phép? Nếu là lỗi thì liên quan bug 139802 (Closed) hay bug mới? | B24, B26, S4 | BA | |
| Q15 | Dialog xóa vĩnh viễn Subsite ghi "To delete , type Delete" (trống tên Subsite). Ngoài phạm vi Encryption Key; chuyển sang pack Spaces nếu cần | B33 | BA | |
| Q13 | Tab Setup theo key của thiết bị (task 153940, Landguard RF) có liên quan đến Encryption Key của workspace không? Nếu không, test case thuộc suite Devices, không thuộc suite này. **Vòng 6: không liên quan** (key thiết bị nhập ở New Tracker, hiện chữ rõ ở Setup, độc lập key workspace); chờ BA xác nhận | S7, S14, TC-ENCKEY-017 | BA | Observed 1250 (B34-B36), chưa BA duyệt |
| Q16 | New Tracker (Landguard B30...) có ô Encryption Key và Passphrase không bắt buộc, không validation, hiện chữ rõ ở Setup. Key thiết bị có định dạng/độ dài bắt buộc (hex 32/64?) và có che không? Tại sao model RF (B60/B62/B63R) không có ô này dù task 153940 nói Landguard RF? | S14, S7 | BA | |

## 7. Known bugs / exclusions (state theo index ADO sync gần nhất, chưa đọc live)
| ADO ID | State | Scenario | Exclude? |
|---|---|---|---|
| 139251 | Closed (Verified) | Không hiện Save khi không hex | Không (đã sửa; B5 xác nhận trên 1238) |
| 139256 | Closed (Verified) | Helper text khi không phải 64 hex | Không (xem Q1) |
| 139275 | Closed (Verified) | Không Save được key | Không, regression Save |
| 139298 | Closed (Verified) | Workspace chưa có key, Forward Workspace Default | Không. Vòng 5 (1240): bị chặn bằng dialog Error, Custom/None vẫn Activate được, khớp R8; chỉ còn câu chữ thông báo (Q11) |
| 139299 | Closed (Verified) | Cancel không về blank | Không (B7 OK với key có giá trị; Cancel khi blank chưa test vì blank không có nút khi rỗng) |
| 139301, 139802 | Closed (Verified) | Activate khi key Custom trống/ngắn | Không |
| 139316 | Closed (Verified) | Không Activate được khi workspace chưa có key | Không |
| 139720 | Closed (Verified) | Save loading | Không |
| 139803 | Closed (Verified) | Thiếu Every Fix/10 Seconds | Không |
| 163645 | Closed | fr chưa dịch Device Forward | Không (chuỗi fr đã sửa, U8) |
| 156713-156894 | Closed | Template Device Forward (cột, bắt buộc, Save, Workspace Default, helper icon) | Không. Lưu ý 156736 và 156737: xem Q11, Q12 |
| 158368, 158396 | Closed | Report Device Forward cột Encryption | Không |
Không có bug Active nào trong index cho panel này; chưa query ADO live.

## 8. Coverage checklist
**Surfaces found by bundle scan vs probed (vòng 6): 1300 chunk quét; surface dùng key = panel, template list/dialog, Forward Device dialog, report Device Forwards, New Tracker + tab Setup (key thiết bị); 7/7 đã probe, S6 export và S9 role thật NOT PROBED (cần người), không surface Home/Activity/Smart Search.** · **Saved-then-setting-changed probed per surface (A, B, shared C): Forward Device (Workspace Default và Custom) A -> B -> A đã probe (B37-B39); template Workspace Default sau khi đổi key và biến thể C (cùng key khác chữ hoa/thường) NOT PROBED: chưa tạo template trong vòng 6; Forward Device là đại diện vì cả hai chỉ lưu nhãn "Workspace Default" không lưu key (B18, B39). Việc cần làm tiếp, không cần người**. · Display ✔ · Default (workspace chưa có key) ✔ blank (B13) · Valid input (B4) ✔ · Invalid input (B5) ✔ · Boundary (1/63/64/65/128/1000) ✔ · Required (B2) ✔ · Permission NOT PROBED · Empty state ✔ (B2) · Error state (Save lỗi server) NOT PROBED · Loading (Save) ✔ spinner (B15) · Save then reopen ✔ (B15-B17) · Cancel ✔ · Effect on other screens ✔ template list/dialog, report, audit, Forward Device Activate (B25-B27, B37-B39), New Tracker/Setup (B34-B36) · Layout ✔ desktop đo (mục 5), responsive NOT TESTED · Localization OUT OF SCOPE (user rule 2026-12-01) · Time zone N/A · Notification N/A · Export NOT PROBED · Workspace type khác OUT OF SCOPE.

## 9. Test case candidates
| TC ID | Title | Links | Type | Priority |
|---|---|---|---|---|
| TC-ENCKEY-001 | Panel vị trí, label, mô tả, accordion | R2, U1 | Auto | High |
| TC-ENCKEY-002 | Display key đã lưu, reload, mở lại | R1, B1 | Manual | High |
| TC-ENCKEY-003 | Create: blank workspace nhập 64 hex, Save, reload (S11) | R7, 3B | Manual | Critical |
| TC-ENCKEY-004 | Update: đổi key, Save, reload, đọc lại, restore | 3B | Manual | Critical |
| TC-ENCKEY-005 | Boundary 1, 63, 64, 65, 128 hex (Save enable/disable, hint) | L1, Q1, Q2 | Auto | High |
| TC-ENCKEY-006 | Ký tự không hex: G, ký tự đặc biệt, unicode, khoảng trắng, 0x | B5 | Auto | High |
| TC-ENCKEY-007 | Chữ hoa, thường, lẫn | L2 | Auto | Medium |
| TC-ENCKEY-008 | Xóa trống: lỗi required, Cancel/Save biến mất | B2, Q3 | Manual | Medium |
| TC-ENCKEY-009 | Cancel khi dirty (có key; blank) | R6, B7 | Manual | High |
| TC-ENCKEY-010 | Dirty rồi mở panel khác và rời trang | B8, B9, Q4 | Manual | Medium |
| TC-ENCKEY-011 | Save lỗi server (giả lập) giữ dirty | 3B failure | Manual | Medium |
| TC-ENCKEY-012 | Template Remote Server: 3 Encryption, Custom bắt buộc key, Workspace Default khi chưa có key | S3, R12 | Manual | Critical |
| TC-ENCKEY-013 | Template list: cột Encryption/Encryption Key với Remote Server, Email, Web Service | S2 | Manual | High |
| TC-ENCKEY-014 | Forward Device: Activate với Custom/Workspace Default/None, khi workspace có và không có key | S4, R8, R9 | Manual | Critical |
| TC-ENCKEY-015 | Report Device Forward: cột Encryption (None / trống), header không sort được | S5, R13 | Manual | Medium |
| TC-ENCKEY-016 | Export template: cột Encryption | S6 | Semi | Medium |
| TC-ENCKEY-017 | Device Setup tab với encryptionKey của thiết bị (Landguard RF; chờ Q13, có thể chuyển sang suite Devices) | S7, R14, Q13 | Manual | Low |
| TC-ENCKEY-018 | Audit log sau Save | S8, Q10 | Manual | Medium |
| TC-ENCKEY-019 | Security Roles: quyền xem/sửa panel | S9, Q9 | Manual | Medium |
| TC-ENCKEY-020 | ~~Localization fr/ar~~ **OUT OF SCOPE (user rule 2026-12-01)**, bỏ case | S12, R11 | — | — |
| TC-ENCKEY-021 | ~~Workspace types: SRA/QASRA không có panel~~ **OUT OF SCOPE (user rule 2026-12-01)**, bỏ case | S10, L6 | — | — |
| TC-ENCKEY-022 | UI layout panel và dialog (đo) | mục 5 | Manual | Low |
| TC-ENCKEY-023 | Forward Device Custom: key không hex >= 64 ký tự (G, khoảng trắng, 0x) có bị chặn không (chờ Q14) | B24, B26, Q14 | Manual | High |
| TC-ENCKEY-024 | Forward Device: Deactivate giữ cấu hình, report mất dòng; Audit Create Record không chứa key | B28, B29 | Manual | Medium |
| TC-ENCKEY-025 | Save rồi đổi key workspace A -> B -> A: forward Workspace Default giữ nhãn và Active, Custom giữ key riêng, report đúng, reopen (chờ Q5 cho kỳ vọng mã hóa) | B37-B39, 3B Update | Manual | High |
| TC-ENCKEY-026 | Template Workspace Default lưu trước, đổi key workspace, mở lại list/dialog: nhãn không đổi, cột key trống; biến thể C: cùng key khác chữ hoa/thường vẫn Save được và ghi 1 Edit Record | S2, S3, S8 | Manual | Medium |
| TC-ENCKEY-027 | New Tracker Landguard B30 (và model có ô key): Encryption Key + Passphrase, Save, tab Setup hiện đúng; model RF không có ô; key thiết bị không phải key workspace (chờ Q13, Q16; có thể chuyển suite Devices) | S7, S14, B34-B36 | Manual | Medium |
| TC-ENCKEY-028 | Save key 10000 ký tự: server nhận, reload giữ nguyên (chờ Q2 cho giới hạn) | B41, Q2 | Manual | Low |

## 10. QA knowledge
| ID | Kind | Content | Source / date |
|---|---|---|---|
| K1 | Risk area | Forward Remote Server phụ thuộc key workspace: lỗi cũ nằm ở Forward/Template hơn là ở panel (14 bug template, 5 bug forward) | ADO |
| K2 | Past defect | Validation hex/Cancel/Save loading đã sửa 2023; template 2026-01 loạt lỗi Encryption | ADO 139251-139720, 156713-156894 |
| K3 | Test data | Chỉ tạo template/thiết bị tên `AI_QA_TEST_ENCKEY_<run>`; key test phải là hex ngẫu nhiên riêng, không dùng key thật của workspace | rule test-data-safety |
| K4 | Approved recipient | Không cần gửi tin nhắn cho pack này | — |
| K5 | Environment | QA có key team-set (67 hex): KHÔNG ghi đè khi chưa ghi gốc và khôi phục. Blank v40 **trước vòng 2 chưa có key**; **sau vòng 2 có key hợp lệ 64 hex ngẫu nhiên (RESIDUE, không xóa được)**; các test "chưa có key" trên blank không làm lại được, dùng workspace mới khác | 2026-11-30 |
| K6 | Cleanup | Template/forward test phải xóa, key phải Save lại giá trị gốc và đọc lại | rule settings-probe-restore |
| K7 | Out of scope | Giải mã phía server, Exports & Downloads (mật khẩu file) | |

## Appendix P — Probe (2026-11-30, build 1238, QA, chỉ đọc + nhập cục bộ)
| ID | Nội dung | Liên kết |
|---|---|---|
| P1 | 9 panel General theo thứ tự trên; Encryption Key thứ 4, accordion | U1 |
| P2 | Ô key: type text, required, không maxlength, giá trị đã lưu 67 ký tự hex hiển thị chữ rõ | U3 |
| P3 | Ma trận nhập: rỗng, 1, 63, 64, 65, 128, 256, 1000 hex; 64 + G; khoảng trắng; ký tự đặc biệt; unicode; 0x; dấu -; hoa/thường/lẫn; xuống dòng; kết quả ở L1-L3, B2-B6 | B2-B6 |
| P4 | Cancel khôi phục đúng key đã lưu (so khớp); dirty + mở panel khác giữ dirty; chuyển trang không cảnh báo và quay lại thấy key đã lưu | B7-B9 |
| P5 | Template Device Forward: 14 template, trang 1 gồm 5 dòng không có Remote Server; dialog Remote Server và 3 Encryption; Cancel, danh sách vẫn 14 | S2, S3 |
| P6 | Forward Device dialog (smartphone active) Remote Server, 3 Encryption; Cancel | S4 |
| P7 | Report Device Forward: cột Encryption, không cột key; 2 dòng | S5 |
| P8 | i18n en/fr/ar có khóa encryptionKey | U8 |
| P9 | Blank workspace: trang Sign In, dừng | S11 |
Môi trường sau probe: không Save, không tạo template/forward nào; key workspace QA đã đọc lại bằng nhau với giá trị ban đầu sau khi Cancel và sau khi rời trang rồi quay lại.

### Vòng 2 — probe blank (2026-11-30, build 1238, Save thật)
| ID | Nội dung | Liên kết |
|---|---|---|
| P10 | Avatar > About trên blank: Version 5.0.0.1238 (cùng build QA) | |
| P11 | Panel mặc định, ô rỗng, không lỗi, không nút | B13 |
| P12 | Template Workspace Default khi chưa có key: dialog Error, không tạo | B14 |
| P13 | Create key, Update 64, 65, 1000 ký tự, reload sau mỗi bước, spinner, không toast | B15-B17 |
| P14 | Template Workspace Default (khi có key) và Custom lưu được; cột Encryption Key chỉ hiện với Custom, chữ rõ | B18-B20 |
| P15 | Audit Record Management: 5 Edit Record key (cũ -> mới, rõ) + 2 Create Record template | B21 |
| P16 | Xóa 2 template, list về 0; key còn lại 64 hex (RESIDUE); `Workspace\Test_Data_Ledger.md` có dòng RESIDUE | B22 |

### Vòng 3 — probe QA chỉ đọc (2026-11-30, build 5.0.0.1240; build đổi từ 1238 trong ngày, các kết quả vòng 1 ghi 1238 chưa chạy lại)
| ID | Nội dung | Liên kết |
|---|---|---|
| P17 | Template Device Forward: đọc 14 template bằng nút Next (page size không đổi): 4 Remote Server (template 1, Testing 2101, Vu Test 2, template 111), Encryption đều None, key trống | S2 |
| P18 | Report Device Forward: giá trị Encryption 2 dòng; click header Encryption 3 lần, không đổi thứ tự, không có aria-sort | S5, R13 |
| P19 | Device detail: Tracker 106554 và Smartphone 107349, danh sách tab, không có Setup; ADO 153940 đọc lại: key thiết bị Landguard RF | S7, Q13 |
| P20 | Đo panel Encryption Key: idle và dirty (thêm 1 ký tự hex rồi Cancel); Cancel trả đúng giá trị, nút biến mất | mục 5 |
| P21 | Đo so sánh Phone Numbers, Media Player, Naming Convention (mở rồi đóng) và Devices (bật 1 switch rồi Cancel, switch về giá trị cũ) | mục 5 |
Môi trường sau vòng 3: không Save. Danh sách Devices bị đổi tạm (search, thẻ Emitters/Trackers) và đã trả về như cũ (chỉ Smartphones, ô tìm trống, 1228 dòng, 25/trang). Panel Encryption Key đã đóng lại.

### Vòng 4 — Forward Device thật trên blank (2026-11-30, build 5.0.0.1240, Vu cho phép)
| ID | Nội dung | Liên kết |
|---|---|---|
| P22 | Avatar > About trên blank: 5.0.0.1240 | |
| P23 | Tạo Tracker AI_QA_TEST_ENCKEY_FWD_TRK (New Tracker: Name, Model, IMEI, Access chọn project) | B23 |
| P24 | Ma trận key Custom trong dialog Forward (11 giá trị) | B24 |
| P25 | Activate Forward 1 (Workspace Default), Forward 2 (Custom không hex), Forward 3 (Custom 64 hex); reload, mở lại | B25-B27 |
| P26 | Report Device Forward 3 dòng; Audit 3 Create Record không có key | B28 |
| P27 | Deactivate cả 3, report trống; Delete thiết bị (dialog Confirm có tên thiết bị và project), thiết bị thành "Deleted 11/30/2026" | B29 |
Môi trường sau vòng 4: forward đều tắt, thiết bị đã Delete (vẫn hiện dòng Deleted như 2 tracker cũ). Thẻ All Devices trả về như cũ. RESIDUE: 3 dòng Create Record Device Forward trong Audit (cùng các dòng Deactivate/Delete nếu hệ thống ghi), và dòng thiết bị Deleted.

### Vòng 6 — rà soát theo skill đã sửa (2026-12-01, build 5.0.0.1250)
| ID | Nội dung | Liên kết |
|---|---|---|
| P28 | Quét bundle (tab QA đã đăng nhập, GET chunk tĩnh, 1300 chunk): chunk có `encryptionKey/AES256`: `app-forward-device`, `ts-dialog-device-forwarding`, `ts-list-device-forwarding`, báo cáo device-forwards, `app-encryption-key` (module General, chỉ chứng minh module), create-tracker (`requireEncryptionKey`), `se-setup-device`/`app-device-setup` (Setup, model 30198), cài đặt workspace `encryptionKeyDeviceForward` (`AES256Key`). Không có chunk Home/Activity/Smart Search/Dashboard | S15, S14 |
| P29 | New Tracker trên QA 1250 (tới Cancel) và blank 1250: ô Encryption Key và Passphrase theo model (Landguard B30, B301, B34, B341, B40, B41, B42, B421, B422, B441, B71, B71R, B801), RF không có | S14, B34 |
| P30 | Blank 1250: tạo Tracker Landguard B30 + 2 forward, đổi key workspace A -> B -> A, report, cleanup | B35-B40 |
| P31 | Save key 10000 ký tự, reload, khôi phục A, đọc lại bằng so khớp chuỗi | B41 |
Môi trường sau vòng 6: key workspace blank v40 = A (đọc lại bằng nhau, 64 hex); 2 forward Deactivate, Tracker Delete (hiện "Deleted 12/01/2026"). RESIDUE: dòng thiết bị Deleted, Audit giữ thêm 4 Edit Record key (B, A, 10000 ký tự, A, key cũ/mới dạng rõ) và các dòng Create Record Device Forward/Tracker, không xóa được. Tab QA: không Save, New Tracker đã Cancel.

## Knowledge delta
- NEW (vòng 6): surface mới New Tracker + Setup với key thiết bị (S14, S7); bundle không có surface Home/Activity/Smart Search; server nhận key 10000 ký tự; đổi key workspace không đổi cấu hình forward đã lưu (Workspace Default không lưu key, Custom giữ key riêng); UI Device Forward render chậm vài giây, bấm đôi Activate làm Deactivate. CONFIRMS: B15-B17 (Update lưu được), 153940 (Setup theo key thiết bị). Đã chuyển OUT OF SCOPE: SRA/AFP/Track/Protect, fr/ar.
- CONFIRMS: panel đặt thứ 4 trong 9 panel và accordion (pack Devices U1, B5); SRA/QASRA không có panel (Devices B63).
- NEW: quy tắc Save (>=64 hex, không giới hạn trên), helper chỉ khi có ký tự không hex, key hiện chữ rõ, xóa trống mất Cancel/Save, không cảnh báo khi rời trang, 3 giá trị Encryption ở template và dialog Forward, report không có cột key, bản fr đã sửa.
- CONFIRMS (vòng 3): report Device Forward cột Encryption không sort được (R13, bug 158396); Email/Web Service để trống cột Encryption (R12); layout panel giống các panel General khác.
- CONFIRMS (vòng 5, workspace mới v41 chưa có key): Forward Workspace Default bị chặn, Custom và None Activate được (R8, bug 139298/139316). NEW: chặn bằng dialog Error sau khi bấm Activate, không có cảnh báo trước, cùng câu "Key must be 64 hexadecimal characters." như template (Q11); tạo thiết bị trên workspace mới cần Site + Subsite.
- NEW (vòng 4): Forward Device Activate thật với Workspace Default và Custom; Activate mở với key Custom >= 64 ký tự kể cả không hex, và server lưu key không hex (Q14); audit Device Forward không ghi key (khác audit panel); Deactivate giữ cấu hình, không hỏi xác nhận; report hiện đúng giá trị Encryption từng forward. CONFIRMS: dialog Forward có 3 Encryption và key bắt buộc (B11), report không có cột key.
- NEW (vòng 3): QA không có template/forward AES256 nào (cả 4 template Remote Server và forward Remote Server duy nhất là None); tab Setup (153940) thuộc key thiết bị Landguard RF, không phải key workspace (Q13); số đo layout panel (mục 5).
- NEW (vòng 2): Create/Update lưu thật (64, 65, 1000 ký tự), spinner không toast; xóa key không được; audit ghi key cũ và mới dạng rõ; Error dialog khi lưu template Workspace Default lúc chưa có key; template Custom bật Save với key >= 64 ký tự dù không hex; cột Encryption Key hiện key rõ.
- DIFFERS: R4 (helper cho sai số ký tự) vs hành vi thực (Q1); "64 hexadecimal" vs chấp nhận 65+ và server lưu 1000 ký tự (Q2); bug 156736 (Closed) vs dialog template bật Save với key không hex (Q12); chưa lập bug, theo quy tắc chỉ báo khi user yêu cầu.

## Answer round for Q1-Q15 (2026-11-30, QA author; not BA-approved)
Full table: `Reports\SpecPacks\ENCKEY_Claude\360Plus_Encryption_Key_Open_Questions_ENCKEY.md`.
- From ADO requirements: Q1 (helper text for every wrong length, task 139193 / bug 139256), Q2 (exactly 64 hex), Q3 (key required, cannot be removed; Cancel visibility when empty still open), Q7 (Text Field, plain text by design), Q8 (export prompt uses its own Zip Password, out of scope, tasks 131532/131533), Q11 (error dialog and block required, wording not specified), Q12 (template Save disabled for an invalid key, bug 156736), Q13 (device key, Devices suite), Q14 (Forward Activate disabled for a non-hex key, derived).
- From observation, consistent with the other General panels: Q4 (no unsaved-changes guard), Q6 (spinner, no toast), Q9 (Site Custom role table has no Settings/Encryption row; "Report - Device Forwards" is a role permission; probed read-only on QA 5.0.0.1240).
- Still open: Q3 (Cancel when empty), Q5, Q9 (AFP/Track/Protect), Q10 (security).
- Defect candidates on the current build: Q1, Q2, Q12, Q14, plus Q10 (security). None filed.
