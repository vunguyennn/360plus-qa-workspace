# Kịch bản video — Xác minh build Broadcast Event và xây dựng Test Case

Một clip gồm hai phần theo thứ tự trình chiếu. Hội thoại, dữ liệu và kết quả build trong các tình huống là minh họa. Các dòng *Hình ảnh* và *Nhịp dựng* dành cho người dựng.

# Phần 1 — QA xác minh build Broadcast Event với Codex

## Mở đầu — Build mới vừa lên QA

**Lời dẫn**

Đúng 14 giờ, QA nhận được tin nhắn từ dev. “Build mới lên QA rồi. Phần Schedule for Later của Broadcast Event thay đổi. Trước 15 giờ 30, cho mình biết chỗ nào cần sửa tiếp nhé.”

Còn một tiếng rưỡi để phản hồi. QA cần đủ bằng chứng để chỉ ra bước nào hoạt động đúng, bước nào dev cần xem lại. Mình sẽ theo dõi task này qua 10 bước, từ lúc đọc yêu cầu đến lúc QA xác nhận bản sửa.

QA mở task. Trên màn hình có hai lựa chọn khá quen: Schedule for Later và Save as Draft. Chỉ nhìn hai nút này, bạn thử đoán xem. Nếu chưa có giờ gửi, bấm lưu nháp được thì đó có phải là lỗi không? Còn nếu đã 14 giờ mà form vẫn nhận 13 giờ 30, bạn cần nhìn thấy gì để kết luận build có vấn đề?

QA cần kiểm tra ba việc trước hạn phản hồi. Người dùng còn chọn được giờ gửi hợp lệ không? Giao diện có báo lỗi khi nhập giờ đã qua không? Và người đang soạn dở event còn lưu nháp được không?

QA giao cho Codex một việc cụ thể. Đọc yêu cầu, chuẩn bị bộ case cho build này, chạy nhóm ưu tiên và đưa về một báo cáo để QA xác minh.

*Hình ảnh — Mở bằng tin nhắn của dev trên màn hình laptop. Hiện mốc phản hồi 15:30, rồi chuyển sang User Story “Broadcast Event · Schedule for Later” và thẻ “Phần 1 · Xác minh build với Codex”.*

*Nhịp dựng — Dừng một nhịp sau câu hỏi về lưu nháp. Giữ cả hai nút trên màn hình để người xem tự chọn câu trả lời.*

## 01. Requirement Analysis

**Lời dẫn**

QA đưa cho Codex User Story, tiêu chí chấp nhận, mockup, business rules và tài liệu liên quan. Trong ví dụ Broadcast Event, người dùng chọn Schedule for Later để đặt giờ gửi. Thời điểm lên lịch phải nằm trong tương lai. Nếu nhập giờ đã qua, giao diện phải hiện lỗi. Codex đối chiếu thêm múi giờ trong User Profile và quy tắc Save as Draft để biết mỗi kỳ vọng lấy từ đâu.

Codex đọc tới chữ “tương lai” và ghi thêm một điều người chạy cần biết. Tương lai tính theo đồng hồ nào? Nếu nhìn giờ trên máy rồi nhập vào form mà tài khoản QA đang ở múi giờ khác, một giá trị trông như đã qua có thể vẫn hợp lệ với tài khoản đó. QA yêu cầu ghi cả giờ tham chiếu và múi giờ vào case. Khi QA xem lại, họ sẽ dùng được đúng mốc so sánh.

*Hình ảnh — Tô sáng Schedule for Later, quy tắc thời điểm phải ở tương lai và múi giờ của người dùng. Nối trường ngày giờ trên mockup với dòng tiêu chí chấp nhận tương ứng.*

## 02. Requirement Clarification

**Lời dẫn**

Codex rà những chỗ còn thiếu hoặc mô tả chưa khớp giữa các nguồn. Nếu hai tài liệu đưa ra hai cách xử lý khác nhau, Codex dẫn cả hai đoạn vào câu hỏi để BA xác nhận quy tắc áp dụng. Chẳng hạn, tài liệu nói giờ gửi phải ở tương lai, còn ranh giới ngay sát giờ hiện tại chưa được mô tả đủ để viết kỳ vọng cụ thể. QA nhờ BA làm rõ cách xử lý khi người dùng chọn đúng phút hiện tại. Trong lúc chờ, Codex chuẩn bị các case có kỳ vọng rõ bằng cách chọn giờ cách xa mốc hiện tại.

