// Edge TTS narration for the V6 Smartphone clip: one mp3 per sentence (cached), one narration.wav
// with every sentence at its exact position, timing.json, subtitles and chapter metadata.
// Usage: node scripts/v6-tts.mjs [--clip smartphone|bcevent]  (synthesize missing sentences, then build)
//        node scripts/v6-tts.mjs --build     (rebuild timing/wav from cached mp3 only)
import { spawn, spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync, mkdirSync, existsSync, statSync } from 'node:fs';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const deps = resolve(root, '../thu_video_deps');
// edge-tts.exe is a launcher for a Python that moved; run the module with the bundled interpreter instead.
const PY = ['F:/AI-Workspace/codex-runtimes/codex-primary-runtime/dependencies/python/python.exe'].find((p) => existsSync(p));
if (!PY) throw new Error('No Python interpreter found for edge_tts');
const ffmpeg = resolve(deps, 'imageio_ffmpeg/binaries/ffmpeg-win-x86_64-v9.0.2.exe');
const argv = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; };
const CLIP = argv('--clip', 'smartphone');
const clipDir = resolve(root, `src/clips/${CLIP}`);
const pub = resolve(root, `public/${CLIP}`);
const outDir = resolve(root, 'out');
mkdirSync(pub, { recursive: true });
mkdirSync(outDir, { recursive: true });
const buildOnly = process.argv.includes('--build');

const FPS = 30;
const SR = 24000; // Edge TTS mp3 is 24 kHz mono
const END = 100;
let GAP_SENTENCE = 0.4;
const GAP_SCENE = 0.7;
const GAP_CHAPTER = 1.3;

const script = JSON.parse(readFileSync(resolve(clipDir, 'script.json'), 'utf8'));
if (script.gapSentence) GAP_SENTENCE = script.gapSentence;
const lex = [
  ...JSON.parse(readFileSync(resolve(root, 'src/lexicon.json'), 'utf8')).entries,
  ...JSON.parse(readFileSync(resolve(clipDir, 'lexicon-extra.json'), 'utf8')).entries,
];
const esc = (t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const alt = [...lex].sort((a, b) => b.k.length - a.k.length).map((e) => esc(e.k)).join('|');
const re = new RegExp(`(?<![\\p{L}\\d])(${alt})(?![\\p{L}\\d])`, 'giu');
const spoken = (text) =>
  text
    .replace(/\s>\s/g, ', ')
    .replace(re, (m) => {
      const e = lex.find((x) => (x.cs ? x.k === m : x.k.toLowerCase() === m.toLowerCase()));
      return e ? e.v : m;
    });

const flat = script.scenes.flatMap((sc, si) => sc.sentences.map((s, k) => ({ si, k, say: s.say })));
const name = (n) => `s${String(n + 1).padStart(3, '0')}.mp3`;
const manifestPath = resolve(pub, 'manifest.json');
const manifest = existsSync(manifestPath) ? JSON.parse(readFileSync(manifestPath, 'utf8')) : {};
const hashOf = (t) => createHash('sha256').update(`${script.voice}|${script.rate}|${t}`).digest('hex').slice(0, 12);

const synthOne = (text, file) =>
  new Promise((ok, fail) => {
    const p = spawn(PY, ['-m', 'edge_tts', '--voice', script.voice, `--rate=${script.rate}`, '--text', text, '--write-media', file], {
      env: { ...process.env, PYTHONPATH: deps },
    });
    let err = '';
    p.stderr.on('data', (d) => (err += d));
    const t = setTimeout(() => { p.kill(); fail(new Error('timeout')); }, 60000);
    p.on('close', (c) => { clearTimeout(t); c === 0 ? ok() : fail(new Error(err.split('\n').filter(Boolean).pop() || `exit ${c}`)); });
  });

const todo = [];
flat.forEach((s, n) => {
  const text = spoken(s.say);
  const file = resolve(pub, name(n));
  const ok = existsSync(file) && statSync(file).size > 1024 && (manifest[n] === hashOf(text) || (process.argv.includes('--trust-existing') && manifest[n] === undefined));
  if (ok && manifest[n] === undefined) manifest[n] = hashOf(text);
  if (!ok) todo.push({ n, text, file });
});
if (buildOnly && todo.length) throw new Error(`${todo.length} sentences are missing; run without --build`);

let done = 0;
const worker = async () => {
  while (todo.length) {
    const job = todo.shift();
    let lastErr;
    for (let t = 0; t < 8; t++) {
      try { await synthOne(job.text, job.file); lastErr = null; break; } catch (e) { lastErr = e; await new Promise((r) => setTimeout(r, 1500 * (t + 1))); }
    }
    if (lastErr) throw new Error(`sentence ${job.n + 1}: ${lastErr.message}`);
    manifest[job.n] = hashOf(job.text);
    writeFileSync(manifestPath, JSON.stringify(manifest));
    if (++done % 10 === 0) console.log(`synthesized ${done}`);
  }
};
const WORKERS = +argv('--workers', 2);
await Promise.all(Array.from({ length: WORKERS }, () => worker()));
writeFileSync(manifestPath, JSON.stringify(manifest));

// Decode every sentence to PCM and lay it out on the timeline.
const pcm = flat.map((_, n) => {
  const r = spawnSync(ffmpeg, ['-v', 'error', '-i', resolve(pub, name(n)), '-ac', '1', '-ar', String(SR), '-f', 's16le', '-'], {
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

// narration.wav (mono 16-bit, 24 kHz)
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
writeFileSync(resolve(clipDir, 'timing.json'), JSON.stringify({ fps: FPS, endStart, total, scenes, chapters }));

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
