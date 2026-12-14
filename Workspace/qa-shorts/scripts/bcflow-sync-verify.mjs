// Sync verification for a Tram build (clip bcflow by default).
// Usage: node scripts/bcflow-sync-verify.mjs [--clip bcflow] [--mp3-dir public/bcflow-tram] [--dry]
//  (a) every SRT cue range == its sentence range recomputed independently from the mp3 durations
//  (b) narration.wav has speech energy at the start of >=15 sentences (first, last, random) and silence in scene gaps
//  (c) wav duration == timing.total / fps within one frame
//  (d) caption chunk texts concatenated per sentence == sentence text
import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const ffmpeg = resolve(root, '../thu_video_deps/imageio_ffmpeg/binaries/ffmpeg-win-x86_64-v9.0.2.exe');
const argv = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; };
const CLIP = argv('--clip', 'bcflow');
const DRY = process.argv.includes('--dry');
const mp3Dir = resolve(root, argv('--mp3-dir', `public/${CLIP}-tram`));
const clipDir = resolve(root, `src/clips/${CLIP}`);
const liveWav = DRY ? resolve(root, `out/${CLIP}-dry/narration.wav`) : resolve(root, `public/${CLIP}/narration.wav`);
const timing = JSON.parse(readFileSync(DRY ? resolve(root, `out/${CLIP}-dry/timing.json`) : resolve(clipDir, 'timing.json'), 'utf8'));
const srtPath = DRY ? resolve(root, `out/${CLIP}-dry/${CLIP}.srt`) : resolve(root, `out/${CLIP}.srt`);
const script = JSON.parse(readFileSync(resolve(clipDir, 'script.json'), 'utf8'));
const FPS = 30, SR = 44100;
const gapS = script.gapSentence ?? 0.4;
const name = (n) => `s${String(n + 1).padStart(3, '0')}.mp3`;
const flat = script.scenes.flatMap((sc, si) => sc.sentences.map((s, k) => ({ si, k, say: s.say, caption: s.caption })));

let fails = 0;
const fail = (m) => { fails++; console.log('FAIL', m); };

// independent durations (samples of decoded mp3 at 44.1 kHz)
const dur = flat.map((_, n) => {
  const r = spawnSync(ffmpeg, ['-v', 'error', '-i', resolve(mp3Dir, name(n)), '-ac', '1', '-ar', String(SR), '-f', 's16le', '-'], { maxBuffer: 256 * 1024 * 1024 });
  if (r.status !== 0) throw new Error('decode ' + name(n));
  return r.stdout.length / 2 / SR;
});

// expected positions (seconds) from the durations, gaps and scene pauses
let t = script.voiceStart / FPS;
const exp = [];
let n = 0;
script.scenes.forEach((sc, si) => {
  sc.sentences.forEach(() => { exp.push({ si, start: t, end: t + dur[n] }); t += dur[n] + gapS; n++; });
  t -= gapS;
  const next = script.scenes[si + 1];
  t += next && next.secIdx !== sc.secIdx ? 1.3 : 0.7;
  t += sc.pause;
});

// (a) SRT cues vs expected sentence ranges
const srt = readFileSync(srtPath, 'utf8').trim().split(/\r?\n\r?\n/).map((b) => {
  const l = b.split(/\r?\n/);
  const m = /(\d+):(\d+):(\d+),(\d+) --> (\d+):(\d+):(\d+),(\d+)/.exec(l[1]);
  const sec = (h, mi, s, ms) => +h * 3600 + +mi * 60 + +s + +ms / 1000;
  return { start: sec(...m.slice(1, 5)), end: sec(...m.slice(5, 9)), text: l.slice(2).join(' ') };
});
const nChunks = flat.reduce((a, s) => a + s.caption.length, 0);
if (srt.length !== nChunks) fail(`SRT cues ${srt.length} != caption chunks ${nChunks}`);
let ci = 0, mism = 0;
const tol = 1 / FPS + 0.002; // one frame (SRT is frame-rounded)
flat.forEach((s, i) => {
  const cues = srt.slice(ci, ci + s.caption.length); ci += s.caption.length;
  const first = cues[0], last = cues[cues.length - 1];
  if (Math.abs(first.start - exp[i].start) > tol || Math.abs(last.end - exp[i].end) > tol) {
    mism++; if (mism <= 5) console.log(`  mismatch s${i + 1}: cue ${first.start.toFixed(3)}-${last.end.toFixed(3)} vs audio ${exp[i].start.toFixed(3)}-${exp[i].end.toFixed(3)}`);
  }
  for (let k = 1; k < cues.length; k++) if (Math.abs(cues[k].start - cues[k - 1].end) > 0.002) { mism++; console.log(`  gap inside s${i + 1}`); }
});
console.log(`(a) cue ranges vs sentence ranges: ${flat.length} sentences, ${srt.length} cues, mismatches ${mism} (tolerance ${(tol * 1000).toFixed(0)} ms = 1 frame)`);
if (mism) fail('(a) mismatches');

