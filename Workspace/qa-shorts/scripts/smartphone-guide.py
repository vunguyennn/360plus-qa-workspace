"""Build the Vietnamese training guide. Run with --video out/so-complete-v2.mp4 after the final encode."""
import argparse,json,subprocess
from pathlib import Path
from reportlab.pdfgen import canvas
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib.colors import HexColor
from pypdf import PdfReader
root=Path(__file__).resolve().parents[1]
guide=root.parents[1]/'Guides'
work=root/'out/so-guide'
work.mkdir(exist_ok=True,parents=True)
args=argparse.ArgumentParser()
args.add_argument('--video',type=Path)
args.add_argument('--reuse',action='store_true')
opt=args.parse_args()
pdf=work/('Smartphone_Overview_v2.pdf' if opt.video else 'draft.pdf')
base=PdfReader(guide/'Smartphone_Overview.pdf')
links={}
for j,p in enumerate(base.pages,1):
 links[j]=[u for a in p['/Annots'] if (u:=a.get_object().get('/A',{}).get('/URI'))]
time=json.loads((root/'src/clips/smartphone-overview/timing.json').read_text(encoding='utf8'))
pages=[]
for section in Path(__file__).with_name('smartphone-guide.vi.txt').read_text(encoding='utf8').strip().split('\n\n'):
 header,*body=section.splitlines()
 ref,pics,title,lead,original=header.split('|')
 assert len(body)==4, title
 pages.append((ref,pics.split(','),title,lead,int(original),body))
def cue(key):
 i,j=map(int,key.split('.'))
 return time['scenes'][i]['cues'][j]
def frame(key):
 c=cue(key)
 frac={'2.7':.12,'10.6':.86,'10.13':.44,'10.14':.8,'10.17':.85,'12.2':.64,'4.3':.45,'4.5':.47,'8.10':.68,'13.3':.8}.get(key,.63)
 return c['start']+int(c['dur']*frac)
def stamp(fr):
 sec=int(fr/30)
 return f'{sec//60:02}:{sec%60:02}'
def picture(key):
 if not opt.video:
  i,j=map(int,key.split('.'))
  n=2*(sum(len(s['cues']) for s in time['scenes'][:i])+j)
  if key in ('2.7','2.14'): return root/f'out/so-final-stills/{n}.png'
  if i>2:n-=16
  return root/f'out/so-stills-v2/{n}.png'
 f=work/f'{key}.png'
 if not(opt.reuse and f.exists()):
  ff=root.parent/'thu_video_deps/imageio_ffmpeg/binaries/ffmpeg-win-x86_64-v9.0.2.exe'
  subprocess.run([ff,'-v','error','-y','-ss',f'{frame(key)/30:.6f}','-i',opt.video,'-frames:v','1',f],check=True)
 return f
for face,file in [('R','segoeui'),('B','segoeuib')]:
 pdfmetrics.registerFont(TTFont(face,'C:/Windows/Fonts/'+file+'.ttf'))
navy='#142c48'
blue='#234fd4'
teal='#08756c'
gray='#506680'
line='#d7e2f0'
white='#ffffff'
pale='#edf3ff'
W,H=1152,648
N=len(pages)+2
c=canvas.Canvas(str(pdf),pagesize=(W,H),pageCompression=1)
c.setTitle('360° Plus | Smartphone Overview • Hướng dẫn v2')
c.setAuthor('360 Plus QA')
def box(x,y,w,h,fill,r=9):
 c.setFillColor(HexColor(fill))
 c.roundRect(x,H-y-h,w,h,r,fill=1,stroke=0)
def label(x,y,s,size=16,color=navy,font='R',maxw=None,align='left'):
 if maxw:
  while pdfmetrics.stringWidth(s,font,size)>maxw and size>11:size-=.25
  assert pdfmetrics.stringWidth(s,font,size)<=maxw+1,(s,size)
 c.setFont(font,size)
 c.setFillColor(HexColor(color))
 fn={'left':c.drawString,'right':c.drawRightString,'middle':c.drawCentredString}[align]
 fn(x,H-y,s)
def para(x,y,s,w,size=17,leading=22,color=navy):
 lines=['']
 for word in s.split():
  nxt=(lines[-1]+' '+word).strip()
  if pdfmetrics.stringWidth(nxt,'R',size)>w:lines.append(word)
  else:lines[-1]=nxt
 for k,ln in enumerate(lines):label(x,y+k*leading,ln,size,color)
 return len(lines)
