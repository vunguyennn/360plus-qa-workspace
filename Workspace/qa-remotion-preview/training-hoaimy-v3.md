# 360 Plus QA AI Training 5 phút

**Kịch bản lời dẫn tiếng Việt · Hoài My (`vi-VN-HoaiMyNeural`) · V3**

Mốc thời gian dành cho dựng hình. Chỉ thu các đoạn **Lời dẫn**. Trong đầu vào TTS, viết `QA` thành `kiu ây` và giữ `QA` trên màn hình. Ngắt một nhịp ngắn sau mỗi câu hỏi và ở các mốc chuyển tuần.

## 00:00–00:18 · Hai việc AI hỗ trợ đội QA

**Lời dẫn**

Khi 360 Plus có thêm tính năng, đội QA vừa phải cập nhật bộ test case, vừa phải giúp thành viên mới bắt nhịp. Mình sẽ đi qua hai cách dùng AI trong công việc đó. Trước hết là soạn test case có nguồn. Sau đó là dùng QA Academy trong hai tháng onboarding.

**Hình** · Hai nhánh trên cùng một màn hình. Test case có nguồn và lộ trình onboarding hai tháng.

## 00:18–00:51 · Từ Spec Pack đến bộ test case nháp

**Lời dẫn**

Với Alert Center, QA tạo một Project trong ChatGPT, đưa vào quy chuẩn viết test case của team và Spec Pack của tính năng. Spec Pack gom yêu cầu đã duyệt, giao diện, quy tắc nghiệp vụ và các khu vực chịu ảnh hưởng. AI rà những case đã có, gợi ý phần còn thiếu, rồi soạn các bước, Expected Result và nguồn đối chiếu. QA kiểm tra từng kỳ vọng theo Acceptance Criteria áp dụng cho build đang test, rồi rà độ bao phủ và các bước trước khi bàn giao cho team automation.

**Hình** · Project Instructions → Spec Pack → bảng `Steps / Expected Result / Source`. Đánh dấu một case cần QA review.

## 00:51–01:27 · Khi Expected Result chưa có căn cứ

**Lời dẫn**

Ví dụ, khi bấm Hủy trước lúc lưu, hệ thống phải giữ giá trị nào? Nếu yêu cầu chưa nói rõ, AI ghi Needs Confirmation, nêu phần chưa có nguồn và câu hỏi cần gửi QA Lead hoặc PM. QA để mở Expected Result, ghi mục đó trong Knowledge Gaps với trạng thái Needs Clarification. Nếu tài liệu cũ khác yêu cầu mới, QA giữ lại điểm mâu thuẫn để đối chiếu. Khi có xác nhận, QA cập nhật nguồn và kỳ vọng rồi review lại case. Checklist và bug cũ giúp tìm thêm tình huống để test.

**Hình** · Hiện riêng `Needs Confirmation` trong câu trả lời và `NEEDS_CLARIFICATION` trong Knowledge Gaps. Expected Result chỉ được điền sau khi có nguồn xác nhận.

## 01:27–01:55 · Bàn giao QA Academy

**Lời dẫn**

Với onboarding, QA Lead tạo Project 360 Plus QA Academy, thêm hướng dẫn cho AI Mentor và nạp tài liệu đã rà, có ghi nguồn và phiên bản. Trước khi chia sẻ, Lead kiểm tra bốn việc. Danh sách nguồn có đúng không? AI có dẫn đúng file và mục không? Khi thiếu yêu cầu, AI có nêu chỗ cần xác nhận không? Khi làm quiz, AI có đợi người học trả lời rồi mới chấm không?

**Hình** · Project Instructions và Knowledge Hub. Lần lượt hiện bốn kiểm tra `Inventory`, `Source`, `Missing AC`, `Quiz`.

## 01:55–02:23 · Định hướng trong 2–3 ngày đầu

**Lời dẫn**

Trong hai đến ba ngày đầu, QA mới đọc company handbook, ghi câu hỏi rồi gặp PM. PM giới thiệu dự án và dùng một task mẫu để đi qua cách nhận việc, test, báo bug và retest. Sau buổi gặp, QA mới biết mình làm dự án nào, ai là QA Lead, module hoặc task đầu tiên là gì, theo dõi công việc ở đâu và báo blocker qua kênh nào.

**Hình** · `Handbook → PM orientation (45–60 phút) → Task đầu tiên`. Hiện thêm nơi cập nhật tiến độ và kênh báo blocker.

## 02:23–03:03 · Học tính năng và thực hành trong 2–3 tuần

**Lời dẫn**

Sau định hướng, QA mới học Navigation, Workspace và Roles trước, rồi vào module được giao. Ví dụ với Collects, bạn hỏi AI cách tìm ảnh, mở tài liệu AI dẫn và tự thử trên môi trường QA. Trong quiz, nếu một tài khoản thấy Download còn tài khoản kia không thấy, bạn thử so sánh Role, Permission và Project, rồi mới xem góp ý. Cuối giai đoạn, bạn demo một workflow cho QA Lead và giải thích quyền cùng điều kiện để chạy. Nếu vướng task thật, ghi câu hỏi vào work item trên Azure DevOps và tag QA Lead hoặc PM. Câu hỏi tự học gửi qua kênh onboarding.

