# Broadcast e2e - JS snippets (javascript_tool, tab QA)

Status: V = chay duoc trong phien 2026-10-26/29 (build 942); U = chua kiem chung, thu 1 lan truoc khi tin. Output khong duoc chua `= ? &` va URL (se bi BLOCKED): dung `.replace(/[=?&]/g,' ')`.

## V - Doc build (sau khi mo Avatar > About bang click)
`(document.querySelector('mat-dialog-container')||document.body).innerText.match(/Version [0-9.]+/)+' | '+navigator.userAgent.match(/Chrome\/[0-9.]+/)+' | '+innerWidth+'x'+innerHeight`

## V - Chon template theo ten (dropdown Broadcast Template da mo)
`const el=[...document.querySelectorAll('mat-option')].find(x=>x.textContent.trim()==='<TEMPLATE NAME>'); el.scrollIntoView({block:'center'}); el.click();`
Liet ke: `[...document.querySelectorAll('mat-option')].map(x=>x.textContent.trim()).filter(t=>/keyword/i.test(t))`

## V - Doc Review counts (BAT BUOC truoc khi Send)
`await new Promise(r=>setTimeout(r,2500)); const t=document.querySelector('mat-dialog-container').innerText.replace(/\s+/g,' '); t.slice(t.indexOf('Total Selected'))`
Dieu kien gui: Total = so recipient da chon; Email/Push/SMS dung kenh; Push 0 va SMS 0 neu chi gui email.

## V - Dialog: bam Back / liet ke nut
`[...document.querySelectorAll('mat-dialog-container button')].find(b=>b.innerText.trim()==='Back').click()`

## V (bang click toa do) / U (bang DOM) - Go recipient cua template
Buoc Recipients: tick checkbox o header bang, bo tick dong cua minh, bam "Remove selected". Sau do Review phai ra Total = 1.

## V - Cau hoi dang hien tren response page (sau moi lan chon dap an)
`[...document.body.innerText.matchAll(/Question \d - [^\n]*/g)].map(m=>m[0].replace(/[=?&]/g,' ')).join(' | ')+' || submit disabled: '+[...document.querySelectorAll('button')].find(b=>/submit/i.test(b.innerText)).disabled`

## V - Bang recipient o man operator (/broadcast-events/<id>/list)
`const h=[...document.querySelectorAll('th')].map(x=>x.innerText.trim().replace(/[=?&]/g,' ')); const c=[...document.querySelectorAll('tbody tr')[0].querySelectorAll('td')].map(x=>x.innerText.trim().replace(/[=?&]/g,' ')); h.map((x,i)=>x+': '+(c[i]||'')).join('\n')`

## V - Dong audit log (Reports > Audit Logs > Record Management, da go event id vao o search)
`[...document.querySelectorAll('tbody tr')].map(r=>[...r.querySelectorAll('td')].map(x=>x.innerText.trim().replace(/[=?&]/g,' ')).map((v,i)=>i==2?'':v).join(' | ').slice(0,420)).join('\n')`
Cot: Username | Event Name | (Description) | Entity Type | Entity Name | Additional Information | IP | Session ID | Date/Time. Neu cot bi cat: thu gon sidebar, an cot Event Description (hoac xem DOM nhu tren).

## V - Outlook
Mo https://outlook.office.com/mail/ trong tab moi, mo email moi nhat (tai lai neu chua thay), keo xuong, bam nut "Respond to Broadcast" (nut mo tab moi; mo bang script cho trang trang). Dong tab sau khi xong.

## Quy tac
- Chup anh chi o: Review, trang response sau submit, man operator, dong audit. Con lai doc DOM.
- Moi lenh REST ADO chay o tab ADO (references trong qa-azure-bug-filing).

## Extra observation snippets (added 2026-10-29)
- U - Unnamed controls in the open dialog (accessibility smoke): `[...document.querySelectorAll('mat-dialog-container button, mat-dialog-container [role=switch], mat-dialog-container input')].filter(e=>!(e.getAttribute('aria-label')||e.innerText||e.title||'').trim()).length`. Count only; do not call it a defect without checking the visible label/tooltip (mark NEEDS CLARIFICATION).
- U - Network observation during a UI test: `read_network_requests` (filter by `broadcast` / `audit`) and `read_console_messages` with a pattern after the action; use the status codes and field names to explain a UI result (for example where Username comes from). Observation only: the verdict still comes from the UI (browser-execution rule). Do not copy tokens or response-link tokens into notes.
- V - Window size for responsive checks: `resize_window` then `innerWidth` (see `knowledge\Responsive_Breakpoints.md`).
- GIF: `gif_creator` for multi-step repro (Make a Copy list refresh): capture a frame before and after each action, name the file `<bug>_<what>.gif`, store under `F:\Claude\Reports\<name>\` (upload path rule for evidence).
