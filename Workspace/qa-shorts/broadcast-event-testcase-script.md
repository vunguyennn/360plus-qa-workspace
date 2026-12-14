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

## Mở đầu — Bấm Make a Copy thì chuyện gì xảy ra?

**Lời dẫn**

Vẫn là Broadcast Event. Task mới ghi một dòng: “Copy a Broadcast”. Trong Quick Actions, nút đó có tên Make a Copy.

*[Nghỉ 1 giây]*

Giả sử bạn mở event “Diễn tập ca sáng” và bấm nút này.

*[Nghỉ 1 giây]*

Bản Draft mới đã được tạo ngay lúc bấm? Hay hệ thống mới mở form, rồi chờ bạn bấm Save as Draft?

*Hình ảnh và nhịp dựng. Hiện cú bấm Make a Copy và giữ nguyên khung form. Đặt hai khả năng cạnh nhau. Dừng 2 giây sau câu hỏi và chuyển sang workbook khi chưa hiện câu trả lời.*

## Đối chiếu Spec Pack với bộ case hiện có

**Lời dẫn**

QA mở Project trong ChatGPT. Trong đó có quy chuẩn viết test case của team, Spec Pack của Broadcast Event và các case cũ.

*[Nghỉ 1 giây]*

Case cũ kiểm tra một việc: bấm Make a Copy thì form chỉnh sửa mở ra.

*[Nghỉ 1 giây]*

Nhìn thấy form rồi. Bây giờ cần kiểm tra thêm một việc: trước khi bấm Save as Draft, danh sách đã có một bản Draft mới với ID riêng chưa? AI giữ bước kiểm tra form và ghi câu hỏi còn thiếu để QA làm rõ.

*Hình ảnh và nhịp dựng. Hiện dòng case cũ. Tô sáng “Form chỉnh sửa mở”, rồi chuyển xuống ô Expected Result của bước kiểm tra bản ghi mới. Dừng 1 giây ở ô đang chờ xác nhận.*

## Làm rõ kỳ vọng với BA

**Lời dẫn**

AI soạn trước các bước. Ghi ID và trạng thái của event gốc. Bấm Make a Copy một lần. Dừng trước Save as Draft.

*[Nghỉ 1 giây]*

QA hỏi BA: “Ngay lúc đó, bản sao đã có ID riêng chưa? Nếu có, nó ở trạng thái nào và form nào sẽ mở?”

*[Nghỉ 1 giây]*

Trong tình huống minh họa này, BA xác nhận: bản Draft mới được tạo ngay, có ID riêng và mở ở bước Details. Event gốc giữ nguyên.

*[Nghỉ 1 giây]*

QA lưu câu trả lời làm căn cứ cho test case. Nếu còn câu hỏi về những trường nào được sao chép, QA ghi riêng để xác nhận sau.

*Hình ảnh và nhịp dựng. Hiện câu hỏi, dừng 2 giây rồi mới hiện câu trả lời với nhãn “Xác nhận minh họa”. Lần lượt hiện “Draft mới”, “ID riêng” và “Details”.*

## Hoàn thiện test case và bàn giao

**Lời dẫn**

QA viết hai case riêng. Case đầu kiểm tra bản sao. Sau một lần bấm Make a Copy, form Details mở ra. Trước khi bấm Save as Draft, mở danh sách ở tab khác và kiểm tra có đúng một Draft mới với ID riêng.

*[Nghỉ 1 giây]*

Nếu hai event trùng tiêu đề, dùng ID để phân biệt. Có thể tải lại danh sách ở tab kiểm tra để xác nhận bản Draft đã được lưu. Ảnh bằng chứng cần thể hiện ID mới và mốc trước bước Save as Draft.

*[Nghỉ 1 giây]*

Case thứ hai kiểm tra bản gốc. Mở lại bằng ID ban đầu, rồi so tiêu đề và trạng thái với dữ liệu đã ghi trước khi sao chép. Mỗi case dùng một event mẫu riêng.

