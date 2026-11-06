# Final Quality Assurance

Ngày 2026-10-24, Asia/Saigon. Đây là QA cho gói tài liệu, không phải kết quả test sản phẩm.

| Check | Result | Detail |
|---|---|---|
| Original source hashes unchanged | PASS | 25 source records |
| Exactly two required latest workbook names | PASS |  |
| Full sheet coverage | PASS |  |
| All nonempty worksheet rows preserved | PASS |  |
| All source cells retained | PASS |  |
| All registry IDs unique | PASS |  |
| Historical expected registry coverage | PASS |  |
| No blank expected result manufactured as rule | PASS |  |
| Allowed registry statuses | PASS |  |
| All historical entries retain historical status | PASS |  |
| Every registry rule has condition and source | PASS |  |
| All extracted coverage references exist | PASS |  |
| Original module represented: 01_Navigation_and_Common_UI.md | PASS |  |
| Original module represented: 02_Security_and_Spaces.md | PASS |  |
| Original module represented: 03_Settings_DateTime_and_Dependencies.md | PASS |  |
| Original module represented: 04_Interactive_Dashboards.md | PASS |  |
| Original module represented: 05_Map_Collects_and_LiveLinks.md | PASS |  |
| Original module represented: 06_Alerts_and_Rules.md | PASS |  |
| Original module represented: 07_Reports_Exports_and_Audit.md | PASS |  |
| Original module represented: 08_Devices_and_Integrations.md | PASS |  |
| Original module represented: 09_Reach_Broadcast.md | PASS |  |
| Original module represented: 10_Source_Precedence_and_QA_Loading.md | PASS |  |
| Original module represented: DEVICE_REFERENCE_LINKS.md | PASS |  |
| Original module represented: README.md | PASS |  |
| Original module represented: SOURCE_CATALOG.md | PASS |  |
| 12-section structure on every curated feature | PASS | [('01_Navigation_and_Common_UI.md', 1, 1), ('02_Security_and_Spaces.md', 1, 1), ('03_Settings_DateTime_and_Dependencies.md', 1, 1), ('04_Interactive_Dashboards.md', 1, 1), ('05_Map_Collects_and_LiveLinks.md', 3, 3), ('06_Alerts_and_Rules.md', 2, 2), ('07_Reports_Exports_and_Audit.md', 1, 1), ('08_Devices_and_Integrations.md', 1, 1), ('09_Reach_Broadcast.md', 1, 1)] |
| 12-section structure on 11_Portal_Administration.md | PASS |  |
| 12-section structure on 12_Additional_Checklist_Coverage.md | PASS |  |
| All packaged local links resolve | PASS | 2902 checked; missing=[] |
| All explicit local anchors resolve | PASS | [] |
| Known API-key/JWT patterns absent from output | PASS | [] |
| Credential values identified in source are absent from derivative | PASS | 7 candidate values checked; affected files=[] |
| Required deliverables exist | PASS |  |
| Learning path has 12 lessons | PASS |  |
| Assessment has keys and references | PASS |  |

## Manual review và giới hạn

- Đã đọc 13 Markdown, toàn bộ cell text của 2 workbook/51 sheet và 33 guide captures offline. Nguồn URL không được truy cập lại live. Không review drawings/media như requirement.
- Đã đối chiếu các statement guide được gắn VERIFIED_FROM_SOURCE với đoạn text gốc; status này không xác nhận deploy/current AC.
- Đã kiểm tra mâu thuẫn cụ thể AD Sync Rate, Action Alert Filter panel, Portal Rules label và wording From/To; giữ mở trong GAP-003–006.
- Module 01–08 dùng snapshot cục bộ; không xác nhận là đúng attachment upload gốc. Vì vậy chưa chứng minh bao phủ đủ toàn bộ 16 file ban đầu (GAP-001).
- Không giải quyết ambiguities bằng giả định. Không có test live, command, notification, restart, permission change hoặc production access.
- Credential patterns đã che; đây không phải kết luận toàn bộ source workbook an toàn để phát hành. Gói không chứa workbook gốc.
- Có 240 nhóm expected-result trùng văn bản giữa các row; đã giữ locator riêng, không coi lặp là nhiều bằng chứng độc lập. Xem evidence/duplicate_expected_results.csv.

## Source-to-output audit

CHANGELOG nối nguồn sang module/coverage; SOURCE_CATALOG giữ source hash; evidence/excel_workbooks.json giữ mọi row/cell text (đã che secrets) và merged ranges; excel_rows.json nối coverage và Rule/Coverage ID. SOURCE integrity checks xác nhận không ghi đè bản gốc. Row thiếu D có thể là section header; không tự coi là test case lỗi.
