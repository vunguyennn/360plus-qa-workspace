"""Rewrite the phone narration and keep a quiet, continuous music bed."""
import asyncio
import importlib.util
import json
import shutil
import subprocess
import wave
from pathlib import Path

import numpy as np


spec = importlib.util.spec_from_file_location("rules_voice", Path(__file__).with_name("sos-action-alert-voice-polish.py"))
voice = importlib.util.module_from_spec(spec)
spec.loader.exec_module(voice)
base = voice.base
refined = voice.refined
OUT = base.PROJECT / "out/sos-refined-v18"
PLATES = base.PROJECT / "out/sos-refined-v14"
APPROVED_MIX = base.PROJECT / "out/sos-refined-v16/mix.wav"
MASTER_DB = 2.5
BED_DB = -35.0
WINDOW = (92.19, 105.19)
PHRASES = (
    (92.79, ("Open the Map tab on your registered phone", "and tap SOS.")),
    (96.94, ("The app counts down, then checks the status.",)),
    (100.58, ("Wait for the app to confirm", "that your SOS has been initiated.")),
)


def word_time(word):
    return word["offset"] / 1e7


def word_end(word):
    return (word["offset"] + word["duration"]) / 1e7


def speech_and_captions(audio, words, sample_rate):
    cursor = 0
    takes = []
    captions = []
    for start, groups in PHRASES:
        length = sum(len(text.split()) for text in groups)
        phrase = words[cursor:cursor + length]
        if len(phrase) != length:
            raise ValueError("Missing word timing in the phone take")
        origin = word_time(phrase[0])
        a = round((origin - .020) * sample_rate)
        b = round((word_end(phrase[-1]) + .034) * sample_rate)
        clip = audio[a:b].astype(np.float64)
        edge = round(.008 * sample_rate)
        fade = np.linspace(0, 1, edge)
        clip[:edge] *= fade
        clip[-edge:] *= 1 - fade
        takes.append((round((start - origin) * sample_rate) + a, clip))
        index = 0
        for text in groups:
            group = phrase[index:index + len(text.split())]
            caption_start = start + word_time(group[0]) - origin
            caption_end = start + word_end(group[-1]) - origin
            captions.append((caption_start, caption_end, text))
            index += len(group)
        cursor += length
    if cursor != len(words):
        raise ValueError("The phone take contains words not present in its captions")
    return takes, captions


def rms(samples):
    return np.sqrt(np.mean(np.square(samples.astype(np.float64))))


def music_excerpt(start, end, sample_rate):
    raw = subprocess.check_output([
        str(base.FF), "-v", "error", "-stream_loop", "-1", "-i", str(base.PROJECT / "public/music.mp3"),
        "-ss", str(start), "-t", str(end-start), "-ar", str(sample_rate), "-ac", "2", "-f", "s16le", "-"
    ])
    excerpt = np.frombuffer(raw, dtype="<i2").reshape(-1,2).astype(np.float64)
    count = round(end*sample_rate)-round(start*sample_rate)
    if len(excerpt) != count:
        raise ValueError("Music bed length does not match the phone window")
    wanted_rms = 32768 * 10 ** (BED_DB/20)
    return excerpt * wanted_rms / rms(excerpt)


def remix(approved, takes, sample_rate):
    start,end = WINDOW
    left,right = round(start*sample_rate),round(end*sample_rate)
    bed = music_excerpt(start,end,sample_rate)
    dry = np.zeros(right-left)
    for begin,clip in takes:
        a,b = begin-left,begin-left+len(clip)
        if a < 0 or b > len(dry) or np.any(dry[a:b]):
            raise ValueError("Phone phrases overlap or cross the scene boundary")
        dry[a:b] = clip
    spoken = np.concatenate([clip for _,clip in takes])
    target = 32768 * 10 ** (-21/20)
    gain = min(np.clip(target/rms(spoken),.82,1.16),
               (32767*10**((-3-MASTER_DB)/20)-np.max(np.abs(bed)))/np.max(np.abs(dry)))
    dry *= gain
    combined = bed + dry[:,None]
    edge = round(.18*sample_rate)
    if np.any(dry[:edge]) or np.any(dry[-edge:]):
        raise ValueError("The music handoff would overlap the replacement voice")
    lead = np.linspace(0,1,edge)[:,None]
    combined[:edge] = approved[left:left+edge]*(1-lead)+combined[:edge]*lead
    combined[-edge:] = combined[-edge:]*(1-lead)+approved[right-edge:right]*lead
    updated = approved.copy()
    updated[left:right] = np.rint(combined).astype("<i2")
    return updated,dry,bed


