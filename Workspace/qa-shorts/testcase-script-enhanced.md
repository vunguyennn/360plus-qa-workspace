# 360 Plus QA — Từ yêu cầu đến kết quả kiểm thử

**Kịch bản video Test Case · Khoảng 3–4 phút**

**Mở đầu**

Bạn đổi “Ca sáng” thành “Ca chiều” trong Alert Center, rồi bấm Hủy trước khi lưu. Khi mở lại, bạn sẽ thấy giá trị nào? Cùng theo dõi một test case như vậy, từ lúc đọc yêu cầu đến khi có kết quả cho bản phát hành.

*Hình ảnh — Alert Center, đổi giá trị rồi bấm Hủy. Gắn nhãn “Tình huống minh họa” xuyên suốt các màn hình có dữ liệu hoặc kết quả mẫu.*

## 01. Requirement Analysis

QA đưa Spec Pack vào Project ChatGPT. AI đọc User Story, tiêu chí chấp nhận, mockup, quy tắc nghiệp vụ và tài liệu liên quan để xác định hành vi cần kiểm tra và nguồn của từng yêu cầu.

*Hình ảnh — Highlight nút Hủy trên mockup và tiêu chí chấp nhận liên quan.*

## 02. Requirement Clarification

AI chỉ ra yêu cầu còn thiếu hoặc mâu thuẫn giữa các nguồn, rồi soạn câu hỏi cho BA. Với Alert Center, câu hỏi là “Sau khi sửa, bấm Hủy và mở lại, trường đó phải hiện gì?” Giả sử BA xác nhận phải giữ giá trị cũ.

*Hình ảnh — Câu hỏi mở và câu trả lời minh họa từ BA.*

## 03. Test Coverage Analysis

AI đối chiếu yêu cầu với các test case hiện có. Case cũ mới kiểm tra hộp thoại đóng. Còn thiếu bước mở lại để kiểm tra dữ liệu. Luồng Lưu cũng cần kiểm tra hồi quy vì dùng chung màn hình chỉnh sửa.

*Hình ảnh — Đánh dấu bước đã có, bước còn thiếu và luồng Lưu cần kiểm tra lại.*

## 04. Test Case Generation

AI soạn test case theo mẫu của QA Team. Case Hủy bắt đầu với “Ca sáng”. Đổi thành “Ca chiều”, bấm Hủy rồi mở lại. Kết quả mong đợi là “Ca sáng”, kèm nguồn xác nhận của BA. Luồng Lưu có case riêng.

*Hình ảnh — Zoom vào Steps, Test Data, Expected Result và nguồn trong workbook.*

## 05. QA Review & Approval

QA duyệt phạm vi, các bước, dữ liệu và kết quả mong đợi. Người chạy phải biết chọn đúng bản ghi, thấy “Ca chiều” trước khi bấm Hủy và kiểm tra đúng trường sau khi mở lại.

*Hình ảnh — QA đánh dấu đã duyệt case Hủy.*

## 06. AI Browser Control

Khi QA cho chạy, Codex dùng Browser Control trên môi trường QA để thực hiện từng bước của case đã duyệt. Codex kiểm tra đúng dữ liệu ban đầu, thao tác trên giao diện rồi đọc giá trị hiển thị sau khi mở lại.

*Hình ảnh — Dùng dữ liệu test minh họa để thể hiện thao tác sửa, Hủy và mở lại.*

## 07. Test Results & Evidence

Codex ghi giá trị thực tế, trạng thái và ảnh bằng chứng. Thấy “Ca sáng” thì Pass. Thấy “Ca chiều” thì Fail. Nếu thiếu dữ liệu cần thiết để chạy, ghi Blocked cùng lý do.

*Hình ảnh — Minh họa nhánh Fail bằng ảnh tại bước mở lại và build QA trong bản ghi kết quả.*

## 08. Bug Reporting & QA Verification

Với nhánh Fail, AI soạn Bug Report gồm bước tái hiện, kết quả thực tế, kết quả mong đợi, môi trường và ảnh. QA tái hiện, đối chiếu với xác nhận của BA và kiểm tra bug trùng trước khi gửi.

*Hình ảnh — Bản nháp bug đặt cạnh ảnh cho thấy giá trị thực tế là “Ca chiều”.*

## 09. Retest & Regression

Sau khi có bản sửa, Codex hỗ trợ chạy lại case Hủy trên build mới và kiểm tra hồi quy luồng Lưu. QA xem lại bằng chứng để xác nhận kết quả của từng case.

*Hình ảnh — Hiện kết quả retest case Hủy và kết quả regression case Lưu ở hai dòng riêng.*

## 10. Test Summary & Knowledge Update

AI tổng hợp các case Pass, Fail và Blocked. QA rà báo cáo, cập nhật test case cùng nguồn xác nhận và lưu liên kết bug, kết quả retest, bằng chứng để dùng lại cho release tiếp theo.

*Hình ảnh — Báo cáo theo build, liên kết về test case, bug và bằng chứng.*
