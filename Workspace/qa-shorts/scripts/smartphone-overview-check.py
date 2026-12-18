"""Verify the guide and export subtitles with the same precedence as Captions."""
from pathlib import Path
import json
import re
import subprocess
import sys

import numpy as np

root = Path(__file__).resolve().parents[1]
ff = root.parent / 'thu_video_deps/imageio_ffmpeg/binaries/ffmpeg-win-x86_64-v9.0.2.exe'
clip = 'smartphone-overview'
source = root / 'src/clips' / clip
timing = json.loads((source / 'timing.json').read_text(encoding='utf-8'))
scenes = timing['scenes']
out = root / 'out'
fps = timing['fps']


def stamp(frame):
    ms = round(1000 * frame / fps)
    return f'{ms//3600000:02}:{ms//60000%60:02}:{ms//1000%60:02},{ms%1000:03}'


def subtitles():
    end = 0
    entries, texts = [], []
    for i, cap in enumerate(timing['captions'], 1):
        # Captions.find returns the first active chunk until its last inclusive frame.
        start = max(cap['from'], end)
        end = cap['to'] + 1
        assert start <= cap['words'][0]['s'] < end <= timing['total']
        text = ' '.join(w['w'] for w in cap['words'])
        entries.append(f'{i}\n{stamp(start)} --> {stamp(end)}\n{text}')
        texts.append(text)
    script = json.loads((source / 'script.en.json').read_text(encoding='utf-8'))
    assert ' '.join(texts) == ' '.join(c['text'] for s in script['scenes'] for c in s['cues'])
    base = Path(sys.argv[1]).stem if len(sys.argv) > 1 else 'so-v1'
    (out / f'{base}.en.srt').write_text('\n\n'.join(entries) + '\n', encoding='utf-8')
    print(len(entries), 'subtitle intervals, no overlap, full script matched')


def audio(path):
    pcm = subprocess.check_output([ff, '-v', 'error', '-i', path, '-vn', '-ar', '8000',
                                   '-ac', '1', '-f', 'f32le', '-'])
    return np.frombuffer(pcm, dtype='<f4')


def verify(video):
    log = subprocess.run([ff, '-hide_banner', '-nostats', '-xerror', '-i', video,
                          '-af', 'ebur128=peak=true:framelog=verbose', '-f', 'null', '-'],
                         check=True, stderr=subprocess.PIPE, text=True, errors='replace').stderr
    for line in log.splitlines():
        if any(k in line for k in ('Stream #0:', 'Duration:', 'frame=', 'I:', 'LRA:', 'Peak:')):
            print(line)
    assert int(re.search(r'frame=\s*(\d+)', log)[1]) == timing['total']
    assert '1920x1080' in log and 'yuv420p(tv, bt709' in log and '30 fps' in log
    mix = audio(video)
    print('Audio duration', len(mix)/8000)
    assert abs(len(mix)/8000 - timing['total']/fps) < 0.1
    offsets = []
    for item in timing['items']:
        sample = audio(root / 'public' / clip / item['file'])
        # Compare a one-second window to the original cue within +/-100 ms.
        ref = sample[1600:9600]
        start = round(item['start']*8000/fps)+1600
        region = mix[start-800:start+len(ref)+800]
        scores = np.correlate(region, ref, 'valid')
        best = int(scores.argmax())
        seg = region[best:best+len(ref)]
        corr = np.corrcoef(seg, ref)[0, 1]
        offsets.append((best-800)/8)
        assert corr > 0.45, (item['file'], corr)
    print(len(offsets), 'voice cues matched, offset range in ms', min(offsets), max(offsets))
    assert max(map(abs, offsets)) < 34


subtitles()
if len(sys.argv) > 1:
    verify(Path(sys.argv[1]).resolve())
