"""Build the widescreen SOS storyboard preview from the approved Ava track."""
import json
import re
import subprocess
import textwrap
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[3]
PROJECT = ROOT / "Workspace/qa-shorts"
OUT = PROJECT / "out/sos-preview"
REPORTS = ROOT / "Reports"
FF = ROOT / "Workspace/thu_video_deps/imageio_ffmpeg/binaries/ffmpeg-win-x86_64-v9.0.2.exe"
REFS = Path.home() / "Downloads/360Plus_References"
AUDIO = REPORTS / "360Plus_SOS_Action_Alert_Ava_Voice_Draft.mp3"
VIDEO = REPORTS / "360Plus_SOS_Action_Alert_Ava_Wide_Preview_v1.mp4"
INK = "#13264a"
BLUE = "#2452d9"
RED = "#e23c47"
MUTED = "#465d7b"
W, H = 1920, 1080
FPS = 30
OUT.mkdir(parents=True, exist_ok=True)


def run(*args):
    subprocess.run([str(FF), "-hide_banner", "-loglevel", "error", "-y", *map(str, args)], check=True)


def font(size, bold=False):
    name = "segoeuib.ttf" if bold else "segoeui.ttf"
    return ImageFont.truetype(str(Path.home().drive + "/Windows/Fonts/" + name), size)


def box(draw, coords, color, radius=20, outline=None, width=1):
    draw.rounded_rectangle(coords, radius, fill=color, outline=outline, width=width)


def label(draw, xy, value, size=32, color=INK, bold=False, anchor=None):
    draw.text(xy, value, fill=color, font=font(size, bold), anchor=anchor)


def crop(image, source, rect, target):
    reference = Image.open(REFS / f"Screenshot 2026-12-17 {source}.png").convert("RGB")
    source_image = reference.crop(rect)
    source_image.thumbnail(target[2:], Image.Resampling.LANCZOS)
    image.paste(source_image, target[:2])
    return source_image.size


def laptop(draw):
    box(draw, (225, 209, 1250, 849), "#162441", 29)
    box(draw, (242, 226, 1233, 832), "white", 14)
    box(draw, (165, 847, 1308, 866), "#607592", 9)


def wizard(draw, step):
    label(draw, (276, 251), "New Rule", 34, INK, True)
    for index, name in enumerate(("Details", "Trigger", "Alert", "Recipients")):
        x = 276 + index * 226
        selected = step == index
        box(draw, (x, 314, x + 39, 353), BLUE if selected else "#e2e9f5", 19)
        label(draw, (x + 19, 332), str(index + 1), 22, "white" if selected else INK, True, "mm")
        label(draw, (x + 51, 316), name, 26, INK, selected)


def control(draw, x, y, heading, value, active=False, width=425):
    box(draw, (x, y, x + width, y + 83), "#f9fbff", 12, BLUE if active else "#c7d4e7", 3 if active else 1)
    label(draw, (x + 16, y + 9), heading, 20, MUTED)
    label(draw, (x + 16, y + 37), value, 26, INK, True)


def phone(draw, state):
    box(draw, (507, 206, 822, 840), "#14243e", 42)
    box(draw, (519, 219, 810, 827), RED if state == "countdown" else "#e9f2ed", 32)
    if state == "countdown":
        label(draw, (665, 340), "Contacting emergency", 21, "white", True, "mm")
        label(draw, (665, 370), "services in", 21, "white", True, "mm")
        return
    for i in range(7):
        y = 346 + i * 59
        draw.line((524, y, 804, y - 100), fill="white", width=10)
        draw.line((532 + i * 40, 296, 565 + i * 35, 736), fill="#cbd9d4", width=3)
    box(draw, (530, 250, 799, 292), "white", 12)
    status = {"map": "Search by place or address", "checking": "Checking SOS Status…",
              "initiated": "SOS has been INITIATED"}[state]
    label(draw, (665, 269), status, 18, INK, True, "mm")
    for x, name in ((536, "Check In"), (622, "Timed SOS"), (721, "SOS")):
        box(draw, (x, 723, x + 78, 753), RED if name == "SOS" else "white", 13)
        label(draw, (x + 39, 737), name, 14, "white" if name == "SOS" else INK, True, "mm")
    label(draw, (665, 791), "Map     Collects     Files     More", 15, INK, True, "mm")


