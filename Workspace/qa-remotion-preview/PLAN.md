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
