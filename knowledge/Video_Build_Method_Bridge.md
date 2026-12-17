# Cầu nối dựng video: cách Claude dựng v19/v20 và vì sao bản Codex v1–v18 kém hơn (Claude · Codex · agy)

> **Mặc định cho video 360 Plus ở cả chat mới và chat đang làm (Vu, 2026-12-17).** Vu rất thích format Device Move v6. Dùng bản này làm mẫu hình và nhịp kể, với nút cộng đã sửa ở v7 và logo trong suốt ở v8. Giữ nền kem, thanh 9 bước, UI React/SVG bên trái, thẻ giải thích bên phải, phụ đề một dòng 48 px tô từng từ, giọng Ava từng câu và hiệu ứng theo WordBoundary. Chỉ đổi format khi Vu yêu cầu. Xem `Workspace/qa-shorts/src/clips/device-move-v6/` và `Reports/360Plus_Device_Move_Ava_Wide_Final_v8.mp4`. Các chỉ dẫn logo dưới đây áp dụng cả khi copy khung SOS v20.

Vu 2026-12-17: Vu rất thích cách Claude dựng "Set Up a Rule, Receive an Alert" (v19/v20) và muốn Codex, agy làm **giống 100%**. File này là bản đối chiếu: (A) cách dựng từng bước, (B) vì sao bản Codex (v1–v18) khác xa và tệ hơn, (C) cổng nghiệm thu, (D) đoạn dán cho Codex/agy. Đọc cùng `Video_Flow_Guide_Playbook.md` (quy trình duyệt) và `Video_Production_Playbook.md` (kỹ thuật, mục 17–21).

