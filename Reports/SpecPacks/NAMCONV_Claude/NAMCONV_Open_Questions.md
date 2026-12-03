# Naming Convention — Open Questions

Source: Naming_Convention_SpecPack.md, section 6. Observations are historical and do not constitute BA approval. No UI probe was performed for this suite.

| ID | Question | Status and existing evidence | Affected cases |
|---|---|---|---|
| Q-001 | U3 On: duy nhất trên toàn workspace hay trong project/subsite? So chéo device với map element (comment 2023-06-14) hay riêng từng nhóm? | OPEN; BA/Dev decision pending | TC-NAMCONV-042, TC-NAMCONV-061 |
| Q-002 | Rename On + Part 1 Not Used lưu được (B16): Move dùng tên gì? Có nên chặn Save? | OPEN; observation recorded, BA decision pending | TC-NAMCONV-047 |
| Q-003 | Khi một Part về Not Used rồi chọn lại, Part sau có giữ giá trị không? B7 xoá, B8 giữ: hành vi nào đúng? | OPEN; BA/Dev decision pending | TC-NAMCONV-008 |
| Q-004 | Có cho chọn trùng giá trị giữa các Part (Model_Model_Model)? | OPEN; BA/Dev decision pending | TC-NAMCONV-020 |
| Q-005 | Đổi rồi đổi lại giá trị gốc: Save/Cancel có nên ẩn (form sạch)? | OPEN; BA/Dev decision pending | TC-NAMCONV-027 |
| Q-006 | Save thành công có cần toast? (Devices panel cũng không có toast) | OPEN; BA/Dev decision pending | TC-NAMCONV-029 |
| Q-007 | Có cần cảnh báo unsaved changes khi rời trang/mở panel khác? | OPEN; BA/Dev decision pending | TC-NAMCONV-028 |
| Q-008 | Save đổi Part kèm switch Unique thì Default Device Naming không cập nhật (B20). Lúc đó Move dùng preview cũ hay Part mới? | KEPT-REQ; B20 observed, effect on Move not probed | TC-NAMCONV-023 |
| Q-009 | Rename Off rồi On lại sau reload: Part cũ còn không? | OPEN; observation recorded, BA decision pending | TC-NAMCONV-024 |
| Q-010 | Fixed Asset ID có trong lựa chọn chỉ khi Portal Targets bật, hay theo Require Fixed Asset ID? (v41 thiếu cả hai) | OPEN; observation recorded, BA decision pending | TC-NAMCONV-011 |
| Q-017 | Move bỏ Target (Alpha → None) không ghi Audit gỡ Target, và bước Access không điền sẵn Target hiện tại (B41). Đúng thiết kế? | OPEN; BA/Dev decision pending | TC-NAMCONV-050 |
| Q-018 | Sửa tên map element sang tên đang dùng khi Unique Map On: server trả 400 nhưng UI không báo và hiện như đã lưu (B47). Expected: chặn phía client và báo câu như Route ("The Name is already in use.") | KEPT-REQ; B47 observed, bug 164128 recorded | TC-NAMCONV-057 |
| Q-011 | i18n giữ khóa "Target ID" nhưng UI hiện tên Target của Portal ("Target Singular" trên QA). Đúng theo 141787? | OPEN; BA/Dev decision pending | TC-NAMCONV-067 |
| Q-012 | Đổi U3 từ Off sang On khi đã có tên trùng: dữ liệu cũ xử lý thế nào (134538 New)? | OPEN; BA/Dev decision pending | TC-NAMCONV-041 |
| Q-013 | Câu báo trùng tên không thống nhất: New Tracker "Device Name is already in use.", New Camera và Move "The Device Name is already in use.", Route "The Name is already in use."; Device Details và New POI chỉ tô đỏ, không có câu (B23, B24, B29, B30). Chuẩn là gì? | OPEN; BA/Dev decision pending | TC-NAMCONV-062 |
| Q-015 | Move: người dùng sửa tay Device Name rồi đổi Target thì tên tay bị ghi đè (B36). Có nên giữ tên tay? | OPEN; BA/Dev decision pending | TC-NAMCONV-049 |
| Q-016 | Audit ghi Target là khoá thô `targetID` (giá trị mới) và "Target Name" (giá trị cũ), Project/Subsite là "Project/Subsite Singular" (B37). Nhãn đúng phải là tên hiển thị (Target Singular / Project/Subsite)? Ứng viên lỗi | OPEN; BA/Dev decision pending | TC-NAMCONV-033 |
| Q-014 | Device đã trùng sẵn (tạo khi Off) sửa sang biến thể chữ thường của tên trùng thì không bị chặn khi On (B24a, giống bug 134538 New): đúng không? Map element có phải so với tên device (comment 134353 "across all Device and Map Element Types"; quan sát: không so, B28, B30)? | OPEN; BA/Dev decision pending | TC-NAMCONV-041, TC-NAMCONV-061 |
| Q-019 | What error and form state are required when settings Save fails? | OPEN; no server-error probe in CRUD matrix | TC-NAMCONV-030 |
| Q-020 | How should renamed devices appear in History, Events and Common Stops, including historical records? | OPEN; Reports not probed | TC-NAMCONV-064 |
| Q-021 | What Settings visibility and access apply to a restricted role? | OPEN; permission baseline not supplied | TC-NAMCONV-065 |
| Q-022 | What are the approved responsive and spacing baselines? | OPEN; no approved layout baseline in pack | TC-NAMCONV-066 |

