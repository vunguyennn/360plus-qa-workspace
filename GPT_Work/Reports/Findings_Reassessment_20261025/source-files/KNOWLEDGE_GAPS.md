# Knowledge Gaps và Conflicts

Các issue được mô tả theo bằng chứng có sẵn. “Thiếu tài liệu trong bộ này” không khẳng định sản phẩm thiếu chức năng. Owner/target date/resolution: CHƯA ĐƯỢC CẤP. Không có conflict nào được tự giải quyết.

<a id="gap-001"></a>

## GAP-001 — SOURCE

| Field | Value |
|---|---|
| Priority | Critical |
| Classification | Missing documentation |
| Missing/conflicting | Chỉ lấy lại trực tiếp 5 Markdown; module 01–08 dùng bản cục bộ ngày 2026-10-23. Không xác nhận được đầy đủ 16 file của lượt upload đầu. |
| Affected modules | SOURCE |
| QA impact | Có thể chọn sai expected result, thiếu coverage hoặc kết luận bug không có baseline. |
| Evidence | Thread trả attachment metadata hữu hạn; nguồn cục bộ vẫn đọc được. |
| Source requiring clarification | Thread trả attachment metadata hữu hạn; nguồn cục bộ vẫn đọc được. |
| Clarification question | Danh sách upload gốc và checksum module 01–08 có khớp snapshot cục bộ không? |
| Status | OPEN — chưa xác minh |

<a id="gap-002"></a>

## GAP-002 — ALL

| Field | Value |
|---|---|
| Priority | Critical |
| Classification | Version mismatch |
| Missing/conflicting | Không có current approved requirement/AC và build mapping cho checklist 4.7, portal 4.2 và guide snapshot 2026-10-23. |
| Affected modules | ALL |
| QA impact | Có thể chọn sai expected result, thiếu coverage hoặc kết luận bug không có baseline. |
| Evidence | Tên file ghi release; không có bằng chứng phê duyệt áp dụng hiện hành. |
| Source requiring clarification | Tên file ghi release; không có bằng chứng phê duyệt áp dụng hiện hành. |
| Clarification question | Build nào đang là đối tượng QA và AC/release checklist nào được phê duyệt? |
| Status | OPEN — chưa xác minh |

<a id="gap-003"></a>

## GAP-003 — Portal AD

| Field | Value |
|---|---|
| Priority | High |
| Classification | Conflicting requirement |
| Missing/conflicting | Integrations - Global Settings!D3 vừa ghi Sync Rate limits 10–1440 vừa ghi Currently có thể đặt 0 và không thấy AD Group. |
| Affected modules | Portal AD |
| QA impact | Có thể chọn sai expected result, thiếu coverage hoặc kết luận bug không có baseline. |
| Evidence | Cùng một expected-result cell chứa constraint và historical observation khác nhau. |
| Source requiring clarification | Cùng một expected-result cell chứa constraint và historical observation khác nhau. |
| Clarification question | 0 có được phép không, và note này là bug hay requirement đã duyệt? |
| Status | OPEN — chưa xác minh |

<a id="gap-004"></a>

## GAP-004 — Alert Center

| Field | Value |
|---|---|
| Priority | High |
| Classification | Conflicting requirement |
| Missing/conflicting | Alert Center!D7 vừa yêu cầu Filter panel/click Filter icon, vừa ghi remove table toolbar filter icon button and sidebar. |
| Affected modules | Alert Center |
| QA impact | Có thể chọn sai expected result, thiếu coverage hoặc kết luận bug không có baseline. |
| Evidence | Checklist 4.7, cùng một cell. |
| Source requiring clarification | Checklist 4.7, cùng một cell. |
| Clarification question | Design/AC nào áp dụng cho Action Alert filters và phần nào đã obsolete? |
| Status | OPEN — chưa xác minh |

<a id="gap-005"></a>

## GAP-005 — Portal Audit Reports

