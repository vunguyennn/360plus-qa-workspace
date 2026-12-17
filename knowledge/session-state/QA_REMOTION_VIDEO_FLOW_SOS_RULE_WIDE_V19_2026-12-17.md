# Checkpoint — SOS rule video, Remotion wide v19 (2026-12-17)

Trạng thái: v20 (gộp Trigger Reference vào cùng video, sửa thẻ chồng nhau) đã render và kiểm; chờ Vu xem. File: Reports/360Plus_Set_Up_Rule_Receive_Alert_Ava_Wide_Final_v20.mp4 (4:01, 7234 khung). Không còn việc video thứ hai (đã gộp).
- File giao: `Reports/360Plus_Set_Up_Rule_Receive_Alert_Ava_Wide_Final_v19.mp4` (+ `.en.srt`, `.jpg`). 1920×1080, 30 fps, 2:53.65, h264 yuv420p tv bt709, aac 48k.
- Code: `Workspace/qa-shorts/src/clips/sos-rule/` (comp id `sos-rule`, đăng ký trong `src/Root.tsx`), giọng `scripts/sos-rule-voice.py sos-rule` (cache `public/sos-rule/raw/`), render: `npx remotion render src/index.ts sos-rule out/x.mp4 --browser-executable=... --chrome-mode=chrome-for-testing --concurrency=4 --crf=16 --pixel-format=yuv420p --color-space=bt709`.
- Đã kiểm: decode đầy đủ OK; ebur128 −17.7 LUFS, peak −2.6, LRA 3.2; 9 điểm đồng bộ giọng (năng lượng mở đầu cue cao gấp 2–4 lần trước cue); 9 khung lấy từ MP4 đã xem; ~30 khung still từng cảnh đã xem.
- CHƯA kiểm: nghe âm thanh (không nghe được), xem liền mạch cả clip, độ mượt chuyển động con trỏ.
- Việc tiếp: Vu phản hồi; nếu muốn, làm `sos-triggers` (9 trigger, bản đồ tự vẽ Geofence/Proximity/Route).

**2026-12-17 · v21**. Replaced the hand-drawn 360 Plus logo in the web header, email and end card with the supplied PlusLogo. Adjusted the email padding for the asset. The v20 original remains intact. AAC stream and English SRT hashes match v20. Delivered Reports/360Plus_Set_Up_Rule_Receive_Alert_Ava_Wide_Final_v21 with MP4, .en.srt and JPG.
- 108 stills, 11 encoded samples, native-size checks of all three logo placements. 7,234 frames decoded without errors. 241.133 s, 1080p 30 fps H.264 TV BT.709, AAC 48 kHz. −17.5 LUFS, 3.2 LU LRA and peak −2.3 dBFS. 47/47 cues aligned and 90 caption chunks matched. No listening or continuous playback review.
