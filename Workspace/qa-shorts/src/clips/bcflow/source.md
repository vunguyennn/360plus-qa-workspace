# Kịch bản video — Xác minh build Broadcast Event và xây dựng Test Case

Một clip gồm hai phần. Hội thoại, dữ liệu và kết quả build là minh họa.

**Nhịp đọc.** Ngắt khoảng nửa giây giữa các câu trong cùng đoạn. Mỗi dòng *[Nghỉ 1 giây]* là một khoảng nghỉ giữa hai ý. Ở chỗ có chỉ dẫn giữ hình lâu hơn, dành đủ thời gian cho người xem đọc màn hình rồi mới nói tiếp. Chỉ thu âm các đoạn dưới **Lời dẫn**.

# Phần 1 — QA xác minh build Broadcast Event với Codex

## Mở đầu — Từ task của dev đến báo cáo QA

**Lời dẫn**

Đúng 14 giờ, dev nhắn cho QA. “Build mới lên rồi. Phần lên lịch và chuyển trạng thái Broadcast Event vừa thay đổi. Trước 15 giờ 30, cho mình biết chỗ nào cần sửa nhé.”

*[Nghỉ 1 giây]*

QA mở task rồi gửi tài liệu cho Codex. Mình sẽ theo dõi task này từ lúc Codex đọc yêu cầu, tạo test case và chạy trên trình duyệt, đến lúc QA mở báo cáo để kiểm tra kết quả.

*Hình ảnh và nhịp dựng. Hiện tin nhắn và giữ mốc 15:30 trước khi mở task. Giữ cùng tên task trên cửa sổ Codex, workbook và báo cáo.*

## 01. Requirement Analysis

**Lời dẫn**

QA gửi cho Codex yêu cầu của task, tiêu chí chấp nhận, Figma, quy tắc nghiệp vụ, thông tin build và tài liệu liên quan. Codex đối chiếu với Spec Pack và bộ test case sẵn có của 360 Plus.

*[Nghỉ 1 giây]*

Yêu cầu lần này là kiểm tra một Broadcast Event đổi trạng thái thế nào. Bấm Save as Draft thì event ở trạng thái Draft. Xác nhận lịch gửi hợp lệ thì event chuyển sang Scheduled để chờ gửi.

*[Nghỉ 1 giây]*

Sau khi gửi thành công, event chuyển sang Active. Điều này áp dụng cả khi gửi theo lịch và khi dùng Send Now. Từ Active, bấm Complete và xác nhận thì event chuyển sang Completed.

*[Nghỉ 1 giây]*

Có thể hủy event đang Scheduled hoặc Active. Nếu đã hủy trước giờ gửi, event phải giữ trạng thái Canceled khi qua giờ gửi cũ.

*Hình ảnh và nhịp dựng. Đặt task, Figma và Spec Pack cạnh nhau. Mỗi lần lời dẫn nhắc đến trạng thái nào, hiện trạng thái đó trên sơ đồ Draft → Scheduled → Active → Completed. Hiện nhánh Send Now vào Active và hai nhánh Cancel đến Canceled. Sau khi hiện đủ sơ đồ, giữ hình 2 giây.*

## 02. Requirement Clarification

**Lời dẫn**

Có một điểm Codex cần làm rõ. Nếu đồng hồ đang là 14 giờ 00 phút 20 giây mà form chỉ hiển thị đến phút, chọn đúng 14 giờ thì hệ thống phải xử lý thế nào?

*[Nghỉ 1 giây]*

QA ghi câu hỏi đó để BA xác nhận. Bộ 120 case trong lượt chạy minh họa gồm những trường hợp đã có kỳ vọng rõ.

*Hình ảnh và nhịp dựng. Hiện đồng hồ 14:00:20 bên cạnh giá trị 14:00 trên form. Dừng 2 giây sau câu hỏi, rồi mới hiện nhãn “Chờ BA”.*

## 03. Test Coverage Analysis

**Lời dẫn**

