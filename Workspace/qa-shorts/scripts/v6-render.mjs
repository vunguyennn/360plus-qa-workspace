// Render the Smartphone clip in resumable chunks, then add audio and chapters.
// Usage: node scripts/v6-render.mjs [--clip smartphone|bcevent] [--audio-only] [--chunk 2400] [--concurrency 6]
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const ffmpeg = resolve(root, '../thu_video_deps/imageio_ffmpeg/binaries/ffmpeg-win-x86_64-v9.0.2.exe');
const CLIP = (() => { const i = process.argv.indexOf('--clip'); return i > 0 ? process.argv[i + 1] : 'smartphone'; })();
const out = resolve(root, `out/${CLIP}`);
mkdirSync(out, { recursive: true });
const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; };
const CHUNK = +arg('--chunk', 2400);
const CONC = arg('--concurrency', '6');
const total = JSON.parse(readFileSync(resolve(root, `src/clips/${CLIP}/timing.json`), 'utf8')).total;
const remotion = (args) =>
  spawnSync(process.execPath, [resolve(root, 'node_modules/@remotion/cli/remotion-cli.js'), ...args], { cwd: root, stdio: 'inherit' });

const parts = [];
for (let a = 0, i = 0; a < total; a += CHUNK, i++) {
  const b = Math.min(total - 1, a + CHUNK - 1);
  const file = resolve(out, `part-${String(i).padStart(2, '0')}.mp4`);
  parts.push(file);
  if (process.argv.includes('--audio-only')) continue;
  if (existsSync(file) && statSync(file).size > 10000) { console.log(`skip ${file}`); continue; }
  const tmp = file.replace('.mp4', '.part.mp4');
  console.log(`render frames ${a}-${b}`);
  const r = remotion(['render', 'src/index.ts', CLIP, tmp, '--codec=h264', '--crf=18', '--muted', `--frames=${a}-${b}`, `--concurrency=${CONC}`, '--log=warn']);
  if (r.status !== 0) throw new Error(`chunk ${a}-${b} failed`);
  spawnSync(process.execPath, ['-e', `require('fs').renameSync(${JSON.stringify(tmp)}, ${JSON.stringify(file)})`]);
}

const audio = resolve(out, 'audio.aac');
if (!existsSync(audio) || process.argv.includes('--audio-only')) {
  const r = remotion(['render', 'src/index.ts', CLIP, audio, '--codec=aac', '--log=warn']);
  if (r.status !== 0) throw new Error('audio render failed');
}

if (process.argv.includes('--audio-only')) process.exit(0);
const list = resolve(out, 'parts.txt');
writeFileSync(list, parts.map((p) => `file '${p.replace(/\\/g, '/')}'`).join('\n') + '\n');
const picture = resolve(out, 'picture.mp4');
let r = spawnSync(ffmpeg, ['-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', list, '-c', 'copy', picture], { stdio: 'inherit' });
if (r.status !== 0) throw new Error('concat failed');
const final = resolve(root, CLIP === 'smartphone' ? 'out/smartphone-v6-shorts.mp4' : `out/${CLIP}-shorts.mp4`);
r = spawnSync(ffmpeg, ['-y', '-v', 'error', '-i', picture, '-i', audio, '-i', resolve(root, `out/${CLIP}.chapters.txt`),
  '-map', '0:v:0', '-map', '1:a:0', '-map_chapters', '2', '-c:v', 'copy', '-c:a', 'copy', '-movflags', '+faststart', final], { stdio: 'inherit' });
if (r.status !== 0) throw new Error('mux failed');
console.log(`done: ${final}`);
