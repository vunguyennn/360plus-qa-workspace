"""Decode the export, check duration and speech onsets, and produce a review grid."""
from pathlib import Path
import json
import re
import subprocess
import numpy as np
root = Path(__file__).resolve().parents[1]
ff = str(root.parent/'thu_video_deps/imageio_ffmpeg/binaries/ffmpeg-win-x86_64-v9.0.2.exe')
out = root/'out'
video = out/'ft5.mp4'
t = json.loads((root/'src/clips/four-tabs-v5/timing.json').read_text(encoding='utf8'))
cmd = [ff, '-nostats', '-hide_banner', '-xerror', '-i', str(video)]
meter = subprocess.run(cmd+['-af','ebur128=peak=true:framelog=verbose','-f','null','-'],capture_output=True,check=True).stderr.decode()
(out/'ft5-meter.txt').write_text(meter)
print(meter[:810],meter.split('Summary:')[-1][-720:])
assert int(re.findall(r'frame=\s*(\d+)',meter)[-1]) == t['total']
assert 'yuv420p(tv, bt709' in meter and '1920x1080' in meter and '30 fps' in meter and '48000 Hz' in meter
raw = subprocess.check_output(cmd+['-v','error','-vn','-ar','24000','-ac','2','-f','f32le','-'])
stereo=np.frombuffer(raw,dtype='<f4').reshape(-1,2)
assert abs(len(stereo)/24000-t['total']/30)<.055
x=stereo.mean(axis=1)
def level(a,b):
    return 10*np.log10((x[a:b]**2).mean()+1e-10)
gains=[]
for scene in t['scenes']:
    for c in scene['cues']:
        k=c['words'][0]['s']*800
        gains.append(level(k,k+6000)-level(k-4800,k-800))
print('peak dBFS',20*np.log10(abs(stereo).max()),'onsets above gap',sum(g>0 for g in gains),len(gains))
# Compare every spoken line with the original normalized audio, using a
# 100 ms margin for detection and sub-frame precision for the measured lag.
matches=[]
mono=np.frombuffer(subprocess.check_output(cmd+['-v','error','-vn','-ar','8000','-ac','1','-f','f32le','-']),dtype='<f4')
for c in t['items']:
    source=root/'public/four-tabs-v5'/c['file']
    data=subprocess.check_output([ff,'-v','error','-i',str(source),'-t','1.65','-ar','8000','-ac','1','-f','f32le','-'])
    a=np.frombuffer(data,dtype='<f4')
    start=round(c['start']*8000/30)-800
    b=mono[start:start+len(a)+1600]
    r=np.correlate(b,a,'valid')
    k=int(np.argmax(r))
    score=float(r[k]/np.linalg.norm(a)/np.linalg.norm(b[k:k+len(a)]))
    matches.append((abs(k-800)/8,score,c['file']))
print('speech cues',len(matches),'max absolute offset (ms)',max(matches),'minimum correlation',min(matches,key=lambda m:m[1]))
assert len(matches)==115 and all(d<15 and score>.8 for d,score,name in matches)
def still(fr,dest):
    return subprocess.check_output([ff,'-v','error','-ss',str(fr/30),'-i',str(video),'-frames:v','1',*dest])
grid=[]
for j in [0,2,3,5,6,9,10,13,15,17,19]:
    c=t['scenes'][j]['cues'][{3:5,5:4,6:2,9:4,10:4,17:6,19:2}.get(j,1)]
    fr=c['start']+min(45,c['dur']//2)
    grid.append(still(fr,['-vf','scale=480:270','-pix_fmt','rgb24','-f','rawvideo','-']))
grid.append(still(t['total']-40,['-vf','scale=480:270','-pix_fmt','rgb24','-f','rawvideo','-']))
subprocess.run([ff,'-y','-v','error','-f','rawvideo','-pix_fmt','rgb24','-s','480x270','-i','-','-vf','tile=3x4','-frames:v','1',str(out/'ft5-check.png')],input=b''.join(grid),check=True)
still(t["scenes"][0]["cues"][1]["start"]+34,['-y','-q:v','2',str(out/'ft5.jpg')])

