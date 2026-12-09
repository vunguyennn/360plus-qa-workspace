// Pronunciation check for the draft voice: each term read in its current spelling (A) and an alternative (B).
// Usage: node scripts/pron-check.mjs   -> out/pronunciation-check.mp3
import { spawnSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { spoken } from './lexicon.mjs';
import { synth } from './edge.mjs';

const root = resolve(import.meta.dirname, '..');
const deps = resolve(root, '../thu_video_deps');
const edge = resolve(deps, 'bin/edge-tts.exe');
const ffmpeg = resolve(deps, 'imageio_ffmpeg/binaries/ffmpeg-win-x86_64-v9.0.2.exe');
const out = resolve(root, 'out/pron');
mkdirSync(out, { recursive: true });
const VOICE = 'vi-VN-HoaiMyNeural';

// [term as written, alternative respelling or null]
const terms = [
  ['QA', null],
  ['BA', null],
  ['AI', null],
  ['Automation', 'ao tơ mây sần'],
  ['Spec Pack', 'xpéc pák'],
  ['test case', 'tét kây'],
  ['Project', 'pờ rô jếch'],
  ['Alert Center', 'ơ lớt xen tờ'],
  ['ChatGPT', 'chát ji pi ti'],
  ['360 Plus', 'ba trăm sáu mươi plớt'],
];

const say = (text, file) => synth(text, VOICE, '+0%', file);

const files = [];
const add = (text, name) => {
  const f = resolve(out, name);
  say(text, f);
  files.push(f);
};
terms.forEach(([k, alt], i) => {
  add(`Từ số ${i + 1}.`, `h${i}.mp3`);
  add(`Cách một. ${spoken(k)}.`, `a${i}.mp3`);
  if (alt) add(`Cách hai. ${alt}.`, `b${i}.mp3`);
});
add('Câu mẫu. QA và BA trao đổi về Automation. Spec Pack của Alert Center trong Project ChatGPT. AI hỗ trợ viết test case.'.replace(/Câu mẫu\. /, 'Câu mẫu. ').split('. ').map(spoken).join('. '), 'z.mp3');

// silence gap + concat
const gap = resolve(out, 'gap.mp3');
spawnSync(ffmpeg, ['-nostdin', '-y', '-v', 'error', '-f', 'lavfi', '-i', 'anullsrc=r=24000:cl=mono', '-t', '0.7', '-c:a', 'libmp3lame', gap]);
const list = files.flatMap((f) => [`file '${f.replace(/\\/g, '/')}'`, `file '${gap.replace(/\\/g, '/')}'`]).join('\n');
writeFileSync(resolve(out, 'list.txt'), list);
const r = spawnSync(ffmpeg, ['-nostdin', '-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', resolve(out, 'list.txt'), '-c:a', 'libmp3lame', '-b:a', '128k', resolve(root, 'out/pronunciation-check.mp3')], { encoding: 'utf8' });
if (r.status !== 0) throw new Error(r.stderr);
console.log('ok');
