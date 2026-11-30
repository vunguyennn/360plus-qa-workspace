# Handoff cho Codex: hoàn thiện Spec Pack Settings > General > Date & Time

- Ngày: 2026-11-30 · Người review: Claude · Người làm tiếp: Codex
- Pack: `F:\Claude\Reports\SpecPacks\Date_Time_SpecPack.md` (Draft, 552 dòng, build 1219/1220, ngày 2026-11-26)
- Evidence: `F:\Claude\Reports\SpecPacks\Evidence_DateTime_20261126\`
- Quy trình và mẫu: `.claude\skills\qa-specpack-author\SKILL.md`, `_TEMPLATE_SpecPack.md`, `_REVIEW_CHECKLIST.md`, prompt chung `_CODEX_SpecPack_Prompt.md`, pack mẫu `Alerts_Settings_SpecPack.md`

## 1. Kết luận review

Pack chưa đủ để viết test case full coverage. Phần nguồn ADO (R1–R13, 67 bug đọc live) và kỷ luật restore/ledger làm tốt, đã tìm ra bug 164066 (Excel Broadcast Sent Date hiện serial). Ba chỗ còn hở: CRUD theo từng field, bề mặt có dữ liệu thật (so sánh trước/sau Save), chiều User Time Zone. Pack và evidence chưa được commit.

## 2. Danh sách việc (giữ nguyên ID khi báo cáo)

### A. Coverage (cần probe)
| ID | Việc | Ghi chú |
|---|---|---|
| A1 | CRUD từng field: Save riêng mỗi option Date Format (6), Time Format (2), DST Off→On→Off, đổi Timezone riêng (ít nhất 1 offset giờ chẵn, 1 offset lẻ, 1 vùng có DST). Mỗi lần: reload, reopen panel, đọc 1 bề mặt downstream (Broadcast Templates Created) | Trên blank. Cập nhật 3B (tách Update theo field) |
| A2 | Save không đổi (đổi rồi đổi lại, xem Save/Cancel và audit); lỗi server/offline nếu làm được không phá dữ liệu; hai tab cùng Save (concurrency) | Không làm được thì ghi NOT PROBED + lý do |
| A3 | Audit Record Management cho cả 4 field: Time Format và Timezone chưa có dòng audit. Ghi Entity, chuỗi thay đổi, số dòng mỗi lần Save | Bổ sung S16, C24 |
| A4 | User Time Zone khác Workspace Time Zone: đọc User Detail > Preferences (không đổi preference của người khác; chỉ của account đang dùng, ghi giá trị gốc và restore). Xác định timestamp nào theo user TZ, timestamp nào theo workspace TZ (audit, Reports Date Time column, Operational Log New Log Entry, toolbar) | Thêm R/L mới + dimension. Liên quan 163697, 163741, Q11 |
| A5 | Giả thuyết audit dùng user TZ: probe 26/11 audit hiện `01:23`, Nepal preview `12:08`, UTC 06:23 → `01:23` khớp UTC-5 (EST của toolbar). Kiểm chứng bằng một lần Save mới và ghi giờ UTC cùng lúc | Ghi OBSERVED, không kết luận bug; đưa thành OQ |
| A6 | Bề mặt có dữ liệu, so sánh trước/sau Save (2 format): QA Project 15655 (Rules, Warrants, Targets DOB, Files, Notes/Operational Logs), Collect View Info, Device Overview Latest Collects, Alert Detail nếu có alert | Trên QA chỉ Update tối thiểu rồi Save lại giá trị gốc ngay (xem Hard rules). Nếu blank không có dữ liệu thì dùng QA trong cửa sổ ngắn |
| A7 | Workspace types: mở Settings > General > Date & Time ở SRA, Collect, Protect, Track, AFP (read-only): có toggle DST không, nhãn panel, các field (160858, 152142) | Read-only, không Save |
| A8 | Quyền config (S19): role nào thấy/sửa panel. Chỉ đọc role summary/editor; không sửa role có sẵn. Nếu cần role hạn chế thì ghi NOT PROBED + "cần user" | Theo skill qa-role-permission-probe nếu user đồng ý |
| A9 | DST transition (Q5): chọn timezone đang áp dụng DST (ví dụ Eastern Time) với DST On/Off, đọc preview và một timestamp; nếu không probe được biên chuyển mùa thì NEEDS CLARIFICATION | |
| A10 | Factory default (Q1): blank vublankv40 đã dùng, không chứng minh default. Ghi NEEDS CLARIFICATION "không tạo được workspace mới" theo rule default-values-fresh-item | Không cần probe |
| A11 | Còn NOT PROBED giữ nguyên trạng thái kèm lý do: Email/SMS/push (S12, cần go-ahead gửi), Rule token DATETIME / Device Forward UTC (S21), Localization (S17), Mobile (S22) | Không gửi gì |
| A12 | UX/layout mục 5: đo preview, field, validation bằng getBoundingClientRect ở viewport hiện tại (skill qa-ui-layout-probe). Không đo thì giữ NOT TESTED | |

### B. Cấu trúc / nhất quán (sửa file, không cần browser)
| ID | Việc |
|---|---|
| B1 | Commit pack + evidence (đang untracked) ngay ở đầu, trước khi sửa, để có diff |
| B2 | Header: build ghi theo từng environment và từng giai đoạn (1219, 1220, build mới đọc hôm nay); Owner/Reviewer; Status |
| B3 | Sửa bảng markdown gãy: dòng trống trước Q11 (mục 6), 164066 (mục 7), C28 (mục 9B) |
| B4 | Phụ lục P: gom P1..Pn (hiện P6–P46 rải trong ~15 mục probe đầu file) thành một bảng anchor (ID, surface, kết quả ngắn, build, ngày, mục chi tiết). Các mục probe dài có thể giữ nhưng xếp sau mục 10 |
| B5 | Mâu thuẫn U6 data-testid "NOT PROBED" vs Tự kiểm "đã thu thập tại P22": đọc lại DOM, ghi đúng |
| B6 | Gộp 14 khối Knowledge delta thành một khối cuối: số CONFIRMS / NEW / DIFFERS + file đã sửa (rule specpack-findings-vs-knowledge) |
| B7 | R13 trùng R1: gộp hoặc ghi rõ khác biệt (R13 thêm DST) |
| B8 | 9B (C21–C28) vs C1–C20: ghi rõ bổ sung hay thay thế; mỗi nhóm có case Save thật |
| B9 | OQ chính thức cho: Q1 (default), Q5 (DST transition), Q11 (User Preferences preview), timezone của audit (A5), user TZ vs workspace TZ (A4) |

## 3. Prompt dán cho Codex

```text
ROLE
You are a Senior QA Engineer for 360 Plus / 360 Aware. You continue an existing Spec Pack. Never fabricate: anything you did not see or read is NOT PROBED or [GUESS] with a reason. Do not write test cases, do not file or update ADO bugs, do not send notifications.

