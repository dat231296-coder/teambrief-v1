const team={"lan": {"name": "Lan", "role": "Content", "groups": []}, "minh": {"name": "Minh", "role": "Thiết kế", "groups": []}, "ha": {"name": "Hà", "role": "Quay video · Editor", "groups": []}, "an": {"name": "An", "role": "Booking KOC", "groups": []}, "vy": {"name": "Vy", "role": "Vận hành Shop · Ads", "groups": ["shop", "ads"]}, "mai": {"name": "Mai", "role": "Sales & CSKH", "groups": ["sales"]}, "nam": {"name": "Nam", "role": "Kho & đóng gói", "groups": ["stock"]}};
const user=team[document.body.dataset.staff]||null;
const view=user?"employee":"manager";
function dailyRender(){
 const date=el('daily-date').value, records=daily[date]||{}, isManager=view==='manager';
 el('daily-lead').textContent=isManager?'Quản lý xem các báo cáo vận hành đã nộp. Dấu — nghĩa là chưa có báo cáo, không phải số 0.':'Chọn đúng ngày rồi nộp số liệu cho bộ phận của mình. Mỗi bộ phận có một bản chốt ngày; cập nhật không cộng trùng.';
 el('daily-grid').innerHTML=Object.entries(dailySchema).filter(([k])=>isManager||user.groups.includes(k)).map(([k,g])=>{
   const r=records[k]||{};
   return '<article class="daily-tile"><h3>'+esc(g.title)+'</h3><dl>'+g.fields.map(([id,l,u])=>'<dt>'+esc(l)+'</dt><dd>'+(u==='đ'?money(r[id]):(r[id]===undefined?'—':vn.format(r[id])+' '+esc(u)))+'</dd>').join('')+'</dl>'+(!isManager&&date?'<button type="button" data-daily="'+esc(k)+'">'+(records[k]?'Cập nhật số liệu':'Nộp báo cáo ngày')+'</button>':'')+'</article>';
 }).join('');
}
function dailyOpen(group){
 const date=el('daily-date').value,g=dailySchema[group], r=daily[date]?.[group]||{};if(!date||!g)return;
 el('dtitle').textContent='Báo cáo ngày · '+g.title;el('dmeta').textContent=date.split('-').reverse().join('/')+' · Dữ liệu mẫu';
 el('dbody').innerHTML='<form class="daily-form" id="daily-form">'+g.fields.map(([id,l,u,hint])=>'<label>'+esc(l)+' ('+esc(u)+')<input name="'+esc(id)+'" type="number" required min="0" max="1000000000000" step="1" inputmode="numeric" value="'+esc(r[id])+'"><small>'+esc(hint)+'</small></label>').join('')+'<div class="actions"><button class="primary">Lưu báo cáo ngày</button></div></form>';
 const f=el('daily-form');f.onsubmit=e=>{e.preventDefault();const data=new FormData(f);if(!daily[date])daily[date]={};daily[date][group]=Object.fromEntries(g.fields.map(([id])=>[id,Number(data.get(id))]));let msg='Đã lưu số liệu '+g.title+' ngày '+fmt(date);try{localStorage.setItem(dailyKey,JSON.stringify(daily))}catch{msg+='; trình duyệt không cho lưu lâu dài.'}el('dialog').close();el('feedback').textContent=msg;dailyRender()};
 el('dialog').showModal();
}
el('daily-date').onchange=()=>{dailyRender()};
el('daily-grid').onclick=e=>{const b=e.target.closest('[data-daily]');if(b)dailyOpen(b.dataset.daily)};