*[Nghỉ 1 giây]*

Giả sử QA chỉ tìm thấy bản Draft sau khi bấm Save as Draft. Kết quả mong đợi là bản sao đã tồn tại ngay sau Make a Copy. Kết quả thực tế là nó chỉ xuất hiện sau bước lưu. QA lưu ảnh ở cả hai mốc để người review đối chiếu.

*[Nghỉ 1 giây]*

Trước khi bàn giao cho team automation, QA kiểm tra lại dữ liệu, điểm dừng của từng bước, kết quả mong đợi và nguồn xác nhận của BA.

*Hình ảnh và nhịp dựng. Chia đôi trình duyệt. Một bên giữ form Details trước bước lưu, bên kia mở danh sách và làm nổi bật hai ID. Giữ hình 2 giây trước khi hiện hai dòng test case. Trong cảnh Fail minh họa, hiện Expected trước, nghỉ 1 giây rồi mới hiện Actual.*

## Ví dụ 2 — Tắt hết kênh gửi thì có đi tiếp được không?

**Lời dẫn**

Giờ thử một tình huống khác. Bạn đang tạo Broadcast Event và đã điền đủ thông tin bắt buộc. Trong mục Send alerts via, bạn tắt hết các kênh gửi.

*[Nghỉ 1 giây]*

Theo bạn, lúc này form chỉ cần hiện cảnh báo, hay còn phải chặn không cho sang bước tiếp theo?

*[Nghỉ 1 giây]*

AI tra Spec Pack. Quy tắc yêu cầu hiện dòng “Enable at least one delivery channel.” ngay dưới nhóm kênh gửi. Nút Next phải bị vô hiệu hóa. Nếu người dùng bấm thẳng vào tab của bước sau, form vẫn phải ở Details.

*[Nghỉ 1 giây]*

AI viết case để kiểm tra lần lượt ba điểm đó. Sau đó, bật lại một kênh, chẳng hạn Email. Khi các trường bắt buộc đều hợp lệ, cảnh báo phải biến mất và nút Next phải dùng được trở lại.

*[Nghỉ 1 giây]*

Ví dụ, nếu cảnh báo hiện đúng mà bấm tab vẫn sang được bước tiếp theo, QA ghi Fail ở bước kiểm tra tab. Báo cáo sẽ cho thấy chính xác người dùng đã đi tiếp bằng cách nào.

*Hình ảnh và nhịp dựng. Cho thấy các kênh lần lượt tắt, rồi dừng 2 giây ở câu hỏi trước khi hiện cảnh báo. Trong cảnh kết quả mong đợi, phóng vào cảnh báo, nút Next và tab bước sau theo từng nhịp. Sau đó bật lại Email và giữ hình để người xem thấy nút Next hoạt động trở lại. Chiếu tình huống bấm tab vượt qua ở một khung riêng có nhãn “Fail minh họa”.*

## Lời kết — Từ yêu cầu đến bằng chứng

**Lời dẫn**

Phần một cho thấy Codex chạy test trên trình duyệt và đưa kết quả về cho QA kiểm tra.

*[Nghỉ 1 giây]*

Ở phần hai, case Make a Copy kiểm tra thời điểm tạo bản sao. Case kênh gửi kiểm tra form báo lỗi và chặn đi tiếp thế nào. Cả hai đều ghi rõ phải quan sát gì, ở bước nào và dùng bằng chứng nào để kết luận.

*[Nghỉ 1 giây]*

Khi yêu cầu thay đổi ở release sau, team có thể mở lại workbook, xem nguồn của kỳ vọng và chọn case cần chạy lại.

*Hình ảnh và nhịp dựng. Hiện cạnh nhau report của phần một và workbook có hai ví dụ Make a Copy và kênh gửi. Giữ dòng “Yêu cầu → Expected Result → Actual Result → Kết luận QA” trong 2 giây sau câu cuối.*
