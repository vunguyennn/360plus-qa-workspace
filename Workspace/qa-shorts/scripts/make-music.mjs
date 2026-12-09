// Cheerful background music, synthesized from scratch (no download, no licence issue).
// 118 bpm, C major, marimba-style arpeggio + bouncy bass + light kick/clap/hat + a simple pentatonic melody.
// Usage: node scripts/make-music.mjs  -> public/music.mp3 (and out/music.wav)
import { writeFileSync, mkdirSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const ffmpeg = resolve(root, '../thu_video_deps/imageio_ffmpeg/binaries/ffmpeg-win-x86_64-v9.0.2.exe');
mkdirSync(resolve(root, 'out'), { recursive: true });

const SR = 44100;
const BPM = 118;
const BEAT = 60 / BPM;
const SECONDS = 76;
const N = Math.floor(SR * SECONDS);
const L = new Float32Array(N);
const R = new Float32Array(N);

let seed = 1234567;
const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296) * 2 - 1;
const hz = (m) => 440 * Math.pow(2, (m - 69) / 12);

const add = (t0, dur, fn, amp, pan = 0) => {
  const s0 = Math.floor(t0 * SR);
  const n = Math.floor(dur * SR);
  const gl = amp * Math.cos(((pan + 1) * Math.PI) / 4);
  const gr = amp * Math.sin(((pan + 1) * Math.PI) / 4);
  for (let i = 0; i < n && s0 + i < N; i++) {
    const v = fn(i / SR);
    L[s0 + i] += v * gl;
    R[s0 + i] += v * gr;
  }
};

const mallet = (f, k) => (t) =>
  (Math.sin(2 * Math.PI * f * t) + 0.3 * Math.sin(2 * Math.PI * f * 2 * t) * Math.exp(-t * 14) + 0.12 * Math.sin(2 * Math.PI * f * 4 * t) * Math.exp(-t * 30)) *
  Math.min(1, t / 0.004) *
  Math.exp(-t * k);
const bass = (f) => (t) =>
  (Math.sin(2 * Math.PI * f * t) + 0.3 * Math.sin(2 * Math.PI * f * 2 * t)) * Math.min(1, t / 0.008) * Math.exp(-t * 3.6);

const CH = {
  C: { tones: [60, 64, 67], root: 36 },
  G: { tones: [59, 62, 67], root: 43 },
  Am: { tones: [57, 60, 64], root: 45 },
  F: { tones: [57, 60, 65], root: 41 },
};
const PROG = ['C', 'G', 'Am', 'F', 'C', 'G', 'F', 'G'];
const MEL = [
  [[0, 76], [1, 79], [1.5, 76], [2.5, 72], [3, 74]],
  [[0, 74], [1, 79], [1.5, 74], [2.5, 71], [3, 74]],
  [[0, 72], [1, 76], [1.5, 72], [2.5, 69], [3, 72]],
  [[0, 69], [1, 72], [1.5, 77], [2.5, 76], [3, 72]],
  [[0, 79], [1, 76], [2, 79], [3, 81]],
  [[0, 79], [1, 74], [2, 79], [3, 76]],
  [[0, 77], [1, 72], [2, 69], [3, 72]],
  [[0, 74], [1, 76], [1.5, 74], [2, 71], [3, 67]],
];
const ARP = [0, 1, 2, 1, 0, 2, 1, 2];

const bars = Math.ceil(SECONDS / (BEAT * 4));
for (let b = 0; b < bars; b++) {
  const t = b * BEAT * 4;
  const ci = b % PROG.length;
  const ch = CH[PROG[ci]];
  const loop = Math.floor(b / PROG.length);

  // bass: root on 1, syncopated pickup
  add(t, 0.5, bass(hz(ch.root)), 0.34, -0.1);
  add(t + BEAT * 1.5, 0.35, bass(hz(ch.root + 12)), 0.2, -0.1);
  add(t + BEAT * 2, 0.5, bass(hz(ch.root)), 0.3, -0.1);
  add(t + BEAT * 3.5, 0.3, bass(hz(ch.root + 7)), 0.18, -0.1);

  // arpeggio, 8th notes, ping-pong pan
  for (let i = 0; i < 8; i++) {
    const m = ch.tones[ARP[i]] + 12;
    add(t + i * BEAT * 0.5, 0.45, mallet(hz(m), 7), 0.13, i % 2 ? 0.35 : -0.35);
  }

  // drums
  for (const beat of [0, 2]) {
    add(t + BEAT * beat, 0.25, (x) => Math.sin(2 * Math.PI * (45 * x + (75 / 18) * (1 - Math.exp(-18 * x)))) * Math.exp(-x * 16), 0.5, 0);
  }
  for (const beat of [1, 3]) {
    for (const off of [0, 0.012]) {
      let prev = 0;
      add(t + BEAT * beat + off, 0.16, (x) => {
        const n = rnd();
        const v = n - prev * 0.55;
        prev = n;
        return v * Math.exp(-x * 30);
      }, 0.2, 0.05);
    }
  }
  for (let i = 0; i < 8; i++) {
    let prev = 0;
    add(t + i * BEAT * 0.5, 0.05, (x) => {
      const n = rnd();
      const v = n - prev;
      prev = n;
      return v * Math.exp(-x * 95);
    }, i % 2 ? 0.1 : 0.06, i % 2 ? 0.3 : -0.2);
  }

  // melody from bar 3 on, an octave of sparkle on later loops
  if (b >= 2) {
    for (const [beat, m] of MEL[ci]) {
      add(t + beat * BEAT, 0.7, mallet(hz(m), 4.2), 0.2, 0.15);
      if (loop >= 2) add(t + beat * BEAT, 0.5, mallet(hz(m + 12), 6), 0.05, -0.15);
    }
  }
}

// master: soft clip, fade out, to 16-bit stereo wav
const fadeS = Math.floor(SR * 3);
const pcm = Buffer.alloc(N * 4);
for (let i = 0; i < N; i++) {
  const g = i > N - fadeS ? (N - i) / fadeS : 1;
  const l = Math.tanh(L[i] * 1.1) * g;
  const r = Math.tanh(R[i] * 1.1) * g;
  pcm.writeInt16LE(Math.round(l * 32000), i * 4);
  pcm.writeInt16LE(Math.round(r * 32000), i * 4 + 2);
}
const hdr = Buffer.alloc(44);
hdr.write('RIFF', 0); hdr.writeUInt32LE(36 + pcm.length, 4); hdr.write('WAVE', 8); hdr.write('fmt ', 12);
hdr.writeUInt32LE(16, 16); hdr.writeUInt16LE(1, 20); hdr.writeUInt16LE(2, 22); hdr.writeUInt32LE(SR, 24);
hdr.writeUInt32LE(SR * 4, 28); hdr.writeUInt16LE(4, 32); hdr.writeUInt16LE(16, 34); hdr.write('data', 36);
hdr.writeUInt32LE(pcm.length, 40);
const wav = resolve(root, 'out/music.wav');
writeFileSync(wav, Buffer.concat([hdr, pcm]));

const r = spawnSync(
  ffmpeg,
  ['-nostdin', '-y', '-v', 'error', '-i', wav, '-af', 'loudnorm=I=-18:TP=-1:LRA=7', '-c:a', 'libmp3lame', '-b:a', '192k', resolve(root, 'public/music.mp3')],
  { encoding: 'utf8' },
);
if (r.status !== 0) throw new Error(r.stderr);
console.log('music ok', SECONDS, 's');
