# Cùng một tính năng, hai câu chuyện QA

**Phần 1 · Video Test Case hiện có (~3 phút)**

Phát nguyên bản đã duyệt. Câu chuyện kết ở chỗ BA xác nhận hành vi và QA có một test case đủ rõ để chạy và kiểm chứng.

**Phần 2 · QA Lead xác minh build với Codex (~6–8 phút, gồm đoạn nối)**

Cùng màn hình Alert Center, ở một task tiếp theo. Dữ liệu, yêu cầu và kết quả trong phần này là minh họa.

## Đoạn nối — Từ workbook đến một build cần phản hồi

**Lời dẫn**

Ở phần vừa rồi, QA đã làm rõ một câu hỏi về nút Hủy và lưu cách kiểm tra vào workbook. Case đó giúp người chạy biết phải nhìn vào đâu để kết luận.

Sang task tiếp theo, đội dev gửi một build có thay đổi ở màn hình chỉnh sửa Alert Center. Task cần phản hồi trong ngày. QA Lead cần biết ngay ba việc. Luồng chính có chạy đúng không? Thay đổi có ảnh hưởng đến hành vi đang dùng không? Và nếu có điểm bất thường, QA cần xem bằng chứng nào trước?

QA Lead mở task và giao cho Codex một việc cụ thể. Đọc yêu cầu, chuẩn bị bộ case cho build này, chạy nhóm ưu tiên và đưa về một báo cáo để QA xác minh.

*Hình ảnh — Từ dòng case Hủy trong workbook, chuyển sang User Story và thông báo build mới. Thẻ tiêu đề “Phần 2 · Xác minh build với Codex”.*

## 01. Requirement Analysis

**Lời dẫn**

QA Lead đưa cho Codex User Story, tiêu chí chấp nhận, mockup, business rules và tài liệu liên quan. Trong task minh họa, người có quyền chỉnh sửa có thể đổi tên bản ghi. Sau khi Lưu và mở lại, tên mới phải còn. Codex tóm tắt phạm vi thay đổi, nguồn của từng kỳ vọng và những phần cũ có thể bị ảnh hưởng, như nút Hủy và quyền chỉnh sửa.

*Hình ảnh — Từ task, tô sáng ba mục “Lưu tên mới”, “Hủy thay đổi chưa lưu” và “Quyền chỉnh sửa”.*

## 02. Requirement Clarification

**Lời dẫn**

Codex rà những chỗ còn thiếu hoặc mô tả chưa khớp giữa các nguồn. Ví dụ, task chưa nói xử lý thế nào khi tên mới trùng với tên đã có. Codex soạn câu hỏi để Lead trao đổi với BA và đánh dấu case tên trùng đang chờ xác nhận. Trong lúc chờ, nhóm vẫn có thể kiểm tra luồng đổi tên hợp lệ và hành vi Hủy đã được xác nhận ở phần trước.

*Hình ảnh — Đưa câu hỏi tên trùng vào mục chờ BA. Hai luồng đã rõ vẫn nằm trong danh sách cần xác minh build.*

## 03. Test Coverage Analysis

**Lời dẫn**

Codex đối chiếu yêu cầu mới với bộ case hiện có. Case Hủy ở phần một được đưa vào nhóm regression vì dùng cùng form chỉnh sửa. Luồng Lưu tên mới là ưu tiên của task. Quyền chỉnh sửa cũng có điểm kiểm tra riêng. Lead chốt nhóm cần chạy trước để phản hồi build, rồi theo dõi các case còn lại trong cùng báo cáo.

*Hình ảnh — Bảng ưu tiên gồm Lưu tên mới, Hủy và quyền chỉnh sửa. Tên trùng có trạng thái “Chờ BA”.*

## 04. Test Case Generation

**Lời dẫn**

Codex dùng template của QA Team để soạn bộ case cho lần xác minh này. Mỗi case ghi dữ liệu đầu vào, quyền của tài khoản, thao tác, kết quả mong đợi và nguồn. Case Lưu yêu cầu đổi sang “Ca chiều”, bấm Lưu, rồi mở lại để kiểm tra tên. Case Hủy dùng bản ghi mẫu riêng để kết quả của case Lưu không ảnh hưởng đến lần chạy sau.

*Hình ảnh — Hai dòng Lưu và Hủy trong workbook. Làm nổi bật bản ghi mẫu, bước mở lại và giá trị mong đợi của từng dòng.*

## 05. QA Review & Approval

**Lời dẫn**

QA Lead rà nhanh nhóm ưu tiên. Case nào kiểm đúng tiêu chí của task? Tài khoản và dữ liệu mẫu đã sẵn sàng chưa? Người chạy phải nhìn vào đâu để kết luận? Lead duyệt phạm vi đã rõ và thống nhất yêu cầu Codex ghi lại build, kết quả thực tế và bằng chứng cho từng case được chạy.

