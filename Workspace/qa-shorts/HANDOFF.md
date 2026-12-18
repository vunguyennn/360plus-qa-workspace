# Handoff · video Shorts 360 Plus QA (Remotion)

## Broadcast Events · 2026-12-18

Vu approved the [storyboard](flows/broadcast-events.md) and requested the full video. The [Ava script](src/clips/broadcast-events/script.en.json) has 98 cues across 23 scenes. The updated guide uses five additional Questionnaire references and two animated SVG characters. Use the project Python runtime to run `scripts/sos-rule-voice.py broadcast-events`, then render `flow-broadcast-events` with the bridge A5 flags. Run `scripts/broadcast-events-check.py out/be-v4.mp4` to check the encoded file against its sources and produce matching subtitles. Keep the local normalized audio and raw cache for repeatable timing.

## Bản testcase 3 phút · 2026-12-09

- Bản hiện tại dùng 17 đoạn lời đã duyệt trong `src/clips/testcase/script.json`, giọng Edge `vi-VN-HoaiMyNeural` ở tốc độ `+10%`. Tổng cộng 5.272 khung ở 30 fps. Giữ lại 12 bản thu Edge cũ và tạo thêm giọng cho đoạn 6, 9, 12, 14, 16.
- Composition `testcase-sheet` có 21 khung. Render bằng `npx remotion render src/index.ts testcase out/testcase-three-minute.mp4 --codec=h264 --crf=18`.
- Bản giao lưu tại `Reports/360Plus_Short_TestCase_HoaiMy_3Min.mp4` và `Reports/360Plus_Short_TestCase_HoaiMy_3Min_Thumbnail.jpg`.

## Bản testcase 2 phút · 2026-12-09

- Bản 2 phút dùng 12 đoạn lời đã duyệt, giọng Edge `vi-VN-HoaiMyNeural` ở tốc độ `+10%`. Tổng cộng 3.775 khung ở 30 fps.
- Câu chuyện bám theo thao tác Hủy trong Alert Center: xác định điều chưa rõ, xác nhận với BA, ghi test case và bàn giao. “Ca sáng” và “Ca chiều” là dữ liệu ví dụ, câu trả lời của BA là giả định trong kịch bản.
- Tạo lại giọng bằng `node scripts/tts.mjs testcase`. Tờ kiểm bố cục dùng composition `testcase-sheet` với 16 khung. Render MP4 bằng `npx remotion render src/index.ts testcase out/testcase-expanded.mp4 --codec=h264 --crf=18`.
- Bản giao đặt tại `Reports/360Plus_Short_TestCase_HoaiMy_Expanded.mp4` và `Reports/360Plus_Short_TestCase_HoaiMy_Expanded_Thumbnail.jpg`.

Viết 2026-12-09. Đọc file này trước, rồi làm tiếp. Mọi thứ nằm trong `F:\Claude\Workspace\qa-shorts` (đã commit và push, trừ ghi chú ở mục 8).

## 1. Người dùng muốn gì
- Dựng video dọc 1080×1920 (Shorts/TikTok/Reels) bằng Remotion, đúng style trong `STYLE_PROMPT.md` (bản sao của file `prompt-video-style-cho-ban.md` người dùng đưa). Trả lời tiếng Việt, ngắn, kết quả trước.
- Nội dung nguồn: `source-script-5min.md` (kịch bản 5 phút người dùng dán). Quyết định: **làm 2 clip**, clip 1 = test case (Luồng 1), clip 2 = training QA mới (Luồng 2). **Làm clip 1 trước, clip 2 sau khi người dùng xem clip 1.**
- Người dùng đã đưa logo: `public/logo-icon.png` (216×216, thẻ cuối dùng) và `public/logo-wordmark.png` (360×72, chưa dùng).
- Giọng đọc: ban đầu Edge TTS `vi-VN-HoaiMyNeural` (giọng nữ Việt). Người dùng đã chỉnh phiên âm các từ chuyên ngành (mục 5). **Yêu cầu mới nhất: thay giọng đọc mới (chat mới có giọng này) vào video.** Xem mục 3.
- Đã yêu cầu thêm: animation sinh động, nhạc nền vui vẻ, đổi tiếng "xẹt" (giống côn trùng bay) thành tiếng khác.

## 2. Trạng thái
| Việc | Trạng thái |
|---|---|
| Clip 1 test case | Xong bản nháp, 65,6 s: `Reports/360Plus_Short_TestCase_Draft.mp4` (+ `..._Thumbnail.jpg`). Giọng Edge HoaiMy. Người dùng đang xem và duyệt. |
| Giọng mới cho clip 1 | **Đã làm 2026-12-09**: giọng Tram ElevenLabs (không phải Voicebox: Voicebox chưa có tiếng Việt). 12 câu `public/testcase/s01..s12.mp3`, bản Edge cũ nằm trong git. Render: `Reports/360Plus_Short_TestCase_Tram.mp4` (65,2 s, đã kiểm giải mã). Chờ người dùng nghe. Lời giữ nguyên chữ gốc (không dùng phiên âm lexicon Edge); nếu Tram đọc sai QA/BA/AI/Spec Pack thì cần tạo lại câu đó. Tạo trên ElevenLabs qua Chrome, tốn nhiều hơn 1 credit/ký tự (12 câu, 761 ký tự, gói free). |
| Clip 2 training | **Dựng 2026-12-09, bản 24 câu, giọng Tram ElevenLabs** (người dùng duyệt lời nguyên văn, sau đó chọn Tram; 125,4 s). Render: Reports/360Plus_Short_Training_Tram.mp4 (bản giọng Edge HoaiMy cũ: Reports/360Plus_Short_Training_HoaiMy.mp4). Chờ người dùng nghe. Lời giữ nguyên chữ gốc, không dùng phiên âm lexicon. 24 câu tốn khoảng 1.600 credit (1 credit/ký tự, còn khoảng 7.600). Giọng Edge cũ nằm trong git (commit ef43292). Code: src/clips/training/ (`sc(n)` = 14 câu cũ, `nw(k)` = câu thứ k). Nhạc, âm hiệu, con trỏ chưa nghe/xem lại bằng mắt. |