Codex so yêu cầu với bộ case cũ. Case Draft kiểm tra lưu và mở lại. Case Scheduled kiểm tra trạng thái trước và sau giờ gửi. Với Active, Codex kiểm tra Complete và Cancel. Với Completed, Codex đối chiếu trạng thái trên danh sách với dòng Event Completed trong History.

*[Nghỉ 1 giây]*

Có một chỗ dễ bỏ sót. Case hủy lịch cũ dừng ngay khi thấy Canceled. Codex thêm một bước sau giờ gửi cũ. Mở đúng event theo ID, kiểm tra nó vẫn Canceled và xem History có phát sinh Event Sent hay không.

*[Nghỉ 1 giây]*

Bộ case cũng giữ các tình huống về ngày giờ và múi giờ, để QA biết đang so với giờ nào.

*Hình ảnh và nhịp dựng. Hiện workbook theo trạng thái. Tô sáng lần lượt hai mốc của case hủy lịch, ngay sau khi hủy và sau giờ gửi cũ.*

## 04. Test Case Generation

**Lời dẫn**

Codex dùng template của QA Team để viết case. Mỗi dòng có mã case, độ ưu tiên, điều kiện chạy, dữ liệu, các bước, kết quả mong đợi và nguồn của kỳ vọng.

*[Nghỉ 1 giây]*

Ví dụ này có 120 case. Hai mươi Critical. Ba mươi High. Ba mươi Medium. Và bốn mươi Low.

*[Nghỉ 1 giây]*

Một case Critical kiểm tra event đã hủy có bị gửi khi đến giờ cũ hay không. Một case khác theo dõi cùng một ID từ Draft đến Scheduled, Active rồi Completed.

*Hình ảnh và nhịp dựng. Hiện từng nhóm khi được đọc, cách nhau nửa giây. Giữ tổng 120 và bốn nhóm thêm 2 giây, rồi phóng vào Steps và Expected Result của một case.*

## 05. QA Review & Approval

**Lời dẫn**

QA xem lại phạm vi, dữ liệu, mức ưu tiên và kết quả mong đợi. QA xác nhận môi trường, tài khoản, múi giờ và phạm vi thông báo được phép trong demo.

*[Nghỉ 1 giây]*

QA duyệt cho Codex chạy từ Critical, rồi đến High, Medium và Low. Report sẽ dùng cùng mã case trong workbook để QA tìm lại được từng dòng.

*Hình ảnh và nhịp dựng. Hiện workbook được duyệt, rồi chuyển sang hàng đợi Critical → High → Medium → Low.*

## 06. AI Browser Control

**Lời dẫn**

Bây giờ nhìn sang trình duyệt. Codex mở 360 Plus, ghi nhận build và múi giờ, rồi mở Broadcast Events. Hai event mẫu dùng cùng mốc gửi là 14 giờ 30.

*[Nghỉ 1 giây]*

Với event thứ nhất, Codex bấm Save as Draft. Codex mở lại đúng ID và kiểm tra nhãn Draft.

*[Nghỉ 1 giây]*

Codex đặt lịch 14 giờ 30, xác nhận ở màn hình Review và kiểm tra nhãn Scheduled. Sau giờ gửi, Codex mở lại event. Hệ thống đã gửi thành công và trạng thái là Active.

*[Nghỉ 1 giây]*

Codex vào Details, chọn Complete Broadcast với No Follow-up. Rồi kiểm tra hai chỗ: nhãn Completed trên danh sách và dòng Event Completed trong History.

*[Nghỉ 1 giây]*

Với event thứ hai, Codex dùng Quick Actions để hủy trước 14 giờ 30. Trên danh sách, nhãn đã chuyển sang Canceled.

*[Nghỉ 1 giây]*

Qua giờ gửi cũ, Codex kiểm tra lại cùng ID. Theo yêu cầu, event phải còn Canceled. History cũng không được có lần gửi mới sau khi hủy.

*[Nghỉ 1 giây]*

Nhìn vào kết quả minh họa. Danh sách lại hiện Active. Trong History, Event Sent xuất hiện sau Event Canceled.

