type Tone = 'soft' | 'warn' | 'ok';
export type Row = [string, string, Tone?];
export type Shot = {
  style: 'message' | 'document' | 'cases' | 'browser' | 'report' | 'compare';
  caption: string;
  title: string;
  rows: Row[];
  clock?: [reference: string, input: string, result: 'missing' | 'error' | 'future' | 'draft'];
};

export const chapters = [
  'Từ workbook đến build mới', 'Requirement Analysis', 'Requirement Clarification',
  'Test Coverage Analysis', 'Test Case Generation', 'QA Review & Approval',
  'AI Browser Control', 'Test Results & Evidence', 'Bug Reporting & QA Verification',
  'Retest & Regression', 'Test Summary & Knowledge Update', 'Quay lại tin nhắn lúc 14 giờ',
];

export const storyboard: Shot[][] = [
  [
    {style: 'cases', caption: 'Từ *workbook*|đến build mới', title: 'Case Hủy trong workbook', rows: [['Thao tác', 'Sửa rồi bấm Hủy'], ['Kỳ vọng', 'Mở lại và kiểm giá trị', 'ok']]},
    {style: 'message', caption: 'Dev cần phản hồi|trước *15:30*', title: 'Build mới đã lên QA', rows: [['14:00 · Dev', 'Broadcast Event · Schedule for Later'], ['Hạn phản hồi', '15:30', 'warn']]},
    {style: 'browser', caption: 'Hai lựa chọn|*Hai câu hỏi*', title: 'Schedule for Later', clock: ['14:00', '13:30', 'missing'], rows: [['Save as Draft', 'Chưa có giờ gửi thì sao?']]},
    {style: 'cases', caption: 'Kiểm tra *ba việc*', title: 'Phạm vi xác minh', rows: [['Giờ tương lai', 'Form có nhận giờ hợp lệ?'], ['Giờ đã qua', 'Có thông báo lỗi?', 'warn'], ['Lưu nháp', 'Có mở lại được bản nháp?']]},
    {style: 'message', caption: 'QA giao việc|cho *Codex*', title: 'Từ task đến báo cáo', rows: [['01', 'Đọc yêu cầu và chuẩn bị case'], ['02', 'Chạy nhóm ưu tiên'], ['03', 'Gửi báo cáo để QA xác minh', 'ok']]},
  ],
  [
    {style: 'document', caption: 'Đọc *nguồn yêu cầu*', title: 'Broadcast Event', rows: [['User Story', 'Schedule for Later'], ['AC và mockup', 'Giờ lên lịch phải ở tương lai'], ['Business Rules', 'Múi giờ và Save as Draft']]},
    {style: 'compare', caption: 'Tính theo|*đồng hồ nào?*', title: 'Giờ tham chiếu', rows: [['Đồng hồ máy', 'Có thể dùng múi giờ khác'], ['User Profile', 'Múi giờ của tài khoản QA', 'ok']]},
  ],
  [
    {style: 'document', caption: 'Có điểm *chưa rõ?*', title: 'Câu hỏi gửi BA', rows: [['Thiếu yêu cầu', 'Xử lý thế nào ở đúng phút hiện tại?', 'warn'], ['Nếu nguồn mâu thuẫn', 'Dẫn hai đoạn để BA xác nhận']]},
    {style: 'compare', caption: 'Giữ nguyên case|*chờ BA*', title: 'Ranh giới 14:00', rows: [['Form hiển thị', '14:00'], ['Giờ thực tế', '14:00:20', 'warn'], ['Chạy trước', '13:30 và 14:30', 'ok']]},
  ],
  [
    {style: 'cases', caption: 'Rà *case hiện có*', title: 'Nhóm ưu tiên', rows: [['Xác thực giờ', 'Giờ đã qua và giờ tương lai'], ['Regression', 'Lưu nháp chưa nhập ngày giờ']]},
    {style: 'document', caption: 'Coverage|*còn thiếu gì?*', title: 'Ngay tại ô ngày giờ', rows: [['Case cũ', 'Kiểm ở cuối luồng'], ['Bổ sung', 'Kiểm thời điểm thông báo xuất hiện', 'warn']]},
    {style: 'compare', caption: 'Xem *rủi ro*|trên cùng một form', title: 'Ba hành vi cần giữ', rows: [['13:30', 'Hiện lỗi đúng lúc', 'warn'], ['14:30', 'Chấp nhận giá trị', 'ok'], ['Save as Draft', 'Giữ được nội dung đang soạn', 'ok']]},
  ],
  [
    {style: 'cases', caption: 'Theo *template*|của QA Team', title: 'Bộ case cho build', rows: [['13:30', 'Thấy thông báo giờ phải ở tương lai', 'warn'], ['14:30', 'Form chấp nhận giờ gửi', 'ok'], ['Save as Draft', 'Lưu và mở lại bản nháp']]},
    {style: 'document', caption: '*Ba điểm*|để kết luận', title: 'Điểm kiểm tra', rows: [['Giờ đã qua', 'Thông báo tại trường ngày giờ'], ['Giờ tương lai', 'Giá trị được chấp nhận'], ['Lưu nháp', 'Mở lại đúng event']]},
  ],
  [
    {style: 'document', caption: 'QA *duyệt*|trước khi chạy', title: 'Review bộ case', rows: [['Scope và Steps', 'Xác thực trên form và lưu nháp'], ['Test Data', 'Event mẫu và múi giờ'], ['Expected Results', 'Điểm dừng và bằng chứng', 'ok']]},
    {style: 'message', caption: 'Chụp ảnh|*đúng bước*', title: 'QA yêu cầu bằng chứng', rows: [['Cùng một dòng', 'Giờ nhập, giờ tham chiếu và kết quả'], ['Nếu có sai lệch', 'Ảnh tại bước quan sát', 'warn']]},
  ],
  [
    {style: 'browser', caption: '*Build A*|Chọn giờ gửi', title: 'Schedule for Later', clock: ['14:00', '13:30', 'missing'], rows: [['Phạm vi', 'Xác thực trên form']]},
    {style: 'browser', caption: '*13:30*|Vùng báo lỗi trống', title: 'Schedule for Later', clock: ['14:00', '13:30', 'missing'], rows: [['Expected', 'Scheduled date and time must be in the future', 'warn']]},
    {style: 'report', caption: 'Ghi đúng|điều *quan sát được*', title: 'Actual Result', rows: [['Giờ đã nhập', '13:30'], ['Quan sát', 'Thông báo lỗi không xuất hiện', 'warn'], ['Điểm dừng', 'Trước xác nhận lên lịch']]},
    {style: 'browser', caption: 'Giờ hợp lệ|và *lưu nháp*', title: 'Hai case tiếp theo', clock: ['14:00', '14:30', 'future'], rows: [['14:30', 'Form chấp nhận', 'ok'], ['Save as Draft', 'Mở lại được event', 'ok']]},
  ],
  [
    {style: 'report', caption: 'Kết quả|*theo build*', title: 'Báo cáo Build A', rows: [['Fail', 'Giờ đã qua không báo lỗi', 'warn'], ['Pass', 'Giờ tương lai được chấp nhận', 'ok'], ['Pass', 'Mở lại bản nháp', 'ok'], ['Chờ BA', 'Đúng phút hiện tại']]},
    {style: 'compare', caption: 'Mở *ảnh bằng chứng*', title: 'Expected và Actual', rows: [['Expected', 'Có thông báo khi nhập giờ đã qua'], ['Actual', '13:30 · Không hiện thông báo', 'warn'], ['Evidence', 'Build A · Giờ và múi giờ']]},
  ],
  [
    {style: 'document', caption: 'Soạn nháp|*Bug Report*', title: 'QA cần xác minh', rows: [['Môi trường', 'Build A và múi giờ'], ['Bước tái hiện', 'Nhập giờ đã qua'], ['Evidence', 'Expected, Actual và ảnh']]},
    {style: 'browser', caption: 'QA *chạy lại*|đúng tình huống', title: 'Xác minh trên Build A', clock: ['14:00', '13:30', 'missing'], rows: [['Đối chiếu', 'Kiểm tra quy tắc và ticket trùng']]},
    {style: 'report', caption: 'QA xác nhận|*thiếu thông báo*', title: 'Kết luận thứ nhất', rows: [['Quan sát', 'Nhập giờ đã qua vẫn không có lỗi'], ['Kết luận QA', 'Bug xác thực giờ gửi', 'warn']]},
    {style: 'compare', caption: 'Lưu nháp|*có phải lỗi?*', title: 'Lên lịch và lưu nháp', rows: [['Schedule for Later', 'Cần giờ gửi hợp lệ'], ['Save as Draft', 'Có thể lưu khi chưa có giờ gửi', 'ok']]},
    {style: 'message', caption: 'Phản hồi dev|*kèm bằng chứng*', title: 'QA gửi kết quả', rows: [['Cần sửa', 'Thông báo giờ đã qua', 'warn'], ['Đúng yêu cầu', 'Lưu nháp chưa có giờ', 'ok']]},
  ],
  [
    {style: 'browser', caption: '*Build B*|Chạy lại case Fail', title: 'Schedule for Later', clock: ['Giờ retest', 'Giờ đã qua', 'error'], rows: [['Retest', 'Thông báo xuất hiện', 'ok']]},
    {style: 'compare', caption: '*Hai build*|Hai ảnh đối chiếu', title: 'Kết quả sau bản sửa', rows: [['Build A', 'Vùng báo lỗi trống', 'warn'], ['Build B', 'Thông báo hiển thị', 'ok'], ['Regression', 'Giờ tương lai và lưu nháp đều Pass', 'ok']]},
  ],
  [
    {style: 'report', caption: 'QA phản hồi|*trong ngày*', title: 'Test Summary', rows: [['Phạm vi', 'Các case đã chạy theo build'], ['Kết luận', 'Phát hiện QA đã xác minh'], ['Còn chờ', 'BA xác nhận phút hiện tại']]},
    {style: 'cases', caption: 'Cập nhật test case|cho *release sau*', title: 'Lưu lại kết quả', rows: [['Build A', 'Ticket và ảnh tái hiện'], ['Build B', 'Retest và regression', 'ok'], ['Workbook', 'Điểm kiểm tra tại bước nhập']]},
  ],
  [
    {style: 'compare', caption: 'Từ yêu cầu|đến *bằng chứng*', title: 'Hai phần, cùng một cách kiểm chứng', rows: [['Alert Center', 'Câu hỏi về nút Hủy thành test case'], ['Broadcast Event', 'Yêu cầu thành báo cáo theo build', 'ok']]},
    {style: 'message', caption: 'Quay lại|tin nhắn *14:00*', title: 'QA có thể phản hồi dev', rows: [['Chỗ cần sửa', 'Thông báo ở trường giờ gửi', 'warn'], ['Bằng chứng', 'Ảnh Build A và kết quả Build B', 'ok'], ['Theo dõi tiếp', 'Case ranh giới sau khi BA xác nhận']]},
  ],
];
