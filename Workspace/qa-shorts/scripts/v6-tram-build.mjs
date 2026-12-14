// Build narration.wav, timing.json, SRT and chapters from cached ElevenLabs Tram mp3 (one file per sentence).
// Usage: node scripts/v6-tram-build.mjs --clip bcflow [--mp3-dir public/bcflow-tram]
//   Reads sNNN.mp3 from --mp3-dir (default public/<clip>-tram); fails if any sentence is missing.
//   --dry writes all outputs to out/<clip>-dry/ (test run). Live mode writes public/<clip>/narration.wav, src/clips/<clip>/timing.json, out/<clip>.srt, out/<clip>.chapters.txt.
import { spawnSync } from 'node:child_process';
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const deps = resolve(root, '../thu_video_deps');
const ffmpeg = resolve(deps, 'imageio_ffmpeg/binaries/ffmpeg-win-x86_64-v9.0.2.exe');
const argv = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; };
const CLIP = argv('--clip', 'smartphone');
const clipDir = resolve(root, `src/clips/${CLIP}`);
const DRY = process.argv.includes('--dry'); // --dry writes everything to out/<clip>-dry/ instead of the live files
const dryDir = resolve(root, `out/${CLIP}-dry`);
const pub = DRY ? dryDir : resolve(root, `public/${CLIP}`);
const outDir = DRY ? dryDir : resolve(root, 'out');
mkdirSync(pub, { recursive: true });
mkdirSync(outDir, { recursive: true });
const mp3Dir = resolve(root, argv('--mp3-dir', `public/${CLIP}-tram`));

const FPS = 30;
const SR = 44100; // ElevenLabs Tram mp3 is 44.1 kHz mono
const END = 100;
let GAP_SENTENCE = 0.4;
const GAP_SCENE = 0.7;
const GAP_CHAPTER = 1.3;

const script = JSON.parse(readFileSync(resolve(clipDir, 'script.json'), 'utf8'));
if (script.gapSentence) GAP_SENTENCE = script.gapSentence;
const flat = script.scenes.flatMap((sc, si) => sc.sentences.map((s, k) => ({ si, k, say: s.say })));
const name = (n) => `s${String(n + 1).padStart(3, '0')}.mp3`;
// Decode every sentence to PCM and lay it out on the timeline.
const missing = flat.map((_, n) => n).filter((n) => !existsSync(resolve(mp3Dir, name(n))));
if (missing.length) throw new Error(`${missing.length} sentence mp3 missing in ${mp3Dir}, first: ${name(missing[0])}`);
const pcm = flat.map((_, n) => {
  const r = spawnSync(ffmpeg, ['-v', 'error', '-i', resolve(mp3Dir, name(n)), '-ac', '1', '-ar', String(SR), '-f', 's16le', '-'], {
    maxBuffer: 256 * 1024 * 1024,
  });
  if (r.status !== 0) throw new Error(`decode failed for sentence ${n + 1}`);
  return r.stdout;
});

let t = script.voiceStart / FPS;
let n = 0;
const place = [];
const scenes = script.scenes.map((sc, si) => {
  const sentences = sc.sentences.map((s) => {
    const dur = pcm[n].length / 2 / SR;
    const start = t;
    place.push({ n, at: start });
    n++;
    t += dur;
    const chars = s.caption.reduce((a, c) => a + c.length, 0);
    let c0 = start;
    const chunks = s.caption.map((text) => {
      const d = (dur * text.length) / chars;
      const o = { text, start: Math.round(c0 * FPS), end: Math.round((c0 + d) * FPS) };
      c0 += d;
      return o;
    });
    const o = { say: s.say, start: Math.round(start * FPS), end: Math.round((start + dur) * FPS), chunks };
    t += GAP_SENTENCE;
    return o;
  });
  const next = script.scenes[si + 1];
  t -= GAP_SENTENCE;
  const speechEnd = sentences[sentences.length - 1].end;
  t += next && next.secIdx !== sc.secIdx ? GAP_CHAPTER : GAP_SCENE;
  t += sc.pause;
  return { start: sentences[0].start, speechEnd, sentences };
});
scenes.forEach((s, i) => { s.end = i + 1 < scenes.length ? scenes[i + 1].start : s.speechEnd + 14; });
const endStart = scenes[scenes.length - 1].speechEnd + 14;
const total = endStart + END;

// narration.wav (mono 16-bit, 44.1 kHz)
const seconds = total / FPS;
const wav = Buffer.alloc(44 + Math.ceil(seconds * SR) * 2);
wav.write('RIFF', 0); wav.writeUInt32LE(wav.length - 8, 4); wav.write('WAVE', 8); wav.write('fmt ', 12);
wav.writeUInt32LE(16, 16); wav.writeUInt16LE(1, 20); wav.writeUInt16LE(1, 22); wav.writeUInt32LE(SR, 24);
wav.writeUInt32LE(SR * 2, 28); wav.writeUInt16LE(2, 32); wav.writeUInt16LE(16, 34); wav.write('data', 36);
wav.writeUInt32LE(wav.length - 44, 40);
for (const p of place) pcm[p.n].copy(wav, 44 + Math.round(p.at * SR) * 2);
writeFileSync(resolve(pub, 'narration.wav'), wav);

// timing.json for the composition
const chapters = [];
scenes.forEach((s, i) => {
  const sc = script.scenes[i];
  const last = chapters[chapters.length - 1];
  if (!last || last.secIdx !== sc.secIdx) chapters.push({ secIdx: sc.secIdx, title: sc.section, step: sc.step ?? '', part: sc.part ?? 0, start: s.start, end: s.end });
  else last.end = s.end;
});
chapters[0].start = 0;
writeFileSync(resolve(DRY ? dryDir : clipDir, 'timing.json'), JSON.stringify({ fps: FPS, endStart, total, scenes, chapters }));

// SRT + chapters
const ts = (f) => {
  const ms = Math.round((f / FPS) * 1000);
  const p = (v, w = 2) => String(v).padStart(w, '0');
  return `${p(Math.floor(ms / 3600000))}:${p(Math.floor(ms / 60000) % 60)}:${p(Math.floor(ms / 1000) % 60)},${p(ms % 1000, 3)}`;
};
let idx = 0;
const srt = scenes.flatMap((s) => s.sentences.flatMap((x) => x.chunks)).map((c) => `${++idx}\n${ts(c.start)} --> ${ts(c.end)}\n${c.text}\n`);
writeFileSync(resolve(outDir, `${CLIP}.srt`), srt.join('\n'));
const meta = [';FFMETADATA1', ...chapters.flatMap((c) => ['[CHAPTER]', 'TIMEBASE=1/1000', `START=${Math.round((c.start / FPS) * 1000)}`, `END=${Math.round(((c.end ?? total) / FPS) * 1000)}`, `title=${c.step ? c.step + '. ' : String(c.secIdx).padStart(2, '0') + '. '}${c.title}`])];
writeFileSync(resolve(outDir, `${CLIP}.chapters.txt`), meta.join('\n') + '\n');

const speech = scenes.reduce((a, s) => a + s.sentences.reduce((b, x) => b + (x.end - x.start), 0), 0) / FPS;
console.log(`${flat.length} sentences · speech ${speech.toFixed(0)} s · total ${(total / FPS / 60).toFixed(2)} min (${total} frames) · ${chapters.length} chapters`);
