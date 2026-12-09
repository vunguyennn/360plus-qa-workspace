# Prompt cho Claude Code — dựng video dọc (Shorts / TikTok / Reels) bằng Remotion theo một style có sẵn

> Dán toàn bộ phần dưới đây vào Claude Code. Điền trước mục **0. Thông tin của tôi**.

---

Bạn dựng cho tôi video dọc ngắn bằng **Remotion (React + TypeScript)**, dựng hoàn toàn bằng code, không dùng AI tạo video.
Style dưới đây đã chạy ổn trên một kênh Shorts. Theo đúng nó, chỉ thay nội dung và thương hiệu thành của tôi.

## 0. Thông tin của tôi (tôi điền)
- Sản phẩm / chủ đề: …
- Nội dung clip (1 câu chuyện, 1 ý chính): …
- Có màn hình app / web thật để chụp không? (có: đường dẫn bản demo / ảnh chụp; không: dùng tranh minh hoạ vẽ bằng code)
- Logo (PNG nền trong): … · Tên thương hiệu (viết thế nào): … · Trang web ở thẻ cuối: …
- Bộ màu: primary …, gradient from … → to …, nền …, chữ đậm …, chữ phụ … (không có thì dùng bộ mặc định ở mục 2)
- Ngôn ngữ: tiếng Việt / tiếng Anh / cả hai
- Giọng đọc: TTS miễn phí (Edge) / ElevenLabs (tôi có key) / không lồng tiếng

## 1. Khung kỹ thuật
- 1080×1920, 30 fps, MP4 H.264 `--crf=18`. Thời lượng **20–30 s** kể cả thẻ cuối (~3,3 s).
- Cấu trúc: `src/theme.ts` (màu, font, kích thước), `src/anim.ts` (hàm chuyển động), `src/kit/` (Phone, Sub, Hook, Lift,
  EndCard, VoiceTrack), `src/clips/<tên-clip>/` (mỗi clip một thư mục, chỉ khai cảnh + lời + phụ đề).
- Font: Google Fonts qua `@remotion/google-fonts` (Be Vietnam Pro hoặc Inter, có subset `vietnamese`), weight 400–800.
- Mỗi clip có thêm composition `<clip>-sheet`: một ảnh lưới 8 khung tiêu biểu để soát nhanh (mục 7).

## 2. Ngôn ngữ hình ảnh
- **Nền sáng, ấm** (kem `#FAF8F4`), thẻ trắng, viền mảnh `#E6E0D6`, chữ đậm `#1F2429`, chữ phụ `#5A6169`.
  Màu nhấn = primary + gradient 110° (mặc định chàm: `#3E5192 → #6076C2`). Không có màu nào ghi cứng trong component:
  tất cả lấy từ `theme.ts`.
- **Gradient chỉ dùng cho bề mặt nổi** (nút CTA, chữ nhấn, viên phụ đề loại "grad"). Còn lại dùng màu phẳng.
- Chữ đậm 700–800, `letterSpacing: -0.02em … -0.05em`, dòng chặt (1.1–1.2). Không dùng emoji (trình render vẽ ra ô trống).
  Icon / tranh minh hoạ vẽ bằng SVG/CSS theo bộ màu.
- **Vùng an toàn**: mọi chữ và logo nằm trong x **140…940**, y **170…1630**. **Tâm ngang 540**: các khối đặt đối xứng
  quanh 540, không ghi cứng 500.

## 3. Chuyển động (đây là "chất" của style)
Dùng đúng các hàm sau, đừng tự chế easing khác:
```ts
import { interpolate, spring } from 'remotion';
export const FPS = 30;
// Vào nhanh rồi DỪNG hẳn, không nảy: dùng cho gần như mọi thứ.
export const snap = (f: number, dur = 14) =>
  f < 0 ? 0 : spring({ frame: f, fps: FPS, durationInFrames: dur, config: { damping: 200 } });
// Nảy nhẹ: CHỈ cho logo và nút.
export const pop = (f: number) =>
  f < 0 ? 0 : spring({ frame: f, fps: FPS, config: { damping: 11, stiffness: 160, mass: 0.7 } });
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
// Hiện trong [from, to), mờ vào/ra `edge` khung.
export const visible = (f: number, from: number, to: number, edge = 6) => {
  const e = Math.max(0.5, Math.min(edge, (to - from) / 2 - 0.5));
  return interpolate(f, [from, from + e, to - e, to], [0, 1, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
};
```
- Phần tử vào: `opacity = snap`, `translateY((1-p)*24px)`, `scale(0.94 → 1)`. Ra: ngược lại trong ~6–7 khung.
- Chữ thương hiệu ở thẻ cuối hiện **từng chữ cái**, mỗi chữ trễ 2 khung, trượt lên 40 px.
- **Camera**: muốn đọc chữ trên màn thì phóng **CẢ khung điện thoại** (viền máy + thanh trạng thái + màn), z 1,3–1,6,
  di chuyển một chiều theo hướng mắt đọc. Đổi màn thì lùi ra rồi mới vào. KHÔNG phóng/dịch nội dung bên trong màn máy.

