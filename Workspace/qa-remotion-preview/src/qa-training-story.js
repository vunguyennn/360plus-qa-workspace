// Each chapter keeps the approved time slot. Beats divide it into visible actions,
// independently of any future narration.
export const trainingChapters = [
  {start:0, label:'GIỚI THIỆU', title:'QA 360 Plus dùng AI vào việc gì?', mode:'flow', beats:[
    ['Hai việc trong cùng một quy trình','Test case toàn hệ thống','Training QA mới','QA kiểm tra đầu ra'],
    ['QA Lead giữ bước duyệt','AI chuẩn bị bản nháp','QA đối chiếu nguồn','Lead duyệt cách làm'],
  ]},
  {start:20, label:'TEST CASE / PHẠM VI', title:'Bao phủ toàn bộ tính năng', mode:'grid', beats:[
    ['Mở danh mục tính năng',['Tính năng','Phạm vi','Việc tiếp theo'],['Alert Center','Cần rà lại','Rà case hiện có'],['Collects','Có test case','Đối chiếu nguồn'],['Reports','Còn thiếu','Bổ sung case']],
    ['Chọn một tính năng làm ví dụ',['Alert Center','Hạng mục','QA sẽ rà'],['Luồng chính','Mở cảnh báo','Chi tiết cảnh báo'],['Bộ lọc','Loại cảnh báo','Kết quả lọc'],['Quyền','Tài khoản','Màn hình liên quan']],
    ['Vừa xây mới, vừa cập nhật',['Phạm vi','Hành động','Đầu ra'],['Case có sẵn','Đối chiếu lại','Giữ hoặc sửa'],['Case còn thiếu','Tạo bản nháp','Đưa vào review'],['Quy tắc thay đổi','Tìm case liên quan','Cập nhật']],
  ]},
  {start:43, label:'TEST CASE / SPEC PACK', title:'Tạo Project và gắn quy chuẩn', mode:'chat', beats:[
    ['Tạo Project và gắn quy chuẩn','Project AI','Tạo Project test case, gắn rule của team.',['Project · Test Case','Rule · định dạng chuẩn','Spec Pack · Alert Center']],
    ['Gửi Spec Pack và yêu cầu viết','Project AI','Viết bộ test case theo rule, ghi rõ nguồn.',['Steps · Expected Result','Nguồn · sẵn sàng review','Bàn giao team automation']],
    ['AI hỏi lại sau khi viết','Project AI','Bản nháp đã xong. Cần làm rõ: Hủy giữ giá trị nào?',['Bộ test case theo chuẩn','Câu hỏi khi Spec Pack thiếu','QA xác nhận và cập nhật']],
  ]},
  {start:66, label:'TEST CASE / REVIEW', title:'QA kiểm tra từng kết quả mong đợi', mode:'grid', beats:[
    ['Rà bước thực hiện và nguồn',['ID','Expected Result','Source'],['ALT-01','Mở được chi tiết','Spec Pack §1'],['ALT-02','Kết quả đúng loại đã lọc','Spec Pack §2'],['ALT-03','Hủy trước khi lưu?','Chưa có căn cứ']],
    ['Giữ case Hủy ở trạng thái chờ',['Case','Câu hỏi cho BA','Trạng thái'],['ALT-03','Hủy thì giữ giá trị nào?','Chờ xác nhận']],
    ['Ghi lại câu trả lời trong ví dụ',['Case','Expected Result','Nguồn'],['ALT-03','Giữ giá trị đã lưu','BA xác nhận'],['Bộ case','QA đã rà bản nháp','Đưa QA Lead duyệt']],
  ]},
  {start:91, label:'TEST CASE / DUY TRÌ', title:'Lặp lại cho từng tính năng', mode:'flow', beats:[
    ['Theo dõi phạm vi bao phủ','Ghi phần đã rà','Bổ sung phần còn thiếu','Khi đổi quy tắc, rà case liên quan'],
    ['Bàn giao bộ case có căn cứ','Bản nháp AI','QA kiểm tra','Bộ case được duyệt'],
  ]},
  {start:104, label:'TRAINING / NGÀY ĐẦU', title:'QA mới bắt đầu từ đâu?', mode:'calendar', beats:[
    ['Người hướng dẫn đặt mục tiêu','NGÀY 1','Hiểu hệ thống','Nhận tài liệu đã rà soát','Mở QA Academy'],
    ['Mở đúng môi trường để học','NGÀY 1','Mục tiêu tuần đầu','Làm quen hệ thống','Tìm một luồng để thực hành'],
    ['Nói rõ mình đang học tới đâu','NGÀY 1','QA mới bắt đầu','Hỏi AI theo mục tiêu','Đối chiếu tài liệu và màn hình'],
  ]},
  {start:116, label:'TRAINING / TÌM HIỂU HỆ THỐNG', title:'Hỏi AI một việc cụ thể', mode:'chat', beats:[
    ['Yêu cầu sơ đồ hệ thống','QA Academy','Mình mới vào team. Hệ thống có những phần chính nào?',['Alert Center','Collects','Reports']],
    ['Chọn một luồng để bắt đầu','QA Academy','Nếu học Collects trước, mình cần biết gì?',['Thiết bị thu thập dữ liệu','Tìm ảnh trong Collects','Chọn một tài liệu đọc trước']],
    ['Mở nguồn và tìm đúng màn hình','QA Academy','Chỉ mình nguồn để đối chiếu luồng tìm ảnh.',['Tài liệu Collects','Mở môi trường training','Hỏi tiếp điểm còn vướng']],
  ]},
  {start:129, label:'TRAINING / MỖI NGÀY', title:'Một mục tiêu, một bài thực hành', mode:'daily', beats:[
    ['Đặt mục tiêu hôm nay','01','Mục tiêu','Tìm một ảnh đã thu thập','QA chọn luồng để học'],
    ['Nhờ AI giải thích và chỉ nguồn','02','Hỏi AI','Luồng tìm ảnh gồm những bước nào?','Xem tài liệu Collects'],
    ['Tự làm trong môi trường training','03','Thực hành','Chọn thiết bị và khoảng thời gian','Đối chiếu ảnh tìm được'],
    ['Làm bài rồi mới xem góp ý','04','Tự trả lời','Nhờ AI tạo một bài tập','Nộp câu trả lời trước'],
    ['Ghi lại điểm vướng cho ngày mai','05','Ghi lại','Đã làm được gì?','Điểm nào cần hỏi tiếp?'],
  ]},
  {start:156, label:'TRAINING / BÀI TẬP DOWNLOAD', title:'QA trả lời. AI góp ý. QA xác minh.', mode:'case', beats:[
    ['Quan sát hai tài khoản','Quan sát','Cùng mở một ảnh','A thấy nút Download','B không thấy nút Download'],
    ['QA tự đề xuất hướng kiểm tra','Trả lời','Bắt đầu kiểm tra ở đâu?','So sánh Role','Đối chiếu quyền Download'],
    ['AI gợi ý một điều có thể bỏ sót','Góp ý','Có cùng điều kiện để so sánh?','Cùng Project?','Cùng ngữ cảnh?'],
    ['Đối chiếu lại trong hệ thống','Xác minh','QA kiểm tra trên training','Ghi lại khác biệt','Dẫn nguồn hoặc hỏi người hướng dẫn'],
  ]},
  {start:185, label:'TRAINING / CUỐI TUẦN 1', title:'Người hướng dẫn đánh giá phần đã làm', mode:'calendar', beats:[
    ['Trình bày lại bằng lời của mình','CUỐI TUẦN 1','Trình bày một luồng','Tìm đúng màn hình','Chỉ nguồn tài liệu'],
    ['Làm bài thực hành ngắn','CUỐI TUẦN 1','Người hướng dẫn xem bài','QA giải thích cách kiểm tra','Ghi lại chỗ còn lúng túng'],
    ['Chốt mục tiêu tuần sau','CUỐI TUẦN 1','Rà tiến độ','Đã tự làm được gì?','Cần luyện thêm gì?'],
  ]},
  {start:214, label:'TRAINING / TUẦN 2', title:'Nối các luồng, đổi một điều kiện', mode:'case', beats:[
    ['Luyện tình huống có nhiều phần liên quan','Tuần 2','Từ Collects sang cấu hình','Làm rõ điều kiện đầu vào','Giữ nguyên ảnh và Project'],
    ['Nhờ AI tạo hai biến thể','Dự đoán','Chỉ đổi một điều kiện','Có quyền Download','Không có quyền Download'],
    ['Chạy thử rồi giải thích khác biệt','Thực hành','So dự đoán với kết quả','Thu bằng chứng','Nói rõ lý do chênh lệch'],
    ['Rà các dự đoán còn sai','Review','Người hướng dẫn rà lại','Điểm nào đoán sai?','Nguồn nào còn thiếu?'],
  ]},
  {start:245, label:'TRAINING / TUẦN 3', title:'Nhận một nhiệm vụ gần việc thật', mode:'grid', beats:[
    ['Nhận nhiệm vụ có phạm vi nhỏ',['Nhiệm vụ','QA mới làm','AI hỗ trợ'],['Đọc yêu cầu','Hiểu phạm vi','Gợi ý câu hỏi'],['Đề xuất case','Viết vài case','Nhắc trường hợp thiếu'],['Chạy thử','Ghi bằng chứng','Gợi ý thứ tự kiểm tra']],
    ['Tự trình bày kết quả',['Bài làm','QA mới trình bày','Cần rà'],['Test case','Nguồn và kỳ vọng','Case có rõ không?'],['Thực hành','Bằng chứng đã ghi','Kết quả có căn cứ?']],
    ['Người hướng dẫn chốt mức tự chủ',['Kết quả review','Ví dụ','Bước sau'],['Có thể tự làm','Chạy một luồng nhỏ','Giao phạm vi rõ'],['Cần hỗ trợ','Suy luận quyền','Luyện thêm một bài']],
  ]},
  {start:273,label:'ĐỀ XUẤT THỬ NGHIỆM',title:'Đo kết quả trước khi mở rộng',mode:'pilot',beats:[
    ['Chọn phạm vi để thử','Test case','Một nhóm tính năng','Training','Một lộ trình có người hướng dẫn'],
    ['Đo cả thời gian rà soát','Test case','Phạm vi bao phủ · Thời gian đến lúc duyệt','Training','Việc QA mới tự làm được'],
    ['Quyết định dựa trên kết quả','Giữ','Phần có ích','Chỉnh','Phần chưa đủ hiệu quả'],
  ]},
];