Giả sử form hiển thị 14 giờ nhưng đồng hồ đã là 14 giờ 00 phút 20 giây. Nếu người dùng chọn đúng 14 giờ, giao diện phải xử lý theo phút hiển thị hay theo thời điểm thực? QA để câu hỏi đó trong task để BA trả lời. Còn với 13 giờ 30 và 14 giờ 30, khoảng cách đủ lớn để kiểm tra hai phía của mốc hiện tại ngay trong lượt chạy này.

*Hình ảnh — Đưa trường hợp “đúng phút hiện tại” vào mục chờ BA. Giữ hai trường hợp giờ đã qua và giờ tương lai trong nhóm cần chạy.*

## 03. Test Coverage Analysis

**Lời dẫn**

Codex đối chiếu yêu cầu với bộ case Broadcast Event hiện có. QA ưu tiên kiểm tra giờ đã qua và giờ hợp lệ trong tương lai. Cùng biểu mẫu đó có Save as Draft, nên QA chọn thêm một case regression để xác nhận vẫn lưu nháp được khi chưa nhập ngày giờ. Nhóm này cho phép QA phản hồi sớm về phần thay đổi của build.

Trong workbook minh họa, case giờ đã qua chỉ kiểm kết quả ở cuối luồng. Codex đánh dấu một điểm còn thiếu trong coverage. Sau khi nhập giờ đã qua, thông báo có xuất hiện ngay tại trường ngày giờ không? QA đưa điểm kiểm tra này vào nhóm ưu tiên vì đó là hành vi người dùng cần thấy trên build mới.

QA giải thích vì sao cần cả ba case. Nếu form nhận giờ đã qua mà không báo lỗi, người dùng thiếu phản hồi tại bước nhập. Nếu form báo lỗi cả với giờ hợp lệ, người dùng có thể bị chặn ngay ở luồng chính. Còn nếu quy tắc mới vô tình áp dụng cả cho bản nháp, người dùng đang soạn dở có thể mất cách lưu công việc để quay lại sau.

*Hình ảnh — Hiện ba case ưu tiên gồm giờ đã qua, giờ tương lai và lưu nháp chưa có ngày giờ. Đánh dấu trường hợp sát giờ hiện tại là “Chờ BA”.*

## 04. Test Case Generation

**Lời dẫn**

Codex dùng template và quy chuẩn chung của QA Team để soạn bộ case cho lần xác minh. Mỗi case ghi điều kiện đầu vào, dữ liệu, bước thao tác, kết quả mong đợi và nguồn của kỳ vọng. Ví dụ, nếu đồng hồ QA đang là 14 giờ theo múi giờ của tài khoản, case giờ đã qua nhập 13 giờ 30 và chờ thấy lỗi “Scheduled date and time must be in the future”. Case giờ hợp lệ nhập 14 giờ 30 và kiểm tra giao diện chấp nhận giá trị. Case lưu nháp chọn Schedule for Later, để trống giờ, bấm Save as Draft rồi mở lại để kiểm tra bản nháp.

Khi nhìn qua workbook, QA thấy mỗi case có một điểm kết luận riêng. Với giờ đã qua, nhìn vào thông báo ngay tại trường ngày giờ. Với giờ tương lai, xác nhận form chấp nhận giá trị. Với lưu nháp, tìm lại đúng event và mở nó ra. Cùng một form, nhưng QA sẽ cần ba loại kết quả để trả lời ba câu hỏi khác nhau.

*Hình ảnh — Đặt mốc giờ hiện tại 14:00 cạnh hai giá trị test 13:30 và 14:30. Hiện bước mở lại của case lưu nháp.*

## 05. QA Review & Approval

**Lời dẫn**

QA rà nhanh nhóm ưu tiên theo bốn mục. Phạm vi kiểm thử, các bước, dữ liệu test và kết quả mong đợi. Đồng hồ tham chiếu và múi giờ có khớp tài khoản test không? Dữ liệu Broadcast Event nào dùng cho mỗi case? Bằng chứng cần chụp ở bước nào? QA duyệt phạm vi kiểm tra xác thực ngày giờ và lưu nháp trên môi trường QA. Case giờ tương lai dừng ở bước xác thực giá trị trên form.

Trước khi chạy, QA chốt với Codex. “Báo cáo giúp mình giờ trên form, giờ tham chiếu và kết quả trong cùng một dòng. Nếu thấy sai, cho mình ảnh tại đúng bước đó.” Đến lúc nhận báo cáo, QA có thể mở thẳng bằng chứng và kiểm tra lại tình huống.