*Hình ảnh — Lead duyệt nhóm case cho lần chạy đầu. Giữ mục tên trùng trong danh sách chờ BA.*

## 06. AI Browser Control

**Lời dẫn**

Codex mở môi trường QA bằng Browser Control, ghi nhận build và chạy từng case được duyệt. Với case Lưu, Codex mở đúng bản ghi mẫu, nhập “Ca chiều” và bấm Lưu. Giao diện báo đã lưu. Codex tiếp tục mở lại bản ghi để kiểm tra dữ liệu thực tế. Ở build minh họa này, tên vẫn là “Ca sáng”.

*Hình ảnh — Cho thấy thông báo Lưu thành công rồi giữ khung hình ở trường Name sau khi mở lại.*

## 07. Test Results & Evidence

**Lời dẫn**

Codex ghi từng kết quả theo build. Case Lưu có Actual là “Ca sáng”, dù Expected là “Ca chiều”. Case Hủy có kết quả riêng. Nếu thiếu tài khoản cần thiết để kiểm tra quyền, case đó là Blocked và ghi rõ điều kiện còn thiếu. Báo cáo kèm bước tái hiện, giá trị thực tế và ảnh tại điểm cần đối chiếu để QA có thể xem các phát hiện ảnh hưởng đến task trước.

*Hình ảnh — Mở báo cáo. Hiện Pass, Fail và Blocked ở cấp test case, kèm build và liên kết bằng chứng.*

## 08. Bug Reporting & QA Verification

**Lời dẫn**

Codex đưa các điểm bất thường vào phần cần QA xác minh và soạn nháp Bug Report khi có đủ bước tái hiện. QA chọn từng phát hiện, kiểm tra điều kiện chạy và đối chiếu với yêu cầu.

Với lỗi lưu tên, QA chạy lại bằng tài khoản có quyền chỉnh sửa. Giao diện vẫn báo lưu thành công nhưng mở lại vẫn thấy tên cũ. QA đối chiếu tiêu chí chấp nhận, xác nhận lỗi và kiểm tra ticket trùng.

Một ghi nhận khác là tài khoản chỉ có quyền xem không thấy nút chỉnh sửa. QA đối chiếu business rule và xác nhận đây là hành vi đúng. QA ghi kết luận cho cả hai phát hiện. Phần thiếu bằng chứng hoặc còn chờ BA được theo dõi riêng.

*Hình ảnh — Hai phát hiện đặt cạnh nhau. “Tên cũ sau khi Lưu” đi tới “QA xác nhận bug”. “Tài khoản View không thấy Edit” đi tới “Đúng theo quyền”.*

## 09. Retest & Regression

**Lời dẫn**

Khi dev gửi bản sửa, Codex ghi nhận build mới và chạy lại case Lưu. Lần này, mở lại bản ghi thấy “Ca chiều”. Codex chạy thêm case Hủy vì phần sửa liên quan tới cùng form. QA xem bằng chứng của hai case rồi cập nhật kết quả retest và regression.

*Hình ảnh — So sánh kết quả Lưu giữa hai build. Hiện case Hủy ở một dòng riêng.*

## 10. Test Summary & Knowledge Update

**Lời dẫn**

Lead dùng báo cáo để phản hồi task trong ngày. Báo cáo nêu build đã kiểm tra, nhóm case đã chạy, phát hiện đã được QA xác minh và các mục còn chờ. Khi có build sửa, QA bổ sung kết quả retest bên cạnh lần chạy ban đầu. Bộ case, nguồn xác nhận, ticket và bằng chứng được lưu lại để lần sau team có thể bắt đầu từ những gì đã biết.

*Hình ảnh — Một bản tóm tắt theo build có phạm vi đã kiểm tra, kết luận của QA và các mục cần theo dõi.*

## Kết — Hai phần nối với nhau ở đâu?

**Lời dẫn**

Ở phần một, câu hỏi “Bấm Hủy rồi mở lại thấy gì?” đã trở thành một test case có căn cứ. Ở phần hai, QA Lead dùng lại case đó khi một build mới thay đổi cùng màn hình, đồng thời giao Codex soạn và chạy các case cần cho task mới. Kết quả Lead nhận về là một báo cáo có thể kiểm tra ngay. QA xác nhận phát hiện nào là bug, hành vi nào đúng yêu cầu và phần nào còn chờ thêm thông tin.

*Hình ảnh — Hiện lại case Hủy từ phần một cạnh báo cáo build ở phần hai. Làm nổi bật cùng một mã case.*
