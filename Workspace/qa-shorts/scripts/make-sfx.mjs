// Small synthesized sound effects (no download): pop, whoosh, click, chime, ding.
// Usage: node scripts/make-sfx.mjs -> public/sfx/*.mp3
import { writeFileSync, mkdirSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const ffmpeg = resolve(root, '../thu_video_deps/imageio_ffmpeg/binaries/ffmpeg-win-x86_64-v9.0.2.exe');
const outDir = resolve(root, 'public/sfx');
const tmp = resolve(root, 'out/sfx');
mkdirSync(outDir, { recursive: true });
mkdirSync(tmp, { recursive: true });

const SR = 44100;
let seed = 99;
const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296) * 2 - 1;

const render = (name, seconds, fn) => {
  const n = Math.floor(SR * seconds);
  const pcm = Buffer.alloc(n * 2);
  for (let i = 0; i < n; i++) {
    const v = Math.max(-1, Math.min(1, fn(i / SR, i / n)));
    pcm.writeInt16LE(Math.round(v * 30000), i * 2);
  }
  const h = Buffer.alloc(44);
  h.write('RIFF', 0); h.writeUInt32LE(36 + pcm.length, 4); h.write('WAVE', 8); h.write('fmt ', 12);
  h.writeUInt32LE(16, 16); h.writeUInt16LE(1, 20); h.writeUInt16LE(1, 22); h.writeUInt32LE(SR, 24);
  h.writeUInt32LE(SR * 2, 28); h.writeUInt16LE(2, 32); h.writeUInt16LE(16, 34); h.write('data', 36); h.writeUInt32LE(pcm.length, 40);
  const wav = resolve(tmp, `${name}.wav`);
  writeFileSync(wav, Buffer.concat([h, pcm]));
  const r = spawnSync(ffmpeg, ['-nostdin', '-y', '-v', 'error', '-i', wav, '-c:a', 'libmp3lame', '-b:a', '128k', resolve(outDir, `${name}.mp3`)], { encoding: 'utf8' });
  if (r.status !== 0) throw new Error(r.stderr);
};

const tau = 2 * Math.PI;
// soft pop: short sine drop 720 -> 320 Hz
render('pop', 0.16, (t) => Math.sin(tau * (320 * t + (400 / 28) * (1 - Math.exp(-28 * t)))) * Math.exp(-t * 26) * 0.8);
// click: tiny tick
render('click', 0.07, (t) => (Math.sin(tau * 1800 * t) * 0.5 + rnd() * 0.3) * Math.exp(-t * 90) * 0.8);
// swipe: clean tonal glide up (no noise) ending in a soft marimba "bloop", for scene changes
render('swipe', 0.4, (t) => {
  const T = 0.2;
  const g = Math.min(t, T);
  const phase = tau * (360 * g + ((900 - 360) * g * g) / (2 * T)) + (t > T ? tau * 900 * (t - T) : 0);
  const glide = t < T ? Math.sin(Math.PI * (t / T)) ** 1.5 : 0;
  const tone = (Math.sin(phase) + 0.25 * Math.sin(2 * phase)) * glide * 0.35;
  const bloop = t > T - 0.02 ? Math.sin(tau * 784 * (t - T + 0.02)) * Math.exp(-(t - T + 0.02) * 22) * Math.min(1, (t - T + 0.02) / 0.004) * 0.45 : 0;
  return tone + bloop;
});
// chime: two bell notes (E6 then A6)
render('chime', 0.7, (t) => {
  const a = Math.sin(tau * 1318.5 * t) * Math.exp(-t * 7);
  const b = t > 0.09 ? Math.sin(tau * 1760 * (t - 0.09)) * Math.exp(-(t - 0.09) * 6) : 0;
  return (a + b + 0.2 * Math.sin(tau * 2637 * t) * Math.exp(-t * 12)) * 0.45;
});
// ding: single bright tick for ticks / confirmations
render('ding', 0.5, (t) => (Math.sin(tau * 1568 * t) + 0.3 * Math.sin(tau * 3136 * t) * Math.exp(-t * 20)) * Math.exp(-t * 9) * 0.5);
console.log('sfx ok');