*[Nghỉ 1 giây]*

Codex đánh dấu Fail và lưu bằng chứng tại cả hai mốc. Xong Critical, Codex chạy tiếp High, Medium rồi Low.

*Hình ảnh và nhịp dựng. Chia màn hình. Bên trái là Codex với mã case và bước đang chạy. Bên phải là các thao tác của Codex trên giao diện 360 Plus. Giữ từng nhãn trạng thái trước khi chuyển cảnh. Cho thấy thao tác Cancel, dùng đồng hồ báo đoạn tua qua giờ gửi, rồi giữ cùng ID khi mở History. Dừng 2 giây ở Event Sent trước khi hiện Fail. Chạy thanh tiến độ qua 20/120, 50/120, 80/120 và 120/120. Gắn nhãn “Minh họa” nếu dùng giao diện dựng lại.*

## 07. Test Results & Evidence

**Lời dẫn**

Chạy xong, Codex trả file Excel Test Execution Report cho QA. Trong ví dụ này, đã chạy đủ 120 case. Kết quả là 114 Pass và 6 Fail.

*[Nghỉ 1 giây]*

QA có thể mở từng dòng để xem kết quả mong đợi, kết quả thực tế, build và bằng chứng. Nếu có case bị chặn hoặc chưa chạy, báo cáo sẽ ghi trạng thái và lý do ở dòng đó.

*Hình ảnh và nhịp dựng. Giữ tổng 120/120, 114 Pass và 6 Fail khoảng 2 giây. Hiện bảng theo nhóm để người xem tự đọc: Critical 18 Pass và 2 Fail. High 28 Pass và 2 Fail. Medium 29 Pass và 1 Fail. Low 39 Pass và 1 Fail. Gắn nhãn “Dữ liệu minh họa”. Lọc Status = Fail rồi mở bằng chứng của case hủy lịch.*

## 08. Bug Reporting & QA Verification

**Lời dẫn**

QA xem các case Critical trước. Với case hủy lịch, QA kiểm tra ID, build, múi giờ và giờ gửi cũ. Rồi mở History để đối chiếu thứ tự hai dòng.

*[Nghỉ 1 giây]*

QA chạy lại trên dữ liệu mẫu. Trong ví dụ này, QA xác nhận event vẫn bị gửi sau khi đã hủy.

*[Nghỉ 1 giây]*

Codex chuẩn bị bản nháp bug với các bước tái hiện, Expected, Actual và ảnh. QA kiểm tra ticket trùng rồi quyết định cách xử lý.

*Hình ảnh và nhịp dựng. Mở History cạnh requirement. Tô sáng Event Canceled trước, sau đó đến Event Sent. Giữ hai dòng cùng ID để người xem kịp so sánh.*

## 09. Retest & Regression

**Lời dẫn**

Trên build đã sửa, Codex lại hủy một event đang Scheduled. Sau giờ gửi cũ, event vẫn Canceled. History không có Event Sent sau lần hủy.

*[Nghỉ 1 giây]*

Codex chạy thêm một event còn lịch hợp lệ. Event được gửi và chuyển sang Active, rồi chuyển sang Completed khi xác nhận Complete Broadcast.

*[Nghỉ 1 giây]*

QA đối chiếu bằng chứng của hai build và xem kết quả retest trong report.

*Hình ảnh và nhịp dựng. Đặt hai ảnh History cạnh nhau và hiện rõ build. Giữ hình khoảng 2 giây trước khi mở các dòng retest và regression.*

Khi cần phản hồi nhanh về một build mới, QA có thể dùng Codex điều khiển trình duyệt trên máy để đi qua các luồng ưu tiên, kiểm tra giao diện và trải nghiệm người dùng, rồi ghi lại bằng chứng ở những bước cần xem kỹ.

*[Nghỉ 1 giây]*

Với regression, QA rà soát bộ 140 test case do AI soạn và dùng bộ case đã duyệt để xây dựng các bài test tự động bằng Playwright. Khi có build mới, team có thể chạy lại bộ test tự động để kiểm tra những chức năng đã hoạt động ổn định có bị ảnh hưởng bởi thay đổi mới hay không.

