# Answers — Open Questions Devices Settings (V3.5)

**Nguồn trả lời:** `Reports\SpecPacks\Devices_Settings_SpecPack.md` (anchor B/L/S), quan sát UI thật trên build 5.0.0.1220–5.0.0.1224 (QA https://qaweb360plus.360awareqa.com/, blank Vu Blank v34/v40, QASRA, QA 360 Collect/AFP/Track/Protect). Ngày: 2026-11-28.
**Quy ước:** Expected = hành vi hiện tại của site. Đây là **OBSERVED, chưa phải BA-approved**. Câu nào hành vi hiện tại là ứng viên lỗi (mất dữ liệu im lặng, tự mâu thuẫn, lệch requirement) thì phần quan sát ghi định, phần còn nghi vấn giữ `NEEDS CLARIFICATION` (KEPT-REQ). Không chạy lại UI trong lượt này.

**Trạng thái:** ANSWERED-OBS = đã có kết quả site; KEPT-REQ = ghi kết quả site nhưng chưa coi là đúng; OPEN = site chưa cho kết quả.

## Tóm tắt

| Nhóm | Số câu | Question ID |
|---|---|---|
| ANSWERED-OBS đầy đủ | 11 | Q-002, Q-004, Q-005 (phần thành công), Q-008, Q-009, Q-010, Q-018, Q-021, Q-022, Q-026, Q-029 |
| ANSWERED-OBS một phần (phần còn lại OPEN) | 4 | Q-001, Q-003, Q-011, Q-027 |
| KEPT-REQ (có kết quả site, nghi là lỗi hoặc chờ nhãn đúng) | 4 | Q-016, Q-017, Q-020, Q-028 |
| OPEN | 5 | Q-015 (lý do), Q-023, Q-024, Q-025, Q-030 |

Tổng 24 câu (15 nhóm A + 9 nhóm B), mỗi Q một lần.

## A. Câu hỏi gắn với test case

| Q | Answer = expected result theo site hiện tại | Trạng thái | Test case cần sửa Expected | Anchor |
|---|---|---|---|---|
| Q-002 | Require Fixed Asset ID **On**: mở device cũ chưa có Fixed Asset ID rồi sửa field khác (Carrier) thì ô Fixed Asset ID hiện helper `Fixed Asset ID is required.` và nút **Save disabled** cho tới khi nhập Fixed Asset ID. Không có cảnh báo trước hay migrate dữ liệu. Device mới tạo khi Require **Off** vẫn tạo được không cần ID (B20). | ANSWERED-OBS | TC-DEVSET-035 | B21, B20 |
| Q-004 | **Không có** cảnh báo unsaved changes. Mở panel khác: Devices tự đóng, giá trị chưa lưu còn trong bộ nhớ, mở lại vẫn thấy (B5). Rời sang Customize rồi quay lại: chuyển trang ngay, thay đổi bị bỏ im lặng, giá trị về bản đã lưu (B6). Form dirty không so với giá trị đã lưu (L7). | ANSWERED-OBS (ghi nhận "im lặng" là hành vi hiện tại; mức mong muốn chờ BA) | TC-DEVSET-015 | B3, B5, B6, L7 |
| Q-005 | Save thành công: nút Save hiện spinner khoảng 1 giây, panel hiện thanh loading ngang, rồi form sạch (Cancel/Save biến mất), switch giữ giá trị mới. **Không có toast/snackbar** (4 ảnh chụp liên tiếp, 5.0.0.1224). Thông báo lỗi khi Save thất bại: **chưa quan sát được** (xem Q-023). | ANSWERED-OBS (thành công); thất bại OPEN | TC-DEVSET-016 | B7, B53 |
| Q-008 | Fixed Asset ID **được phép trùng** giữa hai device Active: sửa (PATCH 204, hai device cùng giá trị, cả bản Archived) và tạo mới Smartwatch (Next enabled, Save được). Không có kiểm tra duy nhất. | ANSWERED-OBS | TC-DEVSET-033, TC-DEVSET-040 | B41, B55 |
| Q-009 | Ô "Type Archive" **phân biệt hoa thường**: gõ `archive` thì Next disabled, gõ `Archive` thì Next enabled. | ANSWERED-OBS | TC-DEVSET-053 | B30 |
| Q-010 | Đổi switch rồi đổi về giá trị đã lưu, bấm Save: Save **vẫn enabled**, mạng gửi POST SE.PatchOrgSetting **204**, nhưng **không có dòng Edit Record mới** trong Reports > Audit Logs > Record Management. Ngược lại một lần Save đổi thật hai switch ghi **2 dòng Edit Record** (một dòng mỗi trường). | ANSWERED-OBS | TC-DEVSET-077 | B3, B14, B48 |
| Q-011 | Panel Devices xem/sửa được bởi user nằm trong **User Management > Workspace Admin Configuration (Who can be Workspace Admin)**; bảng Security Roles **không có hàng Settings/Workspace Settings**, nên role Site Custom Admin hay Viewer không quyết định quyền này. Hành vi của user không phải Workspace Admin (menu Settings, panel Devices): **chưa quan sát**. | ANSWERED-OBS một phần; phần non-admin OPEN | TC-DEVSET-081 | B68, S15 |
| Q-017 | Chuỗi 3 khoảng trắng ở Fixed Asset ID (Require On): Save vẫn enabled, **server trả 400**, UI **không toast, không lỗi**, form về trạng thái sạch như đã lưu, reload về giá trị cũ. Giữ `NEEDS CLARIFICATION`: thông báo mong muốn (ví dụ `Fixed Asset ID is required.`) chưa có; hành vi im lặng là ứng viên lỗi, **chưa tra trùng ADO, chưa báo**. | KEPT-REQ | TC-DEVSET-038 | B40 |
| Q-018 | Smart Search (Ctrl K) theo **giá trị Fixed Asset ID** (cả Active và Archived): `No results found`. Tìm theo **tên device** thì có kết quả. Expected hiện tại: Smart Search không hỗ trợ tìm theo Fixed Asset ID. | ANSWERED-OBS | TC-DEVSET-097 | B47, S13 |
| Q-020 | Export Devices (CSV/Excel/JSON) cột Device Type ghi **`Smartwatchs`**, UI ghi `Smartwatches`. Chuỗi `Smartwatchs` không có trong 29 file i18n và 201 file JS của client, nên nhiều khả năng sinh ở server. Expected của case: giữ giá trị export quan sát là `Smartwatchs` và nhãn `NEEDS CLARIFICATION` (nhãn đúng là `Smartwatches` theo UI chờ BA/Dev). | KEPT-REQ | TC-DEVSET-047 | B43, B70 |
| Q-021 | **Move nhiều device**: dialog bulk **không có ô Device Name**, tên giữ nguyên dù Rename Device When Moved **On**. **Move một device**: có ô Device Name điền sẵn `<project>_<Model>` và đổi theo project đích. | ANSWERED-OBS | TC-DEVSET-065 | B44, B52 |
| Q-022 | Move (bulk) sang project **không có Target**: Target Singular chỉ chọn được `None`, Target cũ **bị xoá không có cảnh báo**. | ANSWERED-OBS | TC-DEVSET-066 | B52, B36 |
| Q-027 | Delete: hộp Confirm `You are deleting device <tên>` rồi Delete (đơn lẻ), bulk phải gõ `Delete`. Kết quả **xoá mềm**: device vẫn nằm trong list với tên `<tên> - Deleted MM/DD/YYYY` và trạng thái **Deleted**, thẻ đếm không giảm. Quan sát ở SRA, Collect và **Vu Blank v40** (workspace Plus có Targets, 2 Tracker `... - Deleted 11/27/2026`). Lệch: Camera xoá bulk ở v40 **biến mất khỏi list** (chưa rõ do loại device hay hiển thị). Delete trên **QA URL** không thực hiện (dữ liệu dùng chung), nên expected cho QA lấy theo v40, ghi rõ nguồn. | ANSWERED-OBS (v40); Camera và QA URL OPEN | TC-DEVSET-095 | B80, B83, B84 |
| Q-028 | Move có archive, bước Access: tên mặc định **trùng tên device khác** thì **Save disabled và không hiện thông báo lỗi**; đổi tên duy nhất thì Save enabled. Trường hợp tên trùng chính device đang move (sắp thành bản Archived): Save **vẫn enabled**, hoàn tất (B57). Thông báo lỗi mong muốn: chưa định nghĩa. | KEPT-REQ (disabled im lặng) | TC-DEVSET-054 | B30, B57 |
| Q-029 | CSV export là **UTF-16** (8380 byte, 34 cột, Fixed Asset ID cột 4, Target Singular cột 5, 10 dòng khớp UI). JSON 10 đối tượng cùng 34 khoá; Excel có khối đầu rồi bảng. Expected: CSV UTF-16 (hành vi hiện tại); mã hoá yêu cầu chưa có văn bản, giữ `NEEDS CLARIFICATION` cho phần "có chủ ý". | ANSWERED-OBS | TC-DEVSET-047 | B43 |

## B. Câu hỏi cho scenario chưa phủ

| Q | Answer theo site | Trạng thái | Ghi chú cho suite | Anchor |
|---|---|---|---|---|
| Q-001 | **QASRA Workspace** (build 1224): Settings > General có panel Devices với **cả hai switch** (Move On, Require Fixed Asset ID Off); New Smartphone khi Require Off: nhãn `Fixed Asset ID` không dấu `*`. Chưa bật Require On ở SRA để xem có chặn hay không. Hành vi hiện tại khớp bug 146120/146179/146180 (SRA có toggle); mâu thuẫn với câu "không áp dụng cho SRA" của Story 142707 vẫn chờ BA. | ANSWERED-OBS một phần (toggle có ở SRA); Require On ở SRA OPEN | Case SRA: dùng toggle hiện + label không `*`; không viết expected cho Require On | B63, B79, R7 |
| Q-003 | **Bulk (UI)** khi Move **Off**: dialog "Move 2 selected devices" chỉ có đường archive ("Archive the devices as part of the move process", "Type Archive"), không có radio without archiving. **Single** khi Off cũng vậy (B16, B34). **REST API**: chưa probe (ngoài phạm vi UI). | UI ANSWERED-OBS; API OPEN | Case UI bulk viết được; case API chờ fixture | B16, B34, B54 |
| Q-015 | Dropdown Workspace của Move có **75 workspace nhưng không có SRA**; QASRA chỉ xuất hiện trong Switch Workspaces của menu avatar (và menu avatar trong SRA không có Switch Workspaces). **Lý do** (thiết kế hay quyền) site không cho biết. | OPEN (lý do); hiện tượng ANSWERED-OBS | Case "SRA không có trong Move" viết được dưới dạng quan sát, nhãn `NEEDS CLARIFICATION` | B35, B63 |
| Q-016 | Move có archive của **Receiver** (đơn lẻ hoặc trong bulk): dialog **treo** (spinner, Cancel và Save disabled, đợi tới 71 giây), chỉ bản archive được tạo, bản mới không được move. **2 Camera, Smartphone, Smartwatch**: hoàn tất bình thường (switch On hoặc Off). Emitter: chưa kết luận. Đã có bug **164073** (New, 2026-11-26); B50 đính chính rằng treo là do Receiver, chưa do "bulk": **bug cần bổ sung**, chưa cập nhật ADO. Expected case: Move có archive hoàn tất (requirement); kết quả hiện tại FAIL ứng viên, không đưa treo thành expected. | KEPT-REQ | Case Receiver/Emitter gắn bug 164073 | B37, B50 |
| Q-023 | Failure path đã thấy một trường hợp: **server trả 400** (Fixed Asset ID toàn khoảng trắng): UI im lặng, form về sạch, reload về giá trị cũ (B40). Lỗi mạng/Save settings thất bại: chưa gây được. | OPEN (nội dung lỗi); 1 quan sát | Dùng B40 làm case failure đã biết | B40 |
| Q-024 | Hai admin sửa cùng lúc: chưa probe (cần hai phiên). Không có dấu hiệu conflict warning trong UI. | OPEN | Không viết expected | 3B |
| Q-025 | Wizard IP Camera cần URL ở bước Credentials (Username/Password/Onvif tuỳ chọn); RTMPS cần Serial Number, URL RTMPS sinh sẵn. QA đã tạo được cả IP và RTMPS Active với Fixed Asset ID đúng. Endpoint "an toàn được duyệt" chưa có. | OPEN (fixture) | Case RTMPS chạy được; IP chờ endpoint | B49 |
| Q-026 | **Alert Detail > Device Info** chỉ có Device Name và Device Type; **popup Map** chỉ có tên, địa chỉ, toạ độ, mã; Reports của device chỉ có History, Stops, Events, Alerts, Logs (không có Device Detail). **Không có dòng Fixed Asset ID** ở các nơi này (device test có ID trống hoặc không có vị trí/alert nên chưa kết luận chắc). Smart Search: xem Q-018. | ANSWERED-OBS (chưa kết luận chắc) | Expected: các màn này hiện không hiển thị Fixed Asset ID; nhãn `NEEDS CLARIFICATION` | B61, B47, S13 |
| Q-030 | Menu hàng device ở **Plus** có More Options > **Archive** (B23), chưa bấm. Hộp **Archive and New Copy** (3 bước Confirm/Details/Access, project hiện tại khoá, nút "Archive and Create Copy", Archive Name theo Date Format workspace) chỉ quan sát ở **Collect**. | OPEN cho Plus | Probe read-only nếu cần: mở More Options > Archive trên device Plus rồi Cancel | B23, B82 |

## Knowledge delta
- CONFIRMS: Q-002, Q-004, Q-005, Q-008, Q-009, Q-010, Q-018, Q-021, Q-022, Q-029 (đã ở Spec Pack).
- NEW: không có kết quả site mới trong lượt này (chỉ tổng hợp).
- DIFFERS: B50 đính chính B37 (Receiver, không phải bulk) cho Q-016; bug 164073 cần bổ sung, chưa cập nhật ADO.

## Cần quyết định
1. Q-030 (Plus Archive and New Copy): được mở dialog Archive trên device Plus rồi Cancel (đọc, không lưu) không? Q-027 trên QA URL: có cho tạo device `AI_QA_TEST_` rồi Delete không?
2. Q-017 và Q-028 là ứng viên lỗi (UI im lặng). Báo bug mới hay chờ BA?
3. Q-016: bổ sung comment vào bug 164073 về Receiver?

## Cập nhật 2026-11-28 (build 5.0.0.1232, QA URL; user cho phép Archive, Save, Delete)
| Q | Kết quả mới | Trạng thái |
|---|---|---|
| Q-030 | Plus có hộp **Archive and New Copy** (Confirm gõ `Archive`, Details Archive Name `<tên> - Archived 2026/11/28`, Access với project hiện tại chọn sẵn và khoá, nút "Archive and Create Copy"). Sau khoảng 10 giây: bản mới Active, bản cũ Archived. Giống Collect. (B85) | ANSWERED-OBS |
| Q-027 | Plus: Smartwatch Delete là **xoá mềm** (`... - Deleted 11/28/2026`, Status Deleted, số thẻ giữ nguyên). **Camera biến mất khỏi list** sau Delete (cùng hành vi v40). (B87, B88) | ANSWERED-OBS (Camera: nguyên nhân OPEN) |
| Q-016 | Move có archive **Receiver đơn lẻ** treo 63 giây trên 1232, sau reload device không đổi, không có bản Archived. Đã comment vào bug 164073 (2 ảnh annotated), không đổi field. (B89, B90) | KEPT-REQ |

Workbook: `Devices_Settings_Test_Cases_V3_5_Round2.xlsx` (14 case sửa, 97 case, validator 39/39 PASS, Need Verification 4). Revisions: `DEVSET_Round2_revisions.txt`.
