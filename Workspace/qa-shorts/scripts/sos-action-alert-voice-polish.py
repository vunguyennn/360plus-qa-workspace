"""Re-record the SOS sentences with Ava and remux the approved v14 video."""
import asyncio
import hashlib
import importlib.util
import json
import re
import shutil
import subprocess
import wave
from pathlib import Path

import edge_tts
import numpy as np


spec = importlib.util.spec_from_file_location("rules_cut", Path(__file__).with_name("sos-action-alert-refined.py"))
refined = importlib.util.module_from_spec(spec)
spec.loader.exec_module(refined)
base = refined.base
OUT = base.PROJECT / "out/sos-refined-v15"
APPROVED = base.PROJECT / "out/sos-refined-v14"
TITLE = "360Plus_Set_Up_Rule_Receive_Alert_Ava_Wide_Final"
VOICE = "en-US-AvaMultilingualNeural"
RATE = "+10%"
# Each range is one complete sentence. The last sentence contains two SOS tokens.
SENTENCES = ((11,11),(15,15),(20,20),(26,26),(39,39),(40,41),
             (42,43),(45,46),(48,48),(55,56),(74,75))


def load_cues(path):
    cues = {}
    for block in path.read_text(encoding="utf-8-sig").strip().split("\n\n"):
        number, interval, *lines = block.splitlines()
        a, b = map(refined.timecode, interval.split(" --> "))
        cues[int(number)] = (a, b, " ".join(lines))
    return cues


async def record_sentence(text, gate, rate=RATE):
    key = hashlib.sha256(f"{VOICE}|{rate}|{text}".encode()).hexdigest()[:16]
    media = OUT / f"ava-sos-{key}.mp3"
    metadata = media.with_suffix(".json")
    if media.exists() and metadata.exists():
        return media, json.loads(metadata.read_text(encoding="utf-8"))
    async with gate:
        stream = edge_tts.Communicate(text, VOICE, rate=rate, boundary="WordBoundary", receive_timeout=25)
        words, audio = [], bytearray()
        async for item in stream.stream():
            if item["type"] == "WordBoundary":
                words.append(item)
            elif item["type"] == "audio":
                audio.extend(item["data"])
        if not audio or not words:
            raise RuntimeError(f"Missing audio or timing for {text}")
        media.write_bytes(audio)
        metadata.write_text(json.dumps(words, ensure_ascii=False), encoding="utf-8")
        return media, words


def pcm_from(path, rate):
    data = subprocess.check_output([str(base.FF), "-v", "error", "-i", str(path), "-ar", str(rate), "-ac", "1",
                                    "-f", "s16le", "-"])
    return np.frombuffer(data, dtype="<i2")


def fit_tempo(data, samples, rate):
    factor = len(data) / samples
    if not .70 <= factor <= 1.35:
        raise ValueError(f"Ava phrase requires excessive tempo change: {factor:.2f}")
    for _ in range(2):
        fitted = subprocess.check_output([str(base.FF), "-v", "error", "-f", "s16le", "-ar", str(rate),
                                          "-ac", "1", "-i", "-", "-af", f"atempo={factor:.7f}",
                                          "-f", "s16le", "-"], input=data.tobytes())
        fitted = np.frombuffer(fitted, dtype="<i2")
        if abs(len(fitted) - samples) <= .025 * rate:
            break
        factor *= len(fitted) / samples
    return np.pad(fitted[:samples], (0, max(0, samples - len(fitted)))).astype(np.float64)


def level(data):
    return max(1, np.percentile(np.abs(data.astype(np.float64)), 85))


