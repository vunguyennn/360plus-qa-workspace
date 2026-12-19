"""Check the four-tab preview edit and write its English captions."""
from pathlib import Path
import json
import re
import subprocess
import numpy as np

ROOT = Path(__file__).resolve().parents[1]
SRC = ROOT / 'src/clips/smartphone-four-tabs'
OUT = ROOT / 'out'
FF = ROOT.parent / 'thu_video_deps/imageio_ffmpeg/binaries/ffmpeg-win-x86_64-v9.0.2.exe'
timing = json.loads((SRC / 'timing.json').read_text(encoding='utf8'))
ranges = json.loads(re.search(r'const ranges\s*=\s*(\[.*?\]);', (SRC / 'index.tsx').read_text(encoding='utf8'), re.S)[1])
fps = timing['fps']
captions = []
cues = []
frames = 0
for i, (scene, (a, b)) in enumerate(zip(timing['scenes'], ranges, strict=True)):
    selected = scene['cues'][a:b+1]
    shift = frames + 8 - selected[0]['start']
    for c in selected:
        cues.append(c['words'][0]['s'] + shift)
        chunks = [p for p in timing['captions'] if c['start'] <= p['s'] < c['start'] + c['dur']]
        assert ' '.join(w['w'] for p in chunks for w in p['words']) == c['text']
        for p in chunks:
            start = max(captions[-1][1] if captions else 0, p['from'] + shift)
            end = p['to'] + shift + 1
            assert end > start
            captions.append((start, end, ' '.join(w['w'] for w in p['words'])))
    last = selected[-1]
    frames = last['start'] + last['dur'] + shift + (90 if i == 8 else 10)


def stamp(f):
    s, ms = divmod(round(1000 * f / fps), 1000)
    return f'00:{s//60:02}:{s%60:02},{ms:03}'


srt = '\n\n'.join(f'{i}\n{stamp(a)} --> {stamp(b)}\n{line}' for i, (a, b, line) in enumerate(captions, 1))
(OUT / 'ft.en.srt').write_text(srt + '\n', encoding='utf8')
print(frames, 'frames,', len(cues), 'cues,', len(captions), 'captions')
video = OUT / 'ft-preview.mp4'
if video.exists():
    raw = subprocess.check_output([str(FF), '-v', 'error', '-xerror', '-i', str(video),
                                   '-vn', '-ar', '24000', '-ac', '2', '-f', 'f32le', '-'])
    stereo = np.frombuffer(raw, dtype='<f4').reshape(-1, 2)
    x = stereo.mean(axis=1)
    assert abs(len(x) / 24000 - frames / fps) < .06
    def level(start, end):
        return 10 * np.log10(np.mean(x[start:end] ** 2) + 1e-10)
    checks = []
    for f in cues:
        k = f * 800
        checks.append(round(float(level(k, k+6000)-level(k-4800, k-800)), 1))
    print('Speech vs prior gap (dB)', checks)
    print('Peak dBFS', 20*np.log10(np.max(np.abs(stereo))))

    meter = subprocess.run([str(FF), '-hide_banner', '-nostats', '-xerror', '-i', str(video), '-af',
                            'ebur128=peak=true:framelog=verbose', '-f', 'null', '-'], capture_output=True, check=True)
    print(meter.stderr.decode().split('Summary:')[-1][:480])