**Hình** · Collects → quiz → demo workflow. Khi hiện câu hỏi, chờ một nhịp rồi mới hiện gợi ý kiểm tra. Minh họa hai kênh hỏi `Work item (Story / Task / Bug)` và `Kênh onboarding`.

## 03:03–03:53 · Từ đọc task đến tự phụ trách

**Lời dẫn**

Từ tuần ba, QA mới vừa học sản phẩm, vừa đọc task thật và bug cũ. Với task, bạn tìm Acceptance Criteria, khoanh phạm vi test và ghi điểm cần hỏi. Với bug, bạn tìm môi trường, bước tái hiện, Expected Result và Actual Result. Tuần bốn, bạn viết test case. QA Lead góp ý hai đến ba điểm và giao một task để xem bạn áp dụng ra sao. Tuần năm, bạn chạy test, ghi build, kết quả và evidence. Case bị block cần có lý do. Tuần sáu, bạn soạn bug report, nhờ Lead review trước khi đăng, rồi retest và cập nhật trạng thái. Có thể dùng bug mẫu để luyện. Tuần bảy, bạn tự phụ trách một task nhỏ, cập nhật tiến độ, báo blocker và tổng hợp rủi ro còn lại.

**Hình** · Timeline tuần 3–7. Hiện sản phẩm công việc ở mỗi mốc. Tuần 4 hiện thêm `Feedback 20–30 phút`.

## 03:53–04:43 · Review thử việc ở tuần 8

**Lời dẫn**

Cuối hai tháng, QA mới gặp trực tiếp PM và QA Lead. Bạn chuẩn bị một task đã làm, kèm yêu cầu, test case, kết quả chạy, evidence và một điểm đã cải thiện sau feedback tuần bốn. Nếu cần, Lead giao trước một story mẫu. Buổi review khoảng ba mươi lăm phút. QA mới có mười phút trình bày task và kết quả. QA Lead có mười lăm phút hỏi về cách chọn case theo rủi ro, bằng chứng và retest. PM có mười phút trao đổi về tiến độ, blocker và đổi ưu tiên. Bộ ba mươi câu dùng để tự ôn. Mốc hai mươi lăm trên ba mươi, nếu áp dụng, giúp chọn phần cần ôn thêm. Đề xuất Pass hay Fail dựa trên cách bạn phụ trách task và evidence trong cả kỳ.

**Hình** · `10′ QA mới → 15′ QA Lead → 10′ PM`. Trước đó `Gửi nội dung và tiêu chí trước 2–3 ngày làm việc`. Chốt cảnh bằng task, test case, evidence, bug/retest nếu có và ví dụ áp dụng feedback.

## 04:43–05:00 · Chốt kết quả và bước tiếp theo

**Lời dẫn**

Trước buổi review, PM và QA Lead xác nhận người có thẩm quyền chốt theo quy trình công ty. Biên bản ghi kết quả, lý do và link evidence. Team có thể thử cách làm này với một nhóm tính năng và một đợt onboarding, rồi xem độ bao phủ test và khả năng tự phụ trách task.

**Hình** · Checklist biên bản `Ngày · Người tham gia · Task và evidence · Nhận xét · Kết quả và lý do`. Với đề xuất Fail, hiện tiêu chí chưa đạt và ví dụ.

## Đối chiếu góp ý tô vàng của lead

| Mục trong tài liệu v2 | Nội dung đã đưa vào kịch bản |
| --- | --- |
| 05, 09 và 10 · Nguồn thiếu hoặc mâu thuẫn | 00:51 phân biệt nhãn trong câu trả lời với trạng thái trong Knowledge Gaps. Nêu chỗ chưa có nguồn, giữ Expected Result mở và cập nhật sau khi có xác nhận. |
| 07 · Lộ trình thử việc 2 tháng | 01:55–04:43 có buổi định hướng với PM, demo workflow sau giai đoạn học, phân tích task và bug từ tuần 3, feedback tuần 4, chạy test tuần 5, báo bug và retest tuần 6, phụ trách task tuần 7 và review tuần 8. |
| 08 · Khi QA mới có câu hỏi | 02:23 minh họa AI Mentor dùng để học và đối chiếu nguồn. Câu hỏi gắn với công việc được ghi vào work item, còn câu hỏi tự học gửi qua kênh onboarding. |
| 12 · Review thử việc | 03:53–05:00 có khâu chuẩn bị, agenda 10/15/10 phút, tiêu chí QA Lead và PM, vai trò tham khảo của quiz, đề xuất Pass/Fail dựa trên task và evidence, người có thẩm quyền và biên bản. |
