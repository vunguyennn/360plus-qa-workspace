"""Replace only the phone scene with a clean, voice-only Ava take."""
import asyncio
import importlib.util
import json
import shutil
import wave
from pathlib import Path

import numpy as np


spec = importlib.util.spec_from_file_location("rules_voice", Path(__file__).with_name("sos-action-alert-voice-polish.py"))
voice = importlib.util.module_from_spec(spec)
spec.loader.exec_module(voice)
base = voice.base
APPROVED = base.PROJECT / "out/sos-refined-v16"
OUT = base.PROJECT / "out/sos-refined-v17"
MASTER_GAIN_DB = 2.5


def load_mix():
    with wave.open(str(APPROVED / "mix.wav"), "rb") as reader:
        params = reader.getparams()
        if (params.nchannels, params.sampwidth, params.framerate) != (2, 2, 48000):
            raise ValueError("Expected the approved 48 kHz stereo PCM mix")
        audio = np.frombuffer(reader.readframes(reader.getnframes()), dtype="<i2").reshape(-1, 2)
    return params, audio


def apply_phone_take(original, raw, start, rate):
    """Fade the old mix away in the gaps and put only the new voice inside."""
    source = original.copy()
    incoming = round(start * rate)
    outgoing = incoming + len(raw)
    fade_out_at = round(92.19 * rate)
    fade_in_at = round(105.20 * rate)
    # Preserve the whole take, including breaths between the phrases.
    restore_at = outgoing + round(.045 * rate)
    if not fade_out_at < incoming < outgoing < restore_at < fade_in_at:
        raise ValueError("The narration does not fit between the neighboring scenes")
    fade_out = np.linspace(1, 0, incoming - fade_out_at, endpoint=False)[:, None]
    fade_in = np.linspace(0, 1, fade_in_at - restore_at, endpoint=False)[:, None]
    source[fade_out_at:incoming] = np.rint(original[fade_out_at:incoming] * fade_out)
    source[incoming:outgoing] = raw[:, None]
    source[outgoing:restore_at] = 0
    source[restore_at:fade_in_at] = np.rint(original[restore_at:fade_in_at] * fade_in)
    if not (np.array_equal(source[:fade_out_at], original[:fade_out_at]) and
            np.array_equal(source[fade_in_at:], original[fade_in_at:]) and
            np.array_equal(source[incoming:outgoing], np.repeat(raw[:, None], 2, axis=1))):
        raise ValueError("Audio outside the phone replacement changed or the new take is not isolated")
    return source, (fade_out_at, incoming, outgoing, restore_at, fade_in_at)


async def build():
    OUT.mkdir(exist_ok=True, parents=True)
    voice.OUT = OUT
    title = voice.TITLE
    approved_srt = base.REPORTS / f"{title}_v16.en.srt"
    cues = voice.load_cues(approved_srt)
    text = " ".join(cues[n][2] for n in range(39, 44))
    text = text.replace("SOS has been initiated.", '"SOS has been initiated."')
    media, words = await voice.record_sentence(text, asyncio.Semaphore(1), rate="+0%")
    if sum(w["text"].upper() == "SOS" for w in words) != 3:
        raise ValueError("Expected three SOS tokens in the unbroken Ava take")

    params, original = load_mix()
    rate = params.framerate
    raw = voice.pcm_from(media, rate)
    first_word = words[0]["offset"] / 1e7
    last_word_end = (words[-1]["offset"] + words[-1]["duration"]) / 1e7
    # Keep a little lead and release around the utterance; do not cut or stretch speech.
    cut_in = max(0, round((first_word - .046) * rate))
    cut_out = min(len(raw), round((last_word_end + .070) * rate))
    take = raw[cut_in:cut_out]
    start = cues[39][0] - first_word + cut_in / rate

    stem = voice.pcm_from(APPROVED / "narration.wav", rate)
    old_level = voice.level(stem[round(92.44 * rate):round(104.60 * rate)])
    peak = max(1, np.max(np.abs(take.astype(np.float64))))
    headroom = 32767 * 10 ** ((-3 - MASTER_GAIN_DB) / 20)
    gain = min(np.clip(old_level / voice.level(take), .8, 1.12), headroom / peak)
    take = np.rint(take.astype(np.float64) * gain).astype("<i2")
    mixed, boundaries = apply_phone_take(original, take, start, rate)
    mix = OUT / "mix.wav"
    with wave.open(str(mix), "wb") as target:
        target.setparams(params)
        target.writeframes(mixed.tobytes())
    with wave.open(str(OUT / "phone-dry.wav"), "wb") as target:
        target.setparams(params)
        target.writeframes(np.repeat(take[:, None], 2, axis=1).tobytes())
    audit = {
        "boundaries": [sample / rate for sample in boundaries],
        "voice_gain_db": round(20 * np.log10(gain), 2),
        "words": [[w["text"], round(cues[39][0] + w["offset"] / 1e7 - first_word, 3)] for w in words],
    }
    (OUT / "clean-phone-audit.json").write_text(json.dumps(audit, indent=2), encoding="utf-8")

    source = base.REPORTS / f"{title}_v16.mp4"
    target = OUT / f"{title}_v17.mp4"
    base.run("-i", source, "-i", mix, "-map", "0:v", "-map", "1:a",
             "-map_chapters", "0", "-map_metadata", "0", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k",
             "-af", f"volume={MASTER_GAIN_DB}dB", "-movflags", "+faststart", target)
    for extension in (".en.srt", ".jpg"):
        shutil.copyfile(base.REPORTS / f"{title}_v16{extension}", OUT / f"{title}_v17{extension}")
    print(f"Isolated the dry voice from {boundaries[1]/rate:.3f}s to {boundaries[2]/rate:.3f}s.")


if __name__ == "__main__":
    asyncio.run(build())
