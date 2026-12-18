# Video Production Playbook — dựng video 360 Plus QA bằng Remotion (cầu nối Claude · Codex · agy)

> **Mẫu Vu chọn cho video 360 Plus** là Device Move v6 dựng theo v20, dùng nút cộng đã chỉnh ở v7 và logo PNG trong suốt 360 × 72 px của v8. Đọc Video_Build_Method_Bridge.md phần A0 trước khi copy khung, kể cả trong chat mới.

> **Đọc trước (Vu 2026-12-17):** với video ngang 16:9 / flow guide, khuôn chuẩn là **khuôn wide v20** (clip `sos-rule`, mục 21) và bản đối chiếu `knowledge\Video_Build_Method_Bridge.md` (cách dựng từng bước, cổng nghiệm thu, vì sao bản Codex dựng bằng Pillow/ffmpeg v1–v18 kém hơn). Khi file này mâu thuẫn với mục 21 hoặc cầu nối, **mục 21 và cầu nối thắng**. Không dùng Pillow/ffmpeg ghép ảnh hay vá audio để dựng video.

Viết 2026-12-16 theo đúng cách Claude đã dựng các clip `smartphone`, `bcevent`, `bcflow`, `testcase`, `training`. Cả 3 agent đọc file này rồi làm theo từng bước; không cần hỏi lại Claude. Đọc kèm (chỉ khi cần chi tiết): `Workspace\qa-shorts\HANDOFF.md` (nhật ký + sai sót từng clip), `Workspace\qa-shorts\STYLE_PROMPT.md` (luật thiết kế).

> Vu (chủ) chỉ định: khi hết usage Claude, Vu mở Codex hoặc agy làm **agent chính** cho việc video và giao làm 100% như Claude. Khi đó họ làm thẳng trong `F:\Claude\Workspace\qa-shorts` (không phải scratch của chế độ helper). Giới hạn của chế độ "helper do Claude giao" (rule `codex-helpers`, `agy-helpers`) giữ nguyên; ngoại lệ này chỉ áp cho việc dựng video trong thư mục này. Quy tắc commit: xem mục 12.

---

> Video guide cho từng component/flow (Vu đưa bullet): xem thêm `knowledge\Video_Flow_Guide_Playbook.md`.



| Thứ | Đường dẫn |
|---|---|
| Project Remotion | `F:\Claude\Workspace\qa-shorts` (mọi lệnh `node`/`npx` chạy từ đây) |
| ffmpeg | `F:\Claude\Workspace\thu_video_deps\imageio_ffmpeg\binaries\ffmpeg-win-x86_64-v9.0.2.exe` |
| Python (cho edge_tts) | `F:\AI-Workspace\codex-runtimes\codex-primary-runtime\dependencies\python\python.exe`, `PYTHONPATH=F:\Claude\Workspace\thu_video_deps` (script tự đặt) |
| Node | v24 (đã có), `node_modules` đã cài; lỗi thiếu thì `npm install` |
| Mỗi clip | `src/clips/<clip>/` (nguồn) + `public/<clip>/` (audio) + `out/` (render, gitignored) |
| Bản giao | `F:\Claude\Reports\` (MP4 không commit) |
| Checkpoint | `F:\Claude\knowledge\session-state\QA_REMOTION_VIDEO_*.md` |

Thông số cố định: 1080×1920, 30 fps, H.264 `--crf=18`, nền sáng, giọng Việt, phụ đề ngắn trên đầu.

Áp dụng cho khuôn dọc (short, V6). **Khuôn wide v20** (mục 21): 1920×1080, 30 fps, `--crf=16 --pixel-format=yuv420p --color-space=bt709`, giọng Ava en-US, phụ đề một dòng ở đáy, UI vẽ lại bằng React với dữ liệu demo.

Hai khuôn dựng:
- **Khuôn dài V6** (smartphone/bcevent/bcflow, 10–17 phút, nhiều cảnh, mỗi cảnh chia "beat" theo câu): dùng cho mọi video mới từ 12/11. **Mặc định dùng khuôn này.**
- **Khuôn ngắn** (testcase/training, 1–3 phút, tờ kịch bản `script.json` phẳng): xem mục 14.

## 1. Sáu bước tổng thể (vòng đời một video)

1. **Hỏi/chốt đầu vào** (mục 2) → 2. **Viết kịch bản `source.md` + `storyboard.json`** (mục 3) → 3. **Tách cảnh `v6-prep`** → 4. **Giọng đọc** (mục 5) → 5. **Vẽ hình theo beat + đăng ký composition** (mục 6) → 6. **Xem tờ khung, sửa** (mục 7) → 7. **Nhạc/âm hiệu** (mục 8) → 8. **Render** (mục 9) → 9. **Kiểm trước khi giao** (mục 10) → 10. **Giao + commit + checkpoint** (mục 11–12).

Quy tắc xuyên suốt: không bịa số/kết quả/tên tính năng (mọi giao diện là minh họa dựng bằng code; với video flow guide, xem quy tắc khung thiết bị ở mục 18.1); không nghe được âm thanh thì nói thẳng "chưa nghe" (agent chỉ kiểm bằng số đo và ảnh); không giao file chưa kiểm đồng bộ.

## 2. Đầu vào phải chốt trước khi dựng
- **Người xem và nền tảng.** Với clip hướng dẫn QA chỉ chạy trên web, vẽ cửa sổ laptop/web. Với video flow guide có thao tác trong app, dùng khung điện thoại cho app theo mục 18.1.
- **Nguồn kịch bản**: file Markdown do Vu đưa (VD `broadcast-event-testcase-script.md`). Giữ nguyên chữ lời dẫn đã duyệt; chỉ sửa khi Vu bảo hoặc khi sai thuật ngữ (mục 3 quy tắc gọi tên).
- **Giọng**: Edge `vi-VN-HoaiMyNeural` +10% (miễn phí, mặc định) hoặc ElevenLabs "Tram" (Vu đã chọn cho bản giao mới nhất; tốn credit 1/ký tự; cần Vu đăng nhập, không bao giờ nhập mật khẩu hộ).
- **Tên clip**: chữ thường không dấu (VD `bcflow`). Sao chép khuôn từ clip gần nhất (`src/clips/bcflow`), đổi tên.
- Hook (chữ ≤ 7 từ, hiện 60 khung đầu, không đọc) và màu: bộ mặc định `theme.ts`, không tự đặt màu mới.

## 3. Viết kịch bản: `source.md` + `storyboard.json`

### 3.1 `src/clips/<clip>/source.md` — parser (`scripts/v6-prep.mjs`) đọc thế này
Tách file theo **dòng trống**. Mỗi đoạn (paragraph):
- `# Phần N — Tên` → đặt số phần (part). Không sinh cảnh.
- `## 03. Tên chương` hoặc `## Tên chương` → bắt đầu chương mới (`step` = `03`, `section` = tên). Không sinh cảnh.
- `### Tuần N — …` → đặt tuần (dùng cho clip lộ trình). Không sinh cảnh.
- Đoạn bắt đầu bằng `#`, `*` (ghi chú dựng hình `*Hình ảnh và nhịp dựng...*`, `*[Nghỉ 1 giây]*`) hoặc `**Lời dẫn**` → **bỏ qua**, không đọc.
- Mọi đoạn còn lại = **một cảnh** (lời đọc). Tiền tố `> ` bị bỏ. Chỉ phần này được thu âm.
- Câu tách theo `. ! ?` (dấu nháy đóng đi kèm câu). Câu dài hơn 92 ký tự được chia thành các cụm phụ đề (~84 ký tự, ưu tiên cắt sau `, : ;`).
- Đoạn mở bằng `AI hỏi:` tự có nghỉ 3 giây (cảnh đọc prompt).
- Số viết bằng chữ như cách đọc; viết thuật ngữ đúng chữ gốc (phiên âm xử lý ở lexicon, mục 4).

**Quy tắc gọi tên (học từ sai sót, 2026-12-11):** lần nhắc đầu phải nói rõ nơi chứa: "project trong ChatGPT", "trang 360 Plus", "Azure DevOps", "Codex, công cụ AI trợ lý của team". Không dùng từ chung ("Project", "Dự án") một mình.

