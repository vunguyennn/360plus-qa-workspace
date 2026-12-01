# Settings và các điều kiện ảnh hưởng expected result

Snapshot: 2026-10-23 (Asia/Saigon). Nguồn: User Guide được đọc qua Chrome local. Đây là kiến thức tham chiếu, không phải kết quả test hoặc bằng chứng build hiện tại.

## Nguồn

- [Settings](https://qaweb360plus.360awareqa.com/idsrv/helpcenter/360plus/User%20Guides/site/redesign-settings.html)
- [Integrations](https://qaweb360plus.360awareqa.com/idsrv/helpcenter/360plus/User%20Guides/site/redesign-integrations.html)

## Date và Time

- Settings > General > Date & Time cấu hình Date Format, Time Format, Default Time Zone và Respect Daylight Saving Time.
- Time Format workspace có 12h và 24h; mặc định guide mô tả là 12h. Preview cập nhật theo tổ hợp date, time, timezone và DST trước Save.
- Đổi format chỉ thay cách hiển thị, không thay timestamp, timezone, DST, filter range hoặc subscription schedule.
- Workspace format áp dụng cho màn hình và exports được hỗ trợ, gồm Reports & Analytics và màn hình report trong Project. Giữ nguyên độ chính xác hiện có: dữ liệu vốn chỉ có giờ/phút không tự thêm giây.
- Account > Preferences > Date & Time > Use a 24-hour clock chỉ điều khiển toolbar clock, độc lập với Time Format workspace.
- Date-only, duration, Original Record, raw source và timestamp bắt buộc fixed format được loại trừ. Device Forward dùng UTC theo guide.

### Probe Date & Time — OBSERVED UI 5.0.0.1219, 2026-11-26

Nguồn: Reports/SpecPacks/Date_Time_SpecPack.md, vòng Save/reload trên blank vublankv40. Đây là quan sát một tổ hợp, không phải factory default hoặc BA approval. Save DD-MM-YYYY, 24-hour, Kathmandu UTC+05:45, DST On; bốn giá trị còn sau reload. Broadcast Templates Created của cùng một template đổi 11/23/2026 → 23-11-2026; filter chọn ngày 23–24 hiển thị theo định dạng mới và vẫn trả template. Audit Record Management ghi thay đổi Date Format và DST; timezone của timestamp audit chưa được xác định. Clear timezone báo required và vô hiệu Save. Khôi phục MM/DD/YYYY, 12-hour, UTC, DST Off và xác nhận sau reload; ngày template trở lại định dạng cũ. Chưa kiểm timestamp gốc, chuyển mùa DST hoặc các bề mặt khác.
- OBSERVED UI 5.0.0.1219, 2026-11-26, blank: Report Subscription New Start Time hiển thị 12:00 AM ở 12-hour và 00:00 ở 24-hour; History Time filter 12-hour có Hour 1–12 và AM/PM, 24-hour có 00–23. Chưa kiểm schedule/query. Nguồn: Reports/SpecPacks/Date_Time_SpecPack.md, P6–P7.

- OBSERVED UI 5.0.0.1219, 2026-11-26, blank: Interactive Dashboard Custom Start cùng 23 November hiển thị 11/23/2026 12:00 AM ở MM/DD/YYYY + 12h và 23-11-2026 00:00 ở DD-MM-YYYY + 24h; widget Collects rỗng, query chưa kiểm. Nguồn: Reports/SpecPacks/Date_Time_SpecPack.md P13–P14.

- OBSERVED UI/file 5.0.0.1219, 2026-11-26, blank: Broadcast export Sent Date CSV/JSON đổi giữa MM/DD/YYYY 12h và DD-MM-YYYY 24h; CSV UTF-16LE không BOM. Excel baseline lưu serial style General, 24h lưu chuỗi; SUPERSEDED 2026-11-26: sau đó đã kiểm Excel và tạo bug 164066; định dạng expected chi tiết vẫn cần BA xác nhận. Nguồn: Reports/SpecPacks/Date_Time_SpecPack.md P17–P19.

- OBSERVED Excel Protected View 2026-11-26, export build 5.0.0.1219: Broadcast Events XLSX baseline MM/DD/YYYY + 12-hour hiển thị Sent Date serial 46345.90764; DD-MM-YYYY + 24-hour hiển thị 19-11-2026 21:47. ADO 162774 Closed cùng cột nhưng thiếu giờ, chưa chứng minh trùng. Nguồn: Reports/SpecPacks/Date_Time_SpecPack.md, mục Đối chiếu Excel và ADO.

## Các cấu hình cần ghi lại khi test

| Cấu hình | Ảnh hưởng cần kiểm tra |
|---|---|
| Allow Device Move Without Archiving | Có bắt archive trước khi move thiết bị hay không |
| Require Fixed Asset ID | Thiết bị cũ thiếu ID cũng có thể không Save Edit được khi setting bật |
| Require Unique Device / Map Element Names | Validation tên trùng có phụ thuộc workspace |
| Rename Device When Moved | Tên mới tạo từ các field cấu hình; Target ID phụ thuộc targets được bật |
| SMS validation | Strict từ chối số không hợp lệ; Warning cảnh báo nhưng nhận; Disabled không validation |
| Portal SMS inheritance | Workspace có thể dùng cấu hình kế thừa hoặc tùy chỉnh |
| Media Player Ultra Low Latency | Guide mô tả WebRTC; có lưu ý Firefox không hỗ trợ trong workflow này |
| Live Link policies | PIN, verification, expiry và recipient availability |
| Mapping providers và add-ons | Basemap, overlays, 3D và Street View phụ thuộc cấu hình/license |

Integrations gồm cấu hình và test kết nối với dịch vụ ngoài. Không sao chép credential hoặc coi nút Test Connection là read-only: có thể gọi dịch vụ hoặc gửi thông báo. Các lưu ý hỗ trợ browser trong guide phải xác minh theo build và requirement hiện tại nếu có khác biệt.

- OBSERVED UI 5.0.0.1219, 2026-11-26, blank: cùng Broadcast draft 2752, Sent Date ở list và Activity Date ở Event History hiển thị 11/19/2026 9:47 PM ở MM/DD/YYYY 12-hour, và 19-11-2026 21:47 sau Save DD-MM-YYYY 24-hour; UTC/DST Off; đã restore và xác nhận reload. Một mẫu, chưa kiểm raw timestamp/query/DST. Nguồn: Reports/SpecPacks/Date_Time_SpecPack.md P20.
- OBSERVED UI 5.0.0.1219, 2026-11-26: data-testid của các control chính Date & Time và Smart Search rỗng cho hai query mẫu ghi tại P21–P22; không kết luận phạm vi Search. Excel serial đã có bug 164066 New, screenshot inline và workbook gốc; exact expected format cần BA xác nhận. Bổ sung bằng chứng cho quan sát chưa xác nhận Excel tại dòng export trước đó, không thay đổi kết luận đã được BA phê duyệt.
- OBSERVED UI old/build uncertain, 2026-11-26 blank: Users list dates and User Detail personal preview changed date presentation after workspace format Save; personal preview retained AM/PM while workspace Time Format was 24-hour. After reload About 5.0.0.1220; exact build transition unknown, retest and BA scope Q11 required. Device Tracker widget showed no results; dashboard test record deleted. Source: Reports/SpecPacks/Date_Time_SpecPack.md P23–P25.

- OBSERVED UI 5.0.0.1220, 2026-11-26 blank: Users list dates change with workspace Date Format; User Detail personal preview retains AM/PM when workspace is 24-hour (scope Q11 open); Dashboard Custom Start shows 23-11-2026 00:00 versus 11/23/2026 12:00 AM. Device Tracker and Collects widgets empty; no query or populated-widget conclusion. Source: Reports/SpecPacks/Date_Time_SpecPack.md P26–P29. Settings restored and test dashboard deleted.

- OBSERVED UI 5.0.0.1220, 2026-11-26, shared QA: configured YYYY/MM/DD and 12-hour; existing dashboard Collects contains timestamps, Project Details/Notes shows dates, and same Collect timestamp appears in list, Collect View Info and Device Overview Latest Collects. Read-only single configuration, no source timestamp/query/timezone comparison; not BA approval. Source Reports/SpecPacks/Date_Time_SpecPack.md P30–P33.

- OBSERVED UI 5.0.0.1220, 2026-11-26 shared QA: dashboard 5943 saved Custom Start 2026/11/10 12:00 AM and End 2026/11/11 12:00 AM; Collects widgets display timestamps on Nov 10 also visible in grid. Project 27400 Rules/Warrants/Targets empty; Collect Info has timestamp and duration. Read-only single format, no boundary or raw timestamp verification. Source Reports/SpecPacks/Date_Time_SpecPack.md P34–P36.

- OBSERVED UI 5.0.0.1220, 2026-11-26 shared QA Project 15655: Rules/Targets lists show Created dates; one Warrant list and Details show dates, own Eastern timezone and DST checkboxes Off; Target sample DOB and files empty; Overview has Files/Collects timestamps. Read-only, no source timestamp, format-change or DST transition verification. Source Reports/SpecPacks/Date_Time_SpecPack.md P37–P40.

- OBSERVED UI 5.0.0.1220, 2026-11-26 shared QA Project 15655 Target: DOB matched between list and Personal detail in YYYY/MM/DD; All Files has 3 files with Date Added YYYY/MM/DD + 12-hour. Single team-set configuration; no editing, download, raw timestamp or format-change test. Sort was used and original order was not recorded. Source Reports/SpecPacks/Date_Time_SpecPack.md P41–P42.

- OBSERVED UI 5.0.0.1220, 2026-11-26 shared QA: Target DOB and All Files Date Added match date portion of team-set YYYY/MM/DD in samples P41–P42; ADO 159017 and 161829 Closed live 2026-11-26. 161829 expects date-format change while existing time behavior remains; 162854 separately specifies Time Format scope. Project Files table/card observed P46; duplicate filename prevents asserting same ID. One format only, not a complete regression. Source Reports/SpecPacks/Date_Time_SpecPack.md P43–P46.

## Spec Pack revision 2026-11-30 (SOURCE: Date_Time_SpecPack.md)
- CONFIRMS: Existing observations remain scoped OBSERVED; no new live UI probe was run in this revision.
- NEW: Per-field CRUD, Time Format/Timezone audit, user-vs-workspace timezone, DST transition and factory-default gaps are explicit open questions; P1–P48 anchors are in the pack.
- DIFFERS: U6 provenance corrected to collected at P22 with selector not recorded; R13 is a DST supplement to R1.
- SUPERSEDES: Wording implying full CRUD or full impacted-surface coverage; pack remains PARTIAL.


## Spec Pack revision 2026-12-01 (SOURCE: Date_Time_SpecPack.md D1-D7, UI 5.0.0.1250, blank)
- OBSERVED: Time Format and Default Time Zone Saves produce no audit line; Date Format (entity Date Format, lowercase values) and DST (entity Date & Time) do. Audit Date/Time shows UTC-5 (user zone) while workspace zone was UTC, Kathmandu or Sydney.
- OBSERVED: Broadcast list Sent Date same clock time under workspace UTC and Sydney+DST (Q16). User Preferences > Time Zone change shows Change will take effect on next Sign In.
- OBSERVED: KML Network Link Expiry and Stops report Hour filter follow Workspace Time Format. Leaving the panel dirty gives no warning and discards. Open: Q16-Q19.
