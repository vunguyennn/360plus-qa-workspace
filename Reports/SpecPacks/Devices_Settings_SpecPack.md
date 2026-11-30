# Spec Pack: Workspace Settings > General > Devices ("Allow device move without archiving" + "Require Fixed Asset ID")

> Template v2. Pack gồm: baseline requirement từ ADO (2 story + task/bug con), **quét UI thật trên build 5.0.0.1220 (2026-11-26): QA URL chỉ đọc, blank workspace có CRUD Save và khôi phục**, và **bản đồ impacted areas** (mục 2B). Mục nào chưa probe được ghi `NOT PROBED` kèm lý do.
> Không ghi mật khẩu, token, cookie, response link hay đường dẫn `Account\`.

| Field | Value |
|---|---|
| Owner | Claude (ADO + quét UI + Save probe trên blank) |
| Reviewer | Vu Nguyen |
| Date | 2026-11-26 |
| Build (Avatar > About) | QA URL 5.0.0.1220; blank workspace 5.0.0.1220 (cả hai đọc cùng ngày, đã ghi `Workspace\QA_Build_Version.md`) |
| Environment | https://qaweb360plus.360awareqa.com/ (workspace dùng chung, chỉ đọc) và blank https://vublankv40.360awareqa.com/ (Save probe, đã khôi phục) |
| Account / role used | "Vu Nguyen Testing' User 23" (đọc được Settings > General) |
| Related ADO items | Story 139815 (KMI-P120 Move w/ Archive only) + Task 139816/139822 + Bug 140633, 140737, 141081, 141138, 148847; Story 142707 (KMI-P550 Fixed Asset ID Mandatory) + Task 142708/142715, 142709/142716, 143299 + Bug 142735, 142738, 142739, 142755, 142762, 142778, 142783, 142792, 142837, 142770, 143331, 146120, 146179, 146180; liên quan 140362 (Device Fixed Asset ID), 157134 |
| Status | Draft, chờ Vu Nguyen review. **Vòng 8 (2026-11-27, build 1224, bỏ Emitter/Receiver theo user): đã probe toast khi Save, Date Format và Archive Name, Naming Part 3, Move đơn Smartwatch/Smartphone, Merge, workspace SRA/Track/Collect/AFP/Protect (chỉ đọc), i18n fr/ar, Alert Detail; open questions đã có Expected OBSERVED (mục Vòng 8 cuối file).** Vòng 2 (user cho phép đổi trên QA rồi khôi phục): đã Save cả hai switch trên QA, đọc Create Device, Device Details, Move dialog, Audit khi Off, rồi khôi phục. **Vòng 7 (2026-11-26, user cho phép làm hết trừ REST API, French/Arabic, layout, môi trường khác): đã probe export CSV/Excel/JSON, đọc Security Roles, biên Fixed Asset ID, Camera IP/RTMPS, sửa device khi Require Off, Save không đổi, Merge/Delete của Archived, bulk Move, Smart Search; xem mục "Vòng 7" cuối file.** Còn NOT PROBED: REST API, ngôn ngữ, layout, loại workspace khác, Portal > Targets, restricted user thật, failure path, Map/Alert Detail/Reports (thiếu dữ liệu) |
| Suggested ID prefix | TC-DEVSET- |
| Attached files | Không có (screenshot chỉ xem; số liệu DOM ghi ở phụ lục P) |

**Tags:** `[UI 5.0.0.1220]` đã thấy trên build này · `[REQ ADO nnn]` có trong requirement/bug (ghi `title-only` nếu chỉ có tiêu đề) · `[GUESS]` suy đoán, cần BA xác nhận.
**ADO state** lấy từ index đồng bộ gần nhất (`ado_item_index.sh`), **chưa đọc lại live** hôm nay: đọc lại trước khi lọc, retest hoặc báo bug.
**Scope:** story 139815 áp dụng Plus, Track, Protect, Collect, AFP, SRA; story 142707 áp dụng Plus, Track, Protect, Collect, AFP và ghi "không áp dụng cho SRA" (xem Q1). QA chỉ test 360 Plus; sản phẩm khác ngoài phạm vi.

---

## 1. Requirement baseline
| ID | Statement | Source | Tag |
|---|---|---|---|
| R1 | Workspace admin có thể bỏ lựa chọn "Move without archiving" để user luôn phải archive khi move device. | Story 139815 | [REQ ADO 139815] |
| R2 | Ở Settings > General có expansion panel "Devices", xếp theo alphabet. | Task 139816 UI/UX | [REQ ADO 139816] |
| R3 | Switch "Allow device move without archiving", mặc định **On**. | Task 139816/139822 | [REQ ADO 139816] |
| R4 | Switch Off: dialog Move Device ẩn radio "Move without archiving" (chỉ còn archive); Switch On: dialog có cả hai lựa chọn. | Bug 141081, 140633, 141138 (Expected theo title) | [REQ ADO 141081] title-only |
| R5 | Bật/tắt switch Move phải ghi vào Audit log. | Bug 140737 | [REQ ADO 140737] |
| R6 | Move device có archive: device mới (bản sao) Active. | Task 139818/139824 (PLUS-1138) | [REQ ADO 139818] title-only |
| R7 | Admin có thể bắt buộc nhập Fixed Asset ID. Không áp dụng cho SRA. Áp dụng Plus, Track, Protect, Collect, AFP. | Story 142707 | [REQ ADO 142707] |
| R8 | Switch "Require Fixed Asset ID" (component Switch), mặc định **Off**. | Task 142708/142715 | [REQ ADO 142708] |
| R9 | Bật switch rồi Save phải lưu được (workspace mới cũng vậy). | Bug 142735, 142778 | [REQ ADO 142735] |
| R10 | Switch On: Create/Edit Device bắt buộc Fixed Asset ID: nút Next xám khi để trống (create), helper text "Fixed Asset ID is required." ở Device Details, nút Save bật lại khi sửa Fixed Asset ID và field khác. | Task 142709/142716; Bug 142755, 142738, 142762 | [REQ ADO 142738, 142755, 142762] |
| R11 | Switch On + tạo Camera mà chưa nhập Fixed Asset ID: phần Credentials xám. | Bug 142837 | [REQ ADO 142837] |
| R12 | Switch "Require Fixed Asset ID" ẩn khi Portal tắt Targets; Targets tắt thì Create Device không bị chặn bởi Fixed Asset ID. | Bug 142739, 142783, 142792 | [REQ ADO 142739] |
| R13 | Sensor Kit không có Fixed Asset ID nên không áp dụng. | Bug 142770, 143331 | [REQ ADO 142770] |
| R14 | REST API create/edit device cũng phải tuân theo Require Fixed Asset ID. | Task 143299; Bug 143331 (New) | [REQ ADO 143299] |
| R15 | Fixed Asset ID tối đa 50 ký tự (Create Device). | Bug 140836 | [REQ ADO 140836] |
| R16 | Cột Fixed Asset ID và Target Name chỉ hiện khi Portal bật Targets; ẩn ở SRA, Collect, panther khi không có Targets. | Bug 140841, 140873, 141274 | [REQ ADO 140841] title-only |

## 2. UI inventory (Settings > General > Devices) — quét DOM thật
| ID | Control (label) | Type | data-testid | Default / state đã thấy | Visible / Enabled when | Tag |
|---|---|---|---|---|---|---|
| U1 | Panel "Devices" + subtitle "Asset requirements and device movement behavior" | mat-expansion-panel | workspace-settings-general-devices-panel | Đóng khi vào trang; thứ 3 trong danh sách (Alerts, Date & Time, **Devices**, Encryption Key, Media Player, Naming Convention, Phone Numbers, SMS, Units of Measure); accordion: mở panel khác thì panel này đóng | Luôn | [UI 5.0.0.1220] |
| U2 | Switch "Allow device move without archiving" | mat-slide-toggle | workspace-settings-general-devices-move-toggle | QA: On (team-set). Blank: On (đọc trước Save đầu tiên) | Luôn; enabled | [UI 5.0.0.1220] |
| U3 | Switch "Require Fixed Asset ID" | mat-slide-toggle | workspace-settings-general-devices-fixed-asset-toggle | QA: On (team-set, không phải default). **Blank: không có switch này** | Có ở QA; vắng ở blank (xem B12, Q6) | [UI 5.0.0.1220] |
| U4 | Cancel | button | workspace-settings-general-devices-cancel-button | Chỉ có khi form dirty | Dirty | [UI 5.0.0.1220] |
| U5 | Save | button | workspace-settings-general-devices-save-button | Chỉ có khi form dirty; enabled ở mọi tổ hợp đã thử | Dirty | [UI 5.0.0.1220] |
| U6 | Chuỗi i18n | `/assets/i18n/settings/general/en.json` khóa `devices` | — | Chỉ 4 chuỗi: devices, description, allowDeviceMoveWithoutArchiving, requireFixedAssetId. **Không có helper text, tooltip, thông báo lỗi hay thông báo Save** | — | [UI 5.0.0.1220] |
| U7 | Dialog Move Device (bề mặt tiêu thụ) | mat-dialog | move-device-options (radio group), move-device-option (x2), move-device-option-tooltip, move-device-archive-name-input, archive-device-confirm-keyword-input, move-device-cancel-archive, move-device-next-button, move-device-name-input, move-device-cancel-access | Hai bước "1 Archive", "2 Access". Switch On: hai radio "Move the device without archiving" và "Archive the device as part of the move process"; **radio Archive được chọn sẵn**. Next disabled lúc mới mở | Mở từ Device > Overview > Access > menu ⋮ > Move | [UI 5.0.0.1220] |
| U8 | Dialog New Smartphone (bề mặt tiêu thụ, switch Require On) | mat-dialog | input "Fixed Asset ID*" | Required, maxlength 50, đặt giữa Email và Marker Color; Next disabled khi để trống (Device Name cũng trống nên chưa tách riêng) | Tạo device | [UI 5.0.0.1220] |

## 2B. Impacted areas (mọi nơi hiển thị hoặc dùng setting này)
| ID | Surface | Setting nào ảnh hưởng, hiển thị gì | Probe status | Bug liên quan | Nhóm TC |
|---|---|---|---|---|---|
| S1 | Settings > General > Devices (panel) | Hai switch, Cancel/Save | **Đã quét** (QA chỉ đọc; blank Save) | 142735, 142778, 146120 | A |
| S2 | Manage > Devices > New Device (Camera, Emitter, Receiver, Smartphone, Smartwatch, Tracker/LBS) | Require: field "Fixed Asset ID*" bắt buộc, Next xám | **Đã quét** Smartphone trên QA khi Require On và Off (B11, B15); Tracker trên blank (không có field). Cả 6 loại (Camera, Emitter, Receiver, Smartphone, Smartwatch, Tracker) đã **tạo thật** trên QA với Require On (B24-B28): Camera, Smartphone, Smartwatch, Tracker có Fixed Asset ID bắt buộc; **Emitter và Receiver không có field này**. Camera chỉ thử RTMP Stream (IP Camera, RTMPS: NOT PROBED) | 142755, 142783, 142792, 142837, 142770, 140957 | B |
| S3 | Device Details > card "Device Details" (sửa Fixed Asset ID, helper text, nút Save) | Require: helper "Fixed Asset ID is required." | **Đã quét** (B17): Device Details là form sửa tại chỗ; xoá Fixed Asset ID khi Require On cho helper "Fixed Asset ID is required." và Save disabled; Cancel hoàn lại. Vòng 7: Save sửa Fixed Asset ID khi Require On đã chạy (B38-B41); khi Require Off, xoá Fixed Asset ID rồi Save được và giữ sau reload (B42) | 142738, 142762, 141229 | C |
| S4 | Manage > Devices list: cột Fixed Asset ID, Target Singular; export CSV/Excel/JSON | Cột có ở QA (Targets bật) | Cột đã thấy trên QA; blank không thấy cột (0 device). Export (vòng 7, B43): đã tải CSV, Excel, JSON; có cột Fixed Asset ID và Target Singular, 10 dòng khớp UI; CSV là UTF-16, kiểu device ghi "Smartwatchs" | 140867, 140881, 140913, 140841, 140873, 141274 | D |
| S5 | Move Device dialog (Device > Overview > Access > Move) và Move nhiều device | Move: có/không radio "without archiving" | Switch On **đã quét** (U7, B10); switch Off **đã quét** (B16). **Move thật đã chạy** khi switch On: không archive (B29) và có archive (B30). **Move thật khi switch Off đã chạy (B34); Move nhiều device không archive (B32) chạy được, có archive bị treo (B37); Move sang workspace khác không archive (B33) và có archive, sang Collect và AFP (B35); đổi Target Singular (B36)**. Còn NOT PROBED: Move sang workspace SRA (không có trong dropdown), Move nhiều device không archive khi switch Off | 141081, 141138, 140633, 148847, 141146, 141173, 140972, 141233, 141069 | E |
| S6 | Settings > General > Naming Convention ("Rename Device When Moved", "Default Name Part", Fixed Asset ID làm tên mặc định) | Require/Targets quyết định Fixed Asset ID có trong lựa chọn; Move dialog đổi tên khi move | Đọc i18n khóa `namingConvention`. Hành vi thấy gián tiếp khi Move (B29, B30): tên mặc định `<project>_Smartphone` và kiểm tra trùng tên device khi Save. Vòng 7 (B44): đọc panel Naming Convention (Require Unique Device Names On, Rename Device When Moved On, Part 1 Project/Subsite, Part 2 Model, Part 3 Not Used, Require Unique Map Element Names Off; tuỳ chọn Part: Not Used, Fixed Asset ID, IMEI/Serial, Model, Project/Subsite, Target Singular); Move đơn có ô Device Name điền sẵn `<project>_<Model>`, bulk Move không có ô này nên tên giữ nguyên. Đổi cấu hình Part để thử Fixed Asset ID trong tên: NOT PROBED (setting dùng chung) | 141135, 141136, 141150, 141279, 142463, 157134 | F |
| S7 | Reports & Analytics > Audit Logs > Record Management | Mỗi Save ghi "Edit Record" | **Đã quét** trên blank (B9) | 140737 | G |
| S8 | Settings > Security Policies > Security Roles > Devices (Move, Edit, Archive) | Quyền Move độc lập Edit; title bug 141081 nhắc "Default and Custom Roles" | Vòng 7 (B45): đã đọc ma trận Security Roles và form New Team Singular Security Role (không Save): hàng Devices có View, Edit, Create, Command, Actions, Archive, Delete; Actions = All/Custom/None, Custom mở "Device Actions" gồm Forward, Live Links, **Move**, Share (Yes/No), nên Move độc lập Edit (158591/158592); role mới mặc định Edit None, Command None, Actions All, Archive None. User bị giới hạn thật: NOT PROBED (cần QA lead gán role) | 141081, 158496, 158591, 158592, 159664 | H |
| S9 | Device Archive, Move & Archive, Archived/Deleted devices (field Fixed Asset ID xám, cột hiển thị) | Move: archive bản cũ, bản mới Active | Move có archive đã chạy (B30): bản cũ Archived đổi tên, bản mới Active. Xem bản Archived đã quét (B31): Fixed Asset ID bị disable (141229), không Restore. Vòng 7 (B46): menu hàng của Archived chỉ có Tags, Reports, More Options (Merge, Delete); Merge mở danh sách device (radio, Merge disabled tới khi chọn), Delete hỏi xác nhận "You are deleting device ..." kèm project; cả hai đã Cancel. Archive-only trên trang Log, hiển thị cột (141231) cho bản Archived: NOT PROBED | 139818, 141229, 141231, 140626, 137627 | E |
| S10 | REST API create/edit device | Require áp dụng cho API | NOT PROBED (ngoài phạm vi UI; 143331 còn New) | 143299, 143331 | I |
| S11 | Loại workspace: Plus, Track, Protect, Collect, AFP, SRA, panther | Toggle Require ẩn/hiện, cột Fixed Asset ID, Move dialog | Blank là workspace chỉ có Camera + Tracker/LBS (không phải Plus đầy đủ): NOT PROBED cho SRA, Protect, Collect, AFP | 146120, 146179, 146180, 141097, 140873, 140874, 141136 | J |
| S12 | Portal > Targets (phụ thuộc) | Targets tắt thì toggle Require ẩn, cột Fixed Asset ID/Target Name ẩn | NOT PROBED (Portal đổi cấu hình môi trường). Suy luận từ blank: Targets nhiều khả năng đang tắt `[GUESS]` | 142739, 142783, 142792, 142463, 142578 | J |
| S13 | Smart Search, Map, Alert Detail > Device Info, Reports > Device Detail (có hiển thị Fixed Asset ID hay không) | Chưa biết | Vòng 7 (B47): Smart Search không tìm ra device theo giá trị Fixed Asset ID (thử 2 giá trị, 1 Active vừa lưu, 1 Archived), tìm theo tên thì ra; menu Reports của device chỉ có History, Stops, Events, Alerts, Logs (không có "Device Detail"); History của device test: "No History". Map và Alert Detail: NOT PROBED (device test không có vị trí/alert) | — | K |
| S14 | Ngôn ngữ (French, Arabic) của panel, dialog Move, helper text | Chuỗi dịch | NOT PROBED (cần đổi ngôn ngữ user) | — | K |
| S15 | Role truy cập Settings > General (user không có quyền) | Ai thấy panel Devices | NOT PROBED | — | H |

## 3. Behavior (hành động → kết quả)
| ID | Action | Precondition | Result | Tag |
|---|---|---|---|---|
| B1 | Mở Settings > General | Bất kỳ | Tất cả panel đóng; mở "Devices" thì thấy 1 hoặc 2 switch tuỳ workspace | [UI 5.0.0.1220] |
| B2 | Đổi một switch (chưa Save) | Form sạch | Hiện Cancel + Save (enabled); switch đổi ngay | [UI 5.0.0.1220] |
| B3 | Đổi switch rồi đổi về giá trị đã lưu | Form dirty | Form **vẫn dirty**, Save vẫn enabled (không so với giá trị đã lưu) | [UI 5.0.0.1220] |
| B4 | Cancel khi dirty | Có đổi | Cả hai switch về giá trị đã lưu (QA: On, On), Cancel/Save biến mất, panel vẫn mở | [UI 5.0.0.1220] |
| B5 | Mở panel khác (Encryption Key) khi Devices dirty | Dirty | Devices tự đóng, không có cảnh báo; mở lại Devices: giá trị dirty còn đó và Cancel/Save còn trong DOM | [UI 5.0.0.1220] — Q4 |
| B6 | Rời sang Settings > Customize khi dirty rồi quay lại General | Dirty | Chuyển trang ngay, **không có hộp thoại unsaved changes**; quay lại: mọi panel đóng, giá trị về giá trị đã lưu (thay đổi bị bỏ im lặng) | [UI 5.0.0.1220] — Q4 |
| B7 | Save (blank, Move On → Off) | Dirty | Form về sạch (Cancel/Save biến mất), switch Off. Không bắt được toast/snackbar bằng DOM trong 3,2 s (chưa xác nhận bằng mắt) | [UI 5.0.0.1220] — Q5 |
| B8 | Tải lại trang sau Save | Đã Save Off | Switch Off giữ nguyên (đã lưu server). Ghi chú môi trường: tải lại trực tiếp URL `/aware/workspace-settings/general` lần đầu OK, lần hai kẹt màn splash (không có panel sau ~25 s); vào từ gốc rồi bấm Settings thì bình thường | [UI 5.0.0.1220] |
| B9 | Xem Audit sau 2 lần Save | Reports > Record Management | 2 dòng **Edit Record**: Entity Type "Settings", Entity Name "Device", Additional Information "Field(s) Changed: Allow device move without archiving: true => false" và "false => true"; Event Description "Log entry for each time a user edits an existing record." | [UI 5.0.0.1220] |
| B10 | Mở Move Device (QA, Move On) | Device Active có Access project | Dialog hai bước, hai radio, radio Archive chọn sẵn, có Archive Name, câu cảnh báo "Have all records been uploaded from this device? Archiving or moving it now may cause historical data to be assigned to a different device instance. Type Archive below to continue.", Next disabled | [UI 5.0.0.1220] — Q9 |
| B11 | Mở New Smartphone (QA, Require On) | — | "Fixed Asset ID*" bắt buộc, maxlength 50, Next disabled khi form trống | [UI 5.0.0.1220] |
| B12 | Mở Settings > General > Devices trên blank | Workspace blank (Cameras + Trackers, 0 device) | **Chỉ có switch Move (On)**; không có "Require Fixed Asset ID"; New Tracker không có Fixed Asset ID (có Device Name*, Model, IMEI*) | [UI 5.0.0.1220] — Q6 |
| B14 | **Save QA: tắt cả hai switch (On/On → Off/Off) trong một lần Save** | Dirty cả hai | Save enabled; form về sạch; không bắt được toast trong 3 s. Audit ghi **2 dòng Edit Record riêng** (một dòng mỗi trường): "Require Fixed Asset ID: true => false" và "Allow device move without archiving: true => false", cùng phút | [UI 5.0.0.1220] — Q10 trả lời một phần |
| B15 | New Smartphone khi Require **Off** (QA, đã Save) | Switch Off | Nhãn "Fixed Asset ID" **không có dấu \***, input vẫn maxlength 50, nhập chỉ Device Name thì **Next enabled** (khi On thì Fixed Asset ID\* bắt buộc, B11) | [UI 5.0.0.1220] |
| B16 | Move Device khi Move **Off** (QA, đã Save) | Device Active có Access project | Dialog **không còn radio**: không có "Move the device without archiving"; vào thẳng bước Archive (Archive the device as part of the move process, Archive Name, câu cảnh báo "Type Archive below to continue."), Next disabled | [UI 5.0.0.1220] — Q3 trả lời một phần |
| B17 | Device Details (QA, Require **On**): xoá Fixed Asset ID rồi Tab | Device 140806 có Fixed Asset ID | Helper đỏ "Fixed Asset ID is required.", field invalid, Cancel enabled, **Save disabled**. Cancel trả lại giá trị gốc, thanh Cancel/Save biến mất, không dialog xác nhận | [UI 5.0.0.1220] |
| B18 | Khôi phục QA (Off/Off → On/On, một lần Save) rồi reload từ gốc | — | Sau reload: Move On, Require On. Audit thêm 2 dòng "false => true" (Require và Move) | [UI 5.0.0.1220] |
| B19 | **Tạo device thật khi Require On** (QA): New Smartphone, chỉ nhập Device Name | Require On | Next vẫn disabled; thêm Fixed Asset ID thì Next enabled, sang bước Access (chọn Subsite hoặc Project bằng radio, có ô Search; Back, Save and Create Another, Save). Chọn project `AI_QA_TEST_ROUTE_DEFAULTS_20261119` rồi **Save**: dialog đóng, không bắt được toast. List có device Active, cột Fixed Asset ID đúng giá trị, thẻ Smartphones tăng | [UI 5.0.0.1220] |
| B20 | **Tạo device thật khi Require Off** (QA, sau Save Off): New Smartphone chỉ Device Name | Require Off | Next enabled, sang Access, Save được. Device Active, cột Fixed Asset ID **trống** | [UI 5.0.0.1220] |
| B21 | Require trở lại On, mở device tạo lúc Off (thiếu Fixed Asset ID), sửa Carrier | Device cũ thiếu Fixed Asset ID | Fixed Asset ID hiện helper "Fixed Asset ID is required.", **Save disabled** dù chỉ sửa field khác: device cũ bị chặn sửa tới khi nhập Fixed Asset ID (trả lời Q2) | [UI 5.0.0.1220] |
| B22 | Nhập 52 ký tự vào Fixed Asset ID (device ở B21) | Edit | Input **cắt cứng ở 50 ký tự**, không báo lỗi, Save enabled; **Save** lưu thành công (thanh Cancel/Save biến mất, không toast); list hiện đủ 50 ký tự | [UI 5.0.0.1220] — Q8 một phần |
| B23 | Menu hành động hàng device (list) | Device Active | Move Device, Share Device, Device Forward, Share Live Link, Tags, Deactivate, Config Templates, Reports, More Options (Send New Invite Code, Send App Update, Archive, Merge, Delete Metadata, Delete). Chưa dùng mục nào | [UI 5.0.0.1220] |
| B24 | **Tạo Camera thật** (QA, Require On) | Stream Source Type: IP Camera (HTTP/RTSP/ONVIF), RTMPS Stream, RTMP Stream | Dialog 3 bước Details, Credentials, Access. Bắt buộc: Device Name, Stream Source Type, Fixed Asset ID (max 50); với RTMP còn Serial Number (Next vẫn disabled tới khi có Serial, field không có dấu \*). Thiếu Fixed Asset ID: Next disabled **và tab Credentials, Access bị xám** (khớp bug 142837). Đủ field: Credentials hiện "RTMP URL" (sinh tự động, không ghi vào pack), Access chọn project rồi Save: device Active, cột Fixed Asset ID đúng | [UI 5.0.0.1220] |
| B25 | **Tạo Emitter thật** | Require On | Dialog 3 bước Configuration, Locations, Access. **Không có field Fixed Asset ID**, Require không áp dụng. Bắt buộc: Name (max 50), Frequency + Units, Transmit Power + Units, Antenna Type, Polarization. Locations không bắt buộc ("No Locations", nút New Location). Save: Active, cột Fixed Asset ID trống | [UI 5.0.0.1220] |
| B26 | **Tạo Receiver thật** | Require On | Giống Emitter, **không có Fixed Asset ID**; mặc định điền sẵn Frequency, Antenna Type (Half-wave Dipole), Polarization (Horizontal), Marker Color Magenta; chỉ cần Name. Save: Active, cột Fixed Asset ID trống | [UI 5.0.0.1220] |
| B27 | **Tạo Smartwatch thật** | Require On | Có Fixed Asset ID\* (max 50). Chỉ Device Name: Next disabled; thêm Fixed Asset ID thì Next enabled. App Name mặc định "360 Plus Smartwatch", Device Template "System Template". Save: Active, Fixed Asset ID đúng | [UI 5.0.0.1220] |
| B28 | **Tạo Tracker/LBS thật** | Require On | Có Fixed Asset ID\* (max 50), cộng IMEI\* và Model\* (chọn từ danh sách). Name + IMEI + Fixed Asset ID mà thiếu Model: Next vẫn disabled. Đủ bốn field: Save được | [UI 5.0.0.1220] |
| B29 | **Move thật không archive** (device A, switch Move On) | Radio "Move the device without archiving" | Archive Name và cảnh báo ẩn, Next enabled. Bước Access: Workspace, Subsite & Project (điền sẵn project hiện tại), Target Singular, Device Name (điền sẵn `<tên project>_Smartphone`). **Xoá project thì Save bị disable (không có Unassign)**. Chọn project khác rồi Save: cùng một device, vẫn Active, **đổi tên theo mặc định**, project mới, Fixed Asset ID giữ nguyên; không toast | [UI 5.0.0.1220] |
| B30 | **Move thật có archive** (device B) | Radio Archive (mặc định) | Archive Name mặc định `<tên> - Archived 2026/11/26`; ô "Type Archive": **phân biệt hoa thường** ("archive" giữ Next disabled, "Archive" mở Next). Bước Access: tên mặc định `<project>_Smartphone` **trùng device khác thì Save disabled mà không có thông báo lỗi**; đổi tên duy nhất thì Save enabled. Sau Save: device cũ đổi tên thành Archive Name, Status **Archived** (có lúc "Archiving in progress"), ở project cũ; **device mới Active** ở project đích với tên đã nhập và Fixed Asset ID được sao chép; số thẻ Smartphones tăng | [UI 5.0.0.1220] — Q9 trả lời |
| B31 | **Xem device Archived** (list và trang chi tiết) | Device đã Move có archive | List: menu hàng chỉ có Tags, Reports, More Options > Merge, Delete (**không Move, Share, Restore**). Thanh hàng loạt khi chọn device Archived (một mình hoặc cùng Camera): chỉ Tags và More. Trang chi tiết: badge "Archived", tab Overview/Command/Config/Log/Collects/Files, thẻ Access hiện project cũ **không có menu hành động**, Go Invisible xám, menu ⋮ chỉ có Favorite; Device Details: **chỉ Device Name sửa được**, Email, IMEI, Carrier, Fixed Asset ID bị disable (khớp bug 141229). **Không tìm thấy chức năng Restore/Unarchive nào** | [UI 5.0.0.1220] — Q12 |
| B32 | **Move nhiều device từ list** (3 device, switch On) | Chọn Tracker, Smartwatch, Receiver | Dialog "Move 3 selected devices", bước Archive có hai radio nhưng **không có ô Archive Name**; bước Access chỉ có Workspace và Subsite & Project (trống, Save disabled tới khi chọn), **không có Device Name, Target Singular**. Chọn project đích rồi **Save một lần: cả 3 device sang project đích, tên giữ nguyên, Active, không toast**. Lưu ý giao diện: thứ tự icon thanh hàng loạt đổi theo loại device được chọn (với Tracker icon đầu là Device Forward, mình mở nhầm rồi Cancel) | [UI 5.0.0.1220] |
| B33 | **Move sang workspace khác** | Dialog Move > Access > Workspace | Dropdown liệt kê khoảng 60 workspace; đổi workspace thì ô project trống và nạp project của workspace đó (Vu Blank v34 chỉ có project "22"); tên mặc định đổi theo (`22_Aventech`: `<project>_<Model>` cho Tracker). Save (không archive) Tracker sang Vu Blank v34: **device biến mất khỏi QA** (không để lại bản Archived) và hiện ở v34: Active, project 22, Site/Team 1, System Template; v34 không có cột Fixed Asset ID (Targets không bật), nên **chưa kiểm được Fixed Asset ID có mang sang không**. Avatar > Switch Workspaces mở thẳng URL workspace đích, đã đăng nhập sẵn | [UI 5.0.0.1220] — Q13 |
| B34 | **Move thật khi switch Move Off** (device B mới, QA) | Move Off + Save | Dialog không radio, chỉ đường archive: Archive Name, "Type Archive". Sau Save: device cũ đổi tên `<tên> - Archived 11/26/2026` (Archived, project cũ), **device mới Active** ở project đích tên `<project>_Smartphone`, Fixed Asset ID 50 ký tự sao chép. **Chú ý định dạng ngày trong Archive Name: lần trước `2026/11/26`, lần này `11/26/2026`** (Q14) | [UI 5.0.0.1220] |
| B35 | **Move sang workspace khác có archive; sang loại khác** (Camera → QA 360 Collect, Smartphone → QA 360 AFP) | Move On, radio Archive + gõ "Archive" | Nhãn bước Access theo tên tuỳ biến của workspace đích ("Subsite 123 & Project" ở Collect, "Subsite 1 & Office" ở AFP); đổi workspace thì tên mặc định đổi theo (`00 Vu Project_Camera`, `1_Smartphone`) và có thể sửa. Save: QA giữ **bản Archived** (`<tên> - Archived 2026/11/26`), workspace đích có device mới Active. Collect: `AI_QA_TEST_DEVSET_CAM_COLLECT` ở project "00 Vu Project". AFP: `AI_QA_TEST_DEVSET_SPH_AFP` Active, **Fixed Asset ID được mang sang** (AFP có cột này), template "kieu protect" và App "360° Protect" giữ nguyên, Team "Alina Team", Office "1". **Dropdown Workspace của Move có 75 workspace nhưng không có workspace SRA** (QASRA Workspace chỉ có trong Switch Workspaces) | [UI 5.0.0.1220] — Q15 |
| B36 | **Đổi Target Singular khi Move** (smartwatch, switch On, không archive) | Dialog Access | Danh sách Target phụ thuộc project đích: project `AI_QA_TEST_DEVSET_DEST` chỉ có "None"; "00 Vu Project 06/25/2024" có None + 12 target (#Beta_Test, 123, 123123, Alpha, Alpha 10, Nguyễn-Zoë 2, Target 1, Target 3, Target 4, Target 5, alpha, mobile target). Chọn "Target 1" rồi Save: list hiện Target Singular = Target 1, project mới, Active; không toast | [UI 5.0.0.1220] |
| B37 | **Move nhiều device CÓ ARCHIVE bị treo** (bulk, 2 device) | Thử 3 lần: switch Off x2, switch On x1 | Sau Save: spinner trong dialog, **Cancel và Save đều disabled, không bao giờ đóng** (đợi tới 71 giây). Tải lại trang: **chỉ device đầu tiên được archive** (sinh bản `<tên> - Archived 2026/11/26`, lần sau là `... - Copy (1)` vì trùng tên), **bản mới vẫn ở project cũ (không được move)**, device thứ hai không đổi. Nghĩa là **lỗi không phụ thuộc switch Move**. Đối chứng: bulk không archive (B32) chạy bình thường. Ứng viên bug; **đã tra ADO live 2026-11-26: không có bug trùng** (gần nhất: 153117 New "Move Archive device không hiện device Archived", 159775/160296/160393 Closed "Move treo loading khi chọn Target/workspace", 159633 và 158572 Closed về ô xác nhận Archive khi Move nhiều device); **đã báo: ADO bug 164073 (2026-11-26, New, assign Vu Nguyen, Found In 5.0.0.1223, Sprint 256, parent 159975, Related 158572, 159775, 160296, 160393, 3 ảnh annotated)** | [UI 5.0.0.1220] — Q16 |
| B13 | Danh sách Devices (QA) | Targets bật | Cột "Fixed Asset ID" và "Target Singular" có mặt; Device Details có "Target Singular" và "Fixed Asset ID" | [UI 5.0.0.1220] |

## 3B. CRUD matrix (bắt buộc cho mọi function cho phép CRUD; yêu cầu của user 2026-11-26)
Hai switch là setting singleton nên: Create = bật lần đầu + Save, Update = đổi giá trị + Save, Delete = tắt + Save (về trạng thái không áp dụng), Read = hiển thị panel và mọi nơi tiêu thụ.

| Operation | Switch "Allow device move without archiving" | Switch "Require Fixed Asset ID" | Kiểm tra sau Save | Status |
|---|---|---|---|---|
| **Create** (bật lần đầu) | Mặc định đã On; không có bước Create riêng | Off → On + Save | Reload, Create/Edit Device, list, Audit, role khác | Move: n/a (default On). Require (bật lại Off → On + Save trên QA): **Đã probe** (B18, Audit false => true); tác động lên Create Device khi On: B11, Device Details: B17. Bật lần đầu trên workspace mới: NOT PROBED (Q6) |
| **Update** (đổi giá trị) | On → Off + Save, rồi Off → On + Save | Đổi khi có dữ liệu cũ thiếu Fixed Asset ID | Reload: giữ đúng (B8). Audit: 2 dòng Edit Record (B9). Move dialog: NOT PROBED | Move: **Đã probe** blank (Save, reload, Audit) và QA (B14, B18). Require: **Đã probe** trên QA (B14, B18, Audit). Device cũ thiếu Fixed Asset ID: bị chặn Save (B21). Biên 50 ký tự: cắt cứng (B22). Vòng 7: 1 ký tự lưu được (B38); Unicode và ký tự đặc biệt `Ünï-漢字_<b>&"'%#@!` lưu và giữ nguyên sau reload (B39); chuỗi toàn khoảng trắng: server trả 400, UI không báo lỗi (B40); trùng giá trị giữa hai device Active được chấp nhận (B41) |
| **Delete** (tắt) | Off + Save = chỉ cho archive | On → Off + Save | Move dialog ẩn radio (R4) | Move Off: **Đã probe** trên QA, dialog ẩn radio (B16). Require Off: **Đã probe**, Fixed Asset ID không còn bắt buộc, Next enabled (B15). Tạo device thật khi Require On và Off rồi Save: **Đã probe** (B19, B20) |
| **Read** | Panel, Move dialog (On, B10), Audit (B9) | Panel (QA), New Device (U8), cột list | Mọi bề mặt S1-S15 | Một phần: xem bảng 2B |
| **Update không đổi** | Toggle Off rồi On về giá trị đã lưu | Tương tự | Form vẫn dirty (B3); Save ghi 1 dòng Audit "true => true"? | **Đã probe (vòng 7, B48):** Save enabled, gửi POST SE.PatchOrgSetting (204) nhưng **không ghi dòng Audit nào** (Q10 trả lời) |
| **Failure path** | Save lỗi server (mất mạng, 4xx/5xx), nhiều admin sửa cùng lúc | Giống Move; thêm lỗi 142735 (không Save được) và 142778 (workspace mới) | Form giữ dirty, thông báo lỗi, giá trị cũ còn | **NOT PROBED** (không có chuỗi lỗi trong i18n, Q5) |
| **Cancel** (đối chứng) | Cancel khi dirty | Cancel | Về giá trị đã lưu | **Đã probe** (B4) |

