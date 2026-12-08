# NAMCONV B11 — Answer impact — 2026-12-08

**Analysis only; workbook unchanged, all cases Not Run.** Source: Vu answer 2026-12-08 (NAMCONV_BA_Answers_20261208.docx). The quotations below reproduce the supplied answer verbatim, including its observations and qualifications; they do not establish unobserved behavior. B09 references and listed ranges differ; ranges below include dependencies, not a claim that every assertion is blocked. B09 baseline: [reconciliation](NAMCONV_B10_Reconciliation_20261207.md), [workbook](Naming_Convention_Test_Cases_NAMCONV_B09_Partial.xlsx). Proposed text is for a later authorized revision, not an executed result.

## Q-031

**Verbatim source**

```text
Q-031: 
Create (Annotation không có menu Create ở Manage)
Entry
 | Geofence
 | POI
 | Route
 | Overlay
 | Manage > Map Elements > New
 | Có trong menu (build 1250)
 | Có trong menu; tạo thật trên v40
 | Có trong menu
 | Có trong menu, mở New Overlay (Cancel, chưa Save)
 | Project > Map Elements
 | Đã tạo thật (57708, 57711)
 | Có trong menu
 | Đã tạo thật (P-R4d)
 | Có trong menu
 | Subsite > Map Elements
 | Đã tạo thật (57713, 57714)
 | Có trong menu
 | Đã tạo thật (P-R4d)
 | Có trong menu
 | Main Map, chuột phải > Create Map Element
 | Có probe, chưa rõ chi tiết
 | Có option tạo POI
 | Đã tạo thật (B24, P-R4d)
 | Ko có option trong entry này
 | Control Panel
 | Có option bên thanh trái menu map 
 | Có option bên thanh trái menu map 
 | Có option bên thanh trái menu map 
 | Không có
 | Menu chuột phải trên Main Map còn có các mục khác như Chat from Map, New Bookmark, New Emitter Location.
Annotation đi qua Main Map > Annotate: chọn Project/Subsite, bấm Start Annotating, rồi vẽ. Chưa thấy ô Name và chưa Save (Q-032 OPEN).
Edit
Entry
 | Đã quan sát
 | Manage > Map Elements > bấm tên (Overview)
 | Geofence, Route (U26, Overview có Cancel/Save). POI Details sửa tên đc và có Cancel/Save. Overlay Details sửa tên đc và có Cancel/Save
 | Project > Map Elements > tên (Overview)
 | Geofence (P-19), Route, POI Details sửa tên đc và có Cancel/Save. Overlay Details sửa tên đc và có Cancel/Save
 | Subsite > Map Elements > tên (Overview)
 | Geofence (P-11/12), Route, POI Details sửa tên đc và có Cancel/Save. Overlay Details sửa tên đc và có Cancel/Save
 | Main Map: nút Edit mode, hoặc bấm element rồi Edit trong popup
 | Route (wizard Edit Route, U25). Geofence và POI chỉ edit đc vị trí trên map. Muốn edit details phải click vô marker pop-up
 | Control Panel (Filter > team > project > Map Elements)
 | Route: Filter > end marker > Edit Details (P-R4b). Các dòng trong cây có Jump. Control Panel chủ yếu để hiển thị và lọc, không có Create.
 | Giải thích thêm:
Annotation: ko đc sửa tên và mỗi subsite/project chỉ tồn tạo 1 annotation duy nhất
```

**Cases/templates:** 301–556 Create (Manage, Project, Subsite, Main Map variants); 557–940 Edit (same-type and cross-type, four entries), plus 052–060. B09 301 and 365 retain Q-031 availability; 749 assumes Main Map name-edit entry.
**Proposal:** rewrite Expected for only explicitly listed menu/entry availability and observed editable Details: “The named entry offers the stated type; where Details name editing is stated, the Name field is editable and Cancel/Save are present.” Keep NEEDS CLARIFICATION for availability or save/persistence not stated, and for Main Map location editing versus popup Details. Control Panel Create rows say options on left map menu while Edit explanation says Control Panel has no Create: identify whether left menu is separate from Control Panel before mapping. Annotation entry belongs to Q-032.

## Q-032 — Annotation

**Verbatim source** (explanation under Q-031):

> Annotation: ko đc sửa tên và mỗi subsite/project chỉ tồn tạo 1 annotation duy nhất

**Cases/templates:** 941–944, Unique On/Off × unique/duplicate editable name. B09 asks whether editable name and uniqueness apply.
**Proposal:** rewrite Expected as “Annotation name cannot be edited; each Subsite/Project has only one Annotation.” Re-scope the four name-edit/duplicate templates: the proposed editable-name operation is inapplicable. Keep NEEDS CLARIFICATION for whether an internal/display name exists, how the Unique Map toggle applies, and how the one-annotation limit is enforced; no guessed message.

## Q-023

**Verbatim source**

