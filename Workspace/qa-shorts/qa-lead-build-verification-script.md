# Cùng một tính năng, hai câu chuyện QA

**Phần 1 · Video Test Case hiện có (~3 phút)**

Phát nguyên bản đã duyệt. Câu chuyện kết ở chỗ BA xác nhận hành vi và QA có một test case đủ rõ để chạy và kiểm chứng.

**Phần 2 · QA Lead xác minh build với Codex (~6–8 phút, gồm đoạn nối)**

Ví dụ phần này là một task về Broadcast Event. Dữ liệu và kết quả chạy là minh họa.

## Đoạn nối — Từ workbook đến một build cần phản hồi

**Lời dẫn**

Ở phần vừa rồi, QA đã làm rõ một câu hỏi về nút Hủy và lưu cách kiểm tra vào workbook. Case đó giúp người chạy biết phải nhìn vào đâu để kết luận.

Giờ chuyển sang một task khác. Đội dev vừa gửi build có thay đổi ở bước lên lịch Broadcast Event và cần phản hồi trong ngày. QA Lead cần biết người dùng còn chọn được giờ gửi hợp lệ không, hệ thống có chặn giờ đã qua không và thay đổi có ảnh hưởng đến việc lưu nháp hay không.

QA Lead mở task và giao cho Codex một việc cụ thể. Đọc yêu cầu, chuẩn bị bộ case cho build này, chạy nhóm ưu tiên và đưa về một báo cáo để QA xác minh.

*Hình ảnh — Khép workbook của phần một. Mở User Story “Broadcast Event · Schedule for Later” cạnh thông báo build mới. Thẻ tiêu đề “Phần 2 · Xác minh build với Codex”.*

## 01. Requirement Analysis

**Lời dẫn**

QA Lead đưa cho Codex User Story, tiêu chí chấp nhận, mockup, business rules và tài liệu liên quan. Trong ví dụ Broadcast Event, người dùng chọn Schedule for Later để đặt giờ gửi. Thời điểm lên lịch phải nằm trong tương lai. Nếu nhập giờ đã qua, giao diện phải hiện lỗi. Codex đối chiếu thêm múi giờ trong User Profile và quy tắc Save as Draft để biết mỗi kỳ vọng lấy từ đâu.

*Hình ảnh — Tô sáng Schedule for Later, quy tắc thời điểm phải ở tương lai và múi giờ của người dùng.*

## 02. Requirement Clarification

**Lời dẫn**

Codex rà những chỗ còn thiếu hoặc mô tả chưa khớp giữa các nguồn. Chẳng hạn, tài liệu nói giờ gửi phải ở tương lai, còn ranh giới ngay sát giờ hiện tại chưa được mô tả đủ để viết kỳ vọng cụ thể. Lead nhờ BA làm rõ cách xử lý khi người dùng chọn đúng phút hiện tại. Trong lúc chờ, Codex chuẩn bị các case có kỳ vọng rõ bằng cách chọn giờ cách xa mốc hiện tại.

*Hình ảnh — Đưa trường hợp “đúng phút hiện tại” vào mục chờ BA. Giữ hai trường hợp giờ đã qua và giờ tương lai trong nhóm cần chạy.*

## 03. Test Coverage Analysis

**Lời dẫn**

Codex đối chiếu yêu cầu với bộ case Broadcast Event hiện có. Lead ưu tiên kiểm tra giờ đã qua và giờ hợp lệ trong tương lai. Cùng biểu mẫu đó có Save as Draft, nên Lead chọn thêm một case regression để xác nhận vẫn lưu nháp được khi chưa nhập ngày giờ. Nhóm này cho phép Lead phản hồi sớm về phần thay đổi của build.

*Hình ảnh — Hiện ba case ưu tiên gồm giờ đã qua, giờ tương lai và lưu nháp chưa có ngày giờ. Đánh dấu trường hợp sát giờ hiện tại là “Chờ BA”.*

## 04. Test Case Generation

**Lời dẫn**

Codex dùng template của QA Team để soạn bộ case cho lần xác minh. Ví dụ, nếu đồng hồ QA đang là 14 giờ theo múi giờ của tài khoản, case giờ đã qua nhập 13 giờ 30 và chờ thấy lỗi “Scheduled date and time must be in the future”. Case giờ hợp lệ nhập 14 giờ 30 và kiểm tra giao diện chấp nhận giá trị. Case lưu nháp chọn Schedule for Later, để trống giờ, bấm Save as Draft rồi mở lại để kiểm tra bản nháp.

*Hình ảnh — Đặt mốc giờ hiện tại 14:00 cạnh hai giá trị test 13:30 và 14:30. Hiện bước mở lại của case lưu nháp.*

## 05. QA Review & Approval

**Lời dẫn**

QA Lead rà nhanh nhóm ưu tiên. Đồng hồ tham chiếu và múi giờ có khớp tài khoản test không? Dữ liệu Broadcast Event nào dùng cho mỗi case? Bằng chứng cần chụp ở bước nào? Lead duyệt phạm vi kiểm tra xác thực ngày giờ và lưu nháp trên môi trường QA. Case giờ tương lai dừng ở bước xác thực giá trị trên form.

