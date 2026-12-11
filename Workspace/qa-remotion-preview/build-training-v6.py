"""Assemble the V6 Smartphone onboarding narration, picture cues and SRT."""

import argparse
import asyncio
from itertools import groupby
import json
import math
from pathlib import Path
import re
import runpy
import wave


ROOT = Path(__file__).resolve().parent
OUT = ROOT / "out/hoaimy-v6"
LIB = runpy.run_path(str(ROOT / "build-training-v3.py"))
LIB["record"].__globals__.update(OUT=OUT, RATE="-10%")
FPS = 24
SAMPLES_PER_FRAME = 2_000
SAMPLE_RATE = FPS * SAMPLES_PER_FRAME
TARGET_SECONDS = 960


def caption_text(text):
    # Closing quote marks belong to the sentence they follow.
    sentences = re.findall(r"[^.!?]+(?:[.!?]+[”’]?|$)", text)
    for sentence in sentences:
        sentence = sentence.strip()
        while len(sentence) > 124:
            breaks = [i for i, char in enumerate(sentence) if char == " " and 53 <= i <= 110]
            cut = min(breaks, key=lambda i: abs(i - 86) - (18 if sentence[i - 1] in ",:." else 0))
            yield sentence[:cut]
            sentence = sentence[cut + 1:]
        if sentence:
            yield sentence


def lessons():
    script = (ROOT / "training-hoaimy-v6.md").read_text(encoding="utf-8")
    storyboard = json.loads((ROOT / "training-v6-scenes.json").read_text(encoding="utf-8"))
    section = ""
    week = 0
    index = 0
    for part in re.split(r"\n\s*\n", script):
        part = part.strip()
        if match := re.fullmatch(r"## (\d\d)\. (.+)", part):
            section = f"{match[1]}. {match[2]}"
            week = 0
        elif match := re.fullmatch(r"### Tuần (\d) — (.+)", part):
            week = int(match[1])
        elif section and part and not part.startswith(("#", "*")):
            narration = part.removeprefix("> ").replace("\n", " ")
            name, kind, *points = storyboard[index]
            index += 1
            pause = 3.0 if narration.startswith("AI hỏi:") else 0
            yield {
                "section": section, "week": week, "headline": name, "kind": kind, "points": points,
                "title": f"Tuần {week}" if week else section,
                "segments": list(caption_text(narration)), "pause": pause,
            }
    if index != len(storyboard):
        raise ValueError(f"Expected {len(storyboard)} storyboard scenes, got {index}")


def chunks(scenes):
    for _, group in groupby(scenes, key=lambda scene: (scene["section"], scene["week"])):
        group = list(group)
        batch = []
        for scene in group:
            batch.append(scene)
            if scene["pause"]:
                yield batch
                batch = []
        if batch:
            yield batch


def cue_text(batch):
    return [{"title": scene["title"], "caption": line} for scene in batch for line in scene["segments"]]


def even(frame):
    return 2 * round(frame / 2)


async def record_batch(cues, limit, cached_only, recover):
    if not (cached_only or recover):
        return await LIB["record_chapter"](cues, limit)
    if recording := LIB["cached"](LIB["recording_path"](cues)[1]):
        return [recording]
    if recover and len(cues) <= 4:
        try:
            return [await LIB["record"](cues, limit, attempts=2)]
        except RuntimeError:
            if len(cues) == 1:
                raise
    elif cached_only and len(cues) == 1:
        raise RuntimeError(f"Missing cached narration for {cues[0]['title']}")
    middle = len(cues) // 2
    results = await asyncio.gather(*(record_batch(part, limit, cached_only, recover)
                                     for part in (cues[:middle], cues[middle:])))
    return [file for parts in results for file in parts]


async def main(args):
    storyboard = list(lessons())
    if args.plan_only:
        for scene in storyboard:
            print(scene["section"], scene["week"], scene["headline"], "·", scene["segments"][0][:65])
        print(f"{len(storyboard)} scenes · {sum(len(s['segments']) for s in storyboard)} captions")
        return
    OUT.mkdir(parents=True, exist_ok=True)
    batches = list(chunks(storyboard))
    limit = asyncio.Semaphore(3)
    cues = [cue_text(batch) for batch in batches]
    results = await asyncio.gather(
        *(record_batch(cue, limit, args.cached_only, args.recover) for cue in cues), return_exceptions=True)
    if failures := [result for result in results if isinstance(result, Exception)]:
        raise ExceptionGroup("Incomplete V6 narration", failures)
    audio = [LIB["chapter_audio"](parts) for parts in results]
    gaps = [even(FPS * (0.45 + batch[-1]["pause"])) for batch in batches]
    speech_seconds = sum(len(pcm) for pcm, _ in audio) / 2 / SAMPLE_RATE
    tempo = min(1.18, max(0.89, speech_seconds / (TARGET_SECONDS - (sum(gaps) + 40) / FPS)))
    if abs(tempo - 1) > .001:
        audio = [LIB["chapter_audio"](parts, tempo) for parts in results]
    else:
        tempo = 1
    cursor = 16
    scenes = []
    subtitles = []
    with wave.open(str(OUT / "narration.wav"), "wb") as sound:
        sound.setparams((1, 2, SAMPLE_RATE, 0, "NONE", "not compressed"))
        sound.writeframesraw(bytes(cursor * SAMPLES_PER_FRAME * 2))
        for batch, cue, (pcm, words), gap in zip(batches, cues, audio, gaps, strict=True):
            duration = 2 * math.ceil(len(pcm) / (4 * SAMPLES_PER_FRAME))
            aligned = LIB["align"](cue, words)
            starts = [cursor + max(0, even(start * FPS / tempo - 1)) for start, _ in aligned]
            ends = [cursor + even(end * FPS / tempo + 3) for _, end in aligned]
            next_start = starts[1:] + [cursor + duration]
            i = 0
            for scene in batch:
                first = starts[i] if scenes else 0
                if scenes:
                    scenes[-1]["end"] = first
                captions = []
                for line in scene["segments"]:
                    begin, end = starts[i], min(ends[i], next_start[i])
                    if begin >= end:
                        raise ValueError(f"Invalid timestamp: {line}")
                    captions.append({"start": begin, "end": end, "text": line})
                    subtitles.append(f"{len(subtitles) + 1}\n{LIB['srt_time'](begin)} --> {LIB['srt_time'](end)}\n{line}\n")
                    i += 1
                scenes.append({**scene, "start": first, "captions": captions})
            sound.writeframesraw(pcm)
            sound.writeframesraw(bytes((duration + gap) * SAMPLES_PER_FRAME * 2 - len(pcm)))
            cursor += duration + gap
        cursor += 24
        sound.writeframesraw(bytes(24 * SAMPLES_PER_FRAME * 2))
    scenes[-1]["end"] = cursor
    (OUT / "timing.json").write_text(json.dumps({"fps": FPS, "duration": cursor, "scenes": scenes}, ensure_ascii=False), encoding="utf-8")
    (OUT / "training.srt").write_text("\n".join(subtitles), encoding="utf-8")
    print(f"{len(scenes)} scenes · {len(subtitles)} captions · {cursor / FPS:.3f} seconds · tempo {tempo:.3f}")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    mode = parser.add_mutually_exclusive_group()
    mode.add_argument("--cached-only", action="store_true")
    mode.add_argument("--recover", action="store_true", help="Record incomplete batches in shorter pieces if needed")
    parser.add_argument("--plan-only", action="store_true")
    asyncio.run(main(parser.parse_args()))
