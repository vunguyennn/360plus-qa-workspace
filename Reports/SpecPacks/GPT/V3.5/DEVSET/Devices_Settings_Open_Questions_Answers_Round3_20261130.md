# Answers Round 3 — Open Questions Devices Settings (360 Plus only)

**Nguồn câu hỏi:** `Devices_Settings_Open_Questions_360Plus_Revised.md` (10 câu, file reviewer 2026-11-30 09:54).
**Kết quả lấy từ site:** QA https://qaweb360plus.360awareqa.com/, build **5.0.0.1238** (Avatar > About, 2026-11-30), account Vu Nguyen Testing User 23, Chrome local.
**Quy ước:** Expected = hành vi hiện tại của site (CLAR-DEVSET-001). Đây là **OBSERVED, chưa phải BA-approved**; câu nào là ứng viên lỗi thì giữ `NEEDS CLARIFICATION`. Chưa báo bug ADO, chưa sửa workbook.

## Tóm tắt

| Trạng thái | Câu |
|---|---|
| ANSWERED-OBS | Q-017, Q-020, Q-024, Q-027, Q-029 |
| ANSWERED-OBS có giới hạn (nêu rõ) | Q-023 (lỗi mạng giả lập), Q-028 (đổi hiểu biết cũ) |
| OPEN | Q-011 (cần tài khoản non-admin), Q-025 (cần endpoint IP Camera được duyệt), Q-026 (chưa probe được Map popup / Alert Detail / History) |

## Bảng trả lời

