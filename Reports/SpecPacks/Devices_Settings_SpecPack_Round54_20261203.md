# Spec Pack: Workspace Settings > General > Devices ("Allow device move without archiving" + "Require Fixed Asset ID")

> **Phạm vi đã điều chỉnh — 2026-12-02, Round 36:** Spec Pack và workbook chỉ bao gồm hành vi trực tiếp của hai switch: giá trị, Save/Cancel/persistence/audit/quyền truy cập; yêu cầu Fixed Asset ID khi tạo hoặc sửa thiết bị; tùy chọn Move/Archive và kết quả di chuyển hoặc giữ Fixed Asset ID; điều kiện Targets ảnh hưởng trực tiếp đến switch hoặc validation. Các mục cũ bên dưới là lịch sử và nguồn quan sát, không tự động trở thành phạm vi test. Merge, xóa/khôi phục độc lập, tìm kiếm/sắp xếp/lọc, column chooser, export chung, validation thuộc trường khác, quy tắc format/độ dài, quyền Move chung, Map/Reports/Alert và Naming Convention độc lập không có bằng chứng là do hai switch chi phối nên chuyển ra ngoài suite. Không xóa lịch sử probe hoặc ADO để giữ truy vết. Xem `DEVSET_Codex/DEVSET_Round36_Scope_Review.md` và workbook Round 36; các phần khác trong tài liệu được đọc theo giới hạn này.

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
**Điều chỉnh Round 36:** S1, S2, S3, S5, S7, S12 và S15 trong phần liên quan đến hai switch là trong phạm vi. S9 chỉ gồm kết quả archive phát sinh từ Move; S8 chỉ bao gồm quyền truy cập settings trực tiếp. S4, S6, S10, S11, S13, S14 và các chức năng độc lập khác là lịch sử/tham khảo hoặc ngoài phạm vi suite UI 360 Plus này; REST/API vẫn là yêu cầu riêng chưa được kiểm thử, không phải kết luận rằng API không bị ảnh hưởng. Những điều kiện Targets là dependency, không phải yêu cầu test mọi chức năng Targets.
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
| S16 | Dashboard > Device Tracker widget > Actions Menu > Move Device | Điểm vào tiêu thụ lựa chọn Move/Archive theo switch Move | [UI 5.0.0.1250] Đã quan sát dialog khi Off, xác nhận Archive đến bước Access rồi Cancel; switch đã khôi phục. Move Save/reload và On đã xác nhận độc lập tại widget vẫn NOT PROBED. Xem P-R37-DASH-MOVE, P-R38-DASH-OFF. | 139815, 141081 | E / Dashboard |
| S17 | Map > device > Manage Device > Access > Move | Người dùng nêu đây là điểm vào Move của Camera, Smartphone, Smartwatch và Tracker; hai trạng thái switch phải được xét cho từng loại. | USER-REPORTED 2026-12-02; NOT PROBED trong vòng này cho cả bốn loại. Chưa khẳng định tên control, device khả dụng trên Map, hay điều kiện quyền/setting. Xem CLAR-DEVSET-R39-MAP. | 139815, 141081 | E / Map |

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

## Refresh 2026-12-01 — build 5.0.0.1250 (partial)

**Status: INCOMPLETE.** This section supersedes older build observations only where explicitly stated. Bundle selector scan and full downstream reconciliation remain outstanding. The current standing scope is 360 Plus only; Emitter, Receiver, Sensor Kit, other products/workspace types and localization are OUT OF SCOPE. Historical entries elsewhere in this document do not authorize new candidates for excluded areas.

### Require Fixed Asset ID: persisted-record probe

- [UI 5.0.0.1250] QA shared workspace initially showed Move On and Require Fixed Asset ID On. User explicitly authorized a temporary Require change on QA and synthetic-device creation and cleanup.
- [UI 5.0.0.1250] Created Smartphone 142346 `AI_QA_TEST_DEVSET_1250_A` with `AI_QA_TEST_FAID_1250_A` under Require On. With only Device Name entered, Next was disabled; after Fixed Asset ID entry it enabled. Save succeeded and the list displayed the synthetic Fixed Asset ID.
- [UI 5.0.0.1250] Saved Require Off and returned to the list: Smartphone A remained Active with its Fixed Asset ID unchanged. Created Smartphone 142348 `AI_QA_TEST_DEVSET_1250_B` with an empty Fixed Asset ID under Off: entering Device Name enabled Next, and Save completed.
- [UI 5.0.0.1250] Restored Require On. The list showed Smartphone B Active with no Fixed Asset ID. In Device Details, changing Carrier without a Fixed Asset ID showed `Fixed Asset ID is required.` and disabled Save. Cancel discarded the Carrier edit. No whitespace-only Save or duplicate-name Move was performed (bugs 164111 and 164112 remain New as read 2026-12-01).
- [UI 5.0.0.1250] Both synthetic smartphones were soft-deleted and verified as Deleted. After navigating back to Settings > General > Devices, Move and Require were both On, matching their original values. No notifications were sent.
- Limitation: this confirms list persistence and edit validation for Smartphone only. Camera, Smartwatch, Tracker/LBS and other downstream consumers remain NOT PROBED for the current A/B sequence; the old pack's observations retain their historic build tags.

### Bundle and surface coverage

- NOT PROBED: bundle selector graph. Supported Chrome page-asset inventory identified 201 loaded script assets in the blank workspace, but the documented bundle export does not support script content, so neither a selector search nor a complete surface inventory was performed. The count is not a count of impacted surfaces.
- Current-build Move On/Off probe for Tracker is documented in `Devices_Settings_SpecPack_Refresh_Partial_20261201.md`; actual Move and saved-then-setting-changed probes across other surfaces remain NOT PROBED. Require save failure path and restricted-role behavior remain NOT PROBED.
- Candidate cases (not executed as a suite): Smartphone create under Require On with valid ID; create under Off with blank ID then enable On and verify edit validation; existing nonblank ID survives switch change. For each, verify Save, reopen, list/detail and restore; do not reproduce exact active-bug scenarios.

### Require Fixed Asset ID A/B continuation — 2026-12-01

- [UI 5.0.0.1250] Under Require On, saved Camera 23168 `AI_QA_TEST_DS1250_CA`, Smartwatch 142360 `AI_QA_TEST_DS1250_WA`, and Tracker 142361 `AI_QA_TEST_DS1250_TA`, each with its synthetic Fixed Asset ID. After Save Require Off and reopening Devices, the list showed each Active with its original ID. Camera used RTMP; Tracker used Iridium Extreme.
- [UI 5.0.0.1250] Under Require Off, saved Camera 23169 `AI_QA_TEST_DS1250_CB`, Smartwatch 142366 `AI_QA_TEST_DS1250_WB`, and Tracker 142368 `AI_QA_TEST_DS1250_TB`, with Fixed Asset ID empty. Each form allowed Next when other required fields were supplied, and the saved list showed all three records without an ID after Require was restored On. These are list observations; edit validation and full reopen of each B were NOT PROBED.
- [UI 5.0.0.1250] Require restored On; Move remained On. Both Trackers and both Smartwatches were soft-deleted in one selection and verified Deleted. Two test Cameras remain Active pending user decision: historical Camera delete made a Camera disappear and recoverability was unverified. No actual Move or notifications.
- NOT PROBED: script selector graph remains unavailable using documented Chrome page-asset export, which does not export JavaScript. No claim of complete bundle-derived surface coverage. A/B validation in all other downstream surfaces remains incomplete.

- [UI 5.0.0.1250] After leaving and reopening General > Devices, both Move and Require remained On; restoration re-read confirmed.

- [UI 5.0.0.1250] User explicitly authorized deletion of test Cameras 23168 and 23169. Bulk Delete was submitted with exactly those two selected; filtered list changed from six to four and neither Camera appeared afterward. Recoverability remains unknown; absence from the list does not prove permanent deletion.

### Downstream follow-up — 2026-12-01

| Surface | Evidence / limit | Status |
|---|---|---|
| Reports & Analytics > Audit Logs > Record Management | [UI 5.0.0.1250] Search for Require Fixed Asset ID returned Settings / Device / Edit Record rows for `true => false` at 2:45 and 2:49 and `false => true` at 2:46 and 2:54 on 2026-12-01 (workspace display time). These correspond to the two temporary setting-change cycles. | PROBED; displayed time zone is the workspace setting, not assumed local time. |
| Settings > Security Policies > Security Roles > New Team Security Role | [UI 5.0.0.1250] Devices row has View, Edit, Create, Command, Actions, Archive and Delete columns. Actions Custom opens Device Actions with independent Forward, Live Links, Move and Share Yes/No selectors. Both dialogs were cancelled; no role created. | PROBED as editor inventory only; actual restricted-user behavior NOT PROBED. |
| Map, Alert Detail, device reports, export and other downstream consumers | Earlier observations retain their historical build tags. No current-build verification was performed in this follow-up. | NOT PROBED on 1250 for the requested end-to-end A/B propagation; current real location/alert data for these synthetic devices is unavailable. |
| Bundle selector graph | Chrome `pageAssets` provides inventory but does not export script bodies; supported read-only DOM evaluation does not expose network fetch. Workspace search found no local `chunk-*.js` or bundle JS. | NOT PROBED; inventory cannot establish full surface coverage. |

Cleanup: Camera 23168/23169 deletion was explicitly authorized by the user and submitted with exactly those two selected. Both disappeared from the filtered list; recovery status is unknown. The four Tracker/Smartwatch records remain Deleted. This document remains **INCOMPLETE** until a supported script-content scan and outstanding downstream probes are completed or explicitly scoped out.

### Downstream observations — 2026-12-01 (continued)

| Surface | Current evidence | Remaining gap |
|---|---|---|
| Devices CSV Export | [UI 5.0.0.1250] After Require restored On, search for synthetic DS1250 showed four Deleted Tracker/Smartwatch A/B rows. UTF-16 CSV had four matching names/statuses and the same A-present / B-empty Fixed Asset ID values. UI had 27 data columns; CSV had 26, omitting Battery, with other names/order matching. Whether Battery should export needs clarification; no defect verdict. | Require-Off export not measured; Excel, JSON, selected rows, Include Header and full field-by-field checks NOT PROBED. See `Reports\Device_Settings_Export_20261201.md`. |
| Reports > History | [UI 5.0.0.1250] Device Select picker search for synthetic TA, TB and WA each returned `No records found`; all were Deleted during this follow-up. | No A/B history observation; absence does not establish a requirement to exclude Deleted devices. |
| Action Alerts | [UI 5.0.0.1250] Search for DS1250 with All date selection returned 0 rows. | No associated synthetic alert; Alert Detail A/B NOT PROBED. |
| Map | [UI 5.0.0.1250] Map search was available, but searching synthetic Tracker TA yielded an unrelated place suggestion; no matching device result was established. | No synthetic location/history; map popup A/B NOT PROBED. |
| Bundle graph | The supported Chrome pageAssets inventory does not export JavaScript; read-only DOM evaluation cannot issue network requests. No local JS bundle found in workspace. | Selector scan NOT PROBED. Full impacted-area coverage remains unverified. |

