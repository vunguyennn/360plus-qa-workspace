# Spec Pack: Workspace Settings > General > Media Player

> Template v2. Không ghi mật khẩu, token, URL stream.

| Field | Value |
|---|---|
| Owner | Claude (QA) |
| Reviewer | Vu Nguyen |
| Date | 2026-11-30 |
| Build (Avatar > About) | 5.0.0.1240 trên cả QA và blank (ghi trong `Workspace\QA_Build_Version.md`) |
| Environment | QA https://qaweb360plus.360awareqa.com/ (chỉ đọc + toggle cục bộ rồi Cancel) và workspace trống https://vublankv40.360awareqa.com/ (Save thật, đã khôi phục Off và đọc lại sau reload) |
| Account / role used | "Vu Nguyen Testing User 23" (Audit ghi username tài khoản QA mặc định) |
| Related ADO items | Story 102530 "KMI-11032 Settings > General > Media Player"; Task 102531 (FE), 102532 (BE), 103378 (Change Requests); Bug 102572, 104824, 158885; nền WebRTC: Story 96974, Task 101670/101671, Bug 102618, 102647, 161084, 161115 |
| Status | Draft vòng 1, chờ Vu Nguyen review. Còn NOT PROBED: tác động lên player (không có camera/stream live), role không có quyền Settings, SRA/Track/Collect/AFP |
| Suggested ID prefix | TC-MEDIA- |
| Attached files | Ảnh panel QA (chỉ trong phiên, chưa lưu vào Evidence) |

Tag: `[UI 1240]` đã thấy · `[REQ ADO nnn]` có trong ADO · `[GUESS]` suy đoán cần BA.
Trạng thái bug lấy từ index ADO lần sync gần nhất (đều Closed, trừ ghi chú); **đọc lại live trước khi loại trừ hoặc báo bug**.

## 0. Scope
- Panel **Media Player** (một switch "Ultra Low Latency") trong Settings > General và các nơi dùng nó: player live của camera/device/collect (WebRTC khi On, HLS khi Off), Live Link, Audit.
- Workspace types theo task: AFP, 360 Plus, Protect, Track, Collect, SRA [REQ ADO 102531]. Pack Devices B63 thấy panel Media Player trên QASRA (build 1224) [UI 1224].
- Ngoài phạm vi: chất lượng/độ trễ stream đo bằng đồng hồ (cần nguồn camera live), cấu hình Wowza server.

## 1. Requirement baseline
| ID | Statement | Source | Tag |
|---|---|---|---|
| R1 | Admin bật/tắt cho workspace dùng WebRTC player; tắt để quay về player cũ (HLS) khi có sự cố. | Story 102530 | [REQ ADO 102530] |
| R2 | Control: Expansion Panel "Media Player", xếp alphabet cùng các cấu hình khác. | Task 102531 | [REQ ADO 102531] |
| R3 | Switch (ban đầu "Enable WebRTC", default On). | Task 102531/102532 | [REQ ADO 102531] — SUPERSEDED bởi R4 |
| R4 | Đổi nhãn thành **"Ultra Low Latency"** (bỏ "Enable", "Streaming"); **default Off**; workspace có sẵn phải Off trừ khi đã đổi. | Task 103378 + comment 2022-09-29/30 | [REQ ADO 103378] |
| R5 | Mỗi lần Edit phải ghi Audit; giá trị hiện **On/Off** (không phải True/False). | Bug 104824 + comment 2022-10-04 | [REQ ADO 104824] |
| R6 | Firefox chỉ dùng HLS; WebRTC cho Chrome, Edge, Safari. | Task 101670, 101671; User Guide 03 "Media Player Ultra Low Latency" | [REQ ADO 101670] |
| R7 | Toggle On: Device overview và Collect detail đều phát bằng WebRTC; Off: đều HLS. | Bug 102618, 102647 | [REQ ADO 102618] |
| R8 | Toggle On không được làm camera RTMP không xem được. | Bug 158885 | [REQ ADO 158885] |