| Q | Kết quả trên site (build 1238) | Trạng thái | Case ảnh hưởng | Anchor |
|---|---|---|---|---|
| **Q-011** | Không làm được: cần một tài khoản không phải Workspace Admin đã đăng nhập sẵn. Bạn chọn để OPEN. | **OPEN** | TC-DEVSET-081 | B68, S15 |
| **Q-017** | Camera `AI_QA_TEST_DEVSET_CAMIP_20261126`, Require Fixed Asset ID **On**, thay Fixed Asset ID bằng 3 dấu cách rồi Save: nút Save **enabled**; request `PATCH SEVMSCameras(23152)` trả **400**; **không có toast, không có thông báo lỗi**; Save/Cancel biến mất như đã lưu thành công, nhưng **ô vẫn hiện 3 dấu cách** (không quay về giá trị cũ cho tới khi reload). Sau reload: `AI_QA_TEST_FAID_CAMIP_1126` (giá trị cũ, không đổi trên server). | ANSWERED-OBS; thông báo mong muốn vẫn **NEEDS CLARIFICATION**; im lặng + hiển thị sai là ứng viên lỗi | TC-DEVSET-038 | B91 |
| **Q-020** | Export CSV, Excel, JSON của list `AI_QA_TEST_DEVSET` (18 dòng): Device Type của Smartwatch là **`Smartwatchs`** ở cả 3 định dạng (6 dòng), UI ghi `Smartwatches`. Các loại khác khớp UI: `Cameras`, `Emitters`, `Receivers`, `Smartphones`. Nhãn đúng chờ BA/Dev. | ANSWERED-OBS (nhãn đúng: NEEDS CLARIFICATION) | TC-DEVSET-047 | B92 |
| **Q-023** | **Không gây được lỗi server thật.** Giả lập phía client (chặn request `SE.PatchOrgSetting`, trình duyệt báo 504): Save chuyển **disabled + spinner + thanh loading**, giữ nguyên **hơn 35 giây**, **không có thông báo**; switch vẫn ở giá trị chưa lưu (Off), **Cancel enabled**, bấm Cancel đưa switch về On, loading bar còn. Reload: On/On, server không đổi. Nội dung lỗi và retry mong muốn chưa có. | ANSWERED-OBS có giới hạn (giả lập, không phải outage thật) | không có case; cần case mới | B93 |
| **Q-024** | Hai tab cùng account (không phải hai admin khác nhau), cả hai mở sẵn On/On. Tab A đổi Move=Off, Save. Tab B (còn hiển thị Move On cũ) đổi Require=Off, Save: **không có cảnh báo xung đột**; sau Save tab B hiển thị Move Off; reload: server **Move Off, Require Off** → Save ghi **theo từng field đã đổi**, Save của tab cũ **không ghi đè** Move về On. Xung đột trên cùng một switch không tạo được (switch bool, tab cũ chỉ có thể đặt cùng giá trị). | ANSWERED-OBS (merge theo field, không conflict warning); khác biệt hai admin khác account chưa thử | không có case; cần case mới | B94 |
| **Q-025** | Không có endpoint IP Camera được duyệt. Bạn chọn để OPEN. (Đã tạo được Camera **RTMPS** Active để thử Delete, xem Q-027.) | **OPEN (fixture)** | TC-DEVSET-027 | B49 |
| **Q-026** | **Chưa kết luận.** Chỉ đọc được Overview của một Smartphone thật có vị trí (địa chỉ, toạ độ, serial, pin, model): **không có dòng Fixed Asset ID**; chưa đọc lại Fixed Asset ID của chính thiết bị đó nên chưa nối chắc được ID với màn hình. Map popup, Alert Detail > Device Info, Reports > History **chưa probe** (đường dẫn Reports thử trực tiếp bị chuyển về Manage). | **OPEN / NOT TESTED** (không đổi so với B61) | không có case | B95 |
| **Q-027** | Tạo Camera RTMPS `AI_QA_TEST_DEVSET_DEL_20261130` (Active, project DEST) rồi More Options > **Delete** (Confirm "You are deleting device …" kèm project): Camera **biến mất khỏi list** (All Devices 19→18, Cameras 8→7) và **không xuất hiện cả khi lọc Status = Deleted** (filter chỉ trả Smartwatch `… - Deleted 11/28/2026`). Menu More Options của Camera có 3 mục: Archive, **Delete Metadata**, Delete. Khác Smartwatch (xoá mềm, còn dòng Deleted). Lý do (theo loại device hay do hiển thị) vẫn cần Dev. | ANSWERED-OBS (hiện tượng); nguyên nhân NEEDS CLARIFICATION | TC-DEVSET-099, TC-DEVSET-095 | B96 |
| **Q-028** | Trả lời cũ (B30) **chỉ đúng một phần**. Move có archive, bước Access, gõ tên trùng một Camera Active khác (`…CAMRTMPS_20261126`): (a) khi list đang tải **có** thiết bị trùng: ô tên `ng-invalid`, **Save disabled, không có thông báo** (khớp B30); (b) khi list lọc chỉ còn CAMIP (thiết bị trùng **không nằm trong list đang tải**): Save **enabled** (đã thấy cả ở lần probe đầu) và Save thật được server nhận: `ArchiveCamera` 200 + `MoveEntitySecurityGroupByWorkspace` 200, kết quả **hai Camera Active cùng tên** `AI_QA_TEST_DEVSET_CAMRTMPS_20261126`, bản CAMIP cũ thành `… - Archived 2026/11/29`. Kết luận suy ra: kiểm tra tên trùng ở dialog Move dựa vào **danh sách đang tải ở trang**, server không chặn tên trùng dù Naming Convention "Require Unique Device Names" đang On (đọc ở B44). Thông báo mong muốn chưa định nghĩa. | **DIFFERS** (ANSWERED-OBS); ứng viên lỗi, chưa tra trùng ADO, chưa báo | TC-DEVSET-054 | B97 |
| **Q-029** | CSV: **UTF-16 little-endian không có BOM** (13,798 byte, 18 dòng dữ liệu, 34 cột, Fixed Asset ID cột 4, Target Singular cột 5). JSON: 18 đối tượng. Excel: 18 dòng, cùng chuỗi `Smartwatchs`. Encoding được duyệt chưa có văn bản. | ANSWERED-OBS (encoding được duyệt: NEEDS CLARIFICATION) | TC-DEVSET-100 | B92 |

## Gợi ý sửa Expected (CHƯA sửa workbook, chờ bạn duyệt)