*Hình ảnh và nhịp dựng. Chuyển từ cảnh Codex kiểm tra flow trên trình duyệt sang workbook “140 test cases”. Sau bước QA review, hiện các bài test Playwright được chạy lại trên build mới.*

## 10. Test Summary & Knowledge Update

**Lời dẫn**

QA gửi dev kết quả đã xác minh, kèm ảnh đúng bước có vấn đề.

*[Nghỉ 1 giây]*

Workbook, report và các xác nhận được lưu vào knowledge 360 Plus. Lần sau sửa phần lên lịch, hoàn tất hay hủy event, team có thể mở lại bộ case và xem nguồn của từng kỳ vọng.

*Hình ảnh và nhịp dựng. Hiện lần lượt task, workbook, trình duyệt và report. Dùng một mã case để nối bốn màn hình.*

## Khép lại phần 1 — Chuyển sang cách viết test case

**Lời dẫn**

Ở phần vừa rồi, Codex chạy được từng case vì đã biết phải kiểm tra điều gì và kết quả nào là đúng.

*[Nghỉ 1 giây]*

Vậy nếu ngay từ đầu, yêu cầu chỉ ghi tên một nút mà chưa nói bấm xong thì chuyện gì xảy ra?

*Hình ảnh và nhịp dựng. Giữ câu hỏi trên màn hình 2 giây rồi chuyển sang Quick Actions.*

# Phần 2 — Xây dựng test case Broadcast Event với AI

## Mở đầu — QA đưa Spec Pack đã chốt vào ChatGPT

**Lời dẫn**

Ở phần một, Codex đã có workbook để chạy test. Giờ mình quay lại lúc QA chuẩn bị workbook đó.

*[Nghỉ 1 giây]*

Khi yêu cầu và thiết kế đã chốt, QA mở Project trong ChatGPT. Project này đã được cài sẵn quy tắc viết test case và mẫu workbook theo quy chuẩn của team.

*[Nghỉ 1 giây]*

QA đính kèm toàn bộ Spec Pack của chức năng cần kiểm tra. Trong đó có requirement, business logic và bản thiết kế Figma đã duyệt. Ví dụ lần này là Broadcast Event.

*[Nghỉ 1 giây]*

Sau đó, QA chỉ cần nhập một câu. “Viết test case cho Broadcast Event.”

*Hình ảnh và nhịp dựng. Hiện Project có sẵn quy tắc viết test case. Cho thấy QA đính kèm Spec Pack, rồi lần lượt làm nổi bật Requirement, Business Logic và Design. Giữ prompt trên màn hình 2 giây trước khi bấm gửi.*

## AI viết workbook trước

**Lời dẫn**

AI đọc Spec Pack và dùng quy tắc trong Project để viết bộ test case. Mỗi dòng trong workbook có mã case, dữ liệu, các bước, kết quả mong đợi và nguồn của kỳ vọng.

*[Nghỉ 1 giây]*

Khi viết xong, AI trả workbook cho QA. Nếu có điểm cần xác nhận, câu hỏi sẽ đi kèm workbook ở bước này.

*Hình ảnh và nhịp dựng. Từ tin nhắn của QA, chuyển sang phản hồi có file Excel. Mở workbook và phóng lần lượt vào Steps, Expected Result và nguồn. Giữ hình thêm 2 giây để người xem đọc một dòng.*

## Trường hợp 1 — Tài liệu rõ, QA nhận workbook để dùng

**Lời dẫn**

Ví dụ, Spec Pack ghi rõ điều gì xảy ra khi tắt hết các kênh gửi của Broadcast Event. Form phải hiện cảnh báo “Enable at least one delivery channel.”, khóa nút Next và giữ người dùng ở bước Details, kể cả khi họ bấm vào tab của bước sau.

*[Nghỉ 1 giây]*

AI đưa cả ba điểm vào workbook. Case có thêm bước bật lại một kênh, chẳng hạn Email. Khi các trường bắt buộc đã hợp lệ, cảnh báo biến mất và Next hoạt động trở lại.