TASK
Finish the Spec Pack for Workspace Settings > General > Date & Time.
- Pack (edit in place): F:\Claude\Reports\SpecPacks\Date_Time_SpecPack.md
- Evidence folder: F:\Claude\Reports\SpecPacks\Evidence_DateTime_20261126\ (new evidence: a new folder Evidence_DateTime_<yyyymmdd>\)
- Work list with IDs A1-A12 (coverage) and B1-B9 (structure): F:\Claude\Reports\SpecPacks\Date_Time_SpecPack_Codex_Handoff_20261130.md section 2. Do every item; report each ID as DONE, PARTIAL (what is missing) or NOT PROBED (reason).

READ FIRST (once, do not bulk-read anything else)
1. F:\Claude\CLAUDE.md and rules in F:\Claude\.claude\rules\: impacted-areas, default-values-fresh-item, blank-workspace, settings-probe-restore, test-data-safety, browser-execution, kb-cheap-lookup, specpack-findings-vs-knowledge.
2. F:\Claude\.claude\skills\qa-specpack-author\SKILL.md and F:\Claude\Reports\SpecPacks\_CODEX_SpecPack_Prompt.md (same procedure, same section numbering).
3. The handoff file above, then the pack itself (read it by section with sed -n; headings: grep -n "^#").
Knowledge lookups: bash knowledge/tools/kb_find.sh "<kw>" then --body "<kw>", sed -n only the hit. ADO: knowledge/tools/ado_item_index.sh and kb_lookup.ps1 <id> (read-only); re-read live state only before you quote a bug state.