### 3.2 `src/clips/<clip>/storyboard.json`
```json
{ "gapSentence": 0.5,
  "pauses": { "5": 1.2, "12": 1.5 },
  "scenes": [ ["Tiêu đề cảnh", "kind", "Tag 1", "Tag 2", "Tag 3"], ... ] }
```
- `scenes[i]` ứng với cảnh thứ i (theo thứ tự đoạn lời trong `source.md`); **số hàng phải bằng số cảnh**, lệch thì prep báo lỗi.
- Phần tử: `[headline, kind, ...points]`. `headline` = chữ trong viên tròn phụ đề trên đỉnh (từ cuối được tô màu nhấn). `kind` = nhãn nội bộ (msg, flow, docs…). `points` = các thẻ chữ ngắn dưới hình, hiện lần lượt theo câu (ngắn hơn lời, giữ ý chính).
- `pauses["i"]` = giây nghỉ thêm SAU cảnh i (0.3 mặc định cho cảnh đọc nhanh; 1.2–1.5 khi hình cần thời gian đọc). `gapSentence` = nghỉ giữa câu (0.4 mặc định; bản Tram dùng 0.5).

### 3.3 Chạy tách cảnh
```powershell
cd F:\Claude\Workspace\qa-shorts
node scripts/v6-prep.mjs --clip <clip>
```
Ghi `src/clips/<clip>/script.json` (voice, rate, voiceStart=56, scenes → sentences → caption chunks). In ra số cảnh/câu/ký tự. Mất số ký tự chính là chi phí credit ElevenLabs.

## 4. Phiên âm (lexicon)
- `src/lexicon.json` (dùng chung, đã chốt với Vu): test case→"tét cây", Spec Pack→"pếch pách", Project→"prồ chéch", Alert Center→"ờ lớt xen tờ", 360 Plus→"ba sáu mươi plớt", Automation→"âu tô mây sần", QA "kiu ây", BA "bi ây", AI "ây ai" (`cs: true` = phân biệt hoa/thường để "ba", "ai" tiếng Việt không bị đổi).
- `src/clips/<clip>/lexicon-extra.json` riêng clip, dạng `{ "entries": [{ "k": "Codex", "v": "cô đếch", "cs": false }] }`. **File này PHẢI tồn tại** (v6-tts đọc không kiểm tra); không có phiên âm thì `{"entries":[]}`.
- Phiên âm chỉ áp cho **Edge**. Giọng Tram dùng nguyên chữ gốc (không phiên âm).
- Mọi phiên âm mới = CHƯA nghe kiểm; ghi vào báo cáo để Vu nghe. `scripts/pron-check.mjs` tạo `out/pronunciation-check.mp3` đọc từng thuật ngữ theo cách viết hiện tại (A) và cách viết khác (B) để Vu nghe chọn.

## 5. Giọng đọc → `narration.wav` + `timing.json`

Cả hai đường cho cùng kết quả: `public/<clip>/narration.wav` (mỗi câu đặt đúng vị trí), `src/clips/<clip>/timing.json` (`{fps, endStart, total, scenes[{start,speechEnd,end,sentences[{start,end,chunks}]}], chapters}`), `out/<clip>.srt`, `out/<clip>.chapters.txt`. Mọi hình bám `timing.json`, nên đổi giọng chỉ cần tạo lại timing, hình tự theo.

Khoảng nghỉ cố định trong code: câu→câu `gapSentence`, cảnh→cảnh 0.7 s, chương→chương 1.3 s, + `pauses`. Giọng bắt đầu ở khung 56 (`voiceStart`); thẻ cuối 100 khung (`END`).

### 5A. Edge TTS (nháp, miễn phí)
```powershell
node scripts/v6-tts.mjs --clip <clip> --workers 3
```
- Mỗi câu một mp3 `public/<clip>/s001.mp3…` (cache theo hash `voice|rate|text` trong `manifest.json`, câu đổi chữ mới tạo lại). Edge hay giới hạn tốc độ: tự thử lại 8 lần, `--workers` 2–3. Chạy lại là tiếp tục.
- `--build`: dựng lại timing/wav từ mp3 đã có, không gọi mạng. `--trust-existing`: nhận mp3 cũ chưa có manifest.
- Cần Python của Codex runtime (đường dẫn ở mục 0); không dùng `edge-tts.exe` (launcher hỏng).

### 5B. ElevenLabs "Tram" (bản giao mới nhất)
Tạo mp3 từng câu rồi dựng timeline:
1. Vu đăng nhập ElevenLabs trong Chrome; đặt giọng Tram; **không** nhập mật khẩu hộ, không in key. Kiểm credit trước (khoảng 1 credit/ký tự, hết giữa chừng thì chờ Vu nạp). Cài đặt phải giống nhau cho mọi câu (giao diện từng đổi, Similarity bị đặt lại 50%: ghi lại giá trị).
2. Bật receiver cục bộ: `node scripts/tram-recv.mjs public/<clip>-tram` (nghe `127.0.0.1:8765`, nhận `PUT /s001.mp3` lưu vào thư mục). Trang ElevenLabs tạo audio rồi trang gửi blob lên receiver (làm qua công cụ trình duyệt của agent; cách thao tác UI thay đổi theo bản giao diện, hãy xem lại màn hình).
3. Đủ `s001..sNNN.mp3` (đúng số câu của script.json, thứ tự đúng) thì:
```powershell
node scripts/v6-tram-build.mjs --clip <clip>            # thêm --dry để thử, ghi vào out/<clip>-dry
node scripts/bcflow-sync-verify.mjs --clip <clip>        # kiểm đồng bộ (a-d)
```
`v6-tram-build` báo thiếu file nào thì dừng. Sau khi nạp credit mà giọng đổi đặc tính giữa chừng: ghi "chưa nghe chỗ nối" (đã gặp ở s083/s084 của bcflow).

### 5C. Đồng bộ phụ đề (bắt buộc)
`bcflow-sync-verify.mjs` kiểm: (a) mọi cue SRT = khoảng câu tính độc lập từ độ dài mp3; (b) wav có năng lượng tiếng ở đầu ≥15 câu và im ở khoảng nghỉ cảnh; (c) độ dài wav = `timing.total/30` (±1 khung); (d) ghép các cụm phụ đề = chữ câu. Phải đạt cả bốn.

## 6. Dựng hình (Remotion)