*[Nghỉ 1 giây]*

Trong lượt này, mọi logic trong Spec Pack đều đủ rõ. AI trả file Excel, không đặt thêm câu hỏi. QA có thể mở workbook và dùng bộ case cho chức năng vừa yêu cầu.

*Hình ảnh và nhịp dựng. Đặt đoạn Spec Pack cạnh dòng test case tương ứng. Tô sáng lần lượt cảnh báo, Next và tab của bước sau. Sau đó hiện thao tác bật lại Email, rồi chuyển sang màn hình QA mở workbook.*

## Trường hợp 2 — AI trả workbook rồi hỏi về logic cần xác nhận

**Lời dẫn**

Giờ lấy một ví dụ khác. Hai tài liệu trong Spec Pack đều đã chốt, nhưng mô tả khác nhau về Make a Copy. Giả sử requirement nói bản Draft được tạo ngay khi bấm Make a Copy. Luồng thiết kế lại ghi bản Draft chỉ được tạo sau khi bấm Save as Draft.

*[Nghỉ 1 giây]*

AI vẫn tạo workbook trước. Những bước đã rõ được viết đầy đủ. Riêng dòng kiểm tra thời điểm tạo bản sao, AI đánh dấu “Cần xác nhận” ở cột Expected Result.

*[Nghỉ 1 giây]*

Sau khi gửi workbook, AI chỉ ra hai đoạn đang mâu thuẫn và hỏi: “Ngay sau khi bấm Make a Copy, trước khi bấm Save as Draft, bản sao đã có ID riêng trong danh sách chưa?”

*[Nghỉ 1 giây]*

Trong ví dụ này, QA xác nhận với BA rằng bản Draft được tạo ngay và có ID riêng. QA đưa câu trả lời vào Project. AI cập nhật đúng dòng test case đó, kèm nguồn xác nhận. QA có thể mở tab danh sách trước khi bấm lưu để kiểm tra bản sao.

*Hình ảnh và nhịp dựng. Hiện file Excel trong phản hồi trước. Giữ 1 giây rồi mới hiện câu hỏi và hai đoạn tài liệu được trích. Tô sáng ô Expected Result đang chờ xác nhận. Sau câu trả lời của QA, cập nhật ô đó và làm nổi bật ID gốc cùng ID bản sao trong cảnh minh họa.*

## Team QA review lần cuối và bàn giao cho team Automation

**Lời dẫn**

Khi bộ test case đã hoàn chỉnh, team QA review lại workbook một lần nữa. Team đối chiếu phạm vi với Spec Pack, rồi kiểm tra dữ liệu, các bước và kết quả mong đợi của từng case.

*[Nghỉ 1 giây]*

Sau khi duyệt, team QA bàn giao workbook cùng Spec Pack cho team Automation. Team Automation dựa vào các bước và kết quả mong đợi trong workbook để viết test tự động bằng Playwright.

*Hình ảnh và nhịp dựng. Mở lại workbook hoàn chỉnh. Tô sáng lần lượt mã case, Steps và Expected Result khi QA review. Dừng 1 giây ở workbook đã duyệt, rồi chuyển sang cảnh team Automation mở cùng mã case cạnh file test Playwright.*

## Lời kết — Từ Spec Pack đến workbook

**Lời dẫn**

QA bắt đầu bằng Spec Pack đã chốt và một prompt ngắn trong Project. AI trả workbook trước. Nếu tài liệu đã đủ rõ, QA dùng workbook ngay. Nếu còn điểm mâu thuẫn hoặc cần làm rõ, QA nhận đúng câu hỏi để hoàn thiện các case liên quan.

*Hình ảnh và nhịp dựng. Hiện Spec Pack, prompt và workbook theo thứ tự. Từ workbook, lần lượt minh họa hai kết quả, “QA dùng workbook” và “QA trả lời câu hỏi → AI cập nhật case”. Giữ màn hình cuối 2 giây.*
