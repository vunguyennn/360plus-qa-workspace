# Review test case TC-DEVSET Round 6 (2026-11-30)

| Mục | Giá trị |
|---|---|
| Workbook | `Devices_Settings_Test_Cases_V3_5_Round6.xlsx` (113 case, 24 nhóm, ID 001-113) |
| Spec Pack | `Reports\SpecPacks\Devices_Settings_SpecPack.md` (vòng 1-11, build 5.0.0.1220 → 5.0.0.1240) |
| Cách review | Skill `qa-testcase-review`: validator, `tc_review_scan.ps1`, rồi đọc tay khoảng 55 case (mọi case CRUD, Move, Delete/Merge, Targets, Audit, Role, các case bị gắn cờ). Chỉ đọc file: không mở browser, không sửa workbook. |
| Kết luận | **NOT READY**: 1 BLOCKER (thiếu loại workspace), 7 MAJOR, 11 MINOR. **Đính chính 2026-11-30: RV-005 bị rút lại, còn 6 MAJOR. Đã sửa thành Round 7, xem mục 8.** Lưu ý phạm vi: header của pack ghi "QA chỉ test 360 Plus". Nếu bạn xác nhận Track/AFP/Collect/Protect/SRA nằm ngoài phạm vi, RV-001 chuyển thành OUT (cần ghi lý do trong workbook) và kết luận thành **READY WITH FIXES**. |

## 1. Số liệu
- Validator `check_tc_xlsx.ps1`: **39/39 PASS**.
- Surface (bảng 2B + map + lịch sử bug): **9 COVERED, 3 PARTIAL, 3 MISSING, 0 OUT**.
- Có 1 case NEEDS CLARIFICATION (081). Expected mơ hồ hoặc không có giá trị cụ thể: 6 case (016, 063, 091, 095, 098, 104).
- CRUD: Save thật có ở tất cả object chính, không có thao tác nào chỉ có Cancel. Còn thiếu: nhánh Save thất bại của setting, Delete device Archived, kiểm tra lại sau khi tạo device.
- Bảng đếm của script (heuristic, chỉ để tham khảo): Create 11 commit, Read 6, Update 23, Delete/Archive 18; Cancel-only 2 (012 và 104, đều là case đối chứng hợp lệ).

## 2. Impacted areas
| S | Surface | Nguồn | Case | Kết luận | Thiếu gì |
|---|---|---|---|---|---|
| S1 | Settings > General > Devices | 2B, R2-R3, R8 | 001-016 | COVERED | Thiếu nhánh Save thất bại (RV-004) |
| S2 | New Device theo loại | 2B, R10-R11, bug 142755/142837 | 017-033 | COVERED | Emitter/Receiver/Sensor Kit bị loại nhưng workbook không ghi lý do (RV-015); Require Off chỉ có Smartphone (RV-010) |
| S3 | Device Details | 2B, R10, bug 142738/142762, 164111 | 034-041 | COVERED | — |
| S4 | List Devices, export, search, sort, cột, filter | 2B, R16, vòng 10-11 | 042-047, 100-111, 113 | COVERED | — |
| S5 | Move dialog, đơn lẻ và hàng loạt | 2B, R4, bug 141081/140633 | 048-068, 070, 112 | COVERED | — |
| S6 | Naming Convention | 2B, bug 141135/157134 | 056, 071-073 | COVERED | — |
| S7 | Audit Logs | R5, bug 140737 | 074-077 | COVERED | — |
| S8 | Security Roles > Devices | 2B | 078-080, 082 | PARTIAL | Chỉ cấu hình role nháp; không có case user thiếu quyền Move/Edit bị chặn (RV-008) |
| S9 | Archive, Archived, Deleted, Merge | 2B, B31/B46/B58/B74 | 041, 089-095, 098, 099 | COVERED | Không có Delete thật cho device Archived (RV-018) |
| S10 | REST API | R14, bug **143331 New** | — | MISSING | Pack cho phép loại vì bug đang mở, nhưng workbook không ghi lý do loại (RV-015) |
| S11 | Loại workspace: SRA, Track, AFP, Collect, Protect | 2B, R7, R16, J2 (High), B63-B67, bug 146120/146179/146180, 140841/140873/141274 | — | **MISSING** | **RV-001 BLOCKER** |
| S12 | Portal > Targets | R12, bug 142739/142783/142792 | 083-088 | COVERED | — |
| S13 | Smart Search, Map, Alert Detail, Reports | 2B, B47, B61 | 096, 097 | PARTIAL | Map, Alert Detail và Reports không có case cũng không có lý do loại (RV-003) |
| S14 | Ngôn ngữ fr/ar | 2B, B62 | — | **MISSING** | RV-002 |
| S15 | Role truy cập Settings | Q11, B68 | 081 (NC) | PARTIAL | Chờ QA lead cấp account không phải admin |