No settings or records changed during this follow-up. The CSV copy is an isolated observation artifact; generated report is not a PASS of the whole export. Pack remains INCOMPLETE.

### Synthetic-location follow-up — 2026-12-01

- [UI 5.0.0.1250] QA initial Move On and Require On. Created Camera 23170 `AI_QA_TEST_DS_MAP_A` with synthetic Fixed Asset ID `AI_QA_TEST_DS_MAP_FA_A`, RTMP serial and synthetic latitude/longitude. The list showed Active and the ID; Device Overview > Device Map contained a Marker Icon. A marker click did not expose a readable Fixed Asset ID popup in the accessibility state.
- [UI 5.0.0.1250] Saved Require Off. Reopened Devices in a new session: A remained Active and retained its Fixed Asset ID. Created Camera 23171 `AI_QA_TEST_DS_MAP_B` under Off with blank Fixed Asset ID and synthetic coordinates; Next became enabled after required fields were entered and blurred, and Save completed.
- [UI 5.0.0.1250] Restored Require On and reopened Settings > General > Devices after visiting Customize: both Move and Require On. The list showed B Active with blank Fixed Asset ID. B Overview > Device Map also contained a Marker Icon; clicking it did not expose a readable popup in the accessibility state. These observations establish marker presence in Device Overview only, not Fixed Asset ID propagation to a map popup, global Map, or preservation of exact coordinates.
- [UI 5.0.0.1250] Reports > History > Device Select: searches for the pair prefix and each exact Camera A/B name returned `No records found` while the list showed the devices Active. No history records were created by saving the cameras; cause of picker exclusion is unconfirmed. No A/B report comparison is claimed.
- [UI 5.0.0.1250] Action Alerts with All date selection and search `AI_QA_TEST_DS_MAP` showed 0 rows. No alert was generated or notification sent; Alert Detail A/B remains NOT PROBED. Synthetic event/telemetry creation capable of generating an alert was not established through the UI.
- Cleanup: user explicitly chose to keep Cameras 23170 and 23171. They remain Active in QA with synthetic data. No other data modified except temporary Require Off -> On; audit history retained.
- Bundle capability retry: pageAssets listed 201 scripts; calling its documented `bundle` with one observed script asset ID returned `Asset bundle request included unsupported asset kinds`. No script content was obtained, selector graph remains NOT PROBED. This does not establish full impacted-area coverage.

The pack remains INCOMPLETE: global Map popup, Alert Detail, report content across A/B, script selector graph and associated full downstream reconciliation are not established. Synthetic cameras remain available for a later authorized follow-up.

### Camera Map and report follow-up — 2026-12-01

- [UI 5.0.0.1250] Camera 23171 (B, saved with blank Fixed Asset ID under Require Off) remained Active when viewed with Require On. Its Device Overview > Device Map marker opened a visible popup after the map finished rendering. The popup showed the synthetic camera name, a New York address and coordinates `40.713, -74.006`; it did not visibly show Fixed Asset ID. This supersedes the prior statement that no readable B popup was exposed.
- [UI 5.0.0.1250] Camera 23170 (A, with Fixed Asset ID) Device Map exposed a Marker Icon in accessibility state, but after selecting it the visible map remained centered on a different area with no readable marker popup in this attempt. Exact saved coordinates and A popup content remain NOT PROBED; do not infer that A and B behave alike.
- [UI 5.0.0.1250] Camera B row Quick Actions did not show a Reports submenu; it showed Move Device, Share Live Link, Tags, Deactivate and More Options. Camera A detail tabs were Overview, Setup and Collects; Collects showed `0` and `No collects`. These are observations for these synthetic Cameras only, not proof that no other report surface exists.
- Alert Detail A/B remains NOT PROBED: no associated synthetic alert or telemetry exists. History picker previously returned no matching camera names; no report contents were available to compare. Generating a real alert or notification was not attempted.
- Bundle selector scan remains NOT PROBED: the documented Chrome pageAssets bundle operation rejected an observed script asset as unsupported; no other enabled tool was found that exposes signed-in script bodies within the supported browser interface. No complete impacted-surface claim is made.
- No settings, records or roles changed in this follow-up. Both synthetic Cameras remain for the user-requested continued investigation. Pack remains INCOMPLETE.

### Knowledge-guided follow-up — 2026-12-01

The impacted-area map and `Manage_Devices_UI_Notes.md` identify the direct Fixed Asset ID surfaces as create/edit forms, Devices list and export, Naming Convention during Move, and the Targets dependency. Security Roles and Audit are adjacent; Map, Alert Detail and History remain open questions rather than established consumers. This is a coverage lead based on existing observations, not an exhaustive bundle scan.

- [UI 5.0.0.1250] Camera A 23170 Device Overview > Device Map: after waiting for the map to finish loading, clicking Marker Icon showed a popup with synthetic name `AI_QA_TEST_DS_MAP_A`, New York address and `40.7128, -74.006`; Fixed Asset ID was not visibly present. This supersedes the earlier A popup NOT PROBED statement. Camera B popup had the same visible fields and no Fixed Asset ID (prior follow-up). This comparison is for Device Overview maps with Require restored On, not an A/B toggle comparison of global Map.
- [UI 5.0.0.1250] Reports > Audit Logs > Record Management search for the two camera names returned Create Record and Assign to Project rows for both A and B. The Create Record row's Additional Information displayed `Model:` for each and no Fixed Asset ID. View Page rows also appeared. This is audit history, not movement History or Alert Detail.
- [UI 5.0.0.1250] Action Alerts More Actions showed Unfavorite and Date Range; Info Alerts showed no create control in the inspected toolbar. No safe UI path was established to generate an alert or device telemetry for the synthetic cameras; no notification was sent. Alert Detail and movement History comparison remain NOT PROBED.
- Bundle graph remains NOT PROBED: documented script export was rejected as unsupported in the previous attempt; no authorized supported content-access method was found. Do not infer exhaustive scope from the knowledge map. Existing active bugs 143331, 164111 and 164112 were New when re-read earlier on 2026-12-01.
- No data, role or setting changed in this follow-up. Cameras 23170 and 23171 remain as the user requested. The pack remains INCOMPLETE pending supported bundle scan and any evidence needed for Alert Detail or movement History.

### Naming and Spaces create follow-up — 2026-12-01

- [UI 5.0.0.1250] QA initial Naming: Rename Device When Moved On; parts Project/Subsite, Model, Not Used. Temporarily saved Part 3 Fixed Asset ID. Move without archive > Access for Camera 23170 (ID `AI_QA_TEST_DS_MAP_FA_A`) proposed `AI_QA_TEST_ROUTE_DEFAULTS_20261119_Camera_AI_QA_TEST_DS_MAP_FA_A`; Camera 23171 (blank ID) proposed `AI_QA_TEST_ROUTE_DEFAULTS_20261119_Camera`. Save was enabled in both; both Move dialogs were cancelled, so no actual Move occurred. Restored Part 3 Not Used; after reopening Naming, `Project/Subsite_Model` was shown.
- [UI 5.0.0.1250] Site `Blank Site 3` > Devices > New Smartphone: Require On, Device Name only left Next disabled; adding Fixed Asset ID enabled Next. Access listed Blank Subsite; selecting it and Save created 142397 `AI_QA_TEST_SITE_PROBE` with `AI_QA_TEST_SITE_FA`. While Require was Off, Site Devices still displayed the name and ID. The record was later verified in Manage and soft-deleted; status Deleted confirmed.
- [UI 5.0.0.1250] Team `00 Bi Team` > Devices > New Smartphone: same Next gating under Require On. Selecting the synthetic project and Save created 142392 `AI_QA_TEST_TEAM_PROBE` with `AI_QA_TEST_TEAM_FA`; Manage displayed the saved name and ID after Require was restored On. Soft-deleted and status Deleted confirmed. The Team list was not re-opened while Require was Off.
- [UI 5.0.0.1250] Project `AI_QA_TEST_ROUTE_DEFAULTS_20261119` > Devices > New Smartphone: same Next gating; Access had that project preselected and Save enabled. Saved 142379 `AI_QA_TEST_PROJECT_PROBE` with `AI_QA_TEST_PROJECT_FA`; Manage showed its name and ID after Require restored On. Soft-deleted and status Deleted confirmed. Project list was not re-opened while Require was Off.
- Require was saved On -> Off during the probe; execution was interrupted while Off. On continuation it was restored On and, after navigating away and reopening Devices, both Move and Require were confirmed On. No notifications sent. Naming Part 3 also re-read Not Used after reopening. Audit history remains.
- NOT PROBED: fresh Site/Team/Project creation under Require Off, each existing record reopened under Off and after On, and actual Move persistence. The three creation paths were only tested for Smartphone. Historical and bundle-coverage limitations remain; pack remains INCOMPLETE.

### Spaces create with Require Off — 2026-12-01

- [UI 5.0.0.1250] With Require Fixed Asset ID Off, Site > Devices created Smartphone 142494 `AI_QA_TEST_SITEOFF_1201`, assigned Blank Site 3 / Blank Subsite; Team > Devices created 142502 `AI_QA_TEST_TEAMOFF_1201`, assigned 00 Bi Team / `AI_QA_TEST_ROUTE_DEFAULTS_20261119`; Project > Devices created 142508 `AI_QA_TEST_PROJOFF_1201`, with the same project preselected. For each, Next was enabled with Device Name and a blank Fixed Asset ID, and Save completed. Lists showed each Active, assigned to its selected space, with blank Fixed Asset ID.
- [UI 5.0.0.1250] Reopened Device Overview > Device Details for all three under Off and after Require was saved On: Fixed Asset ID remained blank. Site and Team were re-opened under Off in a second temporary toggle cycle. This verifies the displayed persisted value, not behavior when saving other edits under On; edit validation remains NOT PROBED.
- Require was restored On after each cycle; after navigating away and returning to General > Devices, Require On and Allow device move without archiving On were re-read. The three synthetic Smartphones were bulk-deleted and each showed Deleted in Manage. Audit history remains. Cameras 23170/23171 remain as explicitly requested.
- Scope: Smartphone only; no actual Move, no notification, no edit Save, and no inference for other device types. Bundle selector graph and previously documented Alert Detail / history gaps remain open. This pack remains INCOMPLETE.