*Hình ảnh — QA duyệt nhóm case và xác nhận múi giờ tham chiếu. Hiện điểm dừng của case giờ tương lai.*

## 06. AI Browser Control

**Lời dẫn**

Codex mở môi trường QA bằng Browser Control, ghi nhận Build A, giờ hiện tại và múi giờ của tài khoản. Trên Broadcast Event mẫu, Codex chọn Schedule for Later và nhập 13 giờ 30 khi đồng hồ đang là 14 giờ.

Nhìn vào vùng ngay bên dưới ô giờ gửi. Theo yêu cầu, đây là lúc phải thấy thông báo “Scheduled date and time must be in the future”. Codex hoàn tất bước nhập. Ô giờ vẫn giữ 13 giờ 30. Vùng báo lỗi trống.

Codex ghi lại chính xác điều vừa quan sát được. “Form nhận 13 giờ 30 và không hiển thị lỗi tại bước nhập.” Kết quả này giúp QA khoanh đúng chỗ cần kiểm tra. Case kiểm tra giờ trên form dừng ở đây, trước bước xác nhận lên lịch.

Ở case tiếp theo, Codex nhập 14 giờ 30. Form chấp nhận giờ tương lai. Với case lưu nháp, Codex để trống ngày giờ, bấm Save as Draft rồi mở lại được event ở trạng thái Draft. Tới đây, báo cáo có một điểm không khớp kỳ vọng và hai kết quả cần được đọc theo đúng phạm vi của từng case.

*Hình ảnh — Đặt đồng hồ lúc chạy và trường Schedule cạnh nhau. Giữ khung ở vị trí dự kiến hiển thị thông báo lỗi.*

*Nhịp dựng — Sau khi chọn 13:30, giữ khu vực báo lỗi trong khoảng hai giây rồi mới hiện Actual. Dùng nhãn “Build A · Minh họa”.*

## 07. Test Results & Evidence

**Lời dẫn**

Codex ghi từng kết quả theo build. Case giờ đã qua là Fail vì không có thông báo lỗi. Case giờ tương lai là Pass trong phạm vi xác thực trên form. Case lưu nháp là Pass vì mở lại được đúng bản nháp. Với case bị chặn do thiếu điều kiện chạy, báo cáo ghi Blocked và nêu lý do. Case sát giờ hiện tại vẫn chờ BA.

Khi mở báo cáo, QA thấy ngay dòng cần xem trước. Trên cùng một dòng có Expected, Actual, giờ tham chiếu, múi giờ, build và ảnh tại bước nhập. QA ưu tiên xác minh dòng đó. Kết quả Fail đã có bằng chứng, còn kết luận về bug sẽ đến sau khi QA kiểm tra.

*Hình ảnh — Mở báo cáo Build A. Hiện một Fail, hai Pass và một mục “Chờ BA”. Mở ảnh bằng chứng ngay từ dòng Fail.*

## 08. Bug Reporting & QA Verification

**Lời dẫn**

Codex đưa các điểm bất thường vào phần cần QA xác minh và soạn nháp Bug Report khi có đủ bước tái hiện. Bản nháp ghi build, múi giờ, bước nhập, thông báo mong đợi, kết quả thực tế và ảnh tại thời điểm chạy. QA chọn từng phát hiện, kiểm tra điều kiện chạy và đối chiếu với yêu cầu.

Với phát hiện về giờ đã qua, QA kiểm tra múi giờ, nhập lại một thời điểm trong quá khứ và đối chiếu với quy tắc xác thực. Nếu vẫn thiếu thông báo lỗi, QA xác nhận bug và kiểm tra ticket trùng.

Trong lần xác minh minh họa, QA nhập lại giờ đã qua và vẫn không thấy lỗi. Kết luận đầu tiên đã rõ. Build A thiếu thông báo xác thực ở bước nhập giờ.

Còn câu hỏi lúc đầu video thì sao? Form cho lưu bản nháp khi chưa nhập ngày giờ. Nhìn nhanh, hai tình huống đều liên quan đến một trường ngày giờ chưa đạt điều kiện để lên lịch. QA mở quy tắc Save as Draft và chỉ ra sự khác nhau giữa hai thao tác. Lên lịch cần một thời điểm hợp lệ. Lưu nháp cho phép người dùng giữ nội dung đang làm dở. Vì vậy, dòng “Lưu nháp chưa có giờ gửi” được xác nhận là hành vi đúng.

