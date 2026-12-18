"""Ava narration for the Smartphone Overview: one Edge TTS call per cue, word-level timing, per-cue loudness match."""
import asyncio, json, re, subprocess, sys, wave
from pathlib import Path
import numpy as np

ROOT = Path(__file__).resolve().parents[1]
DEPS = ROOT.parent / "thu_video_deps"
sys.path.insert(0, str(DEPS))
import edge_tts

CLIP = sys.argv[1] if len(sys.argv) > 1 else "smartphone-overview"
SRC = ROOT / "src/clips" / CLIP
AUDIO = ROOT / "public" / CLIP
OUT = ROOT / "out"
FPS = 30
FFMPEG = str(DEPS / "imageio_ffmpeg/binaries/ffmpeg-win-x86_64-v9.0.2.exe")
TARGET_DB = -20.0  # voiced RMS target per cue

SPOKEN = [(re.compile(r"\bPNG\b"), "P N G"), (re.compile(r"\bJPEG\b"), "jay peg"),(re.compile(r"360° Plus"), "three sixty plus"), (re.compile(r"\bSOS\b"), "S O S"), (re.compile(r"\bIPAWS\b"), "eye paws"),
          (re.compile(r"\bPOI\b"), "P O I")]


GROUPS = ("Demo Park", "south along Fifth Avenue", "Central Park", "At East Sixtieth Street")

def tokens(text):
    """Display words with the spoken substitute of each ("360° Plus" stays one display word)."""
    prot = text.replace("360\u00b0 Plus", "360\u00b0@@Plus")
    for group in GROUPS:
        prot = prot.replace(group, group.replace(" ", "@@"))
    out = []
    for w in prot.split():
        disp = w.replace("@@", " ")
        sp = disp
        for rx, rep in SPOKEN:
            sp = rx.sub(rep, sp)
        out.append((disp, sp))
    return out


def spoken_text(toks):
    return " ".join(sp for _, sp in toks)


async def tts(text, voice, rate, path):
    last = None
    for attempt in range(5):
        try:
            events = []
            audio = bytearray()
            async for ch in edge_tts.Communicate(text, voice, rate=rate, boundary="WordBoundary").stream():
                if ch["type"] == "audio":
                    audio += ch["data"]
                elif ch["type"] == "WordBoundary":
                    events.append((ch["offset"] / 1e7, ch["duration"] / 1e7, ch["text"]))
            path.write_bytes(bytes(audio))
            return events
        except Exception as e:  # network / rate limit
            last = e
            await asyncio.sleep(2 ** attempt)
    raise last


def decode(path):
    pcm = subprocess.check_output([FFMPEG, "-v", "error", "-i", str(path), "-ac", "1", "-ar", "24000", "-f", "s16le", "-"])
    return np.frombuffer(pcm, dtype=np.int16).astype(np.float64) / 32768


def voiced_db(x):
    fr = 480
    n = len(x) // fr
    r = np.sqrt((x[: n * fr].reshape(n, fr) ** 2).mean(axis=1))
    db = 20 * np.log10(np.maximum(r, 1e-9))
    v = r[db > -45]
    return 20 * np.log10(np.sqrt((v ** 2).mean())) if len(v) else -30.0


def normalise(raw, out):
    x = decode(raw)
    gain = TARGET_DB - voiced_db(x)
    subprocess.check_call([FFMPEG, "-v", "error", "-y", "-i", str(raw), "-af", f"volume={gain:.2f}dB,alimiter=limit=0.89", "-ac", "1", "-ar", "44100", "-b:a", "160k", str(out)])
    y = decode(out)
    return len(y), gain, voiced_db(y), float(np.abs(y).max())