### Edit and actual Move follow-up — 2026-12-01

- [UI 5.0.0.1250] On QA shared, Require and Allow device move without archiving were initially On. Saved Require Off, reloaded, and created Smartphone 142521 `AI_QA_TEST_EDITMOVE_1201` with blank Fixed Asset ID in `AI_QA_TEST_ROUTE_DEFAULTS_20261119`. Restored Require On and reloaded General > Devices: both switches On.
- [UI 5.0.0.1250] Reopened 142521 > Device Details under Require On, changed Carrier to `AI_QA_TEST_CARRIER` while Fixed Asset ID was blank: UI displayed `Fixed Asset ID is required.` and Save was disabled. Entering `AI_QA_TEST_EDITMOVE_FA` enabled Save. Saved and reloaded: Carrier and Fixed Asset ID both retained the entered values. This is one Smartphone edit path, not a server-side bypass or whitespace test.
- [UI 5.0.0.1250] Move without archiving: from project `AI_QA_TEST_ROUTE_DEFAULTS_20261119` to Blank Site 3 / Blank Subsite. The suggested name was `Blank Subsite_Smartphone`; replaced it with `AI_QA_TEST_EDITMOVE_MOVED_1201` and saved. Manage list showed the same Device ID 142521, Active, destination, entered name, Fixed Asset ID and Carrier. Reopened Device Overview > Device Details and observed the destination and both saved values. The generated name was overridden, so generated-name persistence is NOT PROBED.
- [UI 5.0.0.1250] A second Move dialog back toward the synthetic project proposed `AI_QA_TEST_ROUTE_DEFAULTS_20261119_Smartphone`, but Save remained disabled at that point; the dialog was cancelled. The cause was not established. No second Move or archive was performed; do not infer a duplicate-name verdict.
- Cleanup: 142521 was soft-deleted and Manage confirmed Deleted. The temporary Require cycle was restored and re-read; audit history remains. No notification sent. Retained Cameras 23170/23171 were not modified.
- Remaining: Move while the saved Fixed Asset ID is blank, Move with archive and generated-name persistence, other device types, bundle selector graph, Alert Detail and history remain NOT PROBED. Pack remains INCOMPLETE.

### Continuation status — 2026-12-02

- [UI 5.0.0.1250] QA About re-read 5.0.0.1250. The 2026-12-01 `Spaces create with Require Off` and `Edit and actual Move follow-up` sections supersede the earlier follow-up statements that fresh Off creation, reopen in both states, Smartphone edit validation, and all actual Move persistence were unprobed. Scope of the actual Move remains one Smartphone without archive and with a populated Fixed Asset ID; the generated name was overridden.
- Azure DevOps live batch read for bugs 143331, 164111, and 164112 did not return during this continuation. Their last confirmed states in this pack are historical (New on 2026-12-01), not freshly verified. No new mutation or test was performed in this continuation. Re-check live bug states before further tests; do not reproduce the exact active-bug scenarios.
- Still NOT PROBED: actual Move with blank Fixed Asset ID, Move with archive and generated-name persistence, other in-scope device types, bundle selector graph, and Alert Detail/history propagation. Pack remains INCOMPLETE. The existing QA tab contained an unsaved Date & Time edit and was left untouched.

### Blank Fixed Asset ID and archive Move — 2026-12-02

- [UI 5.0.0.1250] Azure DevOps reconnected: 143331, 164111 and 164112 were New on 2026-12-02. Avoided 164112 duplicate-name scenario; before archive Move, list search found no `Blank Subsite_Smartphone` record.
- [UI 5.0.0.1250] QA initial Devices: Allow device move without archiving On, Require Fixed Asset ID On. Temporarily saved Require Off and created Smartphone 142545 `AI_QA_TEST_MOVEEMPTY_1202`, Fixed Asset ID blank, in `AI_QA_TEST_ROUTE_DEFAULTS_20261119`. Restored Require On and reloaded; both switches On.
- [UI 5.0.0.1250] With Require On and ID still blank, Move without archive to `AI_QA_TEST_DEVSET_DEST_20261126` saved the generated name `AI_QA_TEST_DEVSET_DEST_20261126_Smartphone`. Manage displayed same device 142545 Active at the destination with blank Fixed Asset ID. This establishes list persistence for this Smartphone.
- [UI 5.0.0.1250] At user request re-read settings before the next Move: Allow move without archive On, Require Fixed Asset ID On; Require Unique Device Names On, Rename Device When Moved On, name parts Project/Subsite, Model, Not Used, preview `Project/Subsite_Model`. These matched the previously recorded Move-related configuration; no unrelated setting was changed.
- [UI 5.0.0.1250] Move 142545 with archive to Blank Subsite, keeping generated name `Blank Subsite_Smartphone`: Save created archived record 142552 with the previous generated name and blank Fixed Asset ID. Original device 142545 appeared at Blank Site 3 / Blank Subsite with the generated name and blank ID, initially `Archiving in progress`, then Active after approximately one minute. The generated names and destination were checked in Manage; no conclusion about report/history propagation.
- Cleanup: 142545 and the new archived copy 142552 were deleted separately and each displayed Deleted in Manage. Require remains On as re-read after reload; Move remains On. No notifications sent; audit/history retained. Cameras 23170/23171 remain per prior user instruction.
- Limits: one Smartphone and one route; bundle scan and Alert Detail/history propagation remain NOT PROBED. Pack remains INCOMPLETE.

### Naming with Fixed Asset ID — actual Move A/B, 2026-12-02

- [UI 5.0.0.1250] QA original: Require Fixed Asset ID On, Move without archive On; Naming Rename On, Parts Project/Subsite, Model, Not Used. Require temporarily Off to create two Smartphones in `AI_QA_TEST_ROUTE_DEFAULTS_20261119`, then restored On. A 142565 had Fixed Asset ID `AI_QA_TEST_FA_A1202`; B 142566 had empty ID. Naming Part 3 temporarily saved as Fixed Asset ID.
- [UI 5.0.0.1250] Both were moved without archive to `AI_QA_TEST_DEVSET_DEST_20261126`, retaining the generated name. After navigation and reload, Manage showed original IDs, Active, destination, and: A `AI_QA_TEST_DEVSET_DEST_20261126_Smartphone_AI_QA_TEST_FA_A1202`, Fixed Asset ID retained; B `AI_QA_TEST_DEVSET_DEST_20261126_Smartphone`, Fixed Asset ID blank. Empty ID produced no extra trailing separator in this example. These observations are for Smartphone and this naming configuration, not all device types or Move with archive.
- Cleanup: 142565 and 142566 soft-deleted together, each verified Deleted. Naming Part 3 restored Not Used and re-read after reload; preview `Project/Subsite_Model`, Rename On. Require and Allow move without archive re-read On. Audit/history retained; no notifications. Existing Cameras 23170/23171 unchanged.
- Existing bugs 143331, 164111 and 164112 re-read New on 2026-12-02. Bundle graph, Alert Detail and movement History remain NOT PROBED; pack remains INCOMPLETE.

### Archived device and Device Log follow-up — 2026-12-02

- [UI 5.0.0.1250] Reused existing synthetic archived Smartphone 141132 `AI_QA_TEST_DEVSET_DEST_20261126_Smartphone - Archived 2026/11/26`. Manage list showed Status Archived and Fixed Asset ID `AI_QA_TEST_FAID_ON_1126`. Overview > Device Details displayed the same Fixed Asset ID in a disabled field. This verifies display and editability for this archived fixture; it does not prove the original archive operation or all device types.
- [UI 5.0.0.1250] On that archived device's Log, Active filter showed six rows. Archived the synthetic IP log `Queue: Sync to project AI_QA_TEST_DEVSET_DEST_20261126` (26-11-2026 3:41:42 AM); toast `Device log archived.`, Active list dropped to five. Status Archived filter showed that same row; its action menu offered Restore. Restore produced `Device log restored.`, Archived filter then had no results, and Active again showed the same row and six entries. No other log was changed. This is an individual log-entry Archive/Restore, distinct from archiving the device or Move with archive. Post-reload persistence of the restored row was not established because the list remained loading in this attempt.
- Existing ADO bugs 141229 and 141231 were read Closed on 2026-12-02; 164073 was New and bulk Move was avoided. No setting was changed, no notifications sent, and no new fixture created. The pre-existing archived device remains Archived and the touched log was restored to Active.
- Scope: one archived Smartphone with a populated Fixed Asset ID, one synthetic IP log. Blank ID in an archived device's detail, archive log A/B against setting states, bundle graph, Alert Detail and movement History remain unverified. Pack remains INCOMPLETE.

### Blank Archived ID and Device Log setting comparison — 2026-12-02

- [UI 5.0.0.1250] Read existing synthetic Camera 23155 `AI_QA_TEST_DEVSET_CAMRTMPS_20261126 - Archived 2026/11/26` under Require Fixed Asset ID On: Manage list displayed status Archived and blank Fixed Asset ID; Overview > Device Details showed an empty, disabled Fixed Asset ID field. This is a read-only observation for one Camera; the ID's state under Require Off was not reopened in this attempt.
- [UI 5.0.0.1250] Original Require On, Allow device move without archiving On. Saved Require Off and re-read Off. Created Smartphone 142617 `AI_QA_TEST_LOGAB_1202` with blank Fixed Asset ID in `AI_QA_TEST_ROUTE_DEFAULTS_20261119`. On Log, Active had three entries. Archived the synthetic IP sync log at 9:32:20 PM: toast `Device log archived.`, Active count 3 to 2; Archived filter showed that same entry. Restore gave `Device log restored.` and Archived filter returned no results. This is single log-entry Archive/Restore, not Move with archive.
- [UI 5.0.0.1250] Saved Require back On; the settings panel re-rendered with Require On and Allow device move without archiving On. Reopened device, but its Log and subsequent device list did not finish loading; Chrome tab interaction then timed out, even on reconnect. Therefore the On arm on the same log and post-reload verification are NOT PROBED. The previous follow-up's On observation concerns a different pre-existing archived Smartphone and log, not a controlled same-record A/B comparison.
- Cleanup INCOMPLETE: Smartphone 142617 was last observed Active, with the touched log restored while Off. The record still needs soft deletion and verification when Chrome responds; no deletion was attempted or confirmed. Require was observed On after Save but an independent reload/reopen was not completed. No notifications sent. Existing Camera 23155 remained unchanged. Live ADO reads: 141229 and 141231 Closed; 143331, 164073, 164111 and 164112 New on 2026-12-02.
- Remaining: verify Require after reopening; compare Archive/Restore of the same fixture under On if fixture still exists; verify restored log after reload, then clean up 142617; check archived blank ID under Off if needed. Bundle graph, Alert Detail and movement History remain unverified. Pack remains INCOMPLETE.