TITLES = [
    "From Project to SOS Action Alert", "Open Project Rules", "Details",
    "Choose a Trigger", "Check-in", "Collect", "Note Submitted",
    "Geofence", "Proximity", "Route", "SOS", "Device Specific", "FEMA IPAWS",
    "Configure the SOS Trigger", "Action Alert", "Recipients", "Save and Activate",
    "Send SOS on the Phone", "When the Event Matches", "Activity", "Outlook", "SMS",
]
TRIGGERS = TITLES[4:13]
TRIGGER_DETAIL = [
    ("Registered smartphone", "Send a matching check-in"),
    ("Registered smartphone", "Submit a matching Collect"),
    ("Project → Notes", "Create a new Note in the project"),
    ("Registered smartphone", "Map Elements → Geofence"),
    ("Registered smartphone", "Map Elements → POI"),
    ("Registered smartphone", "Map Elements → Route"),
    ("Registered smartphone", "Send an SOS event"),
    ("Registered smartphone", "Report the configured device event"),
    ("App registration optional", "A matching FEMA IPAWS alert"),
]
STAGES = {
    1: ("manage", "overview", "rules"),
    13: ("devices", "conditions"),
    15: ("search", "channels"),
    16: ("save", "active"),
    17: ("map", "countdown", "checking", "initiated"),
}
STAGE_WEIGHTS = {
    1: (0.34, 0.35, 0.31),
    13: (0.56, 0.44),
    15: (0.50, 0.50),
    16: (0.50, 0.50),
    17: (0.35, 0.28, 0.16, 0.21),
}