Không có surface nào nằm trong map hoặc lịch sử bug mà thiếu trong bảng 2B của pack.

## 3. CRUD theo object
| Object | Thao tác | Case | Commit thật | Kiểm lại sau Save | Downstream | Cleanup | Kết luận |
|---|---|---|---|---|---|---|---|
| Switch Move | Create (mặc định On) | 003 | — | — | — | — | OK (workspace mới) |
| | Update / Delete (On↔Off) | 007, 008, 016 | Y | Y (reload) | Y: 048-050, 059 | Restore bằng Save nhưng không đọc lại (RV-011) | OK |
| | Update không đổi | 013, 077 | Y | — | Y: Audit 077 | — | OK |
| | Audit | 074, 076 | Y | Y | — | — | OK |
| | Save thất bại | — | — | — | — | — | **THIẾU** (RV-004) |
| | Cancel / dirty guard | 012, 014, 015 | — | Y | — | — | OK |
| Switch Require | Create (Off→On) | 004, 009 | Y | Y | Y: 017-033 | RV-011 | OK |
| | Update / Delete (On→Off) | 010, 011, 075 | Y | Y | Y: 019, 039, 085, 086 | RV-011 | OK |
| | Targets Off/On | 083-088 | Y (Portal) | Y | Y | — | OK |
| Device | Create | 018, 019, 021, 023, 026, 030-033 | Y | Chỉ đọc list, không mở lại Details (RV-009) | Y: list | Có tên `AI_QA_TEST_`, owner xóa | MINOR |
| | Read | 042-047, 096-111 | — | Y | Export, search, sort | — | OK |
| | Update | 036, 037, 039, 040 | Y | Y (reload) | — | Ghi giá trị gốc trước | OK |
| | Update thất bại | 034, 035, 038 | Y | Y (038 reload) | — | — | OK |
| | Delete (Active) | 095, 099 | Y | Y (filter Deleted) | Thẻ đếm | — | OK |
| | Delete (Archived) | 091 | Không, chỉ mở dialog | — | — | — | MINOR (RV-018) |
| | Archive (Move, Archive & New Copy) | 049-063, 098 | Y | Y (list) | Y: 058 Fixed Asset ID | — | OK |
| | Merge | 093, 094 | Y | Y | Logs / Collects | — | OK |
| Cột chọn hiển thị (theo user) | Update + reload | 105, 106, 113 | Y | Y | — | Trả lại cột ở bước cuối | OK |