## 3. Việc cần làm ngay: thay giọng mới vào clip 1 (rồi dùng cho clip 2)
Mọi cảnh bám theo thời điểm từng câu (`timing.json`), nên đổi giọng thì chỉ cần tạo lại timing, hình tự chạy theo.
1. Tạo file thoại cho từng câu trong `src/clips/testcase/script.json` (trường `say`, đúng thứ tự), lưu `public/testcase/s01.mp3` … `s12.mp3` (mp3/wav/m4a đều được, tên `sNN`). Phiên âm trong `src/lexicon.json` chỉ dành cho giọng Edge tiếng Việt: giọng mới có thể đọc "QA", "BA", "Spec Pack", "Automation" đúng sẵn hoặc cần cách viết khác, hãy thử rồi báo người dùng nghe.
   - Chat mới có MCP `voicebox` (`voicebox_speak`, `voicebox_list_profiles`, `voicebox_capabilities`...). Kiểm `voicebox_capabilities` xem có xuất file âm thanh từng câu không; nếu chỉ phát ra loa thì nhờ người dùng xuất file hoặc tìm công cụ xuất file.
2. `node scripts/timing.mjs testcase` (đo độ dài file, ghi lại `src/clips/testcase/timing.json`; `voiceStart` 56 khung và `gap` từng câu lấy từ `script.json`).
3. `npx tsc --noEmit`, rồi `npx remotion still src/index.ts testcase-sheet out/testcase-sheet.png` và xem ảnh (chữ rớt dòng, phụ đề che nội dung).
4. Render: `npx remotion render src/index.ts testcase out/testcase.mp4 --codec=h264 --crf=18` (khoảng 7 phút, chạy nền). Nếu chỉ đổi tiếng mà hình không đổi: render âm thanh `npx remotion render src/index.ts testcase out/a.aac --codec=aac` rồi ghép bằng ffmpeg `-map 0:v -map 1:a -c:v copy`.
5. Kiểm: giải mã đủ (`ffmpeg -v error -i x.mp4 -f null -`), có hình và tiếng, thời lượng, thumbnail lấy từ chính MP4 (`-ss 1.5 -frames:v 1`). Copy MP4 và thumbnail vào `Reports/`. Commit + push (chỉ file của batch này).
6. Nếu giọng dài hơn nhiều, thẻ cuối và nhạc tự co giãn theo `timing.total`; nhạc dài 76 s, nếu video vượt thì tăng `SECONDS` trong `scripts/make-music.mjs` rồi chạy lại.

## 4. Cấu trúc và lệnh
```
Workspace/qa-shorts/
  src/theme.ts anim.ts font.ts Root.tsx index.ts lexicon.json
  src/kit/   In Lift Sub Hook EndCard VoiceTrack Pointer Fx ui
  src/clips/testcase/  script.json timing.json script.ts Scenes.tsx pointer.ts sfx.ts index.tsx
  src/clips/training/  script.json (nháp, chưa có Scenes)
  scripts/   tts.mjs (Edge TTS) timing.mjs lexicon.mjs edge.mjs make-music.mjs make-sfx.mjs pron-check.mjs
  public/    logo-*.png, testcase/sNN.mp3, sfx/*.mp3, music.mp3 (gitignored, tạo bằng make-music)
  out/       gitignored (render, ảnh tờ khung)
```
- Cài: `npm install` (đã cài). Render từ thư mục `Workspace/qa-shorts`. Tờ khung: composition `<clip>-sheet`. Composition: `testcase` (và `training` khi dựng).
- ffmpeg: `Workspace/thu_video_deps/imageio_ffmpeg/binaries/ffmpeg-win-x86_64-v9.0.2.exe`. Edge TTS: `Workspace/thu_video_deps/bin/edge-tts.exe` với `PYTHONPATH=Workspace/thu_video_deps` (script đã lo; websocket hay hết giờ, `edge.mjs` tự thử lại 4 lần).
- Nhạc tự tạo: `node scripts/make-music.mjs`. Âm hiệu: `node scripts/make-sfx.mjs` (pop, click, swipe, chime, ding).