### Device Log A/B completion and cleanup — 2026-12-02

- [UI 5.0.0.1250] Reopened Settings > General > Devices: Require Fixed Asset ID On and Allow device move without archiving On. Smartphone 142617 `AI_QA_TEST_LOGAB_1202` remained Active with blank Fixed Asset ID.
- [UI 5.0.0.1250] On the same synthetic IP log `Queue: Sync to project AI_QA_TEST_ROUTE_DEFAULTS_20261119` at 9:32:20 PM used in the preceding Off probe, Active initially contained three rows. With Require On, Archive gave `Device log archived.`, Active count changed 3 to 2, and the same entry appeared under Archived. Reload reset the filter to Active and showed two rows; choosing Archived showed the same entry, establishing persisted Archived status.
- [UI 5.0.0.1250] Restored that entry: `Device log restored.` appeared and the Archived filter had no results. After reload, the default Active filter showed the same entry and three rows, establishing persisted Restore. For this one log and Smartphone, observed Archive/Restore behavior under Require On and Off was the same; no broader claim about all types, log operations or permission configurations.
- Cleanup: soft-deleted Smartphone 142617 and verified the Manage row with ID 142617 showed Deleted. The log was restored before device deletion. No settings were changed during this continuation and no notifications were sent. This supersedes the prior cleanup and On-arm pending notes. ADO 141229/141231 Closed and 164073/164111/164112 New were re-read 2026-12-02.
- Remaining pack gaps include archived blank-ID detail under Require Off, bundle graph, Alert Detail and movement History. Pack remains INCOMPLETE.

### Archived blank Fixed Asset ID with Require Off — 2026-12-02

- [UI 5.0.0.1250] Initial Settings > General > Devices: Require Fixed Asset ID On and Allow device move without archiving On. Saved Require Off and re-read Off. In Manage > Devices, existing synthetic Camera 23155 `AI_QA_TEST_DEVSET_CAMRTMPS_20261126 - Archived 2026/11/26` was Archived with blank Fixed Asset ID. Overview > Device Details showed an empty, disabled Fixed Asset ID field while Require Off.
- [UI 5.0.0.1250] Together with the prior On observation for the same Camera, the displayed ID remained blank and disabled in both settings states. This is a read-only comparison of one existing archived Camera; it does not establish behavior for every device type or mutation of archived data.
- Restored Require On; navigated away to Customize and reopened General > Devices: Require On and Allow move without archiving On. Camera 23155 was not modified; no fixture was created and no notifications were sent. Audit history of the temporary setting changes remains. ADO 141229 and 141231 Closed, 164111 New, re-read 2026-12-02. This supersedes the prior note that the Off detail check was unprobed.
- Other previously documented gaps, including bundle graph, Alert Detail and movement History, remain; pack remains INCOMPLETE.
# P-R9-01 — Blank Fixed Asset ID fixtures, 2026-12-02

QA build 5.0.0.1250, shared QA. With Require Fixed Asset ID Off, created Smartwatch 142691 (AI_QA_TEST_DEVSET_R9_WCH), Tracker 142692 (AI_QA_TEST_DEVSET_R9_TRK; Aventech), and RTMP Camera 23172 (AI_QA_TEST_DEVSET_R9_CAM) in AI_QA_TEST_ROUTE_DEFAULTS_20261119. All three appeared Active with blank Fixed Asset ID in Devices. After restoring Require On, each record was reopened and Device Details displayed an empty Fixed Asset ID. Allow device move without archiving was On before and after; Require was On before and after and its restored state was re-read after navigating away and back.

This is an observation of the current build, not a BA-approved design rule or a test-suite execution result. Reopening these three under Require Off was not checked in this round. Q-DEVSET-02 remains open as to the approved expected behavior. Fixtures remain in QA for the execution owner; see the Round 9 readiness document and test-data ledger.

# P-R12-01 — Spaces device action reconnaissance, 2026-12-02

QA shared, About build 5.0.0.1250. Through Manage > Subsites > Blank Subsite (18907), opened Devices. New Device offered Smartphone, Smartwatch, Tracker/LBS and Camera. Created Smartphone 142697 with ID AI_QA_TEST_FA_R12_SUB_01, Tracker 142699 (Aventech, synthetic IMEI 990000001202121) and Smartwatch 142700, all Active in Blank Subsite. Smartphone 142697 appeared in Site Blank Site 3 Devices, and opened from Subsite to Device Details with its ID shown. Access for all three Subsite creations preselected Blank Subsite. Created Smartphone 142698 in Project AI_QA_TEST_ROUTE_DEFAULTS_20261119 (27400), with Fixed Asset ID AI_QA_TEST_FA_R12_PROJ_01, observed Active in Project Devices; project was preselected in Access. All records retained for preparation.

For the observed Active Smartphone in Site and Subsite, and an Active Smartwatch in Team 00 Bi Team and Project 27400, Quick Actions listed Move Device and More Options > Archive, Merge, Delete. On Subsite Smartphone 142697, Move dialog opened with both archive and non-archive radios; it was cancelled. Subsite export menu offered CSV, Excel and JSON. These are observations of menu availability under the current account; no actual move, archive, merge, deletion, bulk action or file export was executed, and no access/permission equivalence is established. The session ended during an unsaved New Camera dialog; creation was not confirmed. Q-DEVSET-09 remains partial, not closed.


### P-R12-02 — Subsite Tracker Move dialog, 2026-12-02

[UI 5.0.0.1250] In Blank Subsite Devices, Tracker 142699 was Active with its synthetic Fixed Asset ID. Opening Move for that Tracker displayed both move-without-archive and archive options, with archive selected and an Archive Name and confirmation field; Next was disabled with confirmation empty. Cancelled the dialog. No move was executed. This confirms only the initial single-Tracker dialog, not bulk or post-save behavior. Q-DEVSET-09 remains partial.


### P-R13-01 — Subsite bulk Move dialog, 2026-12-02

[UI 5.0.0.1250] In Blank Subsite Devices, selected Active Smartphone 142697 and Tracker 142699; the selection toolbar showed 2 items. Move Device opened "Move 2 selected devices". The Archive step offered move without archiving and archive as part of the move; archive was selected initially, the confirmation field was empty, and Next was disabled. Selecting move without archive removed the confirmation field and enabled Next. Access then showed workspace QA web 360plus and an empty Subsite/Project destination, with Save disabled; no Device Name or Target field was visible. Cancelled without Save. This establishes dialog behavior for these two selected types only, not a completed move or archive, and Q-DEVSET-09 remains partial.

### CLAR-DEVSET-SPACE-20261202 — parity expectation

The QA lead instructed that cases applicable from Manage > Devices have the same Expected Results at Site, Subsite, Team and Project, with entry steps adjusted for each location. Apply this as a test-design clarification, not proof of execution or proof that an unsupported action exists. Preserve open questions, bug exclusions, fixtures and cleanup from the original Manage case. Any actual discrepancies found during execution must be recorded against this expected behavior.

### P-R14-01 — creation wizard observations, 2026-12-02

[UI 5.0.0.1250] Require Fixed Asset ID On, Allow device move without archiving On. In Blank Subsite Devices, New Camera (RTMP), New Smartwatch and New Tracker (Aventech) each had Next disabled after the other inputs used for this probe were populated with Fixed Asset ID blank; Next enabled after entering a synthetic ID. Access displayed Blank Subsite for all three. In Project AI_QA_TEST_ROUTE_DEFAULTS_20261119 Devices, New RTMP Camera showed the same blank/populated ID Next gating and Access displayed that Project. Each wizard was cancelled; no record was saved or created. On Project Smartwatch, only the blank-ID disabled state was observed before the user changed the requested scope. These observations do not establish saved-record behavior.

### CLAR-DEVSET-02-20261202 — blank Fixed Asset ID on reopen

The QA lead confirmed: with Require Fixed Asset ID Off, a device created with an empty Fixed Asset ID must continue to display an empty Fixed Asset ID after it is reopened. Applies to the relevant device types and space counterparts; this clarifies the expected value, not execution status or route availability. Q-DEVSET-02 is answered by clarification.

### CLAR-DEVSET-08-20261202 — CSV Device Type label

The QA lead confirmed that the expected Device Type spelling for Smartwatch rows in CSV is `Smartwatches`. Historical observed `Smartwatchs` on build 1240 is not the expected label; it is an observation requiring verification on the current build. This clarification supersedes earlier use of current site spelling as the expected result for this label.

### CLAR-DEVSET-01-20261202 — failed Settings Save

The QA lead confirmed that after a failed Save, the user remains on the current form, no error is displayed in the UI, and the previously saved value remains after reload. For a controlled failure where the request does not reach the server, apply these expectations; choose and document a safe failure method before execution. This clarification does not specify spinner, retry availability, or server behavior for an ambiguous response after commit.

### CLAR-DEVSET-03-20261202 — whitespace-only Fixed Asset ID

The QA lead confirmed that whitespace-only Fixed Asset ID is treated as empty and receives a required-field validation when Require is On. Bug 164111 was previously New; confirm its current state before execution and exclude the exact active-bug scenario if still active. The precise message wording was not specified.

### CLAR-DEVSET-07-20261202 — deleted Camera visibility

The QA lead confirmed that a deleted Camera disappears from the device list, including when viewing Deleted. Recoverability was not specified. Deletion of a Camera may be irreversible; use only an explicitly approved disposable fixture and obtain any required action-time confirmation.

### CLAR-DEVSET-06-20261202 — Move permission

The QA lead confirmed that Move is hidden when Device Actions > Move is No. The restricted account and role setup are separate prerequisites; this clarification does not establish observed behavior or authorize role changes.

### CLAR-DEVSET-05-20261202 — downstream Fixed Asset ID display

The QA lead clarified that Fixed Asset ID must not be displayed in Global Map device popups, Alert Detail Device Info, or Reports History, whether the device ID is populated or blank. This is the expected behavior; existing fixtures and the resulting UI observations still need to be prepared and verified separately.

### CLAR-DEVSET-011-20261202 — non-admin Settings visibility

The QA lead confirmed that a user not listed under Workspace Admin Configuration must not see the Settings button in the application navigation. A suitable restricted, user-signed-in session is still required to execute the case; no security-role changes are authorized by this clarification.

### P-R22-01 — Spaces device creation and edit entry routes, 2026-12-02

