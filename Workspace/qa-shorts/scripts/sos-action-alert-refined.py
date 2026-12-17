"""Recut the approved v11 Rules flow using its clean prototype plates and Ava stem."""
import argparse
import importlib.util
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
OUT = base.PROJECT / "out/sos-refined-final"
NAME = "360Plus_Set_Up_Rule_Receive_Alert_Ava_Wide_Final_v12"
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
    "02-0": ((225, 416, 746, 482), "Name"),
    "13-0": ((250, 675, 681, 747), "Individual Devices"),
    "13-1": ((968, 547, 1354, 609), "Meet These Conditions"),
    "14-0": ((222, 477, 699, 601), "Alert Type"),
    "14-1": ((223, 501, 686, 573), "Include Live Link"),
    "15-0": ((1208, 389, 1697, 524), "User or AD Group"),
    "15-1": ((714, 384, 1196, 456), "Email Address"),
    "15-2": ((223, 385, 706, 458), "Mobile Number"),
    "15-3": ((233, 491, 833, 553), "Recipients"),
    "16-0": ((1353, 690, 1701, 746), "Save and Activate"),
    "16-1": ((535, 475, 872, 534), "Active"),
    "19-1": ((1303, 370, 1696, 473), "SOS Action Alert"),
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


def target(image, source_box, card_box, content_box):
    left, top, right, bottom = source_box
    x,y,x2,_ = card_box
    ratio = (x2-x)/(content_box[2]-content_box[0])
    return (round(x+(left-content_box[0])*ratio),round(y+(top-content_box[1])*ratio),
            round(x+(right-content_box[0])*ratio),round(y+(bottom-content_box[1])*ratio))


def phone(image, state, x, y, width):
    original = read_plate("17-"+str(state)).crop((507,206,823,841))
    height = round(width*original.height/original.width)
    mask = Image.new("L",(width,height))
    ImageDraw.Draw(mask).rounded_rectangle((0,0,width,height),round(width*.13),fill=255)
    image.paste(original.resize((width,height),Image.Resampling.LANCZOS),(x,y),mask)
    return height


def ribbon(image, labels, selected, y=800):
    d = ImageDraw.Draw(image)
    colors = ("#b82d42","#2452d9","#08786a")
    marks = ("alert","list","check") if labels[0]=="SOS sent" else ("list","mail","text")
    for i,(x, name) in enumerate(zip((356, 960, 1564), labels)):
        if i < 2:
            d.line((x+29,y,x+578,y),fill="#b4c6df",width=3)
        color=colors[i] if i <= selected else "#7386a6"
        d.ellipse((x-29,y-29,x+29,y+29),fill="white",outline=color,width=3)
        base.icon(d,marks[i],x,y,36,color)
        base.label(d,(x,y+48),name,25,color,True,"mm")