**Bản mẫu chuẩn để sao chép:** `Workspace\qa-shorts\src\clips\sos-rule\` (`script.en.json`, `ui.tsx`, `index.tsx`, `refs.tsx`, `timing.json`) + `Workspace\qa-shorts\scripts\sos-rule-voice.py` + `scripts\stills.mjs`. Video giao: `Reports\360Plus_Set_Up_Rule_Receive_Alert_Ava_Wide_Final_v20.mp4` (4:01) so với bản Codex `..._Final_v18.mp4` (3:31). Muốn "giống 100%": copy thư mục clip này làm khung, thay nội dung; không viết pipeline mới.

---

## A. Cách Claude dựng (làm đúng thứ tự)

### A0. Chọn đúng "môi trường dựng": mọi hình là component React trong Remotion
- **Logo chuẩn do Vu cung cấp** nằm tại `Workspace/qa-shorts/public/brand/360-plus.png` (ảnh gốc `logo_360_aware_light.png`, 360 × 72 px, nền trong suốt, tỷ lệ 5:1). Dùng component `PlusLogo` từ `src/kit/PlusLogo.tsx` cho mọi vị trí logo, gồm header web (`s={24}`) và thẻ kết (`s={64}`). Logo hiển thị 120 × 24 px ở header và 320 × 64 px ở thẻ kết. Giữ vùng bố cục bên ngoài, không phóng ảnh vượt 360 × 72 px hoặc dùng lại ảnh clipboard 145 × 46 px. Thay logo vẽ tay trong khung cũ, không dùng đường dẫn clipboard. Chữ trong lời thoại và phụ đề vẫn là 360° Plus.
- **Nút +** ở thanh tìm kiếm Devices dùng khung tròn 44 × 44 px, SVG 24 × 24 px, `display: grid`, `placeItems: center`, không thêm padding làm lệch tâm. Xem ở 100% trên still và MP4 cả dấu cộng, logo header và logo kết.
- Toàn bộ giao diện sản phẩm (cửa sổ web, wizard, điện thoại, email, SMS, bản đồ) được **vẽ lại bằng React/SVG với dữ liệu demo** (`ui.tsx`), không dán ảnh chụp. Nhờ đó chữ sắc ở 1080p, mọi thứ chuyển động được (gõ chữ, menu mở, hàng mới trượt vào, con trỏ bấm), sửa một nhãn là sửa một dòng.
- Khung dựng dùng **kit có sẵn** của testcase/training (Vu thích look này): `kit/Fx` (`Backdrop` nền kem, `Sparkles`, `Confetti`), `kit/ui` (`Card`, `Chip`, `IconBox`, `Txt`), `kit/Pointer` (con trỏ + vòng click), `kit/VoiceTrack` (giọng + nhạc + SFX), `anim.ts` (`snap`, `pop`), `theme.ts` (`theme`, `hookGrad`). Không tự chế kit mới.
- Dữ liệu trong hình chỉ dùng demo: Kelly, kelly@example.com, +1 (212) 555-0142, Demo Project A, Kelly’s Smartphone, New York City. Ảnh tham chiếu thật (có tên, email, project thật) chỉ để nhìn bố cục, tuyệt đối không commit, không đưa vào video. Bản đồ **tự vẽ SVG** (`CityMap`), không dùng Google Maps/vệ tinh/logo MTA (bản quyền).

### A1. Viết kịch bản thành JSON: `script.en.json`
`{voice:'en-US-AvaMultilingualNeural', rate:'+10%', scenes:[{id, title, pre, post, cues:[{text, pre?}]}]}`. Mỗi cue = một câu hoàn chỉnh, 2–7 giây. Chữ hiển thị viết "SOS", "360° Plus", "POI", "IPAWS"; cách đọc nằm trong script giọng (xem A2), không viết "S O S" vào text hiển thị. Cảnh mở đầu và cảnh kết có `pre/post` (kết giữ ~3 s). Thêm cảnh giữa chừng: chèn vào JSON rồi chạy lại script giọng (cache giữ nguyên giọng các cue cũ).

### A2. Thu giọng **từng câu một lần**, chuẩn hóa từng câu, rồi mới ghép (`scripts/sos-rule-voice.py`)
1. Mỗi cue một lần gọi Edge TTS (`WordBoundary` bật), cache theo nội dung câu trong `public/<clip>/raw/cache.json`.
2. Thay cách đọc khi gửi TTS: `SOS`→"S O S", `360° Plus`→"three sixty plus", `IPAWS`→"eye paws", `POI`→"P O I". "360° Plus" phải là **một** từ hiển thị (dùng placeholder `360°@@Plus`), nếu không bị tách và đọc sai.
3. **Chuẩn hóa từng cue về cùng mức −20 dB RMS đoạn có tiếng** (+ `alimiter`). Kết quả đo: mọi cue −19.2…−19.5 dB.
4. Ghép chữ hiển thị với mốc `WordBoundary` → `timing.json` (theo khung 30 fps): từng cảnh, từng cue, **từng chữ** (`s`, `e`), các đoạn phụ đề (≤ ~50 ký tự), `items` cho `VoiceTrack`; xuất SRT UTF-8. Script in `!!` nếu không khớp từ (phải bằng 0).
5. Không bao giờ vá một câu lên bản mix cũ, không kéo giãn thời gian. Đổi lời = sửa JSON, chạy lại script (chỉ câu đổi được thu lại).

### A3. Gắn mọi hiệu ứng vào mốc **từ nói**, không vào số giây đoán
Trong `index.tsx` mỗi cảnh là `<Comp f={khung cục bộ}>`; hàm `tw(cảnh, cue, từ)` trả khung (cục bộ cảnh) của chữ đó. Ví dụ: ring/pointer/menu mở/thẻ giải thích xuất hiện đúng lúc đọc "Name", "Kelly", "Save and Activate". In danh sách chữ-khung bằng một dòng node trước khi gắn (chỉ số vượt số từ → lỗi `reading 's'`). Mỗi cue phải có **ít nhất một thay đổi nhìn thấy** (gõ chữ, bấm, thẻ mới, tô sáng, dịch chuyển), không bao giờ để một màn đứng yên suốt cả câu.

### A4. Bố cục cố định cho mọi cảnh (1920×1080)
| Vùng | Giá trị |
|---|---|
| Nền | `Backdrop width/height` (kem + đốm màu + hạt trôi nhẹ) |
| Tiêu đề cảnh | thẻ trắng ở `top 44`, chữ 58 px/800, từ cuối màu `theme.primary`; cảnh mở/kết dùng `hookGrad` 84 px |
| Thanh bước | 9 chip tại `top 158`, cao 40: đã xong = xanh lá + dấu tick, hiện tại = `primary`, còn lại = trắng |
| Sân khấu | y ≈ 222…900 |
| Trái | cửa sổ web 1180×640 (scale 1.0, x 96, y 232) HOẶC wizard 1040×620 (scale 1.06, x 90, y 224) HOẶC điện thoại 340×700 |
| Phải | cột thẻ giải thích tại `x 1310, w 520`, y = 262 / 414 / 566 (bước ≥ 152 px) |
| Phụ đề | một dòng, 48 px/800, `bottom 54`, thẻ trắng, **chữ đang đọc tô `primary`** (không phóng to chữ, không chừa khe), chia cụm theo `timing.captions` |
| Âm | `VoiceTrack` `musicBase 0.55`: nhạc đều một mức, hạ khi có giọng; SFX `swipe` đầu cảnh, `click` đúng lúc bấm, `ding` khi thành công, `chime` mở/kết |

Thẻ giải thích (`Note`): **chiều cao cố định 118 px** (compact 92), tiêu đề 38 px/800, dòng phụ 27 px, **không xuống dòng** (`nowrap`), dòng phụ ≤ ~25 ký tự. Lý do: thẻ tự giãn theo chữ đã làm các thẻ đè nhau (Vu phát hiện ở cảnh SMS). Sau mỗi lần sửa chữ phải xem khung thật.

### A5. Vòng dựng: sửa theo **khung thật**, không theo trí tưởng tượng
1. `npx tsc --noEmit | grep -v bcevent/Beats` phải sạch (2 lỗi cũ `bcevent/Beats` bỏ qua).
2. `node scripts/stills.mjs <comp> out/stN f1,f2,...` (một bundle, nhiều khung). Chọn khung giữa mỗi cue và khung cuối mỗi cảnh. Ghép lưới 9 khung bằng ffmpeg `xstack` và **nhìn**. Tìm: chữ tràn, thẻ đè, con trỏ lệch nút, phụ đề che nội dung, chỗ trống lớn, chữ UI quá nhỏ.
3. Sửa, lặp lại tới khi sạch. Chỉ khi đó render đầy đủ.
4. Render: `npx remotion render src/index.ts <comp> out/x.mp4 --browser-executable="C:/Program Files/Google/Chrome/Application/chrome.exe" --chrome-mode=chrome-for-testing --timeout=120000 --concurrency=4 --codec=h264 --crf=16 --pixel-format=yuv420p --color-space=bt709` (chạy nền, 5.209 khung ≈ 9 phút, 7.234 khung ≈ 14 phút). Có `seek-to-frame` thì hạ `--concurrency=2`.
5. Sau render lấy **khung từ chính MP4** (9–11 điểm rải đều) và xem lại; không tin khung still thay cho bản đã encode.

### A6. Cấu trúc kể chuyện (biên tập, không chép nguyên kịch bản)
- Mở bằng sơ đồ 3 nút (điện thoại phát SOS → Rule khớp → Kelly nhận alert), có hạt tín hiệu chạy.
- Một thanh bước 9 mục chạy xuyên suốt để người xem luôn biết đang ở đâu.
- Một luồng duy nhất từ đầu đến cuối; phần tham chiếu (Trigger Reference) **chèn đúng chỗ liên quan** (giữa Details và chọn Trigger), không đặt thành video riêng hay chồng sau phần tóm tắt. Lead không muốn tách thành hai video.
- Kết có logo + 6 thẻ tóm tắt + confetti, giữ ~3 s. Không lặp tóm tắt hai lần.
- Không quá 2 thẻ giải thích mới trên màn cùng lúc ở cột phải; thẻ cũ giữ hoặc mờ dần theo cue.

### A7. Mã hóa, nghiệm thu, giao
`yuv420p` (tv range) + tag bt709, crf 16, aac 48 kHz. File giao trong `Reports\` với hậu tố version (`..._Wide_Final_vNN`), kèm `.en.srt` và `.jpg` lấy từ MP4. Không ghi đè file Vu có thể đang mở. Checkpoint `knowledge\session-state\QA_REMOTION_VIDEO_FLOW_<id>_<ngày>.md`, thêm bài học vào `Video_Production_Playbook.md`, commit + push từng batch (chỉ file của batch; không commit MP4, `out/`, nhạc, ảnh có dữ liệu thật).

---

## B. Vì sao bản Codex (v1–v18) khác xa và tệ hơn (đo thật, 2026-12-17)

Bản v1–v18 do Codex dựng bằng **Python + Pillow + ffmpeg** (`scripts/sos-action-alert-preview.py`, `-refined.py`, `-voice-polish.py`, `-cadence.py`, `-clean-phone.py`, `-phone-remix.py`), từ ảnh "clean plate" cắt trên prototype. Vu đánh giá "chưa cho người khác xem được; giọng SOS trên điện thoại loạn; bố cục nhàm".

| # | Khác biệt | Codex v18 (đo) | Claude v20 (đo) | Nguyên nhân gốc | Luật cho lần sau |
|---|---|---|---|---|---|
| 1 | Môi trường dựng | Ảnh raster ghép bằng Pillow; mỗi thay đổi là vá một lớp | Component React/Remotion, dữ liệu demo | Chọn công cụ sai ngay từ đầu; không dùng kit/Remotion đã có | Mọi video 360 Plus dựng bằng Remotion + kit, không Pillow/ffmpeg ghép ảnh |
| 2 | Độ sống của hình | 21 lần đổi cảnh trong 3:31; bitrate hình 221 kb/s (gần như ảnh tĩnh); nguyên hộp thoại chụp, chữ nhỏ | 14 cảnh, mỗi cue ít nhất một thay đổi nhìn thấy; hình 2.164 kb/s; UI vẽ lại phóng đúng cỡ + thẻ giải thích lớn bên phải | Hình là ảnh đứng yên + vài overlay; không có beat theo từ | Quy tắc A3: mỗi cue một thay đổi nhìn thấy |
| 3 | Giọng | Từ v15 đến v18 mỗi bản **thu lại và vá** vài câu lên mix cũ: Ava ngẫu nhiên nên độ cao/độ to lệch (một cue 234 Hz so với 165–195 Hz; cue "and tap SOS" −24,5 dB so với ~−19) | Mỗi cue thu một lần, chuẩn hóa −20 dB RMS: mọi cue −19.2…−19.5 dB; cache giữ giọng cũ | Sửa triệu chứng từng bản (kéo giãn, hạ khoảng lặng, thay câu) thay vì sửa hệ thống | A2: thu từng câu + chuẩn hóa, đổi lời = đổi JSON và thu lại câu đó |
| 4 | Nhạc | Chương điện thoại nhạc nền chỉ ~−32,5 dBFS (thấp hơn khoảng 10–13 dB so với −19…−23 ở chỗ khác): nghe như "tắt nhạc rồi bật lại" | Một mức nhạc cố định xuyên suốt, LRA 3,2 LU | Vá âm thanh riêng cho một chương, tách khỏi mix chung | Một `VoiceTrack` cho cả clip; không mix riêng theo chương |
| 5 | Nghiệm thu | Kiểm "hash hình/SRT giống bản trước", "giải mã đủ khung", "35 cửa sổ khoảng lặng −56 dB": toàn đo **không đổi** hoặc **kỹ thuật**; không ai xem video như người xem | Xem khung thật từng cảnh, lưới khung từ MP4, đo LUFS/LRA, đo đồng bộ tại 10 điểm, nói rõ chưa nghe | Báo "xong" khi con số khớp, không khi người xem hiểu và thích | Mục C: nghiệm thu từ góc người xem + nêu rõ chưa kiểm gì |
| 6 | Bố cục/biên tập | Phần Trigger Reference 64 s lặp lại sau tóm tắt, rồi tóm tắt lần hai, không thẻ kết; màu nền đổi theo chương; phụ đề hộp xám có khe chữ | Một luồng, Trigger Reference chèn đúng chỗ, thẻ kết có logo; nền kem thống nhất; phụ đề trắng, chữ đang đọc tô màu | Chép kịch bản theo bảng, không biên tập; không so với look testcase/training Vu thích | A6 + dùng look testcase/training làm chuẩn |
| 7 | Hình ảnh nguồn | Có ảnh nền bản đồ Google Maps (có footer Google, logo MTA): rủi ro bản quyền; ảnh prototype có dữ liệu thật | Bản đồ tự vẽ SVG; toàn bộ dữ liệu demo | Dùng ảnh thật cho nhanh | A0: không ảnh bản đồ bên thứ ba, không dữ liệu thật |
| 8 | Mã hóa | `yuvj420p` full range, không tag màu | `yuv420p` tv, bt709, crf 16 | Encode tay bằng ffmpeg không chuẩn hóa | A7 |
| 9 | Chu trình sửa | 18 vòng vá (V1→V18), mỗi vòng sửa đúng câu Vu nói, giữ phần còn lại | Dựng lại có hệ thống rồi sửa theo khung/đo | Không bao giờ đứng lại hỏi "video này người lạ xem có hiểu và thích không" | Trước khi gửi preview, tự xem lưới khung như người xem lần đầu |

Hai nguyên nhân lớn nhất: **(1) sai công cụ** (raster + vá) làm mọi cải thiện sau đó đều chỉ là vá; **(2) vá triệu chứng thay vì sửa hệ thống** (giọng, nhạc), cộng nghiệm thu bằng "không đổi" thay vì "người xem thấy gì".

Ghi chú trung thực: các số v18 (21 lần đổi cảnh, 221 kb/s, −32,5 dBFS, 234 Hz…) do Claude đo khi review v18 ngày 2026-12-17; Claude không nghe được âm thanh nên phần "nghe" của cả hai bản đều là chưa kiểm.

---

## C. Cổng nghiệm thu (chưa qua đủ thì không báo "xong")

- `tsc` sạch (trừ 2 lỗi cũ `bcevent/Beats`).
- `!!` trong log script giọng = 0; mọi cue có mức voiced −19…−20 dB.
- Đã xem lưới khung của **mọi cảnh** (khung giữa + cuối mỗi cue chính) từ still và 9–11 khung từ MP4; không có chữ tràn, thẻ đè, con trỏ lệch, phụ đề che nội dung.
- `ffmpeg -v error -xerror -i V -f null -` không lỗi; 1920×1080, 30 fps, `yuv420p(tv, bt709)`; thời lượng khớp `timing.total/30`.
- `ebur128`: khoảng −16…−18 LUFS, peak ≤ −1 dBFS, LRA ≲ 4 LU (không có "hố" nhạc).
- Đồng bộ giọng ≥ 5 điểm rải đều (năng lượng đầu cue cao hơn khoảng trước cue).
- Mỗi cue có ít nhất một thay đổi nhìn thấy; không dữ liệu thật; không ảnh bản đồ bên thứ ba.
- Báo cáo cuối: kết quả trước, danh sách file, số đo, và dòng **"Chưa kiểm: nghe âm thanh, xem liền mạch cả clip"** (nếu đúng như vậy).

## D. Đoạn dán cho Codex / agy

> Làm video flow guide theo `knowledge\Video_Build_Method_Bridge.md`, phần A, y hệt cách Claude dựng v20. Copy `Workspace\qa-shorts\src\clips\sos-rule\` và `scripts\sos-rule-voice.py` làm khung; dựng bằng Remotion + kit, UI vẽ lại bằng React với dữ liệu demo, giọng thu từng câu và chuẩn hóa, hiệu ứng neo theo từ nói (`tw`), bố cục cố định theo A4. Không dùng Pillow/ffmpeg ghép ảnh, không vá audio, không ảnh bản đồ bên thứ ba, không dữ liệu thật. Sửa theo lưới khung còn cho đến khi qua cổng C. Dừng chờ Vu duyệt storyboard trước khi render đầy đủ (rule `video-flow-guide`).

Giới hạn theo rule `codex-helpers`/`agy-helpers`: việc dựng video flow guide là ngoại lệ đã được rule `video-flow-guide` cho phép (làm trong `Workspace\qa-shorts`); vẫn không đụng `Account\`, không đẩy ADO, không commit file có dữ liệu thật; Claude kiểm lại khung và số đo trước khi merge/push.

Liên quan: [[video-flow-guide]] · Playbook mục 20 (các vòng v1–v11), mục 21 (v19/v20).
