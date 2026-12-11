# 360 Plus QA — Từ yêu cầu đến kết quả kiểm thử

**Kịch bản video Test Case · 7–9 phút dự kiến**

Ví dụ, câu trả lời của BA và kết quả kiểm thử trong video là tình huống minh họa. Gắn nhãn “Tình huống minh họa” trên màn hình demo.

## Mở đầu

**Lời dẫn**

Bạn mở một bản ghi trong Alert Center. Tên đang là “Ca sáng”. Bạn đổi thành “Ca chiều”, bấm Hủy rồi mở lại bản ghi. Theo bạn, tên sẽ là “Ca sáng” hay “Ca chiều”?

Giả sử tài liệu chỉ nói rằng nút Hủy sẽ đóng hộp thoại. Nếu test case cũng dừng ở bước hộp thoại đóng, case đó có thể Pass ngay cả khi tên đã bị đổi. Muốn xác định chuyện gì xảy ra với dữ liệu, QA cần một kỳ vọng đã được xác nhận và một bước kiểm tra sau khi mở lại.

Trong video này, mình sẽ theo dõi case Hủy từ lúc đọc yêu cầu, qua lúc Codex chạy trên môi trường QA, đến khi team xác nhận bản sửa và lưu kết quả cho release tiếp theo.

*Hình ảnh — Dừng một nhịp sau khi bấm Hủy. Khi mở lại, che tên bản ghi và hiện hai lựa chọn “Ca sáng” và “Ca chiều”.*

## 01. Requirement Analysis

**Lời dẫn**

QA bắt đầu từ Spec Pack trong Project ChatGPT. AI đọc User Story để hiểu người dùng cần làm gì, đọc tiêu chí chấp nhận để xác định hành vi cần kiểm tra, rồi xem mockup để biết thao tác diễn ra ở đâu. AI cũng đối chiếu quy tắc nghiệp vụ và tài liệu liên quan, chẳng hạn quy tắc lưu thay đổi hoặc quyền chỉnh sửa.

Trong ví dụ này, AI tìm được yêu cầu nút Hủy đóng hộp thoại. Mockup cho thấy vị trí nút Lưu và nút Hủy. Từ đó, QA có thể kiểm tra thao tác đóng hộp thoại. Còn hành vi của dữ liệu khi mở lại cần được làm rõ.

*Hình ảnh — Mở Spec Pack, lần lượt làm nổi bật User Story, tiêu chí chấp nhận và vị trí hai nút trên mockup. Hiện ghi chú “Giá trị sau khi mở lại?” cạnh nút Hủy.*

## 02. Requirement Clarification

**Lời dẫn**

AI ghi lại phần còn thiếu và chỉ ra chỗ các nguồn mô tả khác nhau, nếu có. Ví dụ, nếu tiêu chí chấp nhận chỉ nói “đóng hộp thoại” còn một ghi chú đề cập đến “giữ nội dung đang sửa”, QA cần hỏi hai mô tả này áp dụng cho cùng tình huống hay cho hai luồng khác nhau.

Câu hỏi gửi BA nên đủ cụ thể để trả lời ngay. “Bản ghi có tên Ca sáng. Người dùng đổi thành Ca chiều, chưa bấm Lưu, sau đó bấm Hủy. Khi mở lại đúng bản ghi đó, tên phải là gì?”

Trong ví dụ này, BA xác nhận thao tác Hủy bỏ thay đổi chưa lưu. Khi mở lại, tên vẫn là “Ca sáng”. QA lưu câu trả lời cùng nguồn xác nhận để dùng khi review case và khi xác minh lỗi.

*Hình ảnh — Hiện câu hỏi cùng dữ liệu trước và sau khi sửa. Sau câu trả lời của BA, điền “Ca sáng” vào ô kết quả mong đợi.*

## 03. Test Coverage Analysis

**Lời dẫn**

Có kỳ vọng rồi, AI đối chiếu với workbook hiện có. Case Hủy cũ đã kiểm tra hộp thoại đóng. AI đề xuất giữ bước đó và bổ sung bước mở lại đúng bản ghi để kiểm tra tên. QA chỉ cần cập nhật case đang có cho hành vi này.

