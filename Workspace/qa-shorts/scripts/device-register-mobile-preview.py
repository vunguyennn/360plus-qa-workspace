"""Generate the English device registration preview narration, frame timings, and SRT."""

import asyncio
import json
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DEPS = ROOT.parent / "thu_video_deps"
SOURCE = ROOT / "src/clips/device-register-mobile"
AUDIO = ROOT / "public/device-register-mobile-preview"
OUT = ROOT / "out"
FPS = 30
TOTAL = 12 * FPS
FFMPEG = DEPS / "imageio_ffmpeg/binaries/ffmpeg-win-x86_64-v9.0.2.exe"
sys.path.insert(0, str(DEPS))

import edge_tts


def stamp(frame):
    seconds, millis = divmod(round(frame * 1000 / FPS), 1000)
    return f"00:{seconds // 60:02d}:{seconds % 60:02d},{millis:03d}"


async def main():
    script = json.loads((SOURCE / "script.en.json").read_text(encoding="utf-8"))
    AUDIO.mkdir(parents=True, exist_ok=True)
    OUT.mkdir(exist_ok=True)
    texts = script["sentences"][:2]
    items = []
    start = 24
    for index, text in enumerate(texts, 1):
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
        items.append({"start": start, "dur": duration, "file": file.name})
        start += duration + 30
    if items[-1]["start"] + items[-1]["dur"] > TOTAL:
        raise ValueError("Narration exceeds the 12-second preview")
    (SOURCE / "timing.json").write_text(
        json.dumps({"total": TOTAL, "items": items}, indent=2) + "\n",
        encoding="utf-8", newline="\n",
    )
    cues = [
        f'{index}\n{stamp(item["start"])} --> {stamp(item["start"] + item["dur"])}\n{text}\n'
        for index, (text, item) in enumerate(zip(texts, items), 1)
    ]
    (OUT / "device-register-mobile-preview.srt").write_text("\n".join(cues), encoding="utf-8")
    print(items)


if __name__ == "__main__":
    asyncio.run(main())
