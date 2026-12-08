# Plan dựng video 360 Plus QA bằng Remotion

Đầu ra đầu tiên là đoạn 00:20–00:32 của video CEO, dài 12 giây, 1280×720, 30 fps. Dùng chính âm thanh đã trộn của bản hiện tại để khớp giọng đọc tiếng Việt, nhạc nền và lời dẫn.

| Trong clip | Nội dung | Kỹ thuật |
|---|---|---|
| 0–3 giây | Thư đưa tài liệu vào Spec Pack | Ba thẻ chuyển động rồi gom lại. |
| 3–7 giây | Project tạo test case nhận Spec Pack | Quay vùng prompt và phản hồi. Cắt phần chờ, trượt cửa sổ vào nhẹ. |
| 7–12 giây | Workbook xuất hiện | Quay workbook mở trong Excel. Zoom vào vùng Steps, Expected Result và Source. |

Bản mẫu ChatGPT dùng hai cảnh dựng theo giao diện chat hiện tại: Project 360 Plus Test Case Enhanced nhận Alert Center Spec Pack và bản xem trước workbook Rev06. Hai dòng test case là dữ liệu mẫu. Cả hai cảnh có nhãn “Minh họa giao diện ChatGPT”. Giữ giọng đọc và nhạc trong bản hiện có.

## Render lại

Chạy npm.cmd ci tại thư mục dự án. Hình Thư nằm trong public/thu.png. Chuẩn bị public/original-mix.wav bằng cách trích âm thanh từ 00:20 tới 00:32 của Reports/360Plus_AI_QA_Thu.mp4, ví dụ chạy từ thư mục này:

    ffmpeg -ss 20 -i ../../Reports/360Plus_AI_QA_Thu.mp4 -t 12 -vn -c:a pcm_s16le public/original-mix.wav

    npx remotion render src/index.jsx ThuPreview ../../Reports/360Plus_AI_QA_Thu_Remotion_ChatGPT_Preview.mp4 --codec=h264

Nếu Chrome cài sẵn không kết nối được với renderer, dùng trình duyệt do Remotion quản lý: chạy npx remotion browser ensure rồi render lại. Render video dùng profile headless riêng, không dùng tab Chrome đã đăng nhập để render.

Để dùng màn hình thật, lưu hai clip đã cắt vào public/test-case.mp4 và public/workbook.mp4. Tạo footage.json chứa {"footage":"test-case.mp4","workbookFootage":"workbook.mp4"} và truyền --props=footage.json khi render. Cảnh Project cần ít nhất 4 giây, workbook cần ít nhất 5,4 giây. Hai cảnh được tắt tiếng để giữ nguyên lời đọc và nhạc.

Kiểm tra khung đầu, điểm chuyển và vùng zoom. Giải mã toàn bộ MP4 và xác nhận đúng thời lượng, có cả hình và tiếng.

## Video đầy đủ

Composition `ThuFull` dựng 122 giây hình ảnh ở 1280×720, 30 fps. Các mốc theo bản thu gốc:

| Thời gian | Cảnh |
|---|---|
| 00:00–00:20 | Thư nhận yêu cầu mới và gom nguồn vào Spec Pack |
| 00:20–00:32 | Mẫu đã duyệt: Project và workbook Rev06 |
| 00:32–00:59 | Đối chiếu test case và xác nhận trường hợp Hủy |
| 00:59–01:09 | Thư vào QA Academy |
| 01:09–01:23 | Cảnh quay bài học Collects: câu hỏi, ví dụ và tài liệu |
| 01:23–01:35 | Cảnh quay quiz về Download và phản hồi của AI Mentor |
| 01:35–02:02 | QA review và đề xuất thử trên một feature |

Hai clip đã cắt nằm ở `public/academy-collects.mp4` (14 giây) và `public/academy-quiz.mp4` (12 giây). Nguồn là bản ghi LICEcap của vùng nội dung chat. Tệp `academy-footage.json` trỏ tới hai clip. Các tệp media cục bộ trong `public/` được loại khỏi Git.

Tại thư mục dự án, chuẩn bị âm thanh dùng khi xem trong Remotion Studio:

    ffmpeg -i ../../Reports/360Plus_AI_QA_Thu.mp4 -vn -c:a pcm_s16le public/full-mix.wav

Xuất hình trong Remotion rồi ghép nguyên luồng AAC từ bản gốc để giữ đúng giọng đọc và nhạc nền:

    npx remotion render src/index.jsx ThuFull out/thu-full-picture.mp4 --props=academy-footage.json --codec=h264 --muted
    ffmpeg -i out/thu-full-picture.mp4 -i ../../Reports/360Plus_AI_QA_Thu.mp4 -map 0:v:0 -map 1:a:0 -c copy -movflags +faststart ../../Reports/360Plus_AI_QA_Thu_Remotion_Full.mp4