AI cũng rà luồng Lưu vì cả hai thao tác dùng chung màn hình chỉnh sửa. Với Hủy, kỳ vọng là giữ “Ca sáng”. Với Lưu, nếu yêu cầu của luồng đó xác nhận thay đổi phải được lưu, khi mở lại phải thấy “Ca chiều”. Kiểm cả hai giúp QA phát hiện tình huống sửa được luồng Hủy nhưng làm hỏng luồng Lưu.

*Hình ảnh — Bảng coverage ba dòng gồm “Hộp thoại đóng”, “Tên sau khi Hủy” và “Tên sau khi Lưu”. Hiện lần lượt phần đã có, bước cần bổ sung và phạm vi regression.*

## 04. Test Case Generation

**Lời dẫn**

AI cập nhật case Hủy theo template của QA Team. Dữ liệu ban đầu là một bản ghi mẫu có tên “Ca sáng”. Các bước ghi rõ mở bản ghi, đổi tên thành “Ca chiều”, kiểm tra tên vừa nhập trên form, bấm Hủy, rồi mở lại đúng bản ghi.

Case có hai điểm cần kiểm tra. Ngay sau khi bấm Hủy, hộp thoại đóng. Sau khi mở lại, trường tên hiển thị “Ca sáng”. AI ghi nguồn cho từng kỳ vọng để QA truy lại được tiêu chí chấp nhận và xác nhận của BA. Case Lưu có dữ liệu ban đầu và các bước riêng để có thể chạy độc lập.

*Hình ảnh — Đi qua từng hàng trong workbook. Nối điểm kiểm tra hộp thoại với tiêu chí chấp nhận và điểm kiểm tra tên với câu trả lời của BA.*

## 05. QA Review & Approval

**Lời dẫn**

Trước khi cho chạy, QA kiểm tra phạm vi, bước thực hiện, dữ liệu và kết quả mong đợi. Bản ghi có đủ thông tin để chọn đúng không? Người chạy có kiểm tra tên thực sự đã đổi trên form trước khi bấm Hủy không? Sau khi mở lại, cần nhìn vào trường nào để kết luận?

Ví dụ, nếu case chỉ ghi “dữ liệu không đổi”, QA sửa thành “trường Name hiển thị Ca sáng sau khi mở lại cùng bản ghi”. Cách viết này giúp QA, Codex và người review bằng chứng đối chiếu cùng một giá trị. Khi dữ liệu và tiêu chí đã rõ, QA duyệt case để chạy.

*Hình ảnh — Thay câu “Dữ liệu không đổi” bằng kỳ vọng cụ thể trong workbook, rồi đánh dấu case đã được duyệt.*

## 06. AI Browser Control

**Lời dẫn**

Khi QA cho chạy, Codex dùng Browser Control trên môi trường QA. Trước hết, Codex ghi nhận build và kiểm tra điều kiện đầu vào. Sau đó, Codex mở đúng bản ghi mẫu và đọc tên hiện tại là “Ca sáng”.

Codex nhập “Ca chiều”, xác nhận giá trị mới đã xuất hiện trên form rồi bấm Hủy. Hộp thoại đóng, nhưng phép kiểm tra vẫn còn một bước. Codex mở lại cùng bản ghi và đọc trường Name. Ở nhánh minh họa này, trường hiển thị “Ca chiều”.

*Hình ảnh — Hiện con trỏ thao tác trên giao diện. Giữ khung hình đủ lâu ở ba điểm “Ca sáng” ban đầu, “Ca chiều” trước khi Hủy và “Ca chiều” sau khi mở lại.*

## 07. Test Results & Evidence

**Lời dẫn**

Trong bản ghi kết quả, Codex ghi rõ hộp thoại đã đóng và giá trị thực tế sau khi mở lại là “Ca chiều”. Giá trị đó khác với “Ca sáng” mà BA đã xác nhận, nên case là Fail. Ảnh bằng chứng phải thể hiện đúng trường Name tại bước mở lại và đi kèm thông tin về build.