[UI 5.0.0.1250] Require Fixed Asset ID On; Allow device move without archiving On. Under Site `Blank Site 3`, New Smartwatch, New Tracker (Aventech) and New Camera (RTMP) each reached Access with valid synthetic form inputs. Selecting `Blank Subsite` enabled Save; every wizard was cancelled before Save. Under Team `00 Bi Team`, the same three device types reached Access; selecting `AI_QA_TEST_ROUTE_DEFAULTS_20261119` enabled Save; every wizard was cancelled. Under Project `AI_QA_TEST_ROUTE_DEFAULTS_20261119`, New Smartwatch and New Tracker reached Access with that Project displayed; both were cancelled. No synthetic device was created or saved by these probes.

[UI 5.0.0.1250] Opening Active Smartphone 142698 from Project Devices led to Device Overview > Device Details, with Fixed Asset ID shown as an editable field. Opening Active Smartphone 142697 from Blank Subsite Devices likewise showed an editable Fixed Asset ID. No value was changed or saved. Site 142697 and Team 142691 opened Device Overview > Device Details, but field content did not load during the observation; edit availability at those two entry points remains unconfirmed. Require Off was not probed in this round. These are route and control observations, not execution of the authored cases or proof of Save/reload behavior.

ADO read 2026-12-02: 141229 and 141231 Closed; 143331, 164073, 164111 and 164112 New. No matching known-bug scenario was executed.

### ADO-DEVSET-162659 — Target Name and Fixed Asset ID naming, 2026-12-02

ADO 162659 (Closed), configuration Rename Device When Moved enabled, Part 1 Target Name, Part 2 Fixed Asset ID, Part 3 Not Used, explicitly specifies `[Target Name]_[Fixed Asset ID]` after the destination Target is selected. ADO 161534 (Closed) is related. This gives an expected result for a selected Target with populated values, not for an absent Target; Q-DEVSET-04 remains open for the absent-target branch. The issue describes expected behavior, not a new execution result on QA 5.0.0.1250.

### P-R25-01 — Require Off Spaces routes and restore, 2026-12-02

[UI 5.0.0.1250] QA lead explicitly authorized switching shared Require Fixed Asset ID Off for these route checks, then restoring On. Initial Devices settings: Require On and Allow device move without archiving On. Saved Require Off and observed Off. In Site Blank Site 3, New Smartwatch, Tracker (Aventech), and Camera (RTMP) each allowed Next with Fixed Asset ID blank after other required probe inputs were supplied; Access listed Blank Subsite, selection enabled Save, and each wizard was cancelled. In Blank Subsite, New Smartphone, Smartwatch, Tracker (Aventech), and Camera (RTMP) allowed Next with blank ID; Access preselected Blank Subsite and offered Save; each wizard was cancelled. In Team 00 Bi Team, New Smartwatch, Tracker (Aventech), and Camera (RTMP) allowed Next with blank ID; selecting Project AI_QA_TEST_ROUTE_DEFAULTS_20261119 in Access enabled Save; each wizard was cancelled. In Project AI_QA_TEST_ROUTE_DEFAULTS_20261119, New Smartwatch, Tracker (Aventech), and Camera (RTMP) allowed Next with blank ID and Access preselected the Project; each wizard was cancelled. No device was created and no wizard Save was clicked.

[UI 5.0.0.1250] Under Require Off, Site and Subsite Devices opened Active Smartphone 142697; Project Devices opened Active Smartphone 142698; each Device Overview > Device Details displayed a settable Fixed Asset ID field. Team Devices opened Smartwatch 142691 and its Fixed Asset ID field was settable, but the Team edit case specifies a Smartphone, so that case remains unconfirmed for its fixture. No device field was edited or saved. These are observations of routes, fields and enabled controls only, not evidence that creation or edits persist after Save.

Restoration: saved Require On, navigated to Customize and back to General > Devices, and re-read Require On and Allow device move without archiving On. No notifications were sent. The temporary setting changes leave audit history. Last live ADO states recorded in P-R22-01; no matching active-bug scenario was executed during this read-only/cancel probe.

### P-R25-02 — final Site and Team edit routes, 2026-12-02

[UI 5.0.0.1250] With Require On, Site Blank Site 3 Devices opened Active Smartphone 142697, and Team 00 Bi Team Devices opened Active Smartphone 142698; each Device Overview > Device Details displayed a settable Fixed Asset ID field. With the QA lead's authorization, saved Require Off a second time for the remaining Team-specific check: Team Devices opened Active Smartphone 142698 and showed Fixed Asset ID settable. No device field was changed or saved. Saved Require On, navigated to Customize and back to General > Devices, and re-read Require On and Allow device move without archiving On. Team search was restored to its previous synthetic search value. Temporary setting changes leave audit history. These observations confirm route and editable control only, not actual Save/reload behavior.

### ADO-DEVSET-162659-C12589320 — Target absent historical observation, 2026-12-02

The 2026-10-06 comment on ADO 162659 states that on release 4.7.1, for a device not assigned to any Target, Move displayed only Fixed Asset ID. The same comment describes 4.7.1 behavior in the context of an issue and says a fix was made for R5.0 under 161534. It does not unambiguously approve the absent-Target expected result or establish behavior on QA build 5.0.0.1250. The specific QA state with destination Target set to None must not be equated automatically with the source device's prior assignment. Q-DEVSET-04 remains open pending a rule or direct approved clarification.

On build 5.0.0.1250 the shared Naming Convention was read only: Rename Device When Moved On; Part 1 Project/Subsite; Part 2 Model; Part 3 Not Used; Require Unique Device Names On. This is not the Target Name + Fixed Asset ID configuration needed for the probe. Existing synthetic Smartphone 142697 was visible in Blank Subsite with a populated Fixed Asset ID; no device or shared setting was modified.

### P-R28-01 / CLAR-DEVSET-04-20261202 — Move naming with destination Target None

[UI 5.0.0.1250] With QA lead authorization, recorded existing shared Naming Convention: Require Unique Device Names On, Rename Device When Moved On, Default Name Parts `Project/Subsite`, `Model`, `Not Used`; Require Unique Map Element Names Off. Temporarily saved Parts `Target Singular`, `Fixed Asset ID`, `Not Used`; the UI displayed `Target Singular_Fixed Asset ID`.

Opened existing synthetic Active Smartphone 142697 `AI_QA_TEST_DEVSET_R12_SUB_01`, Fixed Asset ID `AI_QA_TEST_FA_R12_SUB_01`, from Blank Subsite. Chose Move without archiving; at Access selected destination Project `AI_QA_TEST_ROUTE_DEFAULTS_20261119`. Target Singular showed `None` and proposed Device Name was exactly `AI_QA_TEST_FA_R12_SUB_01` (Fixed Asset ID only, with no additional separator for the missing Target Name). The dialog was cancelled; no Move Save occurred. Observation covers one Smartphone, selected Project, populated Fixed Asset ID and destination Target None; it does not prove behavior after Save, another device type, or a transition from a previously selected Target.

The QA lead explicitly instructed using the observed site behavior as Expected for these five cases (conversation, 2026-12-02); thus Q-DEVSET-04 is answered for this scoped scenario. The selected-Target expectation remains separately based on ADO 162659. Restored and saved `Project/Subsite`, `Model`, `Not Used`; navigated to Customize and back to General > Naming Convention and re-read the restored parts, Rename Device When Moved On, Require Unique Device Names On and Require Unique Map Element Names Off. No device was modified. Both temporary setting saves leave audit history.

### P-R32-01 — selected row and Export control, 2026-12-02

[UI 5.0.0.1250] In Manage > Devices, filtered existing synthetic R12 Subsite records to three rows (Smartphone, Smartwatch, Tracker). Before selection the Export control was present. Selected the Smartwatch; the toolbar showed one selected item and Export was no longer present. The selected-items More Actions menu also did not contain Export. No CSV was downloaded, so no file contents were checked. Deselected the row and saw Export return; cleared the temporary search, returning it to its original empty value. No device data or shared setting was changed. This is an observation in Manage, not an approved product requirement or proof of behavior in the four other entry points; Q-DEVSET-R31-EXPORT remains open.

### P-R32-02 — selected Target expected name, 2026-12-02

ADO 162659 (Closed, checked 2026-12-02) states the expected name `[Target Name]_[Fixed Asset ID]`, with steps to complete Move and review the resulting name. ADO 139875 (Closed) states that the Target ID naming component is derived from the Target Name and name parts use an underscore. These provide the intended persisted name when a Target and Fixed Asset ID are populated. No Move was executed during Round 32. The separate Target None saved-name question remains open: P-R28-01 and the lead clarification cover preview only.

### CLAR-DEVSET-R32-20261202 — QA lead answers

The QA lead confirmed on 2026-12-02: (1) Export should be hidden while any device is selected; apply the same Expected to Manage and its Site/Subsite/Team/Project counterparts. (2) After a Move with destination Target None and reload, the name should retain the Naming Convention preview; in the P-R28-01 configuration this is the Fixed Asset ID alone. (3) A user without Workspace Admin Configuration who opens Settings directly should be redirected to User Profile. These are confirmed Expected Results, not claims that the saved-Move, restricted-user, or four location-specific scenarios were executed in Round 32.

### CLAR-DEVSET-R34-MERGE — user-designated source fixture

On 2026-12-02 the QA lead identified their own `Vu CP00 iPhone 16 Pro` (device 140806) as the data source for the Merge cases. Historical B74/B75 document a 2026-11-27 Merge and reverse Merge using this device, including residual destination history transferred back to it. The historical 805 Logs and one Collect are not current counts. This designation does not prove present visibility in any specific space, current data contents, a clean destination, or a lossless reversal. Browser connectivity was unavailable during Round 34, so no current UI state or build was checked and no Merge was executed. Obtain a current baseline of both records, a dedicated owned destination and a safe owner-approved recovery plan before a case can be executed.

### P-R35-MERGE — current source data observation

On 2026-12-02, read-only Chrome inspection of device 140806 on build 5.0.0.1250 showed 3 Collects. The Log list showed 1,051 entries with Status Active selected, then 1,056 shortly afterward; live IP and Ping entries were arriving. This is a filtered, changing count, not an inventory of archived logs or a complete record-identity baseline. Destination readiness, source visibility within each entry scope and a baseline-specific recovery plan remain unverified. B75 shows that reverse Merge can bring destination history back into the source; no lossless restoration is established. No Merge or data modification was performed during this observation.

### P-R37-DASH-MOVE — Dashboard Device Tracker entry point

