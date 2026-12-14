// Split the V6 Smartphone onboarding script into scenes and sentences.
// Reads src/clips/smartphone/source.md + storyboard.json, writes src/clips/smartphone/script.json.
// Usage: node scripts/v6-prep.mjs [--clip smartphone|bcevent]
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const argv = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; };
const CLIP = argv('--clip', 'smartphone');
const dir = resolve(root, `src/clips/${CLIP}`);
const md = readFileSync(resolve(dir, 'source.md'), 'utf8');
const sb = JSON.parse(readFileSync(resolve(dir, 'storyboard.json'), 'utf8'));
const story = Array.isArray(sb) ? sb : sb.scenes;
const pauses = Array.isArray(sb) ? {} : sb.pauses ?? {};

const CAPTION_MAX = 92;

// Sentences end with . ! ? (a closing quote stays with its sentence).
const sentences = (text) =>
  (text.match(/[^.!?]+(?:[.!?]+[”’]?|$)/g) ?? []).map((s) => s.trim()).filter(Boolean).reduce((a, s) => { if (s.startsWith(',') && a.length) a[a.length - 1] += s; else a.push(s); return a; }, []);

// Break a long sentence into caption chunks near the middle (prefer after , : ;).
const chunk = (s) => {
  if (s.length <= CAPTION_MAX) return [s];
  const n = Math.ceil(s.length / 84);
  const out = [];
  let rest = s;
  for (let i = n; i > 1; i--) {
    const target = rest.length / i;
    let best = -1;
    let bestScore = Infinity;
    for (let k = 0; k < rest.length; k++) {
      if (rest[k] !== ' ') continue;
      const score = Math.abs(k - target) - (/[,:;]/.test(rest[k - 1]) ? 14 : 0);
      if (score < bestScore) { bestScore = score; best = k; }
    }
    out.push(rest.slice(0, best));
    rest = rest.slice(best + 1);
  }
  out.push(rest);
  return out;
};

const scenes = [];
let section = '';
let step = '';
let secIdx = 0;
let partNo = 0;
let week = 0;
let i = 0;
for (let part of md.split(/\n\s*\n/)) {
  part = part.trim();
  let m;
  if ((m = /^# Phần (\d) — /.exec(part))) { partNo = +m[1]; continue; }
  if ((m = /^## (?:(\d\d)\. )?(.+)$/.exec(part))) { section = m[2]; step = m[1] ?? ''; secIdx++; week = 0; continue; }
  if ((m = /^### Tuần (\d) — (.+)$/.exec(part))) { week = +m[1]; continue; }
  if (!section || !part || part.startsWith('#') || part.startsWith('*') || part.startsWith('**Lời dẫn**')) continue;
  const narration = part.replace(/^> /, '').replace(/\n/g, ' ');
  const [headline, kind, ...points] = story[i++];
  scenes.push({
    section, step, part: partNo, secIdx, week, headline, kind, points,
    pause: pauses[scenes.length] ?? (narration.startsWith('AI hỏi:') ? 3 : 0),
    sentences: sentences(narration).map((say) => ({ say, caption: chunk(say) })),
  });
}
if (i !== story.length) throw new Error(`storyboard has ${story.length} scenes, script gave ${i}`);

const out = { voice: 'vi-VN-HoaiMyNeural', rate: '+10%', voiceStart: 56, ...(sb.gapSentence ? { gapSentence: sb.gapSentence } : {}), scenes };
writeFileSync(resolve(dir, 'script.json'), JSON.stringify(out, null, 1));
const total = scenes.reduce((a, s) => a + s.sentences.length, 0);
const chars = scenes.reduce((a, s) => a + s.sentences.reduce((b, x) => b + x.say.length, 0), 0);
console.log(`${scenes.length} scenes, ${total} sentences, ${chars} chars, ${scenes.reduce((a, s) => a + s.sentences.reduce((b, x) => b + x.caption.length, 0), 0)} caption chunks`);