## 4. Business logic and rules
| ID | Rule | Source | Tag |
|---|---|---|---|
| L1 | Move without archiving chỉ được phép khi switch Move On. Off = mọi lần move đều archive bản cũ và tạo bản mới Active. | R1, R4, R6 | [REQ ADO 139815] |
| L2 | Require Fixed Asset ID On: không tạo/sửa device nếu Fixed Asset ID trống ở các loại device có field này. | R10 | [REQ ADO 142707] |
| L3 | Sensor Kit không có Fixed Asset ID: Require không áp dụng. | R13 | [REQ ADO 142770] |
| L4 | Targets tắt: toggle Require ẩn và không chặn tạo device. | R12 | [REQ ADO 142739, 142783] |
| L5 | Mỗi Save ghi Audit (Edit Record, Entity Settings/Device, trường đổi true/false). | R5, B9 | [REQ ADO 140737] [UI 5.0.0.1220] |
| L6 | Hai switch lưu cùng một Save (cùng nút Save của panel). | B2 | [UI 5.0.0.1220] |
| L7 | Form dirty không so sánh với giá trị đã lưu; không có guard khi mở panel khác hoặc rời trang. | B3, B5, B6 | [UI 5.0.0.1220] — Q4 |
| L8 | Giá trị trên QA (cả hai On) là team-set, không phải default. Default chuẩn: Move On (R3 + blank), Require Off (R8, chưa đọc được trên workspace mới). | R3, R8, U2, U3 | [REQ ADO 139816, 142708] |