- **TC-DEVSET-054:** thêm vế "Save enabled khi thiết bị trùng tên không nằm trong list đang tải, server chấp nhận tạo tên trùng". Phần Save disabled giữ như cũ, kèm điều kiện "thiết bị trùng đang có trong list".
- **TC-DEVSET-038:** ghi thêm "ô vẫn hiển thị 3 dấu cách sau khi Save 400 cho tới reload".
- **TC-DEVSET-099:** thêm "không hiện cả khi lọc Status = Deleted".
- **TC-DEVSET-047/100:** bổ sung "CSV UTF-16LE không BOM; Smartwatchs có ở cả Excel và JSON".
- Case mới đề xuất: Save settings thất bại (Q-023), Save đồng thời hai tab (Q-024).

## Dữ liệu đã chạm và dọn

| Mục | Trạng thái |
|---|---|
| Settings > General > Devices (QA) | Gốc On/On. Q-023: không Save được (request bị chặn). Q-024: Move Off rồi Require Off, **khôi phục bằng Save về On/On, reload và đọc lại On/On**. Audit có thêm dòng Edit Record (không xoá được, không đọc lại lần này). |
| Camera `AI_QA_TEST_DEVSET_CAMIP_20261126` | Q-017: Save 400, không đổi. Q-028: Move có archive thật. **RESIDUE:** thiết bị Active mới (mang Fixed Asset ID `AI_QA_TEST_FAID_CAMIP_1126`) giờ tên `AI_QA_TEST_DEVSET_CAMRTMPS_20261126`, trùng tên Camera RTMPS Active cũ; bản cũ `… CAMIP_20261126 - Archived 2026/11/29`. |
| Camera `AI_QA_TEST_DEVSET_DEL_20261130` | Tạo rồi Delete, không còn trong list. |
| File export | `devices.csv/.json/.xlsx` đã chuyển khỏi Downloads vào thư mục scratchpad và xoá cuối phiên. |
| UI state | Search Devices và sort (Fixed Asset ID giảm) bị nhớ: đã xoá search, sort về Device Name tăng. Giá trị gốc của sort không biết chắc (không ghi lại trước khi đổi). |

## Cần bạn

1. Q-011: tài khoản non-admin đã đăng nhập sẵn trong Chrome.
2. Q-025: URL camera IP không nhạy cảm do bạn duyệt.
3. Q-028 và Q-017 là ứng viên lỗi: báo bug ADO mới (tôi tra trùng trước) hay chờ BA?
4. Có cập nhật Expected của TC-DEVSET-054, 038, 099, 047, 100 theo mục gợi ý trên không?

**Execution:** đã chạy trên QA build 1238; không dùng blank workspace v40 (trang v40 đang ở màn Sign In, không đăng nhập hộ).