## 4. Findings
| ID | Mức | Case / surface | Vấn đề | Đề xuất sửa |
|---|---|---|---|---|
| RV-001 | **BLOCKER** | S11 | Không có case nào cho loại workspace, dù pack có candidate J2 (High) với dữ liệu OBSERVED (B63-B67) và 6 bug cũ ở surface này | Thêm case M1-M3 (mục 5). Hoặc nếu ngoài phạm vi: ghi OUT kèm lý do trong workbook |
| RV-002 | MAJOR | S14 | Không có case tiếng Pháp/Ả Rập. Chuỗi fr/ar đã có ở B62; phần hiển thị chưa probe | Thêm M4 (fr: "Dispositifs", "Autoriser le déplacement de l'appareil sans archivage", "Exiger un ID d'immobilisation") và M5 (ar/RTL: NEEDS CLARIFICATION) |
| RV-003 | MAJOR | S13 | Map, Alert Detail > Device Info, Reports > Device Detail đều thiếu case và không có lý do loại (B61 chưa kết luận vì device có Fixed Asset ID trống) | Thêm M6 với `NEEDS CLARIFICATION: Q-R01` |
| RV-004 | MAJOR | S1 / 3B Failure | Không có nhánh Save thất bại của setting (mất mạng, 4xx/5xx, hai admin sửa cùng lúc). Pack mục 3B và Q5 ghi NOT PROBED | Thêm M7: form vẫn dirty, giá trị đã lưu giữ nguyên sau reload; thông báo lỗi = `NEEDS CLARIFICATION: Q-005` |
| ~~RV-005~~ | RÚT LẠI | 084 | Finding sai: 084 đã có bước 7-9 (Settings > General > Devices). Lúc review, bộ lọc rút gọn của reviewer đã ẩn các dòng đó | Không sửa |
| RV-006 | MAJOR | 091 (High) | Expected "identifies device ... and its project" không có câu chữ cụ thể | Ghi đúng text từ B46: `"You are deleting device AI_QA_TEST_DEVSET_ARCH_DEL_60. Project Singular Feg: AI_QA_TEST_DEVSET_SOURCE_20261127"` ("Project Singular Feg" là nhãn tùy biến của QA workspace, ghi rõ trong Test Data) |
| RV-007 | MAJOR | 098 (High) | Expected 2 "Archived under the date-formatted Archive Name" không có giá trị cụ thể | Ghi `"<Device Name> - Archived <ngày chạy theo YYYY/MM/DD>"`, ví dụ `"AI_QA_TEST_... - Archived 2026/11/30"` (B30, B34, 069) |
| RV-008 | MAJOR | S8 / 082 | Chỉ kiểm cấu hình role nháp; không có case user có Move = None hoặc Edit = None thật sự bị chặn (menu Move ẩn hoặc disabled) | Thêm M8 (cần QA lead gán role, skill `qa-role-permission-probe`). Kết quả mong đợi: `NEEDS CLARIFICATION: Q-011` |
| RV-009 | MINOR | 018, 019, 021, 023, 026, 033 | Sau khi tạo device chỉ đọc list; không mở lại Device Details để đọc lại Fixed Asset ID đã lưu | Thêm bước mở device > "Overview" > "Device Details" và Expected `Fixed Asset ID = "<giá trị>"` |
| RV-010 | MINOR | S2, option Require | Require Off + Create chỉ có Smartphone (019). Smartwatch, Tracker, Camera với Require Off còn thiếu (rule tc-option-combinations) | Thêm M9 (Smartwatch, Tracker và Camera RTMP: Fixed Asset ID để trống, Save được, device Active) |
| RV-011 | MINOR | 007-011, 016, 074-077 | Cleanup "restore using Save" không có bước reload và đọc lại giá trị (rule settings-probe-restore bước 3) | Cleanup ghi: "Save, reload, re-read Move = <gốc>, Require = <gốc>" |
| RV-012 | MINOR | 016 | Expected 3 là câu rào đón ("treat this as a build-specific observation") chứ không phải kết quả kiểm được | Đổi thành "No toast or snackbar appears" và chuyển ghi chú build vào Note |
| RV-013 | MINOR | 095 | Expected 3 "count does not decrease": không nói thẻ nào, số bao nhiêu. Expected 2 dùng MM/DD/YYYY mà không gắn với Date Format của workspace | Ghi tên thẻ ("Smartwatches") và số trước/sau; ghi "ngày theo workspace Date Format" |
| RV-014 | MINOR | 063 | "Each selected Camera has one Archived ... one Active" nhưng không ghi tên các bản ghi kết quả | Ghi tên 2 bản Archived và 2 bản Active mong đợi (bulk giữ tên gốc, xem 065) |
| RV-015 | MINOR | S2, S10 | Workbook không ghi các phần đã loại: Emitter/Receiver (user quyết định 2026-11-27; bug 164073 Receiver bị treo khi archive), Sensor Kit (R13, không có trong menu New Device P10), REST API (bug 143331 New) | Thêm bảng "Not covered" kèm lý do và bug ID |
| RV-016 | MINOR | 113 | Phải mở DevTools Network để kiểm, trong khi automation chỉ làm được UI | Ghi Manual hoặc gộp ý vào 106 |
| RV-017 | MINOR | 104 | Expected 2 ghi "37 entries in the 5.0.0.1238 QA list": con số phụ thuộc dữ liệu và build | Bỏ con số tổng; chỉ kiểm 2 mục có mặt và thứ tự 8 cột đầu |
| RV-018 | MINOR | S9 / 091 | Không có case Delete thật cho device Archived | Thêm M10: xác nhận Delete, device Archived biến khỏi list, kiểm kết quả với filter "Deleted" |
| RV-019 | MINOR | 004 | Test Data "New QA workspace ... first enabled" chưa có nơi chuẩn bị. Blank v40 đã bật Targets ở vòng 8c (B71) nên không còn là workspace "bật lần đầu" | Ghi workspace cụ thể (một workspace mới do QA lead tạo) và Readiness "setup pending" |