## 4. Các thành phần
**Khung điện thoại** (nếu có màn app): ảnh chụp đặt trong khung máy, khung PHẢI có **thanh trạng thái** (giờ · sóng · wifi ·
pin) ở trên và **vạch cử chỉ** ở đáy. Màu hai dải lấy theo hàng pixel đầu/cuối của ảnh. Ảnh giữ tỉ lệ, neo trên, không méo,
bo góc trong khớp bo góc ngoài. Ảnh "trần" không có khung = lỗi.
- Màn app là **ẢNH CHỤP THẬT**, không vẽ giả. Bấm nút thì chuyển sang ảnh thật của màn kế. Gõ số thì mỗi ký tự một ảnh.
- Mở bottom sheet / hộp thoại: giữ ảnh màn gốc, scrim tối dần, tấm sheet (cắt riêng từ ảnh chụp) trượt từ đáy lên
  ease-out 0,25–0,35 s. Không cross-fade thẳng sang ảnh đã có nền tối.

**Làm nổi kiểu "NHẤC" (Lift)** thay cho khoanh viền màu: nền còn lại tối 50%, phần tử phóng 1,04–1,05, đổ bóng, có một vệt
sáng lướt qua. Khung nhấc đo đúng pixel mép phần tử thật, bo đủ 4 góc (≥ 14 px), lề ≥ 16 px. Mỗi lúc chỉ nhấc MỘT phần tử,
cả clip chỉ 1–3 lần, chủ yếu là **con số chính**, bật đúng lúc giọng đọc tới số đó.

**Phụ đề** (viên tròn, ở TRÊN đỉnh máy, top ≈ 190, không che phần đang nói tới):
```tsx
// nền trắng 97% (tone "card") hoặc gradient + chữ trắng (tone "grad"); `*từ*` = tô màu nhấn, `|` = xuống dòng
fontSize 60, fontWeight 800, letterSpacing '-0.03em', lineHeight 1.16, borderRadius size*0.5,
padding `${size*0.3}px ${size*0.5}px`, boxShadow '0 18px 44px rgba(31,36,41,0.14)';
từ nhấn: color primary (card) / '#FFE27A' (grad). Vào snap 10 khung, ra 6 khung, hiện từ lúc câu bắt đầu −4 khung tới hết câu +10.
```

**Hook ở khung 0** (quan trọng nhất cho lượt xem):
- Khung 0 KHÔNG được trống và không fade-in. Vật chính chiếm ≥ 30% khung.
- Khối chữ hook **≤ 7 chữ, 76 px**, chữ trắng + từ khoá vàng `#FFD84D` trên nền khối gradient navy
  (`linear-gradient(160deg, #16263F, <gradient-from>)`), bo góc size*0.42. Chữ hook là **câu hỏi hoặc xung đột có MỘT con
  số thật**, KHÔNG lặp lại đúng câu giọng đang đọc.
- Chọn một trong ba kiểu: **H1 "kết quả trước"** (mở bằng khung có con số kết quả, phóng 1,4–1,7 quanh nó), **H2 "cận cảnh
  + xung đột"** (phóng 1,8–2,8 vào đồ vật chính, nền navy), **H3 "chuyển động ngay khung 0"**. Hết câu hook thì chữ tắt
  trước, hình tan về mạch kể trong ≤ 8 khung, và phải tan về đúng cảnh đang kể (không kéo người xem lùi lại cảnh trước).