- **Source:** user-provided Dashboard screenshot and read-only Chrome probe on 2026-12-02, QA workspace, build 5.0.0.1250 (Avatar > About), account shown as Vu Nguyen Testing' User 23. Dashboard `Vu Dashboard 1223`, Device Tracker map widget displaying user-designated `Vu CP00 iPhone 16 Pro` (140806). No layout measurement was made.
- **Entry:** the Device Tracker map widget's **Actions Menu** contains **Move Device**. The adjacent device controls widget has a separate **Quick Actions** menu; in this observation that menu included Manage Device and map actions, not a direct Move Device entry. This is limited to the observed widget configuration and account.
- **Dialog:** Move Device opened `Move Vu CP00 iPhone 16 Pro`, with `Archive` and `Access` steps. Archive initially showed both `Move the device without archiving` (unselected) and `Archive the device as part of the move process` (selected), plus Archive Name and confirmation; Next was disabled. Selecting the non-archive radio removed Archive Name and confirmation and enabled Next. Next opened Access: the Subsite/Project field was empty, Device Name showed `Smartphone`, and Save was disabled. Cancel closed the dialog; no device was moved, setting changed, or data saved.
- **Setting condition:** a subsequent read of Settings > General > Devices remained on its loading indicator through a retry. The current persisted switch state was therefore **not independently verified in this probe**. The screenshot shared earlier shows both switches On but does not establish their state at the exact dialog observation. Do not label this an On-state pass or infer Off-state behavior.
- **Open coverage / candidates:** (1) With Move setting On, verify this widget exposes both options, and run both actual Move variants with owned synthetic fixtures and baseline/restore plan. (2) With Move setting Off, verify the non-archive option is unavailable from this same widget, then complete an archive Move using safe synthetic data; verify source and destination after reload and restore settings. (3) Compare widget state after reload, permissions and device type only where relevant to the shared setting. Off, saved Move, post-Move widget state and restricted-role behavior remain **NOT PROBED**. Exact fixture setup, applicable permissions and expected post-Move widget reference require confirmation before executing. These are candidates, not executed test cases.
- **Scope:** Dashboard Device Tracker is an additional impacted surface, not evidence that every Move entry point has been inventoried. Earlier U7/B10/B16 observations from other entry points do not by themselves establish widget parity.

### P-R38-DASH-OFF — Device Tracker with Move switch Off

On 2026-12-02, QA build 5.0.0.1250 (Avatar > About), account Vu Nguyen Testing' User 23. The initial persisted values were Move On and Require Fixed Asset ID On. Saved Move Off and re-read Off / On. Opened a fresh `Vu Dashboard 1223` tab, then Device Tracker map widget > Actions Menu > Move Device for `Vu CP00 iPhone 16 Pro` (140806). The Archive step showed `Archive the device as part of the move process`, Archive Name and the prompt to type `Archive`; no `Move the device without archiving` choice or radio group was visible and Next was disabled while confirmation was blank. Typing `Archive` enabled Next. Access opened with workspace QA web 360plus, a preselected project, Target None, a generated Device Name and enabled Save. Clicked Cancel; **no Move or Archive was saved**. Restored Move On by Save, reloaded Settings and re-read both switches On. This is a dialog observation for this account/device/widget, not a completed Move test. ADO 141081 and 141138 were read live as Closed on 2026-12-02; 141081 had no comments. This does not establish coverage of restricted roles, other widgets or all entry points.

Candidates: widget dialog On with both options (R4; widget-specific On still unverified); widget dialog Off forced Archive (R4 and P-R38-DASH-OFF); actual non-archive Move with On and actual archive Moves with On and Off using newly prepared owned synthetic devices and destination, baseline, reload checks and restoration. Saved Move, post-Move widget behavior and restricted-role behavior remain NOT PROBED. An observed enabled Save on the real iPhone is not permission to submit it.

### CLAR-DEVSET-R39-MAP — four device types and Map entry point

On 2026-12-02 the user identified Map > Camera / Smartphone / Smartwatch / Tracker > Manage Device > Access as another entry to Move and requested coverage of all four types. This is user-reported route information, not a completed UI probe or proof that every device is visible and operable in Map and Dashboard. Apply the existing Move setting requirements R1/R4/R6 to each applicable type; verify real UI route, supported device configuration, role, fixture and workspace before executing. If a type cannot be selected or the widget cannot bind it, mark BLOCKED or NOT TESTED with evidence; do not force parity or invent expected widget state. A full selector/entry-point inventory has not been completed. No setting, device or dashboard was modified in this authoring round.

### P-R40-MAP-PARTIAL — Chrome interrupted during Map probe

On 2026-12-02, QA build 5.0.0.1250 (Avatar > About), the existing user-prepared Map displayed selected device categories including Camera, Smartwatch and Tracker, and a Smartphone category in a different project. Expanding Cameras showed `Vu Camera RTMP` among the visible list and its jump control was used; that action alone did not establish the marker identity. A Map marker opened a popup titled `Vu Apple Watch 05/09/2023`; its menu contained `Manage Device`. Attempting to open Manage Device was interrupted by loss of Chrome control; the destination, Access card and Move dialog were not observed. The test stopped without changing a setting or submitting a Move. The Map viewport and expanded Camera tree were changed during navigation; their original state was not restored because control was lost. Camera, Smartphone and Tracker routes and Smartwatch Access/Move remain NOT PROBED; actual device type, ownership and fixture suitability for a later destructive run must be independently verified. Do not treat the partial popup as successful execution of TC-DEVSET-715–719. P-R40 does not replace the prior requirement or confirm switch On/Off behavior.

### P-R41-MAP-DASH — entry-point continuation, 2026-12-02

QA build 5.0.0.1250 (Avatar > About), account Vu Nguyen Testing' User 23. In Map, the tree for 00 Vu Project 06/25/2024 exposed Camera, Smartphone, Smartwatch and Tracker categories. A marker popup identified `Vu CP00 iPhone 16 Pro`: popup menu > Manage Device opened its Overview. The first Actions Menu beside its project offered Move; Move opened Archive with both without-archive and archive options, archive selected. Selecting without-archive and Next reached Access, showing QA workspace, Target None, generated device name and enabled Save. Cancelled without saving. This establishes the route for that smartphone only. The camera jump targeted an area with overlapping markers; the popup identified the smartphone, so camera identity and route were not established. The temporarily checked camera filter was unchecked before leaving Map.

In `Vu Dashboard 1223`, Device Tracker Actions Menu > Move Device for the same smartphone opened Archive with both options, archive selected, and Next disabled with confirmation blank. Cancelled without saving. A subsequent Settings > General > Devices read showed Allow device move without archiving On and Require Fixed Asset ID On; those values were read after, not concurrently with, the dialogs. No settings or device data were saved, no move or archive occurred. Map viewport/tree navigation changed; full original viewport restoration was not verified.

Live ADO batch retrieval for 143331, 164111, 164112, 141081 and 141138 timed out; current states were not reverified. Read-only dialog observations do not constitute case PASS or establish saved Move outcomes. Camera, Smartwatch and Tracker Map and Dashboard Move routes, all device types under Off, actual Move results, and restricted-role behavior remain NOT PROBED in this continuation. Earlier P-R38 Off observation retains its own scope and timestamp.

### P-R42 — actual non-archive Move and restoration, 2026-12-02

QA build 5.0.0.1250; Allow device move without archiving and Require Fixed Asset ID observed On. Auto-review rejected saving a Move of pre-existing smartphone 140806; its prepared dialog was cancelled and it was not moved. Created synthetic Tracker 142772 `AI_QA_TEST_DEVSET_MOVE_1202`, Fixed Asset ID `AI_QA_TEST_MOVE_1202`, Iridium Extreme, in `AI_QA_TEST_ROUTE_DEFAULTS_20261119`; list showed Active. Map tree exposed the tracker, but selecting it and Jump did not reveal an identifiable marker/location; no Map Move was executed. Using Manage > Devices > Quick Actions > Move Device, selected without archiving, moved it to Blank Subsite while preserving its name; the list showed Active in Blank Site 3 / Blank Subsite. Moved it without archiving back to the original project and preserved its name; after page reload list showed the same ID Active in 00 Bi Team / original project with Fixed Asset ID and model retained. Soft-deleted this run's tracker; list showed ID 142772 Deleted in the original project. No archive or notifications. This confirms actual round-trip through Manage for this tracker, not Map/Dashboard Move, other types, restricted roles, or archive. Live ADO 164112 was New; its archive/duplicate-name scenario was not executed. Map filter was unchecked after the probe; viewport/tree state not fully restored. Manage search was changed for this probe; prior search text was redacted and could not be restored.

### P-R43 — authorized iPhone Move and restoration, 2026-12-02

The user specifically authorized moving `Vu CP00 iPhone 16 Pro` (140806) to the test project and back with its original name. Build 5.0.0.1250; 164112 was New, and its archive/duplicate-name scenario was not exercised. Baseline Manage list: Active, name `Vu CP00 iPhone 16 Pro`, Fixed Asset ID 12312, Target None, team `00 Vu Team 02/03/23`, project `00 Vu Project 06/25/2024`.

From `Vu Dashboard 1223` Device Tracker > Actions Menu > Move Device, chose without archiving and saved to `AI_QA_TEST_ROUTE_DEFAULTS_20261119`, explicitly preserving the original name. Manage list showed ID 140806 Active in the destination, name and Fixed Asset ID retained. From Manage > Devices > Quick Actions > Move Device, selected without archiving and saved to `00 Vu Project 06/25/2024`, again preserving the name. After reload, Manage list showed the same ID Active in original team/project, same name, Fixed Asset ID 12312 and Target None. Reopened the dashboard: both device widgets displayed the original name. No archive or notification was sent. This verifies a single Dashboard-origin non-archive round trip for this smartphone; Map-origin actual Move, other types and archive remain untested. Audit history from both Moves remains.

### P-R44 — authorized actual Move from Map and return, 2026-12-02

Build 5.0.0.1250; account Vu Nguyen Testing' User 23. User explicitly authorized this specific round trip. Baseline Manage: device 140806 `Vu CP00 iPhone 16 Pro`, Active, Fixed Asset ID 12312, Target None, team `00 Vu Team 02/03/23`, project `00 Vu Project 06/25/2024`. Live 164112 remained New; its archive/duplicate-name scenario was excluded.

On Map, clicked the marker and confirmed popup heading `Vu CP00 iPhone 16 Pro`; popup > Manage Device opened its Overview. Project Actions Menu > Move, without archiving, saved to `AI_QA_TEST_ROUTE_DEFAULTS_20261119` with original name. The still-open Overview then displayed that destination project. From its project Actions Menu > Move, again without archive, selected original `00 Vu Project 06/25/2024`, Target None and original device name, and saved. Overview displayed the original project. Manage list confirmed ID 140806, Active, same name, Fixed Asset ID, Target None, original team and project, both before and after page reload. No archive or notifications; two Move operations leave audit history. This covers only the observed smartphone and Map-origin route with Move without archive enabled; other types, archive and Off remain untested in this run.

### P-R45 — Map Smartwatch round trip, 2026-12-02

