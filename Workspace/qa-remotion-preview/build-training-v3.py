"""Build the recorded narration, frame-level picture cues and matching SRT."""

import argparse
import asyncio
import hashlib
from itertools import groupby
import json
import math
import os
from pathlib import Path
import re
import subprocess
import wave

import edge_tts


ROOT = Path(__file__).resolve().parent
OUT = ROOT / "out/hoaimy-v3"
FFMPEG = ROOT / "../thu_video_deps/imageio_ffmpeg/binaries/ffmpeg-win-x86_64-v9.0.2.exe"
FPS = 24
SAMPLE_RATE = 48_000
SAMPLES_PER_FRAME = SAMPLE_RATE // FPS
VOICE = "vi-VN-HoaiMyNeural"
RATE = "-10%"
SECTIONS = ["GIỚI THIỆU", "TEST CASE", "TEST CASE", "QA ACADEMY",
            "ONBOARDING", "ONBOARDING", "ONBOARDING", "REVIEW CUỐI KỲ", "TỔNG KẾT"]


def parse_script():
    script = (ROOT / "training-hoaimy-v3.md").read_text(encoding="utf-8")
    chapters = re.findall(r"^## \d\d:\d\d–\d\d:\d\d · (.+)\n\n\*\*Lời dẫn\*\*\n\n([^\n]+)", script, re.M)
    story = json.loads((ROOT / "training-v3-scenes.json").read_text(encoding="utf-8"))
    cues = []
    for section, (title, narration), shots in zip(SECTIONS, chapters, story, strict=True):
        sentences = [sentence.strip() for sentence in re.findall(r"[^.!?]+[.!?]+", narration)]
        if " ".join(sentences) != narration or not shots or shots[0][0] != 0:
            raise ValueError(f"Incomplete scene mapping for {title}")
        for start, end in zip(shots, [*shots[1:], [len(sentences)]], strict=True):
            index, headline, left, right, *footage = start
            if not index < end[0] <= len(sentences):
                raise ValueError(f"Invalid scene mapping for {title}: {headline}")
            for sentence_index in range(index, end[0]):
                sentence = sentences[sentence_index]
                # Break a long sentence at an existing pause so the caption stays readable.
                parts = [sentence]
                if len(sentence) > 130 and (commas := list(re.finditer(", ", sentence))):
                    cut = min((match.start() + 1 for match in commas), key=lambda point: abs(point - len(sentence) / 2))
                    parts = [sentence[:cut], sentence[cut:].strip()]
                for part_index, part in enumerate(parts):
                    cues.append({"section": section, "title": title, "headline": headline,
                                 "left": left, "right": right, "footage": footage[0] if footage else None,
                                 "caption": part,
                                 "sceneStart": sentence_index == index and part_index == 0})
    return cues


def pronunciation(text):
    spoken = re.sub(r"\bQA\b", "kiu ây", text)
    spoken = re.sub(r"\bAI\b", "ây ai", spoken)
    spoken = re.sub(r"\bPM\b", "pi em", spoken)
    spoken = re.sub(r"\bAC\b", "ây xi", spoken)
    return spoken.replace("360 Plus", "ba sáu mươi Plus")


def recording_path(cues):
    spoken = " ".join(pronunciation(cue["caption"]) for cue in cues)
    digest = hashlib.sha256(f"{VOICE}\0{RATE}\0WordBoundary\0{spoken}".encode()).hexdigest()[:16]
    return spoken, OUT / f"{digest}.mp3"


def cached(file):
    meta = file.with_suffix(".words.json")
    if file.exists() and meta.exists() and file.stat().st_size > 1024:
        return file, json.loads(meta.read_text(encoding="utf-8"))
    return None


async def record(cues, limit, attempts=3):
    spoken, file = recording_path(cues)
    if existing := cached(file):
        return existing
    for attempt in range(attempts):
        temp = file.with_suffix(f".{os.getpid()}.part")
        words = []
        try:
            async with limit:
                service = edge_tts.Communicate(spoken, VOICE, rate=RATE, boundary="WordBoundary",
                                               connect_timeout=10, receive_timeout=18)
                with temp.open("wb") as audio:
                    async for event in service.stream():
                        if event["type"] == "audio":
                            audio.write(event["data"])
                        elif event["type"] == "WordBoundary":
                            words.append([event["text"], event["offset"], event["duration"]])
            if not words or temp.stat().st_size <= 1024:
                raise ValueError(f"Empty recording for {cues[0]['title']}")
            temp.replace(file)
            file.with_suffix(".words.json").write_text(json.dumps(words, ensure_ascii=False), encoding="utf-8")
            print(f"Recorded {cues[0]['title']} ({len(words)} word boundaries)", flush=True)
            return file, words
        except Exception as exc:
            if attempt + 1 == attempts:
                raise RuntimeError(f"TTS failed for chapter {cues[0]['title']}") from exc
            await asyncio.sleep(min(12, 3 * 2 ** attempt))


async def record_chapter(cues, limit, cached_only=False):
    if complete := cached(recording_path(cues)[1]):
        return [complete]
    middle = len(cues) // 2
    parts = (cues[:middle], cues[middle:])
    previous = [cached(recording_path(part)[1]) for part in parts]
    if all(previous):
        return previous
    if cached_only:
        raise RuntimeError(f"Missing cached recording: {cues[0]['title']}")
    try:
        return [await record(cues, limit)]
    except RuntimeError:
        print(f"Retrying in shorter sections: {cues[0]['title']}", flush=True)
        return [await record(part, limit, attempts=5) for part in parts]


