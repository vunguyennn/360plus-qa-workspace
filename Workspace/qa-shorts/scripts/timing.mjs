// Build src/clips/<clip>/timing.json from narration files that ALREADY exist
// (use this when the voice comes from another tool than Edge TTS, e.g. a new voice).
// Expected files: public/<clip>/s01.<ext> ... sNN.<ext> (mp3, wav, m4a), one per sentence in script.json, in order.
// Usage: node scripts/timing.mjs <clip>
import { spawnSync } from 'node:child_process';
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

const clip = process.argv[2];
const root = resolve(import.meta.dirname, '..');
const ffmpeg = resolve(root, '../thu_video_deps/imageio_ffmpeg/binaries/ffmpeg-win-x86_64-v9.0.2.exe');
const script = JSON.parse(readFileSync(resolve(root, `src/clips/${clip}/script.json`), 'utf8'));
const dir = resolve(root, `public/${clip}`);
const FPS = 30;
const END = 100;
const EXT = ['mp3', 'wav', 'm4a', 'ogg'];

const dur = (file) => {
  const r = spawnSync(ffmpeg, ['-hide_banner', '-i', file], { encoding: 'utf8' });
  const m = /Duration: (\d+):(\d+):(\d+\.\d+)/.exec(r.stderr);
  if (!m) throw new Error('no duration for ' + file);
  return +m[1] * 3600 + +m[2] * 60 + +m[3];
};

let t = script.voiceStart / FPS;
const items = [];
script.sentences.forEach((s, i) => {
  const base = `s${String(i + 1).padStart(2, '0')}`;
  const ext = EXT.find((e) => existsSync(resolve(dir, `${base}.${e}`)));
  if (!ext) throw new Error(`missing narration file ${base}.* in public/${clip}`);
  const name = `${base}.${ext}`;
  const d = dur(resolve(dir, name));
  items.push({ start: Math.round(t * FPS), dur: Math.ceil(d * FPS), file: name });
  t += d + s.gap;
});
const last = items[items.length - 1];
const endStart = last.start + last.dur + 14;
const timing = { items, endStart, total: endStart + END };
writeFileSync(resolve(root, `src/clips/${clip}/timing.json`), JSON.stringify(timing, null, 1));
console.log(`${items.length} sentences, voice ends ${(last.start + last.dur) / FPS}s, total ${timing.total / FPS}s`);