### 6.1 Cấu trúc một clip V6 (copy từ `src/clips/bcflow`)
```
src/clips/<clip>/
  source.md storyboard.json script.json timing.json lexicon-extra.json   (dữ liệu)
  data.ts      đọc script+timing → SC[] (mỗi cảnh: start, t0, end, speechEnd, sentences, chunks, points), HOOK, HOOK_UNTIL, appear(), sceneAt()
  Beats.tsx    BEATS[cảnh][beat] = [chỉ số câu bắt đầu beat, hàm vẽ ({t,u,pz}) => SVG, offset khung?]
  Scenes.tsx   Hero (vẽ beat hiện tại), Tags (thẻ points dưới hình, top 1270, rộng 800), ChapterBar, Caption, Scenes
  Flow.tsx / web.tsx ...  bộ vẽ SVG (laptop, cửa sổ web, chip, chain...) — dùng lại từ ../smartphone/web, ../bcevent/Bc, Bc2
  index.tsx    composition: Backdrop + Scenes + Hook + Sub (viên phụ đề) + EndCard + Voice (âm thanh)
```
- Thêm clip mới vào `src/Root.tsx`: import `XxxClip, XXX_FRAMES, XXX_SHEET, XXX_BEATS`; thêm `<Composition id="<clip>" .../>`, `<clip>-sheet` và vòng `<clip>-hero-N` (mẫu: bcflow, cuối file). Id composition = tên clip.
- Beat: cảnh có k câu thì chia thành các beat, mỗi beat đổi hình đúng lúc một câu bắt đầu (`BeatDef = [sentenceIdx, draw, frameOffset?]`; beat 0 luôn bắt đầu ở `t0`). Hàm vẽ nhận `t` (khung kể từ đầu beat), `u` (0→1 trong beat), `pz` (0→1 trong khoảng nghỉ cuối cảnh có pause). Mỗi **nhóm câu** cần một hình riêng (không để một hình cả cảnh).
- Vùng an toàn x 140–940, y 170–1630, tâm 540; hình hero bắt đầu ở y≈630 (`Y0`), thẻ tag y 1270, phụ đề đỉnh top 190. Chữ tối thiểu ≈24 px.
- Hook ở khung 0: `HOOK` trong `data.ts` (dạng `"dòng 1|dòng 2 có *từ nhấn*"`), `HOOK_UNTIL = 60`. Khung 0 không được trống; cảnh 0 có `t0 = 0`.
- Dùng đúng `theme.ts`/`anim.ts`: `snap` cho gần như mọi thứ, `pop` chỉ logo và nút, `Lift` ≤ 1–3 lần/clip, thẻ cuối `EndCard`. Đừng truyền `transform` vào `In` (ghi đè hiệu ứng); đặt transform ở phần tử con. Không emoji (render ra ô trống).
- Font Google qua `@remotion/google-fonts`: **cần mạng lúc render**; mất mạng làm hỏng một đoạn, chạy lại.
- Ghi file có ký tự `\` hoặc regex bằng công cụ ghi file; tránh `node -e`/heredoc dài chứa `\`.

### 6.2 Quy trình viết hình
Với mỗi cảnh trong storyboard: (1) đọc câu lời, (2) chọn vật chính (cửa sổ web, chuỗi bước, chat, bảng test case, thẻ trạng thái…) từ bộ vẽ có sẵn hoặc viết thêm vào `Flow.tsx`, (3) khai beats, (4) `npx tsc --noEmit` sạch, (5) xem tờ hero (mục 7). Bảng dữ liệu/ID/số trong hình là minh họa của script (VD 120/114/6, ID 1058); không thêm số ngoài script.

## 7. Xem tờ khung TRƯỚC khi render đầy đủ (render đầy đủ mất 30–40 phút)
```powershell
npx tsc --noEmit
npx remotion still src/index.ts <clip>-hero-0 out/<clip>-hero-0.png     # 18 beat / tờ, N = 0..ceil(beats/18)-1
npx remotion still src/index.ts <clip>-sheet out/<clip>-sheet.png         # ~16–20 khung tiêu biểu cả clip
npx remotion still src/index.ts <clip> out/x.png --frame=N                # một khung cỡ thật 1080x1920
```
Mở từng ảnh bằng công cụ xem ảnh của agent và soát: chữ tràn/rớt dòng lẻ, thẻ đè nhau, phụ đề che nội dung, khối lệch tâm 540 quá 10 px, nội dung ngoài vùng an toàn, khung trống, số sai so với script. Với cảnh dày chữ chụp thêm full-scale (chọn khung giữa câu, không phải khung đang mờ chuyển cảnh). Sửa → chụp lại → mới đi tiếp. Hero chưa chụp lại sau lần sửa cuối thì ghi "chưa kiểm lại".

## 8. Nhạc và âm hiệu
- Nhạc tự tạo bằng code (không giấy phép): `node scripts/make-music.mjs` → `public/music.mp3` (118 bpm, C trưởng, 76 s, lặp bằng `loop`; video dài hơn thì tăng `SECONDS` trong script rồi chạy lại). `public/music.*` bị gitignore, tạo lại khi thiếu.
- SFX: `node scripts/make-sfx.mjs` → `public/sfx/{pop,click,swipe,chime,ding}.mp3`. "swipe" thay tiếng "xẹt" cũ (Vu không thích tiếng xẹt).
- Trộn trong `index.tsx` (`Voice`): nhạc `volume = 0.7 × (1 − 0.72 × talk) × fade` (hạ khi có lời, dốc 6 khung, tắt dần 24 khung cuối); narration.wav nguyên; SFX: chime ở cảnh đầu chương (0.4), swipe ở cảnh khác (0.28), pop mỗi thẻ tag hiện (0.2). Mục tiêu tổng ≈ −18.8 dB.

## 9. Render (chạy nền, lâu)
```powershell
node scripts/v6-render.mjs --clip <clip>                 # chunk 2400 khung, --concurrency 6
```
- Render từng đoạn `out/<clip>/part-NN.mp4` (bỏ qua đoạn đã có → **chạy lại được sau lỗi**), render audio `audio.aac`, nối `picture.mp4`, ghép tiếng + chương → `out/<clip>-shorts.mp4` (riêng smartphone: `out/smartphone-v6-shorts.mp4`).
- **Sau mọi lần sửa script/giọng/timing: XÓA** `out/<clip>/audio.aac`, `out/<clip>/picture.mp4`, các `out/<clip>/part-*.mp4` bị ảnh hưởng và file `*-shorts.mp4` cuối trước khi render. Script chỉ dựng audio khi `audio.aac` chưa có, nên để sót là video ghép tiếng CŨ (đã gây lệch ~10 s ở bản smartphone v2). Chỉ đổi tiếng mà hình không đổi: giữ `part-*.mp4`, xóa `audio.aac`, chạy `--audio-only` rồi chạy lại không cờ để ghép.
- Chỉ đổi một đoạn hình: xóa part tương ứng (khung `a..b` = `i*2400 .. +2399`).
- Lệnh dài >2 phút phải chạy nền; đừng chờ bằng sleep dài.

## 10. Kiểm trước khi giao (bắt buộc, ghi kết quả thật)
Đặt `FF` là đường dẫn ffmpeg (mục 0) và `V` là file MP4.
1. Giải mã đủ: `& $FF -v error -xerror -i $V -f null -` (không in gì = đạt).
2. Thời lượng, 1080×1920, 30 fps, có 1 luồng video + 1 luồng audio, có chương: `& $FF -hide_banner -i $V` (đọc Duration/Stream). Thời lượng ≈ `timing.total/30`.
3. Âm lượng ≈ −18.8 dB: `& $FF -i $V -af volumedetect -vn -f null -`.
4. Đồng bộ: chạy `bcflow-sync-verify.mjs` (đường Tram) hoặc so sóng âm MP4 với `public/<clip>/narration.wav` ở ≥5 mốc rải đều (kỳ vọng lệch cố định ~40 ms) và xem khung hình + phụ đề ở một mốc cuối video.
5. Khung mẫu: trích 6–10 khung rải đều từ chính MP4 (`-ss <giây> -frames:v 1`) và xem (không chỉ xem tờ khung).
6. Thumbnail từ chính MP4: `& $FF -ss 1.5 -i $V -frames:v 1 -q:v 2 thumb.jpg` (1080×1920, <2 MB, chữ hook đã đứng yên).
7. Ghi rõ **chưa kiểm**: không nghe được âm thanh (cách đọc, nhạc, âm hiệu thuộc Vu), chưa xem video chạy liền từ đầu đến cuối, phiên âm mới chưa nghe, giọng đổi giữa chừng, hero chưa render lại.

## 11. Giao file
- Copy MP4 + `out/<clip>.srt` + thumbnail sang `F:\Claude\Reports\` với **hậu tố phiên bản mới** (`..._v3`, `..._v4`; tên cũ có thể đang mở trong trình phát → "Device or resource busy"). `ls` sau khi copy để chắc file có mặt và kích thước khớp; xóa bản lệch đã giao nhầm. Không ghi đè bản Vu đang xem.
- Tên mẫu: `360Plus_QA_<ChủĐề>_<Giọng>.mp4` (Giọng: `Tram` | `EdgeTTS`).
- Báo cáo cuối (tiếng Việt, ngắn, kết quả trước): đường dẫn MP4/SRT/thumbnail, thời lượng, số câu/cảnh, kết quả kiểm 1–6 (số thật), commit, danh sách **chưa kiểm** (mục 10.7).

## 12. Commit, checkpoint, đẩy việc
- Commit + push sau MỖI batch xong (quy tắc `COMMIT.md` toàn cục của Vu): chỉ `git add` file nguồn của batch (`src/clips/<clip>`, `public/<clip>*` nếu nhỏ và chưa ignore, `scripts/`, `src/Root.tsx`, `package.json`, `HANDOFF.md`, playbook). **Không** commit MP4, `out/`, `public/music.*`, node_modules, thông tin đăng nhập. Không `git add -A` (repo luôn có thay đổi khác của người khác). Không force-push/amend/bỏ hook. Push lỗi thì dừng và báo.
- Nếu agent chạy ở chế độ helper do Claude giao thì KHÔNG chạy git (Claude commit); khi Vu mở agent làm chính thì agent commit theo trên.
- Cuối mỗi batch lớn, cập nhật `HANDOFF.md` (mục clip: lệnh, kết quả, chưa kiểm) và ghi checkpoint `knowledge/session-state/QA_REMOTION_VIDEO_<ngày>.md` (trạng thái, file đã giao, việc kế tiếp). Chat dài thì gợi ý mở chat mới (rule `new-chat-reminder`).

## 13. Sai sót đã gặp — đừng lặp lại
1. Giọng lệch phụ đề do audio cũ còn cache (mục 9). Luôn xóa audio/picture/final rồi render; kiểm đồng bộ trước khi giao.
2. Thuật ngữ gây hiểu nhầm ("Project 360 Plus QA Academy" thực ra là project trong ChatGPT). Gọi tên đủ nơi chứa ở lần đầu.
3. Vẽ sai nền tảng (điện thoại thay vì web) và 1 hình/cảnh. Hỏi nền tảng; dùng beat.
4. `cp` đè file đang mở. Dùng hậu tố phiên bản.
5. Chữ lệch/chồng trong Chain, Stairs, Pair2, Road, bóng thoại hẹp; ô status, sơ đồ trạng thái, thẻ Playwright, tiêu đề chương, nhấp nháy thẻ (bcflow): luôn xem tờ hero sau khi sửa layout; chữ tối thiểu 24 px; tính chiều cao thẻ theo số dòng (chữ 40–46 px ≈ 26–30 ký tự/dòng trong thẻ rộng 800).
6. Phụ đề: tối đa 2 dòng, ≈26 ký tự/dòng, không dấu phẩy ngay sau từ nhấn.
7. Mất mạng khi render (font Google) → một đoạn hỏng: chạy lại lệnh render.
8. Credit ElevenLabs hết giữa chừng; giao diện thay đổi sau nạp. Kiểm credit trước, ghi cài đặt, nghe chỗ nối.
9. Không có `lexicon-extra.json` → `v6-tts` báo lỗi. Luôn tạo.
10. Agent không nghe được audio: không được khẳng định "giọng/nhạc ổn".

## 14. Khuôn ngắn (testcase / training, 1–3 phút)
`src/clips/<clip>/script.json` phẳng: `{ "voice":"vi-VN-HoaiMyNeural","rate":"+10%","voiceStart":56,"hook":"dòng1|dòng *nhấn*","hookUntil":60,"sentences":[{"role":"dẫn","say":"…","sub":"dòng1|*từ nhấn* dòng2","gap":0.4}] }`.
Lệnh: `node scripts/tts.mjs <clip>` (tạo `public/<clip>/s01.mp3…` + `timing.json`; phiên âm lấy từ `lexicon.json`), dựng `Scenes.tsx` theo `sc(n).start/end`, đăng ký `<clip>` + `<clip>-sheet` trong Root, `npx remotion still ... <clip>-sheet`, `npx remotion render src/index.ts <clip> out/<clip>.mp4 --codec=h264 --crf=18`. Chi tiết từng bước và luật bố cục: `Workspace\qa-shorts\CODEX_PROMPT.md` + `STYLE_PROMPT.md`. Hiện chưa có clip ngắn nào cần dựng mới; nếu Vu yêu cầu thì làm theo hai file này.

## 15. Ghi chú riêng từng agent
- **Cả ba**: đọc playbook này một lần, rồi `HANDOFF.md` mục clip gần nhất; không đọc lại toàn bộ repo. Đọc ảnh bằng công cụ xem ảnh; nếu agent không xem được ảnh thì ghi "chưa kiểm hình" thay vì đoán.
- **Claude**: dùng skill `qa-remotion-video` (tóm tắt ngắn) + playbook này; xem ảnh bằng Read; Chrome qua Claude in Chrome cho ElevenLabs.
- **Codex**: lệnh trên là PowerShell/Node chạy từ `F:\Claude\Workspace\qa-shorts`; render dài chạy nền; ghi file có `\` bằng công cụ ghi file. Ở chế độ helper, theo `knowledge\Codex_Playbook.md` (chỉ việc cơ học).
- **agy**: như Codex; ở chế độ helper chỉ trên bản sao (rule `agy-helpers`). Không dùng Chrome của người khác; ElevenLabs (cần Vu đăng nhập) để Claude/Vu làm hoặc chuyển Edge.
- Việc không cơ học (chọn concept hình, đổi lời, chọn phiên âm, quyết định giao) luôn hỏi Vu khi không chắc; việc rẻ thì chọn mặc định hợp lý và nói rõ giả định.

## 16. Prompt mẫu giao cho Codex/agy (dán nguyên)
```text
Bạn làm việc trong F:\Claude\Workspace\qa-shorts. Đọc F:\Claude\knowledge\Video_Production_Playbook.md (một lần), rồi dựng video <clip> theo đúng playbook từ mục 3 đến 11, dùng khuôn V6 và giọng <Edge|Tram>. Nguồn kịch bản: <đường dẫn source.md>. Hook: "<...>". Giữ nguyên lời đã duyệt. Không bịa số, không tự đổi màu, không commit MP4/out. Chạy kiểm mục 10 bằng số thật; nói rõ phần chưa kiểm (không nghe được âm thanh, phiên âm mới). Commit + push chỉ file nguồn (mục 12). Báo cáo tiếng Việt, kết quả trước.
```

Liên quan: `Workspace\qa-shorts\HANDOFF.md`, `STYLE_PROMPT.md`, `CODEX_PROMPT.md`, skill `qa-remotion-video`, rule `codex-helpers`, `agy-helpers`, `one-tab-per-profile` (khi dùng Chrome helper).

## 17. Format ngang 16:9 "wide" (web/YouTube) — Vu 2026-12-16, lead yêu cầu

Yêu cầu của lead: thêm một format video ngang (1920×1080, kiểu YouTube), **style và cách dựng y chang short** (hook, phụ đề từng chữ nảy, thẻ trắng, `snap`/`pop`, nền kem, giọng, nhạc, SFX, EndCard); chỉ khác kích thước khung. Không đổi lời, không đổi giọng, không đổi `timing.json`: một kịch bản, hai khung hình.

### 17.1 Hai cấp độ (làm theo thứ tự, báo Vu đang ở cấp nào)
| Cấp | Là gì | Trạng thái 2026-12-16 |
|---|---|---|
| **A. Wrapper** (`src/Landscape.tsx`) | Bản dọc 1080×1920 thu vừa chiều cao (scale 0.5625, rộng ~607 px) đặt giữa khung 1920×1080; hai bên là chính cảnh đó phóng to, làm mờ (`blur(36px) brightness(.62)`), bản câm (`<Clip silent />`) để giọng/nhạc không phát hai lần. | XONG, commit `830d2de`. Composition `testcase-wide`, `training-wide`, `smartphone-wide`, `bcevent-wide`, `bcflow-wide` (đăng ký trong `src/Root.tsx`, độ dài = bản short). Mới kiểm 1 khung `testcase-wide`, chưa render đủ MP4. Nhược: nội dung nhỏ, hai bên chỉ là nền mờ; Vu nhận xét đây chưa phải "dạng web" thật. |
| **B. Bố cục ngang thật** | Vẽ lại từng cảnh cho khung 1920×1080 (nội dung trải ngang), dùng đúng kit/theme/anim. | MOCKUP 5 giây xong (`src/WideMock.tsx`, composition `wide-mock`, commit `a569dad`, MP4 `out/wide-mock.mp4`); Vu chưa duyệt. CHƯA dựng clip thật. Chỉ làm khi Vu nói "ok dựng thật" và nói rõ clip nào. |

### 17.2 Cách Claude dựng (cấp A), làm lại y hệt
1. `src/Landscape.tsx` export `LW=1920`, `LH=1080` và `Landscape: React.FC<{Clip}>` với `Clip: React.FC<{silent?: boolean}>`. Lớp nền: `<AbsoluteFill style={{filter:'blur(36px) brightness(0.62) saturate(1.1)', transform:'scale(1.06)'}}>` chứa khối 1080×1920 scale `LW/W` (=1.778) căn giữa, bên trong `<Clip silent />`. Lớp chính: khối 1080×1920 `transform: scale(LH/H)` (=0.5625), `left=(LW-W*s)/2`, `top=0`, bóng `0 0 120px rgba(0,0,0,.45)`, bên trong `<Clip />` (có tiếng).
2. `src/Root.tsx`: import `{Landscape, LW, LH}` rồi đăng ký vòng lặp: với mỗi `[id, Clip, frames]` thuộc `testcase, training, smartphone, bcevent, bcflow`: `<Composition id={`${id}-wide`} component={() => <Landscape Clip={Clip} />} width={LW} height={LH} fps={FPS} durationInFrames={frames} />`. Clip mới (V6) phải nhận prop `silent` và bỏ `<Voice/>` khi `silent`, y như `BcFlowClip`; không có `silent` thì bản wide sẽ phát tiếng hai lần.
3. Kiểm: `npx tsc --noEmit` (2 lỗi cũ `bcevent/Beats.tsx(283,322) TS2783 'view'` có từ trước, không do wide; còn lại phải sạch) → `npx remotion still src/index.ts <clip>-wide out/<clip>-wide.png --frame=N` rồi xem ảnh.
4. Render bản wide, **dùng lại audio của bản short** (cùng timing nên audio y hệt):
   - Clip ngắn (testcase/training): `npx remotion render src/index.ts <clip>-wide out/<clip>-wide.mp4 --codec=h264 --crf=18` (có tiếng sẵn qua `Clip`).
   - Clip dài V6 (smartphone/bcevent/bcflow): `scripts/v6-render.mjs` KHÔNG dùng được trực tiếp với `--clip <clip>-wide` (nó lấy `--clip` làm id composition, tên thư mục `out/<clip>` và file `out/<clip>.chapters.txt`). Làm tay theo từng đoạn: `npx remotion render src/index.ts <clip>-wide out/<clip>-wide/part-NN.mp4 --codec=h264 --crf=18 --muted --frames=a-b --concurrency=6` (chunk 2400 khung, y cách script), nối bằng ffmpeg concat thành `picture.mp4`, rồi ghép với `out/<clip>/audio.aac` (đã có từ bản short; muốn dựng lại thì `node scripts/v6-render.mjs --clip <clip> --audio-only`) và `out/<clip>.chapters.txt`: `ffmpeg -i picture.mp4 -i audio.aac -i chapters.txt -map 0:v -map 1:a -map_metadata 2 -c:v copy -c:a aac out/<clip>-wide-final.mp4`. Mỗi cảnh vẽ hai lần (nền mờ + khung chính) nên chậm hơn bản short (chưa đo); chạy nền.
5. Kiểm đúng mục 10 nhưng độ phân giải **1920×1080**, 30 fps. Thumbnail 1920×1080 từ chính MP4.
6. Giao: hậu tố `_Wide` (VD `360Plus_QA_<ChủĐề>_<Giọng>_Wide.mp4`), không ghi đè bản short.

### 17.3 Cách Claude dựng mockup cấp B (`src/WideMock.tsx`), mẫu để làm clip thật
Một component cảnh 150 khung (5 s), tự chứa, đăng ký `wide-mock` 1920×1080 qua `<WideMockComp />` trong `Root.tsx`. Cảnh lấy từ clip `testcase` ("Test case 360 Plus": 3 thẻ Đã có / Cần sửa / Còn thiếu). Cách làm:
- **Hook** trên đỉnh: thanh `hookGrad`, chữ 72 px/800, `letterSpacing -0.04em`, từ nhấn `theme.hookKey`, bo 30 px, `top: 70`, canh giữa trên toàn chiều ngang 1920 (không dùng `safe`/`Hook` của kit vì chúng khoá theo 1080). Vào bằng `snap(f,10)` + trượt từ −16 px.
- **Thẻ nội dung**: `Card` kit, `left 160, top 290, width 1600, height 400`, tiêu đề `IconBox 72` + `Txt 52`; bên trong **lưới 3 cột** (`gridTemplateColumns:'1fr 1fr 1fr'`, gap 28) thay cho 3 thẻ xếp dọc của bản short. Mỗi ô vào lần lượt ở khung 40/62/84 bằng `snap(f - at, 12)`: `opacity`, `translateY((1-p)*28)`, `scale(.94→1)`. Chip + `Txt 40`.
- **Phụ đề** dưới đáy: viên trắng `bottom: 80`, chữ 58 px/800, từng chữ nảy (`snap(f-102-i*2, 9)`, trễ 2 khung/chữ, trượt 16 px), từ cuối tô `theme.primary`.
- Nền: `<Backdrop />` của kit.

### 17.4 Luật bố cục ngang (cấp B) — thay cho vùng an toàn dọc
- Khung 1920×1080. **Vùng an toàn: x 160…1760, y 90…990, tâm ngang 960** (đối xứng quanh 960, không ghi cứng). Tâm dọc 540.
- Hook: top ≈70, chữ 64–76 px, ≤7 từ, một hàng ngang (rộng tối đa 1600). Phụ đề: đáy `bottom ≈ 80`, chữ 56–60 px, tối đa 2 dòng, ≈45–50 ký tự/dòng. Vùng nội dung giữa y ≈ 290…880.
- Chữ nội dung tối thiểu 30 px ở 1080p (24 px của bản dọc nhìn nhỏ trên màn ngang). Nội dung trải ngang: lưới 2–4 cột, sơ đồ trái→phải thay cho xếp dọc, cửa sổ laptop/web rộng hơn (≈ 1000–1200 px).
- Giữ nguyên: `theme.ts` (màu), `anim.ts` (`snap`, `pop` chỉ logo/nút), phong cách thẻ/chip/viên, `Lift` ≤ 1–3 lần/clip, EndCard (cần bản ngang: dựng lại bằng cùng chữ/logo xoay/viên/nút CTA, bố cục ngang).
- **Backdrop**: `src/kit/Fx.tsx` `Backdrop` hiện vẽ theo `W×H` của `theme.ts` (1080×1920) → trên khung ngang vệt màu dừng đột ngột ở x=1080 (lỗi đã thấy trên `wide-mock`). Sửa trước khi dựng clip thật: cho `Backdrop` nhận `width`/`height` (mặc định `W`,`H` để các clip dọc không đổi) và rải các `blobs` theo tỉ lệ khung ngang. KHÔNG đổi `W`,`H` trong `theme.ts` (mọi clip dọc dùng chúng).
- Component dùng `safe`/`W`/`H` cứng (Hook, Sub, EndCard, Lift, Pointer) không dùng được trong cảnh ngang: tạo bản ngang trong `src/kit/wide/` (VD `HookWide`, `SubWide`, `EndCardWide`) giữ nguyên logic chuyển động, chỉ đổi toạ độ/kích thước; đừng sửa bản dọc.

### 17.5 Quy trình dựng clip ngang thật (khi Vu duyệt mockup)
1. Chốt với Vu: clip nào, dùng lại lời/timing của clip nào (khuyến nghị: dùng đúng `script.json`/`timing.json` và audio của bản short, chỉ vẽ lại hình, nên không tốn credit giọng).
2. Sửa `Backdrop` (17.4), tạo `src/kit/wide/*`.
3. Tạo `src/clips/<clip>/wide/` (VD `Scenes.wide.tsx`, `Beats.wide.tsx`) đọc cùng `data.ts`/`timing.json`; mỗi cảnh/beat của bản dọc có một bản ngang, cùng mốc khung. Không sửa file dọc.
4. Đăng ký `<clip>-wide-real` (1920×1080, độ dài = bản short) và `<clip>-wide-real-sheet` trong `Root.tsx` (kích thước ô sheet tính theo 1920×1080).
5. Xem tờ khung/hero (mục 7) trước, rồi render + kiểm (17.2 mục 4–5).
6. Giao + commit + HANDOFF (mục 11–12). Ghi trong báo cáo: phần nào là wrapper (cấp A), phần nào bố cục thật (cấp B), phần chưa kiểm.

### 17.6 Việc đang mở (2026-12-16)
- **Training ngang tiếng Anh:** bản mẫu 10 giây `training-wide-preview` đã giao, chờ Vu duyệt bố cục và giọng trước khi dựng cả clip. Bản giao là `Reports/360Plus_QA_Training_Ava_Wide_Preview_v1.mp4`. Mở [checkpoint Training](session-state/QA_REMOTION_VIDEO_2026-12-16.md) để xem lệnh dựng, kết quả kiểm và các file đi kèm.
- **Tiếp tục Training từ chat mới hoặc chat cũ:** dùng bản chuyển ngữ 24 mục `Workspace/qa-shorts/src/clips/training/wide/script.en.json`. Bản mẫu lấy hai mục đầu, dùng Edge TTS tiếng Anh Mỹ `en-US-AvaMultilingualNeural` ở +10%, không áp lexicon tiếng Việt. Script `scripts/training-wide-preview.py` tạo giọng, đo audio để sinh timing theo khung và xuất SRT. Bố cục 1920×1080 gồm thẻ người học và panel minh họa trình duyệt trải ngang, giữ nền, màu, chuyển động và nhạc theo kit Remotion.
- Khi gửi vòng duyệt tiếp theo: xuất phiên bản mới, giải mã MP4, đếm khung hình, kiểm audio, đối chiếu phụ đề với timing và xem khung trích từ MP4. Bản hiện tại đã kiểm 6 khung hình và so sóng âm tại 5 mốc. Phát âm và nhạc nền còn chờ nghe.
- Vu chưa duyệt bản `wide-mock.mp4` riêng của `testcase` và chưa quyết cách dựng ngang cho clip đó. `broadcast-verification` dùng root riêng `src/broadcast-video.tsx` và chưa có bản wide.

## 18. Hình ảnh sản phẩm 360 Plus trong video

**Video flow guide:** Vu chốt Smartphone Registration v8 làm mẫu mặc định. Dùng [phong cách v8, quy tắc bám prototype và checklist](Video_Flow_Guide_Playbook.md#5-phong-cách-mặc-định-đã-duyệt--smartphone-registration-v8). Với flow guide, ưu tiên bố cục thật đã xác nhận trong prototype, bao gồm rail, sidebar, lưới và trạng thái sau thao tác. Dựng lại với dữ liệu demo và màu nhấn theo cảnh để đọc tốt trên video.

**Clip testcase/training:** Tiếp tục dùng cách minh họa của hai clip này theo mục 18.1.

### 18.1 Style testcase/training và kỹ thuật dựng chung (tham chiếu: `src/clips/testcase/Scenes.tsx`, `src/clips/training/Scenes.tsx`, `src/clips/smartphone/web.tsx`)
- Dùng kit video: `Card` (thẻ trắng bo 28, viền `#E6E0D6`, bóng nhẹ), `Chip`, `IconBox` + icon `IcList/IcDoc/IcCheck/IcSpark/IcQuestion/IcPerson`, `Txt`, `Bar`; bộ vẽ `web.tsx` (`Laptop`, `Win`, `Chain`, `Note`, `Ring`) khi cần cửa sổ/web/laptop minh họa; màu chỉ từ `theme.ts`; chữ Be Vietnam Pro; chuyển động `snap`/`pop` (mục 6.1).
- Với clip testcase/training, sản phẩm 360 Plus xuất hiện dưới dạng **hình minh họa cách điệu**: thẻ tên chức năng + chip nhãn + icon (VD thẻ "Test case 360 Plus", chip "Đã có / Cần sửa / Còn thiếu"), cửa sổ laptop đơn giản với vài thanh/khối, chuỗi bước, thẻ nổi. Không sao chép bố cục thật (rail/menu/bảng nhiều cột), không dùng màu/phông riêng của sản phẩm.
- Với mẫu ngang testcase/training, dùng mockup `src/WideMock.tsx` (mục 17.3) làm mẫu cảnh ngang; hook, phụ đề, nền, giọng không đổi.
- Clip phải **sinh động**: mỗi cảnh ngoài hình chính còn ≥3 thứ chuyển động (chuỗi node nối bằng đường chấm vẽ dần, thẻ nổi nghiêng nhẹ, bong bóng kết quả, huy hiệu, con trỏ `kit/Pointer` bay đến và bấm có sóng, `Sparkles`, icon minh họa); có thứ mới vào hoặc đổi sau mỗi ~10–20 khung; không để khung nào chỉ có một hình đứng yên; hình chính không chiếm cả khung (khung ngang: thẻ/mẫu rộng ≈ 600–1000 px, có bóng và nhún nhẹ `Math.sin(f/14)*7`).
- Video flow guide dùng khung laptop cho web và khung điện thoại dọc cho app. Khi hai bên cùng xuất hiện, đặt laptop bên trái và điện thoại bên phải. Dùng tỷ lệ màn hình laptop 16:10 và điện thoại 9:19.5. Khi cùng xuất hiện ở cùng tỷ lệ, điện thoại rộng khoảng 1/4 màn hình laptop. Phóng to ô thao tác bằng một khung riêng nối với vùng tương ứng. Bỏ nhãn “Illustration” và “Minh họa” trên video flow guide. Xem quy tắc khung thiết bị trong [playbook video flow guide](Video_Flow_Guide_Playbook.md).

### 18.2 Dữ liệu trong hình: theo kịch bản hoặc tên generic
- Không đưa dữ liệu thật từ ảnh chụp Vu gửi (tên thiết bị/project/team/user thật, địa chỉ, email, ID, số lượng thật) vào code, video hay playbook.
- Thứ tự: (1) lấy theo kịch bản; (2) nếu không có, dùng tên generic kiểu tên người + loại thiết bị ("Kelly's Smartphone", "Bob's Smartwatch", "Kelly's Lobby Camera", "Demo Project A/B", "123 Main Street, Springfield", ID `1001`), số tròn dễ đọc hoặc đúng số kịch bản.
- Giữ tên nhãn giao diện chung (Devices, Alert Center, Active, Archived...) vì đó là tên chức năng, không phải dữ liệu.
- Ảnh chụp workspace Vu đưa có dữ liệu/tài khoản thật: không commit/push (auto-mode chặn), không ghi email/mật khẩu ở bất kỳ đâu.

### 18.3 Di sản
- Kit `src/kit/p360.tsx` (LEGACY, đã cắt còn khung `ProductWindow`/`ProductCrop`/`ProductScale`/`PIcon`/`P`) CHỈ còn vì `src/clips/bcevent/wide/` (mockup tiếng Anh ngang của phiên khác) import. Không dùng cho clip mới. Khi Vu duyệt dựng lại `bcevent/wide` theo style mục 18.1 thì xóa file này.
- Composition `product-mock` và `src/ProductMock.tsx` đã xóa.

## 19. Lỗi đã gặp khi dựng wide (2026-12-16) — đừng lặp lại
1. **Render lỗi `seek-to-frame` (không có thông báo rõ)** khi `npx remotion render ... wide-mock` mặc định: chạy lại với `--concurrency=2` thì xong (150 khung). Cảnh nặng (blur, nhiều SVG) thì hạ concurrency, đừng thử lại y nguyên.
2. **Máy không có `python`** (alias Microsoft Store): sửa file bằng công cụ Edit/Write hoặc `sed -i`, không dùng `python -` trong lệnh. (Python của Codex runtime chỉ dành cho edge_tts, mục 0.)
3. **`tsc` luôn báo 2 lỗi cũ** `bcevent/Beats.tsx(283,322) TS2783 'view'`: không do mình; lọc bằng `| grep -v bcevent/Beats`, mọi lỗi khác phải sạch.
4. **`Backdrop` vẽ theo 1080×1920** → khung ngang bị cắt nền ở x=1080 (thấy ở `wide-mock`). Chưa sửa; cách sửa ở mục 17.4 (nhận `width/height`, mặc định `W/H`).
6. **Phụ đề/nhãn node xuống dòng** (VD "Cảnh báo" bị rớt dòng khi `width: 160`): đặt `whiteSpace: 'nowrap'` và để khung đủ rộng; luôn xem ảnh khung giữa cảnh.
7. **Chặn commit ảnh có dữ liệu thật:** ảnh chụp workspace chứa email tài khoản, tên project/thiết bị thật → auto-mode chặn `git add` (Sensitive Information Leakage). Ảnh tham chiếu giữ cục bộ trong `reference/p360/` (đã gitignore); ảnh đăng nhập xóa hẳn; không commit/push ảnh chụp trừ khi Vu cho phép rõ; không ghi email/mật khẩu vào code hay playbook.
8. **Hook của môi trường đổi lệnh Bash** (`rtk ...`) làm classifier không duyệt được lần đầu: chạy lại đúng lệnh đã bị hook sửa (một lần), đừng đổi cách làm.
9. **`v6-render.mjs` không dùng được với id `*-wide`** (mục 17.2): render tay từng đoạn rồi ghép audio của bản short.
10. **Wrapper (cấp A) bị Vu coi là chưa đạt** ("nội dung quá nhỏ ở giữa"): với clip giao thật dùng bố cục ngang thật (cấp B) + giao diện sản phẩm dạng mẫu nhỏ nổi (mục 18.5), không đưa wrapper làm bản giao chính.
11. **Cảnh chỉ có một màn hình đứng yên** bị Vu chê (cần sinh động): mục 18.1.
12. **Kit p360 bị loại khỏi mẫu clip:** với testcase/training, dùng mục 18.1. Với flow guide, dùng mẫu v8 theo prototype và dữ liệu demo.
13. **Remotion báo `spawn EPERM` hoặc browser timeout:** với máy dựng v8, dùng Chrome đã cài qua `--browser-executable="C:/Program Files/Google/Chrome/Application/chrome.exe" --chrome-mode=chrome-for-testing --timeout=90000` trong quyền được cấp cho render. Render đoạn ngắn trước để kiểm. Bản 65 giây dùng concurrency 4 và thư mục public riêng chứa đúng ảnh, giọng, nhạc và SFX cần thiết.
14. **Cập nhật voice mà bản render vẫn dùng câu cũ:** khi dùng thư mục public riêng, cập nhật MP3 đã đổi và asset mới trước khi render. Đối chiếu source JSON, thời lượng MP3 đã giải mã, timing JSON và SRT UTF-8. Kiểm lại các cue trên MP4 cuối.
15. **Kiểm phụ đề trượt do dùng offset/encoding sai:** kiểm trên frame thực của composition ở 30 fps, neo cue theo audio đã đo. Đọc tệp UTF-8. Khi dùng bản render vá một đoạn ngắn, đếm lại toàn bộ frame và kiểm phần nối, audio và chapter sau khi ghép.

## 20. Bài học từ preview v1 đến v11 — Set Up a Rule, Receive an Alert (2026-12-17)

> **Lịch sử, một phần đã bị thay thế.** Mục này ghi các vòng sửa của bản dựng Codex (Pillow + ảnh prototype + vá audio). Các điểm **nội dung** vẫn đúng (thứ tự trigger, Kelly + email + SMS, nhãn UI, dữ liệu demo, kiểm bố cục theo prototype). Các điểm **cách dựng** (dùng ảnh prototype đã che dữ liệu, vá từng câu giọng, bản dựng ảnh tĩnh) **không còn là cách làm**: dùng mục 21 và `Video_Build_Method_Bridge.md`.

Vu chốt **preview v11** rồi duyệt bản final đóng gói từ chính hai luồng hình và tiếng đã duyệt. Đây là mẫu tham chiếu cho các flow có wizard, thao tác trên mobile và xác nhận thông báo. [Video final](../Reports/360Plus_Set_Up_Rule_Receive_Alert_Ava_Wide_Final.mp4) · [Phụ đề](../Reports/360Plus_Set_Up_Rule_Receive_Alert_Ava_Wide_Final.en.srt) · [Kịch bản](../Workspace/qa-shorts/flows/project-subsite-sos-action-alert-script.en.md) · [Prototype Figma](https://www.figma.com/design/untXC3f3vDuq33BRiCfYhc/360-Plus-Flow?node-id=10-2)

### Các vòng sửa và nguyên nhân

| Vòng | Sai sót hoặc yêu cầu của Vu | Điều đã chốt |
|---|---|---|
| V1 → V2 | Preview đầu chỉ có lời Ava và nhiều khung tĩnh. Thiếu nhạc nền, âm hiệu và thẻ kết theo playbook. | Dùng soundtrack của kit, hạ nhạc dưới lời, thêm âm hiệu đúng mốc, có mở đầu và tổng kết ngay ở preview. |
| V2 → V3 | Ví dụ chọn **All devices** dù người xem chỉ cần áp dụng Rule cho một thiết bị. Hình và thao tác còn đơn điệu. | Chọn **Kelly’s Smartphone** trong **Individual Devices**. Giải thích **All devices** khi muốn áp dụng cho toàn bộ thiết bị trong Project hoặc Subsite. Giữ hàng Trigger theo thứ tự prototype. |
| V3 → V4 | Phần giải thích chỉ đi thẳng vào **Action Alert**, chưa cho thấy Step 3 quyết định loại Alert. Bản đồ cần đặt tại Mỹ. | Khi sự kiện khớp Rule đang Active, Rule gửi loại được chọn ở Step 3. Giới thiệu **Info Alert** và **Action Alert**, sau đó chọn Action Alert cho ví dụ SOS. Dùng New York cho các map và dữ liệu vị trí minh họa. |
| V4 → V5 | Nhiều hộp chú thích có chữ đặt cạnh màn hình khiến phần hướng dẫn giống slide. | Đưa nội dung vào lời đọc, trạng thái và thao tác trực tiếp trên UI. Giới hạn hình phụ vào chi tiết giúp giải thích sự kiện. Hộp thoại thật của sản phẩm và khung phụ đề vẫn có vai trò riêng. |
| V5 → V6 | Màn hình giản lược lệch prototype, icon minh họa rời và hiệu ứng click nhìn thô. Phụ đề sát giữa và bản đồ quá xa. | Dùng ảnh prototype đã che dữ liệu hoặc dựng lại đúng bố cục. Đưa điểm nhấn vào control thật bằng con trỏ nhỏ và vòng nhấn mảnh. Hạ phụ đề, zoom map gần Midtown và Central Park. |
| V6 → V7 | Zoom lại ở đầu từng cảnh tạo cảm giác giật. Các Trigger lặp tên và nhãn smartphone mà chưa cho thấy sự kiện. Cảnh Rule khớp quá tĩnh. Vu yêu cầu ví dụ chọn user Kelly thay cho AD Group. Mình suy rộng và bỏ luôn email, SMS. | Giữ khung UI ổn định, chỉ chuyển động con trỏ, marker hoặc tín hiệu sự kiện. Cho thấy thiết bị, Note hoặc map tạo sự kiện gì và Rule phản hồi ra sao. Dùng user Kelly và cho thấy cảnh báo đến **Activity** của Kelly. Chỉ thay lựa chọn user theo yêu cầu, giữ các kênh nhận khác đã có. |
| V7 → V8 | Vu yêu cầu khôi phục email, SMS cho Kelly, đổi tên clip cho đúng mục tiêu chung và dùng cùng phụ đề Move Device. Intro, Activity và outro cần diễn biến rõ hơn. | Recipients có ba mục của cùng một người nhận mẫu: **Kelly**, email demo và mobile demo. Tiêu đề **Set Up a Rule, Receive an Alert**, SOS là tình huống minh họa. Mở bằng Rules và thông báo mới, kết bằng Activity, email và SMS. |
| V8 → V9 | Intro và outro đổi sang nền tối. Open Project lệch prototype ở thanh điều hướng ngoài, sidebar và thiếu avatar. Activity thiếu các mục nền. | Dùng nền sáng kiểu Move Device xuyên suốt. Dựng hai lớp điều hướng, sidebar có đủ nhóm, thanh đầu và avatar demo trên màn grid. Activity giữ Alert SOS của Kelly mới nhất trên cùng, có trạng thái chưa đọc và thời gian, bên dưới là các mục demo **Download available**, **Canceled Broadcast**, **Respond to Broadcast**, **Updated Broadcast**. Vòng này thử chữ phụ đề 36 px theo góp ý tăng cỡ. |
| V9 → V10 | Mình thêm thanh 360° Plus cả vào các cảnh cận wizard. Khoảng cách giữa tiêu đề, form, thanh tiến độ và phụ đề chưa nhất quán. Intro và outro cần thêm diễn biến. | Chỉ hiện thanh đầu và avatar trên màn grid. Các cảnh **Details, Trigger, Alert, Recipients** dùng hộp thoại riêng. Căn các khung theo mép trên ổn định, chừa khoảng cho phụ đề. Mở đầu theo trình tự kích hoạt Rule, khớp sự kiện, thông báo đến Kelly. Kết lần lượt hiện ba kênh nhận. |
| V10 → V11 | Icon của thanh trái, sidebar và primary toolbar vẫn sai so với prototype. Nút email còn hậu tố **2** trong cả hình và giọng. Vu yêu cầu lấy đúng style lẫn cỡ chữ Move Device thay cho cỡ thử. | Lấy đúng glyph từ vùng icon trong ảnh prototype và đưa vào màn grid dựng với dữ liệu demo. Sửa nút và lời đọc thành **Open 360° Plus**. Chốt phụ đề **Segoe UI 33 px**, nền trắng gần đục bo 22 px, chữ xanh đậm, nhấn màu hai từ cuối và hiện từng từ theo nhịp bản Move Device v5. |

### Điểm kiểm trước khi gửi preview

- So từng shot với prototype ở 1080p. Kiểm tra biểu tượng và vị trí ở rail ngoài, sidebar, primary toolbar, avatar, nhãn control, mục đang chọn và trạng thái sau click. Đối chiếu riêng màn grid và cảnh cận wizard. Thay định danh thật bằng dữ liệu demo trước khi xuất.
- Kiểm tra Step 2 đủ chín trigger. Check-in, Collect, Geofence, Proximity, Route, SOS và Device Specific dùng smartphone đã đăng ký app trong flow này. Geofence, Proximity và Route cần thêm đúng **Geofence**, **POI** và **Route** trong Map Elements. **FEMA IPAWS** có đăng ký app tùy chọn. **Note Submitted** dùng Note mới trong Project. Dùng chuyển động cho thấy sự kiện đi từ nguồn đến kết quả, và cho thấy mối liên hệ với map ở các trigger vị trí.
- So cùng một người nhận ở Recipients, Activity, email và SMS. Giữ Kelly cùng email và số điện thoại demo xuyên suốt. Kiểm nút **Open 360° Plus** trên hình, lời đọc và phụ đề.
- Dùng [mã mẫu Move Device](../Workspace/qa-shorts/src/device-move-wide.tsx) để đối chiếu cỡ chữ, màu, nền, lề và nhịp phụ đề. Kiểm khung có phụ đề dài ở 1080p. Dùng nền đã chốt xuyên suốt, kể cả đầu và cuối. Tránh zoom lại ở mỗi cut hoặc làm rung khung UI. Đọc được thao tác trước khi chuyển cảnh.
- Kiểm nhạc và âm hiệu ngay ở bản preview đầu. Khi Vu duyệt hình và tiếng, xuất final từ bản đã duyệt và đối chiếu hash hai luồng nếu chỉ đóng gói. Bản final này có tám chapter và 6.264 khung, với hash hình, tiếng và SRT khớp preview v11. Các mục cần nghe lại phải ghi rõ theo mục 10.

## 21. Khuôn wide chuẩn: dựng bằng Remotion kit — Set Up a Rule, Receive an Alert v19/v20 (2026-12-17)

Cách làm đầy đủ từng bước, bố cục, cổng nghiệm thu: `knowledge\Video_Build_Method_Bridge.md`. Mục này giữ các bài học kỹ thuật ngắn.

Vu chê v18 (Python/Pillow+ffmpeg): giọng đoạn điện thoại "loạn", bố cục nhàm, chưa cho người khác xem. v19 dựng lại hoàn toàn trong Remotion theo look testcase/training. Code: `Workspace/qa-shorts/src/clips/sos-rule/` (`ui.tsx` giao diện sản phẩm bằng vector + dữ liệu demo, `index.tsx` 13 cảnh, `script.en.json`, `timing.json`), giọng: `scripts/sos-rule-voice.py`, ảnh mẫu khung: `scripts/stills.mjs`.
- **Giọng thu từng câu riêng (1 lần gọi Edge TTS mỗi cue), chuẩn hóa từng cue về cùng mức −20 dB (RMS đoạn có tiếng) rồi mới ghép.** Cách vá từng câu lên bản mix cũ (v15–v18) làm độ to/độ cao khác nhau giữa các câu. WordBoundary cho mốc từng chữ -> `timing.json` (khung) -> mọi beat hình neo theo `tw(scene, cue, từ)`.
- **Nhạc nền một mức xuyên suốt qua `VoiceTrack`** (ducking cố định); v18 có đoạn nhạc nhỏ hơn 10–13 dB ở chương điện thoại.
- **Không dùng ảnh Google Maps** (bản quyền): bản đồ tự vẽ SVG (`CityMap`).
- **Cùng một sườn mọi cảnh:** pill tiêu đề + thanh 9 chip bước, UI trái (cửa sổ web 1180×640 hoặc hộp thoại 1040×620), thẻ giải thích phải, phụ đề 1 dòng 48 px từng chữ sáng. Dữ liệu in trong code là demo (Kelly, kelly@example.com, +1 (212) 555-0142, Demo Project A).
- **Kỹ thuật kiểm khung:** `node scripts/stills.mjs <comp> <outDir> f1,f2,...` (1 bundle, nhiều still) rồi ghép lưới bằng ffmpeg `xstack` để xem 9 khung một lần.
- **Lỗi đã gặp:** `interpolate` inputRange phải tăng chặt (cảnh 0 có `[0,0,...]`); chỉ số từ `tw()` vượt số từ của cue sẽ báo `Cannot read properties of undefined (reading 's')` — in danh sách từ bằng một dòng node trước khi gắn beat; `str.split()` tách "360° Plus" thành hai từ hiển thị -> dùng placeholder.
- **Render:** `--concurrency=4 --codec=h264 --crf=16 --pixel-format=yuv420p --color-space=bt709` ~ 9 phút cho 5.209 khung, file 56 MB, −17.7 LUFS, peak −2.6 dBFS, LRA 3.2 (v18: yuvj420p 221 kb/s).
- **v20 (cùng ngày, Vu: "rất thích", sửa chồng khung + gộp Trigger Reference vào video 1 vì lead không muốn tách 2 video):** thẻ giải thích (`Note`) có chiều cao cố định 118 px (compact 92 px), tiêu đề/phụ đề `nowrap`, câu ≤ ~25 ký tự, bước xếp ≥ 152 px (compact ≥ 112 px); xếp chồng nhiều thẻ phải kiểm bằng khung thật vì phụ đề dài tự xuống dòng làm thẻ cao hơn. Cảnh `refs` (Trigger Reference, 68 s, 10 cue) chèn giữa Details và Trigger: hàng 9 chip trigger, trái = sơ đồ Event → Active rule → Alert hoặc bản đồ tự vẽ (Geofence/POI/Route, điểm điện thoại chạy), phải = thẻ "get ready" hiện từng mục. Thêm cảnh vào giữa: dùng `script.en.json` + chạy lại `sos-rule-voice.py` (cache giữ nguyên giọng các cue cũ), rồi đánh số lại `tw(n,…)`, `SC[n]`, `STEP_OF`, `SCENES`. Tổng 4:01, 7.234 khung, −17.5 LUFS.
- **Device Move v6** (2026-12-17). Với nhãn nằm trên viền ô nhập, kiểm ở 100% trên MP4. Vòng nhấn cần bao trọn cả nhãn. Bản này nâng cạnh trên thêm 14 px và kiểm lại cả bốn ô. Tách đường đi con trỏ khi menu đã đóng để tránh trỏ nhầm vào ô phía sau. Giữ nguyên cụm Demo Project B và Demo Subsite B khi chia phụ đề, đổi cụm đúng khung từ đầu tiên.
- **Broadcast Events v4** (2026-12-18). Khi xuất SRT từ WordBoundary, dùng thứ tự ưu tiên của Captions.find. Dòng sau bắt đầu sớm nhất ở frame ngay sau frame cuối dòng trước. Kiểm tra từng câu với bản mix bằng scripts/broadcast-events-check.py. Xem vùng quanh nhân vật SVG ở 100% để phát hiện ký tự thừa.
