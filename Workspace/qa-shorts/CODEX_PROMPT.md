# Prompt cho Codex: dựng video ngắn 360 Plus bằng giọng Edge TTS

Dán phần trong khung dưới vào Codex (mở Codex trong thư mục `F:\Claude\Workspace\qa-shorts`). Thay phần `<<< >>>` bằng yêu cầu thật.

````text
Bạn làm việc trong project Remotion `F:\Claude\Workspace\qa-shorts` (video dọc 1080x1920, 30 fps). Nhiệm vụ: dựng một video ngắn mới giống hai clip đã có (`src/clips/testcase`, `src/clips/training`), dùng giọng Edge TTS miễn phí `vi-VN-HoaiMyNeural`. Không dùng ElevenLabs, Voicebox hay dịch vụ TTS nào khác. Không in hay lưu mật khẩu, token, cookie.

## Yêu cầu của lần này
- Tên clip (thư mục): <<<ten-clip, chữ thường, không dấu>>>
- Lời đọc đã được người dùng duyệt, GIỮ NGUYÊN CHỮ, không tự sửa hay thêm câu:
<<<danh sách câu, mỗi câu một dòng, đánh số>>>
- Hook (hiện trên đầu, không đọc, tối đa 7 chữ): <<<hook>>>
- Ý tưởng hình / concept: <<<mô tả ngắn, ví dụ "lộ trình 3 tuần">>>

## Đọc trước khi làm (mỗi file đọc một lần)
1. `HANDOFF.md` (cấu trúc, lệnh, bài học) và `STYLE_PROMPT.md` (quy tắc thiết kế).
2. `src/clips/training/` (script.json, script.ts, Scenes.tsx, sfx.ts, index.tsx) làm mẫu; `src/kit/*` (Sub, Hook, In, Lift, Pointer, ui, Fx, EndCard, VoiceTrack); `src/theme.ts`, `src/anim.ts`, `src/Root.tsx`, `src/lexicon.json`.
3. `scripts/tts.mjs`, `scripts/edge.mjs`, `scripts/lexicon.mjs`, `scripts/timing.mjs`.

## Các bước
1. Tạo `src/clips/<ten>/script.json`: `{ "voice": "vi-VN-HoaiMyNeural", "rate": "+10%", "voiceStart": 56, "hook": "...|...", "hookUntil": 60, "sentences": [{ "role": "dẫn", "say": "...", "sub": "...", "gap": 0.4 }] }`.
   - `sub` là phụ đề: tối đa 2 dòng, mỗi dòng khoảng 26 ký tự trở xuống, `|` xuống dòng, `*từ*` là từ nhấn màu. Không đặt dấu phẩy ngay sau từ nhấn (sẽ hở chữ). Phụ đề ngắn hơn lời đọc, giữ ý chính.
   - `gap` là giây nghỉ sau câu (0.35 đến 0.7).
