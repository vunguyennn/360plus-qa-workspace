"""Generate Ava narration and frame-aligned subtitle cues for Device Move."""

import asyncio
import importlib.util
import json
import textwrap
from pathlib import Path

template = Path(__file__).with_name("device-register-mobile-full.py")
spec = importlib.util.spec_from_file_location("registration_audio", template)
audio = importlib.util.module_from_spec(spec)
spec.loader.exec_module(audio)
audio.ID = "flow-device-move-v4"
audio.AUDIO = audio.ROOT / "public" / audio.ID
audio.SOURCE = audio.ROOT / "flows"


async def main():
    source = (audio.SOURCE / "device-move-script.en.md").read_text(encoding="utf-8")
    visual_scenes = [
        (0, "intro", "Move a device"), (9, "open", "Open Move Device"),
        (18, "options", "Choose the right move option"), (37, "noArchive", "Move without archiving"),
        (43, "projectAccess", "Choose the destination project"), (51, "projectColumn", "Check the Subsite/Project column"),
        (64, "projectList", "Verify in the destination project"), (76, "archive", "Move and archive"),
        (86, "confirm", "Confirm archiving"), (92, "subsiteAccess", "Choose the destination subsite"),
        (101, "subsiteColumn", "Check the Subsite/Project column"), (114, "subsiteList", "Verify in the destination subsite"),
        (123, "sourceList", "Verify the archive in the original project"), (137, "recap", "Verify every move"),
    ]
    narration = [line.split(" | ")[2].strip(" |“”").replace("**", "")
                 for line in source.splitlines() if line.startswith("| ") and line[2:3].isdigit()]
    split = {0: "to another project or subsite, ", 2: "Next. ", 5: "archive name. "}
    lines = []
    for index, speech in enumerate(narration):
        if index in split:
            pivot = speech.index(split[index]) + len(split[index])
            first = speech[:pivot].strip()
            rest = speech[pivot:]
            if index == 0:
                first = "Move a device to another project or subsite."
                rest = rest[0].upper() + rest[1:]
            lines.extend((first, rest))
        else:
            lines.append(speech)
    scenes = [{"start": start, "kind": kind, "title": title, "text": speech}
              for (start, kind, title), speech in zip(visual_scenes, lines, strict=True)]
    audio.AUDIO.mkdir(parents=True, exist_ok=True)
    audio.OUT.mkdir(exist_ok=True)
    total = 151 * audio.FPS
    gate = asyncio.Semaphore(2)
    timing_path = audio.OUT / "device-move-v4-timing.json"
    previous = json.loads(timing_path.read_text(encoding="utf-8"))["cues"] if timing_path.exists() else []

    async def generate(index, scene):
        end = scenes[index + 1]["start"] * audio.FPS if index + 1 < len(scenes) else total
        if index < len(previous):
            cue = previous[index]
            asset = audio.AUDIO / cue["file"]
            if (cue["text"] == scene["text"] and cue["start"] == round((scene["start"] + 0.2) * audio.FPS)
                    and cue["start"] + cue["dur"] <= end and asset.is_file() and asset.stat().st_size > 0):
                return cue
        async with gate:
            return await audio.record(
                {"at": scene["start"] + 0.2, "text": scene["text"]},
                index + 1, "en-US-AvaMultilingualNeural", "+10%", end,
            )

    cues = await asyncio.gather(*(generate(index, scene) for index, scene in enumerate(scenes)))
    captions = []
    for cue in cues:
        used_words = 0
        total_words = len(cue["text"].split())
        for text in textwrap.wrap(cue["text"], width=92, break_long_words=False, break_on_hyphens=False):
            start = round(cue["dur"] * used_words / total_words)
            used_words += len(text.split())
            end = round(cue["dur"] * used_words / total_words)
            captions.append({"text": text, "start": cue["start"] + start, "dur": end - start})
    timing_path.write_text(
        json.dumps({"total": total, "scenes": scenes, "cues": cues, "captions": captions}, indent=2) + "\n", encoding="utf-8",
    )
    subtitles = [
        f'{index}\n{audio.stamp(cue["start"])} --> {audio.stamp(cue["start"] + cue["dur"])}\n{cue["text"]}'
        for index, cue in enumerate(captions, 1)
    ]
    (audio.OUT / "device-move-v4.en.srt").write_text("\n\n".join(subtitles) + "\n", encoding="utf-8")


if __name__ == "__main__":
    asyncio.run(main())