el('role').innerHTML=options([['','Tất cả vai trò'],...listRoles.filter(r=>!user||people[r]===user.name||tasks.some(t=>t.person===user.name&&t.role===r)).map(r=>[r,r])]);
el('status').innerHTML=options([['','Tất cả trạng thái'],...statuses.map(s=>[s,s]),['late','Trễ hạn']]);
function persons(){const old=el('person').value;el('person').innerHTML=options([['','Tất cả nhân sự'],...[...new Set(tasks.map(t=>t.person))].sort().map(p=>[p,p])]);el('person').value=Array.from(el('person').options).some(o=>o.value===old)?old:''}
function save(msg){try{localStorage.setItem(key,JSON.stringify(tasks))}catch{msg+=' Trình duyệt không cho lưu lâu dài.'}el('feedback').textContent=msg;render()}
function selectFilter(role,status){el('role').value=role;el('person').value='';el('status').value=status;render();el('work').scrollIntoView({block:'start',behavior:'smooth'})}
function render(){
 persons();dailyRender();
 const r=el('role').value,p=el('person').value,s=el('status').value;
 const scoped=tasks.filter(t=>!user||t.person===user.name);
 const out=scoped.filter(t=>(!r||t.role===r)&&(!p||t.person===p)&&(!s||(s==='late'?late(t):t.status===s)));
 el('rows').innerHTML=out.length?out.map(t=>'<tr><td><button type="button" data-task="'+esc(t.id)+'">'+esc(t.title)+'</button></td><td>'+esc(t.person)+' · '+esc(t.role)+'</td><td>'+fmt(t.due)+'</td><td>'+tag(t)+'</td><td>'+(metrics[t.role]&&t.data?.[metrics[t.role][0]]!==undefined?'<strong>'+units(t)+' '+esc(metrics[t.role][2])+'</strong> · ':'')+esc(t.result||'Chưa nộp')+'</td></tr>').join(''):'<tr><td colspan="5" class="empty">Không có việc khớp bộ lọc.</td></tr>';el('count').textContent=out.length+' / '+scoped.length+' việc · Mốc thời gian demo: 09/12/2026';
}
function openTask(t){el('dtitle').textContent=t.title;el('dmeta').textContent=t.person+' · '+t.role+' · Hạn '+fmt(t.due);const link=/^https?:\/\//i.test(t.link)?'<p><a target="_blank" rel="noopener noreferrer" href="'+esc(t.link)+'">Mở link kết quả đã nộp</a></p>':'';
const detail='<div class="panel form-data">'+tag(t)+'<p>'+esc(t.result||'Chưa nộp kết quả')+'</p>'+Object.entries(t.data).map(([k,v])=>'<p><strong>'+esc(k)+':</strong> '+esc(v)+'</p>').join('')+link+(t.review?'<p><strong>Phản hồi duyệt:</strong> '+esc(t.review)+'</p>':'')+'</div>';
if(view==='manager'){
 el('dbody').innerHTML=detail+(t.status==='Chờ duyệt'?'<form id="review"><label>Phản hồi<textarea name="note"></textarea></label><div class="actions"><button class="primary" name="decision" value="Đã duyệt">Duyệt kết quả</button><button name="decision" value="Cần sửa">Yêu cầu sửa</button></div></form>':'<p class="foot sub">Chưa có kết quả mới để duyệt.</p>');
 const f=el('review');if(f)f.onsubmit=e=>{e.preventDefault();const note=f.note.value.trim();if(e.submitter.value==='Cần sửa'&&!note){f.note.setCustomValidity('Nhập rõ chỗ cần sửa.');f.note.reportValidity();f.note.oninput=()=>f.note.setCustomValidity('');return}t.status=e.submitter.value;t.review=note;el('dialog').close();save('Đã cập nhật: '+t.title)};
}else{
 el('dbody').innerHTML=detail+(t.status==='Đã duyệt'?'<p class="foot sub">Việc này đã duyệt.</p>':'<form id="submitWork">'+fields[t.role].map((f,i)=>'<label>'+esc(f)+'<input name="f'+i+'" '+(metrics[t.role]?.[0]===f?'type="number" inputmode="numeric" min="0" max="100000" step="1"':'maxlength="180"')+' '+(i===0?'required':'')+' value="'+esc(t.data[f])+'"></label>').join('')+'<label>Link file hoặc tài liệu (nếu có)<input name="link" type="url" placeholder="https://…" value="'+esc(t.link)+'"></label><label>Tóm tắt kết quả<textarea name="result" maxlength="300" required>'+esc(t.result)+'</textarea></label><div class="actions"><button class="primary">Nộp để duyệt</button></div></form>');
 const f=el('submitWork');if(f)f.onsubmit=e=>{e.preventDefault();const data=new FormData(f),l=String(data.get('link')).trim();if(l&&!/^https?:\/\//i.test(l)){f.link.setCustomValidity('Dùng link http hoặc https.');f.link.reportValidity();f.link.oninput=()=>f.link.setCustomValidity('');return} const result=String(data.get('result')).trim(),first=String(data.get('f0')).trim();if(!result||!first)return;t.data=Object.fromEntries(fields[t.role].map((k,i)=>[k,String(data.get('f'+i)).trim()]).filter(a=>a[1]));t.link=l;t.result=result;t.status='Chờ duyệt';el('dialog').close();save('Đã nộp chờ duyệt: '+t.title)};
}el('dialog').showModal()}
if(!user)el('newTask').onclick=()=>{el('dtitle').textContent='Giao việc mẫu';el('dmeta').textContent='Chọn vai trò để tự gắn mẫu báo cáo tương ứng.';el('dbody').innerHTML='<form id="assign"><label>Tên đầu việc<input name="title" required maxlength="100"></label><label>Vai trò<select name="role">'+options(listRoles.map(r=>[r,r]))+'</select></label><label>Người phụ trách<select name="person">'+options(Object.values(team).map(x=>[x.name,x.name]))+'</select></label><label>Hạn nộp<input name="due" type="date" value="2026-12-10" required></label><div class="actions"><button class="primary">Tạo đầu việc</button></div></form>';const f=el('assign');f.elements.person.value=people[f.elements.role.value];f.elements.role.onchange=()=>f.elements.person.value=people[f.elements.role.value];f.onsubmit=e=>{e.preventDefault();const d=Object.fromEntries(new FormData(f));if(!d.title.trim()||!d.person.trim())return;tasks.push({...d,title:d.title.trim(),person:d.person.trim(),id:String(Date.now()),status:'Chưa bắt đầu',result:'',data:{},link:'',review:''});el('dialog').close();save('Đã giao việc: '+d.title);selectFilter('','')};el('dialog').showModal()};
el('rows').onclick=e=>{const b=e.target.closest('[data-task]');if(b){const t=tasks.find(t=>t.id===b.dataset.task);if(t&&(!user||t.person===user.name))openTask(t)}};['role','person','status'].forEach(i=>el(i).onchange=render);el('clear').onclick=()=>selectFilter('','');if(!user)el('reset').onclick=()=>{if(confirm('Xóa các thay đổi thử trên trình duyệt này?')){tasks=structuredClone(seed);daily=structuredClone(seedDaily);try{localStorage.removeItem(dailyKey)}catch{}selectFilter('','');save('Đã khôi phục dữ liệu mẫu.')}};render();

window.addEventListener('pageshow',e=>{if(!e.persisted)return;tasks=restore();try{daily=JSON.parse(localStorage.getItem(dailyKey)||'null')||structuredClone(seedDaily)}catch{}render()});
