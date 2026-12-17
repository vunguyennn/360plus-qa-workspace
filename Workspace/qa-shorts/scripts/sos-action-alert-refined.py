"""Recut the approved v11 Rules flow using its clean prototype plates and Ava stem."""
import argparse
import importlib.util
import io
import json
import re
import struct
import subprocess
import wave
from functools import lru_cache
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter


module = importlib.util.spec_from_file_location("rules_preview", Path(__file__).with_name("sos-action-alert-preview.py"))
base = importlib.util.module_from_spec(module)
module.loader.exec_module(base)
SOURCE = base.OUT
OUT = base.PROJECT / "out/sos-refined-v14"
MAP_REFERENCE = OUT.parent / "sos-refined-v13/prototype-live-map-2d.png"
MOBILE_REFERENCE = (Path.home()/"Downloads/360Plus_References/SOS Action Alert Prototype"
                    /"12 - 360 Plus Mobile SOS Screen Recording.mp4")
NAME = "360Plus_Set_Up_Rule_Receive_Alert_Ava_Wide_Final_v14"
VIDEO = base.REPORTS / (NAME + ".mp4")
FPS = base.FPS
FINAL_HOLD = 72

COLORS = {
    "setup": ("#2452d9", "#e6efff", "#f7f5ff"),
    "event": ("#b82d42", "#ffeaef", "#fef7f1"),
    "delivery": ("#08786a", "#e1f7ef", "#f2fbff"),
    "reference": ("#6644ae", "#efe8ff", "#f2f6ff"),
}

# These rectangles point to controls in the approved, uncaptioned v11 plates.
DETAILS = {
    "15-0": ((1208, 393, 1696, 524), "User or AD Group"),
    "15-1": ((718, 388, 1202, 450), "Email Address"),
    "15-2": ((222, 388, 706, 450), "Mobile Number"),
    "15-3": ((231, 505, 812, 550), "Recipients"),
    "16-1": ((567, 448, 951, 492), "Rule status"),
}

# Each emphasis is anchored in the original v11 plate, then projected through
# the same crop and scale as the visible UI. Only controls being operated get a pointer.
# Times follow spoken words, in seconds on the edited timeline.
UI_BEATS = {
    "00-1": ((2.68,4.41,(567,448,950,490),"look"),),
    "00-2": ((5.32,7.70,(1413,357,1704,421),"look"),),
    "01-0": ((8.58,9.43,(211,703,269,760),"look"), (9.62,11.84,(651,485,819,522),"click")),
    "01-1": ((13.92,14.93,(280,766,367,790),"look"), (15.16,16.37,(283,814,369,839),"click")),
    "01-2": ((16.84,18.38,(1610,356,1665,417),"click"),),
    "02-0": ((19.4,22.73,(224,411,1696,472),"look"), (23.05,24.14,(225,495,1695,647),"look"),
             (24.63,25.94,(1625,700,1698,744),"click")),
    "03-0": ((26.68,28.87,(221,425,1360,471),"look"),),
    "13-0": ((29.40,31.27,(974,426,1056,468),"look"),
             (32.36,35.69,(253,690,939,746),"click"), (36.29,39.45,(253,616,942,653),"look")),
    "13-1": ((41.33,43.60,(962,551,1666,613),"look"),),
    "14-0": ((50.28,51.98,(222,428,701,483),"look"), (53.02,55.11,(225,482,701,537),"look"),
             (57.91,60.71,(225,536,701,598),"click")),
    "14-1": ((61.48,64.59,(222,503,705,574),"look"), (65.19,66.80,(715,503,1198,574),"look"),
             (66.85,67.87,(1626,729,1699,776),"click")),
    "15-0": ((68.80,69.78,(1208,392,1696,453),"look"), (69.87,71.62,(1208,455,1696,524),"click")),
    "15-1": ((72.01,73.14,(718,388,1202,450),"look"),),
    "15-2": ((73.36,74.70,(222,388,706,450),"look"),),
    "15-3": ((75.06,77.52,(232,504,812,551),"look"),),
    "16-0": ((82.38,83.80,(232,504,812,551),"look"), (84.49,86.31,(1550,701,1698,743),"click"),
             (88.59,91.4,(1368,700,1541,746),"look")),
    "16-1": ((86.61,88.22,(832,453,950,487),"look"),),
    "18-0": ((105.57,107.25,(567,447,952,490),"look"),
             (107.94,111.35,(1179,452,1422,486),"look")),
    "18-1": ((114.03,116.18,(1413,357,1704,421),"look"),),
    "19-0": ((116.70,117.77,(1549,230,1587,266),"click"),),
    "19-1": ((118.13,120.43,(1413,357,1704,421),"look"),
             (120.88,123.4,(1454,389,1661,418),"look")),
    "20-0": ((127.03,130.41,(517,370,966,495),"look"),
             (130.91,133.53,(554,555,910,633),"look")),
    "21-0": ((134.13,135.71,(287,323,1179,405),"look"),
             (135.73,137.15,(287,432,1179,513),"look"),
             (137.40,138.60,(287,540,1179,626),"look"),
             (138.61,139.87,(287,650,1179,740),"look")),
}

# Keep a control on screen until the pointer has finished its single movement.
TRANSITIONS = {
    "01-1":11.99, "01-2":16.46, "13-1":41.10, "14-1":61.02,
    "15-1":71.97, "15-2":73.28, "15-3":74.93, "16-1":86.45,
    "17-1":96.54, "17-2":97.36, "17-3":98.18, "17-4":99.02, "17-5":100.54,
    "18-1":113.61, "19-1":117.92,
}

PANEL_BOTTOM = {
    1: 842, 2: 762, 3: 757, 4: 757, 5: 757, 6: 757, 7: 757, 8: 757, 9: 757,
    10: 757, 11: 757, 12: 757, 13: 822, 14: 792, 15: 752, 16: 761, 19: 843,
}

REFERENCE_TITLES = ("Check-in", "Collect", "Note Submitted", "Geofence", "Proximity",
                    "Route", "SOS", "Device Specific", "FEMA IPAWS")


def rgb(value):
    return tuple(int(value[i:i+2], 16) for i in (1, 3, 5))


@lru_cache(maxsize=None)
def background(section):
    accent, start, finish = COLORS[section]
    c1, c2 = rgb(start), rgb(finish)
    image = Image.new("RGB", (1920, 1080))
    d = ImageDraw.Draw(image)
    for y in range(1080):
        fraction = y / 1080
        d.line((0, y, 1920, y), fill=tuple(round(a+(b-a)*fraction) for a, b in zip(c1, c2)))
    for x, y, radius in ((1770, 130, 240), (1830, 880, 310), (112, 940, 270)):
        for gap in (0, 25, 53):
            r = radius+gap
            d.arc((x-r,y-r,x+r,y+r),210,30,fill="#d0dbf1",width=2)
    d.rounded_rectangle((114, 84, 126, 167), radius=6, fill=accent)
    return image


def card(image, content, xy, width, border="#d0daec", radius=20):
    x, y = xy
    height = round(width*content.height/content.width)
    area = (x, y, x+width, y+height)
    shade = Image.new("RGBA", (width+74, height+74))
    ImageDraw.Draw(shade).rounded_rectangle((35, 24, width+36, height+27), radius, fill=(37,62,105,66))
    shade = shade.filter(ImageFilter.GaussianBlur(17))
    image.paste(shade, (x-35,y-8), shade)
    ImageDraw.Draw(image).rounded_rectangle((x-5,y-5,x+width+5,y+height+5), radius+4,
                                           fill="white",outline=border,width=2)
    mask = Image.new("L",(width,height))
    ImageDraw.Draw(mask).rounded_rectangle((0,0,width,height), radius, fill=255)
    image.paste(content.resize((width,height),Image.Resampling.LANCZOS), (x,y), mask)
    return area