## Cập nhật 2026-11-30 (sau yêu cầu: sửa workbook + tạo bug)
- **Workbook:** `Devices_Settings_Test_Cases_V3_5_Round3.xlsx` (100 case, validator 39/39 PASS). Sửa Expected 5 case, ID giữ nguyên, vẫn Need Verification: TC-DEVSET-038, 047, 054 (thêm bước search để cả hai thiết bị nằm trong list), 099, 100. Revisions: `DEVSET_Round3_revisions.txt`. Chưa thêm case mới cho Q-023 (Save settings thất bại) và Q-024 (Save hai tab) vì công cụ revise chỉ sửa case có sẵn. Không publish R5.0 (chưa có file R5.0 của Devices trong `F:\Test Case Knowledge`).
- **Bug ADO (đã tra trùng New/Active/Resolved/Closed, không trùng; tra lại sau khi tạo cũng không có bug mới nào khác):**
  - **164111** Fixed Asset ID toàn dấu cách: Save trả 400, không thông báo. Parent 142707, Related 142738.
  - **164112** Move có archive: kiểm tra tên trùng phụ thuộc list đang tải, server nhận hai thiết bị Active cùng tên. Parent 139815, Related 152225.
  - Cả hai: State New, assign Vu Nguyen, Sprint 256 - 1123, Found In 5.0.0.1238, Priority 2, Severity 3 - Medium, tag Vu Nguyen, ảnh annotated nhúng inline (3 và 2 ảnh, HTTP 200). Evidence: `Reports\Evidence_DEVSET_20261130\`.
  - Ghi chú trung thực trong 164112: ảnh dialog dùng tên Receiver Active làm tên trùng (hủy, không Save); ảnh kết quả là của ca Camera.

## Cập nhật Round 4 (2026-11-30): probe list Devices, thêm TC-DEVSET-101..109
- Probe chỉ đọc trên QA build 1238 (Spec Pack Vòng 10, B98-B104): search list không khớp Fixed Asset ID, column chooser (ẩn/hiện, nhớ qua reload), sort hai trạng thái không phân biệt hoa thường, panel Filter không có nhóm Fixed Asset ID.
- Workbook `Devices_Settings_Test_Cases_V3_5_Round4.xlsx`: 109 case (100 cũ giữ nguyên + 9 mới: 101-103 search, 104-106 column chooser, 107-108 sort, 109 filter panel), validator 39/39 PASS.
- **Q-031** (BA): search list và Smart Search có cần tìm theo Fixed Asset ID không? **Q-032** (BA): có cần nhóm lọc Fixed Asset ID trong panel Filter không? Expected của 101, 103, 106, 109 ghi hành vi hiện tại kèm NEEDS CLARIFICATION.
- 101, 102, 107, 108 cần fixture synthetic (Setup pending, chưa tạo); 103-106, 109 chỉ đọc hoặc chỉ đổi cột được nhớ (đã khôi phục).

## Cập nhật Round 4b (2026-11-30, build 1240): fixture và Expected thật cho 101, 102, 107, 108
- Đã tạo 6 Smartphone synthetic (ledger: KEPT làm fixture) và chạy 4 case; Expected viết lại theo kết quả thật (Spec Pack B105-B109). 101 vẫn NEEDS CLARIFICATION (Q-031); 102, 107, 108 Defined, Ready for preparation.
- Fixture 107 không có thiết bị trống Fixed Asset ID vì Require On không cho tạo; blank được ghi trong Note (B102). Fixture 108 phải sửa `CASE_A` thành `CASE_a` vì bộ `A, B, c` không phân biệt được ASCII với không phân biệt hoa thường.
- Build đổi 1238 sang 1240 giữa vòng 10 và vòng 10b; các quan sát cũ khớp khi so được.

## Cập nhật Round 5 (2026-11-30, build 1240): Expected theo site cho 10 case chưa ổn định
- Workbook `Devices_Settings_Test_Cases_V3_5_Round5.xlsx` (revisions `DEVSET_Round5_revisions.txt`): 9 case chuyển Defined + Ready for preparation (038, 047, 054, 099, 100, 101, 103, 106, 109); 081 giữ Needs clarification (cần phiên non-admin). Validator 39/39 PASS.
- Câu hỏi cho BA vẫn mở nhưng không chặn Expected nữa: Q-011, Q-017, Q-020, Q-027, Q-029, Q-031, Q-032. Q-028 trả lời bằng quan sát (B111).
- DIFFERS: 054 trên 1240 hiện "The Device Name is already in use." và chặn cả tên ngoài list (Bug 164112 không tái hiện; chưa đọc lại state ADO). 106: cột lưu server (SEFilterStorages), không phải trình duyệt.
- Defect candidate vẫn nằm trong Expected (theo CLAR-DEVSET-001): 038 (Bug 164111), 047 (`Smartwatchs`, chưa có bug). Khi dev sửa, Expected phải đổi.

## Cập nhật Round 6 (2026-11-30, build 1240): thêm TC-DEVSET-110..113 từ quan sát Vòng 11
- Workbook `Devices_Settings_Test_Cases_V3_5_Round6.xlsx` (src `DEVSET_Round6_cases_src.txt`): 113 case, validator 39/39 PASS, smoke 57.
- 110 thẻ loại thiết bị chọn được nhiều thẻ (B116); 111 nhóm Tracker Models chỉ ở All Devices và Trackers (B116); 112 Move with Archive chặn tên trùng của thiết bị ngoài list đã tải (B111, comment ADO 164112); 113 OK của column chooser lưu lên server qua SEFilterStorages (B114).
- **Q-033 (mới, BA):** lựa chọn cột của list Devices có phải theo user sang trình duyệt/máy khác không? Chưa probe (cần trình duyệt thứ hai đăng nhập cùng user). Ảnh hưởng TC-DEVSET-113 (Note), TC-DEVSET-106.
