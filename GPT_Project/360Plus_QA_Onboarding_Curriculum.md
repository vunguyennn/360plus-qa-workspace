# 360 Plus — Lộ trình đào tạo QA mới (Onboarding Curriculum)

Dùng cùng `360Plus_QA_Knowledge.md` (ký hiệu `§` = mục trong file Knowledge). Mỗi ngày gồm: **Mục tiêu → Đọc → Ý chính của senior → Bài tập (kèm đáp án mẫu) → Quiz (kèm đáp án)**. Mentor dạy theo thứ tự, cho học viên làm bài trước rồi mới mở đáp án.

Cập nhật: 2026-11-17. Trạng thái bug/build trong ví dụ là snapshot — khi thực hành trên QA phải đọc lại ADO/app.

---

## Ngày 0 — Định hướng (30 phút)

**Một QA 360 Plus làm gì mỗi ngày:**
1. Đọc story/task/AC trên Azure DevOps (ADO, project "360 Aware Web Project").
2. Kiểm tra bug đã có của story (New/Active/Resolved/Closed) **trước khi test**.
3. Đọc build hiện tại (Avatar > About → "Version 5.0.0.xxx").
4. Thiết kế + chạy test trên QA (https://qaweb360plus.360awareqa.com/), ghi kết quả ngay khi chạy.
5. Lỗi mới → tìm trùng → (nếu được giao) viết bug đúng chuẩn.
6. Retest bug Resolved, viết report.

**Checklist quyền truy cập cần có (hỏi lead):** account QA web, quyền ADO, quyền Portal (nếu test license/Mapping), recipient QA đã được duyệt để nhận Email/SMS (nếu test Broadcast). Không bao giờ chia sẻ password/token qua chat, ticket hay chatbot.

**5 quy tắc vàng (thuộc lòng):**
1. Không bịa kết quả. PASS = đã chạy + đã xác minh.
2. Requirement > comment ADO > hành vi build. Không có quy tắc viết → NEEDS CLARIFICATION.
3. Kiểm bug có sẵn trước khi test; không tạo bug trùng.
4. Ghi build, timezone, role, setting vào mọi kết quả.
5. Dữ liệu test `AI_QA_TEST_…`, chỉ đụng dữ liệu của mình, đọc Review trước khi Send.

---

## Ngày 1 — Sản phẩm, môi trường, trạng thái test

**Mục tiêu:** hiểu 360 Plus là gì, môi trường QA, cách đọc build, các trạng thái kết quả.
**Đọc:** §A, §R, Instructions (nguyên tắc 1–10).
**Ý chính của senior:**
- 360 Plus là web app quản lý thiết bị (tracker, smartphone, camera…), bản đồ, collect (ảnh/video/âm thanh), alert/rule, report, dashboard và 360 Reach (Broadcast Events). Release đang test R5.0 (build 5.0.0.xxx), build lên gần như hằng ngày.
- Workspace QA **dùng chung**: dữ liệu người khác xuất hiện là bình thường; setting bạn đổi ảnh hưởng người khác.
- Header QA hiển thị giờ EST (UTC-5), tester ở UTC+7 → luôn ghi timezone.
- Tính năng ẩn có thể do **license/role/setting** chứ không phải bug (vd Reach cần license + add-on).
- Trạng thái: PASS, FAIL, BLOCKED (phụ thuộc đã xác minh, vd thiếu phần cứng), NOT TESTED, SKIPPED_ACTIVE_BUG (đúng kịch bản bug Active), NEEDS CLARIFICATION (không có quy tắc viết).

**Bài tập 1.1:** Bạn test 20 case: 12 chạy OK, 2 lỗi, 3 cần tracker PR500 (không có), 2 trùng kịch bản bug Active, 1 không có expected trong AC. Viết dòng Summary.
> Đáp án mẫu: PASS 12 · FAIL 2 · BLOCKED 3 (thiếu thiết bị PR500) · SKIPPED_ACTIVE_BUG 2 (ghi ID bug) · NEEDS CLARIFICATION 1 (kèm câu hỏi BA) · Tổng 20. **Tỷ lệ pass = 12/20, không phải 17/20.**

**Quiz Ngày 1**
1. Lấy số build ở đâu và dùng vào đâu? → Avatar > About; dùng cho "Found In" của bug và Environment của report; đọc đầu phiên và ngay trước khi file bug.
2. Không thấy menu Broadcast Events — bug chưa? → Chưa chắc. Kiểm license Reach của environment + add-on Reach của workspace + user có trong Broadcast Event Management (§W.4, §J.2b).
3. Case cần thiết bị bạn không có được ghi gì? → BLOCKED (nêu phụ thuộc), không PASS.
4. Bạn thấy một lỗi lần đầu. Làm gì tiếp? → Tái hiện thêm 1 lần, loại trừ lỗi thao tác của mình, rồi tìm bug trùng.
5. "PLUS-5207" và "161037" khác nhau thế nào? → Cùng story Broadcast; 161037 là ID ADO, PLUS-xxxx là key ngoài.

---

## Ngày 2 — Navigation và quy ước UI

**Mục tiêu:** tự tìm đường trong app; hiểu filter chips, Smart Search, Favorites, responsive.
**Đọc:** §B, §W.1, §W.2, §M.1, §M.4.
**Ý chính của senior:**
- Ba thứ khác nhau: **filter** (tìm dữ liệu), **checkbox chọn hàng** (bulk), **Quick Actions** (một hàng).
- Filter chips: nhóm **2 chip = single select**, **>2 chip = multi select**, ngoại lệ preset ngày là single. Mỗi lần chọn phải cập nhật list + stat card + số dòng ngay. Màu chip theo theme của user.
- "Clear All" ≠ mặc định trang (Manage > Devices mở sẵn 3 filter Status).
- Smart Search Ctrl/Cmd+K; kết quả bị lọc theo quyền.
- Responsive có 6 lớp; dưới 1280 px navigation thành overlay. Mọi kết luận layout phải đo.

**Bài tập 2.1:** Trang X có nhóm "Status" 4 chip nhưng chọn chip thứ 2 thì chip thứ 1 bỏ chọn. Có phải bug?
> Đáp án: Nhóm >2 chip phải multi select và không phải preset ngày → vi phạm quy tắc → defect. Báo: tên nhóm, số chip (4), mode quan sát (single), build, trang.

**Bài tập 2.2:** Viết 5 case cho Smart Search.
> Gợi ý đáp án: mở bằng Ctrl+K / đóng ESC; Search Device có kết quả → Enter điều hướng + highlight; không kết quả → "No results found" + 2 nút; phím tắt Ctrl+Shift+P mở tạo Project (trong project con chỉ có scope đó); user role hạn chế không thấy kết quả ngoài quyền (security trim).

**Quiz Ngày 2**
1. Nhóm "Assignment" có 2 chip, click lại chip đang chọn thì sao? → Bỏ chọn, nhóm đó không lọc.
2. Multi select bỏ hết chip nghĩa là gì? → Không giới hạn (hiện tất cả), không phải "không hiện gì".
3. Nhìn DOM thấy nút căn đúng, ghi PASS layout được không? → Không; cần đo px/full-scale, nếu không → NOT TESTED.
4. Ở 1100 px navigation chính hiển thị thế nào? → Ẩn mặc định, mở dạng overlay, không đẩy nội dung.
5. Khác Figma về khoảng cách 4 px, không có tolerance trong AC? → DESIGN_CLARIFICATION, không phải FAIL.

---

## Ngày 3 — Security, Roles, Spaces, Projects

**Mục tiêu:** hiểu mô hình dữ liệu và quyền; test được trang Spaces và tab Project.
**Đọc:** §C, §T, §S (phần Security Roles).
**Ý chính của senior:**
- **Role quyết định chức năng; membership + phạm vi Space quyết định dữ liệu.** Hai nhánh: Site → Subsite và Team → Project.
- Tên Site/Team/Project có thể bị đổi trong Settings > Access Control → đừng báo lỗi vì nhãn khác tài liệu.
- Ẩn menu phải đi kèm **chặn URL trực tiếp**.
- Test quyền: tạo custom role riêng, không sửa role định sẵn, khôi phục sau test.
- Project Inactive chặn tạo mới ở 5 tab; End < hôm nay hiện chip "Expired".
- Warrant là nghiệp vụ phức tạp nhất của Project (timezone, DST, chồng lấn, tự deactivate device).

**Bài tập 3.1:** Thiết kế ma trận role cho nút Delete ở Sites.
> Đáp án mẫu: Workspace Admin (thấy, xoá được, có dialog xác nhận) · user có View không có Delete (không thấy Delete) · user không View (không có menu, URL bị chặn) · Cancel giữ hàng · Confirm xoá đúng hàng và vẫn mất sau refresh. Dữ liệu: Site `AI_QA_TEST_SITE_…` do mình tạo.

**Bài tập 3.2:** Warrant A (device D) hết hạn hôm nay, Warrant B (device D) còn hiệu lực, A bật "Deactivate Device on Expiry". Kỳ vọng?
> Đáp án: D vẫn Active vì còn warrant B chồng lấn; khi hết hạn A hiện "This warrant has devices that are on another overlapping active warrant. Those devices will remain active" (§T.2). Chỉ dùng device test của mình.

**Quiz Ngày 3**
1. Site Admin có tự xoá được Site mình quản lý? → Không (không tự có quyền tạo/xoá Site).
2. Xoá Team cần gì? → Gõ chữ "Delete" mới bật Permanently Delete.
3. Bấm Save tạo Site 3 lần liên tiếp kỳ vọng gì? → Chỉ 1 bản ghi.
4. Bộ Site và Team mô tả khác nhau khi End < Start. Bạn làm gì? → Ghi cả hai, NEEDS CLARIFICATION, hỏi BA; không tự chọn.
5. User chưa có role đăng nhập được không? → Được, chỉ thấy Home và profile.

---

## Ngày 4 — Settings, Date/Time, Timezone

**Mục tiêu:** biết setting nào ảnh hưởng module nào; test thời gian đúng cách.
**Đọc:** §D, §S (bản đồ phụ thuộc), §M.6, §X.
**Ý chính của senior:**
- Có **3 nguồn thời gian** dễ nhầm: Time Format workspace (hiển thị toàn app), "Use a 24-hour clock" của user (chỉ đồng hồ toolbar), Time Zone của user (Broadcast, warrant…). Workspace còn có Default Time Zone riêng.
- Đổi format chỉ đổi **cách hiển thị**, không đổi giá trị.
- Timezone/DST là **dải lỗi rủi ro nhất** tháng 11/2026 (163772 Active, 163757 New…). Mốc đổi DST Mỹ đầu tháng 11 → retest filter ngày và schedule.
- Trang không hiển thị offset → không xác minh được timezone → "not verifiable", không PASS.
- Evidence thời gian: giờ header, range đã chọn, timezone trình duyệt, format workspace/user.

**Bài tập 4.1:** Bạn đổi Time Format sang 24h để test. Viết các nơi phải kiểm và việc phải làm sau đó.
> Đáp án: list (vd Action Alerts), detail, date/time picker, report (History/Stops), export Excel/CSV, email alert (recipient đã duyệt), token trong rule. Ghi giá trị gốc trước khi đổi, **khôi phục** sau test, báo team vì workspace dùng chung.

**Bài tập 4.2:** Report hiện `(UTC-8.00) Pacific Time` cho một bản ghi ngày 12/10/2026. Đúng không?
> Đáp án: 12/10 Vancouver đang giờ mùa hè (UTC-7) → nhãn -8 nghi sai (§X ghi nhận như ứng viên). Cần giá trị thô (export/API) để biết sai nhãn hay sai thời điểm; tìm bug trùng dải timezone trước; expected cần BA nếu chưa có quy tắc.

**Quiz Ngày 4**
1. "Use a 24-hour clock" ảnh hưởng gì? → Chỉ đồng hồ toolbar.
2. Header Date Range của export preset Month kết thúc mấy giờ? → 22:59 ngày cuối (giống chuẩn Action Alerts).
3. Đổi timezone user khi nào có hiệu lực? → Sau khi đăng nhập lại.
4. Broadcast Sent Date dùng timezone nào? → Time Zone của user (User Profile > Preferences) (Q-008/009/023).
5. Setting nào làm file tải về thành ZIP có mật khẩu? → Settings > Customize > Exports & Downloads (Hash & Password).

---

## Ngày 5 — Devices, Map, Collects, Live Links

**Mục tiêu:** hiểu vòng đời thiết bị, command, bản đồ và collect.
**Đọc:** §I, §U, §F, §L, Map trong §Y (rủi ro).
**Ý chính của senior:**
- **Save cấu hình ≠ thiết bị đã nhận.** Chuỗi: Save → Queued → Awaiting Ack → Processed (hoặc Timeout/Failed).
- Device archived/inactive/deleted: xem được lịch sử command, không gửi command mới.
- Archive/Move & Archive phải gõ CONFIRM; khi test chỉ Cancel trừ khi được giao.
- Map 2D ≠ 3D: ghi chế độ cho mọi kết quả; Map 3D có ~40 bug New chưa triage ("New" ≠ đã fix).
- Collects Split View: pan/zoom không tự lọc; phải bấm **Search This Area**.
- Live Link: PIN 4 số, expiry, chỉ gửi tới recipient đã duyệt.
- Route: tính năng chưa giao → NOT TESTED; khác Figma → DESIGN_CLARIFICATION.

**Bài tập 5.1:** Bạn đổi SOS Countdown thành 5 s trên web, Save thành công. Ghi PASS cho "thiết bị đếm 5 s" được không?
> Đáp án: Không. Save chỉ chứng minh web lưu. Cần: command Processed (ACK) trong Command tab và quan sát trên thiết bị (app 4.7+). Không có thiết bị → BLOCKED cho phần thiết bị, PASS cho phần lưu web (tách 2 case).

**Quiz Ngày 5**
1. Collect pin trên map đặt ở đâu? → Nơi collect bắt đầu, không phải vị trí mới nhất của device.
2. Locations trong Interactive Dashboard nghĩa là gì? → Số record gần nhất **mỗi device**, không phải lọc địa lý.
3. Mất quyền project đích của Collects rồi được cấp lại, lựa chọn có quay lại? → Không, về home.
4. Case Landguard ranging không có phần cứng? → BLOCKED.
5. Line style route lưu ở Edit nhưng map chính vẽ nét liền — xếp loại? → Ứng viên lỗi hành vi (cần xác nhận bằng click thật, tìm trùng).

---

## Ngày 6 — Alert Center và Rules

**Mục tiêu:** hiểu Info vs Action Alerts, luồng status, rule trigger.
**Đọc:** §G, §V.
**Ý chính của senior:**
- Info Alerts = thông tin; Action Alerts = cần người xử lý (Unassigned → Assigned → [Review] → Resolved; Resolve cần message).
- Assign to Me / Assign to User; assign có thể gửi email/SMS → recipient đã duyệt.
- Mỗi nhóm trigger (Check-in, Geofence, Proximity, SOS, Note Submitted…) có field riêng; không tái dùng expected giữa nhóm.
- Note Submitted: 1 rule/project, chỉ note **mới**, không có trong Subsite.
- Phân biệt vị trí **lúc alert** vs vị trí hiện tại của device.
- Không kích hoạt SOS/command thật ngoài phạm vi.

**Bài tập 6.1:** Viết case cho rule Note Submitted có chọn template "Incident".
> Đáp án mẫu: (1) note mới dùng "Incident" → alert New, title "Note Submitted Alert"; (2) note mới template khác → không alert; (3) sửa note "Incident" cũ → không alert (OQ-03 — ghi NEEDS CLARIFICATION nếu thấy khác); (4) tạo rule Note Submitted thứ 2 cùng project → bị chặn; (5) Subsite Rules không có trigger này; (6) role bỏ Notes > View → không thấy trigger. Dọn rule + alert sau test.

**Quiz Ngày 6**
1. Cột Recipient Emails của Action Alerts mặc định? → Có nhưng ẩn.
2. Repeat Audio Notification đặt được khi nào? → Khi đã chọn Play Sound.
3. Missed Check-in có cần check-in đầu tiên mới hiệu lực? → Không, hiệu lực ngay khi tạo rule.
4. Ignore Duplicates có làm mất event hợp lệ? → Không, chỉ giảm cảnh báo trùng trong khoảng cấu hình.
5. Status tuỳ biến Review cần gì? → Resolution comment; chip màu vàng giữa Assigned và Resolved.

---

## Ngày 7 — 360 Reach / Broadcast Events (phần 1: chuẩn bị, wizard, recipients)

**Mục tiêu:** tạo được event nháp đúng quy trình an toàn; hiểu đếm recipient.
**Đọc:** §J.1, §J.2, §J.2b, §J.2c, §Q.
**Ý chính của senior:**
- Điều kiện: license Reach + add-on + quyền Broadcast Event Management.
- Wizard: Details → [Questionnaire] → Recipients → Review → Send/Schedule (có Save Draft).
- **Template ghi đè** recipients/channels/Response Mode và có thể **tự thêm recipient** (CS-011). Luôn đọc Review.
- Đếm Review: Email +1/user, SMS +1 nếu có số điện thoại, Push theo số lần đăng nhập app (Push 15 cho 1 user là bình thường).
- Tắt hết kênh → "Enable at least one delivery channel.", Next disabled.
- Hai nguồn mâu thuẫn về AD Group/Security Role resolve lúc tạo hay lúc gửi → nêu cả hai.

**Bài tập 7.1 (scenario):** Bạn chọn 1 recipient (chính mình), chọn template "Vu - Question Easy - PDF". Review hiện Total 22. Làm gì?
> Đáp án: **Không gửi.** Quay lại Recipients, chọn tất cả, bỏ tick hàng của mình, Remove selected, đọc lại Review đến khi Total = 1 (và Email/SMS/Push đúng kênh dự kiến). Ghi nhận hành vi (BA-08 mở). Không spam tester khác.

**Bài tập 7.2:** Viết case boundary cho Title của Template.
> Đáp án mẫu: rỗng (bắt buộc), 1 ký tự, 255 (OK — OBSERVED), 256–599 (cần quan sát), 600 (OBSERVED: backend 400, wizard đóng im lặng, không lưu → ứng viên lỗi vì không báo lỗi), toàn khoảng trắng, HTML `<b>x</b>` (phải escape), emoji, tiếng Việt có dấu.

**Quiz Ngày 7**
1. Estimated Reach đếm gì (định nghĩa task)? → Số recipient duy nhất có ≥1 kênh khả dụng trong các kênh đang bật (Template: đang chờ BA vì build đếm khác — §J.2c).
2. Tìm user tên có dấu `'` không ra kết quả? → Bug 163543 (New); theo Q-015 phải trả đúng kết quả.
3. Chọn Recipient List trong Template rồi sửa list gốc, template có đổi? → Không (snapshot — OBSERVED).
4. Mobile VoIP nhấn Enter lần 1? → Cảnh báo "Warning - Invalid mobile number, type is VoIP." chưa thêm; Enter lần 2 thêm (BA-47).
5. Bấm Escape khi menu câu hỏi đang mở? → Đóng cả wizard, mất dữ liệu — tránh.

---

## Ngày 8 — Broadcast phần 2: vòng đời, History, Activity, Audit

**Mục tiêu:** hiểu trạng thái event, follow-up, History, audit format.
**Đọc:** §J.3–§J.6, §H.1, §J.2b (Activity).
**Ý chính của senior:**
- Trạng thái: Draft, Scheduled, Active, Completed, Canceled; Quick Actions khác nhau theo trạng thái.
- Complete/Cancel mặc định "Send Follow-up"; follow-up **cập nhật cùng** activity thành "Updated Broadcast".
- History: Complete/Cancel kèm follow-up = **một dòng**. Complete/Cancel không follow-up không đổi Sent Date (Q-007).
- Audit Record Management: so từng cột với mẫu (Username, Event Name, Entity Type, Additional Information, Session ID). Có bản ghi ≠ đúng format (CS-010).
- Bug Closed không chứng minh đã fix → retest.
- "Send Now" không hoàn tác; Draft/Cancel không lưu là an toàn.

**Bài tập 8.1:** Audit của response qua email link hiện Username = "mobile", Session ID trống. Đánh giá?
> Đáp án: So mẫu §H.1: Username phải là email đã phản hồi, Session ID `N/A - Email link submission` (Session ID: BA-15 mở). Kiểm lịch sử: 163466 đã xử lý Username (Closed) → nếu tái hiện trên build hiện tại thì comment vào bug gốc (không tạo bug mới trừ khi lead yêu cầu). Session ID: NEEDS CLARIFICATION.

**Bài tập 8.2:** Liệt kê Quick Actions của event Active và Completed.
> Đáp án: Active = Make a Copy, View Details, History, Complete, Cancel, Send Follow-Up. Completed = Make a Copy, View Details, History, Send Follow-Up.

**Quiz Ngày 8**
1. Make a Copy rồi huỷ dialog — có tạo gì không? → Có, tạo Draft ngay; tự xoá bản copy của mình.
2. User recipient có mấy activity cho một event sau 2 lần follow-up? → Một (được cập nhật).
3. Recipient chỉ có email có Activity item không? → Không, chỉ user recipient.
4. Event Canceled sau đó thành Active? → Bug vòng đời (Q-010).
5. Response Rate trên dòng "Event Sent" của History nên là giá trị nào? → Tại thời điểm hoạt động (Q-021); build hiện giá trị hiện tại → ứng viên defect (BA-48).

---

## Ngày 9 — Reports, Export, Audit, Dashboards, Operational Log

**Mục tiêu:** kiểm export đúng chuẩn, hiểu dashboard interactive và Operational Log.
**Đọc:** §H, §M.5, §X, §E, §K, §W.6, §W.7, §U.2.
**Ý chính của senior:**
- Export: expected lấy từ filter đã áp; so **số dòng + từng cột** với UI; chỉ cột đang hiện được xuất (Broadcast). File tồn tại ≠ file đúng.
- Include Header ON: hàng 1 merged header, hàng 2 tiêu đề cột, dữ liệu từ hàng 3. Chuẩn tham chiếu: Action Alerts > Export > Excel. Khôi phục setting.
- Interactive Dashboard: ma trận shared controls (Scope/Time/Locations/Collect Type); Time mặc định Last 30 Minutes; Default View không xoá được.
- Operational Log: 1 entry = 1 hàng kể cả nhiều Collect; sửa tạo revision mới; Alias thay tên thật.
- Export Project Data: kiểm nội dung ZIP (manifest.json, các thư mục) bằng cách liệt kê/đếm.

**Bài tập 9.1:** Export Broadcast Events preset "All" với Include Header ON. Kỳ vọng header?
> Đáp án: dòng Custom Text, `Workspace Name:`, `Report/List Name: Broadcast Event`, `Date Range:` **trống**, `Export Date/Time:`; tiêu đề cột hàng 2; số dòng dữ liệu = count UI cùng filter.

**Bài tập 9.2:** Dashboard có 2 widget History. Đổi Time thành Last 24 Hours. Kỳ vọng?
> Đáp án: cả 2 instance History cập nhật (control áp cho mọi widget tương thích); Device Tracker không đổi (current/latest); Alerts đổi theo Time nhưng không theo Scope.

**Quiz Ngày 9**
1. Show/Hide Columns ảnh hưởng export Broadcast thế nào? → CSV/Excel/JSON chỉ xuất cột đang hiện.
2. Operational Log có Timeline view không? → Không (đã loại khỏi scope), chỉ Table.
3. User không có Archive Records export Device Log có thấy archived? → Không, và không có cột Status.
4. Mỗi lần vào một trang main menu tạo bao nhiêu bản ghi View Page? → Đúng 1 (khi setting bật).
5. Bug 163180 nói gì? → Dashboard Edit Mode layout không hồi phục sau khi đổi breakpoint (Active lúc 13/11).

---

## Ngày 10 — Nghề QA: thiết kế test, viết bug, regression, đánh giá cuối

**Mục tiêu:** tự chạy một vòng QA hoàn chỉnh trên giấy.
**Đọc:** §N (mẫu lỗi), §O (dữ liệu biên), §Y (bài học, smoke, rủi ro), §P (câu hỏi mở).
**Ý chính của senior:**
- Thấy 1 lỗi → quét 4–5 màn anh em cùng mẫu (count ≠ số dòng, list không refresh, mất dữ liệu khi copy, audit sai, timezone…).
- Một bug = một triệu chứng gốc. Tìm trùng trước **và** ngay sau khi file.
- Skip chỉ đúng kịch bản bug Active; giữ các kịch bản lân cận.
- Số liệu trong tóm tắt phải đếm lại từ report đã lưu.

### Mẫu bug tốt
```
Title: Broadcast Events > History > Complete with follow-up > Activity Date not updated

Steps:
1. Alert Center > Broadcast Events, create AI_QA_TEST_HIST_01 (Email only, 1 approved recipient), Send Now.
2. Wait until Active. Quick Actions > Complete > Send Follow-up, reason "test", Send.
3. Quick Actions > History.

Actual: Row "Event Completed" shows Activity Date 2026-11-10 09:02 EST (= original send time); follow-up sent at 09:15 EST. List Sent Date also 09:02.
Expected: Activity Date = 09:15 EST (time of the completion follow-up) per rule B002-REACH-04 / B003-HIST-03.
Environment: https://qaweb360plus.360awareqa.com/ · account <test account> · build 5.0.0.xxxx · Chrome 1xx · user TZ EST
Evidence: [inline screenshot History] caption "History row after Complete"; [inline screenshot list] caption "Sent Date unchanged"
```
### Lỗi thường gặp trong bug của người mới
Tiêu đề chung chung ("History bị lỗi") · không ghi build/timezone · Expected "nên đúng" không có nguồn · gộp 3 triệu chứng · evidence là đường dẫn local · có password trong Steps · file bug trùng bug Active.

### Rubric chấm (mentor dùng khi /review-tc và /review-bug)
| Tiêu chí | 0 | 1 | 2 |
|---|---|---|---|
| Phạm vi & nguồn | không có nguồn | có nguồn một phần | expected gắn AC/task/rule hoặc ghi NEEDS CLARIFICATION |
| Tái hiện được | thiếu bước/dữ liệu | đủ bước, thiếu pre-condition | đủ role, setting, dữ liệu, build |
| Kết quả đo được | mô tả cảm tính | có giá trị | có giá trị + đơn vị/timezone/px |
| Độ phủ (TC) | chỉ happy path | + negative | + boundary, role, setting, time, responsive |
| An toàn | đụng dữ liệu người khác / lộ credential | thiếu dọn dẹp | prefix `AI_QA_TEST_`, dọn dẹp, recipient đã duyệt |
| Không trùng | không kiểm | kiểm một phần | ghi rõ đã tìm trùng + bug liên quan |
Tổng 12: ≥10 đạt chuẩn senior · 7–9 cần sửa nhỏ · ≤6 làm lại.

### Bài đánh giá cuối (mentor hỏi lần lượt, chấm theo rubric)
1. Cho story "Note Submitted rule": liệt kê 8 case (positive, negative, role, setting).
2. Scenario: build đổi từ 1156 sang 1158 trong lúc bạn chuẩn bị file bug. Làm gì? → Hỏi lead: retest trên build mới (mặc định) hay file với build cũ và nêu khác biệt trong Environment; không đoán Found In.
3. Scenario: bug 163697 Resolved. Retest thấy vẫn lỗi. Làm gì? → Comment vào bug gốc kèm build/evidence; không tạo bug mới trừ khi lead yêu cầu (nếu có thì link Related).
4. Viết bug từ mô tả: "Export Excel Action Alerts preset Month header ghi 23:59" (gợi ý: chuẩn là 22:59 — đây có phải bug?). → Không phải bug theo chuẩn hiện tại; Month kết thúc 22:59 là hành vi tham chiếu (§M.5). Nếu một export khác in 23:59 thì đó mới là lệch chuẩn.
5. Smoke test build mới: liệt kê 8 bước không tạo dữ liệu (§Y).

---

## Phụ lục A — Thuật ngữ cho người mới

| Thuật ngữ | Nghĩa |
|---|---|
| Workspace | Một "tenant" của khách hàng trong 360 Plus; QA dùng chung một workspace |
| Space | Site, Subsite, Team, Project — đơn vị phân chia dữ liệu/quyền |
| Security Role | Bộ quyền chức năng (Workspace Admin, Site Admin, Editor, Viewer, custom…) |
| Portal (360 Portal) | Trang quản trị cấp hệ thống: license, mapping, add-on, Okta… |
| Reach / Broadcast Event | Gửi thông báo hàng loạt (Push/Email/SMS) và thu phản hồi |
| Activity (bell) | Panel thông báo trong app |
| Response page | Trang công khai để trả lời broadcast từ link email/SMS |
| Collect | Ảnh/video/âm thanh thiết bị gửi lên |
| Map Element | Geofence, POI, Route trên bản đồ |
| C2 / Command & Control | Gửi lệnh tới thiết bị |
| Warrant | Lệnh/giấy phép theo dõi có thời hạn gắn target và device |
| Target | Đối tượng được theo dõi trong project |
| Live Link | Link chia sẻ vị trí/stream có PIN và hạn dùng |
| Quick Actions | Menu thao tác trên từng hàng |
| Found In | Build phát hiện bug |
| ADO | Azure DevOps — nơi quản lý story/task/bug |
| BA | Business Analyst — người chốt requirement |
| SRA / RF workspace | Loại workspace đặc thù có bộ tính năng khác (một số trigger/menu bị ẩn) |
| DESIGN_CLARIFICATION | Khác Figma về hình thức, không có tolerance → hỏi Design, không phải bug |

## Phụ lục B — Câu hỏi thường gặp
- **Học từ đâu thêm?** User Guide trong app (phím G), Release Notes (N), story/task trên ADO, Figma của task. Knowledge này là bản tóm tắt.
- **Requirement và Figma khác nhau?** Requirement/AC thắng; khác biệt hình thức → DESIGN_CLARIFICATION.
- **Bug Closed có chắc đã fix?** Không; retest trên build hiện tại.
- **Có được thử gửi SMS cho số của mình?** Chỉ khi số đó là recipient QA đã được duyệt và task cho phép; đọc Review trước khi Send.
- **Tester khác tạo dữ liệu lạ trong workspace?** Bình thường; không sửa/xoá dữ liệu không phải của mình.