def hit(x,y,w,h,dest):
 area=(x,H-y-h,x+w,H-y)
 if isinstance(dest,int):c.linkRect('',f'p{dest}',area,relative=0,thickness=0)
 else:c.linkURL(dest,area,relative=0,thickness=0)
def head(num,title,lead,timestamp):
 c.bookmarkPage('p'+str(num))
 c.addOutlineEntry(title,'p'+str(num))
 box(0,0,W,H,'#f5f8fd',0)
 c.drawImage(str(root/'public/brand/360-plus.png'),34,H-39,115,23,mask='auto')
 label(175,33,'SMARTPHONE    /    OVERVIEW     •     V2',13,gray,'B')
 for k,(name,dest) in enumerate([('Mục lục',1),('Vị trí',3),('Sức khỏe',7),('Quyền',12),('Bản đồ',15),('Collects',22),('Nguồn',N)]):
  x=441+k*85
  if num==dest:box(x,12,81,30,pale)
  label(x+40,32,name,14,blue if num!=dest else teal,'B',79,'middle')
  hit(x,9,82,36,dest)
 label(1116,32,f'{num:02}   /   {N}',14,gray,'B',align='right')
 box(34,53,1084,1,line,0)
 label(36,99,title,33,navy,'B',845)
 label(1115,96,timestamp,18,teal,'B',235,'right')
 label(36,133,lead,18,gray,'R',1080)
def bottom(s):
 box(34,548,1084,79,navy,13)
 label(53,594,'GHI NHỚ',14,'#82ebcf','B')
 count=para(154,580,s,935,17,22,white)
 assert count<=2,(s,count)
def crop(key,x,y,w,h,area):
 src=picture(key)
 ax,ay,aw,ah=area
 scale=min(w/aw,h/ah)
 left=x+(w-aw*scale)/2
 top=y+(h-ah*scale)/2
 c.saveState()
 p=c.beginPath()
 p.rect(left,H-top-ah*scale,aw*scale,ah*scale)
 c.clipPath(p,stroke=0,fill=0)
 c.drawImage(str(src),left-ax*scale,H-top-(1080-ay)*scale,1920*scale,1080*scale)
 c.restoreState()
def notes(data,idx):
 y=189
 for title,txt in [v.split('|') for v in data[:3]]:
  label(634,y,title,19,navy,'B',477)
  n=para(634,y+25,txt,478,16.6,21,navy)
  y+=25+n*21+19
 assert y-40<533,(idx,y)
def src_label(i,orig):
 if orig>=13 or i==24:
  label(43,523,'Nguồn',13,gray,'B')
  x=102
  for url in links[orig]:
   name='Figma' if 'figma.com' in url else url.split('/')[-1]
   label(x,523,name,13,blue,'B')
   hit(x-3,506,66,24,url)
   x+=70
 else:
  label(43,523,'Khung hình video v2    •    Dữ liệu minh họa',13,gray,'R')
  label(598,523,'Xem nguồn  ›',14,blue,'B',align='right')
  hit(485,501,119,30,N)
head(1,'Smartphone Overview','Chọn một mục để mở trang hướng dẫn. Mốc thời gian chỉ vị trí tương ứng trong video tiếng Anh.',stamp(time['total']+15)+'   /   18 CẢNH')
for j,(key,pics,title,lead,orig,data) in enumerate(pages):
 col,row=divmod(j,14)
 x=34+col*550
 y=149+row*32
 if row%2==0:box(x,y,534,30,white,6)
 label(x+11,y+22,f'{j+2:02}',14,teal,'B')
 label(x+49,y+22,title,16,navy,'B',390)
 label(x+519,y+22,stamp(cue(key)['start']) if j else '00:00',15,blue,'B',align='right')
 hit(x,y,534,30,j+2)
