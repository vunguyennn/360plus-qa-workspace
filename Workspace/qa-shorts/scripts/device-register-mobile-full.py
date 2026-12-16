"""Generate Ava narration, frame timing, and subtitles for the full registration guide."""

import asyncio
import json
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DEPS = ROOT.parent / "thu_video_deps"
SOURCE = ROOT / "src/clips/device-register-mobile"
ID = "flow-device-register-mobile"
AUDIO = ROOT / "public" / ID
OUT = ROOT / "out"
FPS = 30
FFMPEG = DEPS / "imageio_ffmpeg/binaries/ffmpeg-win-x86_64-v9.0.2.exe"
sys.path.insert(0, str(DEPS))

import edge_tts


def stamp(frame):
    seconds, millis = divmod(round(frame * 1000 / FPS), 1000)
    return f"{seconds // 3600:02d}:{seconds // 60 % 60:02d}:{seconds % 60:02d},{millis:03d}"


async def record(cue, index, voice, rate, limit):
    file = AUDIO / f"s{index:02}.mp3"
    for attempt in range(3):
        try:
            await edge_tts.Communicate(cue["text"], voice, rate=rate).save(str(file))
            break
        except (edge_tts.exceptions.EdgeTTSException, TimeoutError):
            if attempt == 2:
                raise
            await asyncio.sleep(2 ** attempt)
    pcm = subprocess.check_output([
        str(FFMPEG), "-v", "error", "-i", str(file),
        "-ac", "1", "-ar", "24000", "-f", "s16le", "-",
    ])
    samples_per_frame = 24000 * 2 // FPS
    duration = (len(pcm) + samples_per_frame - 1) // samples_per_frame
    start = round(cue["at"] * FPS)
    if start + duration > limit:
        raise ValueError(f"Line {index} exceeds its slot by {start + duration - limit} frames.")
    return {"start": start, "dur": duration, "file": file.name, "text": cue["text"]}


async def main():
    script = json.loads((SOURCE / "full.en.json").read_text(encoding="utf-8"))
    AUDIO.mkdir(parents=True, exist_ok=True)
    OUT.mkdir(exist_ok=True)
    scenes = script["scenes"]
    total = FPS * script["duration"]
    jobs = []
    semaphore = asyncio.Semaphore(2)

    async def limited(cue, index, limit):
        async with semaphore:
            return await record(cue, index, script["voice"], script["rate"], limit)

    for scene_index, scene in enumerate(scenes):
        end = round(scenes[scene_index + 1]["start"] * FPS) if scene_index + 1 < len(scenes) else total
        for index, cue in enumerate(scene["cues"]):
            limit = round(scene["cues"][index + 1]["at"] * FPS) if index + 1 < len(scene["cues"]) else end
            jobs.append(limited(cue, len(jobs) + 1, limit))
    items = await asyncio.gather(*jobs)
    (SOURCE / "full-timing.json").write_text(
        json.dumps({"total": total, "items": items}, indent=2) + "\n", encoding="utf-8", newline="\n",
    )
    subtitles = [
        f'{i}\n{stamp(cue["start"])} --> {stamp(cue["start"] + cue["dur"])}\n{cue["text"]}'
        for i, cue in enumerate(items, 1)
    ]
    (OUT / f"{ID}.srt").write_text("\n\n".join(subtitles) + "\n", encoding="utf-8")
    print([(cue["start"], cue["dur"]) for cue in items])


if __name__ == "__main__":
    asyncio.run(main())