## 2. UI inventory
| ID | Control (label) | Type | data-testid | Default state | Visible / Enabled when | Tag |
|---|---|---|---|---|---|---|
| U1 | Panel "Media Player" + mô tả "Optimize streaming during live sessions" | mat-expansion-panel | workspace-settings-general-media-player-panel | Đóng khi vào trang; thứ 5/9 (Alerts, Date & Time, Devices, Encryption Key, **Media Player**, Naming Convention, Phone Numbers, SMS, Units of Measure) | Luôn | [UI 1240] |
| U2 | "Ultra Low Latency" | mat-slide-toggle (button role=switch), nhãn bên phải | workspace-settings-general-media-player-webrtc-toggle | Blank: **Off**. QA: **On** (giá trị team đặt, không phải default) | Panel mở | [UI 1240] |
| U3 | Cancel | button | workspace-settings-general-media-player-cancel-button | Ẩn | Chỉ hiện khi form dirty | [UI 1240] |
| U4 | Save | button | workspace-settings-general-media-player-save-button | Ẩn | Chỉ hiện khi dirty, enabled ngay | [UI 1240] |
| U5 | Không có tooltip/helper text; i18n `settings/general/en.json` chỉ có 3 key mediaPlayer (title, description, ultraLowLatency) | i18n | — | — | — | [UI 1240] |

## 2B. Impacted areas
| ID | Surface | Hiển thị / dùng gì | Probe status | Bug liên quan | Nhóm TC |
|---|---|---|---|---|---|
| S1 | Settings > General > Media Player | Switch + Save/Cancel | **Đã probe** QA (chỉ đọc) + blank (Save) | 102572, 104824 | A |
| S2 | Reports > Audit Logs > Record Management | Edit Record, Entity Type Settings, Entity Name "Media Player", "Field(s) Changed: Ultra Low Latency: Off => On" | **Đã probe** blank (B9-B11) | 104824 | B |
| S3 | Manage > Devices > Camera > Overview (player) | WebRTC vs HLS | NOT PROBED: camera QA 17603 "Waiting for stream to start." (không có nguồn live); không có dấu hiệu player trong DOM khi chưa có stream | 158885, 161084, 161115 | C |
| S4 | Camera > Setup | Không có switch WebRTC riêng trên camera RTMPS 17603 | Đã xem (chỉ đọc) [UI 1240] | 161084 ("Enable WebRTC for the camera": chưa rõ chỗ nào, Q3) | C |
| S5 | Device overview smartphone (Stream video/audio) | WebRTC/HLS | NOT PROBED: cần app 360 Collect stream live | 102618, 102647, 107165 (New) | C |
| S6 | Collect detail / Collect view, playback | WebRTC/HLS | NOT PROBED: cần stream live | 102053, 102570 | C |
| S7 | Live Link chia sẻ stream (Share Live Stream) | Player cho người ngoài | NOT PROBED: cần stream live + recipient | 96964, 97050 | C |
| S8 | Dashboard widget Camera Stream, Map, Controller (nhiều stream) | Player nhúng | NOT PROBED | 103548 (New) | C |
| S9 | Browser: Firefox (HLS only) / Safari / iOS | Fallback | NOT PROBED | 101670, 101671 | D |
| S10 | Security Roles (ai thấy/sửa Settings > General) | Quyền | NOT PROBED (cần tài khoản role giới hạn, skill qa-role-permission-probe) | — | E |
| S11 | Workspace SRA/Track/Collect/AFP | Panel có mặt | Một phần: QASRA có panel (pack Devices B63, 1224); giá trị không đọc | 104850 | E |