## Source and coverage notes

- Input: Naming_Convention_SpecPack.md, all sections 0–10, Appendix P and Knowledge delta; Markdown text inspected. Requirements R1–R16, UI U1–U13, impacted surfaces S1–S14, behaviors B1–B47, rules L1–L6 and Q1–Q18 retain their original anchors.
- Draft pack dated 2026-11-30; observations span builds 5.0.0.1240, 1243 and 1246. No current-build or live ADO verification was performed.
- Static option sets are grouped as inventory; member actions and uniqueness paths have separate cases. No non-360-Plus workspaces, Emitter, Receiver, Sensor Kit or localized UI cases are included.
- S6 Bulk Move is a historical observation; Reports, Overlay editing, permissions, server failure and responsive layout contain unresolved coverage.
- Dimensions: Unique Device On/Off; Rename On/Off; Unique Map On/Off; Parts Not Used, IMEI/Serial, Model, Project/Subsite, Fixed Asset ID, Target; Target enabled/disabled; create/edit/move/save/reload/audit. The suite samples representative Part positions; exhaustive permutations and every device/element subtype are not established by this pack.
- Synthetic fixtures and isolated settings require preparation before execution; restore original settings, delete synthetic data and record permanent audit residue. No sends are required.

## Round 2 downstream questions

| ID | Question | Status | Affected cases |
|---|---|---|---|
| Q-023 | Naming rules for Active and Archived records after archive Move | OPEN; no Naming Convention probe or approved baseline | TC-NAMCONV-093, TC-NAMCONV-094 |
| Q-024 | Device name list and export fields and refresh timing | OPEN; no Naming Convention probe or approved baseline | TC-NAMCONV-095, TC-NAMCONV-096, TC-NAMCONV-097, TC-NAMCONV-098 |
| Q-025 | Smart Search and Map label refresh and old-name behavior | OPEN; no Naming Convention probe or approved baseline | TC-NAMCONV-099, TC-NAMCONV-100 |
| Q-026 | Name snapshot versus current name on old alerts and reports | OPEN; no Naming Convention probe or approved baseline | TC-NAMCONV-101, TC-NAMCONV-102, TC-NAMCONV-103, TC-NAMCONV-104 |
| Q-027 | Move/Edit permission effects on naming and entry-point visibility | OPEN; no Naming Convention probe or approved baseline | TC-NAMCONV-105, TC-NAMCONV-106 |
| Q-028 | Map Move availability by device type and naming behavior | OPEN; no Naming Convention probe or approved baseline | TC-NAMCONV-070, TC-NAMCONV-071, TC-NAMCONV-072, TC-NAMCONV-073, TC-NAMCONV-074, TC-NAMCONV-075, TC-NAMCONV-076, TC-NAMCONV-077, TC-NAMCONV-078, TC-NAMCONV-079, TC-NAMCONV-080, TC-NAMCONV-081 |
| Q-029 | Dashboard Move naming and validation parity | OPEN; no Naming Convention probe or approved baseline | TC-NAMCONV-082, TC-NAMCONV-083, TC-NAMCONV-084 |
| Q-030 | Device Name edit availability and persistence by Site/Subsite/Team/Project | OPEN; no Naming Convention probe or approved baseline | TC-NAMCONV-085, TC-NAMCONV-086, TC-NAMCONV-087, TC-NAMCONV-088, TC-NAMCONV-089, TC-NAMCONV-090, TC-NAMCONV-091, TC-NAMCONV-092 |