## 5. UX / layout (chưa đo)
Không đo layout trong pack này (khoảng cách switch, căn Cancel/Save, màu switch theo theme): `NOT TESTED`, cần đo toàn kích thước nếu viết case giao diện. Bug 148847 (font size và màu trong Move dialog khi bật/tắt switch) đã Closed: dùng làm tham chiếu khi đo.

## 6. Open questions (gửi BA)
| ID | Câu hỏi | Liên quan | Owner / ngày | Trả lời |
|---|---|---|---|---|
| Q1 | Story 142707 ghi "không áp dụng cho SRA" nhưng bug 146120/146179/146180 (Closed) kỳ vọng SRA có toggle Require khi Portal bật Targets. Quy tắc hiện hành cho SRA là gì? | R7, S11 | BA, 2026-11-26 | |
| Q2 | Bật Require khi đã có device cũ thiếu Fixed Asset ID: **UI hiện tại chặn Save mọi chỉnh sửa của device đó tới khi nhập Fixed Asset ID (B21)**. Đây có phải thiết kế mong muốn, và có cần dữ liệu cũ được migrate/cảnh báo? | R10, S3 | BA | |
| Q3 | Switch Move Off: **UI đã cho thấy dialog ẩn radio, vào thẳng bước Archive (B16)**. Còn hỏi: Move nhiều device từ list và API cũng bị chặn move-không-archive? Ẩn hẳn radio là đúng thiết kế hay mong đợi radio disabled? | R4, S5 | BA | |
| Q4 | Có cần cảnh báo unsaved changes khi mở panel khác hoặc rời Settings? (UI hiện bỏ im lặng, giống Alerts Q6.) | B5, B6 | BA | |
| Q5 | Save thành công/thất bại có thông báo gì (toast), nội dung? Không bắt được toast và i18n không có chuỗi lỗi. | B7, mục 3B failure | BA | |
| Q6 | Workspace mới: switch Require ẩn vì Portal Targets tắt? Default Off thật sự hiển thị thế nào (chưa đọc được trên workspace mới)? | U3, B12, S12 | BA | |
| Q7 | Portal tắt Targets rồi bật lại: giá trị Require đã lưu được giữ hay reset? Khi switch bị ẩn (Targets tắt) và giá trị lưu là On, Create Device có bị chặn không (142792)? | S12 | BA | |
| Q8 | Fixed Asset ID: có duy nhất trong workspace không? Chuỗi toàn khoảng trắng có tính là trống? Ký tự đặc biệt/Unicode được phép? (Đã biết: input cắt cứng ở 50 ký tự, không báo lỗi, B22. **Vòng 7:** hai device Active dùng chung giá trị được (B41); Unicode và ký tự đặc biệt được lưu (B39); chuỗi toàn khoảng trắng bị server 400 mà UI im lặng (B40). Còn hỏi: duy nhất hay không là chủ ý? Khoảng trắng phải báo lỗi "required"?) | R10, R15 | BA | |
| Q12 | Device Archived không có Restore/Unarchive ở list, trang chi tiết hay thanh hàng loạt (chỉ Tags, Merge, Delete, Favorite). Đây là thiết kế mong muốn (archive một chiều)? Merge dùng để làm gì với device Archived? | B31 | BA | |
| Q13 | Move sang workspace khác: device biến khỏi nguồn (không có bản Archived), Fixed Asset ID/Archive-only có áp dụng? Workspace đích không bật Targets (không có cột Fixed Asset ID) thì giá trị Fixed Asset ID bị bỏ hay giữ? Cần quyền gì ở workspace đích? | B33 | BA | |
| Q14 | Archive Name mặc định dùng định dạng ngày nào? Lần Move đầu hiện `2026/11/26`, lần sau `11/26/2026` trên cùng workspace QA (có thể do định dạng ngày workspace bị đổi bởi phiên khác). Quy tắc là theo định dạng ngày của workspace? | B34 | BA | |
| Q15 | Workspace loại SRA không xuất hiện trong dropdown Move (QASRA Workspace chỉ có ở Switch Workspaces): thiết kế (không move vào SRA) hay do quyền? Move sang workspace Collect/AFP mang theo Fixed Asset ID (AFP có), Template, App Name; Collect/Track/Blank (không Targets) thì sao? | B35 | BA | |
| Q16 | (Đã báo bug 164073) Bulk Move có archive treo: dialog không đóng, chỉ device đầu được archive, bản mới không được move, device thứ hai không đổi (tái hiện 3 lần, cả khi switch On). Có phải lỗi? Cần kiểm tra bug trùng trước khi báo. **ĐÍNH CHÍNH vòng 7 (B50): treo không phải do "bulk"; Move có archive của Receiver (đơn lẻ hoặc trong bulk) treo, 2 Camera (switch On hoặc Off) hoàn tất bình thường; xem mục Vòng 7. Bug 164073 cần bổ sung.** | B37, B50 | Dev/BA | |
| Q9 | **Đã trả lời bằng UI (B30):** từ khoá xác nhận là "Archive", phân biệt hoa thường; ghi chú cũ "CONFIRM" lỗi thời. Còn hỏi: có phải thiết kế mong muốn là phân biệt hoa thường, và Save bị disable khi trùng tên mà không có thông báo lỗi có chấp nhận được không? | B10, B30 | BA | |
| Q10 | Một lần Save đổi cả hai switch ghi **2 dòng Audit (một dòng mỗi trường), đã quan sát (B14)**. **Vòng 7 (B48): Save không đổi giá trị gửi POST 204 và không ghi dòng Audit nào.** Còn hỏi: đó có phải chủ ý? | B9, mục 3B | BA | |
| Q11 | Role nào thấy và sửa được panel Devices (Workspace Admin, Site Admin, custom role)? | S15 | BA | |

## 7. Known bugs / exclusions (index đồng bộ, **chưa đọc lại live ngày 2026-11-26**)
| Bug | Title (rút gọn) | State | Ghi chú |
|---|---|---|---|
| 143331 | REST API, Targets tắt/Sensor Kit: nhập Fixed Asset ID vẫn tạo/sửa được | **New** | Duy nhất còn mở trong phạm vi; loại khỏi case UI, ghi vào nhóm I |
| 142735 | Require bật > Save không lưu được | Closed (Verified) | Case Save regression |
| 142778 | Workspace mới bật Require > Save không chạy | Closed | Case Save trên workspace mới |
| 142738, 142755, 142762 | Helper text, Next xám, Save bật khi sửa Fixed Asset ID | Closed | Case Create/Edit |
| 142739, 142783, 142792 | Targets tắt: ẩn toggle, Create không bị chặn | Closed | Case phụ thuộc Targets |
| 142770, 142837 | Sensor Kit; Camera: Credentials xám | Closed | Case theo loại device |
| 146120, 146179, 146180 | SRA: toggle Require, New Device dialog, Device Details | Closed | Q1 |
| 140633, 140737, 141081, 141138, 148847 | Move dialog theo toggle; Audit; font/màu | Closed | Case Move/Audit |
| 140841, 140873, 141274, 141097 | Cột và field Fixed Asset ID theo workspace | Closed | Case list/loại workspace |
| 141135, 141136, 141150, 157134 | Rename device khi move, Default Device Naming | Closed | Case Naming Convention |
Tìm bằng khóa "Fixed Asset", "Device Move", "Settings > General > Devices"; chưa quét hết bug title không chứa các cụm này.

## 8. Coverage checklist
| Mục | Trạng thái |
|---|---|
| Hai switch: mặc định, Save, Cancel, reload | Move: đã probe (blank + QA). Require: đã probe Save và reload trên QA; default Off trên workspace mới NOT PROBED (Q6) |
| Dirty state, guard, mở panel khác | Đã probe |
| Giới hạn/ký tự Fixed Asset ID | maxlength 50 cắt cứng (B22); vòng 7: 1 ký tự OK, Unicode/ký tự đặc biệt OK, khoảng trắng bị server 400 mà UI im lặng, trùng giữa hai device Active được chấp nhận (B38-B41). Trùng khi tạo mới: NOT PROBED |
| Move dialog theo switch | On và Off đã quét (B10, B16, bulk B54); Move thật đã chạy (vòng 4-8: B29-B37, B50, B56, B57); chỉ Receiver treo khi archive (bug 164073), Emitter chưa kết luận |
| Create Device theo loại | Smartphone: tạo thật khi Require On và Off (B19, B20); Tracker (blank, chỉ mở dialog); Camera (RTMP, vòng 4; IP và RTMPS vòng 7, B49), Emitter, Receiver, Smartwatch, Tracker trên QA: đã tạo ở vòng 4 |
| Edit Device và Device Details | Require On: helper và Save disabled đã quét (B17); Save sửa device: đã chạy (B38-B42); Require Off: xoá Fixed Asset ID rồi Save được (B42) |
| Audit | Đã probe cả hai switch (Move trên blank và QA, Require trên QA) |
| Security Roles | Đã đọc ma trận và form role (B45); user bị giới hạn thật: NOT PROBED |
| Export | Đã probe CSV, Excel, JSON (B43) |
| REST API, ngôn ngữ, loại workspace khác | NOT PROBED (user loại ra khỏi phạm vi 2026-11-26) |
| Layout | NOT TESTED |

## 9. Test case candidates (nhóm theo impacted area; ~48 case, số chỉ là gợi ý)
| Nhóm | Case | Liên quan | Loại | Priority |
|---|---|---|---|---|
| A. Panel và Save | 001 Panel Devices ở vị trí alphabet, mặc định đóng; 002 chuỗi nhãn và subtitle; 003 **Save Move On → Off, reload, đọc lại**; 004 **Save Move Off → On, reload**; 005 **Save Require Off → On, reload** (Q6, cần workspace có Targets); 006 **Save Require On → Off, reload**; 007 Save cả hai switch trong một lần; 008 Cancel khôi phục cả hai; 009 đổi rồi đổi về giá trị cũ vẫn dirty (B3); 010 Save lỗi server (Q5); 011 hai admin sửa đồng thời | S1, B2-B8 | Manual | High |
| A2 | 012 mở panel khác khi dirty (Q4); 013 rời trang khi dirty (Q4); 014 Save workspace mới bật Require (142778); 015 role không có quyền Settings (Q11) | B5, B6, S15 | Manual | Medium |
| B. Create Device | 016 Require On: Smartphone bắt buộc Fixed Asset ID (Next xám) rồi **Save tạo device**; 017 Require Off: tạo không cần Fixed Asset ID rồi Save; 018-021 lặp lại cho Camera, Emitter, Receiver, Smartwatch, Tracker; 022 Fixed Asset ID biên 1/50/51 ký tự; 023 chỉ khoảng trắng (Q8); 024 Unicode/ký tự đặc biệt; 025 Camera thiếu Fixed Asset ID: Credentials xám (142837); 026 Sensor Kit không áp dụng (142770); 027 trùng Fixed Asset ID (Q8) | S2 | Manual | High |
| C. Edit/Device Details | 028 Require On: xoá Fixed Asset ID, helper "Fixed Asset ID is required.", Save disabled; 029 sửa Fixed Asset ID + field khác rồi **Save**, reload; 030 device cũ thiếu Fixed Asset ID khi Require bật (Q2); 031 device Archived/Shared: Fixed Asset ID xám (141229) | S3, S9 | Manual | High |
| D. List và export | 032 cột Fixed Asset ID và Target Singular khi Targets bật; 033 Targets tắt: cột ẩn (blank); 034 export CSV/Excel/JSON chứa Fixed Asset ID (140867, 140881) | S4 | Manual | Medium |
| E. Move | 035 Move On: có hai radio, mặc định Archive; 036 **Save Move Off rồi mở Move: radio ẩn** (Q3); 037 Move có archive: bản cũ Archived, bản mới Active; 038 Move không archive khi On, device giữ nguyên; 039 Move nhiều device từ list theo switch; 040 Move sang workspace khác; 041 từ khóa cảnh báo (Q9); 042 đổi tên khi move (Naming Convention) | S5, S6, S9 | Manual | High |
| F. Naming Convention | 043 Default Name Part có Fixed Asset ID khi Require/Targets bật; 044 Rename Device When Moved với Fixed Asset ID | S6 | Manual | Medium |
| G. Audit | 045 Edit Record cho Move (đã thấy, lặp lại sau Save); 046 Edit Record cho Require (đã thấy trên QA: B14, B18); 047 Save không đổi giá trị: POST 204 nhưng không có dòng Audit (B48) | S7 | Manual | Medium |
| H. Role | 048 custom role Move độc lập Edit (158592); 049 role không có quyền Settings thấy gì | S8, S15 | Manual | Medium |
| I-K. Khác | REST API tuân Require (143331 New); SRA/Collect/Protect/AFP theo loại workspace (Q1); French/Arabic; Smart Search/Map/Alert Detail hiển thị Fixed Asset ID | S10, S11, S13, S14 | Manual/API | Medium |

## 10. QA knowledge
| ID | Loại | Nội dung |
|---|---|---|
| K1 | Dữ liệu | Giá trị trên QA (Move On, Require On) là team-set. Đừng gọi là default. Default chuẩn: Move On (ADO + blank), Require Off (ADO, chưa đọc trên workspace mới). |
| K2 | Môi trường | Blank workspace không có switch Require và không có Fixed Asset ID khi tạo Tracker (Targets nhiều khả năng tắt). Muốn test Require phải dùng workspace có Targets: QA dùng chung (user cho phép đổi rồi khôi phục 2026-11-26; đổi switch ảnh hưởng tester khác trong lúc Off, nên giữ thời gian ngắn và ghi ledger) hoặc workspace riêng. |
| K3 | Môi trường | Blank workspace có 0 device, chỉ Camera và Tracker/LBS, nên không mở được Move dialog ở đó; phải tạo device `AI_QA_TEST_` và xử lý dọn (archive/xoá). |
| K4 | Thao tác | Mỗi Save ghi Audit nên số dòng Audit tăng theo số lần probe: ghi ledger. |
| K5 | Khôi phục | Sau Save probe luôn đưa lại giá trị gốc rồi đọc lại sau reload. Tải lại trực tiếp URL settings có lúc kẹt splash: vào từ gốc rồi bấm Settings. |
| K6 | Thao tác | Output công cụ trình duyệt chặn chuỗi có `=`: dùng `:` khi in kết quả JS. |
| K7 | Phạm vi | Chỉ Plus; Fixed Asset ID không áp dụng SRA theo story (Q1). |

---