def compose(stem, mode, time):
    """Return the presentation frame and a screen-space action target."""
    name = stem.removesuffix("-toolbar")
    index, stage = map(int,name.split("-")) if re.match(r"^\d",name) else (-1,0)
    original = read_plate(stem)
    section = "reference" if mode=="reference" else "event" if index==17 or (index==0 and stage==0) else "delivery" if index>=18 or index==-1 else "setup"
    image = background(section).copy()
    accent,tint,_ = COLORS[section]
    d = ImageDraw.Draw(image)
    focus = None

    if index == 0:
        header(image,"Set Up a Rule, Receive an Alert",section)
        pane = read_plate("18-1-toolbar" if stage==2 else "18-0-toolbar").crop((885,350,1737,698))
        card(image,pane,(172,289),1138)
        phone(image,0 if stage==0 else 5,1456,208,263)
        ribbon(image,("SOS sent","Active Rule matches","Kelly receives the alert"),stage,794)
        focus=((1634,627,1706,666),(688,479,933,561),(151+769,432,1291,539))[stage]
    elif index == -1:
        channel=("Activity","Email","SMS").index({"end-activity":"Activity","end-email":"Email","end-sms":"SMS"}[name])
        header(image,"Rule active. Alert received.","delivery",2)
        items=(("Activity","19-1-toolbar",(1301,313,1702,511)),
               ("Email","20-0",(514,364,955,630)),("SMS","21-0",(288,316,1178,744)))
        for i,(label,key,rect) in enumerate(items):
            x=150+i*550
            base.label(d,(x,270),label,34,accent if i<=channel else base.MUTED,True)
            crop=read_plate(key).crop(rect)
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
                base.new_york_map(image,(773,364,990,478),1.02)
                base.box(d,(158,378,704,816),"white",24,"#d7cbed",2)
                d=ImageDraw.Draw(image)
                base.label(d,(196,416),"MAP ELEMENTS",25,accent,True)
                base.label(d,(196,466),("Geofence","Point of Interest","Route")[index-7],45,base.INK,True)
                text=("Phone relative to the boundary","Phone distance from the POI","Phone relative to the route")[index-7]
                base.label(d,(196,548),text,26,base.MUTED)
                if index==7:
                    d.polygon(((1117,644),(1172,471),(1370,451),(1487,539),(1425,720),(1262,747)),outline=accent,width=7)
                elif index==8:
                    d.ellipse((1135,451,1433,749),outline=accent,width=7)
                    d.ellipse((1272,588,1296,612),fill=accent,outline="white",width=3)
                    d.line((1190,674,1284,600),fill=accent,width=5)
                else:
                    d.line(((1111,731),(1212,651),(1330,625),(1401,505),(1518,479)),fill=accent,width=9,joint="curve")
                base.label(d,(797,393),"New York City, NY",24,base.INK,True)
            else:
                card(image,original.crop((375,556,1586,744)),(209,472),1502)
    elif index == 17:
        header(image,"Send SOS on the Phone","event",1)
        phone(image,stage,346,217,326)
        rect=(524,708,806,771) if stage==0 else (529,333,798,754) if stage<=3 else (525,241,805,298)
        heading=("Tap SOS","Countdown","Countdown","Countdown","Checking SOS Status…","SOS initiated")[stage]
        base.label(d,(1172,331),heading,42,accent,True,"mm")
        area=card(image,original.crop(rect),(1012,398),320 if 1<=stage<=3 else 540,accent)
        d.line((677,620,827,620,1004, min(area[3]-10,520)),fill=accent,width=3)
        if stage==0:
            focus=(1437,416,1552,511)
    elif index == 18:
        header(image,"From SOS to Kelly’s Activity","delivery",2)
        card(image,original.crop((885,350,1737,698)),(168,278),1175)
        phone(image,5,1454,214,260)
        ribbon(image,("SOS sent","Active Rule matches","Kelly receives the alert"),1+stage,795)
        focus=(464,479,826,607) if stage==0 else (929,409,1305,567)
    elif index in (20,21):
        header(image,base.TITLES[index],"delivery",2)
        if index==20:
            card(image,original.crop((244,232,1230,824)),(252,226),1000,"#9bd6cb")
            base.box(d,(1297,365,1746,600),"white",26,"#a3d8cf",2)
            base.icon(d,"mail",1367,434,63,accent)
            base.label(d,(1420,405),"Outlook",35,base.INK,True)
            base.label(d,(1331,494),"Open 360° Plus",31,accent,True)
            focus=(560,553,933,648)
        else:
            base.box(d,(1113,218,1431,888),"#13264a",42)
            base.box(d,(1124,230,1420,875),"white",33)
            base.label(d,(1272,273),"Kelly",31,base.INK,True,"mm")
            for i,text in enumerate(("SOS Action Alert","Live Link","New York City, NY","Additional Info")):
                y=335+i*105
                base.box(d,(1149,y,1396,y+67),"#e9f4f4",13)
                base.label(d,(1272,y+32),text,22,accent if i%2 else base.INK,True,"mm")
            card(image,original.crop((291,321,1175,742)),(175,330),814,"#9bd6cb")
            d.line((995,538,1102,538),fill=accent,width=3)
            focus=(186,341,975,413)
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
            focus=target(image,region,bounds,rect)
            lx,ly=1280,430
            d=ImageDraw.Draw(image)
            base.label(d,(lx,ly-63),detail,31,accent,True)
            x1,y1,x2,y2=focus
            d.line((x2,(y1+y2)//2,1250,(y1+y2)//2,1250,ly+38,1268,ly+38),fill=accent,width=3)
            card(image,original.crop(region),(lx,ly),490,accent,13)
        else:
            bounds=card(image,plate,(155,225),1610)
            old=base.POINTER_TARGETS.get((index,stage))
            if old and rect[0] <= old[0] <= rect[2] and rect[1] <= old[1] <= rect[3]:
                x,y=old
                focus=target(image,(x-18,y-18,x+18,y+18),bounds,rect)

    d=ImageDraw.Draw(image)
    d.line((195,909,1725,909),fill="#c2d0e8",width=3)
    d.line((195,909,195+round(1530*time),909),fill=accent,width=4)
    return image,focus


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


def captions(edits):
    cues=[]
    filename=base.REPORTS/"360Plus_Set_Up_Rule_Receive_Alert_Ava_Wide_Final.en.srt"
    for block in filename.read_text(encoding="utf-8-sig").strip().split("\n\n"):
        _, times,*lines=block.splitlines()
        start,end=map(timecode,times.split(" --> "))
        for cut_in,cut_out,offset in edits:
            if cut_in/FPS <= start < cut_out/FPS:
                shift=(offset-cut_in)/FPS
                if end>cut_out/FPS + .04:
                    raise ValueError("An edit crosses a spoken caption")
                text=" ".join(lines).replace("S O S","SOS")
                cues.append((start+shift,min(end,cut_out/FPS)+shift,text))
                break
    return sorted(cues)


def spotlight(events,start,end,focus,section,is_reference,stem):
    accent=COLORS[section][0]
    color="".join(accent[n:n+2] for n in (5,3,1))
    if focus:
        x1,y1,x2,y2=focus
        path=f"m 0 0 l {x2-x1} 0 {x2-x1} {y2-y1} 0 {y2-y1} 0 0"
        begin=start/FPS+.22
        hold=min(end/FPS-.12, begin+2.65)
        if hold>begin:
            vector=rf"{{\an7\pos({x1},{y1})\1a&HFF&\3c&H{color}&\bord3\shad0\fad(200,225)\p1}}{path}{{\p0}}"
            events.append((begin,hold,vector))
            cx,cy=(x1+x2)//2,(y1+y2)//2
            if stem in ("00-0-toolbar","16-0","17-0"):
                ring=(rf"{{\an5\pos({cx},{cy})\1a&HFF&\3c&H{color}&\bord3\fad(40,360)"
                      r"\t(0,480,\fscx210\fscy210)\p1}m 0 20 b 0 9 9 0 20 0 b 31 0 40 9 40 20 "
                      r"b 40 31 31 40 20 40 b 9 40 0 31 0 20{\p0}")
                events.append((begin+.38,min(hold,begin+.97),ring))
    # Carry the same pulse from the phone to the actual matching rule and notification.
    handoff={
        "00-1-toolbar":((1454,483),(964,483),(613,506)),
        "00-2-toolbar":((612,506),(887,506),(1088,436)),
        "18-0-toolbar":((1454,489),(1029,489),(738,511)),
        "18-1-toolbar":((736,511),(900,511),(1062,453)),
        "end-email-toolbar":((390,800),(960,800)),
        "end-sms-toolbar":((992,800),(1564,800)),
    }.get(stem)
    if handoff:
        for i,((x,y),(xx,yy)) in enumerate(zip(handoff,handoff[1:])):
            begin=start/FPS+.13+i*.34
            signal=rf"{{\an5\move({x},{y},{xx},{yy},0,340)\1c&H{color}&\3c&HFFFFFF&\bord3\shad0}}●"
            events.append((begin,begin+.34,signal))
    if is_reference and stem[:2] in ("07","08","09"):
        steps={"07":((1000,683),(1152,623),(1227,568)),
               "08":((1005,733),(1160,681),(1240,634)),
               "09":((1110,731),(1212,651),(1330,625),(1401,505),(1518,479))}[stem[:2]]
        step_time=min(1.25,(end-start)/FPS/(len(steps)+1))
        for i,((x,y),(xx,yy)) in enumerate(zip(steps,steps[1:])):
            begin=start/FPS+.55+i*step_time
            dot=rf"{{\move({x},{y},{xx},{yy},0,{round(1000*step_time)})\1c&H{color}&\3c&HFFFFFF&\bord4}}●"
            events.append((begin,begin+step_time,dot))
        begin=start/FPS+.55+(len(steps)-1)*step_time
        xx,yy=steps[-1]
        events.append((begin,end/FPS-.15,rf"{{\pos({xx},{yy})\1c&H{color}&\3c&HFFFFFF&\bord4\fad(0,180)}}●"))


def render(sample):
    OUT.mkdir(parents=True,exist_ok=True)
    base.OUT=OUT
    shots=source_shots()
    playlist,edits=repack(shots,mapping(shots))
    reference_end=playlist[-1][-1]
    total=reference_end+FINAL_HOLD
    playlist.append(("end-sms-toolbar","closing",reference_end,total))
    if sample:
        names={"00-0-toolbar","13-0","14-0","16-0","17-0","18-1-toolbar","19-1-toolbar","end-sms-toolbar","07-0"}
        for stem,mode,start,_ in playlist:
            if stem in names:
                frame,_=compose(stem,mode,start/total)
                frame.save(OUT/f"inspect-{stem}.jpg",quality=93)
        return

    events=[]
    concat=["ffconcat version 1.0"]
    for n,(stem,mode,start,end) in enumerate(playlist):
        name=f"frame-{n:02}.jpg"
        image,focus=compose(stem,mode,start/total)
        image.save(OUT/name,quality=95,subsampling=0)
        section="reference" if mode=="reference" else "event" if stem.startswith("17-") else "delivery" if stem.startswith(("18-","19-","20-","21-","end-")) else "setup"
        if mode!="closing":
            spotlight(events,start,end,focus,section,mode=="reference",stem)
        concat.extend((f"file '{name}'","option framerate 30",f"duration {(end-start)/FPS:.9f}"))
    concat.extend((f"file '{name}'","option framerate 30"))
    (OUT/"frames.ffconcat").write_text("\n".join(concat),encoding="utf-8")

    cues=captions(edits)
    base.write_caption_track(cues)
    srt=OUT/(NAME+".en.srt")
    # Keep acronyms and short final phrases intact in the external subtitle file.
    srt.write_text("\n\n".join(f"{n}\n{base.stamp(a)} --> {base.stamp(b)}\n{text}"
                               for n,(a,b,text) in enumerate(cues,1))+"\n",encoding="utf-8")
    base.write_pointer_track([],[])
    with (OUT/"pointer.ass").open("a",encoding="utf-8") as track:
        for a,b,event in events:
            if b>a:
                track.write(f"Dialogue: 0,{base.ass_time(a)},{base.ass_time(b)},Pulse,,0,0,0,,{event}\n")

    with wave.open(str(SOURCE/"narration.wav"),"rb") as wav:
        params=wav.getparams()
        per_frame=params.framerate//FPS*params.sampwidth
        pcm=wav.readframes(params.nframes).ljust(total*per_frame,b"\0")
    voice=OUT/"narration.wav"
    with wave.open(str(voice),"wb") as wav:
        wav.setparams(params)
        wav.writeframes(b"".join(pcm[a*per_frame:b*per_frame] for a,b,_ in edits)
                        + bytes(FINAL_HOLD*per_frame))
    beats=[0]+[start for stem,_,start,_ in playlist if stem in
               ("01-0-toolbar","13-0","14-0","15-0","16-0","17-0","18-0-toolbar",
                "19-1-toolbar","20-0","21-0","end-activity-toolbar","04-0")]
    clicks=[start+18 for stem,_,start,end in playlist
            if stem in ("16-0","17-0","19-1-toolbar") and end-start>18]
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
    print(f"Rendered {total} frames across {len(playlist)} shots, {len(cues)} subtitle cues, and {len(chapters)} chapters.")


if __name__=="__main__":
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--sample",action="store_true",help="Export selected 1080p stills for visual review")
    render(parser.parse_args().sample)