## 5. Phiên âm giọng Edge (từ điển `src/lexicon.json`)
Người dùng đã chốt: test case → "tét cây" (và "case" đứng riêng → "cây"), Spec Pack → "pếch pách", Project → "prồ chéch", Alert Center → "ờ lớt xen tờ", 360 Plus → "ba sáu mươi plớt", Automation → "âu tô mây sần". Còn lại do tôi chọn, **chưa ai nghe kiểm**: QA "kiu ây", BA "bi ây", AI "ây ai", ChatGPT "chát gi pi ti", Collects "cô lếch", Download "đao lốt", review "ri viu", team "tim". Mới thêm cho clip 2, cũng chưa kiểm: Academy "a ca đê mi", quiz "quýt", Mentor "men tơ". Chỉ đổi đúng từ in hoa QA/BA/AI (để "ba", "ai" tiếng Việt không bị đổi).

## 6. Clip 1: lời và phụ đề (từ `script.json`)
Hook khung 0: "Test case / còn **thiếu** gì?" (hết ở khung 60). Giọng vào khung 56.

| # | Lời (say) | Phụ đề (sub) | Nghỉ sau (s) |
|---|---|---|---|
| 1 | Hệ thống 360 Plus ngày càng nhiều tính năng. | 360 Plus ngày / càng *nhiều tính năng* | 0.4 |
| 2 | Với mỗi tính năng, QA cần biết đã có case nào, và còn thiếu gì. | Đã có case nào? / Còn *thiếu* gì? | 0.4 |
| 3 | Khi yêu cầu thay đổi, case cũng phải cập nhật. | Yêu cầu đổi, / case *cập nhật* | 0.4 |
| 4 | AI giúp chuẩn bị bản nháp nhanh hơn. | AI chuẩn bị / *bản nháp* nhanh hơn | 0.7 |
| 5 | Đầu tiên, QA tạo một Project trong ChatGPT, và gắn quy chuẩn viết test case của team. | Project ChatGPT / + *quy chuẩn* của team | 0.4 |
| 6 | Với Alert Center, QA đưa vào Spec Pack gồm yêu cầu, giao diện và các quy tắc. | Spec Pack / *Alert Center* | 0.4 |
| 7 | AI viết test case, và ghi nguồn cho từng kỳ vọng. | Mỗi kỳ vọng / đều có *nguồn* | 0.7 |
| 8 | Nếu Spec Pack còn thiếu thông tin, AI liệt kê câu hỏi thay vì tự giả định. | Thiếu thông tin? / AI *hỏi lại* | 0.35 |
| 9 | Ví dụ: người dùng chọn Hủy trước khi lưu thì sao? | Chọn *Hủy* trước / khi lưu thì sao? | 0.4 |
| 10 | QA trao đổi với BA, rồi ghi câu trả lời và nguồn xác nhận vào test case. | BA trả lời, / ghi *nguồn xác nhận* | 0.7 |
| 11 | Cuối cùng, QA review phạm vi, các bước và kết quả mong đợi, rồi bàn giao cho team automation. | QA review rồi / *bàn giao* automation | 0.6 |
| 12 | AI hỗ trợ soạn thảo. QA và BA xác nhận, và chịu trách nhiệm kết quả cuối. | AI soạn thảo. / QA và BA *xác nhận* | 0.4 |

Cảnh: A (câu 1–4) bảng danh mục tính năng + AI soạn nháp; B (5–7) Project ChatGPT, Spec Pack, bảng test case có cột Nguồn (nhấc cột Nguồn ở câu 7); C (8–10) câu hỏi "Hủy trước khi lưu", BA trả lời, test case cập nhật (nhấc thẻ câu hỏi ở câu 9); D (11–12) QA review 3 mục, bàn giao automation, hai thẻ vai trò; thẻ cuối: logo 360 xoay, "360° Plus", "AI soạn nháp, QA và BA xác nhận", viên "Thử với một nhóm tính năng", nút "Thử quy trình test case" (chữ CTA là tôi tự đặt, chưa có trang web).

## 7. Clip 2: lời nháp và kế hoạch cảnh
Hook: "QA mới vào team, / học từ **đâu**?". Concept riêng: **lộ trình 3 tuần** (đường đi/tiến độ Tuần 1 → 2 → 3). Khác concept bảng kiểm kê của clip 1.

