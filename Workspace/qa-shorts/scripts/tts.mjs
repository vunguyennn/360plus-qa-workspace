// Draft narration with Edge TTS (free). Usage: node scripts/tts.mjs <clip>
import { spawnSync } from 'node:child_process';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';

import { spoken } from './lexicon.mjs';
import { synth } from './edge.mjs';
const clip = process.argv[2];
const root = resolve(import.meta.dirname, '..');
const deps = resolve(root, '../thu_video_deps');
const edge = resolve(deps, 'bin/edge-tts.exe');
const ffmpeg = resolve(deps, 'imageio_ffmpeg/binaries/ffmpeg-win-x86_64-v9.0.2.exe');
const script = JSON.parse(readFileSync(resolve(root, `src/clips/${clip}/script.json`), 'utf8'));
const outDir = resolve(root, `public/${clip}`);
mkdirSync(outDir, { recursive: true });
const FPS = 30;
const END = 100;

const dur = (file) => {
  const r = spawnSync(ffmpeg, ['-hide_banner', '-i', file], { encoding: 'utf8' });
  const m = /Duration: (\d+):(\d+):(\d+\.\d+)/.exec(r.stderr);
  if (!m) throw new Error('no duration for ' + file);
  return +m[1] * 3600 + +m[2] * 60 + +m[3];
};

let t = script.voiceStart / FPS;
const items = [];
script.sentences.forEach((s, i) => {
  const name = `s${String(i + 1).padStart(2, '0')}.mp3`;
  const file = resolve(outDir, name);
  synth(spoken(s.say), script.voice, script.rate, file);
  const d = dur(file);
  items.push({ start: Math.round(t * FPS), dur: Math.ceil(d * FPS), file: name });
  t += d + s.gap;
});
const last = items[items.length - 1];
const endStart = last.start + last.dur + 14;
const timing = { items, endStart, total: endStart + END };
writeFileSync(resolve(root, `src/clips/${clip}/timing.json`), JSON.stringify(timing, null, 1));
console.log(`${items.length} sentences, voice ends ${(last.start + last.dur) / FPS}s, total ${timing.total / FPS}s`);