## Phụ lục P — Kết quả probe (2026-11-26, build 5.0.0.1220)
| ID | Kết quả | Liên quan |
|---|---|---|
| P1 | QA: Avatar > About "Version 5.0.0.1220"; blank: cùng 5.0.0.1220 | Header |
| P2 | QA Settings > General có 9 panel, thứ tự Alerts, Date & Time, Devices, Encryption Key, Media Player, Naming Convention, Phone Numbers, SMS, Units of Measure | U1 |
| P3 | QA Devices panel: 2 mat-slide-toggle (testid U2, U3), cả hai On, enabled; không có input, helper hay hint khác | U2, U3 |
| P4 | i18n `/assets/i18n/settings/general/en.json` khóa `devices` có đúng 4 chuỗi (U6) | U6 |
| P5 | QA đổi Move (On → Off, cục bộ): Cancel + Save xuất hiện; đổi lại On: vẫn có Save; đổi Require Off: Save còn enabled | B2, B3 |
| P6 | QA Cancel: cả hai switch về On; panel vẫn mở | B4 |
| P7 | QA mở Encryption Key khi dirty: Devices đóng, mở lại thì giữ giá trị dirty | B5 |
| P8 | QA qua Customize rồi về General khi dirty: không dialog, panel đóng, giá trị đã lưu (On, On) | B6 |
| P9 | QA Manage > Devices: 1832 thiết bị, thẻ Cameras 55, Emitters 69, Receivers 25, Smartphones 1214, Smartwatches 125, Trackers 344; cột Fixed Asset ID và Target Singular | B13 |
| P10 | QA New Device menu: Camera, Emitter, Receiver, Smartphone, Smartwatch, Tracker / LBS | S2 |
| P11 | QA New Smartphone: Device Name*, App Name*, Device Mobile Number, Email, Fixed Asset ID* (maxlength 50), Marker Color*, Marker Icon*; Cancel/Next (Next disabled) | U8, B11 |
| P12 | QA device 140806 > Overview > Access > ⋮: "Move" và "Share"; Move mở dialog U7 (Cancel, không Next) | U7, B10 |
| P13 | Blank: Dashboards 0; Settings > General > Devices chỉ có Move (On) | B12 |
| P14 | Blank Manage > Devices: 0 device, thẻ All Devices, Cameras, Trackers; New menu: Camera, Tracker / LBS; New Tracker: Device Name*, Model, IMEI*, Marker (không Fixed Asset ID); đã Cancel | B12, S2 |
| P15 | Blank **Save #1**: Move On → Off, form sạch, reload thấy Off | B7, B8 |
| P16 | Blank Record Management: 2 dòng Edit Record (Settings / Device) "Allow device move without archiving: true => false" và "false => true" | B9 |
| P17 | Blank **Save #2** (khôi phục): Off → On; sau reload (vào từ gốc rồi Settings) thấy On | 3B |
| P18 | Môi trường: reload trực tiếp URL settings kẹt splash ở lần hai (blank), tab QA từng trả 403 cho deep link ở phiên khác | B8 |
| P19 | QA giá trị gốc đọc trước khi đổi: Move On, Require On | B14 |
| P20 | QA **Save #1**: cả hai On → Off (một lần Save, Save enabled, form sạch sau Save) | B14 |
| P21 | QA New Smartphone khi Require Off: "Fixed Asset ID" không có dấu \*, Next enabled sau khi nhập Device Name `AI_QA_TEST_DEVSET_REQOFF`; Cancel, không tạo device | B15 |
| P22 | QA Move dialog khi Move Off (device 140806, project Access đầu tiên): không có mat-radio-button nào; chỉ bước Archive; Next disabled; Cancel | B16 |
| P23 | QA **Save #2** (khôi phục): cả hai Off → On; reload từ gốc rồi Settings: Move On, Require On | B18 |
| P24 | QA Record Management: 4 dòng Edit Record (Settings / Device) cùng 2:52 và 2:53 AM: Require true=>false, Move true=>false, Move false=>true, Require false=>true. Audit QA có cả dòng View Page (Audit Page Views bật) | B14, B18 |
| P25 | QA Device Details (device 140806, Require On): xoá Fixed Asset ID "12312" cục bộ: helper "Fixed Asset ID is required.", invalid, Save disabled; Cancel: giá trị về "12312" | B17 |
| P26 | Vòng 3 (user cho phép tạo device thật): QA tạo device A `AI_QA_TEST_DEVSET_REQON_20261126` (id 141124, Fixed Asset ID `AI_QA_TEST_FAID_ON_1126`) khi Require On, Access = project `AI_QA_TEST_ROUTE_DEFAULTS_20261119` | B19 |
| P27 | QA Save Require On → Off (Move giữ On), tạo device B `AI_QA_TEST_DEVSET_REQOFF_20261126` (id 141125) không Fixed Asset ID, rồi Save Require Off → On (hai Save, Audit thêm 2 dòng Require) | B20 |
| P28 | Device B khi Require On: sửa Carrier thì Fixed Asset ID báo bắt buộc, Save disabled; nhập 52 ký tự thành 50, Save thành công, Carrier cũng lưu | B21, B22 |
| P29 | Menu hàng device có "Delete" và "Archive" trong More Options; **chưa bấm** | B23 |
| P30 | Vòng 4 (user cho phép tạo các loại khác và Move thật): QA tạo Camera `AI_QA_TEST_DEVSET_CAM_20261126` (RTMP Stream), Emitter `..._EMT_...`, Receiver `..._RCV_...`, Smartwatch `..._WCH_...`, Tracker `..._TRK_...` (IMEI synthetic), Access = `AI_QA_TEST_ROUTE_DEFAULTS_20261119`; Require đang On | B24-B28 |
| P31 | Tạo project synthetic `AI_QA_TEST_DEVSET_DEST_20261126` (Team 00 Bi Team, Active, Start date 2026/11/26) làm đích Move; dialog New Project bắt buộc Team, Name, Status, Number, Office, Start date (gõ tay ngày không nhận, phải chọn trong lịch) | B29 |
| P32 | Move không archive device A (id 141124): cùng id, tên thành `AI_QA_TEST_DEVSET_DEST_20261126_Smartphone`, project mới, Fixed Asset ID `AI_QA_TEST_FAID_ON_1126` giữ nguyên; thử xoá project: Save disabled | B29 |
| P33 | Move có archive device B (id 141125): "Archive" phân biệt hoa thường; tên mặc định trùng device A làm Save disabled không báo lỗi; đặt `..._Smartphone_B`: Save OK; kết quả: `AI_QA_TEST_DEVSET_REQOFF_20261126 - Archived 2026/11/26` (Archived, project cũ) và `AI_QA_TEST_DEVSET_DEST_20261126_Smartphone_B` (Active, project mới, Fixed Asset ID 50 ký tự được sao chép) | B30 |
| P34 | Danh sách lọc `AI_QA_TEST_DEVSET`: 8 device (7 Active, 1 Archived); thẻ đầu trang: Cameras 1, Emitters 1, Receivers 1, Smartphones 3, Smartwatches 1, Trackers 1 | B24-B30 |
| P35 | Vòng 5 (user cho phép Move khi Off, Move nhiều, Move sang workspace khác, xem Archived): device Archived id 141129 (`...REQOFF... - Archived 2026/11/26`): menu list, trang chi tiết, Device Details, menu ⋮ như B31 | B31 |
| P36 | Bulk Move Tracker + Smartwatch + Receiver (switch On, Move không archive) sang project `AI_QA_TEST_DEVSET_DEST_20261126`: một Save, cả 3 sang DEST; chọn lẫn Camera + Archived hay chỉ Archived: thanh hàng loạt chỉ Tags và More | B32 |
| P37 | Move Tracker `AI_QA_TEST_DEVSET_TRK_20261126` sang workspace `Vu Blank v34` project "22": Tracker mất khỏi QA, xuất hiện ở v34 tên `22_Aventech`, Active (QA còn 7 dòng khi lọc DEVSET) | B33 |
| P38 | Save Move On → Off (QA, 1 Save), Move thật device 141125 (có archive, đích `AI_QA_TEST_ROUTE_DEFAULTS_20261119`), Save Move Off → On (khôi phục, 2 Save); Move sau Off: không radio, vẫn phải gõ "Archive" | B34 |
| P39 | Kết quả B34: `AI_QA_TEST_DEVSET_DEST_20261126_Smartphone_B - Archived 11/26/2026` (Archived, DEST), mới `AI_QA_TEST_ROUTE_DEFAULTS_20261119_Smartphone` (Active, ROUTE_DEFAULTS, Fixed Asset ID 50 ký tự) | B34 |
| P40 | Vòng 6 (user cho phép Move nhiều khi Off, đổi Target, Move sang workspace khác có archive hoặc loại khác): Camera `AI_QA_TEST_DEVSET_CAM_20261126` → QA 360 Collect project 00 Vu Project (đổi tên `AI_QA_TEST_DEVSET_CAM_COLLECT`), Smartphone → QA 360 AFP office 1 (`AI_QA_TEST_DEVSET_SPH_AFP`); QA còn bản Archived của cả hai | B35 || P41 | Smartwatch `AI_QA_TEST_DEVSET_WCH_TGT` (đổi tên từ WCH), project 00 Vu Project 06/25/2024, Target 1 | B36 || P42 | Bulk Move có archive treo 3 lần (RCV+EMT khi Off; RCV+WCH_TGT khi Off; RCV+WCH_TGT khi On, đợi 71 giây). Kết quả cuối: WCH_TGT có 2 bản Archived (`... - Archived 2026/11/26`, `... - Copy (1)`), bản Active vẫn ở 00 Vu Project, RCV và EMT không đổi | B37 || P43 | Dropdown Workspace trong Move: 75 mục, có AFP, Collect, RF, Track, Protect, Blank, Plus; **không có SRA** | B35 |

**Đã đổi trong môi trường:** (1) blank: 2 lần Save (Move On → Off → On), đã khôi phục và xác nhận. (2) QA: 2 lần Save (cả hai On → Off → On) theo cho phép của user 2026-11-26, khôi phục và xác nhận sau reload; thời gian ở trạng thái Off khoảng 1-2 phút. Audit giữ lại 2 dòng blank và 4 dòng QA. Không tạo, sửa hay move device nào; các thay đổi trên dialog/Device Details đều Cancel. (3) Vòng 3 (user cho phép tạo device thật): trên QA tạo 2 device Smartphone synthetic: A id 141124 và B id 141125, project Access `AI_QA_TEST_ROUTE_DEFAULTS_20261119`; Require Off → On thêm hai Save (Audit thêm 2 dòng Require, tổng QA 6 dòng); Require đã khôi phục On, Move On. **Hai device vẫn còn trên QA, chờ user quyết định Delete hay Archive**; device B đã sửa Carrier `AI_QA_TEST_CARRIER` và Fixed Asset ID 50 ký tự. (4) Vòng 4 (user cho phép tạo các loại device khác và Move thật): tạo thêm trên QA Camera, Emitter, Receiver, Smartwatch, Tracker, project `AI_QA_TEST_DEVSET_DEST_20261126`; Move không archive device 141124 và Move có archive device 141125 (sinh thêm 1 device Active mới và 1 device Archived). **Còn lại trên QA: 8 device `AI_QA_TEST_DEVSET*` (7 Active, 1 Archived) và 1 project `AI_QA_TEST_DEVSET_DEST_20261126`, chờ user quyết định Delete hay Archive.** Require On, Move On (đã xác nhận ở vòng 3, không đổi thêm ở vòng 4). (5) Vòng 5 (user cho phép Move khi Off, Move nhiều device, Move sang workspace khác, xem Archived): Save Move On → Off → On trên QA (2 Save, Audit thêm 2 dòng Move, đã khôi phục On/On); Bulk Move 3 device; Move Tracker sang workspace `Vu Blank v34` project 22 (device mới `22_Aventech` ở đó, không còn ở QA); Move có archive device 141125 khi Off (sinh 1 Archived + 1 device Active `AI_QA_TEST_ROUTE_DEFAULTS_20261119_Smartphone`). **Dọn dẹp chưa làm**: QA còn 8 device test (6 Active: WCH, RCV, EMT, CAM, `...DEST_20261126_Smartphone`, `AI_QA_TEST_ROUTE_DEFAULTS_20261119_Smartphone`; 2 Archived), project `AI_QA_TEST_DEVSET_DEST_20261126`; workspace v34 còn device `22_Aventech`. Chờ user quyết định Delete hay Archive. (6) Vòng 6: Save Move On → Off → On trên QA (2 Save, khôi phục On/On, Audit thêm 2 dòng Move). Tạo thêm trên QA: Camera → QA 360 Collect (`AI_QA_TEST_DEVSET_CAM_COLLECT` ở 00 Vu Project), Smartphone → QA 360 AFP (`AI_QA_TEST_DEVSET_SPH_AFP`, Alina Team, office 1); smartwatch đổi sang `AI_QA_TEST_DEVSET_WCH_TGT` (00 Vu Project, Target 1) kèm 2 bản Archived (trong project của team); bulk Move có archive treo nên để lại các bản Archived dở. **Dọn dẹp chưa làm** (QA, QA 360 Collect, QA 360 AFP, Vu Blank v34): chờ user quyết định Delete hay Archive.

## Knowledge delta (rule specpack-findings-vs-knowledge)
- CONFIRMS: Move dialog có warning "Have all records been uploaded..." và bước Archive (knowledge `Manage_Devices_UI_Notes.md`, Archive and Move). Mặc định Move On đúng ADO 139816.
- NEW: (1) Settings > General > Devices có 2 switch và testid; Require không có trên workspace blank; (2) form dirty không so sánh giá trị đã lưu, không guard khi rời; (3) Audit Edit Record cho Settings/Device với trường đổi; (4) radio Archive được chọn sẵn trong Move dialog khi switch Move On; (5) reload trực tiếp URL settings đôi khi kẹt splash.
- NEW (vòng 2): Move Off ẩn hoàn toàn radio và vào thẳng bước Archive; Require Off bỏ dấu \* và mở khoá Next; Device Details Require On cho helper "Fixed Asset ID is required." và Save disabled; một Save đổi hai switch ghi 2 dòng Audit riêng.
- NEW (vòng 6): Move có archive sang workspace Collect/AFP giữ bản Archived ở nguồn và mang Fixed Asset ID sang AFP; dropdown Move không có SRA; Target Singular phụ thuộc project đích; **bulk Move có archive bị treo (ứng viên bug)**.
- NEW (vòng 5): device Archived không có Restore và chỉ Device Name sửa được; bulk Move một Save cho nhiều device (không có Device Name/Target); Move sang workspace khác làm device rời nguồn; Move khi switch Off chỉ còn đường archive, vẫn phải gõ Archive; Archive Name mặc định đổi định dạng ngày giữa hai lần (Q14).
- NEW (vòng 4): Emitter và Receiver không có Fixed Asset ID; Camera RTMP cần Serial Number; Tracker cần Model; Move không archive giữ cùng device và đổi tên theo `<project>_Smartphone`; Move có archive tạo device mới Active và đổi tên bản cũ thành Archive Name; kiểm tra trùng tên khi Move làm Save disabled không báo lỗi; không có Unassign trong Move.- DIFFERS (đã giải quyết bằng UI): ghi chú cũ nói gõ CONFIRM trong Archive/Move dialog; UI hiện tại yêu cầu gõ `Archive`, phân biệt hoa thường. Ghi chú knowledge đã đánh dấu SUPERSEDED.

## Bổ sung mục 9 sau vòng 4 (case mới từ probe tạo/Move thật)
| Nhóm | Case | Liên quan | Loại | Priority |
|---|---|---|---|---|
| B2. Create theo loại | Camera (IP, RTMPS, RTMP) bắt buộc Fixed Asset ID và Serial; Credentials/Access xám khi thiếu (142837); Emitter và Receiver không có Fixed Asset ID khi Require On; Smartwatch, Tracker (cần Model, IMEI) bắt buộc Fixed Asset ID; Require Off tạo được cả sáu loại không cần Fixed Asset ID; kiểm tra thẻ đếm và cột sau Save | B24-B28 | Manual | High |
| E2. Move thật | Move không archive: cùng device, đổi tên mặc định, project mới, Fixed Asset ID giữ; Move có archive: bản cũ Archived đổi tên, bản mới Active, Fixed Asset ID sao chép; từ khoá "Archive" phân biệt hoa thường; trùng tên làm Save disabled không báo lỗi (Q9); không có Unassign; Move khi switch Off chỉ còn đường archive; kiểm tra lịch sử/Log của device cũ và mới | B29, B30 | Manual | High |

## Bổ sung mục 9 sau vòng 5
| Nhóm | Case | Liên quan | Loại | Priority |
|---|---|---|---|---|
| E3. Move bổ sung | Bulk Move (không archive và có archive) rồi kiểm tra tên giữ nguyên, status, project; bulk chọn lẫn Archived chỉ còn Tags/More; Move sang workspace khác (đổi project theo workspace, device rời nguồn, Fixed Asset ID mang sang khi đích có/không có Targets, quyền đích); Move có archive khi switch Off (không radio, archive bắt buộc, Archive Name, định dạng ngày Q14); device Archived: không Move/Share/Restore, chỉ Device Name sửa được, Fixed Asset ID disabled | B31-B34 | Manual | High |

## Bổ sung mục 9 sau vòng 6
| Nhóm | Case | Liên quan | Loại | Priority |
|---|---|---|---|---|
| E4. Move nâng cao | Bulk Move có archive (hoàn tất, đóng dialog, mọi device được archive và move; **hiện treo: B37, Q16**); Move sang workspace loại khác có archive (Collect, AFP: nhãn, tên mặc định, Fixed Asset ID mang sang, template, bản Archived ở nguồn); SRA không có trong dropdown; đổi Target Singular theo project đích (None, 12 target, đổi project xoá target); trùng tên archive thêm " - Copy (1)" | B35-B37 | Manual | High |

## Ghi chú build và kiểm tra bug trùng (B37)
- Build: các vòng probe bắt đầu ở 5.0.0.1220; cuối phiên đọc lại Avatar > About thấy **5.0.0.1223** (thời điểm chuyển build không biết). Các kết quả Move từ vòng 5 và vòng 6 có thể chạy trên 1220 đến 1223: ghi `[UI 1220-1223]` khi viết case. Lần bulk Move có archive cuối cùng chắc chắn chạy trên 1223 và vẫn treo.
- Tra ADO live (WIQL, chỉ đọc): bug Closed gần chủ đề nhất: 159775, 160296, 160393 (dialog Move treo loading, liên quan Target/workspace, Closed 2026-06/07), 159633, 158572, 158221, 158277 (ô "Type Archive" và cảnh báo khi Move nhiều device), 160337. Bug còn mở liên quan Move: 153117 (không hiện device Archived sau Move Archive), 153174 (Move Share), 142400, 137174. **Không bug nào mô tả bulk Move có archive bị treo và chỉ archive device đầu.** (Đã báo bug 164073; **vòng 7 đính chính nguyên nhân, xem dưới.**)

## Vòng 7 (2026-11-26, build 5.0.0.1223): probe nốt các mục còn thiếu
Phạm vi do user chọn: làm tất cả trừ REST API, French/Arabic, layout và môi trường khác. Tag `[UI 1223]`.