```text
Q-023:
Bản ghi
 | Vị trí
 | Trạng thái
 | Tên
 | ID gốc (143344)
 | Destination
 | Active
 | Tên mới, tức tên nhập trong bước Access. Ở lần probe này là tên nhập tay AI_QA_TEST_NAMR12_ACTIVE.
 | ID mới (143345)
 | Source
 | Archived
 | Archive Name, mặc định <tên cũ> - Archived yyyy/MM/dd (ví dụ AI_QA_TEST_NAMR12_A - Archived 2026/12/03).
 |
```

**Cases/templates:** 093–094; 207–298 archive branches; 961–1120 and 1141–1440 referenced archive/guard cases. B09 093/094 ask for names and identity; 207 leaves archive naming open.
**Proposal:** rewrite scoped Expected as “Original ID is Active at destination with the name entered at Access; new ID is Archived at source with Archive Name, default <old name> - Archived yyyy/MM/dd.” Keep NEEDS CLARIFICATION on whether Archive Name is editable, which date/time zone applies, and whether every Rename/Unique, single/bulk and entry variant shares that default. The source example is an observation and does not say all variants; B09 cannot yet assert a universal archived name.

## Q-028

**Verbatim source**

```text
Q-028
Expected đã thống nhất (QA lead)
CLAR-DEVSET-R49: áp Expected của Camera cho Smartphone, Smartwatch, Tracker. Đây là Expected để viết case, chưa phải kết quả chạy; 6 tổ hợp (3 loại × On/Off) vẫn NOT TESTED.
CLAR-NAMCONV-039/040: Map Move dùng cùng quy tắc Unique On/Off với Move thường. Unique On thì chặn tên trùng, Unique Off thì cho trùng
```

**Cases/templates:** 070–081, 235–266, 1121–1280, and edge references 1449, 1461, 1472, 1483, 1494, 1499–1542, 1549, 1560, 1571, 1582. B09 070 still asks if entry completes.
**Proposal:** rewrite Expected for Camera-derived Smartphone/Smartwatch/Tracker Unique On/Off as “Unique On blocks a duplicate; Unique Off permits a duplicate,” with CLAR references and Not Run. Keep NEEDS CLARIFICATION for exact Map entry, archive, access and any other naming/persistence details not in the answer; device type derivation is not proof that a particular entry exists.

## Q-029

**Verbatim source**

```text
Q-029 
Giống nhau
```

**Cases/templates:** 082–084, 267–298, 1281–1440 and dashboard edge references 1449, 1461, 1472, 1483, 1494, 1505, 1516, 1527, 1538, 1543–1586. B09 082 expects generated name but asks whether the specific entry completes.
**Proposal:** “Dashboard Move follows Manage Move naming and validation” only at the level of the stated answer. Keep NEEDS CLARIFICATION because “Giống nhau” does not specify both dashboard routes, supported types, archive, persistence or all toggle combinations; do not assume entry availability or successful Save.

## Q-018

**Verbatim source**

```text
Q-018
Kì vọng là show error message “The Name is already in use.”
```

**Cases/templates:** 057–060 and duplicate-edit references in 382–940 (157 Q references; exact list in B10). B09 057 rejects duplicate but leaves required feedback open.
**Proposal:** rewrite Expected as “Show error message ‘The Name is already in use.’” Retain the existing rejection requirement where independently sourced; keep NEEDS CLARIFICATION for placement, timing and whether blocking must occur client-side. Do not infer a bug fix or a new execution.

## Q-036

**Verbatim source**

```text
Q-036
Lấy kết quả quan sát làm expect
```

**Cases/templates:** 1445–1449 and 1455–1586 edge templates, particularly empty Target versus IMEI/Serial, Model, Project/Subsite and Fixed Asset ID. B09 1461 already expects no extra separator in displayed Target None preview, while 1445–1446 remain open.
**Proposal:** rewrite scoped preview Expected as “Target None is omitted without an extra separator,” for the documented observed positions; apply existing approved derivation only within its scope. Keep NEEDS CLARIFICATION for genuinely missing other values, saved-name persistence and unobserved conditions: “Lấy kết quả quan sát” does not create observations.

## Q-038

**Verbatim source**

```text
Q-038
Rename
 | Unique Device
 | Cách đặt tên
 | Kết quả
 | Nguồn
 | On
 | On
 | Tự sinh trùng thiết bị Active (141125)
 | Save bị khoá. Sau blur hiện "The Device Name is already in use."
 | P-NAM13-2
 | On
 | Off
 | Tự sinh trùng (cùng ca)
 | Save vẫn bật và Save xong. List hiện 143346 và 141125 cùng tên, cùng destination, đều Active.
 | P-NAM13-3
 | Off
 | On
 | Nhập tay trùng Camera Active ở destination
 | "The Device Name is already in use.", Save bị khoá. Đổi lại tên không trùng thì Save được; sau reload ID 143354 Active ở destination với tên gốc.
 | P-NAM-20261204 (Rename Off)
 | Off
 | Off
 | Nhập tay trùng Camera Active ở destination
 | Save vẫn bật. Sau reload Smartphone 143356 và Camera 23152 và 23153 cùng tên, cùng destination, đều Active.
 | P-NAM-20261203 (Rename Off, Unique Off)
 | On
 | On
 | Nhập tay trùng Camera 23325
 | Báo trùng, Save bị khoá.
 | Probe Q36–Q38
 |
```