label(38,623,'Manage   ›   Devices   ›   Smartphones   ›   Chọn thiết bị   ›   Overview',16,gray,'B')
label(1110,623,'Tài liệu tham khảo   ›',16,blue,'B',align='right')
hit(900,600,214,33,N)
c.showPage()
for j,(key,pics,title,lead,orig,data) in enumerate(pages):
 num=j+2
 start=stamp(cue(key)['start']) if j else '00:00'
 end=stamp(cue(pages[j+1][0])['start']) if j+1<len(pages) else stamp(time['total']+15)
 head(num,title,lead,start+'  –  '+end)
 box(34,157,576,341,white,13)
 if len(pics)==1:
  crop(pics[0],40,168,564,316,(96,232,1180,640))
 elif len(pics)==5:
  for k,ref in enumerate(pics):
   x=40+(k%3)*188 if k<3 else 134+(k-3)*188
   crop(ref,x,164+164*(k//3),180,157,(1312,308,514,558))
 elif key=='2.7':
  for k,ref in enumerate(pics):
   y=165+165*k
   crop(ref,55,y,348,152,(145,404,1088,445))
   label(420,y+55,stamp(frame(ref)),16,teal,'B')
   label(420,y+84,['E 63rd St','E 60th St'][k],20,navy,'B')
   label(420,y+110,['Moving','Stopped'][k],16,gray,'B')
 elif key=='13.0':
  for k,ref in enumerate(pics):
   y=173+k*164
   label(56,y+14,['Ví dụ 1    /    Live Audio','Ví dụ 2    /    Live Video'][k],16,teal,'B')
   label(588,y+14,stamp(frame(ref)),15,gray,'B',align='right')
   crop(ref,55,y+26,533,100,(146,401,1076,188))
 else:
  sample=num-1
  tags={16:('Bật  •  Ẩn biểu tượng','Tắt  •  Hiện lại biểu tượng'),17:('Chọn khoảng thời gian','10 Minutes'),18:('Chỉ Tails','Chỉ Breadcrumbs'),20:('Stopped','Stopped và SOS'),21:('Ví dụ 1   /   Live Audio','Ví dụ 2   /   Live Video')}
  for k,ref in enumerate(pics):
   x=44+282*k
   area=(146,400,1080,415) if sample in (16,20) else (144,341,1084,496)
   if sample==17:area=(841,396,385,434) if k==0 else (240,475,415,270)
   if sample==18:area=(240,475,415,270)
   if sample==20:area=(617,485,253,250)
   crop(ref,x,201,272,219,area)
   label(x+136,450,tags[sample][k],15,navy,'B',270,'middle')
   label(x+136,475,stamp(frame(ref)),14,teal,'B',120,'middle')
  label(322,187,'HAI THỜI ĐIỂM TRONG VIDEO',13,gray,'B',align='middle')
 notes(data,num)
 src_label(num,orig)
 bottom(data[3])
 c.showPage()
head(N,'Nguồn và phạm vi','Chọn liên kết để mở tài liệu gốc bằng tài khoản có quyền truy cập. Các trang trạng thái có liên kết riêng.', 'FIGMA   /   AZURE DEVOPS')
topics=['Thiết kế Overview trên web và thanh công cụ bản đồ','Tổng quan Smartphone và Smartwatch','Các chỉ số trên thẻ Location','Activity State và Access','Permissions và trạng thái On, Off','Go Invisible','Device Details và Marker Icon','Person Details và ảnh đại diện','Quyền truy cập Full Name','Danh sách SMS Commands']
for i,(url,topic) in enumerate(zip(links[12],topics)):
 y=160+i*36
 box(34,y,611,32,white,5)
 label(48,y+22,'Figma' if i==0 else url.split('/')[-1],15,blue,'B')
 label(137,y+22,topic,15,navy,'R',490)
 hit(34,y,611,32,url)
box(660,160,458,355,white)
y=194
for title,txt in [('Nội dung cập nhật trong bản v2','Bản ngày 18/12/2026 bổ sung đơn vị đo, quyền trên điện thoại và giới hạn một collect Live. Khi tắt Live Tracking, nhãn thời gian chuyển xám.'),('Bản đồ và hình thu nhỏ','Display Attributes dựa trên GIF thao tác. Bản đồ và ảnh phong cảnh được vẽ lại. Không dùng ảnh cá nhân, tọa độ thật hoặc mã lệnh SMS.'),('Phạm vi minh họa','Ba panel cuối dựa trên thiết kế tham khảo. Bố cục mở của từng panel có thể khác trên thiết bị thực tế.')]:
 label(678,y,title,18,navy,'B')

 n=para(678,y+24,txt,417,16,20)
 y+=40+n*20
assert y<=536,y
bottom('Tài liệu dùng cho đào tạo. Mốc thời gian khớp bản video v2. Chọn Mục lục trên thanh đầu trang để quay lại danh sách chủ đề.')
c.showPage()
c.save()
print(pdf,N)