### Hành vi mới (B38-B52)
| # | Hành động | Kết quả | Tag |
|---|---|---|---|
| B38 | Device Details (Require On): đổi Fixed Asset ID thành 1 ký tự `A`, Save | PATCH SETTargets 204; form sạch; giữ sau reload | [UI 1223] |
| B39 | Đổi thành `Ünï-漢字_<b>&"'%#@!` (17 ký tự), Save | Lưu và giữ nguyên từng ký tự sau reload (`<b>` hiện là chữ, không bị escape hay cắt) | [UI 1223] |
| B40 | Đổi thành 3 khoảng trắng, Save (lặp 2 lần) | Save vẫn enabled (client không trim); **server trả 400**; UI **không toast, không lỗi**, ô trống và nút Save/Cancel biến mất như đã lưu; reload về giá trị trước. Ứng viên bug (lỗi im lặng); chưa tra trùng, chưa báo | [UI 1223] |
| B41 | Camera RTMPS đặt cùng Fixed Asset ID với camera IP (cả hai Active), Save | PATCH 204; list hiện cùng giá trị ở cả hai; bản Archived cũng giữ cùng giá trị. **Không có kiểm tra duy nhất** | [UI 1223] |
| B42 | Require Off: mở Device Details camera, xoá Fixed Asset ID, Save | Nhãn không còn dấu `*`, Save enabled, lưu được; sau reload cột Fixed Asset ID trống | [UI 1223] |
| B43 | Export danh sách (đang lọc 10 dòng): CSV, Excel, JSON | Menu có đúng 3 định dạng. CSV 8380 byte **UTF-16**, 34 cột (có Fixed Asset ID cột 4, Target Singular cột 5), 10 dòng khớp UI và thứ tự. JSON 10 đối tượng cùng 34 khoá. Excel có khối đầu (Testing, Workspace Name, Report/List Name: Device, Date Range, Export Date/Time) rồi bảng. Cột Device Type ghi **"Smartwatchs"** (UI: "Smartwatches"). Created chỉ có ngày. Tên Archived giữ nguyên chuỗi ngày lúc tạo (`2026/11/26` và `11/26/2026` lẫn nhau, Q14) | [UI 1223] |
| B44 | Settings > General > Naming Convention (chỉ đọc) | Require Unique Device Names On; Rename Device When Moved On (tooltip "Specify up to three fields to be included in the default name of the device."); Part 1 Project/Subsite, Part 2 Model, Part 3 Not Used; Default Device Naming (disabled) `Project/Subsite_Model`; Require Unique Map Element Names Off. Tuỳ chọn Part: Not Used, Fixed Asset ID, IMEI/Serial, Model, Project/Subsite, Target Singular | [UI 1223] |
| B45 | Settings > Security Policies > Security Roles (chỉ đọc; form New Team Singular Security Role, Cancel) | Menu "+" có 4 loại role: Site Custom, Subsite Singular, Team Singular, Project Singular. Hàng Devices: View, Edit, Create, Command, Actions, Archive, Delete. Role mặc định có hàng Devices xám (không sửa được). Role mới: View All, Edit None, Create tắt, Command None, Actions All, Archive None, Delete tắt. Actions=Custom mở "Device Actions": Forward, Live Links, **Move**, Share (Yes/No) | [UI 1223] |
| B46 | Menu hàng device Archived | Chỉ Tags, Reports, More Options > Merge, Delete (device Active có thêm Move, Share, Forward, Live Link, Deactivate, Config Templates). Merge: dialog "select the device you would like to merge ... data to" với danh sách radio, Merge disabled tới khi chọn. Delete: xác nhận "You are deleting device <tên>. Project Singular Feg: <project>". Đã Cancel cả hai | [UI 1223] |
| B47 | Smart Search (Ctrl K) theo giá trị Fixed Asset ID `AI_QA_TEST_FAID_WCH_1126` (Active, vừa lưu) và `AI_QA_TEST_FAID_CAM_1126` (Archived) | "No results found"; tìm theo tên device thì ra (mục Recently visited). Menu Reports của device: History, Stops, Events, Alerts, Logs; History: "No History" nên không xem được cột | [UI 1223] |
| B48 | Settings: bật/tắt Require rồi bật lại (giá trị không đổi), Save (2 lần) | Save enabled; mạng: POST SE.PatchOrgSetting 204; Audit Record Management **không có dòng Edit Record mới** (dòng Device gần nhất 4:11 AM, dòng Edit gần nhất là Date Format 4:50 AM) | [UI 1223] |
| B49 | Tạo Camera IP và RTMPS (Require On) | Wizard 3 bước Details, Credentials, Access. Stream Source Type: IP Camera (HTTP/RTSP/ONVIF), RTMPS Stream, RTMP Stream. IP: bước Credentials cần URL (Username/Password/Onvif tuỳ chọn; không nhập mật khẩu). RTMPS: Serial Number bắt buộc, bước Credentials hiện URL RTMPS sinh sẵn (chỉ đọc, có nút copy). Cả hai Active với Fixed Asset ID đúng | [UI 1223] |
| B50 | Move thật theo loại device (xem bảng dưới) | **Move có archive treo với Receiver (đơn lẻ hoặc trong bulk); 2 Camera hoàn tất bình thường.** Đính chính B37 | [UI 1223] |
| B51 | Chọn hai hàng liên tiếp trong list bằng click | Click thứ hai ngay sau click đầu thường không ăn (hiện tooltip "Device Select"); chờ hoặc click lại. Chọn bằng JS làm bộ đếm lệch ("1 item selected" khi đã tick 2; dialog chỉ có 1 device): lỗi do thao tác của mình, không phải lỗi sản phẩm | [UI 1223] |
| B52 | Dialog Move đơn so với bulk | Đơn: có Archive Name (khi archive), có ô Device Name điền sẵn `<project>_<Model>` và đổi theo project đích. Bulk: không có Device Name nên tên giữ nguyên dù Rename Device When Moved On; có thêm Target Singular (chỉ "None" nếu project đích không có Target, Target cũ bị xoá không cảnh báo) | [UI 1223] |

### Move thật theo loại device (B50)
| Lần | Chọn | Archive | Switch Move | Kết quả |
|---|---|---|---|---|
| 1 | Camera IP + Camera RTMPS (bulk) | Có | Off | Hoàn tất dưới 10 giây: 2 bản Active mới ở project đích, 2 bản Archived ở project cũ |
| 2 | Camera IP + Camera RTMPS (bulk) | Không | On | Hoàn tất: 2 device sang project mới, tên giữ nguyên, Fixed Asset ID giữ |
| 3 | Camera IP + Camera RTMPS (bulk) | Có | On | Hoàn tất; bản Archived trùng tên thêm " - Copy (1)" |
| 4 | Smartwatch + Receiver (bulk) | Không | On | Hoàn tất; Smartwatch mất Target Singular (project đích không có Target) |
| 5 | Smartwatch + Receiver (bulk) | Có | On | **Treo** (spinner, Cancel/Save disabled quá 30 giây). Sau reload: chỉ Smartwatch có thêm 1 bản Archived (`Copy (3)`), Smartwatch Active và Receiver không đổi |
| 6 | Receiver + Emitter (bulk) | Có | On | **Treo** quá 30 giây. Sau reload: không device nào được archive hay move |
| 7 | Receiver (đơn) | Có | On | **Treo** (Cancel/Save disabled quá 20 giây). Sau reload: không đổi |
| 8 | Emitter (đơn) | Có | On | Nút Save disabled sau khi chọn project, không spinner, không đổi: **chưa kết luận** (có thể thao tác của mình, cần chạy lại) |

Nhận xét: lần treo trước (bug 164073) đều có Receiver trong lựa chọn; hai lần 2 Camera đều xong. Nghi vấn nguyên nhân gắn với loại Receiver (có thể cả Emitter), không phải "bulk". Build 1223 cho tất cả lần chạy này.

### Còn NOT PROBED sau vòng 7
- REST API, French/Arabic, layout, loại workspace khác, Portal > Targets (user loại khỏi phạm vi).
- User bị giới hạn thật cho Move/Edit/Archive (cần QA lead gán role; skill qa-role-permission-probe).
- Failure path Save (không dựng được lỗi server bằng UI; không giả lập bằng script).
- Map, Alert Detail > Device Info, nội dung cột Reports > History (device test không có vị trí/alert).
- Naming Convention với Part 3 = Fixed Asset ID (cần đổi setting dùng chung).
- Trùng Fixed Asset ID khi tạo mới; Emitter đơn lẻ; Smartphone/Smartwatch đơn lẻ có archive sau khi build đổi (chưa chạy lại).

### Open questions mới
| # | Câu hỏi | Liên quan | Gửi |
|---|---|---|---|
| Q17 | Chuỗi toàn khoảng trắng ở Fixed Asset ID: client cho Save, server 400, UI im lặng. Kỳ vọng là thông báo "Fixed Asset ID is required."? | B40 | BA/Dev |
| Q18 | Smart Search có cần tìm theo Fixed Asset ID không? | B47 | BA |
| Q19 | Move có archive với Receiver (và Emitter) treo: bổ sung vào bug 164073 hay tách bug? | B50 | QA lead |
| Q20 | Export: CSV là UTF-16, Device Type "Smartwatchs": chủ ý hay lỗi chính tả/encoding? | B43 | BA/Dev |
| Q21 | Bulk Move không có ô Device Name nên không đổi tên dù Rename Device When Moved On: chủ ý? | B52 | BA |
| Q22 | Move sang project không có Target xoá Target Singular không cảnh báo: chủ ý? | B52 | BA |

### Test case candidates bổ sung (vòng 7)
| Nhóm | Case | Liên quan | Loại | Priority |
|---|---|---|---|---|
| B3. Fixed Asset ID biên | 1 ký tự, 50 ký tự, 51 ký tự (cắt), Unicode và ký tự đặc biệt giữ nguyên sau reload, chuỗi khoảng trắng (Q17), trùng giữa hai Active (Q8), Require Off cho phép trống | B38-B42 | Manual | High |
| D2. Export | CSV/Excel/JSON: 34 cột, thứ tự, số dòng theo bộ lọc, Fixed Asset ID và Target Singular, khối đầu Excel, mã hoá CSV, tên loại device (Q20) | B43 | Manual | High |
| H2. Security Roles | Ma trận Devices theo từng loại role, Device Actions (Forward, Live Links, Move, Share), Move độc lập Edit, role mặc định xám; user bị giới hạn thật: cần role AI_QA_TEST_ | B45 | Manual | High |
| E5. Archived | Menu Archived: Tags, Reports, Merge, Delete; Merge cần chọn đích; Delete xác nhận có project | B46 | Manual | Medium |
| E6. Move theo loại | Move có/không archive cho từng loại device (Smartphone, Smartwatch, Camera, Receiver, Emitter, Tracker), đơn và bulk, switch On/Off; bulk không có Device Name; Receiver/Emitter archive không treo (bug) | B50-B52 | Manual | High |
| G2. Audit | Save không đổi giá trị: POST 204 nhưng không có dòng Audit | B48 | Manual | Medium |
| K2. Smart Search | Không tìm theo Fixed Asset ID (Q18) | B47 | Manual | Low |

### Đã đổi trong môi trường (vòng 7)
- Settings (QA): 2 Save không đổi giá trị (POST 204, không Audit); 1 Save Move Off + Require Off (7:00 PM) rồi 1 Save On + On (7:03 PM); sau reload đọc lại **Move On, Require On** = giá trị gốc. Audit thêm khoảng 4 dòng Edit Record (2 trường × 2 lần Save), chưa đọc lại số dòng.
- Device `AI_QA_TEST_DEVSET_WCH_TGT` (id 141127): sửa Fixed Asset ID nhiều lần, **đã khôi phục `AI_QA_TEST_FAID_WCH_1126` và đọc lại**. Sau đó bulk Move không archive sang project `AI_QA_TEST_DEVSET_DEST_20261126`: Target Singular bị xoá (về None); thêm 1 bản Archived (`... - Archived 2026/11/26 - Copy (3)`) do lần Move treo.
- Tạo mới: Camera `AI_QA_TEST_DEVSET_CAMIP_20261126` và `AI_QA_TEST_DEVSET_CAMRTMPS_20261126` (Active, 00 Vu Project; CAMRTMPS để trống Fixed Asset ID) cùng 4 bản Archived sinh ra từ các lần Move.
- Security Roles: mở form New Role và Device Actions, Cancel, không lưu gì. Merge và Delete: Cancel.
- Export: 3 file tải về Downloads, đã xoá khỏi Downloads; bản sao chỉ đọc nằm ở thư mục tạm của phiên (không vào repo).
- **Hiện còn trên QA:** 17 device `AI_QA_TEST_DEVSET*` (5 Active: WCH_TGT ở DEST project, CAMIP và CAMRTMPS ở 00 Vu Project, RCV ở DEST project, EMT ở `AI_QA_TEST_ROUTE_DEFAULTS_20261119`; 12 Archived), project `AI_QA_TEST_DEVSET_DEST_20261126`, cộng device ở QA 360 Collect, QA 360 AFP và `22_Aventech` ở Vu Blank v34 (vòng 5-6). **Dọn dẹp chưa làm: chờ user quyết định Delete hay Archive.**

### Knowledge delta (vòng 7)
- NEW: B38-B49, B51, B52 (biên Fixed Asset ID, export, Naming Convention, Security Roles Device Actions, menu Archived, Smart Search, Save không đổi, wizard Camera).
- DIFFERS: B37 (bulk Move có archive treo) → **SUPERSEDED 2026-11-26 vòng 7**: treo gắn với Receiver (đơn lẻ cũng treo), không phải bulk; 2 Camera bulk xong bình thường. Giữ nguyên ghi chú cũ, thêm đính chính.
- CONFIRMS: Move Off chỉ còn đường archive trong dialog bulk (có "Type Archive"); radio Archive chọn sẵn khi On.

## Vòng 8 (2026-11-27, build 5.0.0.1224): probe nốt phần còn lại, bỏ Emitter và Receiver, thử trả lời open questions bằng UI
User yêu cầu (2026-11-27): làm tất cả probe còn thiếu, **loại Emitter và Receiver** (ít người dùng), tự thử các open question trên site rồi lấy Expected. Build đọc Avatar > About lúc bắt đầu và giữa chừng: **5.0.0.1224** (QA và QASRA đều 1224). Tag `[UI 1224]`. Các Expected dưới đây là **OBSERVED** (thấy trên UI), chưa phải APPROVED-BY-BA: viết case thì ghi "Observed 1224, cần BA xác nhận" (rule specpack-findings-vs-knowledge, mục 5).