Build 5.0.0.1250. User authorized Camera, Smartwatch and Tracker actual Map Move and restoration. Identified marker `Vu Apple Watch 05/09/2023`, device 85985; baseline Active, Target None, team `00 Vu Team 02/03/23`, project `00 Vu Web Plus Project 02/03/23 &`; Overview also showed shared `Na project 1`. Map popup > Manage Device > project Actions Menu > Move without archiving saved to `AI_QA_TEST_ROUTE_DEFAULTS_20261119` while preserving name. Overview showed destination and retained Na project 1. Repeated Move without archiving back to original project, Target None and original name; Overview showed original project and Na project 1. Manage list after reload confirmed same ID, name, Active and original team/project. No archive or notification. Camera Go 16835 and Tracker PR500 were designated by user but not moved; Chrome connection became unavailable before their execution. Camera Go baseline: Active in original `00 Vu Web Plus Project 02/03/23 &`; Map marker had not yet been opened. Tracker baseline not yet verified. Two Moves leave audit history. Remaining work: reconnect Chrome, identify tracker uniquely, perform Camera and Tracker round trips, verify after reload and record outcomes.

### P-R46 — Camera and Tracker round trips, 2026-12-02

QA build 5.0.0.1250. User authorized the named devices to move to `AI_QA_TEST_ROUTE_DEFAULTS_20261119` and return with their names preserved. ADO batch for 143331, 164111, 164112, 141081 and 141138 timed out; current states were not reverified. Map showed Camera Go and Tracker PR500 in the original project tree. Camera Go marker popup was identified; its Map Manage Device opened an overview dialog, but the move was performed from the separately opened Manage device overview. Camera 16835 moved without archive to the destination and back to `00 Vu Web Plus Project 02/03/23 &`; after reload Manage showed the same ID, name, Active and original team/project. Tracker PR500 88341 (not Tracker PR500 ss), Active, Target None, Innova PR500/510, was opened from its Map marker > Manage Device. Moved without archive to the destination, confirmed Overview destination, then moved without archive back to the original project with Target None and original name. After reload Manage showed same ID, name, Active, original team/project and model. Four moves leave audit history. No notification was sent. Map Smartwatches selection was restored after marker inspection. Camera Map-origin Move was not demonstrated: its actual moves were from Manage overview.

### P-R47 — Camera Map window round trip, 2026-12-02

QA build 5.0.0.1250. ADO 164112 was New; its archive/duplicate-name scenario was not exercised. Camera Go 16835 baseline was Active in `00 Vu Web Plus Project 02/03/23 &`. From its Map marker, Manage Device opened the Camera Go dialog; Access > Actions Menu > Move without archiving saved the original name to `AI_QA_TEST_ROUTE_DEFAULTS_20261119`. The same Map dialog displayed the destination. Repeated the move without archiving inside that dialog to the original project, preserving `Camera Go`; Access displayed the original project. After reloading Manage > Devices, ID 16835 was Active with the same name and original team/project. Two moves leave audit history; no notification sent.

### P-R48 — Map Move Off dialogs, 2026-12-02

QA build 5.0.0.1250, account Vu Nguyen Testing' User 23. Live ADO 141081 and 141138 were Closed. Initial Devices settings: Allow device move without archiving On; Require Fixed Asset ID On. Saved Move Off and re-read Off/On. In Map, opened each named marker > Manage Device > original project Actions Menu > Move: Camera Go 16835, Vu Apple Watch 05/09/2023 85985, Tracker PR500 88341, and Vu CP00 iPhone 16 Pro 140806. Each Archive step showed only `Archive the device as part of the move process`, Archive Name and confirmation field; no non-archive option was visible, and Next was disabled while confirmation was empty. Entering `Archive` enabled Next; each Access step opened with the QA workspace, current project, generated device name, and enabled Save; Target None was shown for the three non-camera types. Cancelled all four at Access, with no Move or archive saved. Restored Move On, reloaded General, reopened Devices and verified Move On and Require On. Two setting Saves leave audit history. Map viewport and expanded tree changed; no filter selection changed. No notification sent.

Next session: Map actual archive Move under On and Off remains untested for these four types; Dashboard Camera/Smartwatch/Tracker Move route and saved outcomes remain untested, as do Dashboard archive Move under On/Off. Restricted user behavior remains untested. Before any archive Move, prepare owned synthetic fixtures and verify source/destination and recovery plan; this dialog-only run does not authorize actual Move or archive. Broader in-scope gaps include Targets Off dependency, restricted Settings access, relevant Require On/Off create/edit combinations and failed Save; REST API remains separate from the UI scope. Recheck build, settings and applicable ADO bug states before further testing.

### P-R49 — Map archive Move, Camera On/Off, 2026-12-02

QA build 5.0.0.1250; initial Move On and Require Fixed Asset ID On. ADO 141081 and 141138 Closed; 164073 and 164112 New. Avoided the known bulk-archive and duplicate-name scenarios. Created Camera 23214 `AI_QA_TEST_MAPARCH_CAM_1202`, Fixed Asset ID same as initial name, with synthetic location, in `AI_QA_TEST_ROUTE_DEFAULTS_20261119`. From Map marker > Manage Device > Access > Move, with Move On selected Archive and saved to `AI_QA_TEST_DEVSET_DEST_20261126` as `AI_QA_TEST_MAPARCH_CAM_ON_1202`. Manage list after reload showed Active ID 23214 at destination and Archived ID 23215 under the source, both retaining the Fixed Asset ID. Saved Move Off and confirmed Off/Require On. From the destination Camera marker > Manage Device > Move, archive was the only path; saved back to the source as `AI_QA_TEST_MAPARCH_CAM_OFF_1202`. Manage list later showed Active ID 23214 at source and Archived ID 23216 at destination, with the prior archive ID 23215 still at source; Fixed Asset ID remained present. Move On and Require On were restored and verified after reload. No notifications sent. Two settings saves and two Move operations leave audit history.

Tracker 142830 `AI_QA_TEST_MAPARCH_TRK_1202` was created in source, but had no location; Map tree and Jump exposed no identifiable marker. Map Create Device Locations offered only new Emitter and Receiver. New Smartphone and Smartwatch Details forms had no location field; no safe telemetry setup was established. Tracker 142830 was soft-deleted, verified Deleted. Camera active 23214 Delete was submitted; afterward it was absent from the searched list, but Deleted status was not independently confirmed. Archived Camera copies 23215 and 23216 remain as test history. No actual archive Move was performed for Smartphone, Smartwatch or Tracker.

### CLAR-DEVSET-R49 — Expected across device types

On 2026-12-02 the QA lead directed applying the Camera archive-Move Expected to Smartphone, Smartwatch and Tracker. For each applicable type: when Move is On the dialog offers archive and non-archive; when Off only archive is available; completing the archive Move should leave an Active device in the chosen destination and an Archived record in the source, with the chosen name and relevant Fixed Asset ID retained. Verify the two records and their actual identities after reload. This is an agreed Expected for case authoring, not evidence that the other types were executed; their six saved-Move combinations remain NOT TESTED. Do not infer an identity swap from the Camera observation: in this run the original ID remained Active while separate archived IDs were created.

Next session: recheck build, setting and related bug states; establish safe test-only Smartphone, Smartwatch and Tracker fixtures with visible Map locations and an approved recovery plan. Then run the six remaining saved archive Moves, one at a time, under On and Off, confirm destination Active/source Archived after reload, and restore settings. If no safe location/telemetry mechanism exists, retain NOT TESTED and identify the dependency. The prior R48 verified dialogs for all four under Off, not saved archive outcomes. Dashboard other types, archive outcomes, and restricted-role checks remain outside this run.

### P-R50 — Project Dashboard map route sample, 2026-12-02

QA 5.0.0.1250, account Vu Nguyen Testing' User 23. From project 00 Vu Project 06/25/2024 > Dashboards, opened Vu Dashboard Fullscreen and Vu Dashboard 1223 Split Screen. In each main map: cluster > smartphone marker Vu CP00 iPhone 16 Pro > popup menu > Manage Device > Overview > project Actions Menu > Move opened the Move dialog. Each showed both “Move the device without archiving” and “Archive the device as part of the move process”; Archive selected, Next disabled with confirmation empty. Cancelled each; no Move, device or settings save. The Move switch state was not independently read at the time: these are dialog observations, not a verified On or Off result. User instructed sampling one device type per surface and applying the expectation to the others; application to Camera, Smartwatch, and Tracker is a QA-lead-directed expectation, not executed evidence. No saved Move or archive was performed.

Project Overview Live Map: the same smartphone marker and popup menu with Manage Device were observed, but no device window appeared after two attempts, so the Move route remains incomplete and NOT TESTED. Project Controller: map and list opened, but no identifiable device was found during this probe. Global Dashboard Fullscreen and Split Screen Move entry points were not completed in this run; global Split Screen map and a smartphone marker in the separate device widget were seen, not its main map Move route. No defect conclusion. Map zoom, viewport and list state changed; full original restoration not verified. ADO batch 141081, 141138, 164073, 164112 timed out; current states unverified. This read-only dialog probe did not test bug scenarios.

### P-R51 — Four remaining map routes, 2026-12-02

QA 5.0.0.1250 (Avatar > About); account Vu Nguyen Testing' User 23. ADO 141081 and 141138 Closed, 164073 and 164112 New; duplicate-name and bulk-archive scenarios were not exercised.

Project Controller: Quick Filter Smartphones was already selected when this run began. Marker for smartphone Vu Collect iPhone 16 Pro > popup menu > Manage Device opened a device window; Overview > source project Actions Menu > Move opened Archive. Dashboard Fullscreen: Quick Filter > Smartphones, marker for Vu CP00 iPhone 16 Pro > popup menu > Manage Device > Overview > source project Actions Menu > Move opened Archive. Dashboard Split Screen: Quick Filter selected Devices including Smartphones; the same marker and route opened Archive. In each dialog, the two move options appeared, Archive was selected and Next disabled while confirmation was empty. Cancelled without saving. The two dashboard filters began at Filter (0), and were restored to Filter (0). Controller's pre-existing Smartphones filter was left as found.

Project Overview Live Map: marker for Vu CP00 iPhone 16 Pro > popup menu > Manage Device opened the device Overview in a new Chrome tab (earlier P-R50 incorrectly interpreted the new tab as failure); source project Actions Menu > Move opened Archive with both options, Archive selected and Next disabled. Cancelled and closed new tabs. This supersedes the incomplete Live Map observation in P-R50. No settings or device data saved; no device moved. Zoom, map viewport and dashboard search changed; full original viewport/search restoration was not verified.