def replace_sentence(original, output, sample_rate, cues, first, last, media, words):
    start, end = cues[first][0], cues[last][1]
    source = pcm_from(media, sample_rate)
    sos = [word for word in words if word["text"].upper() == "SOS"]
    expected = sum(cues[n][2].count("SOS") for n in range(first, last + 1))
    if len(sos) != expected:
        raise ValueError(f"Ava did not return a single word boundary per SOS at cue {first}")

    src_in = max(0, words[0]["offset"] / 1e7 - .022)
    src_out = (words[-1]["offset"] + words[-1]["duration"]) / 1e7 + .038
    a = round((start - .022) * sample_rate)
    b = round((end + .044) * sample_rate)
    taken = source[round(src_in * sample_rate):round(src_out * sample_rate)]
    # Keep the polished sentence inside the existing cue envelope.
    fitted = fit_tempo(taken, b - a, sample_rate)
    fitted *= np.clip(level(original[a:b]) / level(fitted), .82, 1.22)
    blend = round(.010 * sample_rate)
    rise = np.linspace(0, 1, blend)
    fitted[:blend] = fitted[:blend] * rise + original[a:a + blend] * (1 - rise)
    fitted[-blend:] = fitted[-blend:] * (1 - rise) + original[b - blend:b] * rise
    output[a:b] = np.clip(np.round(fitted), -32768, 32767).astype("<i2")

    ratio = (b - a) / len(taken)
    def map_time(ticks):
        return a / sample_rate + (ticks / 1e7 - src_in) * ratio

    boundaries = []
    cursor = 0
    for n in range(first, last + 1):
        old_a, old_b, text = cues[n]
        tokens = re.findall(r"[\w]+(?:[’'][\w]+)?", text)
        first_word, last_word = words[cursor], words[cursor + len(tokens) - 1]
        boundaries.append((n, round(map_time(first_word["offset"]) - old_a, 3),
                           round(map_time(last_word["offset"] + last_word["duration"]) - old_b, 3)))
        cursor += len(tokens)
    return {
        "cues": [first,last], "window": [a/sample_rate,b/sample_rate],
        "sos": [[map_time(word["offset"]), word["duration"] / 1e7 * ratio] for word in sos],
        "cue_offsets": boundaries,
    }


def mix_rules_voice(narration, output_dir):
    shots = refined.source_shots()
    playlist, _ = refined.repack(shots, refined.mapping(shots))
    playlist = refined.synchronize_shots(playlist)
    total = playlist[-1][-1] + refined.FINAL_HOLD
    beats = [0] + [start for stem, _, start, _ in playlist if stem in (
        "01-0-toolbar", "13-0", "14-0", "15-0", "16-0", "17-0", "18-0-toolbar",
        "19-1-toolbar", "20-0", "21-0", "end-activity-toolbar", "04-0")]
    events = (APPROVED / "pointer.ass").read_text(encoding="utf-8")
    clicks = [round(refined.timecode(line.split(",")[1]) * base.FPS) for line in events.splitlines()
              if line.startswith("Dialogue: 2,") and r"\fscx230" in line]
    if len(clicks) != 11:
        raise ValueError("Expected ten pointer presses and one mobile tap")
    base.OUT = output_dir
    return base.mix_audio(beats + [total - base.END_FRAMES], clicks, narration)


async def build():
    OUT.mkdir(exist_ok=True, parents=True)
    source_video = base.REPORTS / f"{TITLE}_v14.mp4"
    source_srt = base.REPORTS / f"{TITLE}_v14.en.srt"
    cues = load_cues(source_srt)
    gate = asyncio.Semaphore(3)
    texts = [" ".join(cues[n][2] for n in range(first,last+1)) for first,last in SENTENCES]
    takes = await asyncio.gather(*(record_sentence(text,gate) for text in texts))

    with wave.open(str(APPROVED/"narration.wav"),"rb") as wav:
        params = wav.getparams()
        original = np.frombuffer(wav.readframes(wav.getnframes()), dtype="<i2")
    output = original.copy()
    log = []
    for (first,last),(media,words) in zip(SENTENCES,takes):
        log.append(replace_sentence(original,output,params.framerate,cues,first,last,media,words))
    voice = OUT / "narration.wav"
    with wave.open(str(voice),"wb") as wav:
        wav.setparams(params)
        wav.writeframes(output.tobytes())
    (OUT/"sos-timing.json").write_text(json.dumps(log,indent=2),encoding="utf-8")

    mix = mix_rules_voice(voice, OUT)
    target = OUT / f"{TITLE}_v15.mp4"
    base.run("-i",source_video,"-i",mix,"-map","0:v","-map","1:a","-map_chapters","0","-map_metadata","0",
             "-c:v","copy","-c:a","aac","-b:a","160k","-af","volume=2.5dB","-movflags","+faststart",target)
    for extension in (".en.srt",".jpg"):
        shutil.copyfile(base.REPORTS/f"{TITLE}_v14{extension}",OUT/f"{TITLE}_v15{extension}")
    print(f"Re-recorded {sum(len(item['sos']) for item in log)} SOS readings in {len(log)} sentences.")
    print(f"Largest caption boundary difference: {max(abs(delta) for i in log for _,a,b in i['cue_offsets'] for delta in (a,b)):.3f}s.")


if __name__ == "__main__":
    asyncio.run(build())
