# Spec Pack: Manage > Devices > [Device] > Log > Archive Device Log Records (Story 160252, PLUS-5011 R5.0)

> Template v2. Pack nay duoc dung **chi tu ADO** (story + 9 task + 45 bug, tat ca Closed). **Chua quet UI** tren QA: moi dong deu la `[REQ ADO nnn]` hoac `[GUESS]`, khong co `[UI <build>]`. Chua doc build. Hanh vi that tren build can duoc xac nhan bang UI scan truoc khi ket luan PASS/FAIL.
> Khong ghi mat khau, token, cookie, response link hay duong dan `Account\`. Mot so bug co credential trong Repro Steps; da loai bo khoi pack.

| Field | Value |
|---|---|
| Owner | Claude (doc ADO) |
| Reviewer | Vu Nguyen |
| Date | 2026-11-17 |
| Build (Avatar > About) | Not read (pack chua quet UI) |
| Environment | https://qaweb360plus.360awareqa.com/ (chua mo trong lan lap pack nay) |
| Account / role used | Khong co (khong chay UI) |
| Related ADO items | Story 160252; Task 160253, 160254, 160255, 160256, 160257 (FE) va 160905, 160906, 160907, 160908 (BE); 45 bug (muc 7) |
| Status | Draft |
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

## 2. UI inventory (tu mo ta task; chua doi chieu UI that)
| ID | Control (label) | Type | data-testid | Default state | Visible when / Enabled when | Tag |
|---|---|---|---|---|---|---|
| U1 | Device Log Table | Table | Not captured | Hien Active entries | Manage > Devices > [Device] > Log | [REQ ADO 160257] |
| U2 | Checkbox/Selection (hang va Bulk Select) | Checkbox | Not captured | Unchecked | Hang: user co Archive Records (theo bug 161633 co tooltip) | [REQ ADO 160257] |
| U3 | Cot Direction, Type, Created, Description | Column | Not captured | Hien | Moi user | [REQ ADO 160257] |
| U4 | Cot Status (Active / Archived) | Column | Not captured | Hien | Chi user co Archive Records | [REQ ADO 160257] |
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

## 3. Behavior (hanh dong -> ket qua)
| ID | Action | Precondition | Result | Error / empty / loading | Req link | Tag |
|---|---|---|---|---|---|---|
| B1 | Mo Device Log voi user co Archive Records | Co ca entry Active va Archived | Status filter mac dinh Active; chi Active hien; cot Status hien Active/Archived | | R4, R5 | [REQ ADO 160257, 161923] |
| B2 | Mo Device Log voi user khong co Archive Records | | Khong thay cot Status, Quick Actions, filter Status, checkbox archive; khong thay Archived entry | | R6 | [REQ ADO 160257] |
| B3 | Chon 1 entry Active, bam Quick Action Archive | Quyen Archive Records | Hien confirm (bug 161962: phai hien ngay); sau Confirm entry doi sang Archived, an khoi view Active, toast "Device log archived." + Undo | Loi 400/404 la bug da sua (161957, 161921) | R3, R12, R13 | [REQ ADO 160257] |
| B4 | Chon nhieu entry, bam toolbar Archive selected records | Chon entry Active (co the lan Archived) | Confirm: "[#] active log entry/entries will be archived. [#] log entry/entries is/are already archived and will not be affected. Are you sure you want to archive the selected log entries?"; sau Confirm hien 1 toast "[#] device log entries archived." | | R13, R15 | [REQ ADO 160257] |
| B5 | Chon entry Archived, bam Quick Action Restore hoac toolbar Restore selected records | Status filter gom Archived | Confirm restore ("[#] archived log entry/entries will be restored. [#] active log entry/entries will not be affected. Are you sure you want to restore the selected log entries?"); sau Confirm hien toast "Device log restored." hoac "[#] device log entries restored." | | R3, R13, R15 | [REQ ADO 160257] |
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
| Q1 | Quyen "Archive" khi Custom > Device Log Entries = No: user co duoc nhin thay entry Archived va thao tac Archive/Restore khong? Bug 161980 con comment "still error" (Custom No van thay Archive; None van xem duoc Archived). Ket qua mong doi cuoi cung la gi? | B22, L2, test phan quyen | Logan Herrera / chua hoi | |
| Q2 | Tu dong doi Archive sang All khi bat Create hoac Delete (bug 161639) chi co trong bug, khong co trong task 160253. Day la requirement chinh thuc? Co ap dung cho moi record type va cho Edit khong? | B19 | Logan Herrera / chua hoi | |
| Q3 | Mobile snackbar: text "[#] Device Log Entries Archived" khac toast desktop "[#] device log entries archived." Hai nen thong nhat? Restore tren mobile co snackbar rieng khong? | B23, R13 | Logan Herrera / chua hoi | |
| Q4 | Audit event: gia tri Event Name va Event Description cho Archive/Restore la gi (comment 2026-09-07 chi chot Additional Information, noi Event Name/Description phan biet archive hay restore)? Cot Category/Module la gi? | L8-L10 | Logan Herrera / chua hoi | |
| Q5 | Chon "Select All" tren nhieu trang: tong so chon, trang thai Select All khi chuyen trang va khi co log moi (bug 161920 comment cuoi con 2 loi). Hanh vi mong doi chinh xac? | B8, B13 | Logan Herrera / chua hoi | |
| Q6 | Gioi han: so entry toi da cho mot lan bulk Archive/Restore? Quy tac ve Undo khi toast het han hoac user chuyen trang? | B4, B7 | Logan Herrera / chua hoi | |
| Q7 | Date Range hien tai: sau khi clear Date Range, Export dung gia tri nao (bug 161934 mo ta "Date Range filter should show blank")? Co mot thong nhat Export luon theo filter dang ap? | B17 | Logan Herrera / chua hoi | |
| Q8 | Pham vi san pham: story ap dung Plus, Track, Protect, Collect, AFP. Chi test 360 Plus tren QA la du? | Pham vi | Vu Nguyen / chua hoi | |

## 7. Known bugs / exclusions (tat ca 45 bug Closed; State doc live 2026-11-17, Rev khop dossier)
"Closed" khong chung minh fix da co tren build hien tai. Cot cuoi: bug con comment "still error" tai thoi diem comment (re-read live truoc khi dung lam regression). **Khong loai tru** bug nao khoi test (Closed); dung lam regression candidates.

| ADO ID | Scenario (rut gon) | Ghi chu |
|---|---|---|
| 161524 | Pagination hien "0 of 0" khi khong co log | |
| 161525 | Tooltip Archive selected records sai ("Archive") | Expected "Archive selected entries" |
| 161526 | Tooltip Restore selected records sai ("Restore") | Expected "Restore selected entries" |
| 161527 | Confirm cua Restore hien chu "Archive" | |
| 161531 | Khong co toast sau Archive/Restore | |
| 161532 | Filter Active van hien Archived | |
| 161539 | Predefined roles: Device Log Entries phai la Yes | |
| 161559 | Custom role: Archive Custom, mac dinh phai la No | |
| 161604 | Export Log: cot Status hien khi khong co quyen Archive | |
| 161607 | SRA Workspace Export phai dung format SRA cu | URL SRA workspace rieng |
| 161608 | Search bar nen transparent white (Light) | Tieu de va Repro Steps khong khop (Repro copy tu 161531). Can xac nhan |
| 161627 | Dialog Archive Records thieu border | |
| 161631 | Status filter count spacing khong deu | |
| 161633 | Bulk Select/Log Select khong co tooltip | |
| 161639 | Archive khong tu doi All khi chon Create/Delete | Xem Q2 |
| 161643 | No Results grid khong full height | |
| 161648 | Bulk Select van checked sau action | |
| 161705 | Log moi: Status rong cho den khi refresh | |
| 161709 | Khong chon duoc log moi bang bulk select | |
| 161717 | No Data UI khong can giua | |
| 161728 | Members > Add Users: thu tu cot Archive/Delete sai | |
| 161778 | Chon duoc 2 chip Status cung luc | Phai single select |
| 161779 | Dark Mode: noi dung Confirm dialog kho doc | |
| 161782 | Audit: thieu Log ID/Log information | Comment 2026-09-11: moi entry phai co nhan "Log ID:" |
| 161803 | Nut Show/Hide Column phai bo | Comment: build 5.0.0.194 con hien |
| 161810 | Undo van ghi audit record | Comment: build 5.0.0.254 "still error" |
| 161920 | Log moi lam mat chon cac entry da chon | Comment: con loi Select All (dem sai, khong clear khi sang trang) |
| 161921 | Log moi hien Archived, Restore tra 404 | |
| 161922 | Confirm cho entry khong bi anh huong sai chu | |
| 161923 | Status filter khong mac dinh Active | |
| 161929 | Export: cot Create thieu gio | |
| 161933 | Archived filter hien log Active moi den | |
| 161934 | Export Excel dung Date Range cu sau khi clear | |
| 161939 | Status filter khong tinh vao tong filter count | |
| 161957 | Archive/Restore tra HTTP 400 | |
| 161962 | Confirm dialog khong hien ngay (chon 1 hang) | Repro Steps co credential: khong copy |
| 161969 | Ngu phap "2 log entries is already archived" | Expected "are" |
| 161974 | Filter panel thieu total count va Clear All | Comment: build 5.0.0.265 "still error" |
| 161975 | Log moi khong hien khi dang ap Date Range | Comment: con loi khi ngay bat dau va ket thuc la hom nay |
| 161976 | Custom Role: Save/Cancel van hien sau Save | |
| 161980 | User co Device Archive = All khong xem/quan ly duoc Archived | Comment 2026-09-15, 09-16: con loi voi Custom No va None; xem Q1 |
| 162096 | Device Log Entries permission khong duoc luu | |
| 162110 | Mobile: dem chon hien "1 Common.Select" | |
| 162128 | Mobile: snackbar thieu noi dung archive va Restore | Comment: build 5.0.0.364 con loi khi chon nhieu |
| 162130 | Mobile: Restore tu snackbar tra Error 400 | |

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