The shared Devices switches were read after the four probes: Allow device move without archiving On and Require Fixed Asset ID On. They were not read concurrently with each dialog; Off was not probed in this run and no switch was changed. These are read-only observations, not saved Move or archive outcomes. Per user's 2026-12-02 instruction, apply sampled expectations to Camera, Smartwatch and Tracker as expected case design; those types are NOT TESTED in these four routes. Prior P-R49/CLAR-DEVSET-R49 supplies intended On/Off and saved archive expected. User directed Quick Filter > Smartphones when no device is visible. Test-owned map-visible fixtures and recovery plan remain prerequisites for executing saved moves.

### P-R52 — Camera route probe, partial, 2026-12-02

QA build 5.0.0.1250; Dashboard Split Screen `Vu Dashboard 1223` for project `00 Vu Project 06/25/2024`. Quick Filters > Devices > Cameras listed seven cameras. Jump to `Camera RTMP Vu` and `Vu Camera RTMP` did not visibly move the map to an identifiable marker during this probe; no Camera popup or Move control was reached. This does not establish that the cameras have no location or that the route is defective. Filter restored from Cameras to the initial Filter (0); map viewport and filter tree expansion were not restored or verified. No device or settings were saved. Six Camera routes remain unverified; Q-R40-01 remains open. A map-visible Camera for the relevant project is needed to continue.

### P-R53 and CLAR-DEVSET-R53 — Map entry navigation and Camera route, 2026-12-02

Build 5.0.0.1250 (Avatar > About). The following screen-entry navigation was observed in the signed-in QA UI: global Dashboards > Vu Dashboard Fullscreen opens its fullscreen map; global Dashboards > Vu Dashboard 1223 opens its split-screen map; Manage > Project Plural Singu > 00 Vu Project 06/25/2024 opens Overview with Live Map; Controller opens its map; project Dashboards > Vu Dashboard Fullscreen opens the fullscreen map; project Dashboards > Vu Dashboard 1223 opens the split-screen map. No Camera marker or Move action was opened on these six map surfaces in this run. Main Map Camera Go Jump was attempted, but the popup opened was an Apple Watch, not Camera; no Camera route was freshly verified. Map viewport and filter-tree expansion changed; full restoration not verified. No settings or product records saved.

User directed using the Main Map Camera probe as the expected Camera route for the six map cases, with only screen-entry navigation probed at the other surfaces. P-R47 documents the previously observed Camera marker > popup menu > Manage Device > Access > source project Actions Menu > Move and a saved non-archive round trip; P-R48/P-R49 document dialog and archive behavior. Apply that route as a user-directed expected test design, not a direct six-surface Camera observation. When executing, if the marker or expected control is unavailable, record the observed state and stop safely; do not claim these cases were run. Q-R40-02 fixture and recovery and Q-R40-03 archive association remain open.

### P-R48-READONLY — current settings and Manage menu

On 2026-12-03, Chrome QA workspace, account Vu Nguyen Testing' User 23, Avatar > About showed build 5.0.0.1250. Settings > General > Devices showed Require Fixed Asset ID On and Allow device move without archiving On. Manage > Devices > New Device showed Camera, Smartphone, Smartwatch and Tracker / LBS (also Emitter and Receiver, outside this request). Menu closed without saving; no switch or record changed. This verifies menu availability for this account only; it does not verify Off or persistence, each space route, or all product entry points. Earlier CLAR-DEVSET-SPACE-20261202 is an expected parity direction, not evidence of route availability or BA approval of unexplained behavior.

### P-R49-OBS — targeted Fixed Asset ID probes, 2026-12-03

QA Chrome, build 5.0.0.1250, account Vu Nguyen Testing' User 23. Initial Require On / Move On. Saved Require Off, reload confirmed Off / On. Created Smartphone AI_QA_TEST_R49_PHONE_1203 (142841) via Manage with ID AI_QA_TEST_R49_FA_1203 in AI_QA_TEST_ROUTE_DEFAULTS_20261119: Next and Save enabled, list Active with original ID, Device Details showed original ID. Edited ID to AI_QA_TEST_R49_FA_EDIT_1203; Save enabled; reload and reopened Details showed edited ID. This is observation, not BA-approved general rule.

Restored Require On by Save, reload confirmed On / On. Created RTMP Camera AI_QA_TEST_R49_CAM_1203 (23217) via Manage with ID AI_QA_TEST_R49_CAM_FA_1203, assigned to the same project. In Device Details (Manage, Project Devices, Team Devices), clearing the ID displayed 'Fixed Asset ID is required.' and Save disabled; entering a nonempty ID enabled Save. In Project route saved AI_QA_TEST_R49_CAM_PROJECT_1203 and reloaded Details with same ID; Team route saved AI_QA_TEST_R49_CAM_TEAM_1203 and reloaded Details with same ID. These probes use a run-owned RTMP fixture and do not prove other types or spaces.

Saved Require Off again and re-read. Camera 23217 Manage Details: changed ID to AI_QA_TEST_R49_CAM_OFF_1203, saved, reloaded, and observed same ID. Created IP Camera AI_QA_TEST_R49_IP_1203 (23218) via Manage, ID AI_QA_TEST_R49_IP_FA_1203, a reserved non-working RTSP example.invalid address and no credentials; Next and Save enabled, Active in project and list showed original ID. Details showed original ID. Edited to AI_QA_TEST_R49_IP_EDIT_1203; Save enabled and reload showed edited ID. This is metadata validation only, not proof of stream availability. Restored Require On, saved and reloaded; Require and Move both On. Three records retained for continued verification; ledger tracks them. No other 104-case outcomes inferred.

Continuation P-R49-OBS: Require was again saved Off and re-read. Manage New Device created Smartwatch 142842 with AI_QA_TEST_R49_WATCH_FA; Tracker 142843 (Aventech) with AI_QA_TEST_R49_TRACKER_FA; and Camera RTMPS 23219 with AI_QA_TEST_R49_RTMPS_FA. Each Next and Save enabled, Active list row and initial ID visible, and initial ID shown in Device Details. Changed each ID respectively to AI_QA_TEST_R49_WATCH_EDIT, AI_QA_TEST_R49_TRACKER_EDIT, AI_QA_TEST_R49_RTMPS_EDIT; each Save enabled, clicked Save, reloaded, reopened Details and read that exact replacement. List reload between create and initial Details was not separately observed; no physical tracker or stream verified. Restored Require On via Save and reload; Require and Move both On. Retained synthetic fixtures in ledger.

## Round 54 reconciliation — Devices Settings and Archive Move (2026-12-03)

Source: QA lead clarifications in chat on 2026-12-03; `DEVSET_Round53_Clarification_20261203.md`; `DEVSET_Round54_Archive_Coverage_20261203.md`; `Devices_Settings_Test_Cases_Round54_Archive.xlsx`. This section records clarified requirements and authored coverage, not a new UI probe or execution. Last historical probe build 5.0.0.1250; no current build was read for this reconciliation.

### CLAR-DEVSET-DETAIL-20261203 — Device Details edit entry

QA lead confirmed that Site, Subsite, Team and Project Devices each allow opening Device Details and editing Fixed Asset ID for Camera, Smartwatch and Tracker. This answers that part of Q-R45-01. Fixture availability, permissions and exact navigation at execution remain to be checked. The Round 53 workbook calls this `CLAR-DEVSET-R53-20261203`; it is distinct from the earlier map-route clarification `CLAR-DEVSET-R53` in this pack. No new UI verification is implied.

### CLAR-DEVSET-BULK-20261203 — Direct bulk entry points

QA lead confirmed that direct bulk Move is not available on Main Map, Device Tracker and the six Dashboard/Project Map surfaces. These surfaces remain in scope for single Move only. Bulk Move cases are designed at Manage > Devices and the Site, Subsite, Team and Project Devices lists. Availability for each type, selection, fixture and route remains to be verified before execution; the clarification does not establish such availability.

### Archive Move coverage matrix and dependencies

The QA lead's earlier CLAR-DEVSET-R49 defines the expected archive behavior for Camera, Smartphone, Smartwatch and Tracker when the action is available: On offers archive or non-archive; Off requires archive; after a saved archive move inspect the destination Active and source Archived records and their retained Fixed Asset IDs. Record actual identifiers and associate records against the pre-move baseline; do not assume which record retains the original ID. If association cannot be established, mark that assertion NOT TESTED (Q-R40-03).

| Surface | Single archive On / Off | Bulk archive On / Off | Evidence and status |
|---|---|---|---|
| Manage > Devices | Four types: existing cases | Four types: existing Camera On plus additions 562–568 | Authored coverage; fixture, type/action route and recovery must be verified. |
| Site Devices | Four types: existing cases plus additions within 569–580 | Four types: existing Camera On plus additions within 569–580 | Authored coverage; type/action route and fixture not proven for all combinations. |
| Subsite Devices | Four types: existing cases plus additions within 581–592 | Four types: existing Camera On plus additions within 581–592 | Authored coverage; type/action route and fixture not proven for all combinations. |
| Team Devices | Four types: existing cases plus additions within 593–604 | Four types: existing Camera On plus additions within 593–604 | Authored coverage; type/action route and fixture not proven for all combinations. |
| Project Devices | Four types: existing cases plus additions within 605–616 | Four types: existing Camera On plus additions within 605–616 | Authored coverage; type/action route and fixture not proven for all combinations. |
| Main Map and Device Tracker | Existing single Move cases, including archive On/Off by type where authored | OUT: direct bulk not available per CLAR-DEVSET-BULK-20261203 | Camera/Smartwatch/Tracker widget binding and type-specific routes remain unverified where noted in the workbook. |
| Dashboard Fullscreen/Splitscreen Map; Project Controller, Overview Live Map, Dashboard Fullscreen/Splitscreen Map | TC-DEVSET-386–457 cover single On non-archive, On archive and Off archive for all four types | OUT: direct bulk not available per CLAR-DEVSET-BULK-20261203 | Setup pending; map-visible fixtures, actual routes, authorization and recovery are not established for every combination. |

The 55 added cases are 562–616; each includes actual Save Move, reload, destination/source record checks and restoring the Move switch. They are test designs, not results. Prior case execution results remain as recorded in the workbook. Q-R45-02 (IP/RTMPS routes and safe inputs), Q-R40-02 (fixtures and recovery), and Q-R40-03 (archive association) remain open. Any older statements in this pack which call the Site/Subsite/Team/Project Details edit route open are superseded only for the three types covered by CLAR-DEVSET-DETAIL-20261203; they are retained as historical notes.

Knowledge delta: NEW — user-confirmed Device Details editing in four spaces for three types, and absence of direct bulk Move on listed map/widget surfaces. CONFIRMS — archive On/Off expectations from CLAR-DEVSET-R49. No new execution evidence.