| Field | Value |
|---|---|
| Priority | High |
| Classification | Incomplete business rule |
| Missing/conflicting | Audit Reports!D4 ghi From field không được nhỏ hơn To field; có thể đảo điều kiện nhưng không được tự sửa. |
| Affected modules | Portal Audit Reports |
| QA impact | Có thể chọn sai expected result, thiếu coverage hoặc kết luận bug không có baseline. |
| Evidence | Checklist portal 4.2, date-range wording. |
| Source requiring clarification | Checklist portal 4.2, date-range wording. |
| Clarification question | Quan hệ chính xác giữa From/To là gì, có cho phép cùng timestamp và timezone nào? |
| Status | OPEN — chưa xác minh |

<a id="gap-006"></a>

## GAP-006 — Portal Rules

| Field | Value |
|---|---|
| Priority | High |
| Classification | Conflicting requirement |
| Missing/conflicting | Rules!B2 là Tools > Rules nhưng C2/D2 mô tả access System Notifications. |
| Affected modules | Portal Rules |
| QA impact | Có thể chọn sai expected result, thiếu coverage hoặc kết luận bug không có baseline. |
| Evidence | Checklist portal 4.2, row 2. |
| Source requiring clarification | Checklist portal 4.2, row 2. |
| Clarification question | Permission của Tools > Rules có giống System Notifications hay đây là copy/paste defect? |
| Status | OPEN — chưa xác minh |

<a id="gap-007"></a>

## GAP-007 — Portal

| Field | Value |
|---|---|
| Priority | High |
| Classification | Unclear role/permission |
| Missing/conflicting | System Viewer được xem Workspaces nhưng case create không ghi role tiền điều kiện. Không suy ra System Viewer được create. |
| Affected modules | Portal |
| QA impact | Có thể chọn sai expected result, thiếu coverage hoặc kết luận bug không có baseline. |
| Evidence | Workspaces!D2:D3; Security sheet; Services!D2 có phân biệt view/restart. |
| Source requiring clarification | Workspaces!D2:D3; Security sheet; Services!D2 có phân biệt view/restart. |
| Clarification question | Cung cấp role-action matrix cho System Admin/System Viewer và custom roles? |
| Status | OPEN — chưa xác minh |

<a id="gap-008"></a>

## GAP-008 — Devices

| Field | Value |
|---|---|
| Priority | High |
| Classification | Missing integration details |
| Missing/conflicting | 84 deviceHelp links chỉ có catalog; chưa review từng model/capability/firmware. |
| Affected modules | Devices |
| QA impact | Có thể chọn sai expected result, thiếu coverage hoặc kết luận bug không có baseline. |
| Evidence | DEVICE_REFERENCE_LINKS và module Devices. |
| Source requiring clarification | DEVICE_REFERENCE_LINKS và module Devices. |
| Clarification question | Model ưu tiên và bộ command/config/ACK contract theo firmware là gì? |
| Status | OPEN — chưa xác minh |

<a id="gap-009"></a>

## GAP-009 — Rules / Operational Log

| Field | Value |
|---|---|
| Priority | High |
| Classification | Missing documentation |
| Missing/conflicting | User Guide snapshot không xác nhận Operational Log có trigger Note Submitted. |
| Affected modules | Rules / Operational Log |
| QA impact | Có thể chọn sai expected result, thiếu coverage hoặc kết luận bug không có baseline. |
| Evidence | 10_Source_Precedence_and_QA_Loading; 06_Alerts_and_Rules. |
| Source requiring clarification | 10_Source_Precedence_and_QA_Loading; 06_Alerts_and_Rules. |
| Clarification question | Story Operational Log và current bug/AC nào điều khiển trigger new/edit log? |
| Status | OPEN — chưa xác minh |

<a id="gap-010"></a>

## GAP-010 — Dashboards