**Cases/templates:** 048, 1450–1453 and 1455–1586, four Rename × Unique templates per type/entry. B09 1450 leaves manual and error presentation open; 1451 assumes reload despite source observing list only; 1452–1453 cover manual no-Archive cases.
**Proposal:** rewrite the five specifically supplied scenarios exactly as quoted, including blur/message for generated On/On, list result for generated On/Off, and reload only where stated. Keep NEEDS CLARIFICATION for On/Off manual duplicate, Off/On and Off/Off generated-name applicability, archive, other collision scopes/entries, and reload where not observed. On/On manual wording only says duplicate reported and Save locked; exact wording is not stated in that row.

## Q-037

**Verbatim source**

```text
Q-037
Rename
 | Unique
 | Loại / Archive
 | Kết quả
 | Nguồn
 | On
 | On
 | 2 Camera (23325, 23326), không archive
 | Sau Save, cả hai ID vẫn Active, giữ tên gốc, chỉ đổi destination. Tên không tự sinh lại theo Parts.
 | P-NAM-20261203 (Q37)
 | Off
 | On
 | Cùng 2 Camera, Move ngược về source
 | Giữ tên, project về source.
 | P-NAM-20261203 (Q37)
 | Off
 | On
 | 2 Smartphone (143709, 143710), không archive
 | Sau Save và reload, cả hai Active ở destination với tên gốc.
 | P-NAM-20261204
 | On
 | On
 | 2 Smartphone (143347, 143348), có archive
 | Save bị khoá sau khi destination load, không có giải thích. Nguyên nhân chưa xác định.
 | P-NAM14
 | On
 | Off
 | Cùng 2 Smartphone, có archive, Target None
 | Save được. ID gốc Active ở destination với tên gốc. ID mới 143349 và 143350 Archived ở source, tên = tên gốc + - Archived 2026/12/03.
 | P-NAM14
 | Với Rename On, bulk không sinh lại tên theo Parts, khác single Move (single Move có ô Device Name sinh theo Parts). Tức Rename On không có tác dụng trong Bulk Move, ít nhất trong các ca đã chạy.
Tên Archived của bulk khớp mẫu mặc định đã thấy ở single Move: <tên> - Archived yyyy/MM/dd.
```

**Cases/templates:** 1441–1442 and 1455–1586 Bulk Rename On/Off templates (four types × Manage, Main Map, Dashboard); 1443/1444 absent. B09 1441 and 1455 already say no-Archive Unique On retains names and leave other combinations open.
**Proposal:** rewrite scoped Expected as “In the cited Bulk cases, original IDs retain their original names at destination; Rename On did not regenerate names from Parts.” For cited Smartphone Archive On/Off Unique Off, original IDs remain Active at destination with original names and new IDs Archived at source with the stated dated name. Keep NEEDS CLARIFICATION for Archive Rename On/Unique On: disabled Save has unknown cause, not an approved rejection; other types, entries and combinations lack a result. No universal Bulk rule follows from “ít nhất trong các ca đã chạy.”

## Q-030

**Verbatim source**

```text
Q-030
Lấy kết quả quan sát, và áp dụng tương tự cho những vị trí khác
```

**Cases/templates:** 085–092 and 139–202 scoped Device Details Edit; B09 085 expects unique save/reload.
**Proposal:** retain observed Smartphone unique-save and duplicate On/Off outcomes within their documented scope, and write “apply the observed outcome similarly to the locations explicitly confirmed by Vu” only after the locations are identified. Keep NEEDS CLARIFICATION: “những vị trí khác” does not identify locations, device types, which observation or duplicate behavior, and Project was previously entry-only. Do not infer role coverage (excluded).

## Follow-up for Vu

1. Q-031: Is the left map menu part of Control Panel? Which exact Create and name-edit entry is supported for each type, especially Main Map popup vs position-only editing and Overlay?
2. Q-032: Is there a displayed/internal Annotation name, does Unique Map affect it, and how is the one-per-Project/Subsite limit enforced?
3. Q-023: Can Archive Name be edited, what date/time zone is used, and does the default apply to every single/bulk, Rename/Unique and entry combination?
4. Q-028/Q-029: Which Map and Dashboard routes, device types and Archive modes are supported? Does parity include both dashboard routes, persistence and all naming/validation combinations?
5. Q-018: Where and when must the message appear, and must duplicate rejection be client-side?
6. Q-036: What happens to other truly empty Parts, separators and the persisted name?
7. Q-038: Specify unobserved manual/generated × Rename/Unique combinations, Archive, collision scope, reload and entry coverage.
8. Q-037: What is intended when Archive + Rename On + Unique On disables Save, and what applies to other types, entries and settings?
9. Q-030: Which other locations, device types and observed operations are included in the requested derivation?

Q-013, 019, 022, 024–026, 033, 034 and 039 received no answer in this file; their previous unresolved dispositions remain. Existing fresh-workspace default gate, fixture authorization, export, residue, excluded role scope and release gates remain as in B10. No UI, ADO, product data or workbook changed.