Trong phản hồi cho dev, QA nêu đúng lỗi cần xem. “Build A thiếu thông báo khi nhập giờ đã qua. Mình đã đính kèm bước tái hiện và ảnh. Luồng lưu nháp vẫn hoạt động theo yêu cầu.” Dev có thể bắt đầu từ đúng vị trí trên form.

*Hình ảnh — Đặt hai phát hiện cạnh nhau. “Giờ đã qua không báo lỗi” đi tới “QA xác nhận bug”. “Lưu nháp chưa có giờ gửi” đi tới “Đúng theo quy tắc”.*

*Nhịp dựng — Hiện kết luận của dòng giờ đã qua trước. Dừng một nhịp trước khi mở quy tắc Save as Draft để trả lời câu hỏi ở đoạn mở.*

## 09. Retest & Regression

**Lời dẫn**

Khi dev gửi bản sửa, Codex ghi nhận build mới và chọn một thời điểm đã qua so với giờ chạy retest. Lần này, giao diện hiện đúng thông báo lỗi. Codex kiểm tra thêm thời điểm hợp lệ trong tương lai và lưu nháp chưa có giờ gửi. QA xem bằng chứng của từng case rồi cập nhật kết quả retest và regression.

Đây là lúc QA đặt hai ảnh cạnh nhau. Trên Build A, vùng dưới ô giờ gửi trống. Trên Build B, thông báo lỗi xuất hiện tại đúng bước. QA mở thêm hai dòng regression để xác nhận form vẫn nhận giờ tương lai và bản nháp chưa có giờ gửi vẫn mở lại được. Mỗi kết luận đều có bằng chứng của đúng build.

*Hình ảnh — So sánh trường giờ gửi giữa hai build. Hiện kết quả retest và hai case regression ở các dòng riêng.*

## 10. Test Summary & Knowledge Update

**Lời dẫn**

QA dùng báo cáo để phản hồi task trong ngày. Báo cáo nêu build đã kiểm tra, nhóm case đã chạy, phát hiện đã được QA xác minh và các mục còn chờ. Khi có build sửa, QA bổ sung kết quả retest bên cạnh lần chạy ban đầu. Bộ case, nguồn xác nhận, ticket và bằng chứng được lưu lại để lần sau team có thể bắt đầu từ những gì đã biết.

Nhìn lại báo cáo, người đọc có thể theo dõi từng mốc. Trên Build A, QA xác nhận thiếu thông báo khi nhập giờ đã qua. Trên Build B, QA xác nhận thông báo đã hiện và hai luồng liên quan vẫn qua kiểm tra. QA cập nhật case giờ đã qua trong workbook với điểm kiểm tra thông báo ngay tại bước nhập. Câu hỏi về đúng phút hiện tại vẫn dành cho BA. Khi có câu trả lời, team cập nhật kỳ vọng vào case ranh giới. Khi release tiếp theo thay đổi form Schedule, QA có thể lấy bộ case này ra chạy lại.

*Hình ảnh — Một bản tóm tắt theo build có phạm vi đã kiểm tra, kết luận của QA và các mục cần theo dõi.*

## Khép lại phần 1 — Từ kết quả build đến chất lượng test case

**Lời dẫn**

Quay lại tin nhắn của dev lúc 14 giờ. Đến giờ phản hồi, QA có thể chỉ đúng chỗ cần sửa, gửi kèm ảnh và nói rõ phạm vi đã kiểm. Khi xem lại báo cáo, cả team biết Build A thiếu thông báo tại bước nhập giờ đã qua, Build B đã hiện đúng thông báo, còn trường hợp sát giờ hiện tại vẫn chờ BA.

Ở lần chạy này, Codex có thể đối chiếu kết quả vì từng case đã ghi rõ cần kiểm tra ở đâu và hành vi mong đợi là gì. Vậy lúc mới viết case, nếu tài liệu chưa nói rõ hành vi cần kiểm tra thì sao?

Mình chuyển sang một ví dụ trong Alert Center. Tài liệu nói nút Hủy đóng hộp thoại, nhưng còn một câu hỏi về dữ liệu. Hãy xem QA biến câu hỏi đó thành một test case có thể chạy và kiểm chứng như thế nào.

*Hình ảnh — Từ báo cáo Broadcast Event, phóng vào cột Expected Result. Chuyển sang workbook Alert Center và hiện thẻ “Phần 2 · Xây dựng test case với AI”.*

# Phần 2 — Xây dựng test case với AI

*Phát lời và hình của video Test Case gốc sau đoạn nối. Toàn bộ 17 đoạn lời gốc được chép dưới đây để review.*

## Mở đầu — Bấm Hủy rồi, dữ liệu đâu?

