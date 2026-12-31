// 60 giây đầu cho người mới: sửa một dòng code, thú đáp lại ngay, rồi chọn mục tiêu. Làm lại được trong Bản đồ > Cài đặt.
(function(){
const {$,$$,thoat}=VTC,s=VTC.s,GOC='Chào bạn';let hen;
VTC.nguoiMoi=()=>!s.tuy.hd.dau&&!window.VTC_KHONG_HD&&!Object.keys(s.xong).length&&!Object.keys(s.nhap).length;
const DICH=[...VTC.NGA.map(n=>[n.id,n.icon,n.ten,{web:'Trang bán hàng, trang giới thiệu, ứng dụng nhỏ',tudong:'Để máy làm thay việc bảng tính, báo cáo',dulieu:'Hỏi, lọc và cộng số liệu từ bảng'}[n.id]]),['chua','🌱','Chưa biết, cứ học thử','Chọn sau cũng được, bài học vẫn như nhau']];
VTC.DICH=DICH;
VTC.chonDich=(o,xong)=>{o.innerHTML=DICH.map(([i,h,t,c])=>`<button data-dich="${i}" aria-pressed="${s.tuy.dich===i}"><span aria-hidden="true">${h}</span><span><b>${thoat(t)}</b><small>${thoat(c)}</small></span></button>`).join('');
 o.onclick=e=>{const b=e.target.closest('[data-dich]');if(!b)return;s.tuy.dich=b.dataset.dich;VTC.luu();$$('button',o).forEach(x=>x.setAttribute('aria-pressed',x===b));xong(s.tuy.dich)}};
function mo(){const o=$('#man-dau'),l=VTC.loai('fish');clearTimeout(hen);let da=false;
 o.innerHTML=`<div class="oled the dau-tien"><h1>Dòng code đầu tiên của bạn</h1><p class="cau-phu">Sửa chữ trong dòng code dưới đây, cá sẽ nói đúng như vậy.</p>
 <div class="ca-noi"><p class="loi-ca" aria-live="polite"></p><div class="ca" role="img" aria-label="Con cá"></div></div>
 <div class="dong-code"><span class="k-the">&lt;p&gt;</span><input maxlength="40" aria-label="Chữ nằm giữa thẻ p mở và thẻ p đóng" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="done"><span class="k-the">&lt;/p&gt;</span></div>
 <div class="hang"><button class="phu" data-chu="Cho cá ăn đi">Cho cá ăn đi</button><button class="phu" data-chu="Bơi thôi nào">Bơi thôi nào</button></div>
 <div class="duoc" aria-live="polite"></div></div><button class="chinh" disabled>Tiếp: chọn mục tiêu</button><div class="hang"><button class="nut-nho" data-bo>Bỏ qua phần này</button></div>`;
 const i=$('input',o),n=$('.loi-ca',o),ca=$('.ca',o),nut=$('.chinh',o);i.value=GOC;n.textContent=GOC;
 const ve=(tt,an)=>{ca.innerHTML=VTC.veThu(l.svg,tt,l.mau);ca.className='ca';void ca.offsetWidth;ca.classList.add(an)};ve('normal','anim-idle-swim');
 const doi=keu=>{const v=i.value.trim();n.textContent=v||'...';if(!v||v===GOC)return;ve('happy','anim-happy');clearTimeout(hen);hen=setTimeout(()=>ve('normal','anim-idle-swim'),2200);if(keu)VTC.keu('vui','fish');
  if(!da){da=true;nut.disabled=false;$('.duoc',o).innerHTML='<div class="gop tot"><b>Bạn vừa sửa code thật đấy.</b> <code>&lt;p&gt;</code> báo cho máy: đây là một đoạn chữ, hãy hiện nó ra.</div>'}};
 i.oninput=()=>{VTC.go=Date.now();doi(false)};
 i.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();i.blur();VTC.go=0;doi(true);if(da)nut.focus({preventScroll:true})}};
 $$('[data-chu]',o).forEach(b=>b.onclick=()=>{VTC.go=0;i.value=b.dataset.chu;doi(true)});
 nut.onclick=()=>dich(o);$('[data-bo]',o).onclick=()=>VTC.di('vuon')}
function dich(o){clearTimeout(hen);
 o.innerHTML='<div class="oled the dau-tien"><h1 tabindex="-1">Bạn học để làm gì?</h1><p class="cau-phu">12 tuần đầu ai cũng học như nhau. Sau đó app đưa bạn tới phần bạn chọn, đổi lại lúc nào cũng được.</p><div class="chon-dich" role="group" aria-label="Mục tiêu"></div></div>';
 VTC.chonDich($('.chon-dich',o),()=>VTC.di('vuon'));$('h1',o).focus({preventScroll:true});scrollTo(0,0)}
VTC.batDau={mo,roi(){clearTimeout(hen);s.tuy.hd.dau=1;VTC.luu()}};
})();