## 3. Behavior
| ID | Action | Precondition | Result | Req | Tag |
|---|---|---|---|---|---|
| B1 | Vào Settings > General | — | 9 panel, tất cả đóng; Media Player không tự mở | R2, 102572 | [UI 1240] |
| B2 | Mở panel | — | Hiện switch, **không có** Save/Cancel | — | [UI 1240] |
| B3 | Toggle (không Save) | Saved On | Switch Off; Cancel + Save hiện, Save enabled; **không có request lưu** (chưa tự lưu) | — | [UI 1240] |
| B4 | Toggle về giá trị đã lưu | Dirty | Form **vẫn dirty** (Cancel/Save vẫn hiện) | Q1 | [UI 1240] |
| B5 | Cancel | Dirty | Về giá trị đã lưu, Cancel/Save ẩn | — | [UI 1240] |
| B6 | Dirty rồi mở panel khác (Naming Convention) | Dirty | Media Player tự đóng (accordion), **không cảnh báo**; mở lại vẫn giữ giá trị dirty + Save/Cancel | Q2 | [UI 1240] |
| B7 | Dirty rồi chuyển sang Settings > Customize (menu trong app) | Dirty | Chuyển trang **không cảnh báo unsaved**; quay lại General giá trị đã lưu (On) giữ nguyên | Q2 | [UI 1240] |
| B8 | Save Off → On (blank) | Saved Off | Spinner ngắn, Save/Cancel ẩn, **không thấy toast** (quét 3 s); reload từ gốc: On | R1 | [UI 1240] |
| B9 | Save On → Off (blank) | Saved On | Như B8; reload: Off; Audit "Ultra Low Latency: On => Off" | R5 | [UI 1240] |
| B10 | Save Off → On lần 2 (blank) | Saved Off | Audit "Off => On" 1:36 AM (giờ workspace) | R5 | [UI 1240] |
| B11 | Đếm Audit sau 4 lần Save đổi giá trị (Off→On, On→Off, Off→On, On→Off) | — | **Chỉ 3 dòng**: lần Save Off→On đầu tiên (B8, khoảng 1:34-1:35 AM) không thấy dòng Audit. Cùng thời gian có 2 dòng "Respect Daylight Saving Time" của cùng tài khoản/session mà Claude không thao tác (phiên khác dùng chung blank). Chưa kết luận: cần chạy lại riêng (Q4) | R5, 104824 | [UI 1240] |
| B12 | Có thể đã bấm Save khi toggle về đúng giá trị đã lưu (On → Off → On) giữa B8 và B9 | — | Không có dòng Audit nào cho lần này; không chắc lần Save đó đã chạy (script lỗi giữa chừng). Cần probe riêng | Q1 | [UI 1240] chưa chắc |
| B13 | Audit QA 30 ngày, tìm "Latency", "WebRTC" | — | 0 dòng (không ai đổi trên QA trong 30 ngày) | — | [UI 1240] |

## 3B. CRUD matrix (setting singleton)
| Thao tác | Cách thực hiện | Kỳ vọng | Probe status |
|---|---|---|---|
| Create (bật lần đầu) + **Save** | Workspace mới (Off) → On + Save | Reload On; Audit "Off => On"; player dùng WebRTC | **Đã probe** blank B8/B10 (Audit: 1/2 lần có dòng, Q4); player NOT PROBED |
| Read | Panel, Audit, player trên mọi surface S3-S8 | Panel đúng giá trị đã lưu sau reload | Panel + Audit đã probe; player NOT PROBED |
| Update + **Save** | On → Off → On | Như trên | Đã probe blank |
| Delete / disable + **Save** | On → Off + Save | Reload Off; Audit "On => Off"; player về HLS | Đã probe blank (B9); player NOT PROBED |
| Save không đổi giá trị | Toggle 2 lần rồi Save | [GUESS] không ghi Audit (pack Devices B48: POST 204, không Audit) | Chưa chắc (B12), Q1 |
| Save thất bại | Mất mạng / server lỗi khi Save | [GUESS] báo lỗi, giữ dirty | NOT PROBED (cần chặn mạng), Q5 |
| Cancel (đối chứng) | Toggle rồi Cancel | Về giá trị đã lưu | Đã probe QA (B5) |