@lru_cache(maxsize=None)
def read_plate(stem):
    available = SOURCE / (stem+".png")
    return Image.open(available).convert("RGB")


def header(image, title, section, step=None):
    draw = ImageDraw.Draw(image)
    accent, tint, _ = COLORS[section]
    base.label(draw,(151,74),"360° PLUS  /  RULES",26,accent,True)
    base.label(draw,(149,112),title,56,base.INK,True)
    if step is not None:
        for i, label in enumerate(("Configure", "Send SOS", "Verify")):
            x = 1350+i*152
            base.box(draw,(x,102,x+138,150),accent if step==i else "white",23)
            base.label(draw,(x+69,125),label,21,"white" if step==i else base.MUTED,True,"mm")
    elif section == "reference":
        base.box(draw,(1510,102,1780,150),"white",23)
        base.label(draw,(1645,125),"TRIGGER REFERENCE",21,accent,True,"mm")
    draw.line((150,192,1779,192),fill="#cbd8ee",width=2)


def target(source_box, card_box, content_box):
    left, top, right, bottom = source_box
    x,y,x2,_ = card_box
    ratio = (x2-x)/(content_box[2]-content_box[0])
    return (round(x+(left-content_box[0])*ratio),round(y+(top-content_box[1])*ratio),
            round(x+(right-content_box[0])*ratio),round(y+(bottom-content_box[1])*ratio))


