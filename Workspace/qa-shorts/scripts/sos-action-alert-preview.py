"""Build the widescreen SOS storyboard preview from the approved Ava track."""
import json
import re
import subprocess
import textwrap
import wave
from functools import lru_cache
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[3]
PROJECT = ROOT / "Workspace/qa-shorts"
OUT = PROJECT / "out/sos-preview-v11"
REPORTS = ROOT / "Reports"
FF = ROOT / "Workspace/thu_video_deps/imageio_ffmpeg/binaries/ffmpeg-win-x86_64-v9.0.2.exe"
REFS = Path.home() / "Downloads/360Plus_References"
ORIGINAL_AUDIO = REPORTS / "360Plus_SOS_Action_Alert_Ava_Voice_Draft.mp3"
VIDEO = REPORTS / "360Plus_Set_Up_Rule_Receive_Alert_Ava_Wide_Preview_v11.mp4"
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


def new_york_map(image, bounds, zoom=1.45):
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
    label(draw, point(.65,.57), "East River", size, "#385e79", True, "mm")
    label(draw, point(.49,.40), "Central Park", size, "#28563a", True, "mm")
    if zoom <= 1.15:
        label(draw, point(.83,.79), "Brooklyn", size, MUTED, True, "mm")
    label(draw, point(.42,.69), "Midtown", size, INK, True, "mm")
    if zoom > 1:
        width, height = round(w/zoom), round(h/zoom)
        left = max(0,min(w-width,round(w*.48-width/2)))
        top = max(0,min(h-height,round(h*.60-height/2)))
        map_image = map_image.crop((left,top,left+width,top+height)).resize((w,h),Image.Resampling.LANCZOS)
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


TITLES = [
    "Set Up a Rule, Receive an Alert", "Open Project Rules", "Details",
    "Choose a Trigger", "Check-in", "Collect", "Note Submitted",
    "Geofence", "Proximity", "Route", "SOS", "Device Specific", "FEMA IPAWS",
    "Configure the SOS Trigger", "Choose the Alert Type", "Recipients", "Save and Activate",
    "Send SOS on the Phone", "From SOS to Kelly’s Activity", "Kelly’s Activity", "Kelly’s Email", "Kelly’s SMS",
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
    15: ("search", "email", "mobile", "channels"),
    16: ("save", "active"),
    17: ("map", "countdown-3", "countdown-2", "countdown-1", "checking", "initiated"),
    18: ("match", "send"),
    19: ("bell", "activity"),
}
STAGE_WEIGHTS = {
    1: (0.34, 0.35, 0.31),
    13: (0.56, 0.44),
    14: (0.58, 0.42),
    15: (0.30, 0.23, 0.23, 0.24),
    16: (0.50, 0.50),
    17: (0.32, 0.10, 0.10, 0.10, 0.15, 0.23),
    18: (0.48, 0.52),
    19: (0.27, 0.73),
}


def place_panel(image, panel):
    """Place a prototype panel at a fixed width, preserving its aspect ratio."""
    panel = panel.resize((1512, round(panel.height*1512/panel.width)), Image.Resampling.LANCZOS)
    x, y = 204, 228
    draw = ImageDraw.Draw(image)
    box(draw, (x-15,y-15,x+1527,y+panel.height+15), "#202c44", 22)
    image.paste(panel,(x,y))


def reference_panel(source, bounds):
    return Image.open(REFS / f"Screenshot 2026-12-17 {source}.png").convert("RGB").crop(bounds)


@lru_cache(maxsize=None)
def prototype_icon(source,x,y,span,size,color):
    """Extract just a small prototype glyph and recolor it for the demo state."""
    half=span//2
    glyph=reference_panel(source,(x-half,y-half,x+half,y+half)).convert("L")
    mask=glyph.point(lambda value: min(255,max(0,round((218-value)*1.45))))
    mask=mask.resize((size,size),Image.Resampling.LANCZOS)
    result=Image.new("RGBA",(size,size),color)
    result.putalpha(mask)
    return result