| # | Lời (say) | Phụ đề (sub) | Nghỉ sau (s) |
|---|---|---|---|
| 1 | Một QA mới vừa vào team: hệ thống nhiều tính năng, tài liệu thì rất nhiều. | QA mới vào team, / *nhiều* thứ cần học | 0.4 |
| 2 | Người hướng dẫn đặt mục tiêu tuần đầu, và giới thiệu QA Academy. | Mục tiêu tuần đầu / + *QA Academy* | 0.4 |
| 3 | Bạn ấy chọn Collects làm phần học đầu tiên. | Phần đầu tiên: / *Collects* | 0.7 |
| 4 | Mỗi ngày: học một nội dung, thực hành, rồi làm quiz ngắn. | Học, thực hành, / làm *quiz* ngắn | 0.4 |
| 5 | AI chỉ ra điểm cần ôn, và gợi ý bài học tiếp theo. | AI chỉ điểm *cần ôn* / gợi ý bài *tiếp theo* | 0.7 |
| 6 | Quiz về Download: hai tài khoản cùng mở một ảnh. | Cùng một ảnh, / hai tài khoản | 0.35 |
| 7 | Tài khoản A thấy nút Download, tài khoản B thì không. | A thấy *Download* / B thì *không* | 0.5 |
| 8 | Bạn ấy trả lời: so sánh vai trò và quyền Download. | So sánh *vai trò* / và *quyền* | 0.4 |
| 9 | AI góp ý thêm: kiểm tra cả Project và ngữ cảnh. | Kiểm tra cả *Project* / và *ngữ cảnh* | 0.7 |
| 10 | Cuối tuần, QA mới trình bày lại một luồng đã thực hành, cùng người hướng dẫn chọn mục tiêu tuần sau. | Cuối tuần: / chọn *mục tiêu* mới | 0.7 |
| 11 | Tuần hai, tình huống nhiều điều kiện hơn. Học, quiz, rồi xác minh trên môi trường training. | Tuần hai: / nhiều *điều kiện* hơn | 0.7 |
| 12 | Tuần ba, nhận một nhiệm vụ nhỏ: đọc yêu cầu, đề xuất test case, chạy thử một luồng. | Tuần ba: / *nhiệm vụ nhỏ* | 0.4 |
| 13 | Xong thì trình bày bài làm và bằng chứng cho người hướng dẫn review. | Trình bày *bằng chứng* / để review | 0.7 |
| 14 | Team có thể thử với một nhóm tính năng, rồi dựa vào kết quả thực tế để điều chỉnh. | Thử một nhóm tính năng, / rồi *điều chỉnh* | 0.4 |

Kế hoạch cảnh (chưa dựng):
- Thanh tiến độ "Tuần 1 · Tuần 2 · Tuần 3" cố định ở y ≈ 520–600, tuần hiện tại sáng lên, xuyên suốt clip.
- Câu 1–3: đống tài liệu chồng lên, thẻ QA Academy với "Mục tiêu tuần đầu", danh sách phần học, chọn Collects.
- Câu 4–5: vòng ngày Học → Thực hành → Quiz (3 vòng tròn nối nhau, bước đang chạy sáng lên), thẻ AI "Điểm cần ôn" + "Bài tiếp theo".
- Câu 6–9: quiz Download: hai thẻ tài khoản A và B cùng một ảnh, A có nút Download, B không (nhấc cặp này ở câu 7), bong bóng trả lời của QA, góp ý của AI (chip Project, ngữ cảnh).
- Câu 10: cuối tuần, QA mới và người hướng dẫn xem lại (nội dung đã học, kết quả quiz, điểm còn vướng) → mục tiêu tuần sau.
- Câu 11: tuần 2, chip điều kiện (vai trò, Project, ngữ cảnh), Học → Quiz → Xác minh, nhãn "Môi trường training".
- Câu 12–13: tuần 3, nhiệm vụ nhỏ (đọc yêu cầu, đề xuất test case, chạy thử một luồng) rồi trình bày bằng chứng cho người hướng dẫn review.
- Câu 14: đề xuất thử một nhóm tính năng, rồi điều chỉnh. Thẻ cuối dùng lại `EndCard` (đổi tagline/viên/CTA).
- Đừng bịa số hay kết quả: kịch bản không có con số nào; mọi giao diện là minh họa dựng bằng code,.

## 8. Quy tắc thiết kế đã chốt (chi tiết ở `STYLE_PROMPT.md`)
- Nền sáng ấm `#FAF8F4`, thẻ trắng, chữ `#1F2429`, màu nhấn chàm `#3E5192 → #6076C2` (bộ mặc định; người dùng chưa đưa bộ màu riêng). Logo thật màu xanh dương sáng hơn bộ này: hỏi người dùng có muốn đổi bộ màu theo logo không.
- Vùng an toàn x 140–940, y 170–1630, tâm 540. Phụ đề ở top 190 (viên tròn, chữ 60, từng chữ nảy lên). Hook 76 px, ≤7 chữ.
- Chuyển động: `snap` cho gần như mọi thứ, `pop` chỉ cho logo và nút. Đã có: cảnh trượt vào/ra + đẩy nhẹ, thẻ bay vào kèm nhấp nhô, thanh mờ mọc dài có ánh sáng lướt, tick vẽ nét, chấm "AI đang xử lý", chip rung, lấp lánh, pháo giấy ở thẻ cuối, nền có vệt màu và hình trôi, con trỏ chuột bấm có vòng sóng, âm hiệu khớp hình. Nhấc (Lift) tối đa 1–3 lần/clip.
- Nhạc: tự tạo bằng code (118 bpm, C trưởng), hạ xuống 0,28 khi có lời. Con trỏ và chip phải nhìn lại bằng mắt vì vị trí là ước lượng.