*Hình ảnh — Lead duyệt nhóm case và xác nhận múi giờ tham chiếu. Hiện điểm dừng của case giờ tương lai.*

## 06. AI Browser Control

**Lời dẫn**

Codex mở môi trường QA bằng Browser Control, ghi nhận build, giờ hiện tại và múi giờ của tài khoản. Trên Broadcast Event mẫu, Codex chọn Schedule for Later và nhập 13 giờ 30 khi đồng hồ đang là 14 giờ. Theo yêu cầu, hệ thống phải hiện lỗi ngay khi nhập giờ đã qua. Ở build minh họa này, ô giờ nhận giá trị và thông báo lỗi không xuất hiện.

*Hình ảnh — Đặt đồng hồ lúc chạy và trường Schedule cạnh nhau. Giữ khung ở vị trí dự kiến hiển thị thông báo lỗi.*

## 07. Test Results & Evidence

**Lời dẫn**

Codex ghi từng kết quả theo build. Case giờ đã qua là Fail vì không có thông báo lỗi. Case giờ tương lai là Pass trong phạm vi xác thực trên form. Case lưu nháp có kết quả riêng dựa trên việc mở lại bản nháp. Với case bị chặn do thiếu điều kiện chạy, báo cáo ghi Blocked và nêu lý do. Ảnh của case Fail cho QA thấy giờ tham chiếu, múi giờ và giá trị Codex đã nhập.

*Hình ảnh — Mở báo cáo. Hiện Pass, Fail và Blocked ở cấp test case, kèm build và liên kết bằng chứng.*

## 08. Bug Reporting & QA Verification

**Lời dẫn**

Codex đưa các điểm bất thường vào phần cần QA xác minh và soạn nháp Bug Report khi có đủ bước tái hiện. QA chọn từng phát hiện, kiểm tra điều kiện chạy và đối chiếu với yêu cầu.

Với phát hiện về giờ đã qua, QA kiểm tra múi giờ, nhập lại một thời điểm trong quá khứ và đối chiếu với quy tắc xác thực. Nếu vẫn thiếu thông báo lỗi, QA xác nhận bug và kiểm tra ticket trùng.

Một ghi nhận khác là hệ thống cho lưu bản nháp dù chưa nhập ngày giờ. QA đối chiếu quy tắc Save as Draft và xác nhận đây là hành vi đúng. Thời điểm gửi là điều kiện để lên lịch. Bản nháp vẫn có thể được lưu để người dùng hoàn thiện sau. Báo cáo ghi rõ kết luận của QA cho từng phát hiện.

*Hình ảnh — Đặt hai phát hiện cạnh nhau. “Giờ đã qua không báo lỗi” đi tới “QA xác nhận bug”. “Lưu nháp chưa có giờ gửi” đi tới “Đúng theo quy tắc”.*

## 09. Retest & Regression

**Lời dẫn**

Khi dev gửi bản sửa, Codex ghi nhận build mới và chọn một thời điểm đã qua so với giờ chạy retest. Lần này, giao diện hiện đúng thông báo lỗi. Codex kiểm tra thêm thời điểm hợp lệ trong tương lai và lưu nháp chưa có giờ gửi. QA xem bằng chứng của từng case rồi cập nhật kết quả retest và regression.

*Hình ảnh — So sánh trường giờ gửi giữa hai build. Hiện kết quả retest và hai case regression ở các dòng riêng.*

## 10. Test Summary & Knowledge Update

**Lời dẫn**

Lead dùng báo cáo để phản hồi task trong ngày. Báo cáo nêu build đã kiểm tra, nhóm case đã chạy, phát hiện đã được QA xác minh và các mục còn chờ. Khi có build sửa, QA bổ sung kết quả retest bên cạnh lần chạy ban đầu. Bộ case, nguồn xác nhận, ticket và bằng chứng được lưu lại để lần sau team có thể bắt đầu từ những gì đã biết.

*Hình ảnh — Một bản tóm tắt theo build có phạm vi đã kiểm tra, kết luận của QA và các mục cần theo dõi.*

## Kết — Hai phần nối với nhau ở đâu?

**Lời dẫn**

Ở phần một, câu hỏi “Bấm Hủy rồi mở lại thấy gì?” đã trở thành một test case có căn cứ. Sang Broadcast Event, QA Lead áp dụng cùng cách xác định kỳ vọng cho một task cần phản hồi trong ngày. Codex đọc yêu cầu, chuẩn bị case, chạy trên trình duyệt và đưa bằng chứng về báo cáo. Nhờ đó, Lead biết build đã được kiểm tra đến đâu và QA có thể xác nhận ngay phát hiện nào là bug, hành vi nào đúng yêu cầu và phần nào còn chờ thêm thông tin.

*Hình ảnh — Đặt test case từ phần một cạnh báo cáo Broadcast Event ở phần hai. Làm nổi bật chuỗi “Nguồn yêu cầu → Expected → Actual → Kết luận QA”.*
