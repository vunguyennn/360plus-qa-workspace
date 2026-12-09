# Kịch bản gốc 5 phút (người dùng dán 2026-12-09)

Nguồn nội dung cho cả hai clip. Luồng 1 (00:00–01:44) → clip 1 "test case". Luồng 2 (01:44–05:00) → clip 2 "training QA mới".

00:00–00:20 · Mở đầu
Khi hệ thống 360 Plus ngày càng nhiều tính năng, team QA cần vừa duy trì bộ test case đầy đủ, vừa giúp thành viên mới hiểu hệ thống nhanh hơn.

Video này giới thiệu hai cách team có thể ứng dụng AI: hỗ trợ xây dựng test case và đồng hành cùng QA mới trong quá trình training.
Luồng 1 · AI hỗ trợ xây dựng và cập nhật test case
00:20–00:43 · Bài toán test case
Với mỗi tính năng, QA cần biết hiện đã có những test case nào, phần nào còn thiếu và những case nào cần cập nhật khi yêu cầu thay đổi.

Công việc này cần đọc nhiều nguồn và đối chiếu cẩn thận. AI có thể giúp team chuẩn bị bản nháp nhanh hơn, để QA dành nhiều thời gian hơn cho việc kiểm tra chất lượng và các tình huống quan trọng.
00:43–01:06 · Tạo bộ test case với ChatGPT
Đầu tiên, QA tạo một Project trong ChatGPT và gắn quy chuẩn viết test case của team. Quy chuẩn này giúp AI tạo ra bộ case có cấu trúc thống nhất, đủ rõ để team automation sử dụng sau khi được duyệt.

Với ví dụ Alert Center, QA cung cấp Spec Pack gồm yêu cầu, giao diện và các quy tắc liên quan. AI dựa vào đó để viết test case và ghi nguồn cho từng kỳ vọng.
01:06–01:31 · QA review và làm rõ thông tin còn thiếu
Sau khi viết xong bộ test case, nếu Spec Pack còn thiếu thông tin, AI sẽ liệt kê những câu hỏi cần làm rõ thay vì tự đưa ra giả định.

Ví dụ, tài liệu chưa nói điều gì xảy ra khi người dùng chọn Hủy trước khi lưu. QA trao đổi với BA, sau đó cập nhật câu trả lời và nguồn xác nhận vào test case.

Cuối cùng, QA review lại bộ case: kiểm tra phạm vi, các bước thực hiện và kết quả mong đợi trước khi bàn giao cho team automation.
01:31–01:44 · Lợi ích cho team
Cách làm này giúp team có một quy trình thống nhất để tạo mới và cập nhật test case cho từng tính năng.

AI hỗ trợ soạn thảo và chỉ ra câu hỏi còn thiếu; QA và BA vẫn kiểm tra nội dung, xác nhận yêu cầu và chịu trách nhiệm về kết quả cuối cùng.
Luồng 2 · AI đồng hành cùng QA mới
01:44–02:09 · Giới thiệu luồng training
Vừa rồi là cách AI hỗ trợ team xây dựng và cập nhật test case. Tiếp theo, mình sẽ giới thiệu cách AI giúp training QA mới, từ ngày đầu tìm hiểu hệ thống đến khi có thể nhận một nhiệm vụ nhỏ.

Hãy hình dung một QA mới vừa gia nhập team. Trước mắt bạn ấy là một hệ thống có nhiều tính năng và rất nhiều tài liệu cần tìm hiểu.

Người hướng dẫn đặt mục tiêu cho tuần đầu và giới thiệu QA Academy. QA mới chọn Collects làm phần đầu tiên để học.
02:09–02:36 · Mỗi ngày: học, thực hành và làm quiz
Mỗi ngày, QA mới chọn một nội dung để học. Ví dụ hôm nay là tìm một ảnh đã thu thập trong Collects.

AI giải thích luồng, chỉ tài liệu liên quan và đưa ra một quiz ngắn sau khi bạn ấy học xong. QA tự thực hành và trả lời quiz trước khi xem góp ý.

Dựa trên câu trả lời, AI chỉ ra điểm cần ôn lại và gợi ý nội dung nên học tiếp. QA ghi lại những điểm còn vướng để trao đổi với người hướng dẫn.
02:36–03:05 · Ví dụ quiz về Download
Trong quiz về quyền Download, QA mới gặp tình huống: hai tài khoản cùng mở một ảnh. Tài khoản A thấy nút Download, còn tài khoản B thì không.

QA tự trả lời rằng cần so sánh vai trò và quyền Download. AI góp ý thêm: cũng cần kiểm tra hai tài khoản có cùng Project và cùng ngữ cảnh hay không.

Sau khi QA xác minh và hoàn thành quiz, AI nhận xét kết quả. Nếu bạn ấy đã nắm được phần này, AI gợi ý học tiếp về các quyền liên quan; nếu chưa, AI đề xuất ôn lại bằng một ví dụ khác.
03:05–03:34 · Cuối tuần 1: review và chọn mục tiêu
Cuối tuần, QA mới cùng người hướng dẫn xem lại các nội dung đã học, kết quả quiz và những điểm còn vướng.

QA trình bày lại một luồng đã thực hành. Người hướng dẫn dựa trên phần trình bày, kết quả quiz và gợi ý của AI để cùng QA chọn mục tiêu cho tuần tiếp theo.
03:34–04:05 · Tuần 2: học sâu hơn
Sang tuần hai, QA mới học những tình huống có nhiều điều kiện liên quan hơn. Sau mỗi phần, AI đưa quiz để bạn ấy tự kiểm tra mức độ hiểu.

QA trả lời, nhận góp ý rồi xác minh trên môi trường training. Dựa trên kết quả, AI gợi ý ôn lại hoặc chuyển sang nội dung tiếp theo; người hướng dẫn theo dõi những điểm cần hỗ trợ.
04:05–04:33 · Tuần 3: áp dụng vào nhiệm vụ nhỏ
Đến tuần ba, QA mới nhận một nhiệm vụ nhỏ gần với công việc của team: đọc yêu cầu, đề xuất test case và chạy thử một luồng.

Với mỗi nội dung mới cần tìm hiểu, bạn ấy tiếp tục học, làm quiz và nhận gợi ý bước tiếp theo từ AI. Khi hoàn thành nhiệm vụ, QA trình bày bài làm và bằng chứng cho người hướng dẫn review.
04:33–05:00 · Đề xuất thử nghiệm
Team có thể bắt đầu bằng một nhóm tính năng để thử quy trình tạo test case, đồng thời áp dụng QA Academy cho một lộ trình training có người hướng dẫn.

Với test case, team đo mức bao phủ và thời gian đến khi QA review xong. Với training, team xem QA mới có thể tự thực hành, giải thích và xác minh đến đâu.

Sau đợt thử, team dùng kết quả thực tế để điều chỉnh trước khi quyết định mở rộng.
