"""Generate Ava narration and frame-aligned subtitle cues for Device Move."""

import asyncio
import importlib.util
import json
from pathlib import Path

template = Path(__file__).with_name("device-register-mobile-full.py")
spec = importlib.util.spec_from_file_location("registration_audio", template)
audio = importlib.util.module_from_spec(spec)
spec.loader.exec_module(audio)
audio.ID = "flow-device-move"
audio.AUDIO = audio.ROOT / "public" / audio.ID
audio.SOURCE = audio.ROOT / "flows"


async def main():
    scenes = json.loads((audio.SOURCE / "device-move.en.json").read_text(encoding="utf-8"))
    audio.AUDIO.mkdir(parents=True, exist_ok=True)
    audio.OUT.mkdir(exist_ok=True)
    total = 81 * audio.FPS
    gate = asyncio.Semaphore(2)

    async def generate(index, scene):
        end = scenes[index + 1]["start"] * audio.FPS if index + 1 < len(scenes) else total
        async with gate:
            return await audio.record(
                {"at": scene["start"] + 0.2, "text": scene["text"]},
                index + 1, "en-US-AvaMultilingualNeural", "+10%", end,
            )

    cues = await asyncio.gather(*(generate(index, scene) for index, scene in enumerate(scenes)))
    (audio.OUT / "device-move-timing.json").write_text(
        json.dumps({"total": total, "cues": cues}, indent=2) + "\n", encoding="utf-8",
    )
    subtitles = [
        f'{index}\n{audio.stamp(cue["start"])} --> {audio.stamp(cue["start"] + cue["dur"])}\n{cue["text"]}'
        for index, cue in enumerate(cues, 1)
    ]
    (audio.OUT / "device-move.en.srt").write_text("\n\n".join(subtitles) + "\n", encoding="utf-8")


if __name__ == "__main__":
    asyncio.run(main())