// (b) energy in narration.wav
const wav = readFileSync(liveWav);
const data = wav.subarray(44);
const rms = (t0, t1) => {
  const a = Math.max(0, Math.round(t0 * SR)), b = Math.min(data.length / 2, Math.round(t1 * SR));
  let s = 0; for (let i = a; i < b; i++) { const v = data.readInt16LE(i * 2); s += v * v; }
  return b > a ? Math.sqrt(s / (b - a)) / 32768 : 0;
};
let seed = 7; const rnd = () => (seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff;
const pick = new Set([0, flat.length - 1]);
while (pick.size < 20) pick.add(Math.floor(rnd() * flat.length));
let bOk = 0;
for (const i of [...pick].sort((a, b) => a - b)) {
  const e = rms(exp[i].start + 0.03, exp[i].start + 0.43);
  const ok = e > 0.01; if (ok) bOk++; else fail(`(b) no speech energy at start of s${i + 1} (rms ${e.toFixed(4)})`);
}
console.log(`(b) speech energy at the start of ${bOk}/${pick.size} sampled sentences (incl. first s1 and last s${flat.length})`);
let gapOk = 0, gapTot = 0, idx = 0;
script.scenes.forEach((sc, si) => {
  const lastI = idx + sc.sentences.length - 1; idx += sc.sentences.length;
  if (si + 1 >= script.scenes.length) return;
  const g0 = exp[lastI].end + 0.1, g1 = exp[lastI + 1].start - 0.1;
  if (g1 - g0 < 0.2) return;
  gapTot++;
  const e = rms(g0, g1); if (e < 0.002) gapOk++; else fail(`(b) scene gap after s${lastI + 1} not silent (rms ${e.toFixed(4)})`);
});
console.log(`(b) silence in scene gaps: ${gapOk}/${gapTot} gaps silent (rms < 0.002)`);

// (c) wav duration
const wavSec = data.length / 2 / SR;
const diffFrames = Math.abs(wavSec - timing.total / timing.fps) * FPS;
console.log(`(c) wav ${wavSec.toFixed(3)} s vs timing.total/fps ${(timing.total / timing.fps).toFixed(3)} s, diff ${diffFrames.toFixed(2)} frames (total ${timing.total} frames = ${(timing.total / FPS / 60).toFixed(2)} min)`);
if (diffFrames > 1) fail('(c) wav duration off by more than one frame');

// (d) caption text
let dBad = 0, k2 = 0;
const norm = (x) => x.replace(/\s+/g, '').trim();
for (const sc of timing.scenes) for (const s of sc.sentences) {
  const joined = s.chunks.map((c) => c.text).join('');
  if (norm(joined) !== norm(flat[k2].say) || norm(s.say) !== norm(flat[k2].say)) { dBad++; if (dBad <= 5) console.log(`  caption text differs s${k2 + 1}: ${joined.slice(0, 60)}`); }
  k2++;
}
console.log(`(d) caption chunks joined == sentence text: ${flat.length - dBad}/${flat.length} sentences, mismatches ${dBad}`);
if (dBad) fail('(d) caption text mismatches');

console.log(fails ? `RESULT: ${fails} check(s) FAILED` : 'RESULT: all sync checks passed');
process.exit(fails ? 1 : 0);
