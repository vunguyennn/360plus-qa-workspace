import { trainingChapters } from './src/qa-training-story.js';

// Paragraphs follow the visual beats in each chapter. Only the TTS input is
// respelled. The written script and the video retain the original acronym.
const paragraphs = [
  [
    'Trong video này, mình sẽ đi qua hai việc team QA 360 Plus muốn làm với AI. Một là chuẩn bị test case cho toàn bộ tính năng. Hai là giúp QA mới tìm hiểu hệ thống và tập làm việc qua QA Academy.',
    'Ở cả hai việc, AI giúp chuẩn bị bản nháp và gợi ý bước tiếp theo. QA kiểm tra lại với nguồn, còn người phụ trách duyệt cách làm trước khi đưa vào quy trình.',
  ],
  [
    'Team bắt đầu từ danh mục toàn hệ thống. Với mỗi tính năng, mình xem bộ test case đã có, phần nào cần rà lại và phần nào còn thiếu.',
    'Lấy Alert Center làm ví dụ. QA kiểm tra luồng mở cảnh báo, kết quả bộ lọc, và các quyền ảnh hưởng đến những gì người dùng nhìn thấy.',
    'Case còn đúng thì giữ. Case thiếu thì bổ sung. Khi quy tắc thay đổi, team tìm lại các case chịu ảnh hưởng để cập nhật.',
  ],
  [
    'Trước khi nhờ AI viết, QA gom yêu cầu, giao diện và các quy tắc đã xác nhận vào một Spec Pack cho Alert Center.',
    'Khi gửi Spec Pack vào Project, QA nêu rõ phạm vi cần viết. AI soạn test case và ghi nguồn cho từng kết quả mong đợi để mình kiểm tra lại.',
    'Nếu tài liệu thiếu, AI ghi lại câu hỏi mở. Những dòng đó được giữ riêng để QA tìm căn cứ hoặc hỏi người phụ trách.',
  ],
  [
    'Khi bản nháp lên bảng, QA dò từng bước và kết quả mong đợi với Spec Pack. Luồng mở chi tiết và kết quả lọc có nguồn để đối chiếu.',
    'Đến thao tác Hủy, tài liệu chưa nói rõ giữ giá trị nào. QA để case ở trạng thái chờ và hỏi BA điều gì xảy ra khi hủy trước lúc lưu.',
    'Trong ví dụ này, BA xác nhận hệ thống giữ giá trị đã lưu. QA cập nhật kỳ vọng, gắn nguồn xác nhận và đưa bộ case cho QA Lead duyệt.',
  ],
  [
    'Team lặp lại quy trình cho từng tính năng. Danh mục cho biết phần đã rà, phần còn thiếu và case cần cập nhật.',
    'Khi bàn giao, mỗi test case đã duyệt đều có nguồn để người chạy đối chiếu.',
  ],
  [
    'Ngày đầu, người hướng dẫn giao mục tiêu và tài liệu.',
    'QA mới mở môi trường training và chọn một luồng.',
    'Vào QA Academy, bạn ấy nói mình đang học tới đâu.',
  ],
  [
    'Câu đầu có thể là: hệ thống có những phần chính nào?',
    'Khi chọn Collects, QA mới hỏi cụ thể cách tìm ảnh đã thu thập.',
    'AI chỉ nguồn để bạn ấy mở tài liệu và đối chiếu với màn hình training.',
  ],
  [
    'Mỗi ngày bắt đầu với một mục tiêu nhỏ. Hôm nay mình thử tìm một ảnh đã thu thập.',
    'QA mới hỏi AI luồng tìm ảnh gồm những bước nào và xin nguồn để đọc.',
    'Sau đó bạn ấy tự chọn thiết bị và khoảng thời gian, rồi đối chiếu ảnh tìm được.',
    'Tiếp theo, nhờ AI tạo bài tập. Bạn ấy trả lời trước, rồi mới mở phần góp ý.',
    'Cuối buổi, ghi lại việc đã làm được và câu hỏi cần mang sang ngày mai.',
  ],
  [
    'Đây là một bài tập. Hai tài khoản cùng mở một ảnh. Tài khoản A thấy nút Download, còn tài khoản B thì không.',
    'QA mới tự đề xuất cách kiểm tra. Mình có thể bắt đầu bằng cách so sánh vai trò và quyền Download giữa hai tài khoản.',
    'AI nhắc một điều dễ sót. Hai tài khoản có cùng Project và cùng ngữ cảnh khi mở ảnh không?',
    'QA quay lại môi trường training để kiểm tra, ghi bằng chứng và hỏi người hướng dẫn nếu vẫn thiếu căn cứ.',
  ],
  [
    'Cuối tuần một, QA mới trình bày một luồng bằng lời của mình. Bạn ấy mở đúng màn hình, chỉ ra tài liệu đã dùng và giải thích bước mình vừa làm.',
    'Người hướng dẫn giao một bài ngắn, xem QA thao tác và hỏi vì sao chọn cách kiểm tra đó. Nhờ vậy, cả hai thấy rõ bước nào bạn ấy còn lúng túng.',
    'Buổi review chốt bạn ấy đã tự làm được gì và chọn một kỹ năng cụ thể để luyện thêm trong tuần sau.',
  ],
  [
    'Sang tuần hai, QA mới nối Collects với phần cấu hình quyền. Mình giữ nguyên ảnh và Project để so sánh dễ hơn.',
    'AI tạo hai biến thể chỉ khác một điều kiện. Một tài khoản có quyền Download, tài khoản còn lại không có.',
    'QA dự đoán trước, chạy thử trên training, rồi dùng bằng chứng giải thích vì sao kết quả có thể khác dự đoán.',
    'Người hướng dẫn xem lại điểm đoán sai và chốt nguồn nào cần đọc thêm trước bài tiếp theo.',
  ],
  [
    'Tuần ba, QA mới nhận một nhiệm vụ gần việc thật, với phạm vi nhỏ. Bạn ấy đọc yêu cầu, viết vài test case và chạy thử. AI giúp gợi ý câu hỏi và nhắc trường hợp dễ sót.',
    'Khi trình bày, QA mới chỉ rõ nguồn của kỳ vọng và đưa bằng chứng cho kết quả vừa quan sát.',
    'Người hướng dẫn dựa vào bài làm để quyết định luồng nào có thể giao tự làm và phần nào cần thêm một buổi luyện.',
  ],
  [
    'Để bắt đầu, team có thể thử cách làm test case trên một nhóm tính năng, đồng thời chạy một lộ trình QA Academy có người hướng dẫn.',
    'Với test case, mình đo mức bao phủ và tổng thời gian đến lúc duyệt. Với training, mình xem QA mới có thể tự thực hành, giải thích và chỉ nguồn đến đâu.',
    'Sau đợt thử, team dùng kết quả đó để giữ phần có ích, sửa điểm còn vướng và quyết định có nên mở rộng.',
  ],
];

export const spokenText = (text) => text
  .replace(/(^|[.!?]\s+)QA\b/gm, '$1Kiu ây')
  .replace(/\bQA\b/g, 'kiu ây');
export const cues = trainingChapters.map((chapter, index) => {
  const lines = paragraphs[index];
  const end = trainingChapters[index + 1]?.start ?? 300;
  if (lines.length !== chapter.beats.length) throw new Error(chapter.title);
  const text = spokenText(lines.join('\n'));
  if (text.length > 500) throw new Error(`${chapter.title}: ${text.length} characters`);
  return { id: String(index + 1).padStart(2, '0'), title: chapter.title,
    start: chapter.start, end, lines, text };
});