## 4. Business logic and rules
| ID | Rule | Roles | Format | Related | Source | Tag |
|---|---|---|---|---|---|---|
| L1 | Giá trị theo workspace (không theo user); workspace mới mặc định Off | Workspace admin | On/Off | S1 | R4, blank Off | [REQ ADO 103378] [UI 1240] |
| L2 | On = WebRTC, Off = HLS cho mọi player trong workspace | — | — | S3-S8 | R1, R7 | [REQ ADO 102618] |
| L3 | Firefox luôn HLS bất kể switch | — | — | S9 | R6 | [REQ ADO 101670] |
| L4 | Lưu bằng nút Save của panel; không tự lưu khi toggle | — | — | S1 | B3 | [UI 1240] |
| L5 | Audit: Edit Record, Entity Type "Settings", Entity Name "Media Player", Additional Information "Field(s) Changed: Ultra Low Latency: <cũ> => <mới>" với On/Off | — | On/Off | S2 | R5, B9 | [REQ ADO 104824] [UI 1240] |

## 5. UX / layout
| ID | Item | Measured | Viewport | Tag |
|---|---|---|---|---|
| X1 | Panel QA mở: x 344, y 501, w 1330, h 145; switch x 360, w 175 (gồm nhãn), h 21; nhãn bên phải switch | DOM rect | 1568x687 | [UI 1240] |
Chưa so sánh với panel anh em / Figma: layout chưa đánh giá PASS/FAIL.

## 6. Open questions
| ID | Question | Why | Asked to / date | Answer |
|---|---|---|---|---|
| Q1 | Toggle về đúng giá trị đã lưu: form có nên hết dirty (ẩn Save/Cancel) không? Save khi không đổi có ghi Audit không? | B4, B12 | BA, 2026-11-30 | |
| Q2 | Rời panel/trang khi chưa Save: có cần cảnh báo unsaved changes không? (hiện mất thay đổi im lặng) | B6, B7 | BA | |
| Q3 | Bug 161084 nói "Enable WebRTC for the camera": có switch WebRTC theo camera không, hay chỉ switch workspace này? | S4 | BA/Dev | |
| Q4 | Mọi lần Save đổi giá trị đều phải ghi Audit? Lần Save Off→On đầu tiên không thấy dòng (B11). Claude sẽ chạy lại 2-3 lần riêng để xác nhận trước khi coi là lỗi | B11 | Claude (re-probe) | |
| Q5 | Thông báo khi Save thành công/thất bại: có toast không? (không thấy toast) | B8 | BA | |
| Q6 | Đổi switch có áp dụng ngay cho stream đang mở (người khác đang xem) hay chỉ khi mở lại player? | S3-S8 | BA/Dev | |
| Q7 | Role nào được xem/sửa panel này; role chỉ đọc thấy switch disabled hay ẩn? | S10 | BA | |
| Q8 | Tester manual nhìn vào đâu để biết player đang dùng WebRTC hay HLS? | S3-S9 (TC-MEDIA-018..020) | BA/Dev, 2026-11-30 | |
| Q9 | Player của Live Link (stream chia sẻ) có theo switch này không? | S7 (TC-MEDIA-021) | BA/Dev, 2026-11-30 | |

**Trả lời vòng probe 2 (2026-11-30, blank, build 1240, mục 2E):** Q1 ANSWERED-OBS (P6) · Q2 giữ OPEN, hành vi đã quan sát (B6, B7), cảnh báo chưa lưu cần BA · Q4 ANSWERED-OBS (P8: 6/6 Save có dòng Audit, B11 không lặp lại) · Q5 phần thành công ANSWERED-OBS không toast (P7), có cần toast hay không vẫn hỏi BA; phần lỗi NOT PROBED (P9).

Workbook Round 1: `Reports\SpecPacks\MEDIA_Claude\TC-MEDIA_Media_Player_Test_Cases_R1.xlsx` (25 case); Q trong workbook đánh số Q-001..Q-009 = Q1..Q9 ở đây (`MEDIA_Claude\Open_Questions_TC-MEDIA.md`).