def samples(file, tempo=1):
    return subprocess.check_output([str(FFMPEG), "-v", "error", "-i", str(file), "-af", f"atempo={tempo:.8f}",
                                    "-ac", "1", "-ar", str(SAMPLE_RATE), "-f", "s16le", "-"])


def chapter_audio(parts, tempo=1):
    waveforms = []
    boundaries = []
    sample_count = 0
    for file, words in parts:
        pcm = samples(file, tempo)
        source_offset = round(sample_count / SAMPLE_RATE * tempo * 10_000_000)
        boundaries.extend((word, offset + source_offset, duration) for word, offset, duration in words)
        waveforms.append(pcm)
        sample_count += len(pcm) // 2
    return b"".join(waveforms), boundaries


def normalized(text):
    return "".join(character.casefold() for character in text if character.isalnum())


def align(cues, words):
    stream = [(letter, offset, offset + duration) for word, offset, duration in words for letter in normalized(word)]
    position = 0
    captions = []
    for cue in cues:
        expected = normalized(pronunciation(cue["caption"]))
        spoken = stream[position:position + len(expected)]
        if expected != "".join(item[0] for item in spoken):
            raise ValueError(f"TTS word boundaries did not match caption: {cue['caption']}")
        captions.append((spoken[0][1] / 10_000_000, spoken[-1][2] / 10_000_000))
        position += len(expected)
    if position != len(stream):
        raise ValueError("TTS returned unmatched words")
    return captions


def srt_time(frame):
    seconds, ms = divmod(round(frame * 1000 / FPS), 1000)
    minutes, seconds = divmod(seconds, 60)
    hours, minutes = divmod(minutes, 60)
    return f"{hours:02}:{minutes:02}:{seconds:02},{ms:03}"


async def main(cached_only):
    OUT.mkdir(parents=True, exist_ok=True)
    chapters = [list(chapter) for _, chapter in groupby(parse_script(), key=lambda cue: cue["title"])]
    limit = asyncio.Semaphore(2)
    results = await asyncio.gather(*(record_chapter(chapter, limit, cached_only) for chapter in chapters), return_exceptions=True)
    failures = [result for result in results if isinstance(result, Exception)]
    if failures:
        raise ExceptionGroup("Incomplete Hoài My recording", failures)
    recordings = [chapter_audio(parts) for parts in results]
    quiet_frames = 16 + 18 * len(chapters) + 24
    speech_seconds = sum(len(pcm) for pcm, _ in recordings) / 2 / SAMPLE_RATE
    # Extend the cut to at least 5:35 without tightly packing the new review material.
    tempo = min(1, speech_seconds / (335 - quiet_frames / FPS))
    if tempo < 0.90:
        raise ValueError(f"Planned narration would need excessive slowdown ({tempo:.2f}x)")
    if tempo < 1:
        recordings = [chapter_audio(parts, tempo) for parts in results]
    cursor = 16
    scenes = []
    srt = []
    with wave.open(str(OUT / "narration.wav"), "wb") as soundtrack:
        soundtrack.setparams((1, 2, SAMPLE_RATE, 0, "NONE", "not compressed"))
        soundtrack.writeframesraw(bytes(cursor * SAMPLES_PER_FRAME * 2))
        for chapter, (pcm, words) in zip(chapters, recordings, strict=True):
            duration = math.ceil(len(pcm) / 2 / SAMPLES_PER_FRAME)
            aligned = align(chapter, words)
            starts = [cursor + max(0, math.floor(begin * FPS / tempo) - 1) for begin, _ in aligned]
            ends = [cursor + math.ceil(end * FPS / tempo) + 2 for _, end in aligned]
            for cue, begin, end, following in zip(chapter, starts, ends, starts[1:] + [cursor + duration], strict=True):
                if cue["sceneStart"]:
                    scene_start = begin if scenes else 0
                    if scenes:
                        scenes[-1]["end"] = scene_start
                    scenes.append({key: cue[key] for key in ("section", "title", "headline", "left", "right", "footage")})
                    scenes[-1].update(start=scene_start, captions=[])
                caption_end = min(end, following)
                if begin >= caption_end:
                    raise ValueError(f"Invalid audio timestamps for {cue['caption']}")
                scenes[-1]["captions"].append({"start": begin, "end": caption_end, "text": cue["caption"]})
                srt.append(f"{len(srt) + 1}\n{srt_time(begin)} --> {srt_time(caption_end)}\n{cue['caption']}\n")
            soundtrack.writeframesraw(pcm)
            soundtrack.writeframesraw(bytes((duration + 18) * SAMPLES_PER_FRAME * 2 - len(pcm)))
            cursor += duration + 18
        cursor += 24
        soundtrack.writeframesraw(bytes(24 * SAMPLES_PER_FRAME * 2))
    scenes[-1]["end"] = cursor
    (OUT / "timing.json").write_text(json.dumps({"fps": FPS, "duration": cursor, "scenes": scenes}, ensure_ascii=False), encoding="utf-8")
    (OUT / "training.srt").write_text("\n".join(srt), encoding="utf-8")
    print(f"{len(scenes)} scenes, {len(srt)} captions, {cursor / FPS:.3f} seconds, tempo {tempo:.3f}")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--cached-only", action="store_true", help="Build without contacting Edge TTS")
    asyncio.run(main(parser.parse_args().cached_only))
