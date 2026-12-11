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

Đã đối chiếu năm clip trên tab TikTok người dùng chia sẻ. Các mốc sau là khung đã quan sát, không phải phép đo từng điểm cắt.

| Tham chiếu | Quan sát dùng lại |
|---|---|
| [Quét bốn đơn](https://www.tiktok.com/@eevasapp/video/7714954982297980212) | ~00:05 thấy chồng hộp và câu chuyện; ~00:10 app đọc từng ảnh; ~00:15 các dòng kết quả sáng lên trên phần nền đã dim. |
| [Mốc 15 ngày](https://www.tiktok.com/@eevasapp/video/7715278130398661889) | Biển mốc đặt bối cảnh trước; khoảng 00:12 vẫn nằm phía trên khi app mở cận; sau đó quay về bản đồ, mốc và kết quả. |
| [Laptop và điện thoại](https://www.tiktok.com/@eevasapp/video/7715736390092279047) | Phiếu gọi món mở chuyện; ~00:11 dòng kết quả trên máy nhận là tâm điểm; ~00:17 lùi ra để thấy kết quả ở cả hai thiết bị. |
| [Tách hóa đơn](https://www.tiktok.com/@eevasapp/video/7716218433003703560) | Đạo cụ và con số mở tình huống; khoảng 00:15 giữ biểu tượng nhỏ ở trên, phóng khối kết quả và làm tối phần không cần đọc. |
| [Ghi nhanh phong bì](https://www.tiktok.com/@eevasapp/video/7716810810323979538) | 00:00 mở bằng một đạo cụ lớn; khoảng 00:10 đạo cụ lùi lên trên khi giao diện nhập và chọn danh mục tiến vào. |

**Format mặc định** cho các video QA dạng này:

1. Mở bằng một tình huống có vật hoặc kết quả nhìn thấy được. Dùng nhãn bối cảnh ngắn, nền kem hoặc pastel và bóng nhẹ.
2. Một thao tác mỗi nhịp. Giữ vật gợi nhớ hoặc biểu tượng nhỏ khi giao diện tiến vào. Dùng chuyển động lên, thu lại, rồi cắt theo kết quả. Hiệu ứng phục vụ hành động.
3. Zoom tới vùng vừa đổi trạng thái, dim phần phụ, giữ vài giây cho người xem đọc rồi lùi ra để hiểu kết quả thuộc màn hình nào. Với bảng tính, giữ cột nhãn và làm nổi đúng dòng. Với chat, giữ nguồn ở bên cạnh.
4. Câu dẫn ngắn trong khung trắng, cạnh hoặc dưới điểm nhìn. Với bản ngang cho lead, giữ 16:9 và một tiêu điểm chính; không bê nguyên bố cục dọc hoặc hình ảnh của Eevas.
5. Với training, dùng Ngày đầu → Mỗi ngày → Tuần 1 → Tuần 2 → Tuần 3 làm vật neo theo dõi. Kết lại bằng kết quả, không kết bằng cảnh chờ.

Bản áp dụng giá trị trên: `Reports/360Plus_QA_AI_Training_5Min_Eevas.mp4`. Render bằng composition `QATraining`, thay đầu ra hình thành `out/qa-training-eevas-picture.mp4` và ghép nhạc từ `out/qa-training-motion-bed.m4a`. Bản motion tối trước đó nằm ở commit `773e9f0`.

**Giọng đọc mặc định khi người dùng yêu cầu lồng tiếng:** chọn tiếng Việt → **Lan** trên [TTSMaker](https://ttsmaker.com/vn), đối chiếu tên và mã **450 (Lan-VN)** với giao diện lúc tạo. Người dùng đã duyệt mẫu “Spec Pack”, “test case” và “QA Academy”, với một yêu cầu chỉnh cách đọc “QA” trước khi lồng tiếng.

### Lồng tiếng Lan cho bản 5 phút

`training-lan-script.mjs` giữ lời dẫn theo thứ tự các nhịp hình và lấy 13 mốc chương từ `src/qa-training-story.js`. Khi gửi văn bản để thu, đổi “QA” thành “kiu ây” để tách âm Q và A, kể cả trong “QA Academy” và “QA Lead”. Kịch bản và hình vẫn viết “QA”.

Lưu MP3 giọng Lan mã 450 theo thứ tự từ `out/lan-training/01.mp3` đến `out/lan-training/13.mp3`. Có thể đối chiếu lời và mã giọng trong lịch sử TTSMaker trước khi tải. Khi hết lượt nhanh, dùng hàng chờ miễn phí. Để xuất và kiểm tra, chạy từ thư mục dự án:

    .\mix-training-lan.ps1 -Preview
    .\mix-training-lan.ps1

Lệnh lấy nguyên luồng hình H.264 từ bản Eevas và dùng chính nhạc nền kèm âm hiệu của bản đó. Nhạc giảm nhẹ khi có lời đọc. Giọng giữ cao độ khi chỉnh nhịp cho vừa mốc chương.

### Bản chỉnh Project ChatGPT và giọng HoaiMy
Composition `QATraining` minh họa Project ChatGPT, rule test case, Spec Pack, bộ case cho automation và câu hỏi mở. Lời chương 03 trong `training-lan-script.mjs` được thu tại TTSFree bằng HoaiMy; 12 chương còn lại dùng Lan. Render hình ra `out/qa-training-chatgpt-picture.mp4`, ghép âm thanh bản Eevas vào `out/qa-training-chatgpt-bed.mp4`, sau đó chạy `mix-training-chatgpt.ps1`. Bản xuất `Reports/360Plus_QA_AI_Training_5Min_ChatGPT.mp4`; bản Lan cũ giữ nguyên. Chưa kiểm chứng phát âm bằng nghe.

### Kịch bản duyệt 09-12 · Bản hình minh họa
Composition `QAApproved`, dữ liệu kịch bản và shot list `src/approved-story.js`, khung tự vẽ `src/qa-approved.jsx`. 12 phân đoạn, 41 nhịp: 00:00 giới thiệu; 00:20 rà case; 00:43 Project/rule/Spec Pack; 01:06 QA review, hỏi BA; 01:31 lợi ích; 01:44 giới thiệu training; 02:09 học/thực hành/quiz; 02:36 quiz Download/gợi ý học tiếp; 03:05 review tuần 1; 03:34 tuần 2; 04:05 tuần 3; 04:33 đo thử nghiệm. Giao diện ChatGPT/Excel/Collects đều do mã tự vẽ, dữ liệu minh họa. Render `npx remotion render src/index.jsx QAApproved out/qa-approved-picture-v2.mp4 --codec=h264 --muted`, rồi `./export-approved-preview.ps1` ghép nhạc và hiệu ứng. Bản hình có phụ đề toàn bộ script, chưa có giọng mới; không dùng lời cũ vì không khớp nội dung. Cần thu lời HoaiMy rồi căn lại thời lượng phụ đề theo file thu.

### Hoài My V3 · Onboarding và review cuối kỳ

`training-hoaimy-v3.md` chứa lời dẫn và `training-v3-scenes.json` liên kết từng nhóm câu với cảnh. Edge TTS dùng `vi-VN-HoaiMyNeural` với rate `-10%`. Timestamp từng từ từ Edge TTS được dùng cho cả phụ đề trên hình và file SRT. Danh sách cảnh dùng đoạn quay thật `public/academy-collects.mp4` từ QA Academy và đồ họa cho quy trình review. Nhạc lấy từ `../thu_video_media/music.wav`. Giữ các tệp quay và nhạc để tái tạo bản dựng. Có thể dùng cache thu âm hoặc thu lại khi có quyền gửi lời dẫn.

Chạy từ `Workspace/qa-remotion-preview` với Python có `edge_tts` và FFmpeg tại `../thu_video_deps`. Chạy `python build-training-v3.py --cached-only` để dùng lại bản thu tại `out/hoaimy-v3`. Chạy cùng lệnh bỏ `--cached-only` để thu lại qua Edge TTS khi có quyền gửi lời dẫn. Sau đó chạy:

```powershell
node node_modules/@remotion/cli/remotion-cli.js render src/training-v3.jsx QATrainingV3 out/hoaimy-v3/picture.mp4 --props=out/hoaimy-v3/timing.json --concurrency=4 --codec=h264 --x264-preset=veryfast --crf=19 --muted
./export-training-v3.ps1
```

Đích xuất là `Reports/360Plus_QA_AI_Training_HoaiMy_V3.mp4` và `.srt`. Timeline lời dẫn có 39 cảnh và 56 đoạn phụ đề ở 24 fps, dài 335,250 giây. Các mốc tính theo bản thu gồm Collects (02:44), bắt đầu tuần 3 (03:20), bắt đầu review tuần 8 (04:18), agenda (04:37) và đề xuất Pass/Fail (05:06). Giấy phép Remotion trong `node_modules/remotion/LICENSE.md` phân điều kiện theo loại và quy mô tổ chức. Trạng thái giấy phép của team chưa được xác minh.

Đã giải mã toàn bộ bản xuất và xác nhận 8.046 khung H.264 ở 1280 × 720 cùng luồng AAC dài 335,250 giây. SRT trùng toàn bộ 56 cue của timeline đã dựng. Đã đối chiếu các cue với waveform lời dẫn và xem sáu khung xuất đại diện. Chưa nghe rà phát âm thủ công.

### Hoài My V6 · Onboarding 360 Plus QA Academy

Kịch bản `training-hoaimy-v6.md` giữ tám mục review của lead. Storyboard `training-v6-scenes.json` gồm 52 cảnh. Devices > Smartphone xuất hiện xuyên suốt, với sơ đồ minh họa, câu hỏi, lộ trình 8 tuần, tình huống thực hành và review cuối kỳ. Đồ họa dùng dữ liệu ví dụ.

Chạy từ thư mục này bằng Python có `edge_tts`. `python build-training-v6.py` thu bằng `vi-VN-HoaiMyNeural` qua Edge TTS khi người dùng cho phép gửi lời dẫn. Dùng `--recover` để thu lại đoạn thiếu bằng các phần ngắn hơn, hoặc `--cached-only` để dùng bản thu trong `out/hoaimy-v6`. Pipeline lấy timestamp từng từ để căn cảnh, 162 đoạn phụ đề và khoảng dừng quiz, sau đó xuất `timing.json`, `narration.wav` và `training.srt`.

```powershell
./render-training-v6.ps1
```

Remotion render các thời điểm hình hoặc phụ đề đổi trên timeline 24 fps. FFmpeg giữ mỗi khung theo đúng thời lượng đã tính từ bản thu. Nhạc dùng `../thu_video_media/music.wav` và hạ âm lượng khi có lời đọc. Bản xuất đến `Reports/360Plus_QA_Training_HoaiMy_V6.mp4` và `.srt`. MP4 có tám chapter trùng thứ tự các mục trong kịch bản. Giấy phép Remotion trong package phân theo loại và quy mô tổ chức. Trạng thái giấy phép của team chưa xác minh.

Đã xuất và giải mã toàn bộ H.264 1280 × 720, 24 fps, 23.060 khung, cùng luồng AAC. Thời lượng 960,833 giây. Practical QA Training bắt đầu ở 06:34 và Final Assessment ở 13:56. Đã xác minh đủ tám chapter trong MP4, timeline đủ tám tuần, 162 đoạn phụ đề xuất hiện trên hình và đồng bộ với waveform. Đã xem khung đại diện của cả tám mục và tám tuần. Chưa nghe rà cách phát âm thuật ngữ thủ công.