| Field | Value |
|---|---|
| Priority | High |
| Classification | Version mismatch |
| Missing/conflicting | Checklist Dashboard bao gồm widget/layout legacy; không tự nhập shared-controls Interactive vào legacy. |
| Affected modules | Dashboards |
| QA impact | Có thể chọn sai expected result, thiếu coverage hoặc kết luận bug không có baseline. |
| Evidence | Dashboard sheet so với module 04 và guide Dashboards. |
| Source requiring clarification | Dashboard sheet so với module 04 và guide Dashboards. |
| Clarification question | Build hỗ trợ layout nào và AC cho từng widget/framework ở đâu? |
| Status | OPEN — chưa xác minh |

<a id="gap-011"></a>

## GAP-011 — Release Notes

| Field | Value |
|---|---|
| Priority | High |
| Classification | Outdated information |
| Missing/conflicting | Source ghi December 2026 v5.0 sau ngày snapshot và ngày xử lý 2026-10-24; deployment chưa được xác nhận. |
| Affected modules | Release Notes |
| QA impact | Có thể chọn sai expected result, thiếu coverage hoặc kết luận bug không có baseline. |
| Evidence | 10_Source_Precedence_and_QA_Loading. |
| Source requiring clarification | 10_Source_Precedence_and_QA_Loading. |
| Clarification question | Release note là planned hay released? Có deployment/build evidence nào? |
| Status | OPEN — chưa xác minh |

<a id="gap-012"></a>

## GAP-012 — ALL

| Field | Value |
|---|---|
| Priority | High |
| Classification | Missing test data |
| Missing/conflicting | Chưa có approved QA recipients, account-role fixtures, devices, firmware, timezone dataset và build baseline. |
| Affected modules | ALL |
| QA impact | Có thể chọn sai expected result, thiếu coverage hoặc kết luận bug không có baseline. |
| Evidence | Các guide/checklist không phải live fixture manifest. |
| Source requiring clarification | Các guide/checklist không phải live fixture manifest. |
| Clarification question | Ai cấp fixture và môi trường QA an toàn cho từng scenario? |
| Status | OPEN — chưa xác minh |

<a id="gap-013"></a>

## GAP-013 — Portal Integrations

| Field | Value |
|---|---|
| Priority | High |
| Classification | Missing integration details |
| Missing/conflicting | Checklist chứa giá trị credential/token dạng mẫu hoặc thật; derivative phải che giá trị, không được tái sử dụng. |
| Affected modules | Portal Integrations |
| QA impact | Có thể chọn sai expected result, thiếu coverage hoặc kết luận bug không có baseline. |
| Evidence | Mapping Providers và integration cells; chỉ giữ locator trong tài liệu. |
| Source requiring clarification | Mapping Providers và integration cells; chỉ giữ locator trong tài liệu. |
| Clarification question | Owner xác nhận placeholder và cung cấp credential qua kênh quản lý secret nào? |
| Status | OPEN — chưa xác minh |

<a id="gap-014"></a>

## GAP-014 — ALL

| Field | Value |
|---|---|
| Priority | Medium |
| Classification | Unverified navigation |
| Missing/conflicting | Nhiều nguồn chỉ có tên module/sheet; thiếu entry route và alternate entry point được xác nhận. |
| Affected modules | ALL |
| QA impact | Có thể chọn sai expected result, thiếu coverage hoặc kết luận bug không có baseline. |
| Evidence | QA_NAVIGATION_GUIDE đánh dấu từng sheet. |
| Source requiring clarification | QA_NAVIGATION_GUIDE đánh dấu từng sheet. |
| Clarification question | Cung cấp navigation capture theo build/role cho các route chưa rõ? |
| Status | OPEN — chưa xác minh |

<a id="gap-015"></a>

## GAP-015 — Exports

| Field | Value |
|---|---|
| Priority | Medium |
| Classification | Unclear configuration |
| Missing/conflicting | Include Header, hidden columns và export schema phụ thuộc màn hình/format; không suy rộng từ Users CSV. |
| Affected modules | Exports |
| QA impact | Có thể chọn sai expected result, thiếu coverage hoặc kết luận bug không có baseline. |
| Evidence | 07_Reports_Exports_and_Audit; Users!D7; Alert Center!D6. |
| Source requiring clarification | 07_Reports_Exports_and_Audit; Users!D7; Alert Center!D6. |
| Clarification question | AC hiện hành cho header/visible columns ở từng format/report là gì? |
| Status | OPEN — chưa xác minh |