## 5. Case đề xuất bổ sung (để đưa vào `qa-testcase-author`, ID nối tiếp từ 114)
| # | Dòng src | Nhóm | Surface / anchor | CRUD |
|---|---|---|---|---|
| M1 | `## High \| UI \| Verify QASRA Devices panel shows both switches with Require Fixed Asset ID Off` | Workspace types | S11, B63, Q1, bug 146120 | Read |
| M2 | `## High \| UI \| Verify New Smartphone and New Smartwatch on QASRA show the Fixed Asset ID field` | Workspace types | S11, B63, bug 146179/146180 | Read |
| M3 | `## Medium \| UI \| Verify the Devices panel values on Track, AFP, Collect and Protect workspaces` (đọc giá trị trên từng loại; Collect/Protect có giá trị team-set, ghi rõ) | Workspace types | S11, B64-B67, R16 | Read |
| M4 | `## Medium \| Localization \| Verify the Devices panel shows the French title and switch labels` | i18n | S14, B62 | Read |
| M5 | `## Low \| Localization \| Verify the Devices panel in Arabic is right-to-left` (NEEDS CLARIFICATION Q-R02) | i18n | S14, B62 | Read |
| M6 | `## Medium \| UI \| Verify Alert Detail Device Info and Map popup for a device with a Fixed Asset ID` (NEEDS CLARIFICATION Q-R01) | Smart Search / Map | S13, B61 | Read |
| M7 | `## Medium \| Validation \| Verify a failed Devices Save keeps the form dirty and the saved values unchanged` (thông báo lỗi = Q-005) | Settings save | 3B Failure, Q5 | Update-fail |
| M8 | `## High \| Permission \| Verify a user whose role has Device Move = None cannot move a device` (Q-011) | Security Roles | S8, B68 | Read/deny |
| M9 | `## High \| Functional \| Verify Smartwatch, Tracker and Camera can be created without Fixed Asset ID when Require is Off` (3 case) | Create Device | S2, R8, L2 | Create |
| M10 | `## Medium \| Lifecycle \| Verify deleting an Archived device removes it from the Devices list` | Archive and Merge | S9, B46 | Delete |
| M11 | Bảng "Not covered": Emitter, Receiver (bug 164073), Sensor Kit, REST API (bug 143331) | — | RV-015 | — |

## 6. Open question mới phát sinh từ review
| ID | Câu hỏi | Case |
|---|---|---|
| Q-R01 | Map popup, Alert Detail > Device Info và Reports > Device Detail có hiển thị Fixed Asset ID khi device có giá trị không? (B61 chỉ thấy camera có Fixed Asset ID trống) | M6 |
| Q-R02 | Tiếng Ả Rập: panel Devices và dialog Move có đảo chiều phải-sang-trái (RTL) không, switch nằm bên nào? | M5 |
| Q-R03 | Phạm vi suite: có test Track/AFP/Collect/Protect/SRA không (pack header ghi "chỉ Plus", candidate J2 ghi High)? | RV-001 |

## 8. Kết quả sửa: Round 7 (2026-11-30)
Workbook `Devices_Settings_Test_Cases_V3_5_Round7.xlsx`: **130 case** (113 giữ ID, 23 case sửa, 17 case mới 114-130), validator **39/39 PASS**. Các câu hỏi mới và bảng Not covered: `DEVSET_Round7_Open_Questions_and_Exclusions.md`.
| Finding | Xử lý |
|---|---|
| RV-001 | Case 114-119 (QASRA: danh sách panel, hai switch, New Device, cột; Track/AFP/Collect/Protect: hai switch; Fixed Asset ID mang sang Collect). Phạm vi = Q-R03, tạm coi là có trong phạm vi |
| RV-002 | 120 (tiếng Pháp, chuỗi lấy từ B62), 121 (tiếng Ả Rập, RTL = Q-R02) |
| RV-003 | 122-124 (Alert Detail, Map, Reports: Q-R01) |
| RV-004 | 125 (Save khi offline: giá trị cũ còn sau reload; thông báo lỗi = Q-005) |
| RV-005 | Rút lại (finding sai) |
| RV-006, RV-007 | 091 ghi đúng text của B46; 098 ghi Archive Name cụ thể |
| RV-008 | 126 (role có Move = No: Q-R05) |
| RV-009 | 018, 019, 021, 023, 026, 033: thêm bước mở lại Device Details và đọc giá trị |
| RV-010 | 127-129 (Smartwatch, Tracker, Camera RTMP khi Require Off) |
| RV-011 | 007-011, 016, 074-077: thêm dòng Restore check (Save, reload, đọc lại) |
| RV-012, RV-013, RV-014, RV-017 | 016, 095, 063, 104: Expected ghi giá trị cụ thể (095 mở thêm Q-R04) |
| RV-015 | Bảng Not covered trong file Open Questions |
| RV-016 | 113 đổi thành Manual (Automation Suitability: No) |
| RV-018 | 130 (Delete thật cho device Archived: Q-R06) |
| RV-019 | 004: ghi rõ workspace cần chuẩn bị (v40 không còn dùng được) |

## 7. Đối chiếu với knowledge
Không có thay đổi hành vi sản phẩm: review chỉ đọc file. CONFIRMS: 038 ghi đúng bug 164111 dưới CLAR-DEVSET-001; 093/094 Merge khớp B74/B75; 003 lấy default trên workspace mới (rule default-values-fresh-item). Không cần sửa knowledge note.