@lru_cache(maxsize=None)
def satellite_map(width,height,view):
    """Frame the supplied flat Lower Manhattan view without baking in its UI chrome."""
    with Image.open(MAP_REFERENCE) as reference:
        reference=reference.convert("RGB")
        if reference.size!=(1000,466):
            raise ValueError(f"Unexpected map prototype size: {reference.size}")
        bounds=(30,131,932,448)
        focus={"overview":(494,266),"reference":(503,281)}[view]
        available_width,available_height=bounds[2]-bounds[0],bounds[3]-bounds[1]
        ratio=width/height
        if available_width/available_height > ratio:
            crop_height=available_height
            crop_width=round(crop_height*ratio)
        else:
            crop_width=available_width
            crop_height=round(crop_width/ratio)
        x=max(bounds[0],min(bounds[2]-crop_width,focus[0]-crop_width//2))
        y=max(bounds[1],min(bounds[3]-crop_height,focus[1]-crop_height//2))
        tile=reference.crop((x,y,x+crop_width,y+crop_height)).resize((width,height),Image.Resampling.LANCZOS)
        attribution=reference.crop((7,450,998,465))
        footer_width=min(width,780)
        footer_height=max(9,round(footer_width*attribution.height/attribution.width))
        tile.paste(attribution.resize((footer_width,footer_height),Image.Resampling.LANCZOS),(0,height-footer_height))
    return tile


@lru_cache(maxsize=None)
def phone_street_map():
    """Light mobile street-map treatment, with a demo position at City Hall, New York."""
    grid=Image.new("RGB",(480,800),"#e9e6de")
    d=ImageDraw.Draw(grid)
    colors=("#dcdad5","#e0ddd8","#e7e2d9","#d8d5ce","#dedbd5")
    for row,y in enumerate(range(16,800,41)):
        for col,x in enumerate(range(9,480,77)):
            dx=(row*17+col*9)%19
            width=55+(row*3+col*7)%14
            d.rounded_rectangle((x+dx//3,y,x+width,y+31),2,fill=colors[(row*2+col)%len(colors)])
    for y in range(10,800,41):
        d.line((0,y,480,y),fill="#ffffff",width=5)
    for x in range(4,480,77):
        d.line((x,0,x,800),fill="#fcfbf9",width=8)
    d.polygon(((250,201),(365,192),(387,305),(253,314)),fill="#cfe0bf")
    d.polygon(((258,210),(344,202),(366,292),(265,298)),fill="#dce7ce")
    d.line(((233,0),(238,170),(264,345),(294,800)),fill="#fffdf9",width=18)
    d.line(((146,0),(140,223),(97,428),(62,800)),fill="#fbfaf6",width=12)
    grid=grid.rotate(-23,resample=Image.Resampling.BICUBIC,center=(240,400),fillcolor="#e9e6de")
    street=grid.crop((59,61,419,737))
    d=ImageDraw.Draw(street)
    for x,y,text in ((113,103,"Chambers St"),(231,142,"City Hall"),
                     (112,195,"Warren St"),(245,240,"City Hall Park"),
                     (64,300,"Park Pl"),(224,322,"Centre St"),
                     (105,441,"Broadway"),(272,508,"Lower Manhattan"),
                     (107,568,"Fulton St")):
        base.label(d,(x,y),text,14,"#777873" if text!="City Hall Park" else "#4d724e",True,"mm")
    for x,y,t,color in ((223,159,"M","#438bc7"),(276,214,"P","#5e9c63"),(80,306,"M","#438bc7"),
                        (160,482,"M","#438bc7"),(254,454,"P","#5e9c63")):
        d.ellipse((x-9,y-9,x+9,y+9),fill=color,outline="white",width=2)
        base.label(d,(x,y),t,10,"white",True,"mm")
    return street


def phone_cutout(image,source,region,radius):
    x,y,x2,y2=region
    patch=source.crop(region)
    mask=Image.new("L",patch.size)
    ImageDraw.Draw(mask).rounded_rectangle((0,0,patch.width-1,patch.height-1),radius,fill=255)
    image.paste(patch,(x,y),mask)


@lru_cache(maxsize=None)
def mobile_plate(state):
    time=(1,3.12,4.01,5.09,9,12)[state]
    raw=subprocess.check_output([str(base.FF),"-v","error","-ss",str(time),"-i",str(MOBILE_REFERENCE),
                                 "-frames:v","1","-vf","scale=360:782","-f","image2pipe","-c:v","png","-"])
    source=Image.open(io.BytesIO(raw)).convert("RGB")
    phone_frame=source.copy()
    if state in (0,4,5):
        top=47 if state==0 else 116
        bottom=702
        phone_frame.paste(phone_street_map().resize((360,bottom-top),Image.Resampling.LANCZOS),(0,top))
        d=ImageDraw.Draw(phone_frame)
        if state==0:
            d.rectangle((0,0,359,47),fill="#f7f8f9")
            phone_cutout(phone_frame,source,(96,11,237,48),19)
            base.label(d,(26,19),"10:24",15,base.INK,True)
            d.arc((290,21,307,36),195,344,fill=base.INK,width=2)
            d.arc((293,25,304,34),195,344,fill=base.INK,width=2)
            d.rounded_rectangle((311,22,332,32),radius=2,outline=base.INK,width=1)
            d.rectangle((314,24,327,30),fill=base.INK)
        y=350 if state==0 else 411
        if state==0:
            d.ellipse((154,y-26,206,y+26),fill="#c8e3fa")
        d.ellipse((170,y-10,190,y+10),fill="#347be0",outline="white",width=3)
        rise=0 if state==0 else 60
        d.rounded_rectangle((9,68+rise,351,114+rise),radius=22,fill="#c2c4c2")
        d.rounded_rectangle((9,65+rise,351,109+rise),radius=22,fill="white")
        d.ellipse((24,79+rise,34,89+rise),outline=base.INK,width=2)
        d.line((33,88+rise,39,94+rise),fill=base.INK,width=2)
        base.label(d,(50,78+rise),"Search by place or address",16,base.MUTED)
        for box in ((312,122+rise,353,164+rise),(312,167+rise,352,206+rise)):
            phone_cutout(phone_frame,source,box,20)
        d.rectangle((0,653,359,702),fill="#e9e6df")
        for box in ((40,659,143,693),(150,659,266,693),(277,657,352,695)):
            phone_cutout(phone_frame,source,box,18)
        d.ellipse((8,672,29,693),fill="white",outline="#2884da",width=2)
        base.label(d,(18,682),"i",14,"#2884da",True,"mm")
    original=read_plate("17-"+str(state)).copy()
    pane=phone_frame.resize((286,618),Image.Resampling.LANCZOS)
    mask=Image.new("L",pane.size)
    ImageDraw.Draw(mask).rounded_rectangle((0,0,pane.width-1,pane.height-1),26,fill=255)
    original.paste(pane,(522,214),mask)
    return original


def phone(image, state, x, y, width):
    original = mobile_plate(state).crop((507,206,823,841))
    height = round(width*original.height/original.width)
    mask = Image.new("L",(width,height))
    ImageDraw.Draw(mask).rounded_rectangle((0,0,width,height),round(width*.13),fill=255)
    image.paste(original.resize((width,height),Image.Resampling.LANCZOS),(x,y),mask)
    return height


def badge(image, symbol, x, y, size, palette, active=True):
    """Flat cartoon artwork with a consistent outline weight and simple color fills."""
    color,ink=palette if active else ("#a2aec5","#5a6e8b")
    tint=tuple(round(.19*c+.81*255) for c in rgb(color))
    icon=Image.new("RGBA",(100,100))
    d=ImageDraw.Draw(icon)
    d.rounded_rectangle((3,3,96,96),radius=28,fill=tint,outline=ink,width=4)
    if symbol=="alert":
        d.polygon(((50,23),(77,70),(23,70)),fill=color,outline=ink,width=4)
        d.rounded_rectangle((47,39,53,56),radius=3,fill=ink)
        d.ellipse((47,60,53,66),fill=ink)
    elif symbol in ("list","note"):
        d.rounded_rectangle((29,22,71,77),radius=8,fill="white",outline=ink,width=4)
        d.rounded_rectangle((40,18,60,29),radius=5,fill=color,outline=ink,width=3)
        for yy in (41,52,63):
            d.ellipse((36,yy-2,41,yy+3),fill=color,outline=ink,width=1)
            d.line((46,yy,63,yy),fill=ink,width=3)
    elif symbol=="check":
        d.ellipse((24,24,76,76),fill=color,outline=ink,width=4)
        d.line(((35,51),(45,62),(65,40)),fill=ink,width=6,joint="curve")
    elif symbol=="phone":
        d.rounded_rectangle((34,19,66,80),radius=7,fill=color,outline=ink,width=4)
        d.rounded_rectangle((39,27,61,69),radius=2,fill="white")
        d.ellipse((47,73,53,77),fill=ink)
    elif symbol=="mail":
        d.rounded_rectangle((22,30,78,70),radius=7,fill="white",outline=ink,width=4)
        d.polygon(((25,34),(50,55),(75,34)),fill=color)
        d.line(((25,34),(50,55),(75,34)),fill=ink,width=4,joint="curve")
    else:
        d.rounded_rectangle((22,27,78,65),radius=10,fill=color,outline=ink,width=4)
        d.polygon(((34,63),(35,75),(48,65)),fill=color)
        d.line(((33,64),(35,75),(49,65)),fill=ink,width=4,joint="curve")
        for x0 in (39,50,61):
            d.ellipse((x0-2,44,x0+2,48),fill=ink)
    icon=icon.resize((size,size),Image.Resampling.LANCZOS)
    image.paste(icon,(x-size//2,y-size//2),icon)


def ribbon(image, labels, selected, y=800):
    d = ImageDraw.Draw(image)
    event=labels[0]=="SOS sent"
    palettes=(("#fb746a","#be294c"),("#857aff","#3445ba"),("#38d1b0","#08766b")) if event else (
        ("#ff9b55","#ba4c2c"),("#a08aff","#6941ba"),("#48cbec","#087890"))
    marks=("alert","list","check") if event else ("list","mail","text")
    for i,x in enumerate((356,960,1564)):
        if i < 2:
            for node in range(x+51,x+568,16):
                d.ellipse((node-2,y-2,node+2,y+2),fill="#98add0")
    for i,(x,name) in enumerate(zip((356,960,1564),labels)):
        badge(image,marks[i],x,y,70,palettes[i],i<=selected)
        base.label(d,(x,y+55),name,25,palettes[i][1] if i<=selected else "#556983",True,"mm")


def demo_overview(original):
    """Rebuild the Overview panels from the populated prototype with fictional records."""
    overview=original.copy()
    d=ImageDraw.Draw(overview)
    d.rectangle((493,349,1714,841),fill="#edf2f7")
    panels=((503,357,888,621),(900,357,1285,621),(1297,357,1706,621),
            (503,633,1285,838),(1297,633,1706,838))
    for rect,title in zip(panels,("Info Alerts","Action Alerts","Files","Live Map","Collects")):
        base.box(d,rect,"white",10,"#dbe5ef")
        base.label(d,(rect[0]+15,rect[1]+12),title,22,base.INK,True)
    for x in (861,1258,1678):
        d.ellipse((x-10,374,x+2,386),outline="#516179",width=2)
        d.line((x,385,x+6,391),fill="#516179",width=2)
    d.line(((1630,387),(1630,375),(1624,380),(1630,374),(1636,380)),fill="#516179",width=2)
    d.line((1623,390,1637,390),fill="#516179",width=2)

    d.ellipse((674,450,725,501),fill="#2856d9")
    base.label(d,(699,474),"i",36,"white",True,"mm")
    base.label(d,(699,528),"No info alerts",22,base.INK,True,"mm")
    base.label(d,(699,560),"Info alerts you receive will appear here.",16,base.MUTED,False,"mm")

    for i,(title,detail,when,status) in enumerate((
        ("SOS Action Alert","Kelly’s Smartphone","Yesterday at 10:33 PM","Unassigned"),
        ("SOS Action Alert","Jordan’s Smartphone","Yesterday at 10:31 PM","Unassigned"),
        ("SOS Action Alert","Alex’s Smartphone","Yesterday at 10:24 PM","Unassigned"),
        ("Note Submitted Action Alert","City Hall inspection note","Yesterday at 9:42 PM","Assigned"),
    )):
        y=407+i*53
        d.ellipse((914,y+5,952,y+43),fill="#de4338" if i<3 else "#e6a020")
        if i<3:
            base.label(d,(933,y+25),"SOS",13,"white",True,"mm")
        else:
            base.icon(d,"note",933,y+25,24,"white")
        base.label(d,(962,y),title,16,base.INK,True)
        base.label(d,(1268,y+(20 if i==3 else 2)),when,12,base.MUTED,False,"ra")
        base.label(d,(962,y+19),detail,14,base.MUTED)
        base.label(d,(962,y+35),status,13,base.MUTED)

    for i,(title,info,kind) in enumerate((
        ("Lower_Manhattan_Site_Log.txt","TXT · 162 KB · 4:33 AM","TXT"),
        ("Downtown_Field_Office_A.zip","ZIP · 145 MB · 4:29 AM","ZIP"),
        ("Downtown_Field_Office_B.zip","ZIP · 367 MB · 4:20 AM","ZIP"),
        ("Demo_Project_Notes.txt","TXT · 1 KB · 3:52 AM","TXT"),
    )):
        y=412+i*51
        base.box(d,(1315,y+4,1346,y+37),"#2c3b54",5)
        base.label(d,(1331,y+19),kind,10,"white",True,"mm")
        base.label(d,(1357,y+2),title,16,base.INK,True)
        base.label(d,(1357,y+24),info,14,base.MUTED)
        base.label(d,(1677,y+16),"···",18,base.MUTED,True,"mm")

    overview.paste(satellite_map(769,155,"overview"),(511,679))
    d=ImageDraw.Draw(overview)
    base.box(d,(520,688,552,720),"white",7)
    d.rounded_rectangle((526,699,537,707),radius=3,outline=base.INK,width=2)
    d.rounded_rectangle((535,699,546,707),radius=3,outline=base.INK,width=2)
    d.line((532,703,540,703),fill=base.INK,width=2)
    base.box(d,(945,687,1266,722),"white",7)
    d.ellipse((957,697,966,706),outline=base.INK,width=2)
    d.line((965,705,970,710),fill=base.INK,width=2)
    base.label(d,(980,694),"Search by address or lat/lon",16,base.MUTED)
    d.line((1244,697,1254,707),fill=base.INK,width=2)
    d.line((1254,697,1244,707),fill=base.INK,width=2)
    base.box(d,(1234,747,1266,819),"white",7)
    for y in (760,783):
        d.line((1244,y,1256,y),fill=base.INK,width=2)
    d.line((1250,754,1250,766),fill=base.INK,width=2)
    d.line(((1242,804),(1250,800),(1258,804),(1250,808),(1242,804)),fill=base.INK,width=2)
    d.line(((1242,809),(1250,813),(1258,809)),fill=base.INK,width=2)
    for x,y,fill,text in ((738,783,"#d83f42","!"),(852,740,"#1678df","3"),(1057,777,"#13835d","✓")):
        d.ellipse((x-12,y-12,x+12,y+12),fill=fill,outline="white",width=2)
        if text=="✓":
            d.line(((x-5,y),(x-1,y+4),(x+6,y-4)),fill="white",width=2)
        else:
            base.label(d,(x,y),text,13,"white",True,"mm")

    for i,when in enumerate(("10:33 PM","10:31 PM")):
        x=1307+196*i
        base.box(d,(x,680,x+190,833),"#141922",7)
        base.box(d,(x+8,688,x+43,709),"#d8453a",4)
        base.label(d,(x+25,698),"SOS",11,"white",True,"mm")
        base.label(d,(x+48,689),"Yesterday · "+when,12,"white")
        for bar in range(59):
            jitter=((bar*17+i*13)%23+3)/26
            envelope=1-abs(bar-29)/37
            h=round(3+35*jitter*envelope)
            at=x+8+bar*3
            d.line((at,760-h,at,760+h),fill="#e0e8f2",width=1)
        d.ellipse((x+77,741,x+114,778),fill="#e7edf6",outline="white",width=2)
        d.polygon(((x+91,751),(x+91,768),(x+103,759)),fill="#334761")
        base.label(d,(x+9,806),("Kelly’s Smartphone","Jordan’s Smartphone")[i],13,"white")
    return overview

def populate_projects(original):
    image=original.copy()
    d=ImageDraw.Draw(image)
    for n,date in enumerate(("2027-06-30","2027-03-31","2027-01-31")):
        base.label(d,(1383,495+n*62),date,15,base.MUTED)
    return image


@lru_cache(maxsize=None)
def rules_plate(active, drawer=False, bell=False):
    """Prototype Rules table and its Activity drawer, with fictional project records."""
    image=read_plate("19-0-toolbar" if drawer or bell else "01-2-toolbar").copy()
    d=ImageDraw.Draw(image)
    d.rectangle((492,350,1713,841),fill="#f0f4f6")
    base.box(d,(501,355,1706,834),"white",12,"#e3e9ef")
    d.ellipse((522,384,536,398),outline="#46546a",width=2)
    d.line((534,396,542,404),fill="#46546a",width=2)
    base.label(d,(552,379),"Search by rule name",19,"#768393")
    d.ellipse((1612,359,1663,414),fill="#2858db")
    d.line((1626,386,1649,386),fill="white",width=2)
    d.line((1637,375,1637,397),fill="white",width=2)

    d.line((502,415,1704,415),fill="#e5eaf0")
    for x,title in ((572,"Rule Name"),(839,"Status"),(971,"Alert Forward"),
                    (1093,"Created"),(1188,"Trigger"),(1313,"Device Type"),(1512,"Device Model")):
        base.label(d,(x,425),title,15,"#526176",True)
    d.line(((1151,431),(1151,440),(1147,437),(1151,441),(1155,437)),fill="#41516b",width=2)
    for x in (1674,1680,1686):
        d.rectangle((x,426,x+3,438),fill="#334257")
    d.rectangle((524,427,538,441),outline="#677687",width=1)

    examples=(
        ("Downtown intake note","2026-12-15","Note Submitted","","",False),
        ("Vehicle tracker","2026-12-14","Device Specific","Tracker","Demo Tracker",False),
        ("City Hall boundary","2026-12-12","Geofence","Smartphone, Tracker","Demo Phone",False),
        ("Shift device events","2026-12-11","Device Specific","Smartphone","Demo Phone",False),
        ("Site photo check","2026-12-10","Collect","Smartphone","Demo Phone",False),
        ("Morning check-in","2026-12-09","Check-in","Smartphone, Smartwatch","Demo Watch",False),
        ("Weather advisory","2026-12-08","FEMA IPAWS","","",False),
        ("Station approach","2026-12-07","Proximity","Smartphone, Tracker","Demo Tracker",True),
        ("Downtown route","2026-12-06","Route","Smartphone","Demo Phone",False),
    )
    rows=(("SOS","2026-12-17","SOS","Smartphone","Demo Phone",False),*examples[:8]) if active else examples
    for i,(name,created,trigger,device,model,forward) in enumerate(rows):
        y=448+i*38
        d.line((503,y,1704,y),fill="#e6ebef")
        d.rectangle((524,y+12,538,y+26),outline="#6e7b8b",width=1)
        base.label(d,(572,y+10),name,16,base.INK,name=="SOS")
        is_active=active and i==0
        base.box(d,(835,y+7,947,y+31),"#188a4a" if is_active else "#ffc34a",8)
        base.label(d,(891,y+19),"Active" if is_active else "Inactive",14,
                   "white" if is_active else "#542d00",True,"mm")
        if forward:
            d.ellipse((978,y+11,995,y+28),fill="#7d8fa5")
            d.line(((982,y+20),(985,y+23),(991,y+15)),fill="white",width=2)
        base.label(d,(1093,y+11),created,14,base.INK)
        base.label(d,(1188,y+10),trigger,15,base.INK)
        base.label(d,(1313,y+11),device,14,base.INK)
        base.label(d,(1512,y+11),model,14,base.INK)
        for x in (1676,1681,1686):
            d.ellipse((x,y+18,x+2,y+20),fill="#314157")
    d.line((504,790,1704,790),fill="#e5eaf0")
    base.label(d,(1322,805),"Items per page:",13,base.MUTED)
    base.box(d,(1412,797,1469,824),"white",4,"#dbe2eb")
    base.label(d,(1423,803),"25",14,base.INK)
    d.line(((1450,809),(1454,813),(1458,809)),fill="#516077",width=2)
    base.label(d,(1491,805),"1–10 of 10" if active else "1–9 of 9",13,base.MUTED)
    if active:
        base.box(d,(1705,449,1709,650),"#b6c0cb",2)
    for x,direction in ((1590,-1),(1615,-1),(1660,1),(1684,1)):
        d.line(((x-3*direction,805),(x+2*direction,811),(x-3*direction,817)),fill="#a1adbd",width=2)
    if drawer:
        activity_drawer(image)
    return image


def activity_drawer(image):
    d=ImageDraw.Draw(image)
    d.rectangle((1401,310,1406,839),fill="#e3e9ee")
    base.box(d,(1407,310,1714,841),"white",9,"#e0e7ef")
    base.label(d,(1420,320),"Activity",26,base.INK,True)
    d.rectangle((1613,327,1627,338),outline="#465369",width=2)
    d.line(((1613,327),(1620,333),(1627,327)),fill="#465369",width=2)
    d.rectangle((1644,327,1655,338),fill="#465369")
    d.line((1680,327,1692,339),fill="#465369",width=2)
    d.line((1692,327,1680,339),fill="#465369",width=2)
    rows=(
        ("SOS Action Alert","SOS alert triggered from","Kelly’s Smartphone","10:24 AM","sos"),
        ("Download available","Demo_Project_Export.zip","","9:40 AM","download"),
        ("Canceled Broadcast","Downtown safety drill","","Yesterday","warning"),
        ("Respond to Broadcast","City Hall status check","","Yesterday","warning"),
        ("Respond to Broadcast","Field office roll call","","Monday","warning"),
        ("Respond to Broadcast","Downtown readiness check","","Monday","warning"),
        ("Updated Broadcast","Project weather advisory","","Monday","warning"),
    )
    for i,(title,line,detail,when,symbol) in enumerate(rows):
        y=357+i*66
        color={"sos":"#df443e","download":"#167adc","warning":"#e8a21c"}[symbol]
        if symbol=="sos":
            d.ellipse((1414,y+28,1420,y+34),fill="#2452d9")
        d.ellipse((1426,y+14,1460,y+48),fill=color)
        if symbol=="sos":
            base.label(d,(1443,y+31),"SOS",12,"white",True,"mm")
        elif symbol=="download":
            d.line((1443,y+22,1443,y+36),fill="white",width=2)
            d.line(((1438,y+32),(1443,y+37),(1448,y+32)),fill="white",width=2)
        else:
            d.polygon(((1443,y+20),(1453,y+39),(1433,y+39)),outline="white",width=2)
            d.line((1443,y+26,1443,y+32),fill="white",width=2)
            d.point((1443,y+35),fill="white")
        base.label(d,(1470,y+7),title,16,base.INK,True)
        base.label(d,(1699,y+9),when,11,base.MUTED,False,"ra")
        base.label(d,(1470,y+27),line,13,base.MUTED)
        if detail:
            base.label(d,(1470,y+44),detail,13,base.MUTED)
    base.box(d,(1706,361,1710,514),"#b8c2cd",2)


def compose(stem, mode, time):
    """Return the presentation frame and a screen-space action target."""
    name = stem.removesuffix("-toolbar")
    index, stage = map(int,name.split("-")) if re.match(r"^\d",name) else (-1,0)
    original = read_plate(stem)
    if (index,stage)==(1,1):
        original=demo_overview(original)
    elif (index,stage)==(1,0):
        original=populate_projects(original)
    elif (index,stage)==(1,2):
        original=rules_plate(False)
    elif index==19 or (index,stage)==(16,1):
        original=rules_plate(True,drawer=index==19 and stage==1,bell=index==19)
    section = "reference" if mode=="reference" else "event" if index==17 or (index==0 and stage==0) else "delivery" if index>=18 or index==-1 else "setup"
    image = background(section).copy()
    accent,tint,_ = COLORS[section]
    d = ImageDraw.Draw(image)
    layout = None

    if index == 0:
        header(image,"Set Up a Rule, Receive an Alert",section)
        rect=(205,229,1715,843)
        pane=rules_plate(True,drawer=stage==2,bell=stage==2).crop(rect)
        layout=(rect,card(image,pane,(147,217),1210))
        phone(image,0 if stage==0 else 5,1456,208,263)
        ribbon(image,("SOS sent","Active Rule matches","Kelly receives the alert"),stage,794)
    elif index == -1:
        channel=("Activity","Email","SMS").index({"end-activity":"Activity","end-email":"Email","end-sms":"SMS"}[name])
        header(image,"Rule active. Alert received.","delivery",2)
        items=(("Activity",rules_plate(True,drawer=True),(1409,314,1713,484)),
               ("Email",read_plate("20-0"),(514,364,955,630)),
               ("SMS",read_plate("21-0"),(288,316,1178,744)))
        for i,(label,plate,rect) in enumerate(items):
            x=150+i*550
            base.label(d,(x,270),label,34,accent if i<=channel else base.MUTED,True)
            crop=plate.crop(rect)
            crop.thumbnail((500,290),Image.Resampling.LANCZOS)
            card(image,crop,(x,338),crop.width,accent if i==channel else "#cddeea")
        ribbon(image,("Activity","Email","SMS"),channel,800)
    elif mode == "reference":
        if index == 3:
            header(image,"The Nine Triggers","reference")
            card(image,original.crop((205,229,1715,475)),(165,245),1590)
            for i,title in enumerate(REFERENCE_TITLES):
                x,y=165+(i%3)*550,560+(i//3)*95
                base.box(d,(x,y,x+484,y+68),"white",16,"#d7cbed",2)
                base.label(d,(x+22,y+17),title,27,accent,True)
        else:
            header(image,base.TITLES[index],"reference")
            card(image,original.crop((205,416,1715,478)),(167,230),1586)
            if index in (7,8,9):
                image.paste(satellite_map(990,478,"reference"),(773,364))
                base.box(d,(158,378,704,816),"white",24,"#d7cbed",2)
                d=ImageDraw.Draw(image)
                base.label(d,(196,416),"MAP ELEMENTS",25,accent,True)
                base.label(d,(196,466),("Geofence","Point of Interest","Route")[index-7],45,base.INK,True)
                badge(image,"alert" if index==7 else "check",233,690,74,
                      (("#9c7efa","#6846b8"),("#3dbfde","#156c99"),("#ffab6c","#bd5631"))[index-7])
                text=("Phone relative to the boundary","Phone distance from the POI","Phone relative to the route")[index-7]
                base.label(d,(196,548),text,26,base.MUTED)
                if index==7:
                    area=((1117,644),(1172,471),(1370,451),(1487,539),(1425,720),(1262,747))
                    d.polygon(area,outline="white",width=12)
                    d.polygon(area,outline=accent,width=7)
                elif index==8:
                    d.ellipse((1135,451,1433,749),outline="white",width=11)
                    d.ellipse((1138,454,1430,746),outline=accent,width=5)
                    d.ellipse((1272,588,1296,612),fill=accent,outline="white",width=3)
                    d.line((1190,674,1284,600),fill="white",width=6)
                    d.line((1190,674,1284,600),fill=accent,width=3)
                else:
                    route=((1111,731),(1212,651),(1330,625),(1401,505),(1518,479))
                    d.line(route,fill="white",width=14,joint="curve")
                    d.line(route,fill=accent,width=8,joint="curve")
            else:
                label_map = {
                    4: ("Kelly’s Smartphone","Check-in sent","phone"),
                    5: ("Kelly’s Smartphone","Collect submitted","phone"),
                    6: ("Project Notes","New Note submitted","note"),
                    10: ("Kelly’s Smartphone","SOS sent","phone"),
                    11: ("Kelly’s Smartphone","Configured device event","phone"),
                    12: ("FEMA IPAWS","Incoming alert matches conditions","alert"),
                }
                origin,result,symbol=label_map[index]
                base.box(d,(180,378,1740,801),"white",28,"#d8cdec",2)
                for node in range(508,1410,20):
                    d.ellipse((node-2,558,node+2,562),fill="#b5a8d8")
                badge(image,symbol,430,560,105,("#a488ff","#5e3cad"))
                badge(image,"alert" if index in (10,12) else "check",1490,560,105,
                      ("#fa826e","#bc3255") if index in (10,12) else ("#4cd2ad","#087465"))
                base.label(d,(430,650),origin,32,base.INK,True,"mm")
                base.label(d,(1490,650),result,30,base.INK,True,"mm")
                if index==12:
                    base.label(d,(430,700),"App registration optional",26,base.MUTED,False,"mm")
    elif index == 17:
        header(image,"Send SOS on the Phone","event",1)
        phone(image,stage,346,217,326)
        rect=(540,725,807,770) if stage==0 else (549,428,781,637) if stage<=3 else (525,260,805,302)
        heading=("Tap SOS","Countdown","Countdown","Countdown","Checking SOS Status…","SOS initiated")[stage]
        base.label(d,(1172,331),heading,42,accent,True,"mm")
        area=card(image,mobile_plate(stage).crop(rect),(1012,398),320 if 1<=stage<=3 else 540,accent)
        phone_control=(747 if stage==0 else 533 if stage<=3 else 279)
        inset_control=phone_control
        phone_y=217+round((phone_control-206)*326/316)
        inset_y=area[1]+round((inset_control-rect[1])*(area[2]-area[0])/(rect[2]-rect[0]))
        d.line((675,phone_y,830,phone_y,1008,inset_y),fill=accent,width=3)
        if stage==0:
            layout=((507,206,823,841),(346,217,672,872))
    elif index == 18:
        header(image,"From SOS to Kelly’s Activity","delivery",2)
        rect=(205,229,1715,843)
        plate=rules_plate(True,drawer=stage==1,bell=stage==1)
        layout=(rect,card(image,plate.crop(rect),(147,217),1210))
        phone(image,5,1454,214,260)
        ribbon(image,("SOS sent","Active Rule matches","Kelly receives the alert"),1+stage,795)
    elif index in (20,21):
        header(image,base.TITLES[index],"delivery",2)
        if index==20:
            rect=(244,232,1230,824)
            layout=(rect,card(image,original.crop(rect),(252,226),1000,"#9bd6cb"))
            base.box(d,(1297,365,1746,600),"white",26,"#a3d8cf",2)
            badge(image,"mail",1367,434,69,("#a08aff","#6941ba"))
            base.label(d,(1420,405),"Outlook",35,base.INK,True)
            base.label(d,(1331,490),"Kelly",30,base.INK,True)
            base.label(d,(1331,532),"kelly@example.com",24,base.MUTED)
        else:
            base.box(d,(1113,218,1431,888),"#13264a",42)
            base.box(d,(1124,230,1420,875),"white",33)
            base.label(d,(1272,266),"Kelly",31,base.INK,True,"mm")
            base.label(d,(1272,301),"+1 (212) 555-0142",17,base.MUTED,False,"mm")
            for i,text in enumerate(("SOS Action Alert","Live Link","New York City, NY","Additional Info")):
                y=335+i*105
                base.box(d,(1149,y,1396,y+67),"#e9f4f4",13)
                base.label(d,(1272,y+32),text,22,accent if i%2 else base.INK,True,"mm")
            rect=(285,319,1181,744)
            layout=(rect,card(image,original.crop(rect),(175,330),814,"#9bd6cb"))
            d.line((995,538,1102,538),fill=accent,width=3)
    else:
        title = "Choose a Trigger" if index==3 else base.TITLES[index]
        header(image,title,section,2 if index>=19 else 0)
        key=f"{index:02}-{stage}"
        bottom=842 if index==16 and stage==1 else PANEL_BOTTOM[index]
        bottom=843 if index==1 else bottom
        rect=(205,229,1715,bottom)
        plate=original.crop(rect)
        if key in DETAILS:
            region, detail=DETAILS[key]
            bounds=card(image,plate,(155,250),1067)
            focus=target(region,bounds,rect)
            lx,ly=1280,430
            d=ImageDraw.Draw(image)
            base.label(d,(lx,ly-63),detail,31,accent,True)
            x1,y1,x2,y2=focus
            d.line((x2,(y1+y2)//2,1250,(y1+y2)//2,1250,ly+38,1268,ly+38),fill=accent,width=3)
            card(image,original.crop(region),(lx,ly),490,accent,13)
        else:
            bounds=card(image,plate,(155,225),1610)
        layout=(rect,bounds)

    d=ImageDraw.Draw(image)
    d.line((195,909,1725,909),fill="#c2d0e8",width=3)
    d.line((195,909,195+round(1530*time),909),fill=accent,width=4)
    return image,layout


def duration(path):
    data=path.read_bytes()
    offset=data.index(b"mvhd")
    if data[offset+4] != 0:
        raise ValueError(f"Unexpected movie header in {path.name}")
    scale,ticks=struct.unpack_from(">II",data,offset+16)
    return round(ticks*FPS/scale)


def source_shots():
    shots=[]
    start=0
    for name in re.findall(r"file '([^']+)'",(SOURCE/"toolbar-concat.txt").read_text()):
        path=SOURCE/name
        end=start+duration(path)
        shots.append((path.stem,start,end))
        start=end
    if start != 6264:
        raise ValueError(f"Expected 6264 approved frames, found {start}")
    return shots


def mapping(shots):
    bounds={stem.removesuffix("-toolbar"):start for stem,start,_ in shots}
    # Move the trigger walkthrough, including its introductory sentence, after the recap.
    look_up=round(29.20*FPS)
    main_resumes=bounds["13-0"]
    return ((0,look_up,"main"),(main_resumes,6264,"main"),(look_up,main_resumes,"reference"))


def timecode(value):
    hours,minutes,seconds=re.split(":",value.replace(",","."))
    return int(hours)*3600+int(minutes)*60+float(seconds)


def repack(shots, ranges):
    playlist=[]
    edits=[]
    offset=0
    for cut_in,cut_out,mode in ranges:
        edits.append((cut_in,cut_out,offset))
        for stem,start,end in shots:
            a,b=max(start,cut_in),min(end,cut_out)
            if a<b:
                playlist.append((stem,mode,offset+a-cut_in,offset+b-cut_in))
        offset+=cut_out-cut_in
    return playlist,edits


def synchronize_shots(playlist):
    starts=[round(TRANSITIONS[stem.removesuffix("-toolbar")]*FPS)
            if mode=="main" and stem.removesuffix("-toolbar") in TRANSITIONS else start
            for stem,mode,start,_ in playlist]
    rebuilt=[]
    alternate=round(88.40*FPS)
    for i,(stem,mode,_,original_end) in enumerate(playlist):
        start=starts[i]
        end=starts[i+1] if i+1<len(starts) else original_end
        if end<=start:
            raise ValueError(f"Unordered cut at {stem}")
        if stem=="16-1-toolbar":
            rebuilt.extend(((stem,mode,start,alternate),("16-0",mode,alternate,end)))
        else:
            rebuilt.append((stem,mode,start,end))
    return rebuilt


def smooth_sos():
    """Tighten letter spacing on the approved Ava stem within each existing phrase."""
    inputs=base.PROJECT/"flows/project-subsite-sos-action-alert-ava-words.json"
    words=json.loads(inputs.read_text(encoding="utf-8"))
    working=OUT/"voice-source"
    working.mkdir(exist_ok=True)
    base.OUT=working
    aligned,rebuilt,_=base.splice_narration(words)
    base.OUT=OUT
    with wave.open(str(rebuilt),"rb") as source:
        params=source.getparams()
        original=source.readframes(params.nframes)
    with wave.open(str(SOURCE/"narration.wav"),"rb") as approved:
        if original!=approved.readframes(approved.getnframes()):
            raise ValueError("Rebuilt voice timing does not match the approved Ava stem")

    rate=params.framerate
    changes=[]
    occurrences=[]
    for i in range(len(aligned)-2):
        letters=aligned[i:i+3]
        if [word.lower().strip(".,?!") for word,_,_ in letters]!=["s","o","s"]:
            continue
        first=round(letters[0][1]*rate)
        last=round((letters[-1][1]+letters[-1][2])*rate)
        compact=[]
        cursor=first
        for (_,onset,duration),(_,next_onset,_) in zip(letters,letters[1:]):
            gap_start=round((onset+duration+.007)*rate)
            gap_end=round((next_onset-.010)*rate)
            if gap_end>gap_start:
                compact.append(original[cursor*2:gap_start*2])
                cursor=gap_end
        compact.append(original[cursor*2:last*2])
        spoken=b"".join(compact)
        # The longest spelling takes almost a second even with the internal pauses removed.
        # A mild tempo adjustment keeps that spelling clear without changing Ava's pitch.
        if len(spoken)/2/rate>.81:
            spoken=subprocess.check_output([str(base.FF),"-v","error","-f","s16le","-ar",str(rate),"-ac","1","-i",
                                            "-","-af","atempo=1.16","-f","s16le","-"],input=spoken)
        saving=(last-first)-len(spoken)//2
        if saving>0:
            # Return the removed time at a phrase boundary, not between the letters.
            gaps=[(aligned[j+1][1]-(aligned[j][1]+aligned[j][2]),aligned[j][1]+aligned[j][2])
                  for j in range(i+2,min(i+8,len(aligned)-1))]
            gap,at=next(((gap,at) for gap,at in gaps if gap>=.19),max(gaps))
            rest=round((at+max(0,gap)/2)*rate)
            changes.extend(((first,last,spoken),(rest,rest,bytes(saving*2))))
        occurrences.append((first/rate,last/rate,len(spoken)/2/rate))
    if len(occurrences)!=12:
        raise ValueError(f"Expected 12 SOS pronunciations, found {len(occurrences)}")
    output=[]
    position=0
    for start,end,payload in changes:
        if start<position:
            raise ValueError("Voice edits overlap")
        output.extend((original[position*2:start*2],payload))
        position=end
    output.append(original[position*2:])
    revised=b"".join(output)
    if len(revised)!=len(original):
        raise ValueError("Voice patch changed the timing of longer scenes")
    (OUT/"sos-pronunciation.json").write_text(json.dumps(occurrences,indent=2),encoding="utf-8")
    return params,revised,changes


def retime_voice(t, changes, rate):
    sample=t*rate
    shift=0
    for start,end,pcm in changes:
        if sample<start:
            break
        size=len(pcm)//2
        if start <= sample < end:
            return (start+shift+(sample-start)*size/(end-start))/rate
        shift+=size-(end-start)
    return (sample+shift)/rate


def captions(edits, voice_changes, rate):
    cues=[]
    filename=base.REPORTS/"360Plus_Set_Up_Rule_Receive_Alert_Ava_Wide_Final.en.srt"
    source=[]
    for block in filename.read_text(encoding="utf-8-sig").strip().split("\n\n"):
        _, times,*lines=block.splitlines()
        start,end=map(timecode,times.split(" --> "))
        text=" ".join(lines)
        if source and re.search(r"\bS(?: O)?$",source[-1][2]) and re.match(r"^(?:O )?S\b",text):
            prior,_,prior_text=source.pop()
            source.append((prior,end,prior_text+" "+text))
        else:
            source.append((start,end,text))
    for source_start,source_end,text in source:
        start=retime_voice(source_start,voice_changes,rate)
        end=retime_voice(source_end,voice_changes,rate)
        for cut_in,cut_out,offset in edits:
            if cut_in/FPS <= source_start < cut_out/FPS:
                shift=(offset-cut_in)/FPS
                if end>cut_out/FPS + .04:
                    raise ValueError("An edit crosses a spoken caption")
                cues.append((max(start,cut_in/FPS)+shift,min(end,cut_out/FPS)+shift,text.replace("S O S","SOS")))
                break
    return sorted(cues)


def bgr(color):
    return "".join(color[i:i+2] for i in (5,3,1))


def rectangle(position, style):
    x1,y1,x2,y2=position
    width,height=x2-x1,y2-y1
    return rf"{{\an7\pos({x1},{y1}){style}\p1}}m 0 0 l {width} 0 {width} {height} 0 {height} 0 0{{\p0}}"


def emphasis(events, times, focus, panel, mode, color):
    begin,end=times
    x1,y1,x2,y2=focus
    left,top,right,bottom=panel
    if not (left <= x1 < x2 <= right and top <= y1 < y2 <= bottom):
        raise ValueError(f"Focus {focus} falls outside panel {panel} at {begin}")
    if end-begin < .4:
        raise ValueError(f"Focus hold too short at {begin}")
    outline=rf"\1a&HFF&\3c&H{color}&\bord2.6\shad0\fad(140,180)"
    events.append((1,begin,end,rectangle(focus,outline)))
    if mode not in ("click","tap"):
        return None

    # The pointer tip has origin (0,0). The ring shares the exact same aim point.
    x,y=(x1+x2)//2,(y1+y2)//2
    press=begin+.44
    if mode=="click":
        cursor=(rf"{{\an7\move({x+62},{y+46},{x},{y},0,440)\1c&HFFFFFF&\3c&H35251A&"
                r"\bord2\shad1\fad(85,180)\p1}m 0 0 l 0 31 8 23 14 37 21 33 15 21 27 21{\p0}")
        events.append((3,begin,min(end,press+.42),cursor))
    ring=(rf"{{\an5\pos({x},{y})\1a&HFF&\3c&H{color}&\bord3\shad0\fad(25,280)"
          r"\t(0,390,\fscx230\fscy230)\p1}m 0 12 b 0 5 5 0 12 0 b 19 0 24 5 24 12 "
          r"b 24 19 19 24 12 24 b 5 24 0 19 0 12{\p0}")
    events.append((2,press,min(end,press+.41),ring))
    return round(press*FPS)


def signal(events, begin, seconds, points, color, persist=False):
    """Animate a single colored token along a visible route or editorial connection."""
    step=seconds/(len(points)-1)
    for i,((x,y),(xx,yy)) in enumerate(zip(points,points[1:])):
        at=begin+i*step
        move=rf"\move({x},{y},{xx},{yy},0,{round(1000*step)})"
        style=rf"{{\an5{move}\1c&H{color}&\3c&HFFFFFF&\bord3\shad1\fs29}}"
        events.append((2,at,at+step,style+"●"))
    if persist:
        x,y=points[-1]
        at=begin+seconds
        style=rf"{{\an5\pos({x},{y})\1c&H{color}&\3c&HFFFFFF&\bord3\shad1\fs29\fad(0,150)}}"
        events.append((2,at,at+.7,style+"●"))


def animate(events, start, end, layout, section, mode, stem):
    name=stem.removesuffix("-toolbar")
    section_color=bgr(COLORS[section][0])
    start,end=start/FPS,end/FPS
    clicks=[]
    if layout and mode=="main":
        original,panel=layout
        beats=UI_BEATS.get(name,())
        if name=="17-0":
            beats=((95.76,96.49,(737,729,806,765),"tap"),)
        for begin,hold,rect,kind in beats:
            a,b=max(start+.03,begin),min(end-.03,hold)
            if b<=a:
                continue
            projected=target(rect,panel,original)
            press=emphasis(events,(a,b),projected,panel,kind,section_color)
            if press is not None:
                clicks.append(press)
    # Transfer tokens only run along the dotted editorial rail, never through menus or text.
    connections={"00-1":((407,794),(910,794)),"00-2":((1012,794),(1514,794)),
                 "18-0":((407,795),(910,795)),"18-1":((1012,795),(1514,795)),
                 "end-email":((407,800),(910,800)),"end-sms":((1012,800),(1514,800))}
    if mode=="main" and name in connections:
        signal(events,start+.12,.7,connections[name],bgr("#7256df" if name.endswith(("1","email")) else "#00a191"))
    if mode=="reference" and name not in ("03-0",):
        routes={
            "07-0":((1020,675),(1127,629),(1228,571)),
            "08-0":((1043,733),(1139,691),(1207,653)),
            "09-0":((1111,731),(1212,651),(1330,625),(1401,505),(1518,479)),
        }
        timed=routes.get(name,((492,560),(1428,560)))
        signal(events,start+1.18,min(2.4,end-start-1.45),timed,section_color,persist=name in routes)
    return clicks

def render(sample):
    OUT.mkdir(parents=True,exist_ok=True)
    base.OUT=OUT
    shots=source_shots()
    playlist,edits=repack(shots,mapping(shots))
    playlist=synchronize_shots(playlist)
    reference_end=playlist[-1][-1]
    total=reference_end+FINAL_HOLD
    playlist.append(("end-sms-toolbar","closing",reference_end,total))
    if sample:
        names={"00-0-toolbar","00-2-toolbar","01-2-toolbar","16-1-toolbar","17-0",
               "18-1-toolbar","19-1-toolbar","end-sms-toolbar","07-0"}
        for stem,mode,start,_ in playlist:
            if stem in names:
                frame,_=compose(stem,mode,start/total)
                frame.save(OUT/f"inspect-{stem}.jpg",quality=93)
        return

    events=[]
    clicks=[]
    concat=["ffconcat version 1.0"]
    for n,(stem,mode,start,end) in enumerate(playlist):
        name=f"frame-{n:02}.jpg"
        image,layout=compose(stem,mode,start/total)
        image.save(OUT/name,quality=95,subsampling=0)
        section="reference" if mode=="reference" else "event" if stem.startswith("17-") else "delivery" if stem.startswith(("18-","19-","20-","21-","end-")) else "setup"
        if mode!="closing":
            clicks.extend(animate(events,start,end,layout,section,mode,stem))
        concat.extend((f"file '{name}'","option framerate 30",f"duration {(end-start)/FPS:.9f}"))
    concat.extend((f"file '{name}'","option framerate 30"))
    (OUT/"frames.ffconcat").write_text("\n".join(concat),encoding="utf-8")

    params,pcm,voice_changes=smooth_sos()
    cues=captions(edits,voice_changes,params.framerate)
    base.write_caption_track(cues)
    srt=OUT/(NAME+".en.srt")
    # Keep acronyms and short final phrases intact in the external subtitle file.
    srt.write_text("\n\n".join(f"{n}\n{base.stamp(a)} --> {base.stamp(b)}\n{text}"
                               for n,(a,b,text) in enumerate(cues,1))+"\n",encoding="utf-8")
    base.write_pointer_track([],[])
    with (OUT/"pointer.ass").open("a",encoding="utf-8") as track:
        for layer,a,b,event in events:
            if b>a:
                track.write(f"Dialogue: {layer},{base.ass_time(a)},{base.ass_time(b)},Pulse,,0,0,0,,{event}\n")

    per_frame=params.framerate//FPS*params.sampwidth
    pcm=pcm.ljust(total*per_frame,b"\0")
    voice=OUT/"narration.wav"
    with wave.open(str(voice),"wb") as wav:
        wav.setparams(params)
        wav.writeframes(b"".join(pcm[a*per_frame:b*per_frame] for a,b,_ in edits)
                        + bytes(FINAL_HOLD*per_frame))
    beats=[0]+[start for stem,_,start,_ in playlist if stem in
               ("01-0-toolbar","13-0","14-0","15-0","16-0","17-0","18-0-toolbar",
                "19-1-toolbar","20-0","21-0","end-activity-toolbar","04-0")]
    mix=base.mix_audio(beats+[total-base.END_FRAMES],clicks,voice)

    chapter_names={"01-0-toolbar":"Open Project Rules","02-0":"New Rule Details","13-0":"Configure the SOS Trigger",
                   "14-0":"Choose the Alert Type","15-0":"Add Recipients and Activate",
                   "17-0":"Send SOS on the Phone","19-0-toolbar":"Confirm Delivery"}
    chapters=[(0,"Set Up a Rule, Receive an Alert")]
    chapters.extend((start,chapter_names[stem]) for stem,mode,start,_ in playlist if stem in chapter_names)
    chapters.append((edits[-1][-1],"Trigger Reference: All Nine Options"))
    metadata=[";FFMETADATA1","title=360° Plus - Set Up a Rule, Receive an Alert"]
    for i,(frame,title) in enumerate(chapters):
        end=chapters[i+1][0] if i+1<len(chapters) else total
        metadata.extend(("[CHAPTER]","TIMEBASE=1/30",f"START={frame}",f"END={end}",f"title={title}"))
    (OUT/"chapters.ffmeta").write_text("\n".join(metadata),encoding="utf-8")

    dest=OUT/VIDEO.name
    cmd=[str(base.FF),"-hide_banner","-loglevel","error","-y","-f","concat","-safe","0",
         "-i","frames.ffconcat","-i",str(mix),"-i","chapters.ffmeta","-map","0:v","-map","1:a",
         "-map_chapters","2","-map_metadata","2","-vf","fps=30,ass=pointer.ass,ass=captions.ass",
         "-frames:v",str(total),"-c:v","libx264","-preset","veryfast","-crf","18","-pix_fmt","yuv420p",
         "-c:a","aac","-b:a","160k","-af","volume=2.5dB","-movflags","+faststart",str(dest)]
    subprocess.run(cmd,cwd=OUT,check=True)
    print(f"Rendered {total} frames across {len(playlist)} shots, {len(cues)} subtitle cues, "
          f"{len(clicks)} timed presses, and {len(chapters)} chapters.")


if __name__=="__main__":
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--sample",action="store_true",help="Export selected 1080p stills for visual review")
    render(parser.parse_args().sample)
