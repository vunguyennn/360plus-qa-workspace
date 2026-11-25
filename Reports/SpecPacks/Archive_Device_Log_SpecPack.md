# Spec Pack: Manage > Devices > [Device] > Log > Archive Device Log Records (Story 160252, PLUS-5011 R5.0)

> Template v2. Muc 1-8 duoc dung tu ADO (story + 9 task + 45 bug, tat ca Closed) va gan tag `[REQ ADO nnn]` / `[GUESS]`. **Muc 2A (quet chi doc) va 2B (full flow Archive/Restore/Undo/audit) la ket qua UI that tren build 5.0.0.1156 (2026-11-17)**, tag `[UI 5.0.0.1156]`. Chua quet: user khong co quyen Archive, file Export, mobile, Dark Mode/layout, nhieu trang/log realtime (xem "Chua quet" cuoi muc 2B).
> Khong ghi mat khau, token, cookie, response link hay duong dan `Account\`. Mot so bug co credential trong Repro Steps; da loai bo khoi pack.

| Field | Value |
|---|---|
| Owner | Claude (doc ADO) |
| Reviewer | Vu Nguyen |
| Date | 2026-11-17 |
| Build (Avatar > About) | 5.0.0.1156 (doc 2026-11-17, da ghi vao Workspace\QA_Build_Version.md) |
| Environment | https://qaweb360plus.360awareqa.com/ |
| Account / role used | Account QA mac dinh, ten hien thi "Vu Nguyen Testing' User 23" (co quyen thay filter Status va menu Archive) |
| Related ADO items | Story 160252; Task 160253, 160254, 160255, 160256, 160257 (FE) va 160905, 160906, 160907, 160908 (BE); 45 bug (muc 7) |
| Status | Reviewed by Claude vs ADO live (2026-11-17), UI vong 2 (2D, build 1156) va vong 3 (2E, build 1160); cho Vu Nguyen approve. CLAR-003: hanh vi quan sat dung lam expected. Con mo: Q3 (mobile), Q6 phan bulk max, Q8 (scope, theo K7), layout X1-X8 |
| Suggested ID prefix | TC-DLA- |
| Attached files | Khong. Figma: link o task 160257 va 160256 (khong mo duoc tu ChatGPT, can export hinh neu muon dung) |

**Tags:** `[REQ ADO nnn]` = requirement/comment/bug expected result co ID · `[GUESS]` = suy dien, can BA xac nhan.
**ADO as of 2026-11-17:** revision cua 54 item con khop ban doc live (da doi chieu). Moi item State = Closed. Closed khong chung minh fix da trien khai: bug nao con comment "still error" duoc danh dau o muc 7.
**Scope:** story ap dung cho Plus, Track, Protect, Collect, AFP (story 160252). QA team chi test 360 Plus tren QA URL; cac san pham khac = ngoai pham vi (K7).
**Phan cong task:** 160253/160254 = Security Roles (UI + dialog); 160255 = Audit Trails; 160256 = mockup (Figma) ; 160257 = Device Log (UI/hanh vi chinh). BE twin 160905-160908 la ban copy ("Copied from #...") cua cac task tren; 160908 la ban cu hon cua 160257 (11 muc, co "select individual or multiple", Rev 11 so voi Rev 30). **Dung 160257 lam nguon chinh.**

---

## 1. Requirement baseline
| ID | Statement | Source | Tag |
|---|---|---|---|
| R1 | Workspace administrator archive duoc cac Device Log Entry da chon; entry archived khong con hien thi cho user khong co quyen Archive Records, nhung noi dung goc van duoc giu cho audit/evidence. | Story 160252 | [REQ ADO 160252] |
| R2 | Archive la chuyen trang thai record Active -> Archived, khong phai xoa. Noi dung goc cua log khong doi; trang thai archive la system metadata. | 160257 (Archive State) | [REQ ADO 160257] |
| R3 | User co Archive Records: archive, nhin thay (visually identify), xem va restore Archived Device Log Entry. | 160257 #1-4 | [REQ ADO 160257] |
| R4 | User co Archive Records: loc Device Log theo Status (Active, Archived). Clear filter Status thi hien ca Active va Archived. | 160257 AC | [REQ ADO 160257] |
| R5 | Archived entry bi an khoi Device Log mac dinh (active log). | 160257 AC | [REQ ADO 160257] |
| R6 | User khong co Archive Records khong xem duoc Archived entry trong Device Log. | 160257 AC | [REQ ADO 160257] |
| R7 | Archived entry chi search duoc khi Status filter gom Archived (chon Archived hoac clear filter Status). | 160257 AC | [REQ ADO 160257] |
| R8 | Archived entry bi loai khoi Reports & Analytics > Logs cho user khong co Archive Records. | 160257 AC | [REQ ADO 160257] |
| R9 | Sanitized export chi gom Active entry, loai Archived. | 160257 AC | [REQ ADO 160257] |
| R10 | User co Archive Records co the dua Archived entry vao internal export khi Status filter gom Archived. | 160257 AC | [REQ ADO 160257] |
| R11 | Archive va Restore tao audit log trong Audit Trails > Record Management. | 160257 AC, 160255 | [REQ ADO 160255] |
| R12 | Sau Archive/Restore, user nhan toast khong chan (khoang 4-5 giay) co Undo. | 160257 AC | [REQ ADO 160257] |
| R13 | Toast khac nhau theo hanh dong: Archive "Device log archived."; Restore "Device log restored."; Bulk Archive "[#] device log entries archived."; Bulk Restore "[#] device log entries restored." Icon Archive/Restore chuan. Bulk chi hien 1 toast tong hop, so luong = so entry thuc su thay doi. | 160257 + comment 2026-08-28 | [REQ ADO 160257] |
| R14 | Undo dao hanh dong ghi trong toast; voi bulk, Undo chi ap dung cho cac entry da bi doi boi hanh dong do. | 160257 | [REQ ADO 160257] |
| R15 | Confirm dialog bulk hien truoc khi hoan tat Archive/Restore; tom tat so entry se doi va so entry khong bi anh huong (trang thai hon hop); user co the Cancel. | 160257 | [REQ ADO 160257] |
| R16 | Archive Records la quyen moi trong Security Roles: cot "Archive" nam giua cot Actions va Delete. | 160253 | [REQ ADO 160253] |
| R17 | Devices / Archive la single select: All, Custom, None. Role co san (predefined) mac dinh All, disabled. Custom role mac dinh None, enabled (chi custom role sua duoc). Chon Custom mo dialog Archive Records. | 160253 | [REQ ADO 160253] |
| R18 | Dialog Archive Records: title "Archive Records", bang Record Types voi cot Record Type va Archive (Yes/No, mac dinh No); hien "Device Log Entries" lam record type duoc ho tro. | 160254 | [REQ ADO 160254] |
| R19 | Archive Records permission dieu khien viec archive, xem va restore record da archive. | 160253 #3, 160254 | [REQ ADO 160253] |
| R20 | Audit Trails > Record Management ghi su kien archive va restore. Neu co Undo thi audit phan anh trang thai cuoi cung duoc commit. | 160255 | [REQ ADO 160255] |
| R21 | Archive/Restore ap dung cho moi trang thai device (Active, Inactive, Archived, Deleted...) miễn user truy cap duoc Device Log va co quyen. Trang thai archive cua log doc lap voi trang thai device. | Comment 2026-09-07 (BA) tren 160257 | [REQ ADO 160257] |
| R22 | KHONG them cot Show/Hide vao Log list (mockup co nhung khong thuoc pham vi). | Comment 2026-09-07 (BA) tren 160257; bug 161803 | [REQ ADO 160257] |
| R23 | Chon dai (Shift + click) trong Device Log da duoc trien khai; BA xac nhan dat yeu cau (2026-09-03). Khong nam trong AC. | Comment 2026-08-31, 09-03 tren 160257 | [REQ ADO 160257] |

## 1B. Adjustments / quyet dinh cua BA (tu comment va revision ADO, da xac minh 2026-11-17)
| ID | Adjustment | Nguon (item, ngay) | Anh huong |
|---|---|---|---|
| A1 | Toast: Archive "Device log archived."; Restore "Device log restored."; Bulk "[#] device log entries archived/restored."; icon Archive/Restore chuan; bulk = 1 toast, so luong = entry that su doi. Task 160257 da duoc cap nhat (rev 19-22). | 160257, 2026-08-28 (Logan Herrera) | R13, B4, B5 |
| A2 | Archive/Restore ap dung cho moi trang thai device; trang thai archive cua log doc lap voi trang thai device. | 160257, 2026-09-07 | R21, L7 |
| A3 | KHONG them cot Show/Hide (mockup co nhung ngoai pham vi). | 160257, 2026-09-07; bug 161803 | R22 |
| A4 | Shift + click chon dai da trien khai, BA xac nhan dat (khong thuoc AC). | 160257, 2026-08-31, 09-03 | R23 |
| A5 | Audit Additional Information: don "Archived device log entry. Log ID: [id] - [desc]."; nhieu "Archived 3 device log entries. Log ID: [id] - [desc], Log ID: ..." (moi entry co nhan "Log ID:", bug 161782); Restore tuong tu. Moi hanh dong bulk = 1 record tong hop. | 160255, 2026-09-07; bug 161782 | L8-L10 |
| A6 | Undo: Archive->Undo = khong audit; Restore->Undo = khong audit; Archive->Commit->Restore->Commit = ca hai record. BA: "understanding is correct". | 160255, 2026-09-07; bug 161810 | L11, B7 |
| A7 | Yeu cau "archive selected Device Log Entries from users without Archive Records permission" sai wording; y dung: user co quyen thi archive, user khong co quyen thi khong xem duoc entry Archived. | 160256, 2026-07-08 | R6 |
| A8 | Status filter mac dinh Active (Archived an mac dinh); clear Status hien ca hai. | 160257 AC + bug 161923 | L3 |
| A9 | Status filter: 2 chip = single select. | Rule ui-filter-chips + bug 161778 | L14 |
| A10 | Archive tu dong = All khi chon Create/Delete (nhu cac quyen khac). Chi co trong bug, khong co trong task. | bug 161639 | B19, Q2 |
| A11 | Cot Archive truoc Delete; Delete la cot cuoi (ke ca Members > Add Users). | 160253, bug 161728 | L16 |
| A12 | Dev xac nhan Status: moi log moi mac dinh Active; Restore khong duoc 404/400. | bug 161921, 161957, 162130 | B13, B23 |
| A13 | **Huong BA cho Device Log tren moi kich thuoc (bug 161681 / PLUS-5794, doc live 2026-11-25):** lay layout 4.7.1 lam baseline; dong gon, phang, 1 dong; **bo cot Status va chip Status tren moi kich thuoc man hinh**; dung Status filter de xem Active, Archived hoac tat ca; giu Created va Description de doc tren phone va tablet; thong tin hang archived hien chu nghieng xam thu cap "accessible"; checkbox va nut Archive/Restore giu contrast binh thuong; giu tieu de nhom theo ngay; **hang tieu de cot co the giu tren desktop** (Logan Herrera 2026-10-02; ban dau Greg Herboek 2026-09-14 la bo han, Dave Novak da duyet); khong them tab, setting, selection mode, dialog xac nhan hay o ly do. Menu trai bi an o breakpoint iPhone/iPad (Vu Nguyen 2026-09-10). | 161681 | U4, B1, C1, F2, X6, X7, mobile |

**Khong tim thay trong ADO** (de tranh doan): dinh nghia Quick Actions la cot rieng; so entry toi da cho mot lan bulk; text tooltip nut Restore toolbar (bug 161526 mo ta "Restore selected entries" va spec 160257 ghi "Restore selected entries"). **Quyet dinh bo cot Status da tim thay (2026-11-25): bug 161681, xem A13.**

## 2. UI inventory (tu mo ta task; doi chieu UI that o 2A-2C)
| ID | Control (label) | Type | data-testid | Default state | Visible when / Enabled when | Tag |
|---|---|---|---|---|---|---|
| U1 | Device Log Table | Table | Not captured | Hien Active entries | Manage > Devices > [Device] > Log | [REQ ADO 160257] |
| U2 | Checkbox/Selection (hang va Bulk Select) | Checkbox | Not captured | Unchecked | Hang: user co Archive Records (theo bug 161633 co tooltip) | [REQ ADO 160257] |
| U3 | Cot Direction, Type, Created, Description | Column | Not captured | Hien | Moi user | [REQ ADO 160257] |
| U4 | Cot Status (Active / Archived) | Column | Not captured | Hien | Chi user co Archive Records | [REQ ADO 160257] **SUPERSEDED 2026-11-25 boi A13 (bug 161681): cot Status bi bo tren moi kich thuoc** |
| U5 | Toolbar "Archive selected records" (order 1) | Toolbar action | Not captured | An/disabled khi khong chon | Chi tac dong len entry Active; tooltip "Archive selected entries" | [REQ ADO 160257] |
| U6 | Toolbar "Restore selected records" (order 2) | Toolbar action | Not captured | An/disabled khi khong chon | Chi tac dong len entry Archived; tooltip "Restore selected entries" | [REQ ADO 160257] |
| U7 | Cot Quick Actions: Archive (hang Active), Restore (hang Archived) | Row action | Not captured | Hien theo trang thai hang | Chi user co Archive Records; user khong co quyen khong thay ca cot | [REQ ADO 160257] |
| U8 | Dialog "Confirm archive" | Dialog | Not captured | Dong | Mo tu toolbar Archive selected records | [REQ ADO 160257] |
| U9 | Dialog "Confirm restore" | Dialog | Not captured | Dong | Mo tu toolbar Restore selected records | [REQ ADO 160257] |
| U10 | Toast (message + icon + Undo) | Toast | Not captured | Khong hien | Sau Archive/Restore, 4-5 giay | [REQ ADO 160257] |
| U11 | Filter panel > Status (Active, Archived), nam duoi Direction | Filter chips | Not captured | Active (theo bug 161923) | Chi user co Archive Records | [REQ ADO 160257] |
| U12 | Cot "Archive" trong Security Roles (giua Actions va Delete) | Column | Not captured | Predefined = All (disabled); custom = None | Security Roles page | [REQ ADO 160253] |
| U13 | Devices / Archive | Single select list (All, Custom, None) | Not captured | Predefined All; custom None | Enabled chi cho custom role | [REQ ADO 160253] |
| U14 | Dialog "Archive Records" (bang Record Types, cot Record Type va Archive Yes/No) | Dialog | Not captured | Yes/No mac dinh No | Hien khi chon Custom | [REQ ADO 160254] |
| U15 | Dong "Device Log Entries" trong dialog | Record type row | Not captured | No | | [REQ ADO 160254] |
| U16 | Export Log (CSV/Excel) tren Device Log | Button/menu | Not captured | | Cot Status chi xuat khi user co Archive Records (bug 161604) | [REQ ADO 161604] |
| U17 | Audit Trails > Record Management: Event Name, Event Description, Additional Information | Columns | Not captured | | Xem muc 4 L8-L10 | [REQ ADO 160255] |
| U18 | Mobile: snackbar Archive (co icon Restore), dem so chon | Snackbar | Not captured | | Mobile Device > Log | [REQ ADO 162128] |
| U19 | Items per page / pagination, No Results Found state | Pagination / empty state | Not captured | | Cac bug 161524, 161643, 161717 mo ta loi (empty state "0 of 0", grid khong full height, noi dung khong can giua) | [REQ ADO 161524] |

### 2A. UI scan 2026-11-17, build 5.0.0.1156 (chi doc; tag [UI 5.0.0.1156])
Account hien thi: "Vu Nguyen Testing' User 23" (Avatar menu). Device: `00 Vu Web Plus Project 02/03/23 &_Vu Target 2_Vu Fixed Asset` (id 99813), Log tab: 9 log, **tat ca Active, khong co log Archived**. Phan 2A (S1-S22) la quet chi doc, chua Archive/Restore/Save; Archive/Restore that duoc thuc hien o muc 2B. Role "Site Custom Viewer" chi duoc mo rong de xem, khong sua.

**Device > Log** (`/aware/devices/device/99813/log`)
| ID | Element | data-testid / locator | Gia tri quan sat | Tag |
|---|---|---|---|---|
| S1 | Quick search | `kmi-quick-search-container`, `kmi-quick-search-input` | placeholder "Search" | [UI 5.0.0.1156] |
| S2 | Header bang: Direction, Type, Created, Description | Khong co testid | **Khong co cot Status va khong co cot Quick Actions rieng** trong luc 9 log deu Active (xem Q9, Q10) | [UI 5.0.0.1156] |
| S3 | Checkbox Select All (header) va checkbox tung dong | `mat-checkbox` khong testid; tooltip "Log Select" tren checkbox dong | Chon 1 dong: thanh "1 item(s) selected", checkbox header indeterminate | [UI 5.0.0.1156] |
| S4 | Toolbar Archive (khi co dong duoc chon) | aria-label `Device logs selection Archive action button`; khong testid | Icon archive; tooltip "Archive selected entries" (khop R, bug 161525). Khong thay nut Restore trong luc chi chon Active. | [UI 5.0.0.1156] |
| S5 | Quick Action tung dong | button aria-label `Device logs action menu` (icon more_vert); khong testid | Menu chi co 1 muc: "Archive" (icon archive); menu item khong testid. Khong bam. | [UI 5.0.0.1156] |
| S6 | Nut Pause (live) va Export | khong testid | Toolbar tren: icon pause va icon download (Export). Khong co nut Show/Hide Column (khop R22, bug 161803). Export bi disable khi list rong. | [UI 5.0.0.1156] |
| S7 | Filter button | khong testid | Nhan "1 filter applied" (Status = Active mac dinh); khi Status bi clear nhan thanh "Filter" | [UI 5.0.0.1156] |
| S8 | Filter panel (end panel) | `end-panel` | Header "Filters (1)", nut "Clear All" (khong testid), chi hien khi co filter | [UI 5.0.0.1156] |
| S9 | Nhom Type (Alerts, IP, Email, SMS, Activity) | listbox, option khong testid | 5 chip, multi select | [UI 5.0.0.1156] |
| S10 | Nhom Direction (Incoming, Outgoing) | listbox, option khong testid | 2 chip | [UI 5.0.0.1156] |
| S11 | Nhom Status | `device-logs-status-container`, `-header`, `-title`, `-count`, `-clear-button`, `-chips`, `device-logs-status-chip-active`, `device-logs-status-chip-archived` | Mac dinh Active duoc chon, dem "(1)", nut "Clear". Chon Archived thi Active tu bo chon (single select, khop rule 2-chip va bug 161778). Clear: 2 chip deu bo chon, hien ca 9 log, dem va "Clear" bien mat. | [UI 5.0.0.1156] |
| S12 | Date Range | `date-filter-form`, `date-filter-container`, `date-filter-header-row`, `date-filter-header`, `date-filter-range-field`, `date-filter-range-start-input`, `date-filter-range-end-input`, `date-filter-range-toggle` | Placeholder "Start date - End date" | [UI 5.0.0.1156] |
| S13 | Paginator | `paginator-page-size`, `paginator-page-size-trigger`, `paginator-range`, `paginator-first`, `paginator-prev`, `paginator-next`, `paginator-last` (container `src-app-controls-aware-web-device-logs-device-logs-paginator`) | "Items per page: 20", "1 - 9 of 9" | [UI 5.0.0.1156] |
| S14 | Empty state (Status = Archived, 0 log) | `no-data-container`, `no-data-icon`, `no-data-title`, `no-data-subtitle`, `no-data-action-container`, `no-data-action-button-query` | "No results found", "Try adjusting your search or filter options to find what you're looking for.", nut "Clear Filters"; paginator khong hien, Export disable | [UI 5.0.0.1156] |

**Settings > Security Policies > Security Roles** (`/aware/workspace-settings/security-roles`)
| ID | Element | data-testid | Gia tri quan sat | Tag |
|---|---|---|---|---|
| S15 | Search, nut Add (+) | `permission-roles-security-roles-input-search`, `...-btn-add-trigger` | Add mo menu 4 loai: Site Custom Security Role, Subsite Singular Security Role, Team Singular Security Role, Project Singular Feg Security Role | [UI 5.0.0.1156] |
| S16 | Panel role (mo rong) | `permission-roles-security-roles-panel`, `...-btn-toggle` | | [UI 5.0.0.1156] |
| S17 | Bang quyen (xem) | `...-tbl-row`, `-tbl-cell-section`, `-tbl-cell-view/edit/create/command/move/archive/delete`, `-tbl-chk-view/edit/create/delete/move`, `-tbl-select-view/edit/command/move/archive`, `-tbl-dropdown-view` (prefix `permission-roles-security-roles-`) | Thu tu cot: View, Edit, Create, Command, Actions, **Archive**, Delete (khop R16). Chi hang Devices co `tbl-select-archive`; o do disabled khi xem. Cot Actions dung testid `tbl-select-move` / `tbl-chk-move`. | [UI 5.0.0.1156] |
| S18 | Role "Site Custom Viewer" (da co) | | Devices Archive = "All" (dang disabled trong che do xem) | [UI 5.0.0.1156] |
| S19 | Dialog tao role "New Site Custom Security Role" | `permission-roles-customize-role-input-title`, `-select-site-picker`, `-textarea-description`, `-tbl-*` (nhu S17), `-btn-cancel`, `-btn-save` | Title* bat buoc; Save disabled khi Title trong; Cancel dong khong luu | [UI 5.0.0.1156] |
| S20 | Devices Archive (role moi) | `permission-roles-customize-role-tbl-select-archive` | Enabled, mac dinh **None**, 3 lua chon All, Custom, None (khop R17). Chon Custom mo dialog Archive Records. Sau khi Cancel dialog con, o van hien "Custom". | [UI 5.0.0.1156] |
| S21 | Dialog Archive Records | `permission-roles-archive-records-table`, `-record-type-cell`, `-archive-cell`, `-archive-select`, `-cancel-button`, `-save-button` | Cot "Record Type" va "Archive"; 1 dong "Device Log Entries" mac dinh **No**; Cancel enabled, Save disabled (chua doi gia tri). Khop R18 va bug 161559 (default No). Chua thu dat Yes + Save (se tao/sua role). | [UI 5.0.0.1156] |
| S22 | Tick Delete o hang Devices (role chua luu) | `...-tbl-chk-delete` | Create duoc tick, Edit, Command, Actions va Archive tu doi thanh **All** (khop bug 161639 da sua) | [UI 5.0.0.1156] |

### 2B. Full flow Archive/Restore, 2026-11-17, build 5.0.0.1156 (UI that, co thay doi trang thai)
Thuc hien tren device 99813 (9 log, deu Active luc dau). Tat ca Archive/Restore deu duoc hoan tac: **trang thai cuoi 9 Active, 0 Archived** (da dem lai sau khi restore). Log ID trong audit: 567131875, 580642283, 616493512 (chi lien quan toi 3 trong 9 log).

| ID | Flow | Ket qua quan sat | Tag |
|---|---|---|---|
| F1 | Archive 1 log bang menu hang (more_vert > Archive) | **Khong co dialog confirm** (confirm chi hien o thao tac toolbar). Toast "Device log archived." kem icon Undo (material icon `restore`). Log roi khoi view Active (9 -> 8), tong 8 of 8. Toast xuat hien sau API ~3 giay (do duoc 3.4s) va tu tat sau ~4-5s. | [UI 5.0.0.1156] |
| F2 | Xem Status = Archived | Log da archive hien o view Archived voi chu **nghieng, mau xam** (`italic text-secondary`, rgb 122,124,133). **Khong co cot Status va khong co badge** nao khac. Header cot van la Direction, Type, Created, Description (Q9). | [UI 5.0.0.1156] |
| F3 | Menu hang cua log Archived | Chi 1 muc "Restore" (icon `restore`). Menu hang log Active chi 1 muc "Archive". | [UI 5.0.0.1156] |
| F4 | Restore 1 log bang menu hang | Khong co dialog confirm. Toast "Device log restored." kem icon Undo (icon `archive`). Log ve view Active, view Archived hien "No results found". | [UI 5.0.0.1156] |
| F5 | Toolbar khi chon CHI log Active | Chi 1 nut: aria-label `Device logs selection Archive action button`, tooltip "Archive selected entries". Header hien "N item(s) selected" (phan tu `p`, khong testid). | [UI 5.0.0.1156] |
| F6 | Toolbar khi chon CHI log Archived | Chi 1 nut: aria-label `Device logs selection Restore action button`. | [UI 5.0.0.1156] |
| F7 | Toolbar khi chon HON HOP (1 Active + 1 Archived) | Hien **ca 2 nut** Archive va Restore. | [UI 5.0.0.1156] |
| F8 | Dialog "Confirm archive" (2 log Active) | Component `kmi-archive-dialog` (mat-dialog-container), khong testid. Title "Confirm archive". Noi dung: "The following changes will be made:" / "2 active log entries will be archived." / "Are you sure you want to archive the selected log entries?". Nut Cancel, Archive. Khong co dong "already archived" khi so = 0. | [UI 5.0.0.1156] |
| F9 | Cancel trong Confirm archive | Dialog dong, khong doi du lieu (van 9 of 9), khong audit; **selection bi xoa** (khong con "N item(s) selected"). | [UI 5.0.0.1156] |
| F10 | Confirm archive 2 log (bulk) | Toast **1 cai**: "2 device log entries archived." kem icon `restore` (Undo). List 9 -> 7. Selection duoc bo chon (header khong tick). | [UI 5.0.0.1156] |
| F11 | Dialog "Confirm restore" voi chon hon hop (1 Archived + 1 Active) | "1 archived log entry will be restored." / "1 active log entry will not be affected." / "Are you sure you want to restore the selected log entries?" (so it/so nhieu va wording dung spec; bug 161922, 161969 phu hop). Nut Cancel, Restore. | [UI 5.0.0.1156] |
| F12 | Confirm restore hon hop | Chi entry Archived duoc restore; toast "Device log restored." (so luong thuc su doi = 1, dung "entry thuc su thay doi"). | [UI 5.0.0.1156] |
| F13 | Undo sau Restore (bam icon Undo tren toast) | Log tro lai trang thai Archived. | [UI 5.0.0.1156] |
| F14 | Undo sau Archive (bam icon Undo tren toast) | Log tro lai Active (chu thuong). | [UI 5.0.0.1156] |
| F15 | Dialog "Confirm restore" (2 log Archived, dung Select All trong view Archived) | "2 archived log entries will be restored." / "Are you sure ...". Toast "2 device log entries restored." Archived view ve rong. | [UI 5.0.0.1156] |
| F16 | Search khi Status khong loc | Tu khoa "warrant" -> 4 of 4, gom 2 log Archived. | [UI 5.0.0.1156] |
| F17 | Search khi Status = Active | Cung tu khoa -> 2 of 2, khong co log Archived (R7 dat). | [UI 5.0.0.1156] |
| F18 | Export (icon download) | Menu 2 muc: **CSV** va **Excel**. Chua tai file (can phep tai file). Icon bi disable khi list rong. | [UI 5.0.0.1156] |
| F19 | Chon Select All khi list dang tai (view Archived dang load, skeleton) | Header hien "7 item(s) selected" (so luong cua view cu) kem nut Archive; sau khi list tai xong selection bi reset. **Rui ro:** thao tac khi list chua tai co the tac dong len selection cu. Chua kiem tra xem bam Archive luc do co tac dong khong (khong thu). | [UI 5.0.0.1156] |
| F20 | Audit: Reports > Audit Logs > Record Management (Entity Types filter mac dinh chi "Broadcast Event"; phai chon All) | Event Name "Archive Device Log Entries" / "Restore Device Log Entries"; Event Description "Log entry for each time a user archives a Device Log entry." / "...restores an archived Device Log entry."; Entity Type "Smartphone"; Entity Name = ten device; cot khac: Username, Additional Information, IP Address, Session ID, Date/Time. | [UI 5.0.0.1156] |
| F21 | Audit Additional Information | Archive 1: "Archived device log entry. Log ID: [id] - [description]." Archive nhieu: "Archived 2 device log entries. Log ID: [id] - [desc], Log ID: [id] - [desc]." Restore 1: "Restored device log entry. Log ID: [id] - [desc]." (khop L8-L10, bug 161782). | [UI 5.0.0.1156] |
| F22 | Audit va Undo | 5 hanh dong commit (Archive 1, Restore 1, Archive 2, Restore hon hop 1, Archive 1) tao dung 5 dong; **4 thao tac Undo (restore->archive, archive->active, ...) khong tao dong audit nao** (khop L11, bug 161810). Luu y: audit cung gom record cua tester khac tren device khac (khong lien quan). | [UI 5.0.0.1156] |
| F23 | Reports & Analytics > Logs | Cot: Device Name, Date, Day, Message, Direction, Source, Target ID, ID; 2 filter mac dinh; khong thay Archived/Status. Tim "warrant expiration" voi filter mac dinh -> No results found (filter mac dinh khong gom ngay/thiet bi cua log nay). **Chua xac minh** R8 (loai Archived cho user khong co quyen). | [UI 5.0.0.1156] |

**Chua quet:** user khong co quyen Archive (R6, R8, R9, U2, U7), role predefined (Archive disabled), file Export CSV/Excel (Status column, Date Range, Create time, SRA format), snackbar mobile (162110, 162128, 162130), Dark Mode/Light Theme/layout (X1-X7), phan trang nhieu trang va Select All qua nhieu trang (Q5), log moi den realtime (B13, B14), nut Show/Hide Column (da xac nhan khong co), "Archived" Quick Actions column (Q10: hien tai chi la menu more_vert). Cac muc nay van la `[REQ ADO]`/NOT TESTED o muc 2-3, 5.

**Ghi chu cho ChatGPT:** nhieu element chinh (checkbox, menu item, chip Type/Direction, nut Clear All, Quick Action menu) **khong co data-testid** tren build nay; dung aria-label/role/text nhu bang tren.

### 2C. Doi chieu voi ADO (comment + revision), 2026-11-17 (build 5.0.0.1156)
Da doc lai 38 comment cua story/task/bug va **lich su revision** cua task 160257 (30 rev) va 160256 (18 rev). Mo ta 160257 khong doi tu rev 19 (2026-08-28) den rev 30 (2026-09-17); khong co comment nao bo cot Status, doi Quick Actions hay doi cach hien thi log Archived. Yeu cau da chot van la van ban o muc 1-4 (nguon uu tien: requirement > comment > hanh vi build).

| ID | Diem quan sat o 2B | Requirement/comment | Ket luan |
|---|---|---|---|
| C1 | Khong co cot Status trong luoi Device Log, ke ca khi co log Archived hoac khi clear filter Status (DOM luoi khong co o Status, chi con filter Status). Log Archived chi khac bang chu nghieng xam. | 160257 (rev 30, UI/UX): cot "Status", gia tri Active/Archived, hien cho user co Archive Records. Bug 161705 ("Status value is blank until page refresh") va 161604 (cot Status trong file export) ngu y cot Status tung hien tren luoi/export. Khong co comment bo cot. Show/Hide Column bi bo theo 161803, nhung day khac cot Status. | **SUPERSEDED 2026-11-25 boi A13 (bug 161681):** bo cot Status va chip Status tren moi kich thuoc la thiet ke da duoc BA duyet, khong phai lech. Truoc do ghi "LECH, ung vien defect". |
| C2 | Quick Action = menu more_vert 1 muc (Archive hoac Restore theo trang thai hang). | 160257: "Quick Actions" la Row Actions, Archive chi hien hang Active, Restore chi hien hang Archived; user khong co quyen khong thay cot Quick Actions. | **KHOP** (rut Q10 cu). Con can kiem: an cot voi user khong co quyen. |
| C3 | Archive/Restore don le khong co dialog confirm; bulk (toolbar) co confirm. | 160257: dialog xac nhan chi o "Bulk Confirmation" (trigger: toolbar). | **KHOP** (rut Q12 cu). Muc B3, B5 can sua: khong co confirm cho thao tac don le. |
| C4 | Wording dialog bulk, toast, audit Additional Information, Undo khong ghi audit. | 160257 + comment 2026-08-28 + 160255 comment 2026-09-07. | **KHOP**. |
| C5 | Toast chi co 1 icon la nut Undo (Archive toast: `restore`; Restore toast: `archive`), khong co icon dac trung hanh dong. | 160257: "Toast Icon: Archive uses the standard Archive icon; Restore uses the standard Restore icon" (comment 2026-08-28 xac nhan). | **CHUA RO / co the lech**: so voi Figma 160256 truoc khi ket luan (Q10). |
| C6 | Chon Select All khi list dang tai hien so cua view cu, roi reset. | Khong co trong requirement. | **Quan sat QA** (rui ro K1), khong phai cau hoi BA. |
| C7 | Tick Delete lam Archive thanh All; custom role mac dinh None; dialog Device Log Entries mac dinh No. | 160253/160254; bug 161639, 161559. | **KHOP** (bug da sua). |

### 2D. UI vong 2, 2026-11-17 (build la final theo Vu Nguyen; tag [UI 5.0.0.1156], chua doc lai so build trong luc test)

Test voi tai khoan co quyen Archive, user Archive = None (Vu Nguyen, do Vu Nguyen set), co 1 lan archive+restore tren Device 125373. Ghi chu: day la hanh vi quan sat cua build, KHONG phai BA duyet bang van ban.

| ID | Quan sat | Anh huong |
|---|---|---|
| D1 | User Archive = None, Device 125373 (Vu CP02 S25) > Log: cot Direction/Type/Created/Description; 0 checkbox, khong Bulk Select, khong Quick Actions; toolbar chi pause + export; Filter chi Type, Direction, Date Range (khong Status). | Khop R6, B2. TC-088 OBSERVED. |
| D2 | Vu Nguyen bao Custom + Device Log Entries = No cho ket qua giong het None (tester bao, chua tu quan sat). | Q1 tra loi (USER-REPORTED). |
| D3 | Export CSV/Excel cua user None (7963 log, truoc khi archive): header Direction, Type, Created, Description (khong Status); CSV UTF-16; Excel sheet "Logs" co khoi thong tin (workspace, report "Device Log", Date Range, export time) roi header; Created "2026-11-02 11:15:56 PM". | Khop B15 (khong Status). Chua chung minh loai Archived (luc do chua co entry Archived). |
| D4 | Tai khoan co quyen: Device 125373 co 0 Archived, 7963 Active. Archive 1 log (menu hang, khong confirm): Active 7962, bo Status thi 7963, hang Archived chu nghieng xam, khong cot Status. CSV (bo Status): header Direction, Type, **Status**, Created, Description; 7963 dong, dung 1 dong "Archived". Da Restore, Archived = 0. | B1, L12 (CSV noi bo co Status). |
| D5 | Select All tren Device 108856 Log (6274 log, 25/trang): chon 25 muc cua trang hien tai ("25 item(s) selected"); sang trang 2 va quay lai trang 1 deu khong con chon. | Tra loi Q5 (trang hien tai, khong giu khi chuyen trang). |
| D6 | Security Roles > role moi (Site Custom): Devices Archive mac dinh None (All/Custom/None). Tick Devices > Create: Edit = All, Actions = All, Archive = All, Delete tu tick (disabled). Cancel, khong luu. Chi thu Create; Delete va Edit rieng chua thu. | Tra loi Q2 mot phan (Create cascade). |
| D7 | Site Custom Admin: Devices Archive = All (disabled). Add Users (Team > Members > "+"): chi co o chon user va Role, khong co bang quyen. Reports > Logs (`/aware/reports-and-analytics/log-report`): cot Device Name, Date, Day, Message, Direction, Source, Target ID, ID (khong Status); bo loc Device Select, Date Range, Time (gio/phut/AM-PM), "All Dates in UTC". | S18, L16, R8: Reports loai Archived chua kiem. |
| D8 | Event Name audit: "Archive Device Log Entries" / "Restore Device Log Entries" (tu 2B); Category chua chot. | Q4. |
| D9 | Toast chi co icon Undo; khong co cot Status tren tai khoan co quyen (2 thiet bi). C5 giu lam lech (user: build final, khong tao bug); C1 la thiet ke da duyet (A13, bug 161681). | Q10, Q9/C1. |

**Chua test (giu NOT TESTED):** user Archive = None thay entry Archived bi an tren cung thiet bi (TC-089); Reports > Logs loai Archived (TC-096); export loai Archived cho user None (TC-097/098, 2 file export); Excel noi bo co Status; mobile (Q3, B23); gioi han bulk va Undo sau het toast (Q6); Date Range clear va export (Q7); realtime (K1); Dark Mode/layout (X1-X8).

### 2E. UI vong 3 (open-question probe), 2026-11-17, build 5.0.0.1160 (tag [UI 5.0.0.1160])

Nguon: Claude test tren QA, tai khoan co quyen Archive. **CLAR-003** (Vu Nguyen, 2026-11-17): "ko can doi BA review, test lay expected result luon" -> hanh vi quan sat duoc dung lam Expected Result (Basis "Observed in source"), KHONG phai BA duyet. Du lieu: device 99813, log "Device automatically deactivated upon warrant expiration" 2026-11-16 2:58:56 AM (Log ID 616493512) archive roi restore; trang thai cuoi 9 Active, 0 Archived.

| ID | Quan sat | Tra loi |
|---|---|---|
| P1 | Build Avatar > About = 5.0.0.1160 (pack truoc do 1156). | Build drift, ghi QA_Build_Version |
| P2 | Archive bang menu hang: toast "Device log archived." + icon Undo (`restore`); 9 -> 8. | Khop F1 |
| P3 | Restore bang menu hang: toast "Device log restored." (icon `archive`); view Archived rong. | Khop F4 |
| P4 | Record Management: cot Username, Event Name, Event Description, Entity Type, Entity Name, Additional Information, IP Address, Session ID, Date/Time; column picker khong co Category/Module. Filter Entity Types mac dinh **All** (F20 ghi "Broadcast Event": DIFFERS). Dong audit: "Archive Device Log Entries", Smartphone, "Archived device log entry. Log ID: 616493512 - Device automatically deactivated upon warrant expiration." | Q4 |
| P5 | Reports > Logs, tai khoan co quyen: log da Archived VAN hien (chu thuong, khong cot Status; cot Device Name, Date, Day, Message, Direction, Source, Target ID, ID). Device Select la multi-select va duoc luu giua cac lan mo (da khoi phuc ve 1 device nhu cu). | Q-015 |
| P6 | Toast Archive tu tat ~6,3 s sau click (gom API); sau do khong con nut Undo nao tren man hinh; log van Archived, chi Restore bang menu hang. | Q6 (Undo); bulk max van mo |
| P7 | Date Range 2026-11-01..17 -> 2 log; Clear Date Range -> o trong, 9 of 9. Export Excel sau khi clear: "Date Range:" trong, 9 dong (ca log ngoai khoang cu); header Direction, Type, **Status**, Created, Description (tai khoan co quyen). File da xoa. | Q7; Excel noi bo co Status |
| P8 | Security Roles: moi nhom (Site Custom, Subsite, Team, Project) dau tien la role he thong (vd Site Custom Admin/Viewer) co doan mo ta he thong. | Q11 |
| P9 | Role moi (Site Custom), hang Devices mac dinh: View All, Edit None, Create bo, Command None, Actions All, Archive None, Delete bo. | R17 |
| P10 | Site Custom Admin: Devices Archive = All, disabled; bam o disabled van mo dialog "Archive Records" chi xem: Device Log Entries = Yes, chi nut Close. | Q11, bug 161539 OK |
| P11 | Role moi, chi doi Devices Edit = All: Archive van None, Create/Delete khong tick, Command None. Cancel, khong luu. | Q2 (Edit) |
| P12 | Chon Archived roi tick Select All ngay khi list dang tai: hien "8 item(s) selected" + nut Archive (so cua view cu); tai xong 0 chon, khong toolbar. Khong bam Archive trong luc do. | Q-012 (rui ro K1 van con) |
| P13 | Empty state > "Clear Filters": bo moi filter ke ca Status (khong chip nao chon), nut thanh "Filter", hien 9 of 9 (Active + Archived). | Q-013 |
| P14 | Team "New SVTeam" > Members Plural > "+": dialog Add Users chi co user va Role; **sau khi chon Role** hien bang quyen View, Edit, Create, Command, Actions, Archive, Delete (Delete cuoi). Cancel, khong them user. | Q-014; bug 161728 OK; D7 sua lai |
| P15 | Mobile: khong thu nho duoc cua so Chrome (dang maximize, viewport 2133 px). | Q3 NOT TESTED |

**Chua test (giu NOT TESTED):** user Archive = None (TC-052, 084, 090: can doi tai khoan), mobile (Q3), gioi han bulk (Q6 phan 2), layout/theme (X1-X8), log realtime (K1).

## 3. Behavior (hanh dong -> ket qua)
| ID | Action | Precondition | Result | Error / empty / loading | Req link | Tag |
|---|---|---|---|---|---|---|
| B1 | Mo Device Log voi user co Archive Records | Co ca entry Active va Archived | Status filter mac dinh Active; chi Active hien; (cot Status da bi bo theo A13, bug 161681) | | R4, R5 | [REQ ADO 160257, 161923] |
| B2 | Mo Device Log voi user khong co Archive Records | | Khong thay cot Status, Quick Actions, filter Status, checkbox archive; khong thay Archived entry | | R6 | [REQ ADO 160257] |
| B3 | Chon 1 entry Active, bam Quick Action Archive (menu more_vert) | Quyen Archive Records | UI that (2B F1): khong co confirm cho thao tac don le; entry doi sang Archived ngay, an khoi view Active, toast "Device log archived." + Undo | Loi 400/404 la bug da sua (161957, 161921) | R3, R12, R13 | [REQ ADO 160257] |
| B4 | Chon nhieu entry, bam toolbar Archive selected records | Chon entry Active (co the lan Archived) | Confirm: "[#] active log entry/entries will be archived. [#] log entry/entries is/are already archived and will not be affected. Are you sure you want to archive the selected log entries?"; sau Confirm hien 1 toast "[#] device log entries archived." | | R13, R15 | [REQ ADO 160257] |
| B5 | Chon entry Archived, bam Quick Action Restore (khong confirm) hoac toolbar Restore (co confirm) | Status filter gom Archived | Toolbar: Confirm restore ("[#] archived log entry/entries will be restored. [#] active log entry/entries will not be affected. Are you sure you want to restore the selected log entries?"); sau Confirm hien toast "Device log restored." hoac "[#] device log entries restored." | | R3, R13, R15 | [REQ ADO 160257] |
| B6 | Bam Cancel trong confirm dialog | | Khong co thay doi, khong audit, khong toast | | R15 | [REQ ADO 160257] |
| B7 | Bam Undo trong toast sau Archive hoac Restore | Toast chua het han | Dao lai thay doi (voi bulk chi cac entry vua bi doi); KHONG co audit record cho Undo | | R14, R20 | [REQ ADO 160257, 161810] |
| B8 | Archive/Restore xong voi bulk select | | Bulk Select checkbox tu bo chon | | | [REQ ADO 161648] |
| B9 | Set Status = Active / Archived | | Chi hien dung loai da chon; filter van dung khi co log moi den | | R4 | [REQ ADO 161532, 161933] |
| B10 | Clear filter Status | | Hien ca Active va Archived | | R4 | [REQ ADO 160257] |
| B11 | Search khi Status = Active | | Khong tim ra Archived entry | | R7 | [REQ ADO 160257] |
| B12 | Search khi Status = Archived hoac Status clear | | Tim thay Archived entry | | R7 | [REQ ADO 160257] |
| B13 | Log moi den trong luc dang xem | Page dang mo | Status hien ngay (khong rong), la Active; co the chon bang checkbox; cac entry da chon truoc do khong bi bo chon | | | [REQ ADO 161705, 161709, 161920, 161921] |
| B14 | Log moi den khi dang ap Date Range | | Log moi nam trong khoang hien len list va co signal | | | [REQ ADO 161975] |
| B15 | Export Log (CSV/Excel), user khong co Archive Records | | Chi Active; khong co cot Status | | R9 | [REQ ADO 160257, 161604] |
| B16 | Export Log, user co Archive Records, Status filter gom Archived | | File co Archived entry (internal export) | | R10 | [REQ ADO 160257] |
| B17 | Export Excel sau khi Date Range filter da duoc clear | | Khong dung Date Range cu; Date Range hien rong | | | [REQ ADO 161934] |
| B18 | Export CSV/Excel, cot Create | | Co day du ngay va gio, dinh dang nhu app | | | [REQ ADO 161929] |
| B19 | Security Roles: chon Create hoac Delete cho Devices | | Archive tu dong doi sang All (giong cac quyen khac) | | R17 | [REQ ADO 161639] (chi co trong bug) |
| B20 | Security Roles: custom role, Archive = Custom, mo dialog, doi Device Log Entries sang Yes, Save, mo lai | | Gia tri Yes duoc giu | | R17, R18 | [REQ ADO 162096] |
| B21 | Security Roles: doi Archive (All/None/Custom) cua custom role va bam Save | | Luu thanh cong; Save/Cancel khong con hien | | | [REQ ADO 161976] |
| B22 | Dang nhap bang user co role Device > Archive = All | | Xem, archive, restore duoc log; la None thi khong thay Archived va khong co action; Custom + No thi khong co action | | R19 | [REQ ADO 161980] |
| B23 | Mobile: chon log, Archive | | Snackbar "[#] Device Log Entries Archived" + icon Restore; bam Restore khong loi 400 | | | [REQ ADO 162128, 162130] |

## 4. Business logic and rules
| ID | Rule | Roles / permissions | Limits / format | Related screens | Source | Tag |
|---|---|---|---|---|---|---|
| L1 | Archive la chuyen trang thai, khong xoa; noi dung log goc khong doi. | Archive Records | | Device Log | 160257 | [REQ ADO 160257] |
| L2 | Quyen Archive Records chi dieu khien archive, xem Archived, restore. Predefined roles = All (khong sua). Custom roles mac dinh None; Custom mo dialog, Device Log Entries mac dinh No. | Custom role | Yes/No | Security Roles | 160253, 160254 | [REQ ADO 160253, 160254] |
| L3 | Mac dinh Device Log chi hien Active (Status filter mac dinh Active). | Archive Records | | Device Log | 160257, bug 161923 | [REQ ADO 161923] |
| L4 | Quick Action Archive chi hien tren hang Active; Restore chi hien tren hang Archived. Toolbar Archive chi tac dong entry Active; Restore chi tac dong entry Archived. | Archive Records | | Device Log | 160257 | [REQ ADO 160257] |
| L5 | Thong diep confirm voi chon hon hop: Archive "[#] active log entry/entries will be archived" va "[#] log entry/entries is/are already archived and will not be affected"; Restore "[#] archived ... will be restored" va "[#] active ... will not be affected". Dung so it/so nhieu va "is/are" dung ngu phap (bug 161922, 161969: "2 log entries are already archived and will not be affected"). | | | Device Log | 160257, 161922, 161969 | [REQ ADO 161922, 161969] |
| L6 | Toast: ~4-5 giay, khong chan; bulk = 1 toast tong hop. | | | | 160257 | [REQ ADO 160257] |
| L7 | Archive/Restore hoat dong voi moi trang thai device. | Archive Records | | Device Log | Comment 2026-09-07 | [REQ ADO 160257] |
| L8 | Audit (Record Management), Archive 1 entry: "Archived device log entry. Log ID: [Log ID] - [Log Description]." Vi du: "Archived device log entry. Log ID: 10245 - Device connected to network." | | | Audit Logs | Comment 2026-09-07 (BA dong y) | [REQ ADO 160255] |
| L9 | Audit, Archive nhieu entry (1 record tong hop): "Archived 3 device log entries. Log ID: [Log ID] - [Log Description], Log ID: [Log ID] - [Log Description], ..." ("Log ID:" lap lai cho tung entry, bug 161782). | | | Audit Logs | 160255, 161782 | [REQ ADO 160255, 161782] |
| L10 | Audit, Restore: "Restored device log entry. Log ID: [Log ID] - [Log Description]." va "Restored 3 device log entries. Log ID: ..., Log ID: ..." | | | Audit Logs | 160255 | [REQ ADO 160255] |
| L11 | Audit voi Undo: Archive->Commit = 1 record Archive; Archive->Undo = khong record; Restore->Commit = 1 record Restore; Restore->Undo = khong record; Archive->Commit->Restore->Commit = ca 2 record. BA xac nhan "understanding is correct". | | | Audit Logs | Comment 2026-09-07, bug 161810 | [REQ ADO 160255, 161810] |
| L12 | Sanitized export: chi Active. Internal export: co Archived neu Status filter gom Archived. Cot Status chi co khi user co Archive Records. | Archive Records | | Export | 160257, 161604 | [REQ ADO 160257, 161604] |
| L13 | Reports & Analytics > Logs loai Archived cho user khong co Archive Records. | | | Reports | 160257 | [REQ ADO 160257] |
| L14 | Filter Status: nhom 2 chip la single select (chi chon 1 chip), dem vao tong so filter tren nut Filter va co Clear All. | Archive Records | | Device Log | Bug 161778, 161939, 161974; rule ui-filter-chips | [REQ ADO 161778, 161939, 161974] |
| L15 | SRA Workspace: Export Log dung dinh dang SRA cu, khong dung dinh dang moi. | | | SRA Workspace | Bug 161607 | [REQ ADO 161607] |
| L16 | Cot Archive trong Security Roles dat truoc Delete; Delete la cot cuoi (cung ap dung cho Team/Project/Site/Subsite > Members > Add Users). | | | Security Roles | 160253, bug 161728 | [REQ ADO 161728] |

## 5. UX / layout (chua do; ADO bug da dong lien quan)
| ID | Item | Ref | Viewport | Tag |
|---|---|---|---|---|
| X1 | Dialog Archive Records phai co border giong cac dialog quyen khac | Bug 161627 | Not measured | [REQ ADO 161627] (NOT TESTED) |
| X2 | Dem so filter tren Status chip dong deu spacing voi cac filter khac | Bug 161631 | Not measured | [REQ ADO 161631] (NOT TESTED) |
| X3 | Dark Mode: noi dung Confirm archive/restore doc duoc (contrast du) | Bug 161779 | Dark theme | [REQ ADO 161779] (NOT TESTED) |
| X4 | Search bar nen transparent white o Light Theme | Bug 161608 (tieu de va repro khong khop, xem muc 7) | Light theme | [REQ ADO 161608] (NOT TESTED) |
| X5 | No Results Found: grid full chieu cao, noi dung can giua | Bug 161643, 161717 | Not measured | [REQ ADO 161643, 161717] (NOT TESTED) |
| X6 | Tooltip cho Bulk Select va Log Select | Bug 161633 | | [REQ ADO 161633] (NOT TESTED) |
| X7 | Mobile: dem chon hien "1 Select"/"2 Select", khong co "Common." | Bug 162110 | Mobile | [REQ ADO 162110] (NOT TESTED) |
| X8 | Figma: PLUS-5011 mockup (link o 160256, 160257) | Can export hinh | | Chua co baseline |

## 6. Open questions (gui BA)
| ID | Question | Why it matters | Asked to / date | Answer |
|---|---|---|---|---|
| Q1 | Quyen "Archive" khi Custom > Device Log Entries = No: user co duoc nhin thay entry Archived va thao tac Archive/Restore khong? Bug 161980 con comment "still error" (Custom No van thay Archive; None van xem duoc Archived). Ket qua mong doi cuoi cung la gi? | B22, L2, test phan quyen | Logan Herrera / chua hoi | OBSERVED 2026-11-17 (D1): None = khong Status, checkbox, Quick Actions, filter Status. Custom/No giong None theo Vu Nguyen (USER-REPORTED, D2). BA chua xac nhan bang van ban. |
| Q2 | Tu dong doi Archive sang All khi bat Create hoac Delete (bug 161639) chi co trong bug, khong co trong task 160253. Day la requirement chinh thuc? Co ap dung cho moi record type va cho Edit khong? | B19 | Logan Herrera / chua hoi | OBSERVED (D6): tick Devices > Create thi Edit/Actions/Archive = All, Delete tu tick. Delete, Edit rieng chua thu. BA chua xac nhan. |
| Q3 | Mobile snackbar: text "[#] Device Log Entries Archived" khac toast desktop "[#] device log entries archived." Hai nen thong nhat? Restore tren mobile co snackbar rieng khong? | B23, R13 | Logan Herrera / chua hoi | CHUA TEST (P15: khong thu nho duoc cua so; co the la app native). Giu NEEDS CLARIFICATION. |
| Q4 | Audit event: gia tri Event Name va Event Description cho Archive/Restore la gi (comment 2026-09-07 chi chot Additional Information, noi Event Name/Description phan biet archive hay restore)? Cot Category/Module la gi? | L8-L10 | Logan Herrera / chua hoi | OBSERVED (D8, P4): Event Name "Archive/Restore Device Log Entries"; KHONG co cot Category/Module (column picker 1160). Tra loi xong (CLAR-003). |
| Q5 | Chon "Select All" tren nhieu trang: tong so chon, trang thai Select All khi chuyen trang va khi co log moi (bug 161920 comment cuoi con 2 loi). Hanh vi mong doi chinh xac? | B8, B13 | Logan Herrera / chua hoi | OBSERVED (D5): Select All = trang hien tai (25), mat khi chuyen trang; log moi den chua test. |
| Q6 | Gioi han: so entry toi da cho mot lan bulk Archive/Restore? Quy tac ve Undo khi toast het han hoac user chuyen trang? | B4, B7 | Logan Herrera / chua hoi | Undo: OBSERVED P6 (1160): het toast thi khong con Undo, chi Restore bang menu hang. Gioi han bulk: CHUA TEST (khong an toan). |
| Q7 | Date Range hien tai: sau khi clear Date Range, Export dung gia tri nao (bug 161934 mo ta "Date Range filter should show blank")? Co mot thong nhat Export luon theo filter dang ap? | B17 | Logan Herrera / chua hoi | OBSERVED P7 (1160): sau clear Date Range, Excel ghi "Date Range:" trong va gom moi log cua filter con lai (9 dong). Tra loi xong (CLAR-003). |
| Q8 | Pham vi san pham: story ap dung Plus, Track, Protect, Collect, AFP. Chi test 360 Plus tren QA la du? | Pham vi | Vu Nguyen / chua hoi | Chua tra loi; chi quan sat 360 Plus QA. |
| Q11 | Role "Site Custom Viewer" dang co Devices Archive = All, trong khi custom role moi mac dinh None. Day la du lieu cu hay role mac dinh cua workspace? Co duoc dung lam du lieu test khong? | K5, B22 | Vu Nguyen / chua hoi | OBSERVED (D7, S18, P8, P10): Site Custom Admin/Viewer la role he thong (mo ta he thong), Archive = All disabled; dialog chi xem Device Log Entries = Yes. |
| Q9 | (Da rut khoi danh sach hoi BA, xem 2C: Status column la lech so voi requirement da chot.) Chi hoi neu BA muon bo cot Status cung voi Show/Hide Column (bug 161803): co y bo hay khong? | U4, F2 | Logan Herrera / chua hoi (chi can neu dev bao co y bo) | **DA TRA LOI** boi bug 161681 (Greg Herboek 2026-09-14, Dave Novak duyet; Logan Herrera 2026-10-02): cot Status va chip Status bi bo tren moi kich thuoc; khong con la lech. |
| Q10 | Toast Archive/Restore chi hien 1 icon (nut Undo): Archive toast icon `restore`, Restore toast icon `archive`; khong co icon dac trung cho hanh dong. Comment 2026-08-28 (BA): "standard Archive icon for Archive, standard Restore icon for Restore". Icon nay la Undo hay icon hanh dong? Doi chieu Figma 160256. | R13, F1, F4, F10 | Logan Herrera / chua hoi | OBSERVED (D9): toast chi co icon Undo; giu lech C5 (build final). Figma 160256 chua co. |

## 7. Known bugs / exclusions (46 bug, tat ca Closed, doc live 2026-11-17; bug 161681 them 2026-11-25)
"Closed" khong chung minh fix co tren build. Cot cuoi la ket qua quan sat THAT tren build 5.0.0.1156 (2026-11-17), chi ghi **DA XAC NHAN OK** khi da thay hanh vi dung. Tong: 16 DA XAC NHAN OK, 2 MOT PHAN, 27 NOT TESTED (khong tinh la PASS). **Khong loai tru bug nao khoi test** (deu Closed); dung lam regression candidate. Cac bug con comment "still error": 161803 (build 194), 161810 (build 254), 161920, 161974 (build 265), 161975, 161980, 162128 (build 364); 161803, 161810, 161974 da khong con tai hien tren 1156 (xem cot cuoi), con lai chua test.
Bo sung ngoai danh sach bug (ung vien defect, chua file, chi file khi BA/ban yeu cau): icon toast co the lech (C5); mau chu hang Archived (rgb 122,124,133 tren nen trang = contrast 4,16:1) thap hon nguong WCAG AA 4,5:1 trong khi bug 161681 yeu cau "accessible" (Q-018). Cot Status khong co la thiet ke da duyet (A13).

| ADO ID | State live | Scenario (title) | Expected (tu bug) | Build 1156 (2026-11-17) |
|---|---|---|---|---|
| 161524 | Closed | Device Details > Log > Items per page > Displays "0 of 0" | The pagination should display the appropriate empty-state information when there are no log records, instead of "0 of 0".  | MOT PHAN: Phan nao: empty state "No results found" khong co "0 of 0" (khong co paginator); chua do text empty-state mong doi |
| 161525 | Closed | Device Details > Log > Archive Selected Records > Toolbar Action > Incorrect tooltip is displayed | The tooltip should display "Archive selected entries".  | DA XAC NHAN OK: Tooltip toolbar "Archive selected entries" (F5) |
| 161526 | Closed | Device Details > Log > Restore Selected Records > Toolbar Action > Incorrect tooltip is displayed | The tooltip should display "Restore selected entries".  | NOT TESTED: Chua doc tooltip nut Restore toolbar |
| 161527 | Closed | Device Details > Log > Bulk Select > Restore Selected Records > Incorrect confirmation message is displayed | The confirmation message should correctly display "Restore" for the Restore Selected Records action.  | DA XAC NHAN OK: Confirm restore co tieu de/noi dung "restore" (F11, F15) |
| 161531 | Closed | Device Details > Log > Restore/Archive > Success toast message is not displayed | A success toast message should be displayed after a log record is successfully archived or restored.  | DA XAC NHAN OK: Toast hien sau Archive/Restore don le va bulk (F1, F4, F10, F15) |
| 161532 | Closed | Device Details > Log > Filter > Status > Archived logs are displayed when filtering by Active | Only Active logs should be displayed when the Status filter is set to Active.  | DA XAC NHAN OK: Chip Active chi hien log Active; search Active khong thay Archived (F17) |
| 161539 | Closed | Workspace Settings > Security Policies > Security Roles > Default Roles > Archive > Device Log Entries should  | The Device Log Entries setting should be set to "Yes" in the Archive dialog for the default roles.  | NOT TESTED: Chua mo role predefined |
| 161559 | Closed | Workspace Settings > Security Policies > Security Roles > Create Custom Role > Archive > Default value is not  | The default value for Archive should be set to "No" when Custom is selected.  | DA XAC NHAN OK: Dialog Archive Records mac dinh Device Log Entries = No (S21) |
| 161604 | Closed | Device Details > Log > Export Log > Status column is displayed without Archive permission | The Status column should be removed from the exported log when the user does not have Archive permission.  | NOT TESTED: Chua tai file Export |
| 161607 | Closed | SRA Workspace > Device Details > Log > Export Log > Export format should revert to the previous SRA format | The Export Log should use the previous export format for SRA Workspace.  | NOT TESTED: Chua tai file Export; can SRA workspace |
| 161608 | Closed | Device Details > Log > Search bar > The background color should be transparent white for Light Theme | A success toast message should be displayed after a log record is successfully archived or restored.  | NOT TESTED: Chua kiem; title va Repro Steps khong khop |
| 161627 | Closed | Settings > Security Roles > Archive Records Dialog > Missing border | The Archive Records dialog should display a border consistent with other permission dialogs.  | NOT TESTED: Chua do border dialog (X1) |
| 161631 | Closed | Device Details > Log > Filter > Status > Count indicator spacing is inconsistent | The Status filter count indicator should have consistent spacing with the other count indicators.  | NOT TESTED: Chua do spacing |
| 161633 | Closed | Device Details > Log > Log Grid > Bulk Select and Log Select are missing tooltips | A tooltip should be displayed when hovering over Bulk Select and Log Select controls.  | DA XAC NHAN OK: Tooltip "Bulk Select" (header) va "Log Select" (dong) co hien (F19, S3) |
| 161639 | Closed | Workspace Settings > Security Policies > Security Roles > Archive permission does not automatically change to  | The Archive permission should automatically change to "All" when the Create or Delete permission is selected, consistent with other permissions.  | DA XAC NHAN OK: Tick Delete: Create, Edit, Command, Actions va Archive thanh All (S22) |
| 161643 | Closed | Device Details > Log > No Results Found > Grid does not extend to full screen height | The grid should extend to the full available screen height when there are no log records.  | NOT TESTED: Chua do chieu cao grid |
| 161648 | Closed | Device Details > Log > Archive/Restore > Bulk Select checkbox remains checked after action | The Bulk Select checkbox should be unchecked automatically after the Archive or Restore action is completed.  | DA XAC NHAN OK: Sau Archive bulk, header checkbox khong tick, selection bi xoa (F10) |
| 161705 | Closed | Device Details > Log > New Incoming Log > Status value is blank until page refresh | The Status value should be displayed immediately when a new incoming log is received, without requiring a page refresh.  | NOT TESTED: Can log moi den realtime |
| 161709 | Closed | Device Details > Log > New Incoming Log > Cannot bulk select new incoming logs | The new incoming log should be selectable using the bulk selection checkbox.  | NOT TESTED: Can log moi den realtime |
| 161717 | Closed | Device Details > Log > No Data UI > Content is not centered | The No Data UI should be centered within the section.  | NOT TESTED: Chua do canh giua |
| 161728 | Closed | Team/Project/Site/Subsite > Members > Add Users > Security Roles > Incorrect column order | The Archive column should be placed before the Delete column, and the Delete column should be the last column in the table.  | NOT TESTED: Chua mo Members > Add Users |
| 161778 | Closed | Device Details > Log > Filter panel > Status > Multiple status filter chips can be selected simultaneously | Users should only be allowed to select one Status filter chip at a time.  | DA XAC NHAN OK: Status la single select: chon Archived thi Active bo chon (S11) |
| 161779 | Closed | Dark Mode > Device Details > Log > Confirm archive and Confirm restore dialogs > Content text is not readable | The content text in both dialogs should use a readable color with sufficient contrast.  | NOT TESTED: Chua test Dark Mode |
| 161782 | Closed | Reports > Audit Logs > Record Management > Archive/Restore Device Logs > Incorrect information is displayed | The Log ID and Log information should be displayed for Archive/Restore Device Logs audit log entries.  Archive  Single: Archived device log entry. Log ID: [Log ID] - [Log | DA XAC NHAN OK: Audit co "Log ID: [id] - [desc]" cho tung entry, ca don va nhieu (F21) |
| 161803 | Closed | Device Details > Log > Show/Hide Column button should be removed | The Show/Hide Column button should be removed from Device Details > Log.  | DA XAC NHAN OK: Toolbar Log chi co Pause va Export, khong co Show/Hide Column (S6) |
| 161810 | Closed | Reports > Audit Logs > Record Management > Archive/Restore > Undo > Audit record should not be logged | No audit record should be logged when the Undo action is performed.  | DA XAC NHAN OK: 4 thao tac Undo khong tao audit; 5 hanh dong commit tao 5 dong (F22) |
| 161920 | Closed | Device > Log > Selected log entries are automatically unchecked when a new log entry is received | Previously selected log entries should remain selected when new log entries are received/added to the list.  | NOT TESTED: Can log moi den realtime |
| 161921 | Closed | Device > Log > New log entry incorrectly displays Archived status and causes Restore to fail | A newly generated log entry should always have Active status by default. The status should change to Archived only after the user successfully archives that log entry.  | NOT TESTED: Can log moi den realtime |
| 161922 | Closed | Device > Log > Archive/Restore confirmation dialog displays incorrect status message for unaffected entries | Archive: 2 log entries are already archived and will not be affected.  Restore: 2 active log entries will not be affected.  | MOT PHAN: Mixed Restore dung wording (F11); mixed Archive chua thu |
| 161923 | Closed | Device > Log > Status filter does not default to Active | The Status filter should default to Active, and only Active Device Log entries should be displayed.  Per PLUS-5013 Acceptance Criteria:  “Archived Device Log Entries ar | DA XAC NHAN OK: Mo Device Log: Status mac dinh Active, "1 filter applied" (S7, S11) |
| 161929 | Closed | [Device Detail → Log] Exported CSV/Excel files – Create column should include both date and time | The Create column in both CSV and Excel exports should display the complete date and time for each log record.  The format should be consistent with the date/time format  | NOT TESTED: Chua tai file Export |
| 161933 | Closed | [Device Log] Archived status filter displays logs with Active status | When Status = Archived is selected, the log list should display only Archived logs.  Newly created or updated logs with Status = Active should not appear while the Archiv | NOT TESTED: Can log moi den realtime khi dang loc Archived |
| 161934 | Closed | [Device Detail → Log] Export Excel uses the previous Date Range after the filter is cleared | After clearing the Date Range filter, field Date Range filter should show blank.   https://thu123.360awareqa.com/aware/devices/device/108840/overview minhthutran140899@gm | NOT TESTED: Chua tai file Export |
| 161939 | Closed | [Device Detail → Log] Status filter count is not included in the total filter count | Selecting Active or Archived should be counted as one active filter.  The total filter count should update correctly whenever a Status filter is selected.   https://thu12 | DA XAC NHAN OK: Filters (1) va nut "1 filter applied" khi chon Status (S7, S8) |
| 161957 | Closed | [Device Detail → Log] Archive/Restore Log Device returns error 400 | The Archive action should successfully archive the selected log/device without errors.  The Restore action should successfully restore the selected log/device without err | DA XAC NHAN OK: Archive/Restore don le, bulk, Undo deu khong loi HTTP (F1-F15) |
| 161962 | Closed | [Device Detail → Log] Archive/Restore confirmation dialog is not displayed correctly | When one log row is selected and the user clicks Archive or Restore, the confirmation dialog should be displayed immediately.   https://thu123.360awareqa.com/aware/device | NOT TESTED: Chua thu chon 1 dong roi bam toolbar |
| 161969 | Closed | [Device Detail → Log] Incorrect grammar in Archive/Restore confirmation dialog | The confirmation dialog should display: “2 log entries are already archived and will not be affected.”   https://thu123.360awareqa.com/aware/devices/device/106866/log | NOT TESTED: Chua co mixed Archive de thay cau "are already archived" |
| 161974 | Closed | [Device Detail → Log] Filter panel is missing the total filter count and Clear All button | The total number of selected filters should be displayed correctly.  A Clear All button should be available to allow users to remove all selected filters at once.   https | DA XAC NHAN OK: Filters (N) va nut Clear All co (S8, S7) |
| 161975 | Closed | [Device Detail → Log] New logs are not displayed when Date Range filter is active | When a new log is created within the selected Date Range, the new log should be displayed in the Log list.  The appropriate new log signal/notification should be triggere | NOT TESTED: Can log moi den realtime voi Date Range |
| 161976 | Closed | [Settings → Custom Role] Save and Cancel buttons remain displayed after updating Device Archive permission | After clicking Save successfully, the Save and Cancel buttons should no longer be displayed.  The updated Archive permission should be saved and the page should return to | NOT TESTED: Chua Save role |
| 161980 | Closed | [Device Detail → Log] Users with Device Archive permission cannot view or manage archived logs | Users with Device → Archive = All permission should be able to:View archived device logs.  Archive applicable device logs.  Restore archived device logs.  The available | NOT TESTED: Chua test user role Viewer/Custom |
| 162096 | Closed | [Create custom Role → Device → Archive] Device Log Entries permission is not saved | The Device Log Entries permission should remain Yes after saving and reopening the Archive Records dialog.   https://thu123.360awareqa.com/aware/workspace-settings/securi | NOT TESTED: Chua Save role (chi xem dialog) |
| 162110 | Closed | [Mobile → Device → Log] Selection count displays incorrect text | The selection count should display “1 Select” or “2 Select” without the “Common.” prefix.  https://thu123.360awareqa.com/aware/devices/device/106866/log [REDA | NOT TESTED: Mobile chua test |
| 162128 | Closed | [Mobile → Device Log] Snackbar does not display archive confirmation and Restore option | After archiving the selected log entries, the snackbar should display:  [#] Device Log Entries Archived  Restore icon   https://thu123.360awareqa.com/aware/devices/device | NOT TESTED: Mobile chua test |
| 162130 | Closed | [Mobile → Device Log] Restore action from the archive snackbar returns Error 400 | Clicking the Restore icon in the snackbar should successfully restore the archived log entries without any error.  https://thu123.360awareqa.com/aware/devices/device/1088 | NOT TESTED: Mobile chua test |
| 161681 | Closed (Verified, build 5.0.0.724, 2026-10-13; parent 159975 PLUS-5155) | PLUS-5794 Manage > Devices > [Device] > Log > Device Log Is Not Usable on Mobile and Tablet | Layout compact tren phone, tablet va desktop; bo cot Status va chip; Created va Description de doc; archived = chu nghieng xam; hang tieu de cot chi co the giu tren desktop (A13). | DA XAC NHAN OK (phan lon) tren build 5.0.0.1211, 2026-11-25 (xem 2R): khong co cot Status o moi do rong; khong co hang tieu de duoi 1280 px, co tu 1280 px; contrast mau archived 4,16:1 (Q-018). Chua thu tren iPhone/iPad that. |

## 8. Coverage checklist
Display · Default value (Status = Active; Archive = All/None; Device Log Entries = No) · Valid input · Invalid input (archive entry da Archived, restore entry Active) · Boundary (1 entry, nhieu entry, Select All nhieu trang) · Required vs optional · Permission/role (predefined, custom All/None/Custom Yes/No, khong co quyen) · Empty state · Error state (400/404) · Loading state · Save then reopen (dialog Archive Records) · Cancel/close without saving (confirm dialog, Security Roles) · Effect on other screens (Audit Logs, Reports & Analytics > Logs, Export, Members > Add Users) · Time zone/date/format (cot Create, Date Range) · Notification/export (toast, snackbar, export) · Dark/Light theme · Mobile.

## 9. Test case candidates
De trong (de ChatGPT sinh sau khi review pack).

## 10. QA knowledge
| ID | Kind | Content | Source / date |
|---|---|---|---|
| K1 | Risk area | Log moi den (realtime) cung luc chon/loc/archive: nhieu bug (161705, 161709, 161920, 161921, 161933, 161975). Select All qua nhieu trang. Phan quyen Custom (161980 comment). Export (Status column, Date Range, Create time, SRA format). | ADO |
| K2 | Past defect | Xem muc 7; dung lam regression candidate, khong phai Expected Result. | ADO 2026-11-17 |
| K3 | Test data / naming | Khong tao Device Log that duoc bang UI (log do he thong/thiet bi phat sinh). Can mot device co san nhieu log; neu can tao Custom Role de test, dat ten `AI_QA_TEST_DLA_<run>`. | |
| K4 | Approved recipient | Khong co (khong co thong bao gui di trong pham vi nay). | |
| K5 | Environment / setup | Can: user co Archive Records (predefined role = All), user khong co quyen, custom role Device > Archive = All/None/Custom Yes/No; Dark Theme; mobile viewport. SRA workspace (sraqa) la moi truong khac, khong tu y chuyen. | |
| K6 | Cleanup | Restore moi entry da Archive trong run, tra Custom Role ve nhu cu hoac xoa role `AI_QA_TEST_DLA_`; ghi vao Test_Data_Ledger. Audit log khong xoa. | |
| K7 | Out of scope | Track, Protect, Collect, AFP (chi test 360 Plus). Show/Hide Column (BA noi khong lam). Figma chua co export. | |

## Ghi chu nguon
- Doc live 2026-11-17: story 160252 (28 field, 54 con: 9 Task, 45 Bug, tat ca Closed), cap nhat dossier: so Rev tung item khop `F:\360Plus_QA_Knowledge` (batch_022 va batch_194).
- Noi dung Description/AC/comment lay tu dossier (cung Rev voi live). Anh dinh kem cua bug 162128, 162130 va hinh Figma chua duoc mo.

## Nhat ky xac nhan (2026-11-17)
| Hang muc | Cach xac nhan | Ket qua |
|---|---|---|
| Story 160252 va 54 item con | Doc live qua REST (read-only), doi chieu System.Rev tung item voi dossier local | 55 item deu Closed; Rev khop; lan doi cuoi 2026-09-20; khong item moi |
| Mo ta/AC task 160257 (rev 30) | Doc live, kiem tra 14 chuoi chinh (toast, dialog, tooltip, filter, audit, export) | Khop muc 1-4 (dong co dau ">" khong so chuoi duoc vi ma hoa HTML, da doi chieu bang mat voi dossier) |
| Task 160253, 160254, 160255, 160256, BE 160905-160908 | Doc dossier cung Rev voi live | 160908 la ban cu cua 160257 (rev 11): khong dung lam nguon |
| Comment (38) va lich su revision 160257/160256 | Quet tu khoa + so sanh do dai/noi dung theo rev | Muc 1B; khong co comment bo cot Status/Quick Actions |
| 45 bug | Doc Repro/Expected tu dossier; so sanh Rev; quan sat build 1156 | Muc 7: 16 OK, 2 mot phan, 27 NOT TESTED |
| UI build 5.0.0.1156 | Quet that: Device Log, Security Roles, dialog Archive Records, full flow Archive/Restore/Undo, Audit Record Management | Muc 2A, 2B, 2C |
| UI vong 2 (2026-11-17, user Archive = None + tai khoan co quyen) | Log/filter/checkbox cua user None, export CSV/Excel user None, archive 1 log + CSV co Status, Select All nhieu trang, Create cascade, Reports > Logs, Add Users; da Restore | Muc 2D (D1-D9); Q1, Q2, Q4, Q5, Q11 tra loi bang quan sat |
| Chua lam | Khong file bug ADO; chua test: user None co thay entry Archived bi an (TC-089/096/097/098), Excel co Status, mobile, gioi han bulk, Date Range export, Dark Mode, log realtime | Muc 7 NOT TESTED, 2D |
| UI vong 3 (2026-11-17, build 5.0.0.1160, CLAR-003) | Probe open question: audit columns, Undo sau toast, Date Range export, Reports Logs, Security Roles predefined/Edit, Select All luc tai, Clear Filters, Add Users | Muc 2E (P1-P15); Q4, Q6 (Undo), Q7, Q11, Q-012..Q-015 tra loi bang quan sat; Q3 chua test; log 616493512 da restore |

## Defaults verification 2026-11-19 (rule default-values-fresh-item)
Read in a new Site Custom Security Role dialog (cancelled), build 5.0.0.1183.
- CONFIRMS: Devices row of a new custom role: View All, Edit None, Create unticked, Command None, Actions All, Archive None (bug 161559 expected "No"/default None for Custom).
- NOT re-verified on a fresh item: Device Log Status filter default = Active (bug 161923) - needs a new device with log entries; the previous reading came from an existing device.

### 2F. UI round 4 (review of TC-DLA after QA lead feedback), 2026-11-25, build 5.0.0.1211 (tag [UI 5.0.0.1211])
Account: "Vu Nguyen Testing User 23", Devices Archive = All (has Archive Records). Devices: 99813 ({DA}, 9 Active logs before and after) and 126887 "Vu Dummy Phone 23" (Inactive, 6 logs). Every Archive was restored in the same session; final state 9 Active / 0 Archived on 99813 and 6 Active / 0 Archived on 126887. Observed, not BA-approved.

| ID | Observation | Used by |
|---|---|---|
| P1 | Header checkbox tooltip "Bulk Select"; row checkbox tooltip "Log Select". | TC-DLA-007 (now Observed) |
| P2 | Status filter cleared, 9 of 9: header Direction, Type, Created, Description; no Status column; archived row in italic grey; no badge. Confirms C1/D9 on 1211. | TC-DLA-002 corrected |
| P3 | Mixed selection (1 Archived + 1 Active), toolbar Archive: Confirm archive "1 active log entry will be archived." / "1 log entry is already archived and will not be affected."; after confirm one toast "Device log archived."; both rows Archived. Both toolbar buttons (Archive and Restore) were shown for the mixed selection. | TC-DLA-026, 028 |
| P4 | Mixed bulk Archive then Undo on the toast: the Active row returned to Active, the pre-archived row stayed Archived. | TC-DLA-037 |
| P5 | Log tab of device 126887 (first opened this session): "1 filter applied", Status = Active. Status filter cleared on 99813 did not carry over to 126887. | TC-DLA-039 (not a brand-new item) |
| P6 | Grid Created column shows only the time ("4:03:51 AM"); the date is a group header ("2026/11/16"). Export Created is "2026-11-02 11:15:56 PM" (D3). | TC-DLA-087 |
| P7 | Inactive device 126887: Archive toast "Device log archived.", row left Active, appeared in Archived view; Restore toast "Device log restored."; device badge stayed Inactive. "AI_QA_TEST_DLA_InactiveDevice" does not exist (device search: 0). | TC-DLA-021 |
| P8 | Date Range group, once a range is set: "Date Range (1)" and a "Clear" link; Clear blanks the field and lists all rows; range text reads yyyy/MM/dd. Devices list keeps its own Status filter between visits (Inactive stayed applied; cleared afterwards). | TC-DLA-088, 089 |

Corrections to the case suite from this round: TC-DLA-002 (no Status column), TC-DLA-053 (step references 7 and 8, not 8 and 9), TC-DLA-087 (compare values, not format), TC-DLA-088 (use the Date Range "Clear" link), TC-DLA-021 (existing Inactive device). Not re-probed: {NONE} cases (051, 052, 054, 083-085, 090: need an Archive = None account), export downloads, mobile, theme and layout.

### 2G. UI round 5, user without Archive Records, 2026-11-25, build 5.0.0.1211 (tag [UI 5.0.0.1211])
Account: QA user shown as "Vu Nguyen@appvity.com"; the QA lead reported Devices Archive = None (the role is not visible to this user: no Settings menu). Read-only; nothing changed, no file downloaded. The Devices list shows 6 devices (Vu CP02 S25 and Vu Dummy Phone 23 among them, not 99813).

| ID | Observation | Used by |
|---|---|---|
| P9 | Log tab of Vu CP02 S25 (id 125373): columns Direction, Type, Created, Description; no row or header checkbox, no row action button; toolbar Pause and Export; filter button reads "Filter" (no default Status filter); Filters panel = Type, Direction, Date Range, no Status group; 1 - 20 of 7963. | TC-DLA-051 (Observed), TC-DLA-052 partial |
| P10 | Export icon menu for this user: CSV and Excel (same two items). Files not downloaded. | TC-DLA-079 |
| P11 | Reports > Logs for this user: "No filters selected" until a device is chosen; no archived data available to compare. | TC-DLA-090 not run |

Still not run for this user: 052, 084, 090 (need an Archived log made by the privileged account first), 083 and 085 (need downloaded export files), 054 (Custom role, Device Log Entries = No).

### 2H. Export probe as user without Archive Records, 2026-11-25, build 5.0.0.1211 (tag [UI 5.0.0.1211])
Same restricted account as 2G, device Vu CP02 S25 (id 125373), default view, no filter, no row selected. The QA lead allowed the two downloads; both files were read from an isolated copy and deleted afterwards.

| ID | Observation | Used by |
|---|---|---|
| P12 | CSV (UTF-16): header Direction, Type, Created, Description; 7963 data rows (equals the paginator total); no "Archived" text; Created "2026/11/04 10:48:51 PM" format yyyy/MM/dd hh:mm:ss AM/PM; rows oldest first (grid is newest first). Excel: sheet "Logs"; lines "Testing", "Workspace Name: QA web 360plus", "Report/List Name: Device Log", "Date Range:" (blank), "Export Date/Time: 2026/11/25 05:21 AM", then header Direction, Type, Created, Description and 7963 data rows; no "Archived" text. The grid row 10:48:51 PM under header 2026/11/04 equals the last CSV and Excel row. | TC-DLA-083, 085 (Observed), 086, 087 |

Note: D3 ("2026-11-02 11:15:56 PM", dashes) differs from P12 (slashes); D3 was read on another account and is SUPERSEDED for the date format. Both files contain only Active rows because no log of Vu CP02 S25 was archived at that time, so the exclusion of Archived entries (TC-DLA-084) is still not proven.

### 2I. Archived entry seen by a user without Archive Records, 2026-11-25, build 5.0.0.1211 (tag [UI 5.0.0.1211])
Sequence: privileged account (Vu Nguyen Testing User 23) archived one log on Vu CP02 S25 (id 125373); the restricted user (shown as Vu Nguyen@appvity.com, Devices Archive = None per the QA lead) then read it. The privileged account restores the log afterwards (see ledger).

| ID | Observation | Used by |
|---|---|---|
| P13 | Archive of "Device Shutdown Initiated." (2026/11/04, 6:59:15 PM EST = 7:59:15 PM AST) from the row menu: toast "Device log archived."; privileged total 7963 to 7962 in the Active view. | TC-DLA-052 |
| P14 | Restricted user, same device: 1 - 20 of 7962; the grid goes from Device Boot Completed 10:11:20 PM straight to the fused row at 7:59:15 PM (the archived row is absent). Description search "Device Shutdown Initiated": 2 rows (5:29:37 AM, 1:49:07 AM). | TC-DLA-052 |
| P15 | Restricted user CSV export: 7962 data rows, header Direction, Type, Created, Description, no row for the archived entry, no "Archived" text. File deleted after reading. | TC-DLA-084 |
| P16 | Restricted user Reports > Logs, Device Select = Vu CP02 S25: 1 - 10 of 7962; the archived entry is absent; search returns 2 rows. Device Select cleared afterwards. | TC-DLA-090 |

R6, R8 and R9 are now observed for the restricted user on this device. Still not run: TC-DLA-054 (Custom role, Device Log Entries = No) and the mobile and theme cases.

### 2J. Role lookup for TC-DLA-054, 2026-11-25, build 5.0.0.1211 (read-only)
The QA lead named "Vu Project - Archive None" as the role to use. Settings > Security Policies > Security Roles shows it under Project Singular Feg Security Roles, assigned to "00 Vu Project 06/25/2024", with the Devices row set to Archive = None (not Custom). It is therefore an Archive = None role, the same case as TC-DLA-051/052/083-085/090, not a Custom role with Device Log Entries = No. The search "Archive" also lists Site Archive (Devices Archive = All), Site Archive 2, Subsite Archive, Team Archive and Project Archive None; only Site Archive was opened. No role with Devices Archive = Custom and Device Log Entries = No was found, so TC-DLA-054 stays Setup pending. Not verified: that the restricted account used in 2G-2I gets its None from this role (role assignment is per site, project and team).

### 2K. Role created for TC-DLA-054, 2026-11-25, build 5.0.0.1211
At the QA lead's request the Site Custom Security Role "AI_QA_TEST_DLA_CustomNo" was created (Settings > Security Policies > Security Roles > + > Site Custom Security Role). Title and Assigned to were required for Save (Save stayed disabled until a site was ticked); Assigned to = "00 Vu Site 12/06/2023" only. Devices row: View All, Edit None, Create unticked, Command None, Actions All, Archive = Custom; the Archive Records dialog (Cancel, unchanged) shows Device Log Entries = No. After Save the role is listed as Enabled and reopening shows Devices Archive = Custom and Device Log Entries = No. The role is not assigned to any user; the QA lead assigns it to a test user and signs in for TC-DLA-054.

### 2L. TC-DLA-054 probe with the role AI_QA_TEST_DLA_CustomNo, 2026-11-25, build 5.0.0.1211 (tag [UI 5.0.0.1211])
The QA lead assigned the role from 2K to the restricted QA user and signed in. After the change the user's sidebar also lists Sites qaweb360plus and Subsites Plural under Spaces (View ticked in the role), so the new role is active.

| ID | Observation | Used by |
|---|---|---|
| P17 | Log of Vu CP02 S25 (id 125373): columns Direction, Type, Created, Description; no checkboxes, no row action button; toolbar Pause and Export; filter button "Filter"; Filters panel = Type, Direction, Date Range, no Status group; 1 - 20 of 7964. Same result as Archive = None. | TC-DLA-054 (Observed) |

Limit: the user may still hold the earlier Archive = None role next to the new one, so P17 shows the same outcome as None; it does not prove that Custom + No alone gives it. The QA lead's earlier statement (CLAR-001, tester-reported) is now matched by the build.

### 2M. Re-read of nine cases on build 5.0.0.1211, privileged account, 2026-11-25 (tag [UI 5.0.0.1211])
Account "Vu Nguyen Testing User 23" (Devices Archive = All). Device 99813 for the Log checks; Security Roles only through the New Site Custom Security Role dialog (Cancel, nothing saved). One log was archived and restored on 99813 (final 9 Active, 0 Archived).

| ID | Observation | Case |
|---|---|---|
| P18 | Archived row in the Archived view: italic, rgb(122, 124, 133); Active rows regular. | TC-DLA-003 |
| P19 | One Archived + one Active ticked: "2 item(s) selected", Archive and Restore toolbar buttons both shown. | TC-DLA-010 |
| P20 | Filters panel: Type (5 chips), Direction (2), Status (Active, Archived) below Direction, Date Range. | TC-DLA-043 |
| P21 | Empty Archived view: "No results found", help line, "Clear Filters"; no paginator; Export icon disabled. | TC-DLA-045 |
| P22 | Archive column: 24 cells, 1 selector (Devices). | TC-DLA-058 |
| P23 | Cancel in the Archive Records dialog keeps "Custom". | TC-DLA-061 |
| P24 | Create ticked: Edit All, Actions All, Archive All, Delete ticked and disabled, Command None. | TC-DLA-065 |
| P25 | Empty Title: Save disabled, "Title is required." | TC-DLA-067 |
| P26 | Export icon menu: CSV, Excel. | TC-DLA-079 |

Also re-read: Devices Edit = All leaves Archive None, Create and Delete unticked, Command None (TC-DLA-066); Edit options are All, Config Templates Only, None. No case carries "Re-verify on current build" any more.

### 2N. Mobile layout probe, 2026-11-25, build 5.0.0.1211 (tag [UI 5.0.0.1211])
**Method (QA lead's instruction: switch the site to its responsive/mobile layout and probe).** The Chrome window could not be resized (the inner width stayed 1707 px after resize_window). The Device Log page of device 99813 ({DA}) was therefore loaded inside a same-origin frame 430 px wide (inner width 427 px) on top of the signed-in page, so the app's own phone-width layout applied. Account: privileged (Devices Archive = All). **CLAR-004** (QA lead, 2026-11-25): what is observed on the site is BA-approved, so these readings are Expected Results. Not covered: the native mobile app, a real touch device, dark mode, a user without Archive Records in this layout.

| ID | Observation | Used by |
|---|---|---|
| P27 | Ticking one row: toolbar text "1 selected" and a blue "Archive" button; two rows: "2 selected". No "Common." prefix, no "item(s)". Pause and Export icons stay. | TC-DLA-096 |
| P28 | Two Active rows ticked, tap Archive: no confirmation dialog; one snackbar "2 device log entries archived." with a restore icon at its right end; the rows leave the Active list. | TC-DLA-097, 105 |
| P29 | One row ticked, Archive: snackbar "Device log archived."; tapping the snackbar icon restores the row (list 1 - 9 of 9, row regular), no error. | TC-DLA-098 |
| P30 | Bulk Archive of two rows, tap the snackbar icon: both rows return to Active (regular), no error. | TC-DLA-111 |
| P31 | Archived view: chip "Status: Archived", rows italic grey, paginator "1 - 2 of 2"; two rows ticked: "2 selected" and a blue "Restore" button; tap: no dialog, snackbar "2 device log entries restored." (icon = archive), then "No results found" with the help line and a "Clear Filters" button, Export icon greyed. | TC-DLA-106, 107, 109 |
| P32 | "Clear Filters" in the empty state: no Status chip, filter icon without badge, 1 - 9 of 9. | TC-DLA-109 |
| P33 | Filter icon opens a slide-in panel: "Filters (1)", "Clear All", Type (Alerts, IP, Email, SMS, Activity), Direction (Incoming, Outgoing), Status (1) with "Clear" (Active selected, Archived), Date Range; tapping Archived selects only Archived; tapping the dimmed area closes the panel; the chip under the search then reads "Status: Archived". | TC-DLA-108 |
| P34 | Layout: top bar with menu, logo, search, help, notifications, messages, K-AI and avatar icons; breadcrumb; filter icon with badge "1" and a "more" icon; tab strip scrolls (Overview ... Files); card with Search, Pause, Export; chip "Status: Active"; no column header row; date group headers; rows with checkbox, time, Description (cut, list scrolls sideways); paginator under the list (page size 20, range, navigation). No row action button exists (0 "Device logs action menu" buttons in the DOM, also at the far right). Row checkboxes show the tooltip "Log Select". | TC-DLA-104, 110 |

Differences from the desktop flow, accepted by CLAR-004: no Confirm archive or Confirm restore dialog on the toolbar buttons; counter text "N selected"; snackbar text equals the desktop text; no row action menu. Q-003 (mobile text) is answered by P28; bug 162110 text "1 Select" and the older B23 text "[#] Device Log Entries Archived" are superseded by the observed text. Final state of {DA}: 9 Active, 0 Archived (every archive was undone or restored).

### 2O. Mobile layout as a user without Archive Records, 2026-11-25, build 5.0.0.1211 (tag [UI 5.0.0.1211])
Same frame method as 2N (a 430 px same-origin frame, inner width 427 px). Account: the restricted QA user (shown as Vu Nguyen@appvity.com; Devices Archive = None per the QA lead; it also holds the role AI_QA_TEST_DLA_CustomNo from 2K). Device Vu CP02 S25 (id 125373). Read-only; nothing was changed or downloaded. CLAR-004 applies (observed = BA-approved).

| ID | Observation | Used by |
|---|---|---|
| P35 | Log in the phone-width layout: no row checkbox (0 visible checkboxes), no Archive or Restore button (0), no row action button (0); tapping a row selects nothing and shows no toolbar; card header Search, Pause, Export; no "Status:" chip; filter icon without badge; paginator "1 - 20 of 7964" with page size 20. Filter panel: header "Filters" (no count), Type (Alerts, IP, Email, SMS, Activity), Direction (Incoming, Outgoing), Date Range; no Status group, no "Clear All". Export icon menu: CSV and Excel (no download). | TC-DLA-112, 113, 114 |

### 2P. List controls: paging, search, filter chips, Date Range, Clear (crossings), 2026-11-25, build 5.0.0.1211 (tag [UI 5.0.0.1211])
Rule `tc-option-combinations` item 7 (list pages: cross the controls). Account: privileged. Device Vu CP02 S25 (id 125373, 7964 Active, 0 Archived at the time; the ToggleCameraView log of 2026-11-25 included). Read through the DOM with the UI driven by clicks; chips and paginator buttons were clicked through their elements. CLAR-004 applies (observed = BA-approved). Counts are the values of that day.

| ID | Observation | Used by |
|---|---|---|
| P36 | First view: Items per page 20, "1 - 20 of 7964". Options with 20 selected: 5, 10, 20, 25, 50, 100, 250. After choosing 10 (or 25 or 5) the options are 5, 10, 25, 50, 100, 250: 20 is no longer offered (Q-017). The chosen size is remembered for this device and account: it survived a full reload and showed in the mobile frame; device 99813 still showed 20. | TC-DLA-115, 116, 117 |
| P37 | Size 10: page 1 "1 - 10 of 7964" first/previous disabled; next "11 - 20"; last "7961 - 7964 of 7964" (next/last disabled); previous from last "7951 - 7960"; first "1 - 10". | TC-DLA-118, 119 |
| P38 | From page 2: a new search gives "1 - 5 of 5" (page 1, buttons disabled); a filter chip change gives "1 - 10 of 325" and keeps size 10. Search is case-insensitive ("boot", "BOOT"), accepts part of the text ("Boot Comp") and ignores spaces around the text: 5 results each. No match "zzzqqq": "No results found" with "Clear Filters" and no paginator; clearing the search returns "1 - 10 of 7964". | TC-DLA-119, 120, 121, 123 |
| P39 | Search "IP" gives 7947, equal to the Type = IP chip count; "6:59" gives 7 (it matches the time text of Created); "2026/11/04" and "11/04" give no results (the date is only in the group header); "Queue" 3; "Settings Sent" 311; "in" 6231. | TC-DLA-122 |
| P40 | After a reload: Search empty, chips back to the default (Active only), Date Range blank, label "1 filter applied"; the page size stays. | TC-DLA-124 |
| P41 | Type chips (Alerts, IP, Email, SMS, Activity) are multi select with OR: IP 7947, IP + Alerts 7963 (Alerts 16). Direction chips are single select (Outgoing replaced Incoming): with the two Type chips Incoming 7622, Outgoing 325. Panel header "Filters (n)" and the button "n filters applied" count the selected chips plus the Date Range (Alerts + IP + Active = 3; + Outgoing = 4; + Date = 5); group headers show "Type (2)", "Direction (1)", "Status (1)", "Date Range (1)" each with a "Clear" link; Clear in Direction removed only Outgoing (count back to 7963 with the two Type chips and no date). | TC-DLA-125 to 129 |
| P42 | Date Range: chosen only in the calendar (typed text in the fields is ignored); one day 2026/11/04 gives "2026/11/04 - 2026/11/04", "Date Range (1)", "2 filters applied" (with Status) and 1858 rows; with Types + Outgoing + that day: "No results found" (outgoing logs are dated 2026/11/03), "5 filters applied"; after Clear in Direction: 1858 with Types and the day. | TC-DLA-130, 131, 132 |
| P43 | Search with the day 2026/11/04: "boot" 5, "queue" none, "shutdown" 3. Search with Outgoing: "queue" 3, "boot" none (boot rows have no direction). | TC-DLA-133, 134 |
| P44 | Clear All (Outgoing + Date set): no chip left in any group including Status, Date blank, button "Filter", 1 - 10 of 7964 (Active and Archived), page size 10 kept. | TC-DLA-135 |
| P45 | Header texts are not interactive: clicking Created or Description changes nothing (no sort arrow, cursor default, 0 sort elements); order stays newest first, grouped by date; no status card row above the list. | TC-DLA-136 |
| P46 | Phone-width layout (frame, see 2N): Next gives "6 - 10 of 7964" with size 5, Last "7961 - 7964 of 7964"; search "boot" "1 - 5 of 5" from page 2 with all buttons disabled, cleared "1 - 5 of 7964"; chips Alerts 16, Alerts + IP 7963, Outgoing 326, Incoming 7622 (single select), all off 7964; the chip row under the search shows only "Status: Active". | TC-DLA-137 to 139 |

Side effects: the page size of device 125373 for the privileged account is now 5 and cannot be set back to 20 through the UI (Q-017); no other state changed (filters and Date Range reset by reload or Clear All; the mobile frame was removed).

### 2Q. Saved state after a full refresh, 2026-11-25, build 5.0.0.1211 (tag [UI 5.0.0.1211])
Privileged account, device 99813 ({DA}, 9 Active before and after). Each change was made in the UI (row menu, toolbar, Confirm dialog), then the page was loaded again (full navigation to the same address) and the Active list and the Archived list were read. After every refresh the Status filter is back to Active (P40). CLAR-004 applies.

| ID | Observation | Used by |
|---|---|---|
| P47 | Single Archive (row menu): Active "1 - 8 of 8" after the refresh, the row is not listed; Archived view "1 - 1 of 1" with that row. Bulk Archive of two rows (toolbar, Confirm archive "2 active log entries will be archived."): after the refresh Active "1 - 6 of 6", Archived "1 - 3 of 3" (the earlier row plus both). | TC-DLA-140, 141 |
| P48 | Bulk Restore of the three archived rows (Confirm restore "3 archived log entries will be restored."): after the refresh Active "1 - 9 of 9", Archived view empty. Single Restore (row menu in the Archived view): after the refresh Active "1 - 9 of 9", Archived empty. | TC-DLA-142, 143 |
| P49 | Single Archive, then the restore (Undo) icon on the toast "Device log archived.": the list returned to "1 - 9 of 9"; after the refresh Active "1 - 9 of 9" and the Archived view empty. | TC-DLA-144 |

Final state of {DA}: 9 Active, 0 Archived. Cross-user persistence (another account no longer sees an archived log) was already read in 2I (TC-DLA-052, 084, 090).

### 2R. Bug 161681 (PLUS-5794) doc live tren ADO va probe layout theo do rong, 2026-11-25, build 5.0.0.1211 (tag [UI 5.0.0.1211])
**Nguon ADO (doc live 2026-11-25, rev 27):** Bug 161681 "PLUS-5794 Manage > Devices > [Device] > Log > Device Log Is Not Usable on Mobile and Tablet", Closed / Verified, Found In 5.0.0.120, Integration build 5.0.0.724, Kieu Vo dong 2026-10-13, Severity 3 - Medium, Priority 2, Iteration Sprint 253, assigned Loc Nguyen; Related/Parent 159975 "PLUS-5155 Plus Web Bugs V5.0" (User Story, Active). Lich su state: New 08-31 (Logan Herrera) > Active 09-03 > Resolved 09-10 (Loc Nguyen: an menu trai o iPhone/iPad, user phai cuon ngang) > Active "Not fixed" 09-14 (Thu Tran) > Resolved 09-17 > Closed 09-18 (build 366) > Active "Regression" 10-04 (Tim Do) > Resolved 10-06 > Closed "Verified" 10-13 (build 724). 9 comment: Vu Nguyen 09-10 (an menu trai; user cuon ngang), Tim Do va Dave Novak 09-10 (Dave: "khong lam gi ma goi Resolved khong tot"), Gregory Herboek 09-10 (dua ra khoi Resolved) va **09-14 (huong duoc Dave Novak duyet: baseline 4.7.1, bo hang tieu de cot, giu tieu de ngay, bo cot Status va chip, giu checkbox va Archive/Restore, Created va Description hien tren phone va tablet, archived chu nghieng xam, khong them tab/setting/selection mode/dialog xac nhan/o ly do)**, Logan Herrera **10-02 (cap nhat: hang tieu de cot co the giu tren desktop; bug van mo)**, Tim Do 10-04 (chuyen sang 159975). Ban QA retest ghi trong Repro Steps: bo cuc compact ap dung duoi 960 px, tu 960 px tro len layout bang cu quay lai (iPad Mini ngang, iPad Pro doc va ngang, desktop); desktop co the giu hang tieu de nhung phai bo cot Status va chip/gia tri Status o hang. Repro goc: iPhone/iPad, 5.0 vs 4.7: iPhone chi thay checkbox, Direction, Type, khong thay Created va Description. Hinh dinh kem (4 anh 5.0 va 4.7) chua duoc mo. QA 161681 khong co comment verify sau 10-13.

**Probe (khung cung origin, do rong trong = viewport; tai khoan co quyen Archive; thiet bi 99813 va 125373; CLAR-004: quan sat = BA duyet).** Khung 427 px (phone), 767 px (tablet doc), 956 den 1281 px, cua so goc 1707 px (desktop).

| ID | Quan sat | Case |
|---|---|---|
| P50 | Hang tieu de cot "Direction Type Created Description" **khong co** o do rong trong 387, 765, 956, 957, 960, 961, 1024, 1153, 1216, 1277 va 1278 px; **co** tu 1280 px (1280, 1281, 1707). Mau dieu chinh QA "960 px" khong con dung tren build 1211: nguong thuc te la 1280 px. Header khong bao gio co cot Status. | TC-DLA-145, 146 |
| P51 | Duoi 1280 px: dong gon 1 dong, tieu de nhom theo ngay (vd 2026/11/16), moi dong co checkbox, Direction (icon mui ten) va Type (chu "IP") khi log co, gio Created va Description (cat bang dau "..." o 767 px); khong co cot Status, chip hay gia tri Status trong dong; khong co nut row action. Phone 390 px: danh sach cuon ngang (noi dung rong 800 px tren khung 339 px); tablet 767 px va 956 px: khong cuon ngang. | TC-DLA-147, 148 |
| P52 | Menu trai an o 427 px va 767 px (icon menu o goc tren trai); tren cua so rong menu trai hien. | TC-DLA-148 |
| P53 | Hang Archived (desktop): chu nghieng, mau rgb(122, 124, 133) tren nen trang, ca gio Created va Description; contrast 4,16:1 (WCAG AA cho chu thuong la 4,5:1). Checkbox o hang Archived giu vien rgba(0,0,0,0.54) giong hang Active; nut menu hang giu mau rgb(68, 71, 78). Hang Active: chu rgba(0,0,0,0.87). | TC-DLA-003, 149 |

Chua thu: iPhone va iPad that (Safari), xoay man hinh that, dark mode; dung khung cung origin thay cho thiet bi that. Du lieu: 99813 archive va restore 1 log, cuoi 9 Active 0 Archived.

### 2S. Archive and Restore combinations, 2026-11-25, build 5.0.0.1211 (tag [UI 5.0.0.1211])
Privileged account. Devices: 99813 ({DA}, 9 Active; 4 IP rows with an outgoing arrow, 5 system rows), 125373 ({DB}, 7964 Active; Email 1, SMS 0, Activity 0), the Archived device "Vu Test Archive Share - Archived 2026/11/24" (id 140812, 5 logs) and the Deleted device "Vu CP00 iPhone 16 Pro - Deleted 09/29/2026" (id 121089, 9198 logs). Every change was made in the UI (row menu, toolbar, Confirm dialog); every row was restored; final state 9 Active / 0 Archived on 99813, 7964 / 0 on 125373, 5 / 0 on 140812 and 9198 / 0 on 121089. CLAR-004 applies.

| ID | Observation | Case |
|---|---|---|
| P54 | Type = IP (4 rows): Archive from the row menu gives "1 - 3 of 3", button "2 filters applied"; the Archived view keeps the IP chip ("1 - 1 of 1"); Restore there gives "No results found"; Active + IP back to "1 - 4 of 4". Direction = Outgoing behaves the same (4 rows; Restore with the toolbar showed "1 archived log entry will be restored."). | TC-DLA-150, 151 |
| P55 | Date Range 2026/11/16 (2 logs): single Archive "1 - 1 of 1", Archived view keeps the range ("1 - 1 of 1"), Restore and Active "1 - 2 of 2". Header checkbox in the range: "2 item(s) selected", Confirm archive "2 active log entries will be archived."; Archived "1 - 2 of 2"; Confirm restore "2 archived log entries will be restored.". | TC-DLA-152, 153 |
| P56 | Header checkbox on the whole list (9 rows, one page): "9 item(s) selected", Confirm archive "9 active log entries will be archived."; Active list empty ("No results found"); Archived "1 - 9 of 9", 9 italic rows; restore all with the header checkbox. | TC-DLA-154 |
| P57 | Shift + click (row 1 then Shift + row 4) in the Archived list: "4 item(s) selected", rows 1 to 4 ticked, Confirm restore "4 archived log entries will be restored."; Archived 5 left, Active 4. Shift range of rows 1 to 3 in the Active list: "3 item(s) selected", Confirm archive "3 active log entries will be archived.", Active "1 - 1 of 1" (4 before). | TC-DLA-155, 156 |
| P58 | Size 5, page 2 "6 - 10 of 7964": Archive the first row: "6 - 10 of 7963", page 2 kept and refilled by the next log; Archived "1 - 1 of 1"; Restore: total 7964. | TC-DLA-157 |
| P59 | Last page "7961 - 7964 of 7964" (4 rows): Archive the last row: "7961 - 7963 of 7963" (3 rows, same page); Archived "1 - 1 of 1"; Restore: 7964. | TC-DLA-158 |
| P60 | Email chip (1 log, Type text "MAIL"): Archive leaves "No results found"; Archived view shows it; Restore brings it back. SMS and Activity chips: no logs on {DB}. | TC-DLA-159 |
| P61 | Archived device 140812: state badge "Archived", 5 logs, row action present; Archive: toast "Device log archived.", Active "1 - 4 of 4"; Archived view "1 - 1 of 1"; Restore: Active "1 - 5 of 5". The Devices list keeps its Status filter between visits (cleared with Clear All: 1832 devices). | TC-DLA-160 |
| P62 | Deleted device 121089: badge "Deleted", 9198 logs, row action present; Archive: toast "Device log archived.", "of 9197"; Archived "1 - 1 of 1"; Restore: "of 9198". | TC-DLA-161 |
| P63 | With one log of 99813 archived, 125373 still shows 7964 Active and an empty Archived view. | TC-DLA-162 |
| P64 | Restore from an Archived list narrowed by the search "Activated" (2 rows, "Device Activated" and "deactivated" match): the list still showed 2 rows 5 seconds after the Restore and 1 row after 11 seconds (without a search it refreshed in about 3 seconds). | TC-DLA-163 |
| P65 | Two tabs, same account: row archived in tab B; in tab A (not refreshed) Archive on the same row gives no toast and no message, the list stays "1 - 9 of 9" with the row regular; after F5 it is gone. | TC-DLA-164 |
| P66 | Two tabs: rows 1 and 2 archived in tab B; in tab A rows 2 and 3 ticked: Confirm archive "2 active log entries will be archived.", then the toast "2 device log entries archived." and Active "1 - 6 of 6"; Archived 3 rows. | TC-DLA-165 |

Still not covered: an Archive or Restore that fails on the server (400, 404, network loss), the bulk maximum (Q-006), two different accounts at the same time (the two-tab probe used one account), Select All over several pages or with 100 or 250 rows (not tried on shared data), SMS and Activity logs (none exist on the devices used).