ORDER
1. B1: git add only Reports/SpecPacks/Date_Time_SpecPack.md, Reports/SpecPacks/Evidence_DateTime_20261126/ and the handoff file; commit "Date & Time Spec Pack: baseline before revision"; git push.
2. Read Avatar > About on every environment you use; append to Workspace\QA_Build_Version.md. If the build differs from 1219/1220, say so in the header.
3. Probes A1-A9, A12 (blank first). Record results as you go into the pack (sections 2, 2B, 3, 3B, 5, 6, Appendix P).
4. Structure fixes B2-B9.
5. Self-check with _REVIEW_CHECKLIST.md Part 1. Knowledge: NEW/DIFFERS into knowledge\360Plus_User_Guide\2026-10-23\03_Settings_DateTime_and_Dependencies.md and knowledge\360Plus_Impacted_Areas_Map.md (SOURCE label, build, date; mark old statements SUPERSEDED, do not delete), bash knowledge/tools/kb_find.sh --build.
6. Commit per finished batch (probes batch, structure batch, knowledge batch); git add only your files, never git add -A (the repo has unrelated pending changes); git push; never force-push.

ENVIRONMENTS
- Blank (preferred for every Save): https://vublankv40.360awareqa.com/  baseline on 2026-11-26: MM/DD/YYYY, 12-hour, (UTC) Coordinated Universal Time, Respect Daylight Saving Time Off. Re-read it before you touch anything; the current value wins over this note.
- QA shared: https://qaweb360plus.360awareqa.com/  value on 2026-11-26: YYYY/MM/DD, 12-hour, (UTC-04:00) Georgetown, La Paz, Manaus, San Juan, DST On. Re-read first. On QA: only the minimal Update needed for A6, in one short window, then Save the exact original values back, reload from the root URL and re-read all four fields. Other testers share this workspace.
- Use the user's signed-in local Chrome. NEVER type a password or sign in; on a sign-in page stop that environment, write "NOT PROBED: sign-in required", and ask the user.
- Never open, print or copy anything from F:\Claude\Account\.

HARD RULES
- settings-probe-restore: write down every value before the first change; change and Save for real; check consumers after reload; restore by Save (not by Cancel), reload, re-read every value and compare. Audit lines and counters cannot be removed: list them as RESIDUE. Restore first even when a step fails.
- Do not change another user's preferences or any existing security role. For A4 change only the signed-in account's own preference, record and restore it.
- Synthetic data only with prefix AI_QA_TEST_DT_ ; delete it before leaving; one ledger line per probe in Workspace\Test_Data_Ledger.md (build, environment, setting, original, probe values, RESTORED + how re-read, or RESIDUE).
- Downloads: allowed only through Downloads then moved into the new evidence folder (same as the 2026-11-26 export round). Sends (email/SMS/push): NOT allowed; mark NOT PROBED "needs user go-ahead".
- Observed is not approved: no BA answer = NEEDS CLARIFICATION / OQ. Do not mark anything PASS. A failure you suspect is a finding in the pack, not an ADO bug.
- Tool output with "=", "?", "&" or URLs may be blocked: print with ":" and ",". Same tool failure twice: stop that step, record the exact error, continue with the rest.

FINAL ANSWER (Vietnamese, result first)
1) Pack path and commit hashes. 2) Table A1-A12, B1-B9 with DONE / PARTIAL / NOT PROBED and one line each. 3) Counts: requirements, UI rows, surfaces probed vs NOT PROBED, open questions, test-case candidates. 4) Settings changed and "restored and re-read" per environment, plus RESIDUE. 5) What needs the user (sign-in, send go-ahead, BA answers). 6) Knowledge delta: CONFIRMS / NEW / DIFFERS counts and files touched.
```

## 4. Ghi chú cho người dùng
- Codex cần quyền đọc/ghi `F:\Claude`, bash/PowerShell và điều khiển Chrome đã đăng nhập. Không có trình duyệt thì A1–A9, A12 sẽ là NOT PROBED; phần B vẫn làm được.
- A6 có Save tạm trên QA dùng chung. Nếu bạn không muốn đụng QA, xóa câu "On QA: only the minimal Update…" và thay bằng "QA read-only".
- A8 (role hạn chế) và A11 (gửi email/SMS) cần bạn đồng ý riêng.