def write_subtitles(captions):
    approved = voice.load_cues(base.REPORTS / f"{voice.TITLE}_v17.en.srt")
    existing = list(approved.values())
    updated = existing[:38] + captions + existing[43:]
    target = OUT / f"{voice.TITLE}_v18.en.srt"
    target.write_text("\n\n".join(f"{i}\n{base.stamp(a)} --> {base.stamp(b)}\n{text}"
                                  for i,(a,b,text) in enumerate(updated,1))+"\n",encoding="utf-8")

    base.OUT = OUT
    base.write_caption_track(captions)
    replacement = [line for line in (OUT/"captions.ass").read_text(encoding="utf-8").splitlines()
                   if line.startswith("Dialogue:")]
    original = (PLATES/"captions.ass").read_text(encoding="utf-8").splitlines()
    kept = []
    for line in original:
        if line.startswith("Dialogue:"):
            time=refined.timecode(line.split(",",3)[1])
            if WINDOW[0] <= time < WINDOW[1]:
                continue
        kept.append(line)
    (OUT/"captions.ass").write_text("\n".join(kept+replacement)+"\n",encoding="utf-8")


async def build():
    OUT.mkdir(exist_ok=True,parents=True)
    voice.OUT = OUT
    text = " ".join(group for _,groups in PHRASES for group in groups)
    media,words = await voice.record_sentence(text,asyncio.Semaphore(1),rate="+0%")
    if sum(word["text"].upper()=="SOS" for word in words)!=2:
        raise ValueError("Expected two naturally spoken SOS tokens")
    with wave.open(str(APPROVED_MIX),"rb") as wav:
        params=wav.getparams()
        original=np.frombuffer(wav.readframes(wav.getnframes()),dtype="<i2").reshape(-1,2)
    rate=params.framerate
    takes,captions = speech_and_captions(voice.pcm_from(media,rate),words,rate)
    updated,dry,bed=remix(original,takes,rate)
    mix=OUT/"mix.wav"
    with wave.open(str(mix),"wb") as wav:
        wav.setparams(params)
        wav.writeframes(updated.tobytes())
    for name,data in (("phone-voice",np.repeat(dry[:,None],2,axis=1)),("phone-music",bed)):
        with wave.open(str(OUT/f"{name}.wav"),"wb") as wav:
            wav.setparams(params)
            wav.writeframes(np.rint(data).astype("<i2").tobytes())
    write_subtitles(captions)
    (OUT/"phone-remix-audit.json").write_text(json.dumps({
        "window":WINDOW,"captions":captions,"music_before_master_dbfs":BED_DB,
        "voice_advantage_db":round(20*np.log10(rms(dry[dry!=0])/rms(bed)),2),
    },indent=2),encoding="utf-8")
    target=OUT/f"{voice.TITLE}_v18.mp4"
    captions_filter=(Path("..")/OUT.name/"captions.ass").as_posix()
    cmd=[str(base.FF),"-v","error","-y","-f","concat","-safe","0","-i","frames.ffconcat","-i",str(mix),
         "-i","chapters.ffmeta","-map","0:v","-map","1:a","-map_chapters","2","-map_metadata","2",
         "-vf",f"fps=30,ass=pointer.ass,ass={captions_filter}","-frames:v","6336",
         "-c:v","libx264","-preset","veryfast","-crf","18","-pix_fmt","yuv420p",
         "-c:a","aac","-b:a","192k","-af",f"volume={MASTER_DB}dB","-movflags","+faststart",str(target)]
    subprocess.run(cmd,cwd=PLATES,check=True)
    shutil.copyfile(base.REPORTS/f"{voice.TITLE}_v17.jpg",OUT/f"{voice.TITLE}_v18.jpg")
    print("Rendered the revised phone narration and music bed with matching embedded captions.")


if __name__ == "__main__":
    asyncio.run(build())
