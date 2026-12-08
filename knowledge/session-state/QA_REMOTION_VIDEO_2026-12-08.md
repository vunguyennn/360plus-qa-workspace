# 360 Plus QA · bản thử React + Remotion

- Phạm vi đã chốt: dựng đoạn 00:20–00:32. Thư gom Spec Pack, chuyển sang Project tạo test case và zoom workbook. Giữ giọng đọc và nhạc từ MP4 gốc.
- Nguồn âm thanh: Reports/360Plus_AI_QA_Thu.mp4, trích 12 giây chính xác vào public/original-mix.wav. Hình Thư lấy từ tài sản của bản trước.
- Dự án: Workspace/qa-remotion-preview. Dùng composition ThuPreview, 1280×720, 30 fps, 360 frame. Các mốc và tùy chọn footage ở PLAN.md.
- Render mẫu: Reports/360Plus_AI_QA_Thu_Remotion_Preview.mp4, 12 giây. Remotion 4.0.549 chạy được với Chrome Headless Shell do Remotion quản lý. Chrome cài sẵn đã hết thời gian chờ. MP4 giải mã thành công, có H.264 và AAC, âm thanh lấy từ video gốc.
- Cảnh quay thật: chưa ghi được. Sau khi công cụ Windows kết nối lại, đã mở chat “Viết test case Alert Center” trong 360 Plus Test Case Enhanced và xác nhận có preview workbook Rev06. Cửa sổ Chrome QA đang thu nhỏ, lớp chọn vùng của Snipping Tool chưa trả về cửa sổ có thể thao tác. Đã nhờ người dùng chỉ khôi phục cửa sổ Chrome. Người dùng chưa có footage và muốn agent tự quay.
- Hai vị trí footage: public/test-case.mp4 và public/workbook.mp4, đặt qua props footage và workbookFootage. Cảnh chưa có video nguồn hiển thị nhãn MINH HỌA ngay trong khung.
- Skill nguồn: .claude/skills/qa-remotion-video/SKILL.md.
- Phạm vi cập nhật: người dùng chọn minh họa dựa trên giao diện chat hiện tại. Hai cảnh dựng bằng React: Project 360 Plus Test Case Enhanced nhận Alert Center Spec Pack và bản xem trước workbook Rev06 với hai test case mẫu. Cả hai có nhãn minh họa. Không cần mở lại Chrome QA cho bản mẫu.
- Bản đã xuất: Reports/360Plus_AI_QA_Thu_Remotion_ChatGPT_Preview.mp4. Render theo PLAN.md. Đã giải mã đầy đủ H.264/AAC, xác nhận 1280×720, 30 fps, 360 khung hình. Đã xem các khung cảnh mở đầu, cảnh Project, điểm chuyển và zoom workbook. SHA-256 của âm thanh WAV giải mã trùng với bản Remotion trước.
- Bước tiếp theo: chờ người dùng duyệt đoạn mẫu. Phần mở rộng đã thống nhất là thay cảnh minh họa QA Academy trong video đầy đủ sau khi duyệt.