def chrome_icon(panel,source,x,y,at,span=24,size=20,color=INK):
    glyph=prototype_icon(source,x,y,span,size,color)
    panel.paste(glyph,(at[0]-size//2,at[1]-size//2),glyph)


def web_shell(section, view):
    """Preserve the two rails, search bar and breadcrumb using demo records."""
    panel=Image.new("RGB",(1600,650),"#f4f6fa")
    d=ImageDraw.Draw(panel)
    d.rectangle((0,0,1600,86),fill="#f3f5f9")
    box(d,(20,17,46,36),BLUE,9)
    label(d,(54,10),"360° Plus",26,INK,True)
    box(d,(274,7,1061,46),"white",8,"#d6dfec")
    label(d,(299,14),"Search or run a command…",19,MUTED)
    label(d,(1005,18),"Ctrl K",13,MUTED)
    label(d,(1175,18),"10:24 AM  EST",16,INK,True)
    for x,original,cy in ((1352,1645,32),(1394,1689,32),(1435,1733,35),(1484,1778,35),(1520,1824,32)):
        chrome_icon(panel,"101444",original,cy,(x,27),22,20)
    d.ellipse((1548,8,1588,48),fill="#344d79",outline="white",width=2)
    label(d,(1568,27),"K",20,"white",True,"mm")
    shortcuts = (
        (30,38,"Broadcast A"),(174,184,"Broadcast B"),(322,405,"Action Alerts"),
        (464,555,"Broadcast Events"),(616,733,"Customize"),(724,867,"Devices"),
        (815,978,"Emergency Alert Queue"),(989,1200,"Event History"),(1121,1350,"Event History"),
        (1252,1501,"File Templates"),(1384,1660,"Map"),
    )
    for x,original,name in shortcuts:
        chrome_icon(panel,"101444",original,80,(x,67),22,17)
        label(d,(x+14,57),name,13,INK,True)
    label(d,(1518,57),"3 more",13,INK,True)
    d.line((0,86,1599,86),fill="#d6deeb",width=2)
    d.rectangle((0,87,73,650),fill="#eef1f6")
    d.rectangle((74,87,306,650),fill="#f6f7fa")
    rail=((130,"Home"),(202,"Project"),(273,"Alert Center"),(345,"Collects"),
          (418,"Dashboards"),(490,"Map"),(562,"Reports"),(633,"Manage"),(859,"Settings"))
    selected="Manage" if view=="manage" else "Project"
    for n,(original,name) in enumerate(rail):
        y=106+n*59
        active=name==selected
        if active:
            d.rectangle((0,y-13,73,y+40),fill="#dce5fc")
            d.rectangle((0,y-13,2,y+40),fill=BLUE)
        chrome_icon(panel,"101432",42,original,(37,y),29,25,BLUE if active else INK)
        label(d,(37,y+23),name,11,BLUE if active else INK,False,"mm")
    label(d,(88,99),"Manage" if view=="manage" else "Demo Project A",23,INK,True)
    label(d,(271,102),"‹",22,MUTED)
    groups = (
        (("DEVICES & RESOURCES",("Devices",)),("MAP & SHARING",("KML Network Links","Live Links","Map Elements")),
         ("INTEGRATIONS",("FEMA IPAWS",)),("USERS & ACCESS",("Users",)),("SPACES",("Sites","Subsites","Teams","Projects")))
        if view=="manage" else
        (("GENERAL",("Overview","Controller","Devices","Map Elements","Alerts")),
         ("EVIDENCE",("Collects","Files","Notes","Warrants","Targets")),
         ("ANALYTICS",("Dashboards","Reports")),("SETTINGS",("Details","Rules")))
    )
    y=137
    manage_icons={"Devices":235,"KML Network Links":329,"Live Links":373,"Map Elements":419,
                  "FEMA IPAWS":510,"Users":603,"Sites":695,"Subsites":739,"Teams":786,"Projects":830}
    project_icons={"Overview":231,"Controller":278,"Devices":323,"Map Elements":367,"Alerts":412,
                   "Collects":504,"Files":550,"Notes":594,"Warrants":641,"Targets":686,"Dashboards":771,"Reports":815}
    for group,items in groups:
        label(d,(89,y),group,12,MUTED,True)
        y+=24
        for name in items:
            if name==section:
                d.rectangle((74,y-3,306,y+26),fill="#e0e8ff")
                d.rectangle((74,y-3,76,y+26),fill=BLUE)
            if view=="manage":
                source,original="101432",manage_icons[name]
            elif name in ("Details","Rules"):
                source,original="101508",752 if name=="Details" else 797
            else:
                source,original="101444",project_icons[name]
            chrome_icon(panel,source,114,original,(94,y+10),24,17,BLUE if name==section else INK)
            label(d,(114,y),name,16,BLUE if name==section else INK)
            y+=29
        y+=5
    crumb="Manage  ›  Projects" if view=="manage" else "Manage  ›  Projects  ›  Demo Project A"
    label(d,(331,99),crumb + ("  ›  Rules" if section=="Rules" else ""),19,MUTED)
    d.rounded_rectangle((326,136,1574,638),radius=12,fill="white")
    return panel


def trigger_demo(panel,index):
    """Show the source and the event while leaving the prototype selector visible."""
    d=ImageDraw.Draw(panel)
    actions = {
        4: ("Kelly’s Smartphone","Check-in sent","Check-in"),
        5: ("Kelly’s Smartphone","Collect submitted","Collect"),
        6: ("Project Notes","New Note submitted","Note Submitted"),
        10: ("Kelly’s Smartphone","SOS sent","SOS"),
        11: ("Kelly’s Smartphone","Configured device event","Device Specific"),
        12: ("FEMA IPAWS","Incoming alert matches conditions","App registration optional"),
    }
    start, event, context = actions[index]
    d.line((455,470,1170,470),fill="#91b4eb",width=4)
    mark="phone" if index in (4,5,10,11) else ("note" if index==6 else "alert")
    color=RED if index in (10,12) else BLUE
    for x,name in ((380,mark),(1255,"alert" if index in (10,12) else "check")):
        d.ellipse((x-58,412,x+58,528),fill="#eef4ff")
        icon(d,name,x,470,70,color)
    label(d,(380,560),start,24,INK,True,"mm")
    label(d,(1255,560),event,24,INK,True,"mm")
    if index==12:
        label(d,(820,430),context,23,MUTED,False,"mm")


def prototype_frame(image,index,stage):
    if index == 1 or index == 19 or (index==16 and stage=="active"):
        view = stage if index==1 else "rules"
        section = {"manage":"Projects","overview":"Overview","rules":"Rules"}[view]
        panel=web_shell(section,view)
        d=ImageDraw.Draw(panel)
        if view=="overview":
            for x,name in ((350,"Info Alerts"),(751,"Action Alerts"),(1150,"Files")):
                label(d,(x,162),name,23,INK,True)
                label(d,(x,231),"No items",18,MUTED)
            label(d,(350,301),"Live Map",23,INK,True)
            new_york_map(panel,(350,342,836,275))
        else:
            label(d,(375,153),"Search by project name" if view=="manage" else "Search by rule name",20,MUTED)
            box(d,(1490,143,1542,195),BLUE,26)
            label(d,(1516,166),"+",29,"white",True,"mm")
            headers = ("Photo","Project Name","Start Date","Status","Team Name","End Date","Created") if view=="manage" else ("Rule Name","Status","Alert Forward","Created","Trigger","Device Type")
            xs=(393,482,731,880,1040,1246,1380) if view=="manage" else (372,592,805,1014,1197,1365)
            for x,name in zip(xs,headers): label(d,(x,222),name,20,INK,True)
            for n,name in enumerate(("Demo Project A","Demo Project B","Demo Project C") if view=="manage" else ("SOS","Check-in","Geofence","Route","Note Submitted")):
                y=275+n*65
                d.line((348,y-9,1539,y-9),fill="#e2e6ed",width=2)
                label(d,((482 if view=="manage" else 372),y+3),name,21,BLUE if n==0 else INK,n==0)
                value="Active" if n==0 else "Inactive"
                status_x=880 if view=="manage" else 592
                box(d,(status_x,y,status_x+110,y+34),"#16934f" if n==0 else "#a96600",7)
                label(d,(status_x+55,y+16),value,17,"white",True,"mm")
                if view=="rules": label(d,(1197,y+4),name,18,MUTED)
                else:
                    d.rectangle((350,y+6,366,y+22),outline=MUTED,width=2)
                    d.ellipse((397,y-3,433,y+33),fill=("#2452d9","#6b46bb","#087c74")[n])
                    label(d,(415,y+14),name[-1],17,"white",True,"mm")
                    label(d,(731,y+6),f"2026-12-{10+n}",16,MUTED)
                    label(d,(1040,y+6),"Demo Operations",16,MUTED)
                    label(d,(1380,y+6),f"2026-12-{8+n:02}",16,MUTED)
                    label(d,(1510,y+3),"···",22,INK,True)
            if index==19:
                d.ellipse((1439,9,1451,21),fill=RED)
                if stage=="bell":
                    place_panel(image,panel)
                    return True
                d.rectangle((1160,88,1594,647),fill="white",outline="#dbe2ee",width=2)
                label(d,(1190,97),"Activity",32,INK,True)
                label(d,(1450,105),"Kelly",20,MUTED,True)
                d.rectangle((1170,151,1579,259),fill="#edf3ff")
                d.ellipse((1174,188,1181,195),fill=BLUE)
                d.ellipse((1187,164,1247,224),fill=RED)
                label(d,(1217,194),"SOS",18,"white",True,"mm")
                label(d,(1261,169),"SOS Action Alert",24,INK,True)
                label(d,(1261,208),"Kelly’s Smartphone",20,MUTED)
                label(d,(1500,229),"Just now",15,MUTED)
                activity_rows=(
                    ("Download available","Demo project export is ready","9:40 AM","↓",BLUE),
                    ("Canceled Broadcast","Downtown safety drill","Yesterday","!", "#a76800"),
                    ("Respond to Broadcast","Midtown status check","Yesterday","!", "#a76800"),
                    ("Updated Broadcast","Project weather advisory","Monday","!", "#a76800"),
                )
                for n,(title,detail,when,mark,color) in enumerate(activity_rows):
                    y=277+n*85
                    d.ellipse((1188,y,1237,y+49),fill=color)
                    label(d,(1212,y+23),mark,23,"white",True,"mm")
                    label(d,(1252,y),title,21,INK,True)
                    label(d,(1252,y+29),detail,16,MUTED)
                    label(d,(1576,y+12),when,13,MUTED,False,"ra")
        place_panel(image,panel)
        return True
    if index == 2:
        panel=reference_panel("101526",(96,150,1824,751))
        d=ImageDraw.Draw(panel)
        d.rectangle((24,202,1707,295),fill="white")
        box(d,(29,211,1700,273),"white",7,BLUE,2)
        label(d,(46,221),"Name*",17,BLUE)
        label(d,(46,242),"SOS",19,INK,True)
        box(d,(1629,543,1701,583),BLUE,7)
        label(d,(1665,563),"Next",17,"white",True,"mm")
        place_panel(image,panel)
        return True
    if 3 <= index <= 12:
        panel=reference_panel("101945",(94,259,1818,646))
        panel2=Image.new("RGB",(panel.width,602),"white")
        panel2.paste(panel,(0,0))
        d=ImageDraw.Draw(panel2)
        if index >= 4:
            d.rectangle((26,306,1696,385),fill="white")
            cx=[131,262,379,613,750,886,996,1094,1272][index-4]-94
            d.ellipse((cx-10,241,cx+11,262),fill="white",outline=BLUE,width=2)
            d.ellipse((cx-5,246,cx+6,257),fill=BLUE)
            if index in (7,8,9):
                label(d,(54,384),TRIGGER_DETAIL[index-4][1],35,INK,True)
                label(d,(54,449),"Kelly’s Smartphone",26,MUTED)
                new_york_map(panel2,(920,313,740,243))
                d=ImageDraw.Draw(panel2)
                if index==7:
                    boundary=[(1203,462),(1250,394),(1350,416),(1394,465),(1325,533),(1243,515),(1203,462)]
                    d.line(boundary,fill=BLUE,width=5,joint="curve")
                elif index==8:
                    d.ellipse((1240,401,1370,531),outline=BLUE,width=4)
                    d.line((1305,466,1412,449),fill=BLUE,width=3)
                else:
                    d.line(((1175,518),(1249,476),(1309,466),(1371,411),(1450,409)),fill=BLUE,width=7,joint="curve")
                d.ellipse((1297,455,1322,480),fill=RED,outline="white",width=3)
                label(d,(943,331),"New York City, NY",22,INK,True)
            else:
                trigger_demo(panel2,index)
        place_panel(image,panel2)
        return True
    if index==13:
        panel=reference_panel("102007",(94,110,1823,791))
        d=ImageDraw.Draw(panel)
        d.rectangle((60,373,849,432),fill="white")
        box(d,(60,373,849,432),"white",6,BLUE if stage=="devices" else "#d4ddea",2)
        label(d,(76,378),"When These Devices*",16,MUTED)
        label(d,(76,401),"Kelly’s Smartphone",21,INK,True)
        if stage=="devices":
            box(d,(52,437,845,603),"white",9,"#c9d4e7",2)
            label(d,(78,455),"All devices in Demo Project A",23,MUTED)
            label(d,(78,498),"Individual Devices",18,INK,True)
            d.rectangle((60,531,834,590),fill="#e8eeff")
            label(d,(80,545),"✓  Kelly’s Smartphone",23,BLUE,True)
        else:
            d.rectangle((886,385,1643,423),fill="white")
            label(d,(905,391),"SOS",24,INK,True)
        place_panel(image,panel)
        return True
    if index==14:
        panel=reference_panel("102221",(95,127,1818,770))
        if stage=="types":
            d=ImageDraw.Draw(panel)
            box(d,(23,289,569,422),"white",10,"#d4ddea",2)
            label(d,(46,310),"Info Alert",24,INK)
            d.rectangle((24,351,568,419),fill="#edf1ff")
            label(d,(46,365),"Action Alert",24,BLUE,True)
        place_panel(image,panel)
        return True
    if index in (15,16):
        search = index==15 and stage=="search"
        panel=reference_panel("102241",(95,149,1819,748)) if search else reference_panel("102324",(95,149,1819,758))
        d=ImageDraw.Draw(panel)
        if search:
            d.rectangle((1146,181,1723,551),fill="white")
            box(d,(1150,195,1696,255),"white",7,BLUE,2)
            label(d,(1167,180),"User or AD Group",17,BLUE)
            label(d,(1166,212),"Kelly",25,INK)
            box(d,(1150,256,1696,338),"#edf2ff",8,"#d6dfef")
            d.ellipse((1168,270,1218,320),fill=BLUE)
            label(d,(1193,294),"K",23,"white",True,"mm")
            label(d,(1235,281),"Kelly",24,INK,True)
            label(d,(1558,288),"User",18,MUTED)
        else:
            d.rectangle((32,314,799,376),fill="white")
            entries = [(43,173,"Kelly  ×"),(185,429,"kelly@example.com  ×"),(441,685,"+1 (212) 555-0142  ×")]
            count = {"email":1,"mobile":2}.get(stage,3)
            for x,right,name in entries[:count]:
                box(d,(x,326,right,359),"#e7edf8",16)
                label(d,((x+right)//2,342),name,18,INK,False,"mm")
            if stage == "email":
                box(d,(589,188,1134,250),"white",7,BLUE,2)
                label(d,(605,209),"kelly@example.com",23,INK)
            elif stage == "mobile":
                box(d,(25,187,567,250),"white",7,BLUE,2)
                label(d,(43,210),"+1 (212) 555-0142",23,INK)
        place_panel(image,panel)
        return True
    return False


def draw_frame(index, stage, path):
    image = Image.new("RGB", (W, H))
    draw = ImageDraw.Draw(image)
    for y in range(H):
        f = y / H
        draw.line((0, y, W, y), fill=(int(237 + 18*f), int(250 - 7*f), int(255 - 26*f)))
    draw.ellipse((1510, -250, 2100, 340), fill="#e6eaff")
    draw.ellipse((-200, 770, 345, 1320), fill="#dbf1ee")
    if stage.startswith("end") or index==0:
        ending=stage.startswith("end")
        delivered=stage in ("arrive","end-activity","end-email","end-sms")
        draw.ellipse((1340,-180,2120,600),outline="#becdf2",width=3)
        draw.ellipse((1390,-130,2070,550),outline="#ced9f5",width=2)
        label(draw,(145,119),"360° Plus · Rules",31,BLUE,True)
        label(draw,(145,248),"Rule active." if ending else "Set up a rule.",76,INK,True)
        label(draw,(145,343),"Alert received." if ending else "Receive an alert.",76,BLUE,True)
        panel=web_shell("Rules","rules")
        d=ImageDraw.Draw(panel)
        label(d,(365,164),"Rules",41,INK,True)
        if stage!="hook":
            d.rounded_rectangle((350,252,962,331),radius=10,fill="#e8efff")
        label(d,(372,268),"SOS",34,INK,True)
        box(d,(540,270,662,314),"#d8f2e6" if stage!="hook" else "#e8ebf0",13)
        label(d,(601,292),"Active" if stage!="hook" else "Inactive",22,"#137448" if stage!="hook" else MUTED,True,"mm")
        for y,name in ((384,"Check-in"),(473,"Geofence"),(565,"Note Submitted")):
            d.line((350,y-23,1150,y-23),fill="#dce5f1",width=2)
            label(d,(371,y),name,26,MUTED)
        if delivered:
            d.rectangle((990,88,1593,645),fill="white",outline="#a2bbeb",width=5)
            label(d,(1025,103),"Activity",39,INK,True)
            label(d,(1448,116),"Kelly",27,BLUE,True)
            d.rectangle((1015,186,1574,326),fill="#edf3ff")
            d.ellipse((1034,221,1112,299),fill=RED)
            label(d,(1073,258),"SOS",28,"white",True,"mm")
            label(d,(1140,237),"SOS Action Alert",32,INK,True)
            label(d,(1140,280),"Kelly’s Smartphone",26,MUTED)
        box(draw,(850,283,1810,686),"#22304b",20)
        image.paste(panel.resize((934,379),Image.Resampling.LANCZOS),(863,295))
        if ending:
            label(draw,(146,500),"Delivered to Kelly",36,INK,True)
            points=((240,"Activity","list"),(470,"Email","mail"),(700,"SMS","text"))
            up_to=("end-activity","end-email","end-sms").index(stage)
        else:
            label(draw,(146,500),"Project or Subsite",33,MUTED)
            points=((240,"Set the rule","list"),(470,"Match the event","alert"),(700,"Notify Kelly","check"))
            up_to=("hook","match","arrive").index(stage)
        draw.line((240,630,700,630),fill="#b8c9e8",width=4)
        for n,(x,name,mark) in enumerate(points):
            active=n<=up_to
            dcolor=BLUE if active else MUTED
            draw.ellipse((x-38,592,x+38,668),fill="#e2ebff" if active else "#eef2f8",outline="#b1c7f4" if active else "#d0d9e8",width=2)
            icon(draw,mark,x,630,44,dcolor)
            label(draw,(x,709),name,23,dcolor,True,"mm")
        image.save(path)
        return
    label(draw, (158, 64), "360° PLUS", 25, BLUE, True)
    label(draw, (158, 103), TITLES[index], 59, INK, True)
    draw.line((195, 912, 1725, 912), fill="#cbd9ee", width=3)
    draw.line((195, 912, 195 + round(1530*(index+1)/len(TITLES)), 912), fill=BLUE, width=3)

    if prototype_frame(image,index,stage):
        image.save(path)
        return

    if index == 17:
        phone(image, draw, stage)
        key = "countdown" if stage.startswith("countdown") else stage
        name, region, y = {
            "map": ("SOS control", (524,709,805,766), 521),
            "countdown": ("SOS countdown", (559,419,771,625), 391),
            "checking": ("Checking SOS Status…", (525,242,805,296), 521),
            "initiated": ("SOS has been INITIATED", (525,242,805,296), 521),
        }[key]
        inset = image.crop(region)
        scale = 1.9 if key != "countdown" else 1.34
        inset = inset.resize((round(inset.width*scale),round(inset.height*scale)),Image.Resampling.LANCZOS)
        x = 1250-inset.width//2
        draw.line(((823,(region[1]+region[3])//2),(x-34,y+inset.height//2)),fill="#a8b9d6",width=2)
        box(draw,(x-12,y-12,x+inset.width+12,y+inset.height+12),"white",15,"#b9c9e1",2)
        image.paste(inset,(x,y))
        if key in ("map","countdown"):
            label(draw,(1250,y-55),name,28,INK,True,"mm")
        image.save(path)
        return

    if index != 18:
        laptop(draw)
    if index == 18:
        phone(image,draw,"initiated")
        panel=web_shell("Rules","rules")
        d=ImageDraw.Draw(panel)
        label(d,(366,167),"Rules",38,INK,True)
        label(d,(370,278),"SOS",31,INK,True)
        label(d,(653,281),"Active",26,"#137448",True)
        label(d,(370,367),"When These Devices",23,MUTED)
        label(d,(370,410),"Kelly’s Smartphone",27,INK,True)
        label(d,(370,497),"Meet These Conditions",23,MUTED)
        label(d,(370,541),"SOS",27,INK,True)
        if stage == "send":
            d.rectangle((1004,74,1592,644),fill="white",outline="#d9e3ef",width=4)
            label(d,(1035,110),"Activity",38,INK,True)
            label(d,(1455,119),"Kelly",25,MUTED,True)
            d.ellipse((1040,212,1124,296),fill=RED)
            label(d,(1082,253),"SOS",25,"white",True,"mm")
            label(d,(1155,224),"SOS Action Alert",32,INK,True)
            label(d,(1155,277),"Kelly’s Smartphone",25,MUTED)
        detail=panel.resize((850,345),Image.Resampling.LANCZOS)
        image.paste(detail,(886,350))
        draw.line((815,546,877,546),fill="#b0c4e5",width=4)
    elif index == 20:
        label(draw, (278, 262), "Outlook", 34, BLUE, True)
        label(draw, (730, 394), "SOS Action Alert", 49, INK, True, "mm")
        label(draw, (730, 477), "Triggered from Kelly’s Smartphone", 29, MUTED, False, "mm")
        label(draw, (730, 523), "To: Kelly · kelly@example.com", 21, MUTED, False, "mm")
        box(draw, (557, 561, 905, 627), RED, 14)
        label(draw, (731, 593), "Open 360° Plus", 29, "white", True, "mm")
    else:
        label(draw, (278, 253), "Text", 34, BLUE, True)
        label(draw, (1153, 266), "Kelly · +1 (212) 555-0142", 23, MUTED, False, "ra")
        for n, item in enumerate(("SOS Action Alert • Kelly’s Smartphone", "Live Link",
                                  "Location • New York City, NY", "Additional Info")):
            box(draw, (296, 325+n*111, 1170, 403+n*111), "#ebf0f8", 19)
            label(draw, (330, 346+n*111), item, 28, BLUE if n in (1,3) else INK, True)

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
        ("Channels_0", "channels-0", "see how to create", "open manage and"),
        ("Device_Scope", "device-cue", "for this walkthrough select", "set alert type to"),
        ("Alert_Type", "alert_type", "set alert type to", "in recipients find"),
        ("Channels_15", "channels-15", "in recipients find", "review the recipient list"),
        ("Kelly_18", "kelly-18", "when an in-scope device", "on the web open"),
        ("Channels_19", "channels-19", "on the web open", "in outlook look"),
        ("Email_Button", "email-button", "in outlook look", "in the text"),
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
    (1, 0): (628, 489), (1, 1): (332, 784), (1, 2): (1637, 379), (2, 0): (404, 465),
    (13, 0): (461, 722), (13, 1): (1064, 570), (14, 0): (321, 570), (14, 1): (415, 477),
    (15, 0): (1314, 505), (15, 1): (933, 446), (15, 2): (379, 450),
    (16, 0): (1597, 695), (16, 1): (812, 494), (17, 0): (761, 737),
    (19, 0): (1560, 248), (19, 1): (1478, 405), (20, 0): (740, 600), (21, 0): (402, 567),
}


def ass_time(value):
    centis = round(value*100)
    return f"{centis//360000}:{centis//6000%60:02}:{centis//100%60:02}.{centis%100:02}"


def write_pointer_track(events, motion):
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
        pointer = ("{\\an7\\move(%d,%d,%d,%d,0,450)\\fad(90,200)"
                   "\\1c&HFFFFFF&\\3c&H352318&\\bord1.6\\shad1\\p1}"
                   "m 1 1 l 1 29 8 22 14 35 20 32 14 20 26 20{\\p0}") % (x+94,y+66,x,y)
        ring = ("{\\an5\\pos(%d,%d)\\1a&HFF&\\3c&HDA5424&\\bord1.3"
                "\\t(0,380,\\fscx165\\fscy165)\\fad(50,245)\\p1}"
                "m 0 0 b 0 -8 7 -15 15 -15 b 23 -15 30 -8 30 0 b 30 8 23 15 15 15 "
                "b 7 15 0 8 0 0{\\p0}") % (x,y)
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


def write_caption_track(cues):
    """Match the approved Move Device v5 caption geometry and palette."""
    lines = [
        "[Script Info]", "ScriptType: v4.00+", "PlayResX: 1920", "PlayResY: 1080",
        "[V4+ Styles]",
        "Format: Name,Fontname,Fontsize,PrimaryColour,SecondaryColour,OutlineColour,BackColour,Bold,Italic,Underline,StrikeOut,ScaleX,ScaleY,Spacing,Angle,BorderStyle,Outline,Shadow,Alignment,MarginL,MarginR,MarginV,Encoding",
        "Style: Caption,Segoe UI,33,&H00462717,&H00462717,&H00000000,&H00000000,-1,0,0,0,100,100,0,0,1,0,0,2,195,195,81,1",
        "[Events]", "Format: Layer,Start,End,Style,Name,MarginL,MarginR,MarginV,Effect,Text",
    ]
    for start,end,caption in cues:
        words = caption.split()
        if not words or end <= start:
            continue
        first,last = ass_time(start),ass_time(end)
        measure=font(33,True)
        space=8.6
        rows=[[]]
        for word in words:
            width=measure.getlength(word)+space
            if rows[-1] and sum(item[1] for item in rows[-1])+width>1482:
                rows.append([])
            rows[-1].append((word,width))
        top=946-(len(rows)-1)*38
        height=1012-top
        panel = ("{\\an7\\pos(195,%d)\\1c&HFFFFFF&\\1a&H12&\\p1}"
                 "m 0 22 b 0 10 10 0 22 0 l 1508 0 b 1520 0 1530 10 1530 22 "
                 "l 1530 %d b 1530 %d 1520 %d 1508 %d l 22 %d b 10 %d 0 %d 0 %d l 0 22{\\p0}") % (
                     top,height-22,height-10,height,height,height,height,height-10,height-22)
        lines.append(f"Dialogue: 0,{first},{last},Caption,,0,0,0,,{panel}")
        index=0
        for row_number,row in enumerate(rows):
            x=960-sum(width for _,width in row)/2
            y=top+14+row_number*38
            for word,width in row:
                word_start=min(start+index*2/FPS,end-.06)
                if word_start>=start:
                    color=("D75224" if start<110 else "B43A69") if index>=len(words)-2 else "462717"
                    animation="{\\an7\\move(%d,%d,%d,%d,0,300)\\fad(220,0)\\c&H%s&}" % (
                                  round(x),y+8,round(x),y,color)
                    lines.append(f"Dialogue: 1,{ass_time(word_start)},{last},Caption,,0,0,0,,{animation}{word}")
                x+=width
                index+=1
    (OUT/"captions.ass").write_text("\n".join(lines)+"\n",encoding="utf-8")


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
        stages = ("hook", "match", "arrive") if index == 0 else STAGES.get(index, ("main",))
        weights = (.27,.32,.41) if index == 0 else STAGE_WEIGHTS.get(index, (1.0,))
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
                motion.append((marker,target,(1245,666),(1352,679)))
            elif 4 <= index <= 12:
                motion.append((marker,target,(630,678),(1245,678)))
            elif index == 17 and not stage.startswith("countdown"):
                motion.append((marker,target,(649,574),(649,574)))
            elif index == 18:
                motion.append((marker,target,(809,546),(1080,548) if stage=="match" else (1461,486)))
                if stage == "send":
                    interactions.append(marker+20)
            elif index == 0:
                origin,destination = {"hook":((240,630),(470,630)),"match":((470,630),(700,630)),
                                      "arrive":((1110,463),(1509,448))}[stage]
                motion.append((marker,target,origin,destination))
            elif index == 1 and stage=="manage":
                motion.append((marker+15,target,(281,729),(545,490)))
            elif index == 19 and stage=="activity":
                motion.append((marker,target,(1560,245),(1464,426)))
            run("-loop", "1", "-framerate", FPS, "-i", still, "-frames:v", target-marker,
                "-c:v", "libx264", "-crf", "18", "-preset", "ultrafast", "-pix_fmt", "yuv420p", segment)
            segments.append(f"file '{segment.name}'")
            marker = target
    offset = ends[-1]
    for stage,count,left,right in (("end-activity",30,240,240),("end-email",30,240,470),("end-sms",40,470,700)):
        still = OUT / f"{stage}.png"
        draw_frame(0, stage, still)
        run("-loop", "1", "-framerate", FPS, "-i", still, "-frames:v", count,
            "-c:v", "libx264", "-crf", "18", "-preset", "ultrafast", "-pix_fmt", "yuv420p", still.with_suffix(".mp4"))
        segments.append(f"file '{stage}.mp4'")
        motion.append((offset,offset+count,(left,630),(right,630)))
        offset+=count
    (OUT/"concat.txt").write_text("\n".join(segments)+"\n")
    srt = OUT/"preview.srt"
    srt.write_text("\n".join(
        f"{n+1}\n{stamp(start)} --> {stamp(min(end, cues[n+1][0]) if n+1 < len(cues) else end)}\n"
        + "\n".join(textwrap.wrap(caption, width=54))+"\n"
        for n, (start, end, caption) in enumerate(cues) if caption and end > start
    ), encoding="utf-8")
    write_pointer_track(pointer_events, motion)
    safe_cues=[(start,min(end,cues[n+1][0]) if n+1<len(cues) else end,caption)
               for n,(start,end,caption) in enumerate(cues)]
    write_caption_track(safe_cues)
    subtitles = "ass=pointer.ass,ass=captions.ass"
    audio_mix = mix_audio(ends, interactions, audio)
    subprocess.run([str(FF), "-hide_banner", "-loglevel", "error", "-y", "-f", "concat", "-safe", "0",
                    "-i", "concat.txt", "-i", str(audio_mix), "-vf", subtitles, "-map", "0:v", "-map", "1:a",
                    "-c:v", "libx264", "-preset", "veryfast", "-crf", "18", "-c:a", "aac",
                    "-af", "volume=2.5dB", "-b:a", "128k", "-movflags", "+faststart", str(VIDEO)], cwd=OUT, check=True)
    print(f"{len(rows)} cues, {len(segments)} shots, {ends[-1] + END_FRAMES} frames, {len(cues)} caption chunks")


if __name__ == "__main__":
    main()