## 7. Known bugs / exclusions (index sync gần nhất; đọc lại live trước khi dùng)
| ADO ID | State | Scenario | Exclude? |
|---|---|---|---|
| 102572 | Closed | Panel Media Player tự mở trước (2022, nay không còn: B1) | No |
| 104824 | Closed | Edit Media Player phải ghi Audit On/Off | No (B11 cần re-check) |
| 158885 | Closed | On → camera RTMP không xem được | No |
| 161084, 161115 | Closed | Độ trễ WebRTC RTMPS 30-45 s; RTMP chậm hơn RTMPS 3-5 s | No |
| 107165, 103451, 102175, 103415, 103548 | **New** (từ 2022-2024) | Màn đen/nhấp nháy khi WebRTC, resume sau mất Wi-Fi, thumbnail audio, 2 stream HLS | Cần hỏi lead: còn hiệu lực không |

## 8. Coverage checklist
Display ✔ · Default (blank Off) ✔ · Save then reload ✔ · Cancel ✔ · Dirty + navigate ✔ · Audit ✔ (một lần thiếu, Q4) · Permission ✘ · Workspace types ✘ (một phần) · Player per surface ✘ · Browser ✘ · Error state ✘ · Layout so sánh ✘.

## 9. Test case candidates
| TC ID | Title | Links | Type | Priority |
|---|---|---|---|---|
| TC-MEDIA-001 | Panel Media Player hiển thị tiêu đề, mô tả, vị trí alphabet, đóng mặc định | U1, R2, B1 | Auto | Medium |
| TC-MEDIA-002 | Workspace mới: Ultra Low Latency mặc định Off | U2, R4, L1 | Auto (cần workspace mới hoặc blank chưa đổi) | High |
| TC-MEDIA-003 | Toggle hiện Save/Cancel, chưa lưu khi chưa Save | B2, B3, L4 | Auto | High |
| TC-MEDIA-004 | Cancel trả về giá trị đã lưu | B5 | Auto | Medium |
| TC-MEDIA-005 | Save Off → On, reload giữ On | B8, CRUD Create | Auto | High @smoke |
| TC-MEDIA-006 | Save On → Off, reload giữ Off | B9, CRUD Delete | Auto | High @smoke |
| TC-MEDIA-007 | Mỗi Save ghi Audit "Ultra Low Latency: Off => On" / "On => Off" | L5, R5, B11 | Auto (UI Audit) | High |
| TC-MEDIA-008 | Toggle về giá trị cũ rồi Save (không đổi) | B4, B12, Q1 | Manual | Low (NEEDS CLARIFICATION) |
| TC-MEDIA-009 | Dirty rồi rời panel/trang | B6, B7, Q2 | Manual | Low (NEEDS CLARIFICATION) |
| TC-MEDIA-010 | On: camera RTMP/RTMPS xem được bằng WebRTC (Chrome) | R7, R8, S3 | Manual (cần device/camera live; ngoài phạm vi automation) | High |
| TC-MEDIA-011 | Off: camera/collect phát bằng HLS | R7, S3, S6 | Manual (cần device; ngoài phạm vi automation) | High |
| TC-MEDIA-012 | Firefox: luôn HLS dù On | R6, S9 | Manual (cần stream live; ngoài phạm vi automation) | Medium |
| TC-MEDIA-013 | Live Link stream theo giá trị switch | S7 | Manual (cần device; ngoài phạm vi automation) | Medium |
| TC-MEDIA-014 | Role không có quyền Settings không sửa được | S10, Q7 | Manual | Medium |
| TC-MEDIA-015 | Panel có trên SRA/Track/Collect/AFP và giá trị độc lập theo workspace | S11, L1 | Manual | Low |

## 10. QA knowledge
| ID | Kind | Content | Source / date |
|---|---|---|---|
| K1 | Risk area | Setting đổi player cho **cả workspace**: Save trên QA ảnh hưởng mọi tester đang xem stream. Probe Save trên blank. | rule settings-probe-restore |
| K2 | Past defect | Toggle On làm hỏng RTMP (158885); độ trễ WebRTC (161084, 161115); 5 bug WebRTC/HLS còn New từ 2022-2024 | ADO |
| K3 | Test data | Camera QA "Vu Camera RTMPS Stream" (17603) hiện không có stream ("Waiting for stream to start.") | UI 1240, 2026-11-30 |
| K5 | Environment | QA giá trị hiện tại **On** (team đặt); blank **Off** (= default theo 103378). Restore QA về On nếu có probe Save trên QA. | UI 1240 |
| K6 | Cleanup | Blank đã Save lại Off, reload đọc lại Off. RESIDUE: 3 dòng Audit Media Player trên blank (không xoá được) | ledger 2026-11-30 |
| K7 | Out of scope | Đo độ trễ, Wowza server. **Automation chỉ test được UI, không có device** (user 2026-11-30): theo workbook R1: automation phủ panel, Save/Cancel, reload, Audit, role, workspace (TC-MEDIA-001..016, 023..025); các case player S3-S9 (TC-MEDIA-017..022) để Manual, cần device/stream live (bảng mục 9 là danh sách ứng viên cũ, số ID không trùng workbook) | user chat 2026-11-30 |

