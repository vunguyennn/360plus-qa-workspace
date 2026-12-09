// Edge TTS call with retries (the websocket times out now and then).
import { spawnSync } from 'node:child_process';
import { resolve } from 'node:path';

const deps = resolve(import.meta.dirname, '../../thu_video_deps');
const edge = resolve(deps, 'bin/edge-tts.exe');

export const synth = (text, voice, rate, file, tries = 4) => {
  let err = '';
  for (let i = 0; i < tries; i++) {
    const r = spawnSync(edge, ['--voice', voice, `--rate=${rate}`, '--text', text, '--write-media', file], {
      encoding: 'utf8',
      env: { ...process.env, PYTHONPATH: deps },
      timeout: 60000,
    });
    if (r.status === 0) return;
    err = (r.stderr || '').split('\n').filter(Boolean).slice(-1)[0] || 'unknown error';
  }
  throw new Error(`edge-tts failed after ${tries} tries: ${err}`);
};
