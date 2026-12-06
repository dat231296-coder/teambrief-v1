
const fields={
'Content':['Số bài hoàn thành','Chủ đề','Kịch bản hoặc caption','Ngày dự kiến đăng'],
'Thiết kế':['Số hình hoàn thành','Loại ấn phẩm','Phiên bản','Chi tiết cần duyệt'],
'Quay video':['Số video đã quay','Số cảnh đã quay','Cảnh cần quay bổ sung'],
'Editor':['Số video sẵn sàng đăng','Chi tiết cần sửa'],
'Booking KOC':['Số KOC đã chốt','Số KOC đã liên hệ','Số KOC đã gửi mẫu','Số video KOC đã đăng'],
'Vận hành Shop':['Số video đã đăng','Mã hoặc tên sản phẩm','Kết quả cập nhật gian hàng'],
'Quảng cáo':['Chi phí quảng cáo','Số đơn ghi nhận','Nhận xét'],
'Sales & CSKH':['Số khách được tư vấn','Số đơn xác nhận','Vấn đề cần xử lý'],
'Kho & đóng gói':['Số đơn đã đóng gói','Số đơn hoàn','Tồn kho cần kiểm']
};
const metrics={
 'Content':['Số bài hoàn thành','Bài Content hoàn thành','bài'],
 'Thiết kế':['Số hình hoàn thành','Hình đã thiết kế','hình'],
 'Quay video':['Số video đã quay','Video đã quay','video'],
 'Editor':['Số video sẵn sàng đăng','Video sẵn sàng đăng','video'],
 'Booking KOC':['Số KOC đã chốt','KOC đã chốt','người'],
 'Vận hành Shop':['Số video đã đăng','Video đã đăng','video']
};
const quantities={'1':3,'4':5,'7':4,'10':3,'14':2,'15':6,'16':3,'17':2};
const units=t=>metrics[t.role]?Number(t.data?.[metrics[t.role][0]])||0:0;
const people={'Content':'Lan','Thiết kế':'Minh','Quay video':'Hà','Editor':'Hà','Booking KOC':'An','Vận hành Shop':'Vy','Quảng cáo':'Vy','Sales & CSKH':'Mai','Kho & đóng gói':'Nam'};
const demoDate='2026-12-09';
const seed=[
 ['Content','Kịch bản video pha trà 30 giây','2026-12-08','Chờ duyệt','Đã nộp bản nháp kịch bản'],
 ['Content','Caption cho video thử vị trà','2026-12-09','Đang làm',''],
 ['Content','Lên lịch chủ đề tuần tới','2026-12-11','Chưa bắt đầu',''],
 ['Thiết kế','Ảnh bìa sản phẩm trà Ngọc An','2026-12-08','Đã duyệt','Đã duyệt ảnh bìa V2'],
 ['Thiết kế','Banner combo quà tặng','2026-12-08','Cần sửa','Cần chỉnh chữ trên điện thoại'],
 ['Thiết kế','Thumbnail video pha trà','2026-12-10','Đang làm',''],
 ['Quay video','Quay cận sản phẩm','2026-12-09','Chờ duyệt','Đã quay 4 video mẫu'],
 ['Editor','Dựng video giới thiệu 30 giây','2026-12-10','Đang làm',''],
 ['Booking KOC','Lọc và liên hệ nhóm KOC đầu tiên','2026-12-11','Đang làm',''],
 ['Vận hành Shop','Đăng video lên TikTok và rà gian hàng','2026-12-07','Đã duyệt','Đã đăng 3 video mẫu'],
 ['Quảng cáo','Ghi nhận chi phí và đơn TikTok Ads','2026-12-09','Chờ duyệt','Đã nộp báo cáo mẫu'],
 ['Sales & CSKH','Tổng hợp thắc mắc về cách pha','2026-12-09','Đã duyệt','Đã gom 5 câu hỏi thường gặp'],
 ['Kho & đóng gói','Kiểm số lượng hộp và gói trà','2026-12-08','Đang làm',''],
 ['Content','Nội dung chiến dịch tuần này','2026-12-07','Đã duyệt','Hai bài đã duyệt'],
 ['Quay video','Bàn giao video hướng dẫn pha trà','2026-12-07','Đã duyệt','Đã bàn giao sáu video quay'],
 ['Editor','Bàn giao video đã dựng để đăng','2026-12-08','Đã duyệt','Ba video đạt yêu cầu để đăng'],
 ['Booking KOC','Chốt lịch hợp tác nhóm KOC đợt 1','2026-12-08','Đã duyệt','Hai KOC đã xác nhận hợp tác']
].map(([role,title,due,status,result],i)=>({id:String(i+1),role,title,due,status,result,person:people[role],data:quantities[String(i+1)]!==undefined?{[metrics[role][0]]:String(quantities[String(i+1)])}:{},link:'',review:''}));
const el=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const statuses=['Chưa bắt đầu','Đang làm','Chờ duyệt','Cần sửa','Đã duyệt'];
const key='teambrief-demo-v11';
const dailyKey='teambrief-daily-v13';
const dailySchema={
 shop:{title:'Vận hành Shop',fields:[
  ['revenue','Doanh số shop','đ','Tổng giá trị hàng bán ghi nhận theo báo cáo shop trong ngày, chưa trừ tiền Ads. Dùng một cách ghi nhận nhất quán. Nếu không phát sinh, nhập 0.']
 ]},
 ads:{title:'Quảng cáo',fields:[
  ['spend','Tiền quảng cáo','đ','Tổng chi tiêu quảng cáo trong ngày.'],
  ['orders','Đơn ghi nhận từ Ads','đơn','Theo báo cáo Ads, không phải tổng đơn của shop.'],
  ['attributed','Doanh số ghi nhận từ Ads','đ','Theo báo cáo Ads; chỉ để đối chiếu và không cộng vào doanh số shop.']
 ]},
 sales:{title:'Sales',fields:[
  ['customers','Khách đã tư vấn','khách','Đếm khách khác nhau được tư vấn.'],
  ['messages','Tin nhắn xử lý','tin','Tổng lượt tin nhắn xử lý, không phải số khách.'],
  ['closed','Khách chốt mua','khách','Đếm khách khác nhau đã chốt.'],
  ['salesvalue','Giá trị đơn Sales chốt','đ','Tổng giá trị đơn Sales chốt trong ngày; không cộng vào doanh số shop.']
 ]},
 stock:{title:'Kho',fields:[
  ['sold','Sản phẩm bán được','SP','Số lượng sản phẩm đã bán ghi nhận trong ngày, không phải số đơn.'],
  ['packed','Sản phẩm đã đóng gói','SP','Số lượng từng sản phẩm đã đóng gói.'],
  ['shipped','Đơn đã gửi','đơn','Số đơn đã bàn giao cho vận chuyển.'],
  ['returned','Sản phẩm hoàn về','SP','Số sản phẩm thực tế nhận hoàn hôm nay, có thể thuộc đơn các ngày trước.'],
  ['balance','Tồn cuối ngày','SP','Số sản phẩm còn thực tế khi chốt kho cuối ngày.']
 ]}
};
const seedDaily={
 '2026-12-01':{shop:{revenue:1890000},ads:{spend:240000,orders:8,attributed:1000000},stock:{sold:12,packed:13,shipped:10,returned:0,balance:205}},
 '2026-12-02':{shop:{revenue:2740000},ads:{spend:310000,orders:12,attributed:1650000},stock:{sold:18,packed:17,shipped:14,returned:1,balance:187}},
 '2026-12-03':{shop:{revenue:2080000},ads:{spend:280000,orders:9,attributed:1140000},stock:{sold:14,packed:15,shipped:12,returned:2,balance:173}},
 '2026-12-04':{shop:{revenue:3950000},ads:{spend:415000,orders:16,attributed:2210000},stock:{sold:26,packed:24,shipped:19,returned:1,balance:147}},
 '2026-12-05':{shop:{revenue:1620000},ads:{spend:200000,orders:7,attributed:890000},stock:{sold:11,packed:12,shipped:9,returned:0,balance:136}},
 '2026-12-07':{shop:{revenue:0},ads:{spend:0,orders:0,attributed:0}},
 '2026-12-08':{shop:{revenue:2450000},ads:{spend:320000,orders:11,attributed:1730000},sales:{customers:21,messages:54,closed:13,salesvalue:1920000},stock:{sold:16,packed:17,shipped:12,returned:1,balance:138}},
 '2026-12-09':{shop:{revenue:3280000},ads:{spend:450000,orders:14,attributed:2150000},sales:{customers:26,messages:68,closed:17,salesvalue:2640000},stock:{sold:22,packed:24,shipped:18,returned:2,balance:116}}
};
let daily;
try{daily=JSON.parse(localStorage.getItem(dailyKey))||structuredClone(seedDaily)}catch{daily=structuredClone(seedDaily)}
const vn=new Intl.NumberFormat('vi-VN');
const money=n=>typeof n==='number'?vn.format(n)+' đ':'Chưa có số liệu';
function restore(){try{return JSON.parse(localStorage.getItem(key))||structuredClone(seed)}catch{return structuredClone(seed)}}
let tasks=restore();
const late=t=>t.due<demoDate&&!['Đã duyệt','Chờ duyệt'].includes(t.status);
const fmt=d=>d.split('-').reverse().slice(0,2).join('/');
const tag=t=>'<span class="tag '+(t.status==='Đã duyệt'?'good':t.status==='Chờ duyệt'?'wait':t.status==='Cần sửa'?'late':'')+'">'+esc(t.status)+'</span>'+(late(t)?' <span class="tag late">Trễ hạn</span>':'');
const options=(items)=>items.map(([k,l])=>'<option value="'+esc(k)+'">'+esc(l)+'</option>').join('');
const listRoles=Object.keys(fields);
