// Review stills for bcflow scenes 27-53 (agent C): bundles once, renders PNGs at scale 0.5, builds contact sheets.
// Usage: node scripts/bcflow-frames-c.mjs [--scenes 27-53] [--chapters] [--late-only] [--sheet] [--frames 100,200]
import { bundle } from '@remotion/bundler';
import { renderStill, selectComposition, openBrowser } from '@remotion/renderer';
import { readFileSync, mkdirSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { spawnSync } from 'node:child_process';

const root = resolve(import.meta.dirname, '..');
const outDir = resolve(root, 'out/bcflow-review-c');
mkdirSync(outDir, { recursive: true });
const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; };
const has = (k) => process.argv.includes(k);

const timing = JSON.parse(readFileSync(resolve(root, 'src/clips/bcflow/timing.json'), 'utf8'));
const script = JSON.parse(readFileSync(resolve(root, 'src/clips/bcflow/script.json'), 'utf8'));
const beatsSrc = readFileSync(resolve(root, 'src/clips/bcflow/Beats.tsx'), 'utf8').split('\n');

// Parse BEATS: scene blocks start with "  /* N title */ [", beats are lines "    [<sentIdx>, ..." ; trailing ", <off>]," is the offset.
const beats = {};
let cur = -1;
let open = null;
const close = () => {
  if (!open) return;
  const last = open.lines[open.lines.length - 1];
  const m = last.match(/,\s*(\d+)\]\s*,?\s*$/);
  open.off = m ? +m[1] : 0;
  beats[cur].push(open);
  open = null;
};
for (const line of beatsSrc) {
  const sc = line.match(/^  \/\* (\d+) .*\*\/ \[/);
  if (sc) { close(); cur = +sc[1]; beats[cur] = []; if (/\[\[\d+,/.test(line)) { beats[cur].push({ si: 0, off: 0, lines: [line] }); } continue; }
  if (cur < 0) continue;
  const b = line.match(/^    \[(\d+),/);
  if (b) { close(); open = { si: +b[1], lines: [line] }; continue; }
  if (/^  \],?\s*$/.test(line)) { close(); continue; }
  if (open) open.lines.push(line);
}
close();

const [a, b] = arg('--scenes', '27-53').split('-').map(Number);
const only = arg('--only', null)?.split(',').map(Number);
const jobs = [];
for (let s = has('--ch-only') ? 1 : a; s <= (has('--ch-only') ? 0 : (b ?? a)); s++) {
  if (only && !only.includes(s)) continue;
  const sc = timing.scenes[s];
  const bs = beats[s] ?? [];
  const t0 = sc.start;
  const starts = bs.map((x, i) => (i === 0 ? t0 : sc.sentences[x.si].start + x.off));
  const pause = script.scenes[s].pause ? sc.end - 14 : sc.speechEnd;
  bs.forEach((x, i) => {
    const end = i + 1 < bs.length ? starts[i + 1] : pause;
    const len = end - starts[i];
    const late = Math.round(starts[i] + len * 0.85);
    if (!has('--late-only') && len > 90) jobs.push({ name: `s${s}b${i}e`, frame: starts[i] + 14, scene: s });
    jobs.push({ name: `s${s}b${i}l`, frame: late, scene: s });
  });
}
if (has('--chapters') || has('--ch-only')) {
  timing.chapters.forEach((c, i) => jobs.push({ name: `ch${String(i).padStart(2, '0')}`, frame: c.start + 12, scene: -1 }));
}
if (arg('--frames', null)) arg('--frames').split(',').forEach((f) => jobs.push({ name: `f${f}`, frame: +f, scene: -2 }));

console.log(`${jobs.length} stills`);
const serveUrl = await bundle({ entryPoint: resolve(root, 'src/index.ts'), onProgress: () => {} });
const comp = await selectComposition({ serveUrl, id: 'bcflow' });
const browser = await openBrowser('chrome');
const queue = [...jobs];
const worker = async () => {
  for (let j; (j = queue.shift()); ) {
    await renderStill({ composition: comp, serveUrl, frame: Math.min(j.frame, comp.durationInFrames - 1), output: resolve(outDir, `${j.name}.png`), scale: 0.5, imageFormat: 'png', puppeteerInstance: browser });
  }
};
await Promise.all(Array.from({ length: +arg('--conc', 4) }, worker));
await browser.close({ silent: true });
console.log('stills done');

if (has('--sheet')) {
  const ffmpeg = resolve(root, '../thu_video_deps/imageio_ffmpeg/binaries/ffmpeg-win-x86_64-v9.0.2.exe');
  const per = +arg('--per', 3);
  const names = jobs.map((j) => j.name);
  for (let i = 0; i < names.length; i += per) {
    const grp = names.slice(i, i + per);
    const args = ['-y', '-loglevel', 'error', ...grp.flatMap((n) => ['-i', resolve(outDir, `${n}.png`)]), '-filter_complex', `${grp.map((_, k) => `[${k}:v]`).join('')}hstack=inputs=${grp.length}`, '-frames:v', '1', resolve(outDir, `sheet-${grp.join('+')}.png`)];
    const r = spawnSync(ffmpeg, args);
    if (r.status !== 0) console.log('ffmpeg failed', grp.join(','), String(r.stderr));
  }
  console.log('sheets done');
}
console.log(jobs.map((j) => `${j.name}=${j.frame}`).join(' '));
process.exit(0);
