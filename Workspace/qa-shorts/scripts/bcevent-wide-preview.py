"""Generate the English Broadcast Event preview audio, timings, and captions."""

import asyncio
import json
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DEPS = ROOT.parent / "thu_video_deps"
SOURCE = ROOT / "src/clips/bcevent/wide"
SHORT = "--15s" in sys.argv
CLIP = "bcevent-wide-preview-15s-en" if SHORT else "bcevent-wide-preview-en"
AUDIO = ROOT / "public" / CLIP
OUT = ROOT / "out"
FPS = 30
FFMPEG = DEPS / "imageio_ffmpeg/binaries/ffmpeg-win-x86_64-v9.0.2.exe"
sys.path.insert(0, str(DEPS))

import edge_tts


def stamp(frame):
    seconds, millis = divmod(round(frame * 1000 / FPS), 1000)
    return f"00:{seconds // 60:02d}:{seconds % 60:02d},{millis:03d}"


async def synthesize(index, text, script):
    file = AUDIO / f"s{index:02}.mp3"
    for attempt in range(3):
        try:
            await edge_tts.Communicate(text, script["voice"], rate=script["rate"]).save(str(file))
            break
        except (edge_tts.exceptions.EdgeTTSException, TimeoutError):
            if attempt == 2:
                raise
            await asyncio.sleep(2 ** attempt)
    pcm = subprocess.check_output([
        str(FFMPEG), "-v", "error", "-i", str(file), "-ac", "1", "-ar", "24000",
        "-f", "s16le", "-",
    ])
    bytes_per_frame = 24000 * 2 // FPS
    duration = (len(pcm) + bytes_per_frame - 1) // bytes_per_frame
    return {"dur": duration, "file": file.name}


async def main():
    script_file = "script.15s.en.json" if SHORT else "script.en.json"
    script = json.loads((SOURCE / script_file).read_text(encoding="utf-8"))
    AUDIO.mkdir(parents=True, exist_ok=True)
    OUT.mkdir(exist_ok=True)
    generated = await asyncio.gather(*[
        synthesize(index, text, script) for index, text in enumerate(script["sentences"], 1)
    ])
    start = script["leadFrames"]
    items = []
    cues = []
    for index, (text, audio) in enumerate(zip(script["sentences"], generated), 1):
        end = start + audio["dur"]
        items.append({"start": start, **audio})
        cues.append(f"{index}\n{stamp(start)} --> {stamp(end)}\n{text}\n")
        start = end + 3
    print(items)
    if end > script["durationInFrames"]:
        raise ValueError("Narration exceeds the preview duration")
    (SOURCE / ("timing.15s.json" if SHORT else "timing.json")).write_text(
        json.dumps({"items": items}, indent=2) + "\n", encoding="utf-8", newline="\n",
    )
    (OUT / f"{CLIP}.srt").write_text("\n".join(cues), encoding="utf-8")


if __name__ == "__main__":
    asyncio.run(main())
