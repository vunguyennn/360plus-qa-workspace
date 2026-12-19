// Run from Workspace/qa-shorts. This builds the review script only.
import fs from 'node:fs';
import assert from 'node:assert/strict';
const read=p=>JSON.parse(fs.readFileSync(p,'utf8'));
const {scenes}=read('src/clips/four-tabs-v5/script.en.json');
const old=read('src/clips/four-tabs-v4/script.en.json').scenes;
const names=scenes.flatMap(s=>s.meta.commands);
assert.deepEqual(names.sort(),old.filter(s=>s.meta.id).map(s=>s.title).sort());
const tabs=['Intro','Command','Log','Collects','Files','Recap'];
const titles=['Một tấm biển lỏng ở cổng số 3','Điện thoại cần làm gì?','Thiết bị đã ghi nhận gì?','Có thể xem, nghe và chia sẻ gì?','Điện thoại đã tải tệp nào lên?','Bốn câu hỏi cần nhớ'];
assert.deepEqual(scenes.map(s=>s.meta.tab).filter((v,i,a)=>v!==a[i-1]),tabs);
const voice=scenes.flatMap(s=>s.cues.map(c=>c.text));
assert(!/\b(export|search|filter(s)?|grid|list view|expired|sra)\b/i.test(voice.join(' ')));
const tm=n=>Math.floor(n/60)+':'+String(n%60).padStart(2,'0');
const esc=t=>t.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const pad=i=>String(i).padStart(2,'0');
const words=t=>t.split(/\s+/).length;
// Estimate from the measured duration per word of the previous Ava narration.
const ratio=777.2/old.flatMap(s=>s.cues).reduce((n,c)=>n+words(c.text),0);
let sec=0;
for(const s of scenes){
 s.from=tm(Math.round(sec));
 sec+=s.cues.reduce((a,c)=>a+words(c.text)*ratio,0);
 s.to=tm(Math.round(sec));
}
const summary='22 cảnh · '+voice.length+' câu thoại · khoảng '+tm(Math.round(sec))+' · Ava, tiếng Anh';
const md=['# Smartphone four tabs | Gate 3 | Script v5',summary,'Mục tiêu của người mới là biết chọn tab, hiểu kết quả và nhận ra điều cần kiểm tra tiếp theo. Lời đọc tiếng Anh. Hướng dẫn dựng tiếng Việt. Mọi mốc thời gian đều là ước tính.','Nguồn chính là Smartphone_4_Tabs.pdf, các xác nhận của Vu và 5 ảnh minh họa Collects. Tên, giờ và ID bên dưới là dữ liệu ví dụ. Dùng cử động nhân vật và thanh công cụ từ v4. Không hiển thị tên máy thật, mã PIN, người nhận thật hay bản đồ chụp từ ảnh.'];
const flow=(...items)=>'<div class="flow">'+items.map(esc).map(s=>'<strong>'+s+'</strong>').join('<span>→</span>')+'</div>';
const figures={
 s3:'<table><caption>Sau khi dừng audio hoặc video</caption><tr><th>Chế độ</th><th>Files</th><th>Collects</th></tr><tr><td>Record Only</td><td>Tệp</td><td>—</td></tr><tr><td>Stream Only</td><td>—</td><td>Collect</td></tr><tr><td>Stream and Record</td><td>Tệp</td><td>Collect</td></tr></table>',
 s4:flow('Send','Vòng chờ ở icon 3','Queue · 701 · Queued'),
 s5:flow('701 · Queued','701 · Processed','■ Stop Video'),
 s10:flow('701 · Video Start','702 · Video Stop'),
 s11:flow('6:40 · Vị trí','6:41 · Cấu hình','6:42 · Lệnh video'),
 s13:flow('Dòng vị trí','Archive','Restore'),
 s14:flow('Photo · Bu lông','Video · Biển rung','Audio · Tiếng kim loại').replaceAll('→','·'),
 s15:flow('Live · Đang phát','SOS · Gắn với sự kiện khẩn cấp').replace('→','·'),
 s16:'<table><caption>Các thao tác với Collect</caption><tr><th>Trạng thái</th><th>Share Live Link</th><th>Download</th><th>Delete</th></tr><tr><td>Live</td><td>Có</td><td>Không</td><td>Không</td></tr><tr><td>Đã lưu</td><td colspan="3">Tùy mục và quyền, như ví dụ ở ảnh 1</td></tr></table>',
 s17:flow('Recipients · Alex','Include Map nếu cần'),
 s18:flow('Permissions · PIN và thời hạn','Preview','Share','Người xem'),
 s19:flow('3:57 AM · TXT và ZIP','6:42 AM · Stream Only','Không thêm tệp'),
 s21:flow('Bản trên điện thoại','Bản trên web','Bản tải về').replaceAll('→','·')
};
const body=tabs.map((tab,j)=>{
 const group=scenes.filter(s=>s.meta.tab===tab);
 md.push('## '+tab+' — '+titles[j]);
 return '<section id="'+tab+'"><div class="bar"><b>'+tab+'</b> '+titles[j]+'</div>'+group.map(s=>{
 const {question,source,note,commands}=s.meta;
 const number=pad(scenes.indexOf(s)+1),label=number+'　'+s.from+' – '+s.to;
 const lines=s.cues.map(c=>c.text);
 md.push('### '+label+' | '+s.title,question,lines.map(l=>'- '+l).join('\n'),'**Hình và chuyển động**　'+note,...(commands.length?['**Lệnh trong menu**　'+commands.join(' · ')]:[]),'Nguồn　'+source);
 return '<article id="'+s.id+'"><small>'+label+'</small><h2>'+esc(question)+'</h2>'+(figures[s.id]||'')+'<div class="pair"><div lang="en"><b>AVA　/　'+esc(s.title)+'</b><p>'+lines.map(esc).join(' ')+'</p></div><aside><b>HÌNH VÀ CHUYỂN ĐỘNG</b><p>'+esc(note)+'</p><small>Nguồn　'+esc(source)+'</small></aside></div>'+(commands.length?'<div class="tags">'+commands.map(l=>'<span>'+esc(l)+'</span>').join('')+'</div>':'')+'</article>';
 }).join('')+'</section>';
}).join('');
const html=`<!doctype html><html lang="vi"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Smartphone • Kịch bản v5</title>
<style>*{box-sizing:border-box}html{scroll-padding-top:95px}body{margin:auto;background:#fff9ee;color:#172b47;font:17px/1.55 "Segoe UI",Arial,sans-serif;max-width:1100px}header,article{background:white;border-radius:20px;padding:3.5%;margin:16px}header{background:#192c4c;color:white}header small{color:#81e4ca}h1,h2{line-height:1.22;margin:10px 0 18px}nav,.flow,.tags{display:flex;flex-wrap:wrap;gap:9px;align-items:center}nav{position:sticky;top:0;background:#fff9ee;padding:10px 14px}a,.flow strong,.tags span{border-radius:8px;padding:6px 12px;background:#edf2ff;color:#344b91;text-decoration:none}.tags span{font-size:14px}.flow{margin:12px 0 20px}.flow strong{background:#daf5ec;color:#125748}a{font-weight:bold}a:hover,a:focus{color:white;background:#4055a1}.bar{margin:36px 16px 12px;font-size:22px;font-weight:bold}.bar b{color:white;background:#08765e;padding:4px 12px;border-radius:8px;margin-right:10px}b,small{color:#08765e;font-weight:700}p{margin:8px 0 15px}.pair{display:grid;grid-template-columns:1.4fr 1fr;gap:28px}.pair b{font-size:14px}.pair div p{font-size:19px}aside{border-left:3px solid #d6e4ef;padding-left:18px;color:#415575}table{width:100%;border-collapse:collapse;margin:12px 0 24px}caption,th,td{text-align:left;padding:8px}caption{font-weight:bold}th{background:#eaf1ff}td{border-bottom:1px solid #d8e3e9}@media(max-width:720px){.pair{display:block}nav,table{font-size:13px}h1{font-size:27px}a{padding:4px 7px}article{overflow:auto}.bar{font-size:18px}}@media print{nav{display:none}article{break-inside:avoid}body{font-size:11pt}header{color:#172b47}}</style>
<header><small>360° PLUS　 /　 SMARTPHONE　 /　 SCRIPT V5</small><h1>Một phiên video qua bốn tab</h1>${summary}<p>Kelly phát hiện biển báo ở cổng số 3 bị lỏng. Sam cần xem biển rung mạnh đến đâu và chia sẻ hình ảnh cho đồng nghiệp phụ trách bảo trì.</p></header>
<nav>${tabs.map(tab=>'<a href="#'+tab+'">'+tab+'</a>').join('')}<a href="#s16">Share Live Link</a></nav>${body}<footer><p>Thời gian ước tính theo bản v4. Nguồn gồm Smartphone_4_Tabs.pdf, xác nhận của Vu và năm ảnh Collects. Các ID, người nhận và giờ trong ví dụ đều là dữ liệu minh họa.</p></footer></html>`;
assert(!/\b(export|search|filters?|grid view|list view|expired|sra)\b/i.test(html.replace(/<style>[\s\S]*?<\/style>/g,'')));
fs.writeFileSync('flows/smartphone-four-tabs-v5.md',md.join('\n\n')+'\n');
fs.writeFileSync('../../Reports/Smartphone_Four_Tabs_Script_v5.html',html);
console.log(summary,tabs.map(t=>[t,scenes.find(s=>s.meta.tab===t).from]),names.length);