2. Thêm cách đọc các thuật ngữ vào `src/lexicon.json` (ví dụ QA = "kiu ây", `cs: true` cho từ viết tắt như QA, BA, AI để không đọc nhầm chữ thường). Giữ các mục sẵn có.
3. Thêm npm script `tts:<ten>` vào `package.json`, rồi chạy `node scripts/tts.mjs <ten>`. Lệnh này tạo `public/<ten>/s01.mp3...` và `src/clips/<ten>/timing.json` (thời điểm từng câu, `endStart`, `total`). Edge TTS đôi khi timeout: script đã tự thử lại.
4. Tạo `src/clips/<ten>/script.ts` (copy từ training, bỏ phần ánh xạ `OLD`/`nw` nếu không cần, giữ `sc(n)` = câu thứ n), `pointer.ts`, `sfx.ts`, `Scenes.tsx`, `index.tsx`. Đăng ký hai composition `<ten>` và `<ten>-sheet` trong `src/Root.tsx`.
5. Dựng cảnh trong `Scenes.tsx` theo thời điểm câu (`sc(n).start/end`), mỗi cảnh một khối `Scene` (trượt vào/ra), mỗi thẻ dùng `In`, `Rise`, `Card`, `Chip`, `Txt`, `Bar`, `IconBox`, v.v. Mỗi câu đọc phải có hình tương ứng xuất hiện cùng lúc.
6. `npx tsc --noEmit` phải sạch.
7. Kiểm bố cục bằng ảnh: `npx remotion still src/index.ts <ten>-sheet out/<ten>-sheet.png` (đặt danh sách khung `*_SHEET` trong index.tsx, 16 đến 20 khung, mỗi câu ít nhất một khung) rồi MỞ ẢNH XEM. Với cảnh dày chữ, chụp thêm một khung full-scale: `npx remotion still src/index.ts <ten> out/x.png --frame=N` (chọn khung giữa câu, không chọn khung đang mờ chuyển cảnh). Sửa mọi chữ tràn khung, phụ đề quá 2 dòng, thẻ đè nhau, nội dung ngoài vùng an toàn.
8. Render: `npx remotion render src/index.ts <ten> out/<ten>.mp4 --codec=h264 --crf=18`. Lệnh này chạy lâu (vài phút), chạy nền. Kiểm giải mã bằng ffmpeg tại `F:\Claude\Workspace\thu_video_deps\imageio_ffmpeg\binaries\ffmpeg-win-x86_64-v9.0.2.exe` (`-v error -i file -f null -` phải không in lỗi; đọc Duration và có luồng audio).
9. Copy MP4 và một thumbnail jpg (ffmpeg `-ss 1 -frames:v 1`) sang `F:\Claude\Reports\`. Tên: `360Plus_Short_<Ten>_HoaiMy.mp4`.
10. Commit và push CHỈ file nguồn của clip (`src/clips/<ten>`, `public/<ten>`, `src/Root.tsx`, `package.json`, `scripts` nếu đổi, `HANDOFF.md`). KHÔNG commit file MP4 hay thư mục `out/`. Không `git add -A`; không force-push; không đổi các clip khác.

## Quy tắc thiết kế (đã chốt, chi tiết ở STYLE_PROMPT.md)
- Nền sáng `#FAF8F4`, thẻ trắng, chữ `#1F2429`, màu nhấn chàm `#3E5192` đến `#6076C2`. Dùng `theme.ts`, không tự đặt màu mới.
- Vùng an toàn: x 140 đến 940, y 170 đến 1630. Phụ đề ở top 190, chữ 60. Hook chữ 76.
- Chuyển động: dùng `snap` cho gần hết mọi thứ; `pop` chỉ cho logo và nút. `Lift` (làm mờ nền và nhấc một thẻ) tối đa 1 đến 3 lần mỗi clip. Thẻ cuối dùng `EndCard`.
- Mọi giao diện trong video là minh họa dựng bằng code. KHÔNG bịa số liệu, kết quả, tên tính năng hay quyền hạn thật. Chỉ dùng chữ có trong lời đã duyệt. KHÔNG thêm nhãn "Minh họa".
- Chữ trong thẻ không được tràn: tính chiều cao thẻ theo số dòng (chữ 40 đến 46 px, khoảng 26 đến 30 ký tự mỗi dòng trong thẻ rộng 800).

## Lưu ý kỹ thuật
- Đừng truyền `style={{ transform: ... }}` vào `In` (ghi đè hiệu ứng vào); đặt transform ở phần tử con.
- Dùng công cụ ghi file cho file có ký tự `\` hoặc regex; tránh `node -e` và heredoc dài chứa `\`.
- Mỗi lệnh chờ tối đa 10 giây khi dùng công cụ trình duyệt; render dài thì chạy nền.
- Lời tiếng Việt viết bằng UTF-8; khi cần gửi JSON tiếng Việt qua shell, ghi ra file rồi đọc.

## Báo cáo cuối (tiếng Việt, ngắn, kết quả trước)
Nêu đường dẫn MP4 và thumbnail, độ dài, kết quả kiểm giải mã, mã commit. Nói rõ phần CHƯA kiểm: bạn không nghe được âm thanh nên cách đọc thuật ngữ, nhạc và âm hiệu là việc của người dùng; bạn chỉ xem hình qua ảnh tờ khung, chưa xem video chạy liền. Không khẳng định điều chưa kiểm chứng.
````
