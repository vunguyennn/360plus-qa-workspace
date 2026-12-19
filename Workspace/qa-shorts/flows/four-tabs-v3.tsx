import React from 'react';
import fs from 'node:fs';
import {renderToStaticMarkup} from 'react-dom/server';
import {Frame,rail} from '../src/clips/four-tabs-v3/ui';
import script from '../src/clips/four-tabs-v3/script.en.json';
const logo='data:image/png;base64,'+fs.readFileSync('public/brand/360-plus.png').toString('base64');
const base='../../Reports/Smartphone_Four_Tabs_Storyboard_v3';
const pad=n=>String(n).padStart(2,'0');
const stamp=f=>Math.floor(f/1800)+':'+pad(Math.floor(f/30)%60);
const path='src/clips/four-tabs-v3/timing.json';
const timing=fs.existsSync(path)?JSON.parse(fs.readFileSync(path,'utf8')):null;
const shots=script.scenes.map((sc,i)=>({...sc.meta,n:i+1,tab:i===0?'Intro':i===48?'Recap':rail[sc.meta.ch],span:timing?stamp(timing.scenes[i].start)+' – '+stamp(timing.scenes[i].end):'',lines:sc.cues.map(c=>c.text)}));
const cmds=shots.filter(s=>s.id).sort((a,b)=>a.id-b.id);
if(cmds.length!==21||cmds.some((s,i)=>s.id!==i+1))throw Error('Command order');
const frames=shots.map((s,i)=>renderToStaticMarkup(<Frame i={i} f={73} cue={i===37?2:i===6?0:1} beat={65} logo={logo}/>));
const intro='49 scenes · 21 commands · '+(timing?stamp(timing.total)+' · ':'')+'Ava US · 1920 × 1080 · 30 fps';
const link=s=>'<a href="#s'+s.n+'">'+pad(s.id||s.n)+'　'+s.title+'</a>';
const page=`<!doctype html><html lang="vi"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Smartphone • Four tabs • Storyboard v3</title>
<style>*{box-sizing:border-box}body{margin:auto;background:#e9eff5;color:#192c4c;font:17px/1.55 Arial;max-width:1120px}article,header{margin:22px 2%;padding:3%;background:white;border-radius:23px}article>svg{width:100%;height:auto;display:block}nav{background:#192c4c;position:sticky;top:0;padding:12px;display:flex;gap:2%;justify-content:center;flex-wrap:wrap;z-index:2}nav a{color:white}article,section{scroll-margin-top:95px}a{color:#3754a3;font-weight:bold;text-decoration:none}a:hover{text-decoration:underline}small{color:#06755e;font-weight:bold}h1,h2{line-height:1.17;margin:12px 0 20px}.links{display:grid;grid-template-columns:repeat(auto-fit,minmax(285px,1fr));gap:7px;font-size:15px}.links a{background:#edf2ff;padding:9px;border-radius:8px}aside{border-left:4px solid #00816a;background:#eaf8f3;padding:16px;margin:16px 0}footer{display:flex;justify-content:space-between}ol{padding-left:24px}li{margin-bottom:4px}@media print{nav,footer{display:none}article{break-before:page;margin:0;padding:0}body{font-size:11pt;background:white}article>svg{max-height:48vh}}</style>
<nav><a href="#top">Tổng quan</a><a href="#commands">21 lệnh</a><a href="#s2">Command</a><a href="#s7">Sau khi dừng</a><a href="#s31">Log</a><a href="#s38">Collects</a><a href="#s44">Files</a></nav>
<header id="top"><small>360° PLUS　 /　 SMARTPHONE　 /　 STORYBOARD V3</small><h1>A live check at Gate 3</h1><b>${intro}</b><p>Kelly phát hiện biển báo bị lỏng. Sam cần xem trực tiếp, đối chiếu phản hồi của điện thoại và kiểm tra phiên đã dừng. Các ví dụ phụ dùng dữ liệu minh họa. Mỗi cảnh có một hình chính, chỉ dẫn chuyển động tiếng Việt và lời đọc tiếng Anh.</p><p>Sau khi dừng, Record Only tải tệp lên Files, Stream Only tải một Collect lên Collects, còn Stream and Record tải lên cả hai. Quy tắc này theo xác nhận của Vu và áp dụng cho audio lẫn video. Số cạnh tên lệnh là thứ tự trong menu mẫu của PDF. Các máy khác có thể hiển thị danh sách khác tùy thiết bị, quyền và workspace.</p><section id="commands"><h2>21 lệnh theo thứ tự trong PDF</h2><div class="links">${cmds.map(link).join('')}</div></section><h2>Tra cứu từng thao tác</h2><div class="links">${shots.filter(s=>!s.id).map(link).join('')}</div></header>
${shots.map((s,j)=>'<article id="s'+s.n+'"><small>SCENE '+pad(s.n)+' / 49　 ·　 '+s.span+'　 ·　 '+s.tab+'　 ·　 Nguồn '+s.pg+'</small><h2>'+s.title+'</h2>'+frames[j]+'<aside>'+s.note+'</aside><b>Ava · English narration</b><ol lang="en">'+s.lines.map(l=>'<li>'+l+'</li>').join('')+'</ol><footer><a href="#s'+Math.max(1,s.n-1)+'">← Trước</a><a href="#commands">21 lệnh</a><a href="#'+(s.n===49?'top':'s'+(s.n+1))+'">'+(s.n===49?'Về đầu':'Tiếp →')+'</a></footer></article>').join('')}</html>`;
fs.writeFileSync(base+'.html',page);
console.log(intro,shots.flatMap(s=>s.lines).length);
const sharp=require('sharp');
async function grid(indices,cols,w,path){
 const h=Math.ceil(indices.length/cols)*695;
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+Math.round(w*h/(cols*1220))+'" viewBox="0 0 '+cols*1220+' '+h+'"><rect width="100%" height="100%" fill="#cdd6e4"/>'+indices.map((v,i)=>'<g transform="translate('+(10+i%cols*1220)+' '+(10+Math.floor(i/cols)*695)+')">'+frames[v-1]+'</g>').join('')+'</svg>';
 await sharp(Buffer.from(svg)).png().toFile(path+'.png');
}
(async()=>{await grid([1,7,29,31,33,38,42,44,49],3,1650,base);await grid([7],1,1440,base+'_Modes');for(let j=0;j<4;j++)await grid(shots.slice(j*13,j*13+13).map(s=>s.n),3,1260,'out/v3-grid'+j)})();