def draw_frame(index, stage, path):
    image = Image.new("RGB", (W, H))
    draw = ImageDraw.Draw(image)
    for y in range(H):
        f = y / H
        draw.line((0, y, W, y), fill=(int(231 + 15*f), int(243 - 5*f), 253))
    draw.ellipse((1510, -250, 2100, 340), fill="#dbe6ff")
    draw.ellipse((-200, 770, 345, 1320), fill="#dbf1ee")
    label(draw, (158, 64), "360° PLUS", 25, BLUE, True)
    label(draw, (158, 103), TITLES[index], 59, INK, True)
    draw.line((158, 947, 1762, 947), fill="#cbd9ee", width=4)
    draw.line((158, 947, 158 + round(1604*(index+1)/len(TITLES)), 947), fill=BLUE, width=4)

    if index == 17:
        phone(draw, stage)
        if stage == "countdown":
            # Only the red countdown area is retained from the supplied recording.
            actual = Image.open(OUT / "mobile-countdown.png").convert("RGB")
            actual = actual.crop((300, 935, 910, 1740))
            actual.thumbnail((227, 340))
            image.paste(actual, (665 - actual.width // 2, 404))
        box(draw, (934, 310, 1650, 695), "white", 30, "#d2dcee")
        for n, (name, text) in enumerate(zip(STAGES[17], (
            "Tap SOS on the Map", "Countdown", "Checking SOS Status…", "SOS has been INITIATED",
        ))):
            y = 354 + n*78
            label(draw, (980, y), text, 34, RED if stage == name else MUTED, stage == name)
        image.save(path)
        return

    laptop(draw)
    right = []
    if index == 0 or index == 18:
        for n, (title, detail) in enumerate((
            ("Registered smartphone", "SOS event"),
            ("Active rule", "Device and condition match"),
            ("SOS Action Alert", "Notify configured recipients"),
        )):
            control(draw, 332, 315 + n*151, title, detail, n == 2, 813)
        right = ["Project or Subsite", "SOS → Action Alert"]
    elif index == 1:
        label(draw, (277, 253), {"manage":"Manage", "overview":"Overview", "rules":"Rules"}[stage], 36, INK, True)
        for n, name in enumerate(("Overview", "Devices", "Map Elements", "Notes", "Settings", "Rules")):
            label(draw, (282, 330+n*63), name, 22, BLUE if stage == "rules" and name == "Rules" else MUTED, name in ("Settings", "Rules"))
        if stage == "rules":
            crop(image, "101508", (387, 185, 1903, 258), (486, 320, 730, 65))
            control(draw, 494, 407, "Rule Name", "SOS", width=665)
        elif stage == "overview":
            crop(image, "101444", (387, 183, 1383, 570), (490, 325, 707, 305))
            control(draw, 501, 640, "Project", "Demo Project A", width=665)
        else:
            control(draw, 496, 320, "Spaces → Projects", "Demo Project A", True, 674)
        right = ["Manage → Project or Subsite", "Settings → Rules → +"]
    elif index == 2:
        wizard(draw, 0)
        control(draw, 276, 406, "Name*", "SOS", True, 913)
        control(draw, 276, 526, "Description", "Optional", width=913)
        right = ["Name is required", "Description is optional", "Next"]
    elif 3 <= index <= 12:
        wizard(draw, 1)
        for n, name in enumerate(TRIGGERS):
            x, y = 276+(n%3)*306, 391+(n//3)*86
            on = index == n+4
            box(draw, (x, y, x+278, y+64), "#e7edff" if on else "#f5f8fe", 11, BLUE if on else "#d5dfef", 2)
            label(draw, (x+13, y+14), name, 24, BLUE if on else INK, on)
        if index == 3:
            right = ["Nine trigger options", "Choose what the rule watches"]
        else:
            right = list(TRIGGER_DETAIL[index-4])
    elif index in (13, 14, 15, 16):
        wizard(draw, min(3,index-12))
        if index == 13:
            control(draw, 276, 414, "When These Devices*", "All devices in Demo Project A", stage == "devices", 479)
            control(draw, 775, 414, "Meet These Conditions", "SOS" if stage == "conditions" else "Choose conditions", stage == "conditions", 415)
            if stage == "conditions":
                crop(image, "102153", (970, 553, 1770, 869), (775, 500, 415, 245))
            else:
                label(draw, (294, 534), "Individual Devices", 28, MUTED, True)
            right = ["SOS → Trigger Details", "Choose devices, then condition"]
        elif index == 14:
            crop(image, "102221", (117, 348, 1799, 678), (276, 392, 913, 302))
            right = ["Action Alert", "Collect and Map Live Link", "Review viewing permissions"]
        elif index == 15:
            control(draw, 276, 410, "Mobile Number", "Demo mobile", width=275)
            control(draw, 568, 410, "Email Address", "Demo email", width=275)
            control(draw, 860, 410, "User or AD Group", "Demo Operator", stage == "search", 329)
            control(draw, 276, 536, "Recipients by Security Role", "Choose a role", stage == "channels")
            control(draw, 722, 536, "Security Roles Alerted by", "Email, SMS, Activity & Push", stage == "channels", 467)
            right = ["User, email, or mobile", "Review roles and channels"]
        elif stage == "save":
            crop(image, "102324", (1245, 686, 1800, 746), (470, 630, 685, 83))
            right = ["Save and Activate → Active", "Save but Don’t Activate → Inactive"]
        else:
            label(draw, (277, 382), "Rules", 31, INK, True)
            control(draw, 276, 451, "Rule Name", "SOS", width=450)
            box(draw, (759, 463, 940, 520), "#d9f5e2", 23)
            label(draw, (850, 491), "Active", 27, "#137448", True, "mm")
            right = ["Confirm Active in the Rules list"]
    elif index == 19:
        control(draw, 278, 322, "Rules", "SOS  •  Active", width=525)
        box(draw, (832, 300, 1196, 766), "#f3f7fe", 21)
        label(draw, (857, 333), "Activity", 35, INK, True)
        label(draw, (857, 428), "SOS Action Alert", 28, RED, True)
        label(draw, (857, 480), "Kelly’s Smartphone", 24, MUTED)
        right = ["Open the Activity drawer", "Find SOS Action Alert"]
    elif index == 20:
        label(draw, (278, 262), "Outlook", 34, BLUE, True)
        label(draw, (730, 394), "SOS Action Alert", 49, INK, True, "mm")
        label(draw, (730, 477), "Triggered from Kelly’s Smartphone", 29, MUTED, False, "mm")
        box(draw, (557, 561, 905, 627), RED, 14)
        label(draw, (731, 593), "Open 360° Plus 2", 29, "white", True, "mm")
        right = ["Confirm the subject and device", "Open 360° Plus 2"]
    else:
        label(draw, (278, 253), "Text", 34, BLUE, True)
        for n, item in enumerate(("SOS Action Alert • Kelly’s Smartphone", "Live Link",
                                  "Location • Demo address", "Additional Info")):
            box(draw, (296, 325+n*111, 1170, 403+n*111), "#ebf0f8", 19)
            label(draw, (330, 346+n*111), item, 28, BLUE if n in (1,3) else INK, True)
        right = ["Confirm alert, link and location", "Activity → Email → SMS"]

    y = 300
    for line in right:
        lines = textwrap.wrap(line, width=23)
        height = 65 + 40*len(lines)
        box(draw, (1315, y, 1760, y+height), "white", 20, "#d2dcee")
        for n, part in enumerate(lines):
            label(draw, (1340, y+24+40*n), part, 31, INK, True)
        y += height+19
    image.save(path)


def seconds(value):
    mins, secs = value.split(":")
    return int(mins)*60 + float(secs)


def stamp(time):
    ms = round(time*1000)
    return f"{ms//3600000:02}:{ms//60000%60:02}:{ms//1000%60:02},{ms%1000:03}"


def main():
    script = (PROJECT / "flows/project-subsite-sos-action-alert-script.en.md").read_text(encoding="utf-8-sig")
    rows = [row.split("|")[-2].strip() for row in script.splitlines() if re.match(r"\| [0-3]:", row)]
    assert len(rows) == len(TITLES)
    words = json.loads((PROJECT / "flows/project-subsite-sos-action-alert-ava-words.json").read_text())
    normalize = lambda value: re.findall(r"[a-z0-9]+", value.lower())
    spoken = [row.replace("IPAWS","eye-paws").replace("360 Plus","three sixty plus").replace("FEMA","FEE-muh") for row in rows]
    tokens = [(token, offset, dur) for word, offset, dur in words for token in normalize(word)]
    assert normalize(" ".join(spoken)) == [token for token, _, _ in tokens], "Ava timing does not match the approved script"
    ends = [0]
    cursor = 0
    cue_starts = []
    cues = []
    for row, say in zip(rows, spoken):
        start = tokens[cursor][1]
        cue_starts.append(start)
        for sentence in re.split(r"(?<=[.!?])\s+", row):
            rendered = sentence.replace("IPAWS","eye-paws").replace("360 Plus","three sixty plus").replace("FEMA","FEE-muh")
            count = len(normalize(rendered))
            if not count:
                continue
            offset = 0
            while offset < count:
                count_chunk = min(11, count-offset)
                display_words = sentence.split()
                pos = round(offset*len(display_words)/count)
                limit = round((offset+count_chunk)*len(display_words)/count)
                caption = " ".join(display_words[pos:limit]).replace("S O S","SOS").replace("P O I","POI")
                first = tokens[cursor+offset][1]
                _, last, duration = tokens[cursor+offset+count_chunk-1]
                cues.append((first,last+duration,caption))
                offset += count_chunk
            cursor += count
    ends = [0] + [round(t*FPS) for t in cue_starts[1:]] + [round(179.28*FPS)]
    assert all(a < b for a,b in zip(ends,ends[1:]))
    reference = REFS / "ScreenRecording_12-17-2026 10-24-44_1.mp4"
    run("-ss", "2.0", "-i", reference, "-frames:v", 1, OUT / "mobile-countdown.png")
    segments = []
    for index, (start, end) in enumerate(zip(ends,ends[1:])):
        stages = STAGES.get(index, ("main",))
        weights = STAGE_WEIGHTS.get(index, (1.0,))
        marker = start
        for step, stage in enumerate(stages):
            target = end if step == len(stages)-1 else start+round((end-start)*sum(weights[:step+1]))
            still = OUT / f"{index:02}-{step}.png"
            segment = still.with_suffix(".mp4")
            draw_frame(index, stage, still)
            run("-loop", "1", "-framerate", FPS, "-i", still, "-frames:v", target-marker,
                "-c:v", "libx264", "-crf", "18", "-preset", "ultrafast", "-pix_fmt", "yuv420p", segment)
            segments.append(f"file '{segment.name}'")
            marker = target
    (OUT/"concat.txt").write_text("\n".join(segments)+"\n")
    srt = OUT/"preview.srt"
    srt.write_text("\n".join(
        f"{n+1}\n{stamp(start)} --> {stamp(min(end, cues[n+1][0]) if n+1 < len(cues) else end)}\n"
        + "\n".join(textwrap.wrap(caption, width=54))+"\n"
        for n, (start, end, caption) in enumerate(cues) if caption and end > start
    ), encoding="utf-8")
    subtitles = r"subtitles=preview.srt:force_style='FontName=Segoe UI,FontSize=15,Outline=1,Shadow=0,BorderStyle=3,BackColour=&H90213755,MarginV=23'"
    subprocess.run([str(FF), "-hide_banner", "-loglevel", "error", "-y", "-f", "concat", "-safe", "0",
                    "-i", "concat.txt", "-i", str(AUDIO), "-vf", subtitles, "-map", "0:v", "-map", "1:a",
                    "-c:v", "libx264", "-preset", "veryfast", "-crf", "18", "-c:a", "aac",
                    "-b:a", "128k", "-movflags", "+faststart", str(VIDEO)], cwd=OUT, check=True)
    print(f"{len(rows)} cues, {len(segments)} shots, {ends[-1]} frames, {len(cues)} caption chunks")


if __name__ == "__main__":
    main()