Bạn vừa sửa một trường trong Alert Center, rồi bấm Hủy trước khi lưu. Nếu mở lại, bạn sẽ thấy giá trị cũ hay giá trị vừa nhập?

Câu hỏi nghe đơn giản. Nhưng nếu yêu cầu chỉ nói “có nút Hủy”, QA vẫn chưa biết phải kiểm tra điều gì sau khi bấm.

Khi hệ thống 360 Plus có thêm tính năng, những khoảng trống như vậy rất dễ bị bỏ qua. QA cần biết test case nào đã có, case nào cần sửa, và tình huống nào chưa được kiểm tra.

## Đối chiếu Spec Pack với bộ case hiện có

Để bắt đầu, QA tạo một Project trong ChatGPT và gắn quy chuẩn viết test case của team. Sau đó, QA đưa vào Spec Pack của Alert Center cùng các test case hiện có.

AI đối chiếu hai nguồn để đề xuất case nên giữ, case cần cập nhật và case còn thiếu. Với mỗi kết quả mong đợi, AI ghi rõ yêu cầu hoặc quy tắc làm căn cứ.

Ví dụ, một case cũ đã kiểm tra nút Hủy đóng hộp thoại. Khi đối chiếu các bước, AI thấy case dừng ở đó. QA vẫn cần kiểm tra giá trị sau khi mở lại.

## Làm rõ kỳ vọng với BA

Quay lại nút Hủy. AI có thể viết sẵn các bước: mở một mục có dữ liệu, sửa một trường, bấm Hủy rồi mở lại mục đó.

Đến phần kết quả mong đợi, nếu tài liệu chưa nói dữ liệu có được giữ hay không, AI ghi lại câu hỏi để QA xác nhận với BA.

Câu hỏi cần chỉ rõ người dùng đã sửa dữ liệu, chưa bấm Lưu và sẽ mở lại đúng mục vừa sửa. Như vậy, BA có thể trả lời cho đúng tình huống.

QA hỏi cụ thể: “Sau khi bấm Hủy rồi mở lại mục, trường vừa sửa phải hiện giá trị nào?” Giả sử BA xác nhận rằng thay đổi chưa lưu sẽ bị bỏ và giá trị cũ vẫn còn.

## Hoàn thiện test case và bàn giao

Lúc đó, QA mới ghi kết quả mong đợi vào test case. Ví dụ, đổi “Ca sáng” thành “Ca chiều”, bấm Hủy rồi mở lại. Trường đó phải vẫn hiển thị “Ca sáng”.

Khi chạy case, QA kiểm tra giá trị ban đầu là “Ca sáng” và trường đã hiện “Ca chiều” trước khi bấm Hủy. Hai bước này giúp xác nhận thao tác sửa đã diễn ra.

QA lưu kèm nguồn xác nhận của BA và rà thêm một tình huống để đối chiếu: nếu bấm Lưu, cần kiểm tra gì khi mở lại? Kết quả của trường hợp này cũng phải có căn cứ riêng.

QA viết Hủy và Lưu thành hai case riêng, mỗi case bắt đầu từ dữ liệu đã chuẩn bị. Khi một case thất bại, team biết chính xác thao tác nào cho kết quả sai.

Trước khi bàn giao cho team automation, QA kiểm tra lại dữ liệu đầu vào, các bước và kết quả mong đợi. Người nhận cần biết bắt đầu ở đâu và nhìn vào đâu để kết luận case đạt hay không.

Với case Hủy, điểm kiểm tra cuối là giá trị của trường sau khi mở lại. Nếu thấy “Ca chiều”, team ghi rõ giá trị thực tế và đính kèm ảnh tại bước đó.

AI giúp QA soạn nhanh hơn và chỉ ra chỗ còn thiếu. BA xác nhận hành vi mong đợi, còn QA biến câu trả lời đó thành một test case có thể chạy và kiểm chứng.

## Lời kết — Từ yêu cầu đến bằng chứng

**Lời dẫn**

Với Broadcast Event, QA phản hồi build bằng kết quả có bằng chứng. Với Alert Center, QA tạo được một test case mà người khác có thể chạy lại. Khi yêu cầu thay đổi ở release sau, team có thể mở lại case, xem nguồn của kỳ vọng và biết chính xác cần xác minh điều gì trên build mới.

*Hình ảnh — Hiện cạnh nhau báo cáo Broadcast Event và test case Alert Center. Làm nổi bật đường đi “Yêu cầu → Expected Result → Actual Result → Kết luận QA”.*
