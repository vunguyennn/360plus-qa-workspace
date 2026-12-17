"""Build the widescreen SOS storyboard preview from the approved Ava track."""
import json
import re
import subprocess
import textwrap
import wave
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[3]
PROJECT = ROOT / "Workspace/qa-shorts"
OUT = PROJECT / "out/sos-preview-v5"
REPORTS = ROOT / "Reports"
FF = ROOT / "Workspace/thu_video_deps/imageio_ffmpeg/binaries/ffmpeg-win-x86_64-v9.0.2.exe"
REFS = Path.home() / "Downloads/360Plus_References"
ORIGINAL_AUDIO = REPORTS / "360Plus_SOS_Action_Alert_Ava_Voice_Draft.mp3"
VIDEO = REPORTS / "360Plus_SOS_Action_Alert_Ava_Wide_Preview_v5.mp4"
END_FRAMES = 100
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


def new_york_map(image, bounds):
    """Manhattan schematic based on the NYC Planning base map."""
    x, y, w, h = bounds
    map_image = Image.new("RGB", (w, h), "#abd8ef")
    draw = ImageDraw.Draw(map_image)

    def point(u, v):
        return (round(u*w), round(v*h))

    def land(points, color):
        draw.polygon([point(u,v) for u,v in points], fill=color)

    land([(0,0),(.20,0),(.22,.21),(.15,.60),(0,.84)], "#e8e7db")
    land([(.72,0),(1,0),(1,1),(.39,1),(.43,.82),(.58,.63),(.69,.45),(.66,.25)], "#eee9db")
    island = [(.33,.94),(.25,.80),(.31,.64),(.35,.52),(.44,.32),(.47,.17),
              (.61,0),(.70,0),(.61,.22),(.58,.35),(.53,.50),(.48,.70),(.40,.84)]
    mask = Image.new("1", (w,h))
    ImageDraw.Draw(mask).polygon([point(u,v) for u,v in island], fill=1)
    streets = Image.new("RGB", (w,h), "#f2eee1")
    grid = ImageDraw.Draw(streets)
    for i in range(-8,16):
        grid.line([point(i*.055,.99),point(i*.055+.49,0)], fill="white", width=max(2,w//95))
    for i in range(-6,25):
        grid.line([point(0,i*.05),point(1,i*.05+.23)], fill="#ffffff", width=max(1,w//135))
    grid.polygon([point(.49,.31),point(.57,.335),point(.49,.515),point(.415,.488)], fill="#a9d6a0")
    map_image.paste(streets,(0,0),mask)
    size=max(10,min(w//17,h//11,23))
    label(draw, point(.25,.58), "Hudson", size, "#385e79", True, "mm")
    label(draw, point(.70,.57), "East River", size, "#385e79", True, "mm")
    label(draw, point(.49,.40), "Central Park", size, "#28563a", True, "mm")
    label(draw, point(.83,.79), "Brooklyn", size, MUTED, True, "mm")
    label(draw, point(.42,.69), "Midtown", size, INK, True, "mm")
    image.paste(map_image,(x,y))


def phone(image, draw, state):
    box(draw, (507, 206, 822, 840), "#14243e", 42)
    counting = state.startswith("countdown")
    box(draw, (519, 219, 810, 827), RED if counting else "#e9f2ed", 32)
    if counting:
        label(draw, (665, 340), "Contacting emergency", 21, "white", True, "mm")
        label(draw, (665, 370), "services in", 21, "white", True, "mm")
        number = state[-1]
        draw.ellipse((575,432,755,612), fill="#f7a8ac")
        draw.ellipse((596,453,734,591), fill="#fff3f3")
        label(draw,(665,518),number,83,RED,True,"mm")
        box(draw,(604,712,727,750),RED,10,"white",2)
        label(draw,(665,731),"CANCEL SOS",16,"white",True,"mm")
        return
    new_york_map(image,(526,292,278,427))
    box(draw, (530, 250, 799, 292), "white", 12)
    status = {"map": "New York City, NY", "checking": "Checking SOS Status…",
              "initiated": "SOS has been INITIATED"}[state]
    label(draw, (665, 269), status, 18, INK, True, "mm")
    for x, name in ((536, "Check In"), (622, "Timed SOS"), (721, "SOS")):
        box(draw, (x, 723, x + 78, 753), RED if name == "SOS" else "white", 13)
        label(draw, (x + 39, 737), name, 14, "white" if name == "SOS" else INK, True, "mm")
    draw.ellipse((636,561,661,586),fill=BLUE,outline="white",width=3)
    label(draw, (665, 791), "Map     Collects     Files     More", 15, INK, True, "mm")


def icon(draw, name, x, y, size=64, color=BLUE):
    """Open-line symbols for the device, event, and delivery channels."""
    k = size / 64
    def p(a,b):
        return (round(x+a*k),round(y+b*k))
    def line(*points):
        draw.line([p(*point) for point in points],fill=color,width=max(3,round(4*k)),joint="curve")
    def ellipse(a,b,c,d):
        draw.ellipse((*p(a,b),*p(c,d)),outline=color,width=max(3,round(4*k)))
    if name == "phone":
        draw.rounded_rectangle((*p(-16,-28),*p(16,28)),radius=round(6*k),outline=color,width=max(3,round(4*k)))
        line((-5,20),(5,20))
    elif name == "mail":
        line((-27,-18),(27,-18),(27,18),(-27,18),(-27,-18),(0,3),(27,-18))
    elif name == "text":
        line((-26,-18),(26,-18),(26,15),(-10,15),(-22,26),(-22,15),(-26,15),(-26,-18))
        line((-15,-4),(14,-4))
        line((-15,5),(8,5))
    elif name == "pin":
        ellipse(-13,-23,13,3)
        line((-12,-2),(0,24),(12,-2))
        ellipse(-4,-14,4,-6)
    elif name == "alert":
        line((-27,22),(0,-26),(27,22),(-27,22))
        line((0,-9),(0,7))
        ellipse(-1,14,1,16)
    elif name == "note":
        line((-19,-25),(13,-25),(21,-17),(21,25),(-19,25),(-19,-25))
        line((-9,-9),(11,-9))
        line((-9,2),(11,2))
        line((-9,13),(6,13))
    elif name == "check":
        ellipse(-27,-27,27,27)
        line((-14,1),(-4,12),(16,-12))
    else:
        for yy in (-16,0,16):
            ellipse(-23,yy-2,-19,yy+2)
            line((-10,yy),(24,yy))


def open_visual(draw, index):
    """Use an unframed visual cue beside the actual wizard or result screen."""
    if 4 <= index <= 12:
        symbol = {6:"note",7:"pin",8:"pin",9:"pin",10:"alert",12:"alert"}.get(index,"phone")
        icon(draw,symbol,1510,480,137,RED if index==10 else BLUE)
        if index in (7,8,9):
            icon(draw,"phone",1510,645,72)
        line = TRIGGER_DETAIL[index-4][0]
        label(draw,(1510,744),line,25,MUTED,True,"mm")
    elif index == 14:
        icon(draw,"note",1390,477,88)
        icon(draw,"alert",1645,477,91,RED)
        label(draw,(1390,566),"Info Alert",27,INK,True,"mm")
        label(draw,(1645,566),"Action Alert",27,INK,True,"mm")
    elif index == 18:
        for y,name,text in ((360,"list","Activity"),(525,"mail","Email"),(690,"text","SMS")):
            icon(draw,name,1420,y,72)
            label(draw,(1510,y),text,32,INK,True,"lm")
    elif index in (19,20,21):
        icon(draw,("list","mail","text")[index-19],1510,520,145)
    elif index in (0,1,2,3,13,15,16):
        name = {0:"phone",1:"list",2:"note",3:"pin",13:"phone",15:"mail",16:"check"}[index]
        icon(draw,name,1510,510,126)


TITLES = [
    "From Project to SOS Action Alert", "Open Project Rules", "Details",
    "Choose a Trigger", "Check-in", "Collect", "Note Submitted",
    "Geofence", "Proximity", "Route", "SOS", "Device Specific", "FEMA IPAWS",
    "Configure the SOS Trigger", "Choose the Alert Type", "Recipients", "Save and Activate",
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
    14: ("types", "alert-settings"),
    15: ("search", "channels"),
    16: ("save", "active"),
    17: ("map", "countdown-3", "countdown-2", "countdown-1", "checking", "initiated"),
    18: ("match", "send"),
}
STAGE_WEIGHTS = {
    1: (0.34, 0.35, 0.31),
    13: (0.56, 0.44),
    14: (0.58, 0.42),
    15: (0.50, 0.50),
    16: (0.50, 0.50),
    17: (0.32, 0.10, 0.10, 0.10, 0.15, 0.23),
    18: (0.48, 0.52),
}


def draw_frame(index, stage, path):
    image = Image.new("RGB", (W, H))
    draw = ImageDraw.Draw(image)
    for y in range(H):
        f = y / H
        draw.line((0, y, W, y), fill=(int(231 + 15*f), int(243 - 5*f), 253))
    draw.ellipse((1510, -250, 2100, 340), fill="#dbe6ff")
    draw.ellipse((-200, 770, 345, 1320), fill="#dbf1ee")
    if stage in ("hook", "end"):
        label(draw, (960, 230), "360° PLUS", 36, BLUE, True, "mm")
        label(draw, (960, 389), "SOS Action Alert", 115, INK, True, "mm")
        if stage == "end":
            draw.line((565,620,1355,620),fill="#8eb0ef",width=4)
            for x, name, mark in ((480, "Activate Rule","check"), (960, "Send SOS","alert"), (1440, "Confirm Alert","mail")):
                draw.ellipse((x-76,544,x+76,696),fill="#edf3fc")
                icon(draw,mark,x,620,93,RED if mark=="alert" else BLUE)
                label(draw, (x, 766), name, 34, INK, True, "mm")
        else:
            for x,mark in ((650,"phone"),(960,"alert"),(1270,"mail")):
                icon(draw,mark,x,630,115,RED if mark=="alert" else BLUE)
            draw.line((737,630,873,630),fill="#8eb0ef",width=4)
            draw.line((1047,630,1183,630),fill="#8eb0ef",width=4)
        image.save(path)
        return
    label(draw, (158, 64), "360° PLUS", 25, BLUE, True)
    label(draw, (158, 103), TITLES[index], 59, INK, True)
    draw.line((158, 947, 1762, 947), fill="#cbd9ee", width=4)
    draw.line((158, 947, 158 + round(1604*(index+1)/len(TITLES)), 947), fill=BLUE, width=4)

    if index == 17:
        phone(image, draw, stage)
        key = "countdown" if stage.startswith("countdown") else stage
        name, mark = {
            "map": ("New York City, NY","pin"),
            "countdown": ("SOS countdown","alert"),
            "checking": ("Checking SOS Status…","phone"),
            "initiated": ("SOS initiated","check"),
        }[key]
        icon(draw,mark,1275,470,168,RED if key=="countdown" else BLUE)
        label(draw,(1275,649),name,47,INK,True,"mm")
        image.save(path)
        return

    laptop(draw)
    if index == 18:
        if stage == "match":
            control(draw, 332, 336, "Incoming event", "SOS • Kelly’s Smartphone", True, 813)
            control(draw, 332, 519, "Active rule", "Device and condition match", True, 813)
        else:
            control(draw, 332, 336, "Alert Type selected in Step 3", "Action Alert", True, 813)
            control(draw, 332, 519, "Send alert", "Activity, email and SMS", True, 813)
    elif index == 0:
        for n, (title, detail) in enumerate((
            ("Registered smartphone", "SOS event"),
            ("Active rule", "Device and condition match"),
            ("SOS Action Alert", "Notify configured recipients"),
        )):
            control(draw, 332, 315 + n*151, title, detail, n == 2, 813)
    elif index == 1:
        label(draw, (277, 253), {"manage":"Manage", "overview":"Overview", "rules":"Rules"}[stage], 36, INK, True)
        for n, name in enumerate(("Overview", "Devices", "Map Elements", "Notes", "Settings", "Rules")):
            label(draw, (282, 330+n*63), name, 22, BLUE if stage == "rules" and name == "Rules" else MUTED, name in ("Settings", "Rules"))
        if stage == "rules":
            crop(image, "101508", (387, 185, 1903, 258), (486, 320, 730, 65))
            control(draw, 494, 407, "Rule Name", "SOS", width=665)
        elif stage == "overview":
            crop(image, "101444", (387, 183, 1383, 570), (490, 325, 707, 305))
            label(draw, (501, 625), "Live Map • New York City", 23, INK, True)
            new_york_map(image,(501,660,668,153))
        else:
            control(draw, 496, 320, "Spaces → Projects", "Demo Project A", True, 674)
    elif index == 2:
        wizard(draw, 0)
        control(draw, 276, 406, "Name*", "SOS", True, 913)
        control(draw, 276, 526, "Description", "Optional", width=913)
    elif 3 <= index <= 12:
        wizard(draw, 1)
        label(draw, (277, 393), "Choose a trigger, then further define it with the options below.", 21, MUTED)
        positions = (278, 365, 450, 588, 687, 788, 861, 922, 1060)
        for n, name in enumerate(TRIGGERS):
            x, y = positions[n], 473
            on = index == n+4
            draw.ellipse((x, y+4, x+15, y+19), outline=BLUE if on else MUTED, width=2)
            if on:
                draw.ellipse((x+4, y+8, x+11, y+15), fill=BLUE)
            label(draw, (x+21, y), name, 15, BLUE if on else INK, on)
        if index != 3:
            _, detail = TRIGGER_DETAIL[index-4]
            label(draw, (300, 574), TITLES[index], 43, BLUE, True)
            label(draw, (300, 650), detail, 31, INK)
            if index in (7,8,9):
                new_york_map(image,(780,562,389,174))
                label(draw, (315, 704), "New York City, NY", 23, MUTED, True)
            if index == 7:
                boundary = [(810,630),(879,582),(1010,591),(1101,648),(1042,720),(870,720),(810,630)]
                draw.polygon(boundary, fill="#dceafb")
                draw.line(boundary, fill=BLUE, width=5, joint="curve")
                draw.ellipse((955, 650, 980, 675), fill=RED, outline="white", width=4)
            elif index == 8:
                draw.ellipse((873,580,1043,739), outline=BLUE, width=5)
                draw.line((956,659,1087,631), fill=BLUE, width=4)
                draw.ellipse((943,646,969,672), fill=BLUE, outline="white", width=4)
                draw.ellipse((1075,619,1099,643), fill=RED, outline="white", width=4)
            elif index == 9:
                path_points = [(811,713),(880,666),(951,688),(1017,604),(1102,621)]
                draw.line(path_points, fill=BLUE, width=9, joint="curve")
                for x, y in (path_points[0], path_points[-1]):
                    draw.ellipse((x-12,y-12,x+12,y+12), fill=BLUE, outline="white", width=4)
                draw.ellipse((940,675,966,701), fill=RED, outline="white", width=4)
    elif index in (13, 14, 15, 16):
        wizard(draw, min(3,index-12))
        if index == 13:
            control(draw, 276, 414, "When These Devices*", "Kelly’s Smartphone", stage == "devices", 479)
            control(draw, 775, 414, "Meet These Conditions", "SOS" if stage == "conditions" else "Choose conditions", stage == "conditions", 415)
            if stage == "conditions":
                crop(image, "102153", (970, 553, 1770, 869), (775, 500, 415, 245))
            else:
                box(draw, (276, 505, 755, 716), "white", 12, "#c7d4e7")
                draw.rectangle((299,528,316,545), outline=MUTED, width=2)
                label(draw, (329, 520), "All devices in Demo Project A", 23, MUTED)
                label(draw, (297, 570), "Individual Devices", 25, INK, True)
                box(draw, (284, 615, 747, 687), "#e9efff", 10)
                box(draw, (298, 644, 318, 664), BLUE, 3)
                draw.line(((302,654),(307,659),(315,649)), fill="white", width=2)
                label(draw, (329, 635), "Kelly’s Smartphone", 27, BLUE, True)
        elif index == 14:
            if stage == "types":
                control(draw, 276, 408, "Alert Type*", "Choose an alert type", True, 913)
                label(draw,(308,530),"Info Alert",29,INK)
                draw.line((300,579,1165,579),fill="#d2dcee",width=2)
                label(draw,(308,601),"Action Alert",29,BLUE,True)
            else:
                crop(image, "102221", (117, 348, 1799, 678), (276, 392, 913, 302))
        elif index == 15:
            control(draw, 276, 410, "Mobile Number", "Demo mobile", width=275)
            control(draw, 568, 410, "Email Address", "Demo email", width=275)
            control(draw, 860, 410, "User or AD Group", "Demo Operator", stage == "search", 329)
            control(draw, 276, 536, "Recipients by Security Role", "Choose a role", stage == "channels")
            control(draw, 722, 536, "Security Roles Alerted by", "Email, SMS, Activity & Push", stage == "channels", 467)
        elif stage == "save":
            crop(image, "102324", (1245, 686, 1800, 746), (470, 630, 685, 83))
        else:
            label(draw, (277, 382), "Rules", 31, INK, True)
            control(draw, 276, 451, "Rule Name", "SOS", width=450)
            box(draw, (759, 463, 940, 520), "#d9f5e2", 23)
            label(draw, (850, 491), "Active", 27, "#137448", True, "mm")
    elif index == 19:
        control(draw, 278, 322, "Rules", "SOS  •  Active", width=525)
        box(draw, (832, 300, 1196, 766), "#f3f7fe", 21)
        label(draw, (857, 333), "Activity", 35, INK, True)
        label(draw, (857, 428), "SOS Action Alert", 28, RED, True)
        label(draw, (857, 480), "Kelly’s Smartphone", 24, MUTED)
    elif index == 20:
        label(draw, (278, 262), "Outlook", 34, BLUE, True)
        label(draw, (730, 394), "SOS Action Alert", 49, INK, True, "mm")
        label(draw, (730, 477), "Triggered from Kelly’s Smartphone", 29, MUTED, False, "mm")
        box(draw, (557, 561, 905, 627), RED, 14)
        label(draw, (731, 593), "Open 360° Plus 2", 29, "white", True, "mm")
    else:
        label(draw, (278, 253), "Text", 34, BLUE, True)
        for n, item in enumerate(("SOS Action Alert • Kelly’s Smartphone", "Live Link",
                                  "Location • New York City, NY", "Additional Info")):
            box(draw, (296, 325+n*111, 1170, 403+n*111), "#ebf0f8", 19)
            label(draw, (330, 346+n*111), item, 28, BLUE if n in (1,3) else INK, True)

    open_visual(draw,index)
    image.save(path)


def seconds(value):
    mins, secs = value.split(":")
    return int(mins)*60 + float(secs)


def stamp(time):
    ms = round(time*1000)
    return f"{ms//3600000:02}:{ms//60000%60:02}:{ms//1000%60:02},{ms%1000:03}"


def mix_audio(ends, interactions, audio):
    """Mix the playbook music bed and stock UI cues under the approved voice."""
    public = PROJECT / "public"
    duration = (ends[-1] + END_FRAMES) / FPS
    chapters = {0, 1, 2, 3, 14, 15, 16, 17, 19}
    events = {
        "chime": [(frame / FPS, .40) for index, frame in enumerate(ends[:-1]) if index in chapters],
        "swipe": [(frame / FPS, .28) for index, frame in enumerate(ends[:-1]) if index not in chapters],
        "pop": [(frame / FPS + .22, .20) for frame in ends[4:13]],
        "click": [(frame / FPS, .32) for frame in interactions],
        "ding": [(ends[-1] / FPS, .35)],
    }
    graph = [
        f"[0:a]aresample=48000,apad,atrim=duration={duration},asplit[voice][key]",
        f"[1:a]aresample=48000,atrim=duration={duration},volume=0.7,"
        f"afade=t=in:d=0.25,afade=t=out:st={duration-.8}:d=0.8[bed]",
        "[bed][key]sidechaincompress=threshold=0.035:ratio=6:attack=25:release=200[ducked]",
    ]
    tracks = ["[voice]", "[ducked]"]
    inputs = []
    for number, (effect, timings) in enumerate(events.items(), 2):
        inputs.extend(("-i", public / "sfx" / f"{effect}.mp3"))
        labels = [f"s{number}_{index}" for index in range(len(timings))]
        if len(labels) > 1:
            graph.append(f"[{number}:a]asplit={len(labels)}" + "".join(f"[{label}]" for label in labels))
        for label, (time, gain) in zip(labels, timings):
            source = f"[{label}]" if len(labels) > 1 else f"[{number}:a]"
            graph.append(f"{source}aresample=48000,volume={gain},adelay={round(time*1000)}:all=1[{label}out]")
            tracks.append(f"[{label}out]")
    graph.append("".join(tracks) + f"amix=inputs={len(tracks)}:duration=first:normalize=0,alimiter=limit=.92:level=0:latency=1[mix]")
    path = OUT / "mix.wav"
    run("-i", audio, "-stream_loop", "-1", "-i", public / "music.mp3", *inputs,
        "-filter_complex", ";".join(graph), "-map", "[mix]", "-ac", 2, "-c:a", "pcm_s16le", path)
    return path


def splice_narration(words):
    """Replace just the three revised cues in the approved Ava recording."""
    original_tokens = [word.lower().strip(".,") for word, _, _ in words]
    rate = 24000

    def decode(path):
        return subprocess.check_output([str(FF), "-v", "error", "-i", str(path),
                                        "-f", "s16le", "-ar", str(rate), "-ac", "1", "-"])

    original = decode(ORIGINAL_AUDIO)
    gap = bytes(round(.15*rate)*2)
    cues = [
        ("Device_Scope", "device-cue", "for this walkthrough select", "set alert type to"),
        ("Alert_Type", "alert_type", "set alert type to", "in recipients find"),
        ("Matching_Event", "matching_event", "when an in-scope device", "on the web open"),
    ]
    # Adjacent revised cues share an identical cut on the original track.
    chunks = []
    merged = []
    word_cursor = sample_cursor = 0
    delta = 0
    for audio_name, timing_name, start_phrase, end_phrase in cues:
        def anchor(phrase, from_index):
            parts = phrase.split()
            return next(i for i in range(from_index,len(words)) if original_tokens[i:i+len(parts)] == parts)

        start_index = anchor(start_phrase, word_cursor)
        end_index = anchor(end_phrase, start_index+1)
        before = round((words[start_index][1] - .05)*rate)
        after = round((words[end_index][1] - .05)*rate)
        replacement = decode(REPORTS / f"360Plus_SOS_Action_Alert_Ava_{audio_name}.mp3") + gap
        timing = PROJECT / "flows" / f"project-subsite-sos-action-alert-{timing_name}-words.json"
        new_words = json.loads(timing.read_text())
        chunks.extend((original[sample_cursor*2:before*2],replacement))
        merged.extend([word,offset+delta,duration] for word,offset,duration in words[word_cursor:start_index])
        merged.extend([word,offset+before/rate+delta,duration] for word,offset,duration in new_words)
        delta += (len(replacement)//2 - (after-before))/rate
        word_cursor, sample_cursor = end_index, after
    chunks.append(original[sample_cursor*2:])
    merged.extend([word,offset+delta,duration] for word,offset,duration in words[word_cursor:])
    revised = OUT / "narration.wav"
    with wave.open(str(revised), "wb") as audio:
        audio.setparams((1, 2, rate, 0, "NONE", "not compressed"))
        audio.writeframes(b"".join(chunks))
    return merged, revised, len(original)/2/rate + delta


POINTER_TARGETS = {
    (1, 0): (505, 366), (1, 1): (360, 344), (1, 2): (1157, 344), (2, 0): (444, 459),
    (13, 0): (605, 653), (13, 1): (804, 578), (14, 0): (491, 426), (14, 1): (338, 419),
    (15, 0): (1009, 469), (15, 1): (601, 588),
    (16, 0): (1102, 660), (16, 1): (850, 490), (17, 0): (761, 737),
    (19, 0): (917, 440), (20, 0): (740, 600), (21, 0): (402, 567),
}


def write_pointer_track(events, motion):
    def ass_time(value):
        centis = round(value*100)
        return f"{centis//360000}:{centis//6000%60:02}:{centis//100%60:02}.{centis%100:02}"

    lines = [
        "[Script Info]", "ScriptType: v4.00+", "PlayResX: 1920", "PlayResY: 1080",
        "[V4+ Styles]",
        "Format: Name,Fontname,Fontsize,PrimaryColour,SecondaryColour,OutlineColour,BackColour,Bold,Italic,Underline,StrikeOut,ScaleX,ScaleY,Spacing,Angle,BorderStyle,Outline,Shadow,Alignment,MarginL,MarginR,MarginV,Encoding",
        "Style: Pointer,Segoe UI Symbol,40,&H00FFFFFF,&H00FFFFFF,&H00D95224,&H00000000,-1,0,0,0,100,100,0,0,1,3,0,5,0,0,0,1",
        "Style: Pulse,Segoe UI Symbol,30,&H00FFFFFF,&H00FFFFFF,&H00D95224,&H00000000,-1,0,0,0,100,100,0,0,1,6,0,5,0,0,0,1",
        "[Events]", "Format: Layer,Start,End,Style,Name,MarginL,MarginR,MarginV,Effect,Text",
    ]
    for frame, (x, y) in events:
        t = frame/FPS + .10
        pointer = "{\\move(%d,%d,%d,%d,0,480)\\fad(60,220)}➤" % (x+115,y+85,x+16,y+12)
        ring = "{\\pos(%d,%d)\\t(0,440,\\fscx188\\fscy188)\\fad(45,280)}◎" % (x,y)
        lines.append(f"Dialogue: 0,{ass_time(t)},{ass_time(t+.98)},Pointer,,0,0,0,,{pointer}")
        lines.append(f"Dialogue: 0,{ass_time(t+.47)},{ass_time(t+.94)},Pointer,,0,0,0,,{ring}")
    for start, end, source, target in motion:
        x, y = source
        target_x, target_y = target
        for frame in range(start+9, end-23, 42):
            t = frame/FPS
            dot = "{\\move(%d,%d,%d,%d,0,620)\\fad(100,150)}●" % (x,y,target_x,target_y)
            pulse = "{\\pos(%d,%d)\\t(0,420,\\fscx220\\fscy220)\\fad(30,250)}○" % (target_x,target_y)
            lines.append(f"Dialogue: 0,{ass_time(t)},{ass_time(t+.67)},Pulse,,0,0,0,,{dot}")
            lines.append(f"Dialogue: 0,{ass_time(t+.59)},{ass_time(t+.99)},Pulse,,0,0,0,,{pulse}")
    (OUT/"pointer.ass").write_text("\n".join(lines)+"\n", encoding="utf-8")


def main():
    script = (PROJECT / "flows/project-subsite-sos-action-alert-script.en.md").read_text(encoding="utf-8-sig")
    rows = [row.split("|")[-2].strip() for row in script.splitlines() if re.match(r"\| [0-3]:", row)]
    assert len(rows) == len(TITLES)
    original_words = json.loads((PROJECT / "flows/project-subsite-sos-action-alert-ava-words.json").read_text())
    words, audio, narration_duration = splice_narration(original_words)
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
    ends = [0] + [round(t*FPS) for t in cue_starts[1:]] + [round(narration_duration*FPS)]
    assert all(a < b for a,b in zip(ends,ends[1:]))
    segments = []
    interactions = []
    pointer_events = []
    motion = []
    for index, (start, end) in enumerate(zip(ends,ends[1:])):
        stages = ("hook", "main") if index == 0 else STAGES.get(index, ("main",))
        weights = (2 * FPS / (end-start), 1.0) if index == 0 else STAGE_WEIGHTS.get(index, (1.0,))
        marker = start
        for step, stage in enumerate(stages):
            target = end if step == len(stages)-1 else start+round((end-start)*sum(weights[:step+1]))
            still = OUT / f"{index:02}-{step}.png"
            segment = still.with_suffix(".mp4")
            draw_frame(index, stage, still)
            if (index, step) in POINTER_TARGETS:
                pointer_events.append((marker, POINTER_TARGETS[index, step]))
                interactions.append(marker + 17)
            if index in (7,8,9):
                destinations = {7: ((816,650),(963,663)), 8: ((1087,631),(957,659)), 9: ((811,713),(1102,621))}
                motion.append((marker,target,*destinations[index]))
            elif index == 17 and not stage.startswith("countdown"):
                motion.append((marker,target,(649,574),(649,574)))
            elif index == 18:
                motion.append((marker,target,(744,430),(744,510)))
                if stage == "send":
                    for y in (360,525,690):
                        motion.append((marker,target,(1140,533),(1350,y)))
            elif index == 14 and stage == "types":
                motion.append((marker,target,(1170,450),(1340,478)))
                motion.append((marker+23,target,(1170,450),(1600,478)))
            elif 4 <= index <= 12:
                motion.append((marker,target,(1215,478),(1440,478)))
            run("-loop", "1", "-framerate", FPS, "-i", still, "-frames:v", target-marker,
                "-vf", "zoompan=z='1+0.011*min(on/14,1)':x='iw/2-iw/zoom/2':y='ih/2-ih/zoom/2':d=1:s=1920x1080:fps=30",
                "-c:v", "libx264", "-crf", "18", "-preset", "ultrafast", "-pix_fmt", "yuv420p", segment)
            segments.append(f"file '{segment.name}'")
            marker = target
    end_still = OUT / "end.png"
    draw_frame(0, "end", end_still)
    run("-loop", "1", "-framerate", FPS, "-i", end_still, "-frames:v", END_FRAMES,
        "-c:v", "libx264", "-crf", "18", "-preset", "ultrafast", "-pix_fmt", "yuv420p", OUT / "end.mp4")
    segments.append("file 'end.mp4'")
    (OUT/"concat.txt").write_text("\n".join(segments)+"\n")
    srt = OUT/"preview.srt"
    srt.write_text("\n".join(
        f"{n+1}\n{stamp(start)} --> {stamp(min(end, cues[n+1][0]) if n+1 < len(cues) else end)}\n"
        + "\n".join(textwrap.wrap(caption, width=54))+"\n"
        for n, (start, end, caption) in enumerate(cues) if caption and end > start
    ), encoding="utf-8")
    write_pointer_track(pointer_events, motion)
    subtitles = r"ass=pointer.ass,subtitles=preview.srt:force_style='FontName=Segoe UI,FontSize=17,Bold=-1,PrimaryColour=&H00FFFFFF,OutlineColour=&H004A2613,Outline=1.5,Shadow=0,BorderStyle=1,MarginV=24'"
    audio_mix = mix_audio(ends, interactions, audio)
    subprocess.run([str(FF), "-hide_banner", "-loglevel", "error", "-y", "-f", "concat", "-safe", "0",
                    "-i", "concat.txt", "-i", str(audio_mix), "-vf", subtitles, "-map", "0:v", "-map", "1:a",
                    "-c:v", "libx264", "-preset", "veryfast", "-crf", "18", "-c:a", "aac",
                    "-af", "volume=2.5dB", "-b:a", "128k", "-movflags", "+faststart", str(VIDEO)], cwd=OUT, check=True)
    print(f"{len(rows)} cues, {len(segments)} shots, {ends[-1] + END_FRAMES} frames, {len(cues)} caption chunks")


if __name__ == "__main__":
    main()