Nếu hộp thoại đóng và khi mở lại vẫn thấy “Ca sáng”, case là Pass. Nếu tài khoản chạy test thiếu quyền chỉnh sửa và không thể thực hiện case, ghi Blocked kèm quyền còn thiếu. Khi xem báo cáo, QA có thể phân biệt lỗi đã quan sát được với điều kiện đang cản trở việc chạy test.

*Hình ảnh — Đặt Expected “Ca sáng” cạnh Actual “Ca chiều”. Làm nổi bật ảnh tại bước mở lại. Hiện ba ví dụ trạng thái riêng, không dùng chúng làm số liệu của một lần chạy.*

## 08. Bug Reporting & QA Verification

**Lời dẫn**

Từ kết quả Fail, AI soạn Bug Report. Người đọc cần biết bản ghi bắt đầu với tên gì, đã thao tác trên build nào và ở bước nào giá trị thực tế khác kỳ vọng. Bản nháp ghi đủ bước tái hiện, Actual Result, Expected Result, môi trường và ảnh bằng chứng.

QA thực hiện lại để xác nhận vấn đề, kiểm tra rằng người chạy đã bấm Hủy và mở lại đúng bản ghi, rồi đối chiếu hành vi với xác nhận của BA. QA kiểm tra bug trùng. Nếu đã có ticket theo dõi cùng lỗi, QA liên kết lần chạy với ticket đó. Nếu cần tạo ticket mới, QA duyệt nội dung trước khi gửi.

*Hình ảnh — Hiện tiêu đề minh họa “Alert Center retains unsaved name after Cancel”. Đặt ảnh tại bước mở lại cạnh phần Actual và Expected.*

## 09. Retest & Regression

**Lời dẫn**

Khi có bản sửa, QA xác nhận build mới có chứa bản sửa. Codex chuẩn bị lại dữ liệu ban đầu và chạy lại đúng case Hủy. Trong ví dụ sau khi sửa, mở lại bản ghi cho thấy “Ca sáng”. QA xem bằng chứng rồi ghi nhận kết quả retest vào ticket.

Tiếp theo, Codex chạy case Lưu với dữ liệu riêng. Lần này, người dùng đổi tên thành “Ca chiều”, bấm Lưu rồi mở lại. Nếu “Ca chiều” được giữ đúng theo yêu cầu của luồng Lưu, case regression cũng Pass. Hai kết quả được ghi riêng để team thấy phần nào đã được xác nhận.

*Hình ảnh — Chia đôi màn hình. Bên trái, Hủy rồi mở lại thấy “Ca sáng”. Bên phải, Lưu rồi mở lại thấy “Ca chiều”. Hiện build ở cả hai kết quả.*

## 10. Test Summary & Knowledge Update

**Lời dẫn**

Cuối đợt, AI tổng hợp các case đã chạy theo build, số Pass, Fail, Blocked và các mục còn chờ. QA đối chiếu báo cáo với kết quả gốc. Nếu case Hủy Fail ở build trước rồi Pass khi retest, báo cáo giữ cả hai lần chạy để team biết lỗi được phát hiện và xác nhận sửa ở đâu.

Trong workbook, QA giữ bước mở lại bản ghi và nguồn xác nhận của BA. Kết quả retest, ticket và bằng chứng được liên kết vào lịch sử chạy. Khi release sau thay đổi màn hình chỉnh sửa, QA có thể dùng lại hai case Hủy và Lưu để kiểm tra cả hai hành vi.

*Hình ảnh — Từ báo cáo theo build, lần lượt mở liên kết đến test case, ticket và bằng chứng retest.*

## Kết

**Lời dẫn**

Quay lại câu hỏi ban đầu. Bấm Hủy rồi mở lại thì thấy gì? Theo xác nhận của BA trong ví dụ này, tên phải là “Ca sáng”. Team có thể mở test case để xem vì sao, xem ảnh để biết bản chạy trước đã sai ở đâu, và xem kết quả retest để biết bản sửa đã được kiểm tra trên build nào.

*Hình ảnh — Mở lại bản ghi, hiện “Ca sáng”, rồi chuyển sang thẻ kết.*