## Lời đọc Edge TTS

`narrate-edge.ps1` dùng cùng giọng nữ đa ngôn ngữ `en-US-EmmaMultilingualNeural` cho lời tiếng Việt và các đoạn tiếng Anh “Spec Pack”, “test case” và “Q A Academy”. Lời dẫn và mốc lấy từ `Workspace/thu_video_media/data.json`. Tệp nhạc nền riêng là `Workspace/thu_video_media/music.wav`.

    .\narrate-edge.ps1 -Synthesize
    .\narrate-edge.ps1

Bước đầu tạo các đoạn MP3 qua Edge TTS vào `out/edge-narration`. Bước sau ghép lời theo thời lượng từng cảnh, trộn nhạc và chép nguyên luồng hình của bản Remotion vào `Reports/360Plus_AI_QA_Thu_Remotion_EdgeTTS_Smooth.mp4`. Bản này thu ngắn khoảng nghỉ giữa các đoạn Việt/Anh, thêm fade biên 4 ms và cân âm lượng “Spec Pack”, “test case” với lời dẫn liền kề.

## Một câu chuyện QA dùng AI

`QAStory` gộp hai luồng vào một video 71 giây để trình chiếu, ngang 1280×720, 30 fps. Nhân vật trong câu chuyện là QA. Mọi thao tác đều được minh họa bằng đồ họa dựng trong Remotion. Chuyển cảnh, tiến trình, thẻ, điểm nhấn cột và đường nối chuyển động theo frame. Bản duyệt dùng lời dẫn trên màn hình và nhạc nền, chờ chọn giọng đọc.

| Mốc | Việc người xem nhìn thấy |
|---|---|
| 00:00–00:15 | Yêu cầu Alert Center đến, QA gom nguồn rồi đưa Spec Pack vào Project |
| 00:15–00:34 | AI tạo bản nháp; QA đối chiếu một dòng case và đưa câu hỏi chưa rõ cho BA |
| 00:34–00:52 | Hai tài khoản nhìn thấy khác nhau; QA trả lời quiz và AI góp ý |
| 00:52–01:11 | QA xác minh, duyệt; đề xuất thử tạo case và onboarding trên một tính năng |

    npx remotion render src/index.jsx QAStory out/qa-story-picture.mp4 --codec=h264
    ffmpeg -i out/qa-story-picture.mp4 -i ../thu_video_media/music.wav -map 0:v:0 -map 1:a:0 -c:v copy -af "volume=13dB,afade=t=in:d=0.5,afade=t=out:st=69:d=2" -c:a aac -b:a 160k -t 71 -movflags +faststart ../../Reports/360Plus_QA_AI_Story_Motion.mp4

## Bản minh họa thao tác

`QAWorkflow` là bản mở rộng 75 giây dùng các giao diện tự vẽ, không dùng cửa sổ ứng dụng, ảnh chụp hoặc đoạn quay. Chữ trên màn hình chỉ giữ tiêu đề, nhãn thao tác và dữ liệu cần đọc trong giao diện. Nhạc nền lấy từ bản gốc. Giọng đọc sẽ thêm sau. Bản 43 giây lưu ở `Reports/360Plus_QA_AI_Workflow_Illustrated.mp4`, nguồn tương ứng ở commit `b130f0d`.

- 00:00–00:07: Mở trên bản nháp và câu hỏi vì sao chưa thể chạy ngay.
- 00:07–00:23: QA gom nguồn, gửi Spec Pack và nhận từng dòng test case.
- 00:23–00:43: QA đối chiếu ba cột, hỏi BA về trường hợp Hủy, nhận quy tắc của ví dụ rồi cập nhật đúng dòng.
- 00:43–01:08: Hai tài khoản thấy nút Download khác nhau. QA Academy gợi ý kiểm tra, sau đó QA đối chiếu Project, loại ảnh, quyền và quy tắc hiển thị trong ví dụ.
- 01:08–01:15: Đề xuất thử tạo case và onboarding trên một tính năng, đo kết quả rồi mới mở rộng.

    npx remotion render src/index.jsx QAWorkflow out/qa-workflow-expanded-picture.mp4 --codec=h264
    ffmpeg -i out/qa-workflow-expanded-picture.mp4 -i ../thu_video_media/music.wav -map 0:v:0 -map 1:a:0 -c:v copy -af "volume=13dB,afade=t=in:d=0.5,afade=t=out:st=73:d=2" -c:a aac -b:a 160k -t 75 -movflags +faststart ../../Reports/360Plus_QA_AI_Workflow_Expanded.mp4

## Video test case và training QA mới · 5 phút

`QATraining` là bản 300 giây ở 1280×720, 24 fps. Dữ liệu cảnh nằm ở `src/qa-training-story.js`. Giao diện bảng tính, lịch, chat, Collects và nhật ký đều tự vẽ. Bản này có nhạc nền và chưa có giọng đọc.

