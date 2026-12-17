"""Smooth the phone walkthrough and long mid-sentence pauses in the v15 mix."""
import asyncio
import importlib.util
import json
import re
import shutil
import wave
from pathlib import Path

import numpy as np


spec = importlib.util.spec_from_file_location("rules_voice", Path(__file__).with_name("sos-action-alert-voice-polish.py"))
voice = importlib.util.module_from_spec(spec)
spec.loader.exec_module(voice)
base = voice.base
APPROVED = base.PROJECT / "out/sos-refined-v15"
OUT = base.PROJECT / "out/sos-refined-v16"
PHONE = (39, 43)
LONG_PAUSE_CUES = (21, 23, 26, 48, 54, 74, 76)


def quiet_gaps(pcm, sample_rate, begin, end):
    hop = sample_rate // 100
    start = round(begin * sample_rate)
    frames = (round(end * sample_rate) - start) // hop
    window = pcm[start:start + frames * hop].astype(np.float64).reshape(-1, hop)
    rms = np.sqrt(np.mean(window ** 2, axis=1))
    threshold = max(rms.max() * .042, 17)
    voiced = np.flatnonzero(rms > threshold)
    if not voiced.size:
        return []
    internal = rms[voiced[0]:voiced[-1] + 1]
    edges = np.flatnonzero(np.diff(np.r_[True, internal > threshold, True]))
    return [((start + (a + voiced[0]) * hop) / sample_rate,
             (start + (b + voiced[0]) * hop) / sample_rate)
            for a, b in zip(edges[::2], edges[1::2])]


def shave_gaps(pcm, cuts, sample_rate):
    """Shorten only the middle of quiet intervals with a short crossfade."""
    cursor = 0
    pieces = []
    fade = round(.004 * sample_rate)
    incline = np.linspace(0, 1, fade)
    for center, seconds in sorted(cuts):
        quantity = round(seconds * sample_rate)
        left = round(center * sample_rate) - quantity // 2
        right = left + quantity
        if left < cursor or right + fade > len(pcm):
            raise ValueError("Pause edit falls outside the narration slice")
        pieces.append(pcm[cursor:left])
        pieces.append(np.rint(pcm[left:left + fade] * (1 - incline) +
                               pcm[right:right + fade] * incline).astype("<i2"))
        cursor = right + fade
    pieces.append(pcm[cursor:])
    return np.concatenate(pieces)


def write_window(original, revised, a, b, fitted, sample_rate, match_level=False):
    if match_level:
        fitted *= np.clip(voice.level(original[a:b]) / voice.level(fitted), .88, 1.16)
    fades = round(.018 * sample_rate)
    shape = np.linspace(0, 1, fades)
    fitted[:fades] = original[a:a + fades] * (1 - shape) + fitted[:fades] * shape
    fitted[-fades:] = original[b - fades:b] * shape + fitted[-fades:] * (1 - shape)
    revised[a:b] = np.clip(np.rint(fitted), -32768, 32767).astype("<i2")


async def replace_phone(original, revised, cues, sample_rate):
    first, last = PHONE
    text = " ".join(cues[n][2] for n in range(first, last + 1))
    media, words = await voice.record_sentence(text, asyncio.Semaphore(1), rate="+2%")
    if sum(w["text"].upper() == "SOS" for w in words) != 3:
        raise ValueError("Expected three SOS readings in the continuous phone take")
    pcm = voice.pcm_from(media, sample_rate)
    start = max(0, words[0]["offset"] / 1e7 - .025)
    end = (words[-1]["offset"] + words[-1]["duration"]) / 1e7 + .06
    segment = pcm[round(start * sample_rate):round(end * sample_rate)]
    cuts = []
    for left, right in zip(words, words[1:]):
        pair = (left["text"].lower(), right["text"].lower())
        if pair not in (("smartphone","open"),("countdown","then")):
            continue
        silence_start = (left["offset"] + left["duration"]) / 1e7
        silence_end = right["offset"] / 1e7
        excess = min(.19, silence_end - silence_start - .21)
        if excess > .035:
            cuts.append(((silence_start + silence_end) / 2 - start, excess))
    tighter = shave_gaps(segment, cuts, sample_rate)
    a = round((cues[first][0] - .033) * sample_rate)
    b = round((cues[last][1] + .050) * sample_rate)
    # Anchor the starts of the second and third sentences to their existing captions.
    # Split in breaths from the same take, leaving the spoken phrases intact.
    sentence_cues = ((39,39),(40,41),(42,43))
    joined = np.zeros(b-a,dtype=np.float64)
    positions = []
    factors = []
    cursor = 0
    def source_time(seconds):
        elapsed = seconds - start
        return elapsed - sum(duration for center,duration in cuts if elapsed > center)

    for cue_start,cue_end in sentence_cues:
        phrase=" ".join(cues[n][2] for n in range(cue_start,cue_end+1))
        count=len(re.findall(r"[\w]+(?:[’'][\w]+)?",phrase))
        group=words[cursor:cursor+count]
        if len(group)!=count:
            raise ValueError("Phone word timing does not match its three sentences")
        first_onset=group[0]["offset"]/1e7
        last_end=(group[-1]["offset"]+group[-1]["duration"])/1e7
        in_sample=max(0,round(source_time(first_onset-.023)*sample_rate))
        out_sample=round(source_time(last_end+.043)*sample_rate)
        source=tighter[in_sample:out_sample]
        left=round((cues[cue_start][0]-.022)*sample_rate)
        right=round((cues[cue_end][1]+.044)*sample_rate)
        if cue_start==40:
            # Let “status” finish closer to the change in the phone UI.
            right+=round(.115*sample_rate)
        elif cue_start==42:
            # Bring the confirmation sentence in with the UI state change.
            earlier=round(.095*sample_rate)
            left-=earlier
            right-=earlier
        fitted=voice.fit_tempo(source,right-left,sample_rate)
        fade=round(.012*sample_rate)
        shape=np.linspace(0,1,fade)
        fitted[:fade]*=shape
        fitted[-fade:]*=1-shape
        joined[left-a:right-a]=fitted
        factor=len(source)/(right-left)
        factors.append(round(factor,3))
        for word in group:
            offset=source_time(word["offset"]/1e7)-in_sample/sample_rate
            positions.append([word["text"],round(left/sample_rate+offset/factor,3)])
        cursor+=count
    if cursor!=len(words):
        raise ValueError("Unexpected leftover words in the phone take")
    write_window(original,revised,a,b,joined,sample_rate,match_level=True)

    return {
        "window": [a / sample_rate, b / sample_rate],
        "words": positions,
        "tempo_factors": factors,
        "original_phone_gaps": quiet_gaps(original, sample_rate, a / sample_rate, b / sample_rate),
        "revised_phone_gaps": quiet_gaps(revised, sample_rate, a / sample_rate, b / sample_rate),
    }