## Appendix P. Probe log (2026-11-30, build 1240)
| ID | Kết quả | Anchor |
|---|---|---|
| P1 | QA: 9 panel, Media Player thứ 5, switch On, không Save/Cancel | U1-U4 |
| P2 | QA: toggle cục bộ + Cancel, mở panel khác, chuyển Customize; giá trị lưu vẫn On (đọc lại) | B3-B7 |
| P3 | QA Audit 30 ngày: 0 dòng Latency/WebRTC | B13 |
| P4 | Blank: Off (default), 4 lần Save đổi giá trị, cuối cùng Off, reload đọc lại Off | B8-B11 |
| P5 | Blank Audit "Media Player": 3 dòng (On=>Off 1:35, Off=>On 1:36, On=>Off 1:36 AM giờ workspace) | B11 |

## 2E. Probe vòng 2: trả lời Q1, Q2, Q4, Q5 (2026-11-30, blank vublankv40, build 5.0.0.1240)
| ID | Hành động | Kết quả | Q |
|---|---|---|---|
| P6 | Off → bấm 2 lần (về Off) → Save | Sau 2 lần bấm vẫn hiện Cancel + Save. Save gửi POST SE.PatchOrgSetting key enableWebRTC value false → 204, rồi GET lại setting. Audit **không** có dòng mới | Q1 |
| P7 | Theo dõi overlay (MutationObserver) suốt 7 lần Save | **0 toast** cho Save thành công (đếm cả lần P6) | Q5 |
| P8 | 4 lần Save liên tiếp (Off→On→Off→On→Off), cách 5 s, rồi đếm Audit | 4 dòng lúc 2:43 AM; tổng vòng này 6 lần Save đổi giá trị (gồm P9 và lần khôi phục) = **6 dòng**. Lần thiếu dòng ở B11 **không lặp lại**. Cùng lúc một phiên khác của cùng tài khoản sửa Naming Convention trên blank (2:45 AM, không phải Claude) | Q4 |
| P9 | Mô phỏng lỗi Save bằng cách chặn request trong tab | **Không tin cậy**: lần 1 (abort) request vẫn tới server và lưu On (UI vẫn hiện Off sau Cancel); lần 2 (đổi đường dẫn) treo, nút Save disabled + spinner > 13 s, không ghi được kết quả. Không kết luận gì về hành vi lỗi; Q5 phần lỗi NOT PROBED | Q5 |
| P10 | Khôi phục: Save On → Off lúc 2:45 AM, reload, đọc lại | **Off** (giống giá trị gốc) | — |
| P11 | Q2 không probe lại; giữ kết quả B6, B7 (QA, cùng build): không cảnh báo, thay đổi bị mất | Đây là ứng viên lỗi (mất dữ liệu không báo), không đưa vào Expected; chờ BA | Q2 |

## Knowledge delta
- CONFIRMS: nhãn "Ultra Low Latency" và default Off (Task 103378); Audit dùng On/Off (Bug 104824); panel thứ 5/9 (pack Alerts/Devices).
- NEW: data-testid panel/switch/Save/Cancel; Save/Cancel chỉ hiện khi dirty; không cảnh báo unsaved; không toast; định dạng dòng Audit; QA team-set On.
- DIFFERS: không có. Theo dõi: B11 (thiếu một dòng Audit) cần re-probe trước khi coi là lỗi.
