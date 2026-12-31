// Bong bóng hướng dẫn: chỉ từng khu vực, từng nút của mỗi màn hình. Tự hiện ở lần đầu, xem lại bằng nút Hướng dẫn.
(function(){
const {$,$$}=VTC,s=VTC.s;
const ds=a=>`<ul>${a.map(([t,c])=>`<li><b>${t}</b>: ${c}</li>`).join('')}</ul>`;
// mỗi bước: [chỗ cần chỉ, tên, lời giải thích]. Chỗ nào không có trên màn hình thì tự bỏ qua.
const BUOC={
dau:[
 ['#man-dau .dong-code','Dòng code','Hai đầu là thẻ, ở giữa là chữ. Bấm vào chữ rồi gõ câu bạn thích.'],
 ['#man-dau .ca-noi','Con cá','Bạn đổi chữ thì cá nói theo ngay. Trang web thật cũng hiện chữ theo cách này.'],
 ['#man-dau [data-chu]','Câu có sẵn','Ngại gõ thì bấm vào đây, app điền giúp bạn.'],
 ['#man-dau .chon-dich','Mục tiêu','Bấm một ô là chọn xong. Sau này đổi trong Bản đồ, mục Cài đặt.']],
vuon:[
 ['','Chào bạn tới Vườn Thú Code','Mình chỉ bạn từng khu vực, từng nút trước khi học nhé. Mất chừng 1 phút, lúc nào cũng xem lại được.'],
 ['#tab','5 màn hình của app','Bấm tên nào thì mở màn hình đó.'+ds([['Vườn thú','nơi các con vật ở, bạn chơi với chúng tại đây'],['Bài học','xem hình, đọc ngắn, rồi đoán thử'],['Thực hành','tự gõ code và xem kết quả'],['Nhận thú','xong bài thì đón và đặt tên cho thú'],['Bản đồ','xem mình học tới đâu, chọn bài, cài đặt']])],
 ['#nut-huong','Nút Hướng dẫn','Bấm vào đây để xem lại các bong bóng này. Bạn đang ở màn hình nào thì nó chỉ màn hình đó.'],
 ['#nut-tieng','Bật, tắt tiếng','Bấm một lần để tắt tiếng con vật, bấm lần nữa để bật lại.'],
 ['#nut-khung','Đổi khung nhìn','Bấm để xem app thu nhỏ như trên điện thoại. Bấm lần nữa để trở về cỡ máy tính.'],
 ['#nhan-phai','Bạn đã có gì','Số bài đã xong và số thú đang nuôi. Xong 1 bài thì thêm 1 thú.'],
 ['.on-moi','Lời nhắc','App nhắc khi có câu cần ôn hoặc khi thú đang ngủ. Bấm nút bên cạnh để làm luôn.'],
 ['#man-vuon .nha','Chọn nơi ở','Bấm để xem thú ở từng nơi. Chỗ có 🔒 sẽ mở khi bạn học thêm bài.'],
 ['#man-vuon .bang-ten>div','Tên con vật đang chọn','Dòng dưới cho biết nó đang vui, đói hay ngủ. Bấm ✏️ để đặt tên khác.'],
 ['#man-vuon [data-ngu]','Cho ngủ, đánh thức','Bấm để con vật đi ngủ. Khi nó ngủ, nút này đổi thành Đánh thức.'],
 ['#man-vuon .canh','Khu vườn','Đây là chỗ các con vật đi lại. Bạn chơi bằng chuột hoặc ngón tay:'+ds([['Chạm','con vật đáp lại bạn'],['Giữ rồi kéo','nhấc nó sang chỗ khác'],['Vuốt trên mình nó','xoa cho nó vui, có con thích có con không'],['Bấm vào chỗ trống','thả đồ ăn, nếu con đó biết ăn']])],
 ['#man-vuon .tt','Xem 4 tâm trạng','Bấm để xem con vật lúc bình thường, vui, đói, ngủ. Chỉ để ngắm, không ảnh hưởng bài học.'],
 ['#man-vuon .nut-choi','Nút chơi riêng','Mỗi loài có trò riêng, ví dụ cá thì thả thức ăn. Chọn con khác thì các nút này cũng đổi.'],
 ['#man-vuon .canh-phai','Bộ sưu tập','Con sáng là con bạn đã có, bấm để chọn. Con mờ là con chưa gặp, ✦ Hiếm là quà của bài thử thách.'],
 ['#man-vuon [data-hoc]','Giờ thì học thôi','Bấm nút này là vào bài tiếp theo, hoặc bài bạn đang học dở. Mỗi bài chừng 5 phút.']],
hoc:[
 ['#man-hoc .buoc','Các bước của một bài','Mỗi bài đi từ trái sang phải. Ô sáng là bước bạn đang làm, ô có ✓ là đã xong.'],
 ['#man-hoc .huy','Bạn đang ở bài nào','Dòng này ghi tuần, số bài và tên bài.'],
 ['#man-hoc .muc-tieu','Mục tiêu của bài','Mỗi bài chỉ có một việc. Học xong là bạn làm được đúng việc này.'],
 ['#man-hoc .hinh-bai','Hình minh họa','Nhìn hình trước để đoán ý, rồi đọc câu ngay bên dưới.'],
 ['#man-hoc .cau','Ý chính của bài','Chỉ một hai câu ngắn. Đây là phần cần nhớ nhất.'],
 ['#man-hoc .cau .tu','Từ gạch chân chấm','Đây là từ mới. Bấm vào để xem cách đọc và nghĩa.'],
 ['#man-hoc [data-ky]','Ký hiệu này là gì','Bấm để xem từng dấu trong đoạn code đọc là gì và dùng để làm gì.'],
 ['#man-hoc .chon','Chọn câu bạn đoán','Bấm một câu, app giải thích ngay. Đoán chưa đúng không bị trừ gì.'],
 ['#man-hoc .chinh','Sang bước sau','Xem xong thì bấm nút to này. Nếu nút đang mờ, bạn cần chọn một câu trước đã.'],
 ['#man-hoc .thu-ke','Ví dụ với thú cưng','Đọc chuyện con vật trước cho dễ hình dung, rồi mới tới tên gọi thật trong code.'],
 ['#man-hoc .the-day:not(.the-day~.the-day)','Khung giải thích thêm','Khung 🏷 nói thẻ dùng để làm gì. Khung 📂 nói file hay thư mục trong bài từ đâu ra.'],
 ['#man-hoc details.ly:last-child','Hiểu kỹ hơn','Phần lý thuyết đầy đủ nằm ở đây. Bấm vào dòng này để mở ra, bấm lần nữa để đóng.']],
lam:[
 ['#chon-lam','Học theo bài hoặc chơi tự do','Bài đang học thì có đề và được chấm. Sân chơi thì muốn gõ gì cũng được, không ai chấm.'],
 ['#man-lam .buoc','Các bước của một bài','Ô sáng là bước bạn đang làm. Ở đây bạn sẽ tự tay gõ code.'],
 ['#man-lam .viec','Đề bài','Việc cần làm nằm ở dòng này. Đọc kỹ rồi hãy gõ.'],
 ['#man-lam .soan','Ô viết code','Bấm vào ô rồi gõ. Số bên trái là số dòng, khi có lỗi app sẽ chỉ đúng dòng đó.'],
 ['#man-lam .phim','Phím ký tự khó gõ','Bấm để thêm nhanh các dấu như < > / mà bàn phím điện thoại hay giấu.'],
 ['#man-lam [data-ky]','Ký hiệu','Bấm để xem mỗi dấu trong bài đọc là gì và dùng để làm gì.'],
 ['#man-lam [data-lai]','Viết lại','Bấm để đưa ô code về như lúc đầu. Phần bạn đã gõ trong ô sẽ mất.'],
 ['#man-lam .lam-luoi>.o:nth-child(2)','Kết quả','Code của bạn chạy ra gì thì hiện ở đây. Gõ xong chờ một chút là nó tự đổi.'],
 ['#man-lam [data-goi]','Gợi ý','Bấm lần một để có hướng nghĩ, lần hai để biết sửa chỗ nào. Lần ba mới là bài mẫu.'],
 ['#man-lam [data-chay]','Chạy thử','Gõ xong thì bấm để app chấm. Chưa đúng thì app chỉ chỗ cần sửa, bạn thử bao nhiêu lần cũng được.'],
 ['#man-lam .nhieu-chu','Ô trả lời','Viết câu trả lời bằng lời của bạn, chừng 2 đến 3 câu.'],
 ['#man-lam .ds-tich','Danh sách việc','Làm xong việc nào thì tích ô của việc đó. Tích đủ thì nút bên dưới mới sáng.'],
 ['#man-lam .chinh:not([data-chay])','Nút hoàn thành','Làm xong phần trên thì bấm nút này để đi tiếp.'],
 ['#man-lam .sau-the','Xem lại lý thuyết','Quên thì mở các khung này ra đọc lại, không cần quay về Bài học.']],
choi:[
 ['#chon-lam','Đang ở Sân chơi','Bấm Bài đang học để quay lại bài. Code ở sân chơi vẫn được giữ.'],
 ['#man-choi .nha','Chọn thứ muốn viết','Trang web, Python, SQL hay Git đều có mẫu chạy sẵn.'],
 ['#man-choi .the-tab','Ba phần của trang','HTML là khung, CSS là phần nhìn, JavaScript là phần phản hồi. Cả ba chạy chung.'],
 ['#man-choi .soan','Ô viết code','Sửa thoải mái, hỏng cũng không sao. Kết quả tự đổi theo.'],
 ['#man-choi .lam-luoi>.o:nth-child(2)','Kết quả','Trang của bạn hiện ở đây. Con vật ở góc sẽ vui khi bạn bấm Chạy và code chạy được.'],
 ['#man-choi [data-tai]','Tải trang về máy','Bấm để lấy trang của bạn thành file index.html. Mở được trên máy, không cần app.'],
 ['#man-choi [data-mau]','Về mẫu','Bấm để đưa ô này về code mẫu. Lỡ tay thì lấy lại được ngay.'],
 ['#man-choi [data-chay]','Chạy','Bấm để app soi lỗi giúp và báo sai ở dòng nào.']],
nhan:[
 ['#man-nhan .ve-thu','Bạn nhỏ mới','Đây là con vật bạn được tặng vì học xong bài. Nó đã ở sẵn trong vườn.'],
 ['#man-nhan .dat-ten','Đặt tên','Gõ tên vào ô rồi bấm Đặt tên. Sau này đổi lại trong Vườn thú cũng được.'],
 ['#man-nhan [data-ve]','Vẽ lại','Bấm để xem con vật được vẽ lại từng nét.'],
 ['#man-nhan .chinh','Xem bản đồ','Bấm để xem bạn đã đi tới đâu trong 12 tuần.'],
 ['#man-nhan [data-tiep]','Bài tiếp theo','Còn sức thì bấm để học luôn bài sau.'],
 ['#man-nhan [data-choi]','Chơi với bạn nhỏ','Bấm để về vườn và chơi với đúng con vật này.'],
 ['#man-nhan a.phu','Nhờ bot nhắc ôn','Bấm để mở Telegram, bot sẽ nhắc bạn ôn bài này.'],
 ['#man-nhan details.ly:last-child','Nguồn','Bấm để xem trang tài liệu gốc, nếu bạn muốn đọc thêm.']],
bando:[
 ['#man-bando .nha','4 mục trong Bản đồ','Bấm tên nào thì mở mục đó.'+ds([['Bản đồ','đường học 12 tuần'],['Mình làm được gì','những việc bạn đã tự viết code đúng'],['Có gì mới','tin về công nghệ web, tự cập nhật thứ Hai'],['Cài đặt','giữ tiến độ, cài app, nối bot']])],
 ['#svg-map-12weeks','Đường học 12 tuần','Mỗi chấm tròn là 1 tuần, chỗ ghi "Bạn ở đây" là tuần bạn đang học. Bấm một chấm để xem các bài của tuần đó.'],
 ['#man-bando .nga','3 ngả sau tuần 12','Học xong phần chung thì chọn hướng mình thích. Bấm để xem trước từng ngả có gì.'],
 ['#man-bando .ds-bai','Danh sách bài','Bấm một bài để vào học. ✅ là đã xong, 🏆 là thử thách, 🛠 là dự án.'],
 ['#man-bando .ds','Việc bạn đã làm được','Mỗi dòng là một bài bạn tự viết đúng mà không xem đáp án.'],
 ['#man-bando .tin','Một tin mới','Bấm tên tin để mở trang gốc bằng tiếng Anh.'],
 ['#man-bando .chon-dich','Mục tiêu của bạn','Bấm một ô để đổi. Học xong 12 tuần, app đưa bạn tới phần này trước.'],
 ['#man-bando [data-dau]','Xem lại 60 giây đầu','Bấm để làm lại màn sửa dòng code đầu tiên với con cá.'],
 ['#man-bando [data-luu]','Lưu bản sao','Bấm để tải tiến độ về máy thành một file, nằm trong thư mục Tải xuống. App sẽ nhắc khi có từ 3 bài chưa lưu.'],
 ['#man-bando [data-mo]','Mở bản sao','Bấm rồi chọn file đã lưu để lấy lại tiến độ, ví dụ khi đổi sang máy khác.'],
 ['#man-bando [data-hoantac]','Quay lại','Lỡ mở nhầm bản sao thì bấm để lấy lại tiến độ trước đó.'],
 ['#man-bando [data-cai]','Cài ngay','Bấm để đưa app ra màn hình như một ứng dụng bình thường.'],
 ['#man-bando .dat-ten','Nối bot Telegram','Gõ tên bot của bạn rồi bấm Lưu. Cuối mỗi bài sẽ có nút nhờ bot nhắc ôn.'],
 ['#man-bando [data-ve]','Về vườn thú','Bấm để quay lại chơi với các con vật.']]};
let lop=null,cac=[],k=0,man='',truoc=null;
const thay=q=>$$(q).find(e=>{const r=e.getBoundingClientRect();return r.width>0&&r.height>0});
const het=()=>man==='vuon'&&k===cac.length-1;
function dat(){if(!lop)return;const b=$('.bong',lop),o=$('.soi',lop),m=$('.mui',lop),[q]=cac[k],e=q&&thay(q),W=document.documentElement.clientWidth,H=innerHeight,w=b.offsetWidth,h=b.offsetHeight,gan=(v,a,c)=>Math.max(a,Math.min(c,v));
 if(!e){o.style.cssText='left:50%;top:50%;width:0;height:0;border:0';b.style.left=(W-w)/2+'px';b.style.top=Math.max(10,(H-h)/2)+'px';m.hidden=true;return}
 const r=e.getBoundingClientRect(),x1=Math.max(4,r.left-6),y1=Math.max(4,r.top-6),x2=Math.min(W-4,r.right+6),y2=Math.min(H-4,r.bottom+6),cx=(x1+x2)/2,cy=(y1+y2)/2,G=16;
 o.style.cssText=`left:${x1}px;top:${y1}px;width:${Math.max(0,x2-x1)}px;height:${Math.max(0,y2-y1)}px`;
 let x=gan(cx-w/2,10,W-w-10),y,mx,my;m.hidden=false;
 if(y2+G+h<=H-6){y=y2+G;mx=cx-x;my=0}else if(y1-G-h>=6){y=y1-G-h;mx=cx-x;my=h}
 else if(x1-G-w>=6||x2+G+w<=W-6){const tr=x1-G-w>=6;x=tr?x1-G-w:x2+G;y=gan(cy-h/2,8,H-h-8);mx=tr?w:0;my=gan(cy-y,24,h-24)}
 else{y=H-h-8;m.hidden=true}
 b.style.left=x+'px';b.style.top=y+'px';m.style.left=(my===0||my===h?gan(mx,24,w-24):mx)+'px';m.style.top=my+'px'}
function ve(){const[q,t,c]=cac[k],b=$('.bong',lop),cuoi=k===cac.length-1;
 b.innerHTML=`<i class="mui"></i><div class="dau-bong"><span class="huy vang">${k+1} / ${cac.length}</span><button class="nut-nho" data-hd="bo">${cuoi?'Đóng':'Bỏ qua'}</button></div><h2 id="ten-bong">${t}</h2><div class="loi-bong" id="loi-bong">${c}</div><div class="hang-bong">${k?'<button class="phu" data-hd="lui">◂ Lùi</button>':''}<button class="phu dam" data-hd="toi">${het()?'▶ Bắt đầu học':cuoi?'Mình hiểu rồi':k?'Tiếp ▸':'Xem thử ▸'}</button></div>`;
 const e=q&&thay(q);if(e){e.scrollIntoView({block:'nearest',inline:'nearest',behavior:'instant'});const r=e.getBoundingClientRect(),can=Math.max(14,(innerHeight-r.height-b.offsetHeight-16)/2);scrollBy({top:r.top-can,behavior:'instant'})}
 dat();$('[data-hd=toi]',b).focus({preventScroll:true})}
function dong(){if(!lop)return;lop.remove();lop=null;for(const e of[$('.dau'),$('#may')])e.inert=false;s.tuy.hd[man]=1;VTC.luu();removeEventListener('scroll',dat,true);removeEventListener('resize',dat);scrollTo({top:0,behavior:'instant'});if(truoc&&truoc.isConnected)truoc.focus({preventScroll:true});truoc=null}
function buoc(d){if(d==='bo')return dong();if(d==='lui'){if(k){k--;ve()}return}if(k<cac.length-1){k++;return ve()}const h=het();dong();if(h)VTC.hocNgay()}
function mo(m){if(lop)return;const c=(BUOC[m]||[]).filter(([q])=>!q||thay(q));if(!c.length)return VTC.bao('Màn hình này chỉ có một nút. Bạn bấm nút đó để đi tiếp nhé.');
 man=m;cac=c;k=0;truoc=document.activeElement;lop=document.createElement('div');lop.id='huong-dan';lop.innerHTML='<div class="soi"></div><div class="bong" role="dialog" aria-modal="true" aria-labelledby="ten-bong" aria-describedby="loi-bong"></div>';document.body.append(lop);for(const e of[$('.dau'),$('#may')])e.inert=true;
 lop.onclick=e=>{const b=e.target.closest('[data-hd]');if(b)buoc(b.dataset.hd)};
 lop.onkeydown=e=>{if(e.key==='Escape')buoc('bo');else if(e.key==='ArrowRight')buoc('toi');else if(e.key==='ArrowLeft')buoc('lui');else return;e.preventDefault()};
 addEventListener('scroll',dat,true);addEventListener('resize',dat);ve();if(document.fonts)document.fonts.ready.then(dat)}
// Lần đầu tới màn hình nào thì tự chỉ màn hình đó. Bài tải chậm nên chờ tới khi có nội dung.
const CO={vuon:'.canh .thu',hoc:'#man-hoc .chinh',lam:'#man-lam .chinh',choi:'#man-choi .chinh',nhan:'#man-nhan .ve-thu',bando:'#svg-map-12weeks'};let hen;
VTC.huongDan={mo:()=>mo(VTC.man),dong,BUOC,
 tuMo(m){clearTimeout(hen);if(lop)dong();if(!CO[m]||s.tuy.hd[m]||window.VTC_KHONG_HD)return;let n=0;const thu=()=>{if(VTC.man!==m||lop)return;if(thay(CO[m])&&!$('#hop').open&&!document.hidden)mo(m);else if(n++<40)hen=setTimeout(thu,250)};hen=setTimeout(thu,450)}};
$('#nut-huong').onclick=()=>mo(VTC.man);
})();
