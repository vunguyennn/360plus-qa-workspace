// Build a PPTX from slides.json using the qa-shorts design tokens (src/theme.ts).
import pptxgen from 'pptxgenjs';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const data = JSON.parse(fs.readFileSync(path.join(here, 'slides.json'), 'utf8'));
const out = process.argv[2] || path.join(here, 'out', 'Presentation_TestCase_Skills.pptx');
fs.mkdirSync(path.dirname(out), { recursive: true });

// Tokens mirrored from Workspace/qa-shorts/src/theme.ts (hex without #).
const T = {
  primary: '3E5192', gradTo: '6076C2', bg: 'FAF8F4', card: 'FFFFFF', line: 'E6E0D6',
  ink: '1F2429', sub: '5A6169', navy: '16263F', key: 'FFD84D', soft: 'EEF1F8',
  ok: '2E7D5B', okBg: 'E3F2EA', warn: 'B7791F', warnBg: 'FBF1DC', bad: 'B3261E', badBg: 'FBE4E2',
};
const FONT = 'Segoe UI';
const W = 13.333, H = 7.5, MX = 0.6, CW = W - 2 * MX;

const pptx = new pptxgen();
pptx.layout = 'LAYOUT_WIDE';
pptx.title = 'AI hỗ trợ QA Test Case';
pptx.theme = { headFontFace: FONT, bodyFontFace: FONT };

const txt = (s, text, x, y, w, h, o = {}) =>
  s.addText(text, { x, y, w, h, fontFace: FONT, color: T.ink, margin: 0, valign: 'top', ...o });

function frame(s, sl, idx, total) {
  s.background = { color: T.bg };
  txt(s, sl.eyebrow.toUpperCase(), MX, 0.42, 9, 0.3, { fontSize: 12, bold: true, color: T.primary, charSpacing: 3 });
  txt(s, sl.title, MX, 0.74, CW, 0.95, { fontSize: 30, bold: true, color: T.navy, valign: 'top', fit: 'shrink' });
  s.addShape(pptx.ShapeType.rect, { x: MX, y: 7.02, w: CW, h: 0.01, fill: { color: T.line }, line: { color: T.line, width: 0 } });
  txt(s, data.meta.footer, MX, 7.1, 7, 0.25, { fontSize: 10, color: T.sub });
  txt(s, `${idx} / ${total}`, W - MX - 1.5, 7.1, 1.5, 0.25, { fontSize: 10, color: T.sub, align: 'right' });
  if (sl.source) txt(s, 'Nguồn: ' + sl.source, MX, 6.68, CW, 0.25, { fontSize: 10, color: T.sub });
}

function card(s, x, y, w, h, fill = T.card) {
  s.addShape(pptx.ShapeType.roundRect, { x, y, w, h, rectRadius: 0.12, fill: { color: fill }, line: { color: T.line, width: 0.75 } });
}
function badge(s, x, y, label, d = 0.46, fill = T.primary, size = 14) {
  s.addShape(pptx.ShapeType.ellipse, { x, y, w: d, h: d, fill: { color: fill }, line: { color: fill, width: 0 } });
  txt(s, label, x, y, d, d, { fontSize: size, bold: true, color: 'FFFFFF', align: 'center', valign: 'middle' });
}
function pill(s, x, y, w, label, fill, color, h = 0.3, size = 10) {
  s.addShape(pptx.ShapeType.roundRect, { x, y, w, h, rectRadius: h / 2, fill: { color: fill }, line: { color: fill, width: 0 } });
  txt(s, label, x, y, w, h, { fontSize: size, bold: true, color, align: 'center', valign: 'middle' });
}