## 9. Chưa kiểm chứng / còn mở
- Giọng mới chưa có, phiên âm Edge chưa ai nghe kiểm (mục 5). Tôi không nghe được âm thanh: mọi nhận xét về giọng, nhạc, âm hiệu là của người dùng.
- Clip 1 dài 65,6 s, vượt mức 20–30 s của style (người dùng chọn gộp thành 2 clip). Hook không có con số vì kịch bản không có số.
- Nhạc tự tạo và âm hiệu mới chỉ được người dùng nghe qua file mẫu; tiếng "xẹt" cũ đã đổi thành "swipe" tonal, chưa nghe lại trong video.
- Nhạc cũ (`Workspace/thu_video_media/music.wav`) đã thôi dùng; giấy phép của nó chưa từng kiểm.
- Logo-wordmark chưa dùng; thẻ cuối dùng icon + chữ "360° Plus".
- Lệnh shell: tránh `node -e` hoặc heredoc chứa ký tự `\` (bị ăn mất), dùng công cụ Write cho file có regex. Sheet dùng `Sequence from={-frame}` vì `Freeze` không đổi khung trong tờ này.
- Quy tắc repo: commit + push sau mỗi batch xong (file `COMMIT.md` toàn cục), chỉ stage file của batch; không commit MP4 (để ở `Reports/`).

## Bản Smartphone V6 · 2026-12-11

- Clip `smartphone`: kịch bản V6 (8 chương, 52 cảnh, 155 câu) dựng theo style Shorts 1080×1920, 30 fps, 14:12. Giọng Edge `vi-VN-HoaiMyNeural` +10%. Nguồn: `src/clips/smartphone/source.md` + `storyboard.json`.
- Quy trình: `node scripts/v6-prep.mjs` (tách cảnh/câu) → `node scripts/v6-tts.mjs` (giọng từng câu, `narration.wav`, timing, SRT, chương; cần Python của Codex runtime vì `edge-tts.exe` trỏ tới Python đã dời) → `node scripts/v6-render.mjs` (render 11 đoạn có thể chạy tiếp, ghép tiếng + chương). Tờ khung: composition `smartphone-sheet`.
- Phiên âm riêng clip: `src/clips/smartphone/lexicon-extra.json`, CHƯA ai nghe kiểm (Smartphone, Devices, task, bug, build, evidence, Acceptance Criteria...). Hình giao diện là minh họa dựng bằng code, có nhãn "Minh họa".
- Bản giao: `Reports/360Plus_QA_Smartphone_V6_Shorts_EdgeTTS.mp4` (+ `.srt`, `_Thumbnail.jpg`).

### Smartphone V6 · bản minh họa (2026-12-11)
- Mỗi cảnh có một minh họa SVG động riêng (`art.tsx` bộ vẽ; `Heroes.tsx`, `Heroes2.tsx` các minh họa; `Scenes.tsx` bảng 52 cảnh → minh họa, thẻ chữ ngắn bên dưới). Giọng và nhịp giữ nguyên.
- Tờ khung review cả 52 cảnh: composition `smartphone-all-0|1|2`. Render lại: `node scripts/v6-render.mjs` (chạy tiếp được; cần mạng vì font Google tải lúc render, mất mạng sẽ hỏng một đoạn, chạy lại là xong).
- Bản giao: `Reports/360Plus_QA_Smartphone_V6_Shorts_EdgeTTS_Illustrated.mp4` (+ `.srt`, `_Thumbnail.jpg`). Bản cũ (chỉ thẻ chữ) vẫn còn cạnh đó.

### Smartphone V6 · bản web/laptop, 155 hình (2026-12-11)
- Mọi màn hình giao diện là laptop/cửa sổ trình duyệt (360 Plus web), không còn icon điện thoại. Bộ vẽ web: `web.tsx` (Laptop, App list/detail/menu, Win, Chain, Note, Chip). Minh họa: `Vig.tsx`, `Vig2.tsx`, `Heroes*.tsx`.
- `Beats.tsx`: mỗi cảnh chia thành các "beat" theo câu thoại (155 beat tổng, mốc theo `timing.json`), đổi hình đúng lúc câu mới bắt đầu. Cắt giữa câu: tham số thứ 3 (offset frame).
- Xem trước: `npx remotion still src/index.ts smartphone-hero-N out/hero-N.png` (N = 0..8, 18 beat/tờ). Render: `node scripts/v6-render.mjs`.
- Bản giao: `Reports/360Plus_QA_Smartphone_V6_Shorts_EdgeTTS_Web.mp4` (+ .srt, _Thumbnail.jpg).
- 2026-12-11: đoạn 02 sửa script: QA Lead đưa quyền ChatGPT, "project 360 Plus QA Academy" là project trong ChatGPT, không phải project trên trang 360 Plus (source.md, storyboard.json, lexicon "ChatGPT"). Hình mới `Vig3.tsx` (GptProject, GptCompare) + `GptApp` trong web.tsx. 157 câu, 14:22.

## Video Test Case và Broadcast Event liền mạch

- Kịch bản phần Broadcast Event lấy từ `qa-lead-build-verification-script.md`. Cảnh, phụ đề ngắn và thời gian nằm trong `src/clips/broadcast-verification`. Giao diện web, build và kết quả là minh họa.
- Tạo tiếng Hoài My với `scripts/broadcast-narration.py` bằng Python của Codex runtime, đặt `PYTHONPATH` trỏ tới `Workspace/thu_video_deps`. Script đọc toàn bộ lời dẫn từ Markdown và lưu cache audio trong `out/broadcast`.
- Bộ minh họa dự án dùng laptop và cửa sổ web, tạo bằng `scripts/broadcast-artwork.py` (Pillow) vào `public/broadcast-verification`. Các mốc thao tác Broadcast Event dùng hình minh họa có nhãn trên cửa sổ.
- Dùng `node scripts/render-broadcast.mjs --sheet` để xem bố cục. Chạy `node scripts/render-broadcast.mjs` để dựng chuyển động, ghép lời và nhạc, nối sau `Reports/360Plus_Short_TestCase_HoaiMy_3Min.mp4` bằng stream copy. Đầu ra duy nhất là `Reports/360Plus_QA_TestCase_BroadcastEvent.mp4`, 1080×1920, 30 fps, có chương để xem lại từng bước.

### Smartphone V6 · bản giao hiện tại và SAI SÓT CẦN TRÁNH (2026-12-11)
Bản giao mới nhất: `Reports/360Plus_QA_Smartphone_V6_Shorts_EdgeTTS_Web_v3.mp4` (+ `.srt`, `_Thumbnail.jpg`), 14:22, 157 câu, 1080×1920, 30 fps. Các bản `..._Web.mp4` (trước khi sửa đoạn ChatGPT) và `..._Illustrated.mp4` còn lại để đối chiếu. Mã nguồn commit tới `6a46433`+; MP4/wav không đưa vào git.

Sai sót của Claude trong phiên này (đừng lặp lại):
1. **Giọng lệch phụ đề (bản v2).** Sau khi thêm 2 câu vào script, `v6-tts.mjs` tạo lại `narration.wav` và `timing.json` nhưng `v6-render.mjs` chỉ dựng audio khi `out/smartphone/audio.aac` chưa có, nên video ghép audio CŨ (14:07, thiếu 2 câu): từ đoạn đó giọng trễ ~10 giây. Tôi giao file mà không kiểm tra đồng bộ. Cách đúng: sau mỗi lần sửa script/TTS xóa `out/smartphone/audio.aac`, `out/smartphone/picture.mp4`, `out/smartphone-v6-shorts.mp4` rồi render. Luôn kiểm tra đồng bộ trước khi giao: so sánh sóng âm MP4 với `public/smartphone/narration.wav` ở nhiều mốc (kỳ vọng lệch cố định ~40 ms) và đối chiếu khung hình + phụ đề ở một mốc cuối video.
2. **Thuật ngữ gây hiểu nhầm.** Script gốc chỉ viết "Project 360 Plus QA Academy"; người xem tưởng là project trong trang 360 Plus. Thực tế là project trong ChatGPT mà QA Lead cấp quyền. Đã sửa ở đoạn 02 (source.md, storyboard, Vig3.tsx). Khi viết/đổi script: gọi tên đủ nơi chứa (ChatGPT / trang 360 Plus / ADO) ở lần nhắc đầu, không dùng từ chung như "Project", "Dự án".
3. **Làm hình sai đối tượng lần đầu.** Bản đầu dùng điện thoại; QA mới chỉ test WEB (laptop/trình duyệt), không phải mobile. Bản minh họa đầu cũng chỉ 1 hình/cảnh, chưa phủ hết. Cách đúng: hỏi/xác nhận nền tảng người xem, và dùng 1 hình theo từng nhóm câu (`Beats.tsx`).
4. **Giao file mà không kiểm tra ghi đè.** `cp` vào `Reports/` thất bại ("Device or resource busy") vì file đang mở trong trình phát; tôi phải đổi tên. Khi giao: dùng tên có hậu tố phiên bản mới (_v3, _v4...), kiểm tra `ls` sau khi copy, xóa bản lệch đã giao nhầm.
5. Các lỗi nhỏ trong lúc dựng (đã sửa): chữ lệch/chồng trong Chain, Stairs, Pair2, Road, bóng thoại hẹp; nhãn chữ tối thiểu ~24 px; xem tờ khung `smartphone-hero-N` trước khi render đầy đủ (render đầy đủ mất ~30–40 phút).
6. Chưa kiểm chứng: phiên âm trong `lexicon-extra.json` (Smartphone, Devices, evidence, build, ChatGPT = "chát gi pi ti"...) CHƯA ai nghe kiểm; tôi chưa xem/nghe toàn bộ video từ đầu đến cuối, chỉ lấy mẫu khung và đối chiếu sóng âm.

Quy trình chuẩn cho video mới / sửa video (clip dựng theo cùng khuôn `smartphone`):
1. Sửa `src/clips/<clip>/source.md` + `storyboard.json` → `node scripts/v6-prep.mjs` (tách cảnh/câu; script hiện cố định clip smartphone, clip mới cần sao chép/ tham số hóa) → `node scripts/v6-tts.mjs` (giọng; cần Python Codex runtime).
2. Xóa audio/picture/bản cuối cũ (xem mục 1 ở trên) → viết hình theo beat (`Beats.tsx`) → xem tờ khung → `node scripts/v6-render.mjs` (chạy nền, mất mạng thì chạy lại).
3. Kiểm tra: thời lượng, 1080×1920 30 fps, decode `-xerror`, volume ≈ −18.8 dB, đồng bộ sóng âm, khung hình mẫu. Copy sang `Reports/` với tên mới, commit + push mã nguồn (không MP4), báo trung thực phần chưa kiểm chứng.

## Clip `bcevent` — Xác minh build Broadcast Event + test case Make a Copy (2026-12-11)
- Script gốc: `broadcast-event-testcase-script.md` → `src/clips/bcevent/source.md` (đã sửa tên gọi cho đúng quy tắc: "trang 360 Plus", "Azure DevOps", "Codex, công cụ AI trợ lý của team"; rút gọn một số tiêu đề).
- Pipeline v6 giờ nhận `--clip <tên>` (mặc định `smartphone`): `node scripts/v6-prep.mjs --clip bcevent`, `v6-tts.mjs`, `v6-render.mjs`. Storyboard dạng `{pauses, scenes}`; chapters có `step` và `part`.
- Hình: `Bc.tsx` (màn Broadcast Events vẽ tay), `Bc2.tsx` (các vignette), `Beats.tsx` (51 cảnh). Xem `bcevent-hero-0..8` trước khi render.
- Kết quả: 200 câu, 17:01, 1080x1920 30fps, −18.9 dB, lệch âm 43 ms cố định. Phát âm lexicon (Codex, Broadcast Event, Schedule for Later, Make a Copy, ADO...) CHƯA nghe thử.
- Nhớ: sau khi sửa script/TTS, xóa `out/bcevent/audio.aac`, `picture.mp4` và file cuối trước khi render.

## bcflow — Broadcast Event: QA + Codex verify, then AI test-case (Edge TTS)
- Script: `broadcast-event-testcase-script.md` (copy in `src/clips/bcflow/source.md`); 54 scenes, 130 sentences, 11:04, 1080x1920 30 fps. Voice `vi-VN-HoaiMyNeural` +10%.
- Pipeline: `node scripts/v6-prep.mjs --clip bcflow` → `node scripts/v6-tts.mjs --clip bcflow --workers 3` (Edge rate-limits; retry resumes) → `npx remotion still src/index.ts bcflow-hero-N out/x.png` for contact sheets → `node scripts/v6-render.mjs --clip bcflow` (resumable chunks).
- New drawing kit: `src/clips/bcflow/Flow.tsx`; beats: `Beats.tsx`; pauses/holds: `storyboard.json`.
- NOT verified: voice and lexicon pronunciation not listened to; animation not watched end to end; hero-4/5 sheets not re-rendered after the last layout fixes. Numbers 120/114/6, IDs 1058.. are the script's illustrative data; screens are drawn mockups labelled "Minh họa", not real 360 Plus.
- Output copied to `Reports/360Plus_QA_BroadcastEvent_Codex_TestCase_EdgeTTS.mp4` (not committed).

### bcflow update 2026-12-14: layout fixes + giọng Tram ElevenLabs
- Giọng: ElevenLabs Tram, 130 câu (`public/bcflow-tram/s001..s130.mp3`, lời giữ nguyên chữ gốc). Tạo qua tab Chrome + `scripts/tram-recv.mjs` (receiver cục bộ); 83 câu đầu rồi hết credit, 47 câu cuối (s084+) tạo sau khi nạp (giao diện đổi, Similarity đặt lại 50%): CHƯA nghe xem hai đoạn cùng giọng, nghe chỗ nối s083/s084.
- Build: `node scripts/v6-tram-build.mjs --clip bcflow` (đọc public/bcflow-tram, gapSentence 0.5, pause/hold storyboard). Kiểm sync: `node scripts/bcflow-sync-verify.mjs` (a-d đạt: 0 lệch cue, 20/20 có tiếng, 53/53 gap im, wav = timing.total, 130/130 caption khớp).
- Tổng 11:27 (20.618 frame). Bản Edge giữ ở `public/bcflow-edge/`, `src/clips/bcflow/timing.edge.json`, `out/bcflow-edge.srt`, `out/bcflow-edge-render/`.
- Layout: sửa ô status hiện từng bước, sơ đồ trạng thái, thẻ Playwright, tiêu đề chương (ChapterBar tự co chữ, "Phần x · y/z" nằm dưới thanh), nhấp nháy thẻ. Script xem khung: `scripts/bcflow-frames-b.mjs` / `-c.mjs`.
- Output: `Reports/360Plus_QA_BroadcastEvent_Codex_TestCase_Tram.mp4/.srt/.png` (không commit).

## Device Move — hướng dẫn ngang tiếng Anh, giọng Ava

- Script và storyboard: `flows/device-move.en.json`, `flows/device-move-project-subsite.md`. Lời đọc 10 cue và timing của bản đầu được dùng lại.
- Bản v3 áp dụng mẫu Smartphone Registration v8: mở đầu với laptop, khung cận wizard, trỏ và vòng nhấn, phụ đề hiện theo từng từ, thanh tiến độ, recap có đường nối và EndCard. `VoiceTrack` dùng `public/music.mp3` và các âm hiệu `click`, `swipe`, `chime`, `ding`.
- Composition `device-move-wide` trong `src/device-move-wide.tsx`. Dùng `scripts/device-move-narration.py` để tạo lại cue và SRT. Render H.264 CRF 18, 1920×1080, 30 fps; FFmpeg thêm chương và tạo thumbnail từ MP4. Xem [checkpoint](/F:/Claude/knowledge/session-state/QA_REMOTION_VIDEO_FLOW_DEVICE_MOVE_2026-12-16.md) để lấy lệnh và kết quả kiểm.
- Bản v4 dùng lời tiếng Anh trong `flows/device-move-script.en.md`. Script tạo 14 cue Ava và các đoạn phụ đề ngắn, dùng chung phối nhạc và hiệu ứng v3. Các cảnh sau Save mở cả danh sách Manage và Devices trong Project/Subsite. Nhánh archive còn mở Devices của Project gốc để xác nhận bản Archived.

**Set Up a Rule, Receive an Alert v12** dùng lại màn hình và lời Ava đã duyệt, đưa phần tham khảo chín trigger xuống cuối, thêm khung phóng đúng control và làm rõ đường đi từ SOS đến ba kênh nhận của Kelly. MP4, SRT và thumbnail nằm trong `Reports/` với hậu tố `Final_v12`. Lệnh dựng, đầu vào và kết quả kiểm nằm trong [checkpoint](../../knowledge/session-state/QA_REMOTION_VIDEO_FLOW_SOS_ACTION_ALERT_2026-12-17.md).

**Set Up a Rule, Receive an Alert v13** dùng lại prototype đã duyệt, căn từng điểm nhấn theo control và lời Ava, làm liền nhịp đọc SOS và dựng Overview theo mẫu có dữ liệu. Web và phần tham khảo dùng ảnh vệ tinh 2D Lower Manhattan. Phone dùng kiểu bản đồ đường phố trong mẫu mobile với vị trí demo City Hall, New York, Mỹ. Bản giao có hậu tố `Final_v13`. Xem [checkpoint](../../knowledge/session-state/QA_REMOTION_VIDEO_FLOW_SOS_ACTION_ALERT_2026-12-17.md).

**Set Up a Rule, Receive an Alert v14** giữ sáng màn hình khi nhấn, dựng lại Rules và ngăn Activity theo prototype, bỏ nhãn thành phố bổ sung trên map và dùng icon cartoon phẳng. Bản giao có hậu tố `Final_v14`. Xem [checkpoint](../../knowledge/session-state/QA_REMOTION_VIDEO_FLOW_SOS_ACTION_ALERT_2026-12-17.md).

**Set Up a Rule, Receive an Alert v15** thu lại 11 câu của Ava có tổng cộng 12 lần đọc SOS. Luồng hình, chapter và phụ đề giữ theo v14. Bản giao có hậu tố `Final_v15`. Xem [checkpoint](../../knowledge/session-state/QA_REMOTION_VIDEO_FLOW_SOS_ACTION_ALERT_2026-12-17.md).

**Set Up a Rule, Receive an Alert v16** thu liền ba câu ở đoạn Send SOS on the Phone, căn lại các mốc bấm SOS, countdown và xác nhận, rồi rút ngắn bảy khoảng ngắt khác. Luồng hình và phụ đề khớp v15 theo hash. Bản giao có hậu tố `Final_v16`. Xem [checkpoint](../../knowledge/session-state/QA_REMOTION_VIDEO_FLOW_SOS_ACTION_ALERT_2026-12-17.md).

**Set Up a Rule, Receive an Alert v17** tách nhạc và hiệu ứng khỏi đoạn Send SOS on the Phone, thay giọng bằng một lượt đọc Ava không cắt giữa câu. Luồng hình và phụ đề vẫn khớp v16. Bản giao có hậu tố `Final_v17`. Xem [checkpoint](../../knowledge/session-state/QA_REMOTION_VIDEO_FLOW_SOS_ACTION_ALERT_2026-12-17.md).

**Set Up a Rule, Receive an Alert v18** viết gọn lời đoạn phone, thu một lượt Ava ở tốc độ tự nhiên, giữ nhạc nền nhẹ xuyên suốt và cập nhật đúng năm cue phụ đề ở đoạn này. Bản giao có hậu tố `Final_v18`. Xem [checkpoint](../../knowledge/session-state/QA_REMOTION_VIDEO_FLOW_SOS_ACTION_ALERT_2026-12-17.md).

**Device Move v6 · 2026-12-17** — Vu approved the storyboard and full render. Reuse the 38 normalized clips in `public/device-move-v6`. Run `scripts/device-move-v6-voice.py` only for narration changes. Render with `npx remotion render src/index.ts device-move-v6 out/device-move-v6-final.mp4 --browser-executable="C:/Program Files/Google/Chrome/Application/chrome.exe" --chrome-mode=chrome-for-testing --timeout=120000 --concurrency=4 --codec=h264 --crf=16 --pixel-format=yuv420p --color-space=bt709 --audio-codec=aac --audio-sample-rate=48000`. Full decode and 38 sync checks passed. See `knowledge/session-state/QA_REMOTION_VIDEO_FLOW_device-move-v6_20261217.md` for delivery and measurements. Listening and continuous viewing remain unchecked.

**Register a Smartphone v9** uses composition register-v9, src/clips/register-v9, public/register-v9 and scripts/register-v9-voice.py. Reuse the existing normalized recordings for unchanged narration. Render with the Device Move v7 settings for 1920 × 1080 BT.709. See the device-register-mobile checkpoint for validation.

**SOS rule v21** retains the v20 timing and narration. Use composition sos-rule with the shared PlusLogo. The logo PNG is 145 × 46 and is enlarged on the closing card. See the SOS_RULE_WIDE_V19 checkpoint for validation.

**Transparent 360 Plus logo**. The shared public/brand/360-plus.png is now Vu’s original 360 × 72 transparent logo_360_aware_light.png. Use PlusLogo with the existing sizing props. The layout box stays unchanged and the image is limited to native resolution. Current deliveries are Device Move v8, Smartphone Registration v10 and SOS Rule v22.