### Hành vi mới (B53-B67)
| # | Hành động | Kết quả | Tag |
|---|---|---|---|
| B53 | Save Move On → Off (QA) và chụp liên tiếp | Nút Save hiện spinner khoảng 1 giây, panel hiện thanh loading ngang, rồi form sạch (Cancel/Save biến mất), giá trị giữ. **Không thấy toast** trong 4 ảnh chụp cách nhau 1-2 giây (Q5) | [UI 1224] |
| B54 | Bulk Move 2 Camera khi Move **Off** | Dialog "Move 2 selected devices" **chỉ có đường archive**: "Archive the devices as part of the move process", cảnh báo, "Type Archive", Next disabled; không có radio "without archiving" (Q3, bulk). Thanh hàng loạt: icon Move Device, icon `#`, menu "..." chỉ có **Delete** | [UI 1224] |
| B55 | Tạo Smartwatch mới (Require On) với Fixed Asset ID **trùng** device Active khác | Next enabled, Save được, device Active; **không kiểm tra duy nhất khi tạo mới** (Q8) | [UI 1224] |
| B56 | Move **có archive đơn lẻ Smartwatch** (switch On) | Hoàn tất dưới 5 giây, dialog đóng. Archive Name mặc định `<tên> - Archived 2026/11/26`; Access tên mặc định `<project>_Smartwatch`. Kết quả: bản cũ Archived, bản mới Active, Fixed Asset ID sao chép. **Không treo** (đối chứng B50 Receiver) | [UI 1224] |
| B57 | Move **có archive đơn lẻ Smartphone** (Fixed Asset ID 50 ký tự) | Tên mặc định ở Access **trùng tên hiện tại của chính device** nhưng Save vẫn **enabled** (không tính trùng với bản sắp archive). Hoàn tất; bản mới có trạng thái "Archiving in progress" khoảng 15-30 giây rồi Active; bản cũ Archived. Không treo | [UI 1224] |
| B58 | Merge bản Archived `WCHDUP - Archived` sang Smartwatch Active test | Picker liệt kê **mọi device của workspace** (có cả device team thật, có ô Search); Merge enabled khi chọn radio. Bấm Merge: dialog đóng, **không xác nhận, không toast**; bản Archived **vẫn còn** sau reload, không đổi gì nhìn thấy (device không có dữ liệu). Mục đích Merge chưa xác định được (cần device có history) | [UI 1224] |
| B59 | Q14: đổi Date Format của workspace YYYY/MM/DD → MM/DD/YYYY rồi mở Move dialog | Archive Name mặc định đổi thành `... - Archived 11/26/2026`. **Định dạng ngày trong Archive Name theo Date Format của workspace tại lúc mở dialog.** Đã khôi phục YYYY/MM/DD (2 dòng Audit "Date Format") | [UI 1224] |
| B60 | Naming Convention Part 3 = Fixed Asset ID (Save) rồi mở Move không archive | "Default Device Naming" hiển thị `Project/Subsite_Model_Fixed Asset ID`; tên mặc định ở bước Access của Move = `<project>_Smartwatch_<giá trị Fixed Asset ID>`. Part 3 có 6 tuỳ chọn (Not Used, Fixed Asset ID, IMEI/Serial, Model, Project/Subsite, Target Singular). Đã khôi phục Not Used (2 dòng Audit entity "Naming Convention") | [UI 1224] |
| B61 | Alert Detail (Action Alert, camera VMS) và popup Map | Device Info chỉ có Device Name (link) và Device Type "VMS"; popup map: tên, địa chỉ, toạ độ, mã. **Không có dòng Fixed Asset ID**; camera này có Fixed Asset ID trống nên chưa kết luận được cho device có giá trị. Không có device có Fixed Asset ID + vị trí + alert. Reports > History: 0 dữ liệu, không thấy cột Fixed Asset ID trong tiêu đề | [UI 1224] |
| B62 | i18n panel Devices (GET chỉ đọc `/assets/i18n/settings/general/{fr,ar}.json`) | fr: "Dispositifs" / "Exigences relatives aux actifs et comportement de déplacement des appareils" / "Autoriser le déplacement de l'appareil sans archivage" / "Exiger un ID d'immobilisation". ar: có cả 4 chuỗi. Ngôn ngữ chọn ở Avatar > Preferences (Arabic, English, French (CA)) báo "Change will take effect on next Sign In": không xem được dạng hiển thị nếu không đăng nhập lại (không được đăng nhập thay user); đã Cancel, vẫn English | [UI 1224] |
| B63 | **QASRA Workspace** (https://qasra.360awareqa.com/, 1224), chỉ đọc | Settings > General chỉ có Date & Time, **Devices**, Media Player, Phone Numbers, SMS, Units of Measure (không Alerts, Encryption Key, Naming Convention). Panel Devices có **cả hai switch: Move On, Require Fixed Asset ID Off**. Manage > Devices (289): thẻ chỉ Smartphones 237 và Smartwatches 52; New menu chỉ Smartphone, Smartwatch; list có cột Fixed Asset ID và Target Singular. New Smartphone: "Fixed Asset ID" không dấu `*` (Require Off). Menu avatar của SRA không có "Switch Workspaces" | [UI 1224] |
| B64 | QA 360 Track (qa360track, tiêu đề "360° Track 4.6"), chỉ đọc | Panel Devices: Move On, Require **Off** (có switch) | [UI 1224] |
| B65 | QA 360 Collect (qa360collect), chỉ đọc | Panel Devices: Move On, Require **On**. List 139 device, cột Fixed Asset ID và "Targets"; device `AI_QA_TEST_DEVSET_CAM_COLLECT` (Move sang từ Plus) **mang theo Fixed Asset ID** `AI_QA_TEST_FAID_CAM_1126` | [UI 1224] |
| B66 | QA 360 AFP (qa360afp), chỉ đọc | Panel Devices: Move On, Require **Off** | [UI 1224] |
| B67 | QA 360 Protect (qa360protect), chỉ đọc | Panel Devices: Move On, Require **On** | [UI 1224] |

Bảng giá trị theo workspace (đọc 2026-11-27, đều không đổi): Plus QA: Move On, Require On (team-set); QASRA: On/Off; Track: On/Off; AFP: On/Off; Collect: On/On; Protect: On/On; Blank v40: chỉ Move On, không có Require. Move luôn On. Require Off ở các workspace chưa ai bật, nhưng không chứng minh được đó là default thật (có thể team-set).

### Open questions: kết quả thử trên site và Expected đề xuất (OBSERVED 1224, cần BA xác nhận)
| Q | Kết quả thử | Expected để viết case | Trạng thái |
|---|---|---|---|
| Q1 SRA có Require không | B63: SRA **có** switch Require (Off) và field Fixed Asset ID trong New Smartphone/Smartwatch, cột Fixed Asset ID trong list | SRA có switch Require, default Off; cột Fixed Asset ID hiển thị khi Targets bật. Khớp bug 146120/146179/146180 (Closed). Text story 142707 "không áp dụng cho SRA" lỗi thời | OBSERVED, BA xác nhận lời văn story |
| Q2 device cũ thiếu Fixed Asset ID khi Require On | B21 (vòng 3): Save bị disable mọi chỉnh sửa tới khi nhập Fixed Asset ID | Giữ hành vi này (khớp R10) | OBSERVED |
| Q3 Move Off với bulk | B54: bulk chỉ có đường archive, giống đơn lẻ (B16). API: không thử | Switch Off: Move đơn và bulk đều không có radio "without archiving", bắt buộc archive và gõ "Archive" | OBSERVED (UI); API NOT PROBED |
| Q4 cảnh báo unsaved | B5, B6: không guard | Hiện không cảnh báo (bỏ im lặng). Guard là yêu cầu mới nếu BA muốn | OBSERVED |
| Q5 toast khi Save | B53: không toast; spinner trên Save + loading bar panel, rồi form sạch | Save thành công: Save hiện spinner, form về sạch, giá trị lưu, không toast. Save thất bại: NOT PROBED | OBSERVED |
| Q6 Require trên workspace mới | Blank v40 không có switch; SRA, Track, AFP có switch Off; Collect, Protect On. **Cập nhật 8c (B71):** bật Targets trên Portal cho v40 thì switch Require hiện, giá trị ban đầu Off | Switch Require xuất hiện khi workspace có Targets, giá trị ban đầu Off | **ĐÃ TRẢ LỜI** |
| Q7 Portal Targets tắt rồi bật | **Cập nhật 8c (B72, B73):** đã thử trên v40 và QA web 360plus. Targets Off: ẩn switch, field và cột, không chặn tạo device; Targets On lại: giá trị Require lưu được giữ | Xem mục Vòng 8c | **ĐÃ TRẢ LỜI** |
| Q8 duy nhất, khoảng trắng, ký tự | B39-B41, B55: không duy nhất (sửa và tạo mới), Unicode và ký tự đặc biệt giữ nguyên, tối đa 50, chuỗi toàn khoảng trắng bị server 400 mà UI im lặng | Fixed Asset ID **không duy nhất**; chấp nhận Unicode; cắt 50 ký tự; khoảng trắng: đề xuất Expected "Fixed Asset ID is required" (hiện FAIL: UI im lặng) | OBSERVED + ứng viên bug (B40) |
| Q9 từ khoá Archive, trùng tên | B30, B57: phân biệt hoa thường; tên trùng device khác làm Save disabled không báo lỗi; tên trùng **chính device đang move** thì Save enabled | Như quan sát. Thông báo lỗi khi trùng tên: không có (NEEDS CLARIFICATION nếu BA muốn có lỗi) | OBSERVED |
| Q10 Save không đổi | B48: POST 204, không dòng Audit | Save không đổi: không ghi Audit | OBSERVED |
| Q11 role thấy panel | **Cập nhật 8b (B68):** Security Roles không có hàng Settings; ai vào được Settings (và panel Devices) do **Workspace Admin Configuration** (danh sách user, Settings > Security Policies > User Management) quyết định. Chưa thử bằng user không phải admin | Chỉ user trong danh sách Workspace Admin thấy và sửa Settings > General > Devices; user không phải admin: NOT PROBED (cần đăng nhập) | PARTIAL |
| Q12 Archived không Restore, Merge | B31, B46, B58: không Restore ở đâu; Merge không xác nhận, không đổi gì khi device không có dữ liệu | Archive một chiều (không Restore). **Cập nhật 8c (B74, B75):** Merge chuyển Log và Collects từ nguồn sang đích Active, nguồn giữ nguyên, hoàn tác bằng Merge ngược | **ĐÃ TRẢ LỜI** |
| Q13 Move sang workspace khác | B33, B35, B65: device rời nguồn (không archive) hoặc để lại bản Archived (có archive); Fixed Asset ID mang sang AFP và **Collect** (đều có cột); sang workspace không Targets (v34) không kiểm được. **Cập nhật 8b (B69):** Move Tracker từ v34 (không Targets) về QA: Fixed Asset ID `AI_QA_TEST_FAID_TRK_1126` còn nguyên, nên giá trị được giữ trên device dù workspace đích không hiển thị field | Fixed Asset ID được giữ khi Move, kể cả qua workspace không Targets (field chỉ bị ẩn) | OBSERVED |
| Q14 định dạng ngày Archive Name | B59: theo Date Format của workspace lúc mở dialog (thử trực tiếp) | Archive Name = `<tên> - Archived <ngày theo Date Format workspace>`; đổi Date Format giữa hai lần Move cho định dạng khác nhau là đúng thiết kế | **ĐÃ TRẢ LỜI** |
| Q15 SRA không có trong dropdown Move | B63: SRA có user riêng (menu không có Switch Workspaces); dropdown Move của Plus không liệt kê SRA | SRA không là đích Move từ Plus (quan sát); Collect/AFP là đích hợp lệ và mang Fixed Asset ID | OBSERVED, thiết kế chưa rõ |
| Q16, Q19 treo Receiver/Emitter | **User loại Emitter và Receiver khỏi probe vòng 8**: không chạy lại. Vòng 8 xác nhận Smartwatch, Smartphone đơn lẻ có archive xong bình thường (B56, B57) | Move có archive của mọi loại device phải hoàn tất; Receiver treo vẫn là bug 164073 (cần bổ sung comment, chưa làm, chờ user yêu cầu) | Giữ nguyên |
| Q17 khoảng trắng | Xem Q8 | Như Q8 | OBSERVED + ứng viên bug |
| Q18 Smart Search theo Fixed Asset ID | B47: không tìm ra | Smart Search hiện **không** tìm theo Fixed Asset ID (case ghi là hành vi hiện tại, Priority Low) | OBSERVED |
| Q20 export | Không chạy lại vòng 8 | CSV UTF-16 và "Smartwatchs": chưa có kết luận | Giữ nguyên |
| Q21 bulk không Device Name | B52 | Bulk Move không đổi tên dù Rename Device When Moved On | OBSERVED |
| Q22 Target bị xoá | B52, vòng 7 Smartwatch | Move sang project không có Target đặt Target về None, không cảnh báo | OBSERVED |

### Còn NOT PROBED sau vòng 8
- **Emitter và Receiver**: user loại khỏi phạm vi (2026-11-27); B50 lần 6, 7, 8 giữ nguyên, không kết luận cho Emitter.
- **REST API** (143299, 143331): không thử bằng script (rule browser-execution).
- **Hiển thị tiếng Pháp/Ả Rập**: cần đăng nhập lại (không được đăng nhập thay user); đã có chuỗi i18n (B62).
- **Layout**: NOT TESTED (không đo).
- **Portal > Targets** (Q7, phần workspace mới của Q6): đổi cấu hình môi trường dùng chung, chưa thử.
- **User bị giới hạn quyền thật** (Q11, Security Roles Move): cần QA lead gán role.
- **Failure path Save**: không dựng được lỗi server bằng UI.
- **Map, Alert Detail, Reports > History có Fixed Asset ID**: device test không có vị trí/alert/history; device có sẵn không có Fixed Asset ID (B61).
- **Workspace đích không Targets**: Fixed Asset ID có mang sang hay không (Vu Blank v34 không có cột).
- Merge với device có dữ liệu.

### Test case candidates bổ sung (vòng 8)
| Nhóm | Case | Liên quan | Loại | Priority |
|---|---|---|---|---|
| A3. Save UX | Save thành công không toast: spinner trên Save, loading bar panel, form sạch | B53 | Manual | Medium |
| B4. Fixed Asset ID trùng | Tạo mới với giá trị trùng device Active: chấp nhận (Observed); sửa trùng: chấp nhận | B41, B55 | Manual | Medium |
| E7. Move đơn có archive | Smartwatch, Smartphone, Camera: hoàn tất, bản cũ Archived, bản mới Active (có "Archiving in progress" tạm), không treo | B56, B57 | Manual | High |
| E8. Archive Name | Tên theo Date Format workspace: YYYY/MM/DD và MM/DD/YYYY (đổi setting dùng chung, khôi phục bằng Save) | B59 | Manual | Medium |
| F2. Naming Convention | Part 3 = Fixed Asset ID cho tên mặc định `<project>_<Model>_<Fixed Asset ID>` khi Move (khôi phục sau case) | B60 | Manual | Medium |
| J2. Loại workspace | SRA (switch Require Off, chỉ Smartphone/Smartwatch), Track, AFP (Off), Collect, Protect (On): đọc panel Devices và dialog New Device | B63-B67 | Manual | High |
| E9. Bulk Move khi Off | Chỉ có đường archive, gõ Archive, không radio | B54 | Manual | High |
| E10. Merge | Merge Archived sang device khác: không xác nhận, không toast (Observed, tác dụng cần BA) | B58 | Manual | Low |

### Đã đổi trong môi trường (vòng 8) và khôi phục
- **Settings QA (Devices):** Move On → Off → On (2 Save, 21:14 và 21:18). Sau reload đọc lại: **Move On, Require On** (đúng giá trị gốc). Audit +2 dòng Edit Record "Allow device move without archiving" (đã đọc lại).
- **Date & Time:** Date Format YYYY/MM/DD → MM/DD/YYYY → YYYY/MM/DD (2 Save, 21:22-21:24). Sau reload đọc lại: YYYY/MM/DD, 12-hour. Audit +2 dòng "Date Format" (RESIDUE, không xoá được).
- **Naming Convention:** Part 3 Not Used → Fixed Asset ID → Not Used (2 Save, 21:24-21:25). Sau reload đọc lại: Part 1 Project/Subsite, Part 2 Model, Part 3 Not Used. Audit +2 dòng entity "Naming Convention" (RESIDUE). Trong khoảng 1 phút Part 3 = Fixed Asset ID, tên mặc định của Move đổi với mọi tester.
- **Device test mới (QA):** `AI_QA_TEST_DEVSET_WCHDUP_20261127` (tạo với Fixed Asset ID trùng, Move có archive thành `... - Archived 2026/11/26`, Merge thử); `AI_QA_TEST_ROUTE_DEFAULTS_20261119_Smartwatch` (Active, bản mới sinh ra); Smartphone `AI_QA_TEST_ROUTE_DEFAULTS_20261119_Smartphone` Move có archive: bản cũ `... - Archived 2026/11/26` (Archived), bản mới cùng tên (Active). Không xoá: chờ user quyết định Delete hay Archive.
- **Không đổi:** Avatar > Preferences > Language (Cancel, vẫn English); các workspace QASRA, Track, Collect, AFP, Protect chỉ đọc; New Smartphone ở QASRA đã Cancel; Alert Detail và Reports chỉ đọc.
- Audit Record Management đã đọc lại: 6 dòng Edit Record của vòng 8 (Move x2, Date Format x2, Naming Convention x2).
- **Hiện còn trên QA:** 18 device `AI_QA_TEST_DEVSET*` (5 Active: WCH_TGT, CAMIP, CAMRTMPS, RCV, EMT; 13 Archived), 3 device `AI_QA_TEST_ROUTE_DEFAULTS_20261119_*`, project `AI_QA_TEST_DEVSET_DEST_20261126`; QA 360 Collect `AI_QA_TEST_DEVSET_CAM_COLLECT`, QA 360 AFP `AI_QA_TEST_DEVSET_SPH_AFP`, Vu Blank v34 `22_Aventech`. **Dọn dẹp chưa làm: chờ user quyết định Delete hay Archive.**

### Knowledge delta (vòng 8)
- NEW: B53-B67 (không toast, trùng Fixed Asset ID khi tạo, Move đơn Smartwatch/Smartphone không treo, Merge không xác nhận, Archive Name theo Date Format, Naming Part 3, giá trị Devices theo workspace, SRA có switch Require, i18n fr/ar).
- DIFFERS: Story 142707 ("không áp dụng cho SRA") → UI 1224 cho thấy SRA có switch Require và field Fixed Asset ID (khớp bug Closed 146120, 146179, 146180). Ghi chú Q14 (nghi định dạng ngày đổi do phiên khác) → **SUPERSEDED 2026-11-27**: định dạng theo Date Format của workspace.
- CONFIRMS: Move Off chỉ còn đường archive trong dialog bulk; Fixed Asset ID không duy nhất; Smart Search không tìm theo Fixed Asset ID.

### Vòng 8b (2026-11-27, build 1224): chạy tiếp các open question chưa có Expected
| # | Hành động | Kết quả | Tag |
|---|---|---|---|
| B68 | Settings > Security Policies > Security Roles (chỉ đọc, mở Site Custom Admin và Site Custom Viewer) và User Management (chỉ đọc) | Bảng quyền của role có hàng Devices (View, Edit, Create, Command, Actions, Archive, Delete), Map Elements, Collects, Files, Reports... nhưng **không có hàng Settings hay Workspace Settings**. Site Custom Admin: Devices All/All/All/All/All; Site Custom Viewer: Devices All/None/None/Custom/All (Actions "Custom"). Trang User Management có mục "Workspace Admin Configuration - Who can be Workspace Admin" (danh sách user cụ thể, gồm cả "Vu Nguyen Testing' User 23"): đó là nơi quyết định ai vào Settings. Không bấm checkbox, không lưu gì | [UI 1224] |
| B69 | Q13: Move không archive Tracker `22_Aventech` từ Vu Blank v34 (không Targets) về QA web 360plus, project `AI_QA_TEST_ROUTE_DEFAULTS_20261119` | Dialog trong v34: bước Access **không có ô Target** (Targets tắt); khi chọn workspace đích QA hiện ô "Target" (None). Move hoàn tất; QA hiện `22_Aventech` Active, **Fixed Asset ID `AI_QA_TEST_FAID_TRK_1126` còn nguyên**. Vu Blank v34 về 0 device (đã dọn). Archive Name mặc định trong v34 là `22_Aventech - Archived 11/26/2026`, nghĩa là định dạng ngày theo Date Format **của workspace đang mở dialog** (v34 dùng MM/DD/YYYY, QA dùng YYYY/MM/DD), củng cố Q14 | [UI 1224] |
| B70 | Q20: tìm chuỗi "Smartwatchs" trong 29 file i18n đã tải và 201 file JS của client (GET chỉ đọc) | Không có chuỗi "Smartwatchs" ở client; "Smartwatches" cũng không nằm trong i18n đã tải. Nên lỗi chính tả trong cột Device Type của file export **nhiều khả năng sinh ở server** (ghép "Smartwatch" + "s"). Không tải lại file export | [UI 1224] |

Kết luận bổ sung cho open questions: **Q11** (PARTIAL, xem bảng trên), **Q13** (OBSERVED: Fixed Asset ID giữ khi Move qua workspace không Targets), **Q14** (thêm bằng chứng workspace khác), **Q20** (Expected: cột Device Type của export phải ghi "Smartwatches" giống UI; nguyên nhân phía server, cần Dev xác nhận).

**Vẫn chưa có Expected (lý do):** Q6 phần workspace mới và Q7 (cần Portal > Targets, đổi cấu hình môi trường dùng chung, chưa được phép); Q12 Merge với device có dữ liệu (Merge chuyển dữ liệu lịch sử, thử trên device team thật là phá dữ liệu); Q16 và Q19 Receiver/Emitter (user loại khỏi phạm vi); Save thất bại (không dựng được lỗi server bằng UI); Q11 với user không phải admin (cần đăng nhập user khác).

**Đã đổi môi trường (8b) và dọn:** Move `22_Aventech` từ Vu Blank v34 về QA (project `AI_QA_TEST_ROUTE_DEFAULTS_20261119`, Active), nên **Vu Blank v34 trở về 0 device**; QA có thêm 1 device Tracker test. Không đổi Settings nào, không tải file. Security Roles, User Management chỉ đọc.

### Vòng 8c (2026-11-27, build 1224): Q6, Q7 (Portal > Targets) và Q12 (Merge) theo yêu cầu user
User cho phép: vào Portal (https://portal.360awareqa.com/workspaces) bật/tắt Targets trên **Vu Blank v40** và **QA web 360plus**; Q12 dùng device của user "Vu CP00 iPhone 16 Pro" (id 140806). Tag `[UI 1224]`. Vu Blank v40 không có trong Switch Workspaces và mở thẳng URL đòi đăng nhập: user tự đăng nhập trong Chrome (mình không nhập mật khẩu).

| # | Hành động | Kết quả | Tag |
|---|---|---|---|
| B71 | Q6: Portal > Workspaces > Vu Blank v40 (id 24983) > Configuration > panel **Targets**: giá trị gốc Enable Targets **Off**. Bật On + Save | Bật On hiện ô "Target Name*" (giá trị "Target Name") và switch "Display SCRIMM for GPS Trackers in Device Overview" (On). Sau đó trong v40 Settings > General > Devices hiện **cả hai switch: Move On, Require Fixed Asset ID Off** (giá trị ban đầu của workspace chưa ai cấu hình). Trước đó (Targets Off) chỉ có switch Move | [UI 1224] |
| B72 | Q7: v40, Require đặt On + Save (Targets On); sau đó Portal Targets Off + Save | **Switch Require biến mất** (DOM chỉ còn move-toggle), giá trị lưu vẫn On. New Camera trên v40 (Targets Off): **không có field Fixed Asset ID**, Next enabled khi có Device Name, Stream Source Type (RTMP) và Serial, tab Credentials và Access mở được: **không bị chặn** (không Save vì project duy nhất là của task khác; đã Cancel) | [UI 1224] |
| B73 | Q7 lặp trên **QA web 360plus** (id 14650): gốc Enable Targets On, Target Name `Target Singular`, SCRIMM On. Tắt Targets + Save, đọc QA, bật lại + Save | Targets Off: Settings > Devices chỉ còn switch Move (Require ẩn, giá trị lưu On); New Smartphone **không có field Fixed Asset ID**, Next enabled chỉ với Device Name (không bị chặn); list Devices **mất cột Fixed Asset ID và Target Singular** (khớp R16). Targets On lại: Target Name vẫn `Target Singular`, SCRIMM On, **Require vẫn On** (switch hiện lại), cột Fixed Asset ID và Target Singular hiện lại, **Target Singular của device (Target 1) vẫn còn**. Thời gian Targets Off trên QA khoảng 5 phút (ảnh hưởng mọi tester) | [UI 1224] |
| B74 | Q12: Merge device iPhone 140806 (có Log 805 dòng, Collects 1) sang device test `AI_QA_TEST_ROUTE_DEFAULTS_20261119_Smartphone` (id 141125) | Dialog "Merge ... Please select the device you would like to merge `<tên>`'s data to"; **picker chỉ liệt kê device Active** (bản Archived không có trong picker khi chọn đích), có ô Search. Bấm Merge: dialog đóng, không xác nhận, không toast, khoảng 10 giây. **Kết quả: toàn bộ Log (805 dòng) và Collects chuyển sang device đích** (đích hiện "1 - 20 of 805"); **iPhone nguồn vẫn Active, cùng tên, nhưng Log "No log", Collects (0)**. Merge là **chuyển lịch sử (Log, Collects) từ nguồn sang đích**, không xoá nguồn | [UI 1224] |
| B75 | Q12 khôi phục: Merge ngược device test → iPhone | iPhone có lại Log "1 - 25 of 805" và Collects (1) (audio 2026/11/23 4:52). **Merge hoàn tác được bằng Merge ngược.** Dấu vết (RESIDUE): Log của iPhone có thêm 1 dòng của device test (`2026/11/26 9:20:39 PM Queue: Sync to project AI_QA_TEST_ROUTE_DEFAULTS_20261119`, do Merge chuyển cả log của đích); iPhone này còn 35 bản cùng tiền tố tên (Archived) do user dùng Move có archive trước đó | [UI 1224] |

Giải thích bổ sung: bản Archived dùng Merge (B58) chỉ không thấy thay đổi vì device test không có dữ liệu; Merge luôn dời dữ liệu từ thiết bị được bấm Merge sang thiết bị chọn trong picker.

### Expected cho Q6, Q7, Q12 (OBSERVED 1224)
| Q | Expected | Trạng thái |
|---|---|---|
| Q6 | Workspace chưa bật Targets không có switch Require. Khi Portal bật Targets, switch Require xuất hiện, **giá trị ban đầu Off**, Move On. | **ĐÃ TRẢ LỜI** (đo trên Vu Blank v40) |
| Q7 | Portal tắt Targets: switch Require ẩn, field Fixed Asset ID ẩn khỏi New Device, cột Fixed Asset ID và Target Singular ẩn khỏi list, **Create Device không bị chặn** dù giá trị lưu là On. Bật lại Targets: switch Require hiện lại, **giá trị lưu được giữ** (On), Target Name, SCRIMM và Target của device được giữ | **ĐÃ TRẢ LỜI** (đo trên v40 và QA web 360plus). Chưa Save thật device khi Targets Off trên QA (chỉ kiểm Next enabled) |
| Q12 | Merge chuyển Log và Collects của device nguồn sang device đích (đích phải Active); nguồn giữ nguyên (không xoá, trạng thái giữ), không xác nhận, không toast; hoàn tác bằng Merge ngược; dòng log của đích cũng bị chuyển theo | **ĐÃ TRẢ LỜI** |

### Đã đổi môi trường (vòng 8c) và khôi phục
- **Portal, Vu Blank v40 (id 24983) Targets:** Off (gốc) → On → Off → On → Off (4 Save). Đọc lại sau reload: Enable Targets **Off**.
- **Vu Blank v40 Settings > Devices, Require:** Off (gốc) → On → Off (2 Save). Sau Save thứ hai panel hiện Require Off. **Chưa đọc lại sau reload** vì switch ẩn khi Targets Off (RESIDUE: 2 dòng Audit Edit Record trong v40).
- **Portal, QA web 360plus (id 14650) Targets:** On (gốc) → Off → On (2 Save). Đọc lại: Target Name `Target Singular`, SCRIMM On, Require On, Move On (đọc qua Settings sau reload), cột list và Target 1 của device còn nguyên. Không đổi Settings nào ở QA.
- **Device iPhone 140806:** Merge sang device test rồi Merge ngược (xem B74, B75), đã đọc lại Log (805) và Collects (1). Residue: 1 dòng log của device test nằm trong iPhone.
- **Không lưu:** New Camera (v40) và New Smartphone (QA) đã Cancel. Vu Blank v40 vẫn 0 device.
- **Sự cố nhỏ:** gõ vào trang khi chưa focus ô tìm kiếm kích hoạt phím tắt (mở tab Help Center và về Home), đã đóng tab; không lưu gì. Về sau luôn focus ô tìm kiếm trước khi gõ.
- Portal Audit Reports chưa đọc (6 lần Save Targets: v40 x4, QA x2).

### Knowledge delta (vòng 8c)
- NEW: Portal Targets gồm Enable Targets, Target Name, Display SCRIMM; Require chỉ hiện khi Targets On, default Off; Targets Off ẩn switch, field, cột nhưng giữ giá trị lưu; Merge chuyển Log và Collects, hoàn tác được; picker Merge chỉ có device Active; Vu Blank v40 không nằm trong Switch Workspaces.
- CONFIRMS: R12 (Targets tắt thì ẩn toggle và không chặn tạo device), R16 (cột ẩn khi Targets Off).

### Vòng 8d (2026-11-27, build 1224): các case cần Save thật (tạo, Archive, Delete) để viết test case "tạo thật"
User yêu cầu: những gì cần Save thật thì làm luôn. Mọi bản ghi do mình tạo (`AI_QA_TEST_DEVSET_*`); Delete chỉ trên device test của mình. Tag `[UI 1224]`.

| # | Môi trường, điều kiện | Hành động thật | Kết quả | Tag |
|---|---|---|---|---|
| B76 | Vu Blank v40, Targets **On**, Require **Off** (Portal bật Targets) | Tạo project `AI_QA_TEST_DEVSET_V40_PROJ` (Team, Name, Status Active, Number, Office, Start date chọn trên lịch; team duy nhất có sẵn của task khác). Tạo Camera RTMP `AI_QA_TEST_DEVSET_V40_CAM_REQOFF` (Serial bắt buộc) **không nhập** Fixed Asset ID, Save | Ô "Fixed Asset ID" có mặt, **không dấu `*`**; Next enabled; Save được: device Active, All Devices 1, Cameras 1 | [UI 1224] |
| B77 | v40, Targets **On**, Require **On** (đã Save On) | New Tracker `AI_QA_TEST_DEVSET_V40_TRK_REQON`: Model Aventech, IMEI synthetic; thiếu Fixed Asset ID, rồi nhập `AI_QA_TEST_FAID_V40_TRK_1127`, Access chọn project, Save | "Fixed Asset ID\*" bắt buộc; **Next disabled khi thiếu**; có giá trị thì Next enabled và Save được; Tracker Active; list hiện cột Fixed Asset ID và cột "Target Name" (tên cấu hình Target Name của workspace v40) | [UI 1224] |
| B78 | v40, Portal Targets **Off**, Require **lưu On** | Tải lại v40, New Tracker `AI_QA_TEST_DEVSET_V40_TRK_TGTOFF` (không có field Fixed Asset ID), Save | **Không bị chặn**: Next enabled, tạo thành công, Active; list không có cột Fixed Asset ID/Target Name | [UI 1224] |
| B79 | QASRA (Require **Off**) | New Smartphone `AI_QA_TEST_DEVSET_SRA_SPH_REQOFF` không Fixed Asset ID; Access: SRA chỉ có project của team (không có project `AI_QA_TEST_`), chọn "Bi Project 2" (tiêu đề cột "Project Singular"); Save | Tạo được; Active, cột Fixed Asset ID trống. Lưu ý thẻ trạng thái: bấm thẻ "Smartwatches" làm list bị lọc (0 kết quả) cho tới khi bấm thẻ "All Devices" | [UI 1224] |
| B80 | QASRA: **Delete thật** device Active của mình (menu More Options: Send New Invite Code, Send App Update, Archive, Merge, Delete) | Delete > hộp "Confirm: You are deleting device `<tên>`. Project Singular Bi Project 2" (Cancel, Delete) > Delete | **Xoá mềm**: device vẫn nằm trong list với tên `<tên> - Deleted 11/27/2026` và trạng thái đỏ **Deleted**; số thẻ không giảm | [UI 1224] |
| B81 | QA 360 Collect (Require **On**) | New Smartphone `AI_QA_TEST_DEVSET_COL_SPH_REQON`, Fixed Asset ID `AI_QA_TEST_FAID_COL_1127`, Access "00 Vu Project" (tiêu đề cột "Subsite 123 & Project"), Save | "Fixed Asset ID\*" bắt buộc, Next disabled khi chỉ có tên; tạo được; Active; Collect chỉ có Camera và Smartphone trong menu New; App Name mặc định "360° Collect" | [UI 1224] |
| B82 | Collect: **Archive thật** (More Options > Archive) device của mình | Hộp **"Archive and New Copy"**, 3 bước: Confirm (câu "Archiving device X locks all tracking data and collected media. This device is currently assigned to the following Subsites 123 and Projects", cảnh báo "Have all records been uploaded...", gõ `Archive`), Details (Archive Name mặc định `<tên> - Archived 26-11-2026`), Access (project hiện tại **chọn sẵn và bị khoá xám**, nút **"Archive and Create Copy"**) | Sau khoảng 10 giây: bản mới `<tên>` "Archiving in progress" rồi Active, bản cũ `<tên> - Archived 26-11-2026` Archived; **Fixed Asset ID sao chép sang bản mới**. Archive Name theo Date Format của workspace (Collect DD-MM-YYYY; QA YYYY/MM/DD; v34 và QASRA MM/DD/YYYY): củng cố Q14. Khác Move có archive ở chỗ **không đổi được project** | [UI 1224] |
| B83 | Collect: **Delete thật** bản Archived và bản Active mới của mình | Delete đơn lẻ: Confirm "You are deleting device `<tên>`. Project 00 Vu Project" | Xoá mềm: `<tên> - Archived 26-11-2026 - Deleted 11/27/2026` (Deleted) và `<tên> - Deleted 11/27/2026`; **hậu tố "Deleted" luôn dạng MM/DD/YYYY** dù Archive Name dùng DD-MM-YYYY (định dạng ngày không nhất quán trong tên) | [UI 1224] |
| B84 | v40: bulk **Delete** (chọn cả 3 device test, menu "..." hàng loạt) | Hộp "To delete 3 selected items, type Delete, then click Delete", Delete disabled tới khi gõ `Delete` | 2 Tracker hiện `... - Deleted 11/27/2026` trạng thái Deleted; **Camera không còn trong list** (All Devices 2, Cameras 0), khác Tracker; chưa rõ do loại device hay hiển thị. Delete bulk cần gõ "Delete" (Delete đơn lẻ chỉ Confirm) | [UI 1224] |

Không tạo thật (cùng dialog, giá trị đã đọc ở B64, B66, B67): Protect (Require On), Track và AFP (Require Off); Emitter, Receiver bị loại theo user.

### Test case "tạo thật" nên có (từ vòng 8d)
| Nhóm | Case | Liên quan | Priority |
|---|---|---|---|
| B5. Create thật theo điều kiện | Targets On + Require Off: tạo Camera không Fixed Asset ID (B76); Targets On + Require On: tạo Tracker có Fixed Asset ID, thiếu thì Next disabled (B77); Targets Off + Require lưu On: tạo Tracker không bị chặn (B78); QASRA (Off) tạo Smartphone không Fixed Asset ID (B79); Collect (On) tạo Smartphone có Fixed Asset ID (B81) | B76-B81 | High |
| E11. Archive thật | Hộp Archive and New Copy (3 bước), tên Archive theo Date Format, project bị khoá, Fixed Asset ID sao chép sang bản mới (B82) | B82 | High |
| E12. Delete thật | Delete đơn lẻ (Confirm có tên và project), Delete bulk (gõ "Delete"), xoá mềm: tên đổi, trạng thái Deleted, định dạng ngày MM/DD/YYYY (B80, B83, B84) | B80, B83, B84 | Medium |

### Đã đổi môi trường (vòng 8d) và khôi phục
- **Portal, Vu Blank v40 Targets:** Off (gốc) → On → Off → On → Off (4 Save nữa, cộng 4 Save ở vòng 8c). Đọc lại sau reload: **Off**.
- **Vu Blank v40, Require:** Off (gốc) → On → Off (2 Save). Đọc lại sau reload (khi Targets còn On): **Off** (đóng RESIDUE chưa đọc lại ở vòng 8c).
- **Tạo:** project `AI_QA_TEST_DEVSET_V40_PROJ` (v40, **còn lại**, thuộc team `AI_QA_TEST_DateTime_Team_20261126` của task khác; chưa thử xoá project); 3 device v40 (Camera, 2 Tracker) đã Delete; Smartphone SRA, 2 Smartphone Collect đã Delete (đều là xoá mềm, còn trong list với trạng thái Deleted).
- **Không đổi:** QA web 360plus (không đổi Settings, Targets), device user (iPhone 140806) không đụng thêm.
- **RESIDUE:** thêm dòng Audit Edit Record (Require x2 trên v40); Portal Audit (Targets x4 trên v40 vòng 8d); các device ở trạng thái Deleted vẫn nằm trong list và đếm theo thẻ (SRA: 1, Collect: 2, v40: 2); project v40.

### Knowledge delta (vòng 8d)
- NEW: Archive and New Copy (3 bước, project khoá, tên theo Date Format), Delete là xoá mềm (tên `- Deleted MM/DD/YYYY`, trạng thái Deleted), bulk Delete cần gõ "Delete", Camera biến mất khỏi list khi Delete bulk, tạo thật theo từng điều kiện Targets và Require.
- CONFIRMS: R10 (Fixed Asset ID bắt buộc khi Require On, Next khóa), R12 (Targets Off không chặn tạo device).

## Vòng 9 (2026-11-28, build 5.0.0.1232): Q-030, Q-027 trên Plus, Receiver Move với Archive
Môi trường QA https://qaweb360plus.360awareqa.com/, build đọc ở Avatar > About 5.0.0.1232 (trước đó 1224). User cho phép Archive, Save, Delete thật.

| ID | Thao tác | Kết quả | Nguồn |
|---|---|---|---|
| B85 | Plus: row menu > More Options > **Archive** trên Camera Active `AI_QA_TEST_DEVSET_CAMRTMPS_20261126` | Hộp **"Archive and New Copy"** 3 bước: Confirm (gõ `Archive`, Next disabled tới khi gõ), Details (Archive Name mặc định `<tên> - Archived 2026/11/28`, theo Date Format của QA), Access (danh sách project, project hiện tại **chọn sẵn và khoá**, nút **"Archive and Create Copy"** enabled). Sau khoảng 10 giây: bản mới `<tên>` Active, bản cũ `<tên> - Archived 2026/11/28` Archived, All Devices 7 thành 8. Giống Collect (B82). Trả lời Q-030 | [UI 1232] |
| B86 | Plus: menu hàng của device **Archived** (Camera) | Chỉ **Tags** và **More Options > Delete** (không có Merge như B31, không có Reports); chưa rõ do loại device hay đổi build | [UI 1232] |
| B87 | Plus: **Delete thật** bản Archived của Camera (Confirm "You are deleting device ...", Delete) | Camera **biến mất khỏi list** (All Devices 8 thành 7, Cameras 8 thành 7), không có dòng Deleted. Khớp Camera ở v40 (B84) | [UI 1232] |
| B88 | Plus: **Delete thật** Smartwatch Active `AI_QA_TEST_DEVSET_WCH_TGT` | **Xoá mềm**: dòng còn trong list tên `AI_QA_TEST_DEVSET_WCH_TGT - Deleted 11/28/2026`, Status **Deleted** (đỏ), Fixed Asset ID còn, số thẻ Smartwatches giữ 6. Trả lời Q-027 cho Plus; Camera là ngoại lệ | [UI 1232] |
| B89 | Plus: Move **Receiver đơn lẻ** `AI_QA_TEST_DEVSET_RCV_20261126` với Archive (bước Access: project hiện tại, Device Name mặc định `..._Receiver`), Save | Dialog **treo**: spinner, Cancel và Save disabled, 63 giây không đóng. Sau reload: Receiver **không đổi** (Active, cùng project), **không có bản Archived, không có device mới**. Tái hiện lỗi 164073 cho Receiver đơn lẻ trên 1232 | [UI 1232] |
| B90 | ADO 164073 | Đã comment (2 ảnh annotated, build 1232): hang không riêng bulk mà do Receiver; không đổi field nào (State New, Found In 1223) | [ADO 2026-11-28] |

**Đã đổi trong môi trường:** QA (không đổi setting): 1 Archive (CAMRTMPS), 2 Delete (Camera archived, Smartwatch WCH_TGT). Receiver RCV vẫn Active (move không hoàn tất). Residue: bản Camera Active mới `AI_QA_TEST_DEVSET_CAMRTMPS_20261126`, các bản Archived còn lại.

## Vòng 9 (2026-11-30, build 5.0.0.1238, QA): trả lời 10 câu Open Questions của reviewer

Chi tiết từng câu: `Reports\SpecPacks\GPT\V3.5\DEVSET\Devices_Settings_Open_Questions_Answers_Round3_20261130.md`.

| ID | Thao tác | Kết quả | Nguồn |
|---|---|---|---|
| B91 | Camera `AI_QA_TEST_DEVSET_CAMIP_20261126`, Require On: Fixed Asset ID thành 3 dấu cách, Save | Save enabled, `PATCH SEVMSCameras(23152)` **400**, không toast/lỗi, Save/Cancel biến mất nhưng ô **vẫn hiện 3 dấu cách** tới khi reload; reload về `AI_QA_TEST_FAID_CAMIP_1126`. Bổ sung B40 (khác: ô không quay về giá trị cũ ngay). Q-017 | [UI 1238] |
| B92 | Export Devices CSV, Excel, JSON của list `AI_QA_TEST_DEVSET` (18 dòng) | Smartwatch ghi `Smartwatchs` ở cả 3 file (UI `Smartwatches`); CSV UTF-16LE **không BOM**, 13,798 byte, 34 cột, Fixed Asset ID cột 4, Target Singular cột 5; JSON 18 đối tượng. Q-020, Q-029 | [UI 1238] |
| B93 | Settings > Devices: gạt Move Off, chặn request `SE.PatchOrgSetting` phía client (giả lập lỗi mạng, trình duyệt báo 504), Save | Save disabled + spinner + loading bar hơn 35 giây, không thông báo; Cancel enabled, khôi phục On; reload On/On. Giả lập, không phải lỗi server thật. Q-023 | [UI 1238, giả lập] |
| B94 | Hai tab cùng account trên Settings > Devices: tab A Move Off + Save; tab B (hiển thị cũ On/On) Require Off + Save | Không cảnh báo xung đột; server Move Off + Require Off (merge theo field, không ghi đè); đã khôi phục On/On bằng Save và đọc lại. Q-024 | [UI 1238] |
| B95 | Smartphone thật có vị trí, Overview | Không có dòng Fixed Asset ID; Map popup, Alert Detail, Reports History chưa probe. Q-026 vẫn OPEN | [UI 1238] |
| B96 | Tạo Camera RTMPS `AI_QA_TEST_DEVSET_DEL_20261130` rồi Delete | Biến mất khỏi list (19 thành 18, Cameras 8 thành 7), không thấy cả khi lọc Status = Deleted; More Options của Camera: Archive, Delete Metadata, Delete. Q-027 | [UI 1238] |
| B97 | Move có archive CAMIP, bước Access, tên = tên Camera Active khác | Thiết bị trùng **có trong list đang tải**: ô tên ng-invalid, Save disabled, không thông báo. Thiết bị trùng **không có trong list** (lọc chỉ CAMIP): Save enabled; Save thật: `ArchiveCamera` 200, `MoveEntitySecurityGroupByWorkspace` 200, kết quả hai Camera Active cùng tên. Kiểm tra trùng ở dialog dựa vào list đang tải, server không chặn. Đổi hiểu biết B30. Q-028 | [UI 1238] |

**Đã đổi trong môi trường (vòng 9):** QA Settings > Devices (Move/Require) đổi rồi khôi phục On/On; Camera DEL tạo rồi xoá; Move có archive CAMIP (RESIDUE: Camera Active mới tên `AI_QA_TEST_DEVSET_CAMRTMPS_20261126` trùng tên Camera RTMPS Active, bản cũ `… CAMIP_20261126 - Archived 2026/11/29`). NOT PROBED: Q-011 (cần non-admin), Q-025 (cần endpoint IP), Q-026 (Map popup, Alert Detail, History), blank workspace v40 (đang ở Sign In).

## Vòng 10 (2026-11-30, build 5.0.0.1238 đọc trước đó cùng ngày, chưa đọc lại Avatar > About trong vòng này; QA): list Devices, Fixed Asset ID trong search, sort, cột, filter (chỉ đọc)

Trạng thái người dùng lúc đầu (giá trị được nhớ, **không phải mặc định**): thẻ Smartphones, 25 mỗi trang (1 - 25 of 1222), sort Device Name tăng, tất cả 37 cột trong column chooser đều được chọn (grid_settings theo user trong localStorage của trình duyệt). Đã khôi phục đúng các giá trị này.

| ID | Thao tác | Kết quả | Nguồn |
|---|---|---|---|
| B98 | Placeholder ô search của list Devices | `Search by device name, target singular, app version, app name, invite code, model, phone number, tag or serial` (không có "fixed asset"). Q-031 | [UI 1238] |
| B99 | Thẻ All Devices, search `AI_QA_TEST_FAID_CAMIP_1126` (Fixed Asset ID của Camera id 23152, tên device khác hẳn) | **No results found** ("Try adjusting your search or filter options..."), nút **Clear Filters**, tất cả 7 thẻ = 0, nút export disabled. Đối chứng: search `AI_QA_TEST_DEVSET_CAMRTMPS_20261126` ra 4 dòng (All Devices và Cameras = 4), dòng đầu hiện Fixed Asset ID `AI_QA_TEST_FAID_CAMIP_1126`, các thẻ tính lại. Cùng kết luận B47 (Smart Search), nay cho cả search của list. Q-031 | [UI 1238] |
| B100 | Column chooser (icon cột, cuối header) | Menu có Select All, Cancel, OK; danh sách cột theo thứ tự Device Name, Device Type, Status, **Fixed Asset ID**, **Target Singular**, Device Template, Home Screen, App Name, Site Custom/Team Singular, Subsite Singular/Project Singular, Model/Type, Frequency, Transmit Power, Antenna Type, Polarization, Tags, Manufacturer, Device Model, OS Version, Serial, Battery, Phone, Carrier, Invite Code, Version Number, Reported Ago, Last Report, Email, IMEI, Project Singular Number... (37 mục) | [UI 1238] |
| B101 | Bỏ chọn Fixed Asset ID, OK | Chỉ cột Fixed Asset ID biến mất, Target Singular và các cột khác giữ. **Reload: vẫn ẩn** (page size 25 và thẻ Smartphones giữ). Chọn lại + OK: cột trở về, 0 mục bỏ chọn. Nơi lưu có thể là `grid_settings_<id>` trong localStorage (không đọc nội dung). Người dùng/trình duyệt khác chưa thử | [UI 1238] |
| B102 | Sort cột Fixed Asset ID (4 dòng: 1 có giá trị, 3 trống) | Header `aria-sort`: click 1 **ascending** (3 dòng trống trước, dòng có giá trị cuối), click 2 **descending** (có giá trị đầu), click 3 lại ascending (2 trạng thái luân phiên, không có bước "không sort"). Cột Device Name về `none` (một cột sort mỗi lần). Chờ ít nhất 3 đến 5 giây mới ổn định (đọc sớm cho thứ tự cũ) | [UI 1238] |
| B103 | Sort giảm dần Fixed Asset ID trên thẻ Smartphones (1222 dòng) | Giá trị đầu: `wergw`, `w34e`, `Vu Fixed Asset` x2, `TT` x5, `Track Moto`, `ThiengLe` x2, `Thieng le`, `Test 123`, `Test`, `test`, `teal`, `t3` x2, `t1`, `t`, `SV TCL ...`, `ssss`: **chữ, không phân biệt hoa thường** (TT giữa Vu và Track; Test và test cạnh nhau). Giá trị số/chữ số đầu chưa thấy trong 25 dòng đầu | [UI 1238] |
| B104 | Panel Filter (nút Filter) trên thẻ Smartphones | Nhóm: **Created** (khoảng ngày), **Last Reported** (Less than..., More than...), **Status** (Active, Inactive, Archived, Deleted), **Shared & Forwarded** (Forwarded, Shared), **Assignment** (Assigned, Unassigned). **Không có nhóm Fixed Asset ID** (hay Target Singular). Q-032. Panel của thẻ khác (Cameras...) chưa so sánh | [UI 1238] |

**NOT PROBED vòng 10:** export có theo cột đã ẩn hay không (cần tải file, chưa được duyệt); column chooser khi Targets Off (cần đổi setting dùng chung); lựa chọn cột có theo user/trình duyệt khác hay không; sort giá trị bắt đầu bằng chữ số và giá trị 1 ký tự trống/khoảng trắng; ô Search của Merge picker.

**Open questions mới:** Q-031 (search list và Smart Search có cần tìm theo Fixed Asset ID?), Q-032 (có cần nhóm lọc Fixed Asset ID trong panel Filter?). Cả hai: BA.

**Đã đổi trong môi trường (vòng 10):** chỉ UI state, đã khôi phục: cột Fixed Asset ID ẩn rồi hiện lại (đọc lại 0 mục bỏ chọn), thẻ All Devices rồi về Smartphones, search đã xoá, sort FAID rồi về Device Name tăng (hai dòng đầu giống ban đầu). Không Save dữ liệu nào.

### Vòng 10b (2026-11-30, build **5.0.0.1240** đọc ở Avatar > About lúc 23:47; trước đó vòng 10 chạy lúc 1238): tạo fixture synthetic và chạy 101, 102, 107, 108

Build đổi từ 1238 lên 1240 giữa vòng 10 và vòng 10b. Các quan sát B98-B104 là 1238; B105-B109 là 1240 (cùng kết quả với phần đã đọc ở 1238 khi so được).

| ID | Thao tác | Kết quả | Nguồn |
|---|---|---|---|
| B105 | Tạo 6 Smartphone bằng New Device > Smartphone (wizard Details + Access, Access chọn project `AI_QA_TEST_DEVSET_DEST_20261126`, dùng "Save and Create Another"): `AI_QA_TEST_DEVSET_LISTSEARCH_101` (FAID `AI_QA_TEST_FAID_LIST_101`), `AI_QA_TEST_DEVSET_SORT_A_101` (`..._SORT_A`), `AI_QA_TEST_DEVSET_SORT_B_101` (`..._SORT_B`), `AI_QA_TEST_DEVSET_CASESORT_C1_101` (`..._CASE_c`), `..._C2_101` (`..._CASE_B`), `..._C3_101` (`..._CASE_A`, sửa thành `..._CASE_a` sau) | Mỗi lần Save: toast "New Smartphone Enrolled"; thẻ Smartphones 1222 thành 1228, All Devices 1859 thành 1865; trạng thái **Active**. Form New Smartphone có Device Name*, App Name*, Fixed Asset ID* (bắt buộc vì Require On), nên **không tạo được thiết bị không có Fixed Asset ID**. Chạy 101 (kết quả cùng B99): All Devices và 6 thẻ = 0, "No results found", Clear Filters, export disabled, pager 0 of 0 (sau 5 đến 9 giây tải; lúc đang tải thẻ cũng hiện 0 và grid là skeleton) | [UI 1240] |
| B106 | TC-102: search `AI_QA_TEST_DEVSET_LISTSEARCH_101` trên thẻ All Devices | 1 dòng (1 - 1 of 1): Smartphones, Active, Fixed Asset ID `AI_QA_TEST_FAID_LIST_101`; thẻ All Devices = 1, Smartphones = 1, các thẻ khác 0 | [UI 1240] |
| B107 | TC-107: search `AI_QA_TEST_DEVSET_SORT_`, bấm header Fixed Asset ID 3 lần (chờ 6 s mỗi lần) | Trước khi bấm: Device Name ascending (A rồi B). Click 1: Fixed Asset ID ascending, SORT_A trên SORT_B. Click 2: descending, SORT_B trên SORT_A. Click 3: ascending, SORT_A trên SORT_B. Device Name `aria-sort` = none suốt thời gian sort FAID | [UI 1240] |
| B108 | TC-108: bộ giá trị đầu `A, B, c` (ascending A, B, c; descending c, B, A) **không phân biệt** thứ tự ASCII với không phân biệt hoa thường; sửa FAID của C3 thành `AI_QA_TEST_FAID_CASE_a` (Device Details > Fixed Asset ID > Save, đọc lại sau reload), search `AI_QA_TEST_DEVSET_CASESORT` | Ascending: `CASE_a`, `CASE_B`, `CASE_c`. Descending: `CASE_c`, `CASE_B`, `CASE_a`. Sort theo chữ **không phân biệt hoa thường** (ASCII sẽ cho B đứng trước a) | [UI 1240] |
| B109 | Sau khi Save device, mở lại URL Manage > Devices (tải lại trang) | Ô search **giữ nguyên chữ đã gõ** (`AI_QA_TEST_DEVSET_CASESORT`, gõ thêm thì bị nối vào) và sort Fixed Asset ID **vẫn ascending** từ lần trước: search và sort là trạng thái được nhớ theo user/trình duyệt, không phải mặc định. Các bước của 101, 102, 107, 108 đã thêm "xoá chữ có sẵn" | [UI 1240] |

**Đã đổi trong môi trường (vòng 10b):** tạo 6 Smartphone Active (KEPT làm fixture, xem ledger), sửa 1 Fixed Asset ID (C3 từ `CASE_A` thành `CASE_a`). UI state đã khôi phục và đọc lại: thẻ Smartphones, 25 mỗi trang, sort Device Name ascending, search rỗng.

## Vòng 11 (2026-11-30, build **5.0.0.1240**, QA, Avatar > About đọc đầu vòng): đo lại 10 case Expected chưa ổn định

User yêu cầu "test trên site expected rồi update" cho TC-DEVSET-038, 047, 054, 081, 099, 100, 101, 103, 106, 109 (CLAR-DEVSET-001: Expected = hành vi hiện tại). Settings > General > Devices đọc trước: Move On, Require Fixed Asset ID On (không đổi trong vòng này).

| ID | Thao tác | Kết quả | Nguồn |
|---|---|---|---|
| B110 | TC-038: Camera id 23152 `AI_QA_TEST_DEVSET_CAMRTMPS_20261126` (FAID `AI_QA_TEST_FAID_CAMIP_1126`), Device Details > Fixed Asset ID = 3 dấu cách, Save, reload | Field không báo lỗi, Save bật; PATCH `SEVMSCameras(23152)` trả **400**, không toast, Save/Cancel biến mất, field vẫn hiện 3 dấu cách; sau reload trở lại `AI_QA_TEST_FAID_CAMIP_1126`. CONFIRMS B91 (Bug 164111) | [UI 1240] |
| B111 | TC-054: list search `AI_QA_TEST_DEVSET_` (25 dòng), Camera 23152 > Access > ... > Move > Archive > Next, Device Name = `AI_QA_TEST_DEVSET_EMT_20261126` (Emitter Active trong list) rồi Tab | Field invalid, **message "The Device Name is already in use."**, Save disabled. Tên Smartphone Active **ngoài** list đã tải (`00 Bi Project 3D_3ba14b1d36c2410d91fb09992d4a0751_Smartphone`): cùng message, Save disabled. Tên chưa dùng `AI_QA_TEST_DEVSET_UNIQUE_CHECK_1130`: không message, Save bật. Cancel, không Save. **DIFFERS** B97 (1238: không message, tên ngoài list được Save); kịch bản Bug 164112 không tái hiện trên 1240 | [UI 1240] |
| B112 | TC-099: tạo Camera `AI_QA_TEST_DEVSET_DELETE_CAM_99` (RTMPS Stream, Serial `AI_QA_TEST_SN_DEL_99` bắt buộc, FAID `AI_QA_TEST_FAID_DEL_99`, project `AI_QA_TEST_DEVSET_DEST_20261126`, id 23166), row ... > More Options > Delete > confirm "You are deleting device AI_QA_TEST_DEVSET_DELETE_CAM_99." | DELETE `SEVMSCameras(23166)` 204; dòng biến mất, All Devices 26 → 25, Cameras 9 → 8; Status filter Deleted chỉ còn `AI_QA_TEST_DEVSET_WCH_TGT - Deleted 11/28/2026` (Smartwatch). CONFIRMS B96 | [UI 1240] |
| B113 | TC-103: placeholder ô search list | "Search by device name, target singular, app version, app name, invite code, model, phone number, tag or serial" (không đổi) | [UI 1240] |
| B114 | TC-106: column chooser bỏ tick Fixed Asset ID > OK, reload, rồi tick lại > OK, reload | OK gửi **POST `SEFilterStorages/SE.AddUpdateFilterStorage` 200**; localStorage `grid_settings_*` không đổi (key `manage-devices` chỉ chứa skip/search/sort). Sau reload cột vẫn ẩn, 25 mỗi trang; khôi phục 37/37 tick, đọc lại hiển thị. **DIFFERS** giả định cũ "lưu ở trình duyệt": lưu server theo user. Trình duyệt khác chưa thử | [UI 1240] |
| B115 | TC-047, TC-100: Export > CSV của list `AI_QA_TEST_DEVSET_` (thẻ All Devices) | `devices.csv` 18,784 byte, byte đầu `44 00 65 00` (UTF-16LE không BOM), phân cách dấu phẩy, 34 cột (Device Name, Device Type, Status, Fixed Asset ID, Target Singular, Device Template, ...), 25 dòng; Device Type: Cameras x8, Smartphones x9, Emitters x1, Receivers x1, **Smartwatchs x6**. File đã xoá. CONFIRMS B92 | [UI 1240] |
| B116 | TC-109: panel Filters trên từng thẻ (mỗi lần chỉ chọn một thẻ) | Cameras, Emitters, Receivers, Smartphones, Smartwatches: Created, Last Reported, Status, Shared & Forwarded, Assignment. All Devices và Trackers thêm nhóm **Tracker Models** ("Select a tracker"). Không thẻ nào có nhóm Fixed Asset ID. **NEW:** thẻ loại thiết bị là multi-select (click thêm thẻ vào lựa chọn, `filter-active` trên nhiều thẻ) | [UI 1240] |

TC-101 chạy PASS trên 1240 cùng ngày (Reports/TC-DEVSET_101_107_108_Run_20261130.md), không chạy lại. TC-081 không probe: cần phiên user không phải Workspace Admin do QA lead đăng nhập.

**Đã đổi trong môi trường (vòng 11):** Camera `AI_QA_TEST_DEVSET_DELETE_CAM_99` tạo rồi Delete (không còn). Save 400 trên Camera 23152 không đổi dữ liệu. Cột Fixed Asset ID ẩn rồi hiện lại (server lưu, đã đọc lại 37/37). UI list khôi phục và đọc lại: search rỗng, thẻ Smartphones, Device Name ascending, 25 mỗi trang (1 - 25 of 1228). Một tab Chrome bị treo sau export, đã đóng và mở lại.

**Sau vòng 11:** viết thêm TC-DEVSET-110..113 (Round6) từ B111, B114, B116. Câu hỏi mới **Q-033**: lựa chọn cột có theo user sang trình duyệt/máy khác không (lưu server, chưa probe trình duyệt thứ hai).

## Vòng 12 (2026-11-30): câu hỏi mới từ review test case (không probe)
Nguồn: `GPT\V3.5\DEVSET\DEVSET_TC_Review_20261130.md` và `DEVSET_Round7_Open_Questions_and_Exclusions.md`. Workbook Round 7 có 130 case.
| Q | Câu hỏi | Case | Trạng thái |
|---|---|---|---|
| Q-R01 | Map popup, Alert Detail > Device Info, Reports History có hiện Fixed Asset ID khi device có giá trị không (B61 chưa kết luận)? | 122-124 | OPEN |
| Q-R02 | Tiếng Ả Rập: panel Devices có đảo phải-sang-trái (RTL) không? | 121 | OPEN |
| Q-R03 | SRA/Track/AFP/Collect/Protect có nằm trong suite không? | 114-119 | Tạm đưa vào (case chỉ đọc); chờ user xác nhận |
| Q-R04 | Hậu tố Deleted dùng MM/DD/YYYY (095, 099) trong khi Archive Name theo Date Format của workspace YYYY/MM/DD (B30, 069): có chủ ý không? | 095 | OPEN (BA) |
| Q-R05 | User có role Device Actions > Move = No: Move bị ẩn, disabled hay bị từ chối khi Save? | 126 | OPEN |
| Q-R06 | Delete device Archived: biến mất (giống Camera) hay giữ Status "Deleted" (giống Smartwatch)? | 130 | OPEN |