const R = {
  title(s, sl) {
    s.background = { color: T.navy };
    s.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 0.22, h: H, fill: { color: T.gradTo }, line: { color: T.gradTo, width: 0 } });
    s.addShape(pptx.ShapeType.ellipse, { x: 9.4, y: -2.2, w: 6.4, h: 6.4, fill: { color: T.primary, transparency: 55 }, line: { color: T.primary, width: 0 } });
    s.addShape(pptx.ShapeType.ellipse, { x: 10.6, y: 3.9, w: 4.6, h: 4.6, fill: { color: T.gradTo, transparency: 70 }, line: { color: T.gradTo, width: 0 } });
    txt(s, sl.eyebrow.toUpperCase(), 1.0, 1.35, 9, 0.35, { fontSize: 14, bold: true, color: 'FFE27A', charSpacing: 4 });
    txt(s, sl.title.map(([t, key]) => ({ text: t, options: { color: key ? T.key : 'FFFFFF' } })), 1.0, 1.85, 10.5, 1.0,
      { fontSize: 50, bold: true, color: 'FFFFFF' });
    txt(s, sl.title2, 1.0, 2.95, 10.5, 0.8, { fontSize: 34, bold: true, color: 'FFFFFF' });
    txt(s, sl.subtitle, 1.0, 4.0, 8.2, 0.9, { fontSize: 18, color: 'D5DBEB' });
    let x = 1.0;
    for (const t of sl.tags) {
      const w = 0.32 + t.length * 0.105;
      pill(s, x, 5.55, w, t, T.primary, 'FFFFFF', 0.4, 12);
      x += w + 0.15;
    }
  },

  cards(s, sl) {
    const cols = sl.cols, rows = Math.ceil(sl.cards.length / cols), gap = 0.25;
    const y0 = 1.95, hAll = 4.75;
    const w = (CW - gap * (cols - 1)) / cols, h = (hAll - gap * (rows - 1)) / rows;
    sl.cards.forEach((c, i) => {
      const x = MX + (i % cols) * (w + gap), y = y0 + Math.floor(i / cols) * (h + gap);
      card(s, x, y, w, h);
      badge(s, x + 0.3, y + 0.3, String(i + 1));
      txt(s, c.title, x + 0.95, y + 0.3, w - 1.25, 0.5, { fontSize: 18, bold: true, color: T.navy, valign: 'middle' });
      txt(s, c.body, x + 0.3, y + 0.98, w - 0.6, h - 1.15, { fontSize: 16, color: T.sub, lineSpacingMultiple: 1.12 });
    });
  },

  stat(s, sl) {
    const gap = 0.25, w = (CW - gap * 2) / 3;
    sl.stats.forEach((st, i) => {
      const x = MX + i * (w + gap);
      card(s, x, 1.95, w, 1.75, i === 2 ? T.warnBg : T.card);
      txt(s, st.value, x + 0.3, 2.05, w - 0.6, 1.0, { fontSize: 54, bold: true, color: i === 2 ? T.warn : T.primary, valign: 'middle' });
      txt(s, st.label, x + 0.3, 3.05, w - 0.6, 0.5, { fontSize: 14, color: T.sub });
    });
    const total = sl.bar.a + sl.bar.b, bw = CW, by = 4.15;
    const aw = bw * sl.bar.a / total;
    s.addShape(pptx.ShapeType.rect, { x: MX, y: by, w: aw, h: 0.55, fill: { color: T.warn }, line: { color: T.warn, width: 0 } });
    s.addShape(pptx.ShapeType.rect, { x: MX + aw, y: by, w: bw - aw, h: 0.55, fill: { color: T.primary }, line: { color: T.primary, width: 0 } });
    txt(s, String(sl.bar.a), MX, by, aw, 0.55, { fontSize: 18, bold: true, color: 'FFFFFF', align: 'center', valign: 'middle' });
    txt(s, String(sl.bar.b), MX + aw, by, bw - aw, 0.55, { fontSize: 18, bold: true, color: 'FFFFFF', align: 'center', valign: 'middle' });
    txt(s, sl.bar.aLabel, MX, by + 0.65, aw + 0.4, 0.8, { fontSize: 12, color: T.warn, bold: true });
    txt(s, sl.bar.bLabel, MX + aw + 0.45, by + 0.65, bw - aw - 0.45, 0.8, { fontSize: 12, color: T.primary, bold: true });
    card(s, MX, 5.75, CW, 0.8, T.soft);
    txt(s, sl.note, MX + 0.3, 5.75, CW - 0.6, 0.8, { fontSize: 15, color: T.navy, bold: true, valign: 'middle' });
  },

  columns(s, sl) {
    const n = sl.columns.length, gap = 0.25, w = (CW - gap * (n - 1)) / n, y0 = 1.95, h = 4.75;
    sl.columns.forEach((c, i) => {
      const x = MX + i * (w + gap);
      card(s, x, y0, w, h);
      s.addShape(pptx.ShapeType.roundRect, { x, y: y0, w, h: 0.95, rectRadius: 0.12, fill: { color: T.primary }, line: { color: T.primary, width: 0 } });
      s.addShape(pptx.ShapeType.rect, { x, y: y0 + 0.6, w, h: 0.35, fill: { color: T.primary }, line: { color: T.primary, width: 0 } });
      txt(s, c.n, x + 0.3, y0, 0.5, 0.95, { fontSize: 30, bold: true, color: 'FFE27A', valign: 'middle' });
      txt(s, c.title, x + 0.85, y0, w - 1.1, 0.95, { fontSize: 18, bold: true, color: 'FFFFFF', valign: 'middle' });
      txt(s, c.items.map((t) => ({ text: t, options: { bullet: { indent: 14 }, paraSpaceAfter: 9, breakLine: true } })),
        x + 0.3, y0 + 1.2, w - 0.55, h - 1.4, { fontSize: 15.5, color: T.ink, lineSpacingMultiple: 1.05 });
    });
  },

  steps(s, sl) {
    const n = sl.steps.length, gap = 0.12, w = (CW - gap * (n - 1)) / n, y0 = 1.95;
    sl.steps.forEach((st, i) => {
      const x = MX + i * (w + gap);
      const fill = st.skill ? T.primary : T.navy;
      s.addShape(pptx.ShapeType.homePlate, { x, y: y0, w: i === n - 1 ? w : w + 0.1, h: 1.25, fill: { color: fill }, line: { color: fill, width: 0 } });
      txt(s, st.n, x + 0.2, y0 + 0.12, 0.8, 0.4, { fontSize: 14, bold: true, color: 'FFE27A' });
      txt(s, st.title, x + 0.2, y0 + 0.45, w - 0.5, 0.75, { fontSize: 15, bold: true, color: 'FFFFFF', valign: 'top' });
      card(s, x, y0 + 1.45, w, 2.85);
      txt(s, st.body, x + 0.18, y0 + 1.62, w - 0.36, 2.4, { fontSize: 15, color: T.sub, lineSpacingMultiple: 1.1 });
      if (st.skill) pill(s, x + 0.18, y0 + 3.85, 1.05, 'AI skill', T.soft, T.primary, 0.3, 11);
    });
    txt(s, 'Mũi tên xanh: bước AI dùng skill  ·  Mũi tên tối: bước thực hiện theo quy trình QA', MX, 6.45, CW, 0.3, { fontSize: 11, color: T.sub });
  },

  phases(s, sl) {
    const cols = 3, gap = 0.25, y0 = 1.95, hAll = 4.75;
    const w = (CW - gap * 2) / 3, h = (hAll - gap) / 2;
    sl.cards.forEach((c, i) => {
      const x = MX + (i % cols) * (w + gap), y = y0 + Math.floor(i / cols) * (h + gap);
      card(s, x, y, w, h);
      pill(s, x + 0.25, y + 0.22, 0.95, c.tag, T.soft, T.primary, 0.3, 11);
      txt(s, c.title, x + 1.3, y + 0.2, w - 1.5, 0.34, { fontSize: 16, bold: true, color: T.navy, valign: 'middle' });
      txt(s, c.body, x + 0.25, y + 0.7, w - 0.5, h - 0.8, { fontSize: 14.5, color: T.sub, lineSpacingMultiple: 1.08 });
    });
  },

  ladder(s, sl) {
    const y0 = 1.95, lw = 5.6;
    txt(s, sl.ladderTitle, MX, y0, lw, 0.35, { fontSize: 15, bold: true, color: T.primary });
    sl.steps.forEach((st, i) => {
      const y = y0 + 0.5 + i * 1.45, indent = i * 0.35;
      card(s, MX + indent, y, lw - indent, 1.25);
      badge(s, MX + indent + 0.25, y + 0.38, st.n, 0.5);
      txt(s, st.title, MX + indent + 0.95, y + 0.2, lw - indent - 1.15, 0.4, { fontSize: 17, bold: true, color: T.navy });
      txt(s, st.body, MX + indent + 0.95, y + 0.62, lw - indent - 1.15, 0.6, { fontSize: 13, color: T.sub });
    });
    const rx = MX + lw + 0.5, rw = CW - lw - 0.5;
    txt(s, sl.rulesTitle, rx, y0, rw, 0.35, { fontSize: 15, bold: true, color: T.warn });
    card(s, rx, y0 + 0.5, rw, 4.2, T.warnBg);
    txt(s, sl.rules.map((t) => ({ text: t, options: { bullet: { indent: 14 }, paraSpaceAfter: 12, breakLine: true } })),
      rx + 0.3, y0 + 0.75, rw - 0.6, 3.8, { fontSize: 15.5, color: T.ink, lineSpacingMultiple: 1.1 });
  },

  severity(s, sl) {
    const y0 = 1.85, rh = 0.7, gap = 0.06;
    const col = { BLOCKER: [T.badBg, T.bad], MAJOR: [T.warnBg, T.warn], 'MAJOR / MINOR': [T.warnBg, T.warn] };
    sl.rows.forEach((r, i) => {
      const y = y0 + i * (rh + gap);
      card(s, MX, y, CW, rh);
      const [bg, fg] = col[r.sev];
      pill(s, MX + 0.25, y + (rh - 0.34) / 2, 1.55, r.sev, bg, fg, 0.34, 11);
      txt(s, r.code, MX + 2.05, y, 3.4, rh, { fontSize: 14, bold: true, color: T.navy, valign: 'middle' });
      txt(s, r.text, MX + 5.55, y, CW - 5.8, rh, { fontSize: 13, color: T.sub, valign: 'middle' });
    });
  },

  compare(s, sl) {
    const y0 = 1.9, c0 = 2.2, cw = (CW - c0) / 2, hh = 0.65, rh = 0.7;
    s.addShape(pptx.ShapeType.roundRect, { x: MX, y: y0, w: CW, h: hh, rectRadius: 0.1, fill: { color: T.navy }, line: { color: T.navy, width: 0 } });
    sl.headers.forEach((h, i) => {
      if (!h) return;
      txt(s, h, MX + c0 + (i - 1) * cw + 0.3, y0, cw - 0.4, hh, { fontSize: 16, bold: true, color: i === 1 ? 'FFE27A' : 'FFFFFF', valign: 'middle' });
    });
    sl.rows.forEach((r, ri) => {
      const y = y0 + hh + 0.1 + ri * (rh + 0.07);
      card(s, MX, y, CW, rh, ri % 2 ? T.card : T.soft);
      txt(s, r[0], MX + 0.3, y, c0 - 0.4, rh, { fontSize: 14, bold: true, color: T.primary, valign: 'middle' });
      txt(s, r[1], MX + c0 + 0.3, y, cw - 0.5, rh, { fontSize: 13.5, color: T.ink, valign: 'middle' });
      txt(s, r[2], MX + c0 + cw + 0.3, y, cw - 0.5, rh, { fontSize: 13.5, color: T.ink, valign: 'middle' });
    });
  },

  principles(s, sl) {
    const gap = 0.25, w = (CW - gap * 2) / 3, y0 = 1.95, h = 2.6;
    sl.cards.forEach((c, i) => {
      const x = MX + i * (w + gap);
      card(s, x, y0, w, h);
      badge(s, x + 0.3, y0 + 0.3, String(i + 1));
      txt(s, c.title, x + 0.95, y0 + 0.3, w - 1.2, 0.46, { fontSize: 16.5, bold: true, color: T.navy, valign: 'middle' });
      txt(s, c.body, x + 0.3, y0 + 1.0, w - 0.6, h - 1.1, { fontSize: 15, color: T.sub, lineSpacingMultiple: 1.1 });
    });
    const cy = 4.95;
    txt(s, sl.chainLabel, MX, cy, CW, 0.35, { fontSize: 15, bold: true, color: T.primary });
    const n = sl.chain.length, cg = 0.12, cwid = (CW - cg * (n - 1)) / n;
    sl.chain.forEach((t, i) => {
      const last = i === n - 1, fill = last ? T.warn : (i === 0 ? T.primary : T.gradTo);
      const x = MX + i * (cwid + cg);
      s.addShape(pptx.ShapeType.homePlate, { x, y: cy + 0.5, w: i === n - 1 ? cwid : cwid + 0.1, h: 0.9, fill: { color: fill }, line: { color: fill, width: 0 } });
      txt(s, t, x + 0.2, cy + 0.5, cwid - 0.5, 0.9, { fontSize: 13.5, bold: true, color: 'FFFFFF', valign: 'middle' });
    });
  },

  closing(s, sl) {
    const gap = 0.25, w = (CW - gap * 2) / 3, y0 = 2.2, h = 3.6;
    sl.points.forEach((c, i) => {
      const x = MX + i * (w + gap);
      card(s, x, y0, w, h);
      s.addShape(pptx.ShapeType.rect, { x: x + 0.3, y: y0 + 0.4, w: 0.7, h: 0.07, fill: { color: T.primary }, line: { color: T.primary, width: 0 } });
      txt(s, c.title, x + 0.3, y0 + 0.65, w - 0.6, 0.6, { fontSize: 22, bold: true, color: T.navy });
      txt(s, c.body, x + 0.3, y0 + 1.5, w - 0.6, h - 1.7, { fontSize: 18, color: T.sub, lineSpacingMultiple: 1.15 });
    });
  },
};

const total = data.slides.length;
data.slides.forEach((sl, i) => {
  const s = pptx.addSlide();
  if (sl.layout !== 'title') frame(s, sl, i + 1, total);
  R[sl.layout](s, sl);
  if (sl.notes) s.addNotes(sl.notes);
});
await pptx.writeFile({ fileName: out });
console.log('wrote', out, total, 'slides');