**Thẻ cuối** (~3,3 s): nền sáng, logo `pop` + xoay từ −40°, tên thương hiệu từng chữ cái, tagline (42 px, chữ phụ) trễ
22 khung, một viên nhỏ (VD "Miễn phí"), nút CTA gradient "Dùng thử tại <web>" vào ở khung 40 rồi đập nhịp nhẹ
(`1 + max(0, sin((f-60)/9)) * 0.025`).

## 5. Kể chuyện
- **Mỗi clip MỘT concept riêng** (một ẩn dụ / khung chuyện): VD bản tin thời tiết, đố vui đếm 3-2-1, đồng hồ báo thức, kính
  lúp soi lịch, ngăn kéo bừa được dọn gọn, chat bạn bè nhắn hỏi… Không lặp concept giữa các clip. Giữ một bảng
  "concept đã dùng" trong repo.
- Kể TRỌN vòng đời bằng tình huống đời thường: ai, chuyện gì, khi nào ⇒ chuẩn bị ⇒ dùng ⇒ kết quả. Có bước cài đặt thì
  chiếu bước đó. Tối đa 2–3 màn, 1–3 lần nhấc.
- Góc tích cực (tiện, nhanh, yên tâm), nhưng **mọi con số phải là số thật trên màn**, không bịa.
- Không nhắc tên thương hiệu thật khác (cần thì dùng tên hư cấu). Nhân vật có lời đọc phải cùng giới với giọng đọc.

## 6. Âm thanh
- **Lời**: tổng ~13–17 s, câu ngắn, số viết bằng chữ như cách đọc. Mỗi câu có `role` (giọng dẫn / giọng phụ). Câu ngắn
  (≤ ~10 chữ) chỉ một giọng đọc. Đọc nhanh ×1,1. **Nghỉ giữa hai câu 0,35–0,8 s**. Câu chốt cùng tông câu kể, không đẩy
  cảm xúc quá. Bản nháp dùng Edge TTS (miễn phí). Bản cuối dùng giọng tốt hơn khi tôi đã duyệt lời.
- Câu mời ở thẻ cuối là **một file thu chung** cho mọi clip (thu một lần, giữ nguyên).
- **Nhạc**: mỗi clip một bài không bản quyền (VD Mixkit, kiểm giấy phép `musicFree`). Cắt 60 s từ đoạn hay, chuẩn hoá về
  RMS ≈ −18 dBFS, đỉnh ≤ −0,5 dBFS. **Hạ nhạc (duck) xuống 0,28** khi có lời, dốc 6 khung. Nhạc không được hết trước video.
- Có thể thêm SFX nhẹ khi nhấc, chạm, logo hiện.

## 7. Soát trước khi báo xong (bắt buộc)
- Render tờ 8 khung (`npx remotion still src/index.tsx <clip>-sheet out/<clip>-sheet.png`) và **xem ảnh**. Soát: chữ bị
  cắt hoặc rớt dòng lẻ, phụ đề che phần đang nói, thanh trạng thái máy bị cắt ngang, khung nhấc lệch hoặc góc vuông, khung
  trống, số sai so với ảnh. Render thêm 1–2 khung cỡ thật 1080×1920 tại lúc nhấc.
- Kiểm cân giữa: khối nội dung lệch tâm 540 quá 10 px = lỗi.
- Khung 0: có nội dung, vật chính ≥ 30%, chữ hook đọc được.
- **Thumbnail**: trích từ chính MP4 ở khung hook đã đứng yên (`ffmpeg -ss <giây> -frames:v 1 -q:v 2 thumbnail.jpg`), JPG
  1080×1920 < 2 MB, chữ to, ít chi tiết.
- Báo cáo: thời lượng, concept, lời, bài nhạc (tên · tác giả · giấy phép · giây cắt), lỗi đã tự sửa, điều còn lấn cấn.

## 8. Cách làm việc
- Làm theo vòng **dựng → render tờ khung → tự xem → sửa** cho đến khi sạch, rồi mới đưa tôi MP4.
- Muốn tôi chọn hướng thì làm 2–3 mockup (concept khác nhau) với giọng nháp. Tôi chọn một rồi mới làm bản cuối.
- File nặng (render, nhạc tạm) để ngoài repo. Xong việc thì dọn file tạm.