<a id="gap-016"></a>

## GAP-016 — Supporting references

| Field | Value |
|---|---|
| Priority | Medium |
| Classification | Missing documentation |
| Missing/conflicting | Các đường dẫn F:\Claude trong Markdown không có file tại đường dẫn đó trong phiên này; ảnh/video/Figma/SharePoint không review. |
| Affected modules | Supporting references |
| QA impact | Có thể chọn sai expected result, thiếu coverage hoặc kết luận bug không có baseline. |
| Evidence | README và các module. |
| Source requiring clarification | README và các module. |
| Clarification question | Bản canonical của story/requirements hỗ trợ có thể được đính kèm kèm revision nào? |
| Status | OPEN — chưa xác minh |

## Gaps theo sheet

| Source | Confirmed documentation deficiency | Why it matters | Question | Priority |
|---|---|---|---|---|
| 360 Aware Release 4.7 checklist(4).xlsx / Users | Rows thiếu D: 3, 18 | Không đủ cơ sở xác định expected result hiện hành cho toàn bộ coverage | Cung cấp AC/build, role và fixture cho từng coverage item; row có D trống là section header hay case thiếu expected? | High |
| 360 Aware Release 4.7 checklist(4).xlsx / Playback | Không thiếu D trong các row đã trích; applicability/role/fixture vẫn chưa được xác nhận | Không đủ cơ sở xác định expected result hiện hành cho toàn bộ coverage | Cung cấp AC/build, role và fixture cho từng coverage item; row có D trống là section header hay case thiếu expected? | Medium |
| 360 Aware Release 4.7 checklist(4).xlsx / Teams | Rows thiếu D: 20 | Không đủ cơ sở xác định expected result hiện hành cho toàn bộ coverage | Cung cấp AC/build, role và fixture cho từng coverage item; row có D trống là section header hay case thiếu expected? | High |
| 360 Aware Release 4.7 checklist(4).xlsx / Devices | Rows thiếu D: 14, 15, 30, 46, 68, 72, 74, 78, 83, 91, 99, 100, 106, 114, 115, 121, 126, 134, 137, 139, 140, 146, 157, 160, 164, 165, 173, 176, 177, 184, 186, 187, 194 | Không đủ cơ sở xác định expected result hiện hành cho toàn bộ coverage | Cung cấp AC/build, role và fixture cho từng coverage item; row có D trống là section header hay case thiếu expected? | High |
| 360 Aware Release 4.7 checklist(4).xlsx / Subsites | Rows thiếu D: 4, 21, 27 | Không đủ cơ sở xác định expected result hiện hành cho toàn bộ coverage | Cung cấp AC/build, role và fixture cho từng coverage item; row có D trống là section header hay case thiếu expected? | High |
| 360 Aware Release 4.7 checklist(4).xlsx / Project | Rows thiếu D: 25, 26, 34, 85, 107, 109, 114, 125, 136, 147, 155, 165, 173, 181, 183, 190, 195, 205, 214, 221 | Không đủ cơ sở xác định expected result hiện hành cho toàn bộ coverage | Cung cấp AC/build, role và fixture cho từng coverage item; row có D trống là section header hay case thiếu expected? | High |
| 360 Aware Release 4.7 checklist(4).xlsx / Sites | Rows thiếu D: 16, 20 | Không đủ cơ sở xác định expected result hiện hành cho toàn bộ coverage | Cung cấp AC/build, role và fixture cho từng coverage item; row có D trống là section header hay case thiếu expected? | High |
| 360 Aware Release 4.7 checklist(4).xlsx / Alert Center | Rows thiếu D: 3 | Không đủ cơ sở xác định expected result hiện hành cho toàn bộ coverage | Cung cấp AC/build, role và fixture cho từng coverage item; row có D trống là section header hay case thiếu expected? | High |
| 360 Aware Release 4.7 checklist(4).xlsx / Tracker | Rows thiếu D: 4, 15 | Không đủ cơ sở xác định expected result hiện hành cho toàn bộ coverage | Cung cấp AC/build, role và fixture cho từng coverage item; row có D trống là section header hay case thiếu expected? | High |
| 360 Aware Release 4.7 checklist(4).xlsx / Activity | Rows thiếu D: 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12 | Không đủ cơ sở xác định expected result hiện hành cho toàn bộ coverage | Cung cấp AC/build, role và fixture cho từng coverage item; row có D trống là section header hay case thiếu expected? | High |
| 360 Aware Release 4.7 checklist(4).xlsx / Dashboard | Rows thiếu D: 7 | Không đủ cơ sở xác định expected result hiện hành cho toàn bộ coverage | Cung cấp AC/build, role và fixture cho từng coverage item; row có D trống là section header hay case thiếu expected? | High |
| 360 Aware Release 4.7 checklist(4).xlsx / Rules | Rows thiếu D: 18 | Không đủ cơ sở xác định expected result hiện hành cho toàn bộ coverage | Cung cấp AC/build, role và fixture cho từng coverage item; row có D trống là section header hay case thiếu expected? | High |
| 360 Aware Release 4.7 checklist(4).xlsx / Main Collects | Không thiếu D trong các row đã trích; applicability/role/fixture vẫn chưa được xác nhận | Không đủ cơ sở xác định expected result hiện hành cho toàn bộ coverage | Cung cấp AC/build, role và fixture cho từng coverage item; row có D trống là section header hay case thiếu expected? | Medium |
| 360 Aware Release 4.7 checklist(4).xlsx / Security | Không thiếu D trong các row đã trích; applicability/role/fixture vẫn chưa được xác nhận | Không đủ cơ sở xác định expected result hiện hành cho toàn bộ coverage | Cung cấp AC/build, role và fixture cho từng coverage item; row có D trống là section header hay case thiếu expected? | Medium |
| 360 Aware Release 4.7 checklist(4).xlsx / Share live link | Không thiếu D trong các row đã trích; applicability/role/fixture vẫn chưa được xác nhận | Không đủ cơ sở xác định expected result hiện hành cho toàn bộ coverage | Cung cấp AC/build, role và fixture cho từng coverage item; row có D trống là section header hay case thiếu expected? | Medium |
| 360 Aware Release 4.7 checklist(4).xlsx / Settings | Rows thiếu D: 23, 29, 35, 41, 47, 64, 77, 88, 110, 121, 136, 153, 209, 215 | Không đủ cơ sở xác định expected result hiện hành cho toàn bộ coverage | Cung cấp AC/build, role và fixture cho từng coverage item; row có D trống là section header hay case thiếu expected? | High |
| 360 Aware Release 4.7 checklist(4).xlsx / Live link on Grid | Không thiếu D trong các row đã trích; applicability/role/fixture vẫn chưa được xác nhận | Không đủ cơ sở xác định expected result hiện hành cho toàn bộ coverage | Cung cấp AC/build, role và fixture cho từng coverage item; row có D trống là section header hay case thiếu expected? | Medium |
| 360 Aware Release 4.7 checklist(4).xlsx / Collect Reports | Rows thiếu D: 3 | Không đủ cơ sở xác định expected result hiện hành cho toàn bộ coverage | Cung cấp AC/build, role và fixture cho từng coverage item; row có D trống là section header hay case thiếu expected? | High |
| 360 Aware Release 4.7 checklist(4).xlsx / Reports & Analytics | Không thiếu D trong các row đã trích; applicability/role/fixture vẫn chưa được xác nhận | Không đủ cơ sở xác định expected result hiện hành cho toàn bộ coverage | Cung cấp AC/build, role và fixture cho từng coverage item; row có D trống là section header hay case thiếu expected? | Medium |
| 360 Aware Release 4.7 checklist(4).xlsx / 3D Map | Rows thiếu D: 3, 4, 12, 13, 17, 20, 38, 48, 52, 56, 57, 63, 68 | Không đủ cơ sở xác định expected result hiện hành cho toàn bộ coverage | Cung cấp AC/build, role và fixture cho từng coverage item; row có D trống là section header hay case thiếu expected? | High |
| 360 Aware Release 4.7 checklist(4).xlsx / Map | Rows thiếu D: 3, 4, 12, 13, 16, 21, 33, 59, 85, 89, 95, 140, 144 | Không đủ cơ sở xác định expected result hiện hành cho toàn bộ coverage | Cung cấp AC/build, role và fixture cho từng coverage item; row có D trống là section header hay case thiếu expected? | High |
| 360 Aware Release 4.7 checklist(4).xlsx / Protect | Không thiếu D trong các row đã trích; applicability/role/fixture vẫn chưa được xác nhận | Không đủ cơ sở xác định expected result hiện hành cho toàn bộ coverage | Cung cấp AC/build, role và fixture cho từng coverage item; row có D trống là section header hay case thiếu expected? | Medium |
| 360 Aware Release 4.7 checklist(4).xlsx / KML Network link | Không thiếu D trong các row đã trích; applicability/role/fixture vẫn chưa được xác nhận | Không đủ cơ sở xác định expected result hiện hành cho toàn bộ coverage | Cung cấp AC/build, role và fixture cho từng coverage item; row có D trống là section header hay case thiếu expected? | Medium |
| 360 Aware Release 4.7 checklist(4).xlsx / Switch Workspace | Không thiếu D trong các row đã trích; applicability/role/fixture vẫn chưa được xác nhận | Không đủ cơ sở xác định expected result hiện hành cho toàn bộ coverage | Cung cấp AC/build, role và fixture cho từng coverage item; row có D trống là section header hay case thiếu expected? | Medium |
| 360 Aware Release 4.7 checklist(4).xlsx / FEMA IPAWS | Không thiếu D trong các row đã trích; applicability/role/fixture vẫn chưa được xác nhận | Không đủ cơ sở xác định expected result hiện hành cho toàn bộ coverage | Cung cấp AC/build, role và fixture cho từng coverage item; row có D trống là section header hay case thiếu expected? | Medium |
| 360 Aware Release 4.7 checklist(4).xlsx / Map Elements | Rows thiếu D: 6 | Không đủ cơ sở xác định expected result hiện hành cho toàn bộ coverage | Cung cấp AC/build, role và fixture cho từng coverage item; row có D trống là section header hay case thiếu expected? | High |
| 360 Aware Release 4.7 checklist(4).xlsx / Chat | Không thiếu D trong các row đã trích; applicability/role/fixture vẫn chưa được xác nhận | Không đủ cơ sở xác định expected result hiện hành cho toàn bộ coverage | Cung cấp AC/build, role và fixture cho từng coverage item; row có D trống là section header hay case thiếu expected? | Medium |
| 360 Aware Release 4.7 checklist(4).xlsx / Popups Change | Rows thiếu D: 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 32, 33, 34, 35, 36, 39, 40, 41 | Không đủ cơ sở xác định expected result hiện hành cho toàn bộ coverage | Cung cấp AC/build, role và fixture cho từng coverage item; row có D trống là section header hay case thiếu expected? | High |
| 360 Aware Release 4.7 checklist(4).xlsx / Product Configuration | Rows thiếu D: 4, 5, 21, 23, 24, 27, 28, 30, 31, 32, 36, 46, 47 | Không đủ cơ sở xác định expected result hiện hành cho toàn bộ coverage | Cung cấp AC/build, role và fixture cho từng coverage item; row có D trống là section header hay case thiếu expected? | High |
| 360 Aware Release 4.7 checklist(4).xlsx / Command App Name | Rows thiếu D: 46, 47 | Không đủ cơ sở xác định expected result hiện hành cho toàn bộ coverage | Cung cấp AC/build, role và fixture cho từng coverage item; row có D trống là section header hay case thiếu expected? | High |
| 360 Aware Release 4.7 checklist(4).xlsx / Alerts and Notifications List | Không thiếu D trong các row đã trích; applicability/role/fixture vẫn chưa được xác nhận | Không đủ cơ sở xác định expected result hiện hành cho toàn bộ coverage | Cung cấp AC/build, role và fixture cho từng coverage item; row có D trống là section header hay case thiếu expected? | Medium |
| 360 Aware Release 4.7 checklist(4).xlsx / Numeric Info Badge | Rows thiếu D: 3, 4, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 18, 19, 20, 21, 22, 24, 25, 26, 27, 29, 30, 31, 32, 33, 34, 36, 37, 39, 40, 41, 42, 43, 44, 45, 46, 47, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 61, 62, 63 | Không đủ cơ sở xác định expected result hiện hành cho toàn bộ coverage | Cung cấp AC/build, role và fixture cho từng coverage item; row có D trống là section header hay case thiếu expected? | High |
| 360 Aware Release 4.7 checklist(4).xlsx / Sign-in Page | Không thiếu D trong các row đã trích; applicability/role/fixture vẫn chưa được xác nhận | Không đủ cơ sở xác định expected result hiện hành cho toàn bộ coverage | Cung cấp AC/build, role và fixture cho từng coverage item; row có D trống là section header hay case thiếu expected? | Medium |
| 360 Aware Release 4.7 checklist(4).xlsx / Home Screen | Rows thiếu D: 20 | Không đủ cơ sở xác định expected result hiện hành cho toàn bộ coverage | Cung cấp AC/build, role và fixture cho từng coverage item; row có D trống là section header hay case thiếu expected? | High |
| 360 Aware Release 4.7 checklist(4).xlsx / Smart Search  | Rows thiếu D: 6, 11, 18, 30 | Không đủ cơ sở xác định expected result hiện hành cho toàn bộ coverage | Cung cấp AC/build, role và fixture cho từng coverage item; row có D trống là section header hay case thiếu expected? | High |
| 360 Aware Release 4.7 checklist(4).xlsx / Favorite | Không thiếu D trong các row đã trích; applicability/role/fixture vẫn chưa được xác nhận | Không đủ cơ sở xác định expected result hiện hành cho toàn bộ coverage | Cung cấp AC/build, role và fixture cho từng coverage item; row có D trống là section header hay case thiếu expected? | Medium |
| 360 Aware Release 4.7 checklist(4).xlsx / Task Lists | Không thiếu D trong các row đã trích; applicability/role/fixture vẫn chưa được xác nhận | Không đủ cơ sở xác định expected result hiện hành cho toàn bộ coverage | Cung cấp AC/build, role và fixture cho từng coverage item; row có D trống là section header hay case thiếu expected? | Medium |
| 360 Aware Release 4.7 checklist(4).xlsx / Resources | Không thiếu D trong các row đã trích; applicability/role/fixture vẫn chưa được xác nhận | Không đủ cơ sở xác định expected result hiện hành cho toàn bộ coverage | Cung cấp AC/build, role và fixture cho từng coverage item; row có D trống là section header hay case thiếu expected? | Medium |
| Check list portal 4.2(4).xlsx / Overview | Không thiếu D trong các row đã trích; applicability/role/fixture vẫn chưa được xác nhận | Không đủ cơ sở xác định expected result hiện hành cho toàn bộ coverage | Cung cấp AC/build, role và fixture cho từng coverage item; row có D trống là section header hay case thiếu expected? | Medium |
| Check list portal 4.2(4).xlsx / Workspaces | Không thiếu D trong các row đã trích; applicability/role/fixture vẫn chưa được xác nhận | Không đủ cơ sở xác định expected result hiện hành cho toàn bộ coverage | Cung cấp AC/build, role và fixture cho từng coverage item; row có D trống là section header hay case thiếu expected? | Medium |
| Check list portal 4.2(4).xlsx / Portal Users | Không thiếu D trong các row đã trích; applicability/role/fixture vẫn chưa được xác nhận | Không đủ cơ sở xác định expected result hiện hành cho toàn bộ coverage | Cung cấp AC/build, role và fixture cho từng coverage item; row có D trống là section header hay case thiếu expected? | Medium |
| Check list portal 4.2(4).xlsx / Integrations - Global Settings | Không thiếu D trong các row đã trích; applicability/role/fixture vẫn chưa được xác nhận | Không đủ cơ sở xác định expected result hiện hành cho toàn bộ coverage | Cung cấp AC/build, role và fixture cho từng coverage item; row có D trống là section header hay case thiếu expected? | Medium |
| Check list portal 4.2(4).xlsx / Mapping Providers - G.Settings | Không thiếu D trong các row đã trích; applicability/role/fixture vẫn chưa được xác nhận | Không đủ cơ sở xác định expected result hiện hành cho toàn bộ coverage | Cung cấp AC/build, role và fixture cho từng coverage item; row có D trống là section header hay case thiếu expected? | Medium |
| Check list portal 4.2(4).xlsx / Security - G.Settings | Không thiếu D trong các row đã trích; applicability/role/fixture vẫn chưa được xác nhận | Không đủ cơ sở xác định expected result hiện hành cho toàn bộ coverage | Cung cấp AC/build, role và fixture cho từng coverage item; row có D trống là section header hay case thiếu expected? | Medium |
| Check list portal 4.2(4).xlsx / Trackers - G.Settings | Không thiếu D trong các row đã trích; applicability/role/fixture vẫn chưa được xác nhận | Không đủ cơ sở xác định expected result hiện hành cho toàn bộ coverage | Cung cấp AC/build, role và fixture cho từng coverage item; row có D trống là section header hay case thiếu expected? | Medium |
| Check list portal 4.2(4).xlsx / Services | Không thiếu D trong các row đã trích; applicability/role/fixture vẫn chưa được xác nhận | Không đủ cơ sở xác định expected result hiện hành cho toàn bộ coverage | Cung cấp AC/build, role và fixture cho từng coverage item; row có D trống là section header hay case thiếu expected? | Medium |
| Check list portal 4.2(4).xlsx / Audit Reports | Không thiếu D trong các row đã trích; applicability/role/fixture vẫn chưa được xác nhận | Không đủ cơ sở xác định expected result hiện hành cho toàn bộ coverage | Cung cấp AC/build, role và fixture cho từng coverage item; row có D trống là section header hay case thiếu expected? | Medium |
| Check list portal 4.2(4).xlsx / Reports | Không thiếu D trong các row đã trích; applicability/role/fixture vẫn chưa được xác nhận | Không đủ cơ sở xác định expected result hiện hành cho toàn bộ coverage | Cung cấp AC/build, role và fixture cho từng coverage item; row có D trống là section header hay case thiếu expected? | Medium |
| Check list portal 4.2(4).xlsx / Rules | Không thiếu D trong các row đã trích; applicability/role/fixture vẫn chưa được xác nhận | Không đủ cơ sở xác định expected result hiện hành cho toàn bộ coverage | Cung cấp AC/build, role và fixture cho từng coverage item; row có D trống là section header hay case thiếu expected? | Medium |
| Check list portal 4.2(4).xlsx / Security | Không thiếu D trong các row đã trích; applicability/role/fixture vẫn chưa được xác nhận | Không đủ cơ sở xác định expected result hiện hành cho toàn bộ coverage | Cung cấp AC/build, role và fixture cho từng coverage item; row có D trống là section header hay case thiếu expected? | Medium |
| Check list portal 4.2(4).xlsx / System Notifications | Không thiếu D trong các row đã trích; applicability/role/fixture vẫn chưa được xác nhận | Không đủ cơ sở xác định expected result hiện hành cho toàn bộ coverage | Cung cấp AC/build, role và fixture cho từng coverage item; row có D trống là section header hay case thiếu expected? | Medium |