def smooth_long_pause(original, revised, cues, cue, sample_rate):
    begin, end, _ = cues[cue]
    gaps = quiet_gaps(original, sample_rate, begin, end)
    if not gaps:
        return None
    left, right = max(gaps, key=lambda pair: pair[1] - pair[0])
    if right - left < .42:
        return None
    first, last = cue, cue
    while first > 1 and not re.search(r"[.!?]$", cues[first - 1][2]):
        first -= 1
    while last + 1 in cues and not re.search(r"[.!?]$", cues[last][2]):
        last += 1
    if set(range(first,last+1)).intersection(range(PHONE[0],PHONE[1]+1)):
        raise ValueError("An additional pause overlaps the revised phone take")
    a = round((cues[first][0] - .023) * sample_rate)
    b = round((cues[last][1] + .043) * sample_rate)
    cut = min(.155, right - left - .24)
    piece = shave_gaps(original[a:b], [((left + right) / 2 - a / sample_rate,cut)], sample_rate)
    fitted = voice.fit_tempo(piece, b - a, sample_rate)
    write_window(original, revised, a, b, fitted, sample_rate)
    return {"cues":[first,last], "time":round(left,3), "pause_before":round(right-left,3),
            "pause_after_estimate":round((right-left-cut)*(b-a)/len(piece),3)}


async def build():
    OUT.mkdir(exist_ok=True,parents=True)
    voice.OUT = OUT
    title = voice.TITLE
    original_srt = base.REPORTS / f"{title}_v15.en.srt"
    cues = voice.load_cues(original_srt)
    with wave.open(str(APPROVED/"narration.wav"),"rb") as wav:
        params = wav.getparams()
        original = np.frombuffer(wav.readframes(wav.getnframes()),dtype="<i2")
    revised = original.copy()
    phone = await replace_phone(original,revised,cues,params.framerate)
    changes = [edit for cue in LONG_PAUSE_CUES
               if (edit := smooth_long_pause(original,revised,cues,cue,params.framerate))]
    (OUT/"cadence-audit.json").write_text(json.dumps({"phone":phone,"additional_pauses":changes},indent=2),
                                             encoding="utf-8")
    narration = OUT/"narration.wav"
    with wave.open(str(narration),"wb") as wav:
        wav.setparams(params)
        wav.writeframes(revised.tobytes())

    mix = voice.mix_rules_voice(narration,OUT)
    source = base.REPORTS / f"{title}_v15.mp4"
    target = OUT / f"{title}_v16.mp4"
    base.run("-i",source,"-i",mix,"-map","0:v","-map","1:a",
             "-map_chapters","0","-map_metadata","0","-c:v","copy","-c:a","aac","-b:a","160k",
             "-af","volume=2.5dB","-movflags","+faststart",target)
    for extension in (".en.srt",".jpg"):
        shutil.copyfile(base.REPORTS/f"{title}_v15{extension}",OUT/f"{title}_v16{extension}")
    print(f"Replaced the phone narration with one Ava take and shortened {len(changes)} other long pauses.")


if __name__ == "__main__":
    asyncio.run(build())