async def main():
    script = json.loads((SRC / "script.en.json").read_text(encoding="utf-8"))
    AUDIO.mkdir(parents=True, exist_ok=True)
    (AUDIO / "raw").mkdir(exist_ok=True)
    jobs = []
    for si, sc in enumerate(script["scenes"]):
        for ci, cue in enumerate(sc["cues"]):
            jobs.append((si, ci, cue))
    sem = asyncio.Semaphore(3)
    cache_path = AUDIO / "raw" / "cache.json"
    cache = json.loads(cache_path.read_text(encoding="utf-8")) if cache_path.exists() else {}

    # Preserve unchanged takes even when new lines shift the cue numbers.
    takes = {v["key"]:(v["events"],(AUDIO/"raw"/(n+".mp3")).read_bytes()) for n,v in cache.items() if (AUDIO/"raw"/(n+".mp3")).exists()}
    async def one(si, ci, cue):
        toks = tokens(cue["text"])
        st = spoken_text(toks)
        name = f"c{si:02d}-{ci:02d}"
        raw = AUDIO / "raw" / f"{name}.mp3"
        key = f'{script["voice"]}|{script["rate"]}|{st}'
        if key in takes:
            events, content = takes[key]
            raw.write_bytes(content)
            cache[name] = {"key": key, "events": events}
        else:
            async with sem:
                events = await tts(st, script["voice"], script["rate"], raw)
            cache[name] = {"key": key, "events": events}
        return name, raw, toks, events

    res = await asyncio.gather(*(one(*j) for j in jobs))
    cache_path.write_text(json.dumps(cache), encoding="utf-8")
    by_name = {r[0]: r for r in res}

    t = 0.0
    scenes, items, caps = [], [], []
    for si, sc in enumerate(script["scenes"]):
        s0 = t
        t += sc.get("pre", 0.35) if si == 0 else sc.get("pre", 0.0)
        cues = []
        for ci, cue in enumerate(sc["cues"]):
            name, raw, toks, events = by_name[f"c{si:02d}-{ci:02d}"]
            out = AUDIO / f"{name}.mp3"
            n, gain, vdb, peak = normalise(raw, out)
            dur = n / 24000 if False else None
            pcm = decode(out)  # 24 kHz
            dur = len(pcm) / 24000
            if ci > 0:
                t += cue.get("pre", 0.35)
            exp = sum(1 if sp.startswith(GROUPS) else len(sp.split()) for _, sp in toks)
            words = []
            if len(events) == exp:
                k = 0
                for disp, sp in toks:
                    m = 1 if sp.startswith(GROUPS) else len(sp.split())
                    a, b = events[k], events[k + m - 1]
                    words.append({"w": disp, "s": t + a[0], "e": t + b[0] + b[1]})
                    k += m
            else:
                print(f"!! {name}: {len(events)} events vs {exp} expected; proportional fallback")
                tot = sum(len(d) for d, _ in toks)
                acc = 0
                for disp, _ in toks:
                    words.append({"w": disp, "s": t + dur * acc / tot, "e": t + dur * (acc + len(disp)) / tot})
                    acc += len(disp)
            sent = 0
            for w in words:
                w["sent"] = sent
                if re.search(r"[.!?]$", w["w"]):
                    sent += 1
            c = {"start": round(t * FPS), "dur": round(dur * FPS) + 1, "file": out.name, "text": cue["text"],
                 "words": [{"w": w["w"], "s": round(w["s"] * FPS), "e": round(w["e"] * FPS), "sent": w["sent"]} for w in words]}
            cues.append(c)
            items.append({"start": c["start"], "dur": c["dur"], "file": c["file"]})
            print(f"{name} t={t:6.2f} dur={dur:5.2f} gain={gain:+5.1f}dB voiced={vdb:5.1f} peak={peak:4.2f}")
            t += dur
        t += sc.get("post", 0.5)
        scenes.append({"id": sc["id"], "title": sc["title"], "start": round(s0 * FPS), "end": round(t * FPS), "cues": cues})
    total = round(t * FPS)

    # caption chunks
    chunks = []
    for sc in scenes:
        for c in sc["cues"]:
            cur, sent_words = [], []
            for w in c["words"]:
                sent_words.append(w)
                if re.search(r"[.!?]$", w["w"]):
                    sentences = sent_words
                    sent_words = []
                    cur.extend(split_sentence(sentences))
            if sent_words:
                cur.extend(split_sentence(sent_words))
            chunks.extend(cur)
    for i, ch in enumerate(chunks):
        nxt = chunks[i + 1]["s"] if i + 1 < len(chunks) else total
        ch["from"] = max(0, ch["s"] - 3)
        ch["to"] = min(nxt - 1, ch["e"] + 8) if nxt - ch["e"] > 14 else nxt - 1
    (SRC / "timing.json").write_text(json.dumps({"fps": FPS, "total": total, "scenes": scenes, "items": items, "captions": chunks}, indent=1, ensure_ascii=False), encoding="utf-8")

    def stamp(fr):
        ms = round(fr * 1000 / FPS)
        return f"{ms // 3600000:02d}:{ms // 60000 % 60:02d}:{ms // 1000 % 60:02d},{ms % 1000:03d}"
    srt = "\n\n".join(f"{i}\n{stamp(c['from'])} --> {stamp(c['to'])}\n{' '.join(w['w'] for w in c['words'])}" for i, c in enumerate(chunks, 1))
    OUT.mkdir(exist_ok=True)
    (OUT / f"{CLIP}.en.srt").write_text(srt + "\n", encoding="utf-8")
    print("total frames", total, "=", round(total / FPS, 2), "s; chunks", len(chunks))


def split_sentence(ws, limit=50):
    """Split one sentence into caption chunks of <= `limit` characters, preferring comma/clause breaks."""
    text_len = lambda a: sum(len(w["w"]) + 1 for w in a) - 1
    if text_len(ws) <= limit + 6:
        return [mk(ws)]
    # best break: after a comma word near the middle, else balanced halves
    best, score = None, 1e9
    for i in range(2, len(ws) - 1):
        a, b = ws[:i], ws[i:]
        sc = abs(text_len(a) - text_len(b)) - (14 if ws[i - 1]["w"].endswith(",") else 0)
        if sc < score:
            best, score = i, sc
    a, b = ws[:best], ws[best:]
    out = []
    for part in (a, b):
        out.extend([mk(part)] if text_len(part) <= limit + 6 else split_sentence(part, limit))
    return out


def mk(ws):
    return {"s": ws[0]["s"], "e": ws[-1]["e"], "words": [{"w": w["w"], "s": w["s"], "e": w["e"]} for w in ws]}


asyncio.run(main())
