// Chuyển màn hình, thông báo, hộp thoại, chạy khi mất mạng và tự lấy bản mới.
(function(){
const {$,$$}=VTC,s=VTC.s;const may=$('#may'),hop=$('#hop');
let hen;VTC.bao=t=>{const b=$('#bao');b.textContent=t;b.classList.add('hien');clearTimeout(hen);hen=setTimeout(()=>b.classList.remove('hien'),4200)};
VTC.hop=html=>{const r=$('#hop-ruot');r.innerHTML=html+'<button class="dong" aria-label="Đóng">✕</button>';$('.dong',r).onclick=VTC.dongHop;if(!hop.open)hop.showModal();hop.scrollTop=0;return r};
VTC.dongHop=()=>{if(hop.open)hop.close()};
hop.addEventListener('click',e=>{if(e.target===hop){const r=hop.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)VTC.dongHop()}});
VTC.mauNha=id=>{const n=VTC.NHA.find(x=>x.id===id)||VTC.NHA[0];for(const k in n.mau)document.documentElement.style.setProperty(k,n.mau[k]);$('#nhan-nha').textContent=id==='all'?'CẢ VƯỜN':`${n.ten.toUpperCase()} • TUẦN ${n.tuan}`};
let dang='';
VTC.di=(m,...a)=>{const cu=dang;dang=m;if(cu==='dau')VTC.batDau.roi();if(cu==='choi')VTC.choi.roi();if(cu==='vuon'&&m!=='vuon')VTC.vuon.dong();if((cu==='hoc'||cu==='lam')&&VTC.hoc.roi)VTC.hoc.roi();
 $$('.man').forEach(x=>x.classList.toggle('hien',x.id==='man-'+m));$$('#tab button').forEach(b=>b.dataset.man===(m==='choi'?'lam':m)?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current'));
 const cl=$('#chon-lam');cl.hidden=m!=='lam'&&m!=='choi';$$('button',cl).forEach(b=>b.setAttribute('aria-pressed',b.dataset.di===m));
 ({dau:VTC.batDau.mo,vuon:VTC.vuon.mo,hoc:VTC.hoc.moHoc,lam:VTC.hoc.moLam,choi:VTC.choi.mo,nhan:VTC.hoc.moNhan,bando:VTC.bando.mo})[m](...a);
 if(cu){scrollTo(0,0)}VTC.man=m;$('#nhan-phai').textContent=`${VTC.soXong()} bài • ${s.thu.length} thú`;VTC.huongDan.tuMo(m)};
$('#tab').onclick=e=>{const b=e.target.closest('button');if(b)VTC.di(b.dataset.man)};
$('#chon-lam').onclick=e=>{const b=e.target.closest('button');if(b&&b.dataset.di!==VTC.man)VTC.di(b.dataset.di)};
// iPhone: bàn phím ảo đè lên trang, nên nâng thanh nút lên đúng phần bị che
if(window.visualViewport){const v=visualViewport,nang=()=>document.documentElement.style.setProperty('--ban-phim',v.scale>1.05?'0px':Math.max(0,Math.round(innerHeight-v.height-v.offsetTop))+'px');v.addEventListener('resize',nang);v.addEventListener('scroll',nang)}
function nutTieng(){const b=$('#nut-tieng');b.innerHTML=s.tuy.tieng?'🔊 <span>Tiếng</span>':'🔇 <span>Tắt tiếng</span>';b.setAttribute('aria-pressed',!s.tuy.tieng);b.setAttribute('aria-label',s.tuy.tieng?'Đang bật tiếng, bấm để tắt':'Đang tắt tiếng, bấm để bật')}
$('#nut-tieng').onclick=()=>{s.tuy.tieng=!s.tuy.tieng;VTC.luu();nutTieng();VTC.keu('chao','fish')};
function nutKhung(){may.classList.toggle('nho',s.tuy.nho);$('#nut-khung').textContent=s.tuy.nho?'📱 Điện thoại':'🖥️ Máy tính'}
$('#nut-khung').onclick=()=>{s.tuy.nho=!s.tuy.nho;VTC.luu();nutKhung()};
VTC.veLai=()=>{nutTieng();nutKhung()};
new ResizeObserver(()=>{may.classList.toggle('hep',may.clientWidth<720);VTC.vuon.co()}).observe(may);
may.classList.toggle('hep',may.clientWidth<720);
if(!s.thu.length)VTC.tangThu('chao-mung');
if(!window.VTC_HONG){nutTieng();nutKhung();VTC.di(VTC.nguoiMoi()?'dau':'vuon');VTC.luu();$('#du-phong').hidden=true;window.VTC_XONG=1}
if(VTC.hongCu){const h=VTC.hop(`<h2>Tiến độ trên máy bị hỏng</h2><p>${VTC.hongCu.cuu?`App đã lấy lại bản lưu của lần mở trước: <b>${Object.keys(s.xong).length} bài, ${s.thu.length} thú</b>.`:'App chưa có bản lưu nào để lấy lại. Nếu bạn từng bấm Lưu bản sao, hãy mở lại file đó.'}</p><p class="mo">Bản bị hỏng vẫn được giữ trên máy, không bị xoá.</p><button class="chinh" data-ok>${VTC.hongCu.cuu?'Học tiếp':'Bắt đầu lại'}</button><button class="phu" data-sao>📂 Mở bản sao</button>`);$('[data-ok]',h).onclick=VTC.dongHop;$('[data-sao]',h).onclick=()=>{VTC.dongHop();VTC.bando.moCai()}}
addEventListener('pagehide',VTC.luu);
document.addEventListener('visibilitychange',()=>{if(document.hidden)VTC.luu()});
// Hai tab cùng mở: nhận tiến độ mới nhất từ tab kia để không ghi đè
addEventListener('storage',e=>{if(e.key==='vtc1'&&e.newValue&&document.hidden){try{const m=VTC.sachS(JSON.parse(e.newValue));for(const k of Object.keys(s))delete s[k];Object.assign(s,m)}catch(_){}}});
// Chạy khi mất mạng (chỉ khi mở qua địa chỉ web). Bản mới tự về, tiến độ nằm riêng nên không mất.
if('serviceWorker' in navigator&&/^https?:$/.test(location.protocol)){
 const coCu=!!navigator.serviceWorker.controller;let da=false,cho=false;
 const nap=()=>{if(!da){da=true;VTC.luu();location.reload()}};
 navigator.serviceWorker.addEventListener('controllerchange',()=>{if(!coCu||da)return;if(document.hidden||VTC.man==='vuon'||VTC.man==='bando')nap();else{cho=true;VTC.bao('Có bản mới. App sẽ đổi khi bạn học xong bài này.')}});
 VTC.thuNapMoi=()=>{if(cho)nap()};document.addEventListener('visibilitychange',()=>{if(cho&&document.hidden)nap()});
 // Mạng yếu làm hụt một file thì cả lần cất hỏng: tự thử lại vài lần, không bắt người học mở lại app
 const dangKy=n=>navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(r=>{const w=r.installing;if(w)w.addEventListener('statechange',()=>{if(w.state==='redundant'&&!r.active&&n<4)setTimeout(()=>dangKy(n+1).catch(()=>{}),4000*(n+1))});return r});
 dangKy(0).then(r=>{setInterval(()=>r.update().catch(()=>{}),36e5);document.addEventListener('visibilitychange',()=>{if(!document.hidden)r.update().catch(()=>{})})}).catch(()=>{})}
})();
