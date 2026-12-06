const reports=[
 {label:'Doanh số',unit:'đ',tone:'#7654cf',group:'shop',key:'revenue'},
 {label:'Chi phí Ads',unit:'đ',tone:'#c75e35',group:'ads',key:'spend'},
 {label:'Sản phẩm bán',unit:'SP',tone:'#2f806e',group:'stock',key:'sold'}
];
const format=(n,z)=>Number.isFinite(n)?vn.format(n)+' '+z.unit:'Chưa có số liệu';
const value=(day,z)=>daily[day]?.[z.group]?.[z.key];
const present=Number.isFinite;
let selected=0, chosen='2026-12-09';
function daysFor(month){const [y,m]=month.split('-').map(Number);return y&&m?Array.from({length:new Date(Date.UTC(y,m,0)).getUTCDate()},(_,i)=>month+'-'+String(i+1).padStart(2,'0')):[]}
const when=d=>d.split('-').reverse().join('/');
function detail(){el('day-detail').innerHTML='<div><small>Ngày đang xem</small><b>'+esc(chosen?when(chosen):'Chưa chọn ngày')+'</b></div>'+reports.map(z=>'<div><small>'+z.label+'</small><b>'+format(value(chosen,z),z)+'</b></div>').join('');el('chart').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.day===chosen))}
function renderDashboard(){
 const days=daysFor(el('month').value);if(!days.includes(chosen))chosen=days.find(x=>reports.some(z=>present(value(x,z))))||days[0]||'';
 el('summary').innerHTML=reports.map(z=>{const list=days.map(d=>value(d,z)).filter(present);const total=list.length?list.reduce((a,b)=>a+b,0):undefined;return '<article class="sum"><h2>'+z.label+' tháng</h2><strong'+(!present(total)?' class="no-data"':'')+'>'+format(total,z)+'</strong><small>'+list.length+' / '+days.length+' ngày đã báo cáo</small></article>'}).join('');
 el('metric').innerHTML=reports.map((z,i)=>'<button type="button" data-metric="'+i+'" aria-pressed="'+(i===selected)+'">'+z.label+'</button>').join('');
 const z=reports[selected];el('trend-title').textContent=z.label;
 const max=Math.max(1,...days.map(x=>value(x,z)||0));const count=days.filter(d=>present(value(d,z))).length;
 el('chart').innerHTML=days.length?'<div class="plot" style="--days:'+days.length+';--tone:'+z.tone+'">'+days.map((d,i)=>{const n=value(d,z),lbl=when(d)+': '+format(n,z),h=present(n)?100*n/max:0;return '<button data-day="'+d+'" type="button" aria-pressed="'+(d===chosen)+'" aria-label="'+lbl+'" title="'+lbl+'"><span class="slot"><i class="barmark'+(present(n)?'':' missing')+'" style="height:'+h+'%"></i></span><span>'+String(i+1).padStart(2,'0')+'</span></button>'}).join('')+'</div>':'<p>Chọn một tháng để xem biểu đồ.</p>';
 el('chart').setAttribute('aria-label',z.label+' theo ngày. '+count+' ngày đã báo cáo.');
 el('detail-table').innerHTML=days.map(d=>'<tr><th scope="row">'+when(d)+'</th>'+reports.map(z=>'<td>'+format(value(d,z),z)+'</td>').join('')+'</tr>').join('');
 detail();
 el('team-output').innerHTML=Object.entries(metrics).map(([role,[,label,unit]])=>{let eligible=tasks.filter(t=>t.role===role&&t.status==='Đã duyệt'&&Object.hasOwn(t.data??{},metrics[role][0]));return '<div class="out-card"><span>'+esc(label)+'</span><strong>'+(eligible.length?vn.format(eligible.reduce((a,b)=>a+units(b),0))+' '+esc(unit):'Chưa có số liệu')+'</strong></div>'}).join('');
}
el('month').onchange=renderDashboard;
el('metric').onclick=e=>{const b=e.target.closest('[data-metric]');if(!b)return;selected=Number(b.dataset.metric);renderDashboard();el('metric').querySelector('[aria-pressed="true"]').focus()};
el('chart').onclick=e=>{const b=e.target.closest('[data-day]');if(b){chosen=b.dataset.day;detail()}};
window.addEventListener('pageshow',()=>{try{daily=JSON.parse(localStorage.getItem(dailyKey)||'null')||structuredClone(seedDaily)}catch{}tasks=restore();renderDashboard()});
renderDashboard();