| Mốc | Trọng tâm |
|---|---|
| 00:00–01:44 | Giới thiệu hai luồng, xây và cập nhật test case cho toàn bộ tính năng, duyệt bản nháp theo nguồn |
| 01:44–02:09 | Ngày đầu, mục tiêu tuần và cách hỏi AI để tìm hiểu hệ thống |
| 02:09–02:36 | Một buổi training: mục tiêu, hỏi AI, thực hành, trả lời rồi ghi lại điểm vướng |
| 02:36–03:05 | Bài tập Download: QA tự nghĩ, AI góp ý, QA xác minh |
| 03:05–04:33 | Người hướng dẫn rà tuần 1; tuần 2 luyện biến thể; tuần 3 nhận nhiệm vụ nhỏ |
| 04:33–05:00 | Phạm vi thử và cách đánh giá trước khi mở rộng |

    npx remotion render src/index.jsx QATraining out/qa-training-five-picture.mp4 --codec=h264

Ghép ba lượt nhạc nền gốc bằng chuyển tiếp 3 giây, chép nguyên luồng hình từ Remotion:

    ffmpeg -i out/qa-training-five-picture.mp4 -i ../thu_video_media/music.wav -filter_complex "[1:a]asplit=3[a][b][c];[a][b]acrossfade=d=3[ab];[ab][c]acrossfade=d=3,atrim=duration=300,volume=13dB,afade=t=in:d=0.5,afade=t=out:st=297:d=3[m]" -map 0:v:0 -map "[m]" -c:v copy -c:a aac -b:a 160k -t 300 -movflags +faststart ../../Reports/360Plus_QA_AI_Training_5Min.mp4

### Bản nâng cấp chuyển động

Giữ 300 giây, 13 chương và 41 nhịp nội dung. Composition hiện hành dùng cảnh chồng 16 khung khi chuyển chương, thẻ đi theo hai hướng luân phiên, đường quét theo màu cảnh, và chữ tiêu đề mở dần. Trong giao diện có vùng chọn chạy qua từng dòng, thao tác chuyển tệp Spec Pack, trạng thái AI đang đọc nguồn, phản hồi nhấp chuột và chỉ báo từ ngày đầu tới tuần 3. Không thêm giọng đọc. Âm hiệu tự tạo nhấn nhẹ vào điểm cắt và thao tác.

    npx remotion render src/index.jsx QATraining out/qa-training-motion-picture.mp4 --codec=h264
    node make-training-cues.mjs
    ffmpeg -i out/qa-training-bed.m4a -i out/qa-training-cues.wav -filter_complex "[0:a][1:a]amix=duration=first:normalize=0[a]" -map "[a]" -c:a aac -b:a 160k out/qa-training-motion-bed.m4a
    ffmpeg -i out/qa-training-motion-picture.mp4 -i out/qa-training-motion-bed.m4a -map 0:v:0 -map 1:a:0 -c copy -movflags +faststart ../../Reports/360Plus_QA_AI_Training_5Min_Motion.mp4

`out/qa-training-bed.m4a` là nhạc nền 300 giây từ lệnh ghép ba lượt nhạc ở mục trên, xuất riêng luồng `[m]`. Bản 5 phút lần đầu dùng nguồn ở commit `37ea1b5`.

### Format dùng lại cho video QA

Tham chiếu người dùng chọn là kênh [@eevasapp trên TikTok](https://www.tiktok.com/@eevasapp). Chưa xem được clip từ kênh trong công cụ web, nên các quy tắc dưới đây là format tạm đang dùng cho video QA, chưa phải kết quả phân tích clip đó.

- Mở câu chuyện bằng công việc cụ thể. Đưa giao diện hoặc kết quả lên hình ngay khi nhắc đến; tiêu đề chỉ nêu việc người xem sắp thấy.
- Một nhịp kể một thao tác. Ví dụ: tệp di chuyển vào vùng đính kèm, con trỏ chọn một dòng, ô kết quả đổi trạng thái. Nhãn chỉ tên thao tác; cho giao diện đủ thời gian để đọc.
- Đổi màn hình bằng chuyển động có hướng. Giữ lớp hình cũ tới khi lớp mới đã hiện. Dùng nhấn phóng nhẹ để dẫn mắt; dành đường quét cho chỗ đổi chương.
- Giữ thước tiến độ khi cần nối nhiều cảnh. Với training, làm rõ Ngày đầu → Mỗi ngày → Tuần 1 → Tuần 2 → Tuần 3.
- Âm thanh thao tác chỉ nhấn ở các điểm chính, đặt dưới nhạc nền. Giữ nguyên trạng thái chờ chọn giọng đọc cho bản này.
