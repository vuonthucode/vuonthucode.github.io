// Bài học 5 bước: Nhìn, Đoán, Sửa, Tự viết, Nhận thú. Dữ liệu bài nằm ở thư mục data/.
(function(){
const {$,$$,thoat}=VTC,s=VTC.s;
VTC.chu=t=>thoat(t).replace(/`([^`]+)`/g,'<code>$1</code>').replace(/\[\[([\w-]+)\|([^\]]+)\]\]/g,'<button type="button" class="tu" data-tu="$1">$2</button>').replace(/\*\*([^*]+)\*\*/g,'<b>$1</b>');
const MUC=VTC.MUC,chua=id=>MUC.find(m=>m.bai.some(b=>b[0]===id));
VTC.timBai=id=>{const m=chua(id);return m&&{m,b:m.bai.find(b=>b[0]===id),i:m.bai.findIndex(b=>b[0]===id)}};
VTC.layBai=async id=>{const m=chua(id);if(!m)throw 0;if(!VTC.B[id])await VTC.nap('data/'+m.file);return VTC.B[id]};
const nhap=id=>s.nhap[id]=s.nhap[id]||{buoc:1,ma:{},goi:{},xem:{},tich:{},doan:null};
// xong 12 tuần thì vào ngả người học đã chọn trước
const theoDich=()=>[...MUC].sort((a,b)=>(a.nga?a.nga===s.tuy.dich?1:2:0)-(b.nga?b.nga===s.tuy.dich?1:2:0));
const keTiep=()=>{for(const m of theoDich())for(const b of m.bai)if(!s.xong[b[0]])return b[0];return MUC[0].bai[0][0]};
VTC.keTiep=keTiep;
const hienTai=()=>{const d=s.dang&&s.dang.id;return d&&chua(d)?d:keTiep()};
// nút Bắt đầu học: bài đang dở thì học tiếp đúng chỗ, xong rồi thì sang bài sau
VTC.baiHienTai=()=>{const d=hienTai();return s.xong[d]?keTiep():d};VTC.hocNgay=()=>VTC.hocBai(VTC.baiHienTai());
const cacBuoc=b=>[1,b.doan&&2,b.sua&&3,4,5].filter(Boolean);
const TEN={1:'Nhìn',2:'Đoán',3:'Sửa',4:'Tự viết',5:'Nhận thú'};
function thanhBuoc(b,n){return `<div class="buoc" aria-label="Bước ${TEN[n]}">${cacBuoc(b).map(k=>`<span class="${k===n?'dang':k<n?'xong':''}">${k<n?'✓ ':''}${k===4&&(b.duan||b.noi)?(b.duan?'Làm thật':'Trả lời'):TEN[k]}</span>`).join('')}</div>`}
function nhan(b){const t=VTC.timBai(b.id),k=t.b[2];return `<span class="huy">${t.m.nga?t.m.ten:'Tuần '+t.m.tuan} • ${k==='t'?'Thử thách':k==='d'?'Dự án':'Bài '+(t.i+1)} • ${thoat(b.ten)}</span>`}
const ly=(b,mo)=>b.ly?`<details class="ly" ${mo?'open':''}><summary>📖 Hiểu kỹ hơn</summary>${b.ly.map(([t,c,m])=>`<div class="ly-muc"><h3>${VTC.chu(t)}</h3><p>${VTC.chu(c)}</p>${m?`<pre class="khoi-ma">${VTC.toMau(m,b.maLy||(b.viet&&b.viet.loai)||b.loai)}</pre>`:''}</div>`).join('')}</details>`:'';
const them1=([t,c,m])=>`<h4>${thoat(t)}</h4><p>${VTC.chu(c)}</p>${m?`<pre class="khoi-ma">${thoat(m)}</pre>`:''}`;
// Sổ tay thẻ: thẻ để làm gì, máy tự làm gì, và kết quả thật do chính trình duyệt vẽ ra
const the1=k=>{const x=VTC.THE[k];return `<div class="ly-muc"><h3>${VTC.chu('`<'+k+'>`')}</h3><p><b>Dùng để:</b> ${VTC.chu(x.de)}</p><p><b>Máy tự làm:</b> ${VTC.chu(x.tu)}</p><div class="the-doi"><div><small>Bạn viết</small><pre class="khoi-ma">${VTC.toMau(x.ma,'html')}</pre></div><div><small>Trang hiện ra</small>${x.an?'<p class="the-an">Không hiện gì trong trang.</p>':`<the-ra data-k="${thoat(k)}"></the-ra>`}</div></div>${x.them?`<div class="the-them">${x.them.map(them1).join('')}</div>`:''}</div>`};
const theBai=(b,mo)=>{const d=VTC.THE_BAI[b.id];if(!d)return'';const phu=VTC.THE_PHU[b.id]||[],ch=d.filter(k=>!phu.includes(k));return `<details class="ly the-day" ${mo?'open':''}><summary>🏷 ${ch.length>1?'Mỗi thẻ':'Thẻ này'} để làm gì</summary>${ch.map(the1).join('')}${phu.length?`<details class="the-phu"><summary>➕ ${phu.length} thẻ đi kèm, đọc sau cũng được</summary>${phu.map(the1).join('')}</details>`:''}</details>`};
// chuyện của thú trước, tên gọi thật trong code sau
const thuKe=b=>{const x=VTC.THU_KE[b.id];return x?`<div class="thu-ke"><p>🐾 ${VTC.chu(x[0])}</p><p><small>Trong code gọi là</small> <b>${VTC.chu(x[1])}</b></p></div>`:''};
const maBai=b=>[b.doan&&b.doan.ma,b.sua&&b.sua.code,b.sua&&b.sua.dap,b.viet&&b.viet.code,b.viet&&b.viet.dap].filter(Boolean);
VTC.moKy=(ma,loai)=>{const k=VTC.kyTrong(ma.join('\n'),loai);VTC.hop(`<h2>Ký hiệu trong code này</h2>${k.length?`<dl class="ky-ds">${k.map(x=>{const[d,c]=VTC.KY[loai][x];return `<div><dt><code>${thoat(x)}</code><span>đọc là "${thoat(d)}"</span></dt><dd>${thoat(c)}</dd></div>`}).join('')}</dl>`:'<p>Đoạn này chưa có ký hiệu nào cần giải thích.</p>'}`)};
const oDau=(b,mo)=>{const d=VTC.O_DAU[b.id];return d?`<details class="ly o-dau" ${mo?'open':''}><summary>📂 Cái này ở đâu ra</summary><div class="ly-muc"><div class="the-them">${d.map(them1).join('')}</div></div></details>`:''};
if(!customElements.get('the-ra'))customElements.define('the-ra',class extends HTMLElement{connectedCallback(){if(this.shadowRoot)return;const x=VTC.THE[this.dataset.k];if(!x)return;const r=this.attachShadow({mode:'open'});
 r.innerHTML='<style>:host{all:initial;display:block;background:#fff;border-radius:12px;overflow:auto}#r{font:16px/1.5 system-ui,sans-serif;color:#0f172a;padding:2px 12px;min-height:44px}img{max-width:100%}</style><div id="r">'+(x.ra||x.ma).replace(/src="([\w-]+\.svg)"/g,(m,t)=>VTC.ANH[t]?`src="${VTC.ANH[t]}"`:m)+'</div>';
 r.addEventListener('click',e=>{if(e.target.closest('a')){e.preventDefault();VTC.bao('Ở trang thật, bấm vào đây sẽ sang trang khác.')}});r.addEventListener('submit',e=>{e.preventDefault();VTC.bao('Phiếu đã được gửi thử. Không có gì gửi đi thật.')})}});
const loiNap=o=>{o.innerHTML='<div class="oled the"><p class="cau">Chưa mở được bài này. Bạn kiểm tra mạng rồi thử lại nhé.</p></div><button class="chinh">Thử lại</button>';$('.chinh',o).onclick=()=>VTC.di(VTC.man)};
const tron=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
function mo5(id){const n=nhap(id);s.dang={id};VTC.luu();return n}
function hocBai(id,buoc){const n=nhap(id);s.dang={id};if(buoc)n.buoc=buoc;VTC.luu();VTC.di(n.buoc>=5?'hoc':n.buoc>=3?'lam':'hoc')}
VTC.hocBai=id=>{const n=nhap(id);if(s.xong[id])n.buoc=1;hocBai(id)};
let luot=0;
async function lay(o){const l=++luot;const id=hienTai(),n=mo5(id);let b;try{b=await VTC.layBai(id);if(!b)throw 0}catch(e){if(l===luot)loiNap(o);return null}return l===luot?{b,n,id}:null}
async function moHoc(){const o=$('#man-hoc');const k=await lay(o);if(!k)return;const{b,n}=k;(n.buoc===2&&b.doan?doan:nhin)(o,b,n)}
function sangLam(b,n){n.buoc=Math.max(n.buoc>=5?3:n.buoc,b.sua?3:4);if(!b.sua)n.buoc=4;VTC.luu();VTC.di('lam')}
function nhin(o,b,n){
 o.innerHTML=thanhBuoc(b,1)+`<div class="oled the">${nhan(b)}<p class="muc-tieu">🎯 <b>Mục tiêu:</b> ${VTC.chu(b.lam)}</p><div class="hinh-bai"></div><p class="cau">${VTC.chu(b.nhin)}</p></div><button class="chinh">${b.doan?'Đoán thử':b.duan?'Bắt tay làm':b.noi?'Trả lời thử':'Thử ngay'}</button><div class="sau-the">${thuKe(b)}${theBai(b,b.id.slice(-2)!=='tt')}${oDau(b,1)}${ly(b)}</div>`;
 const g=$('.hinh-bai',o);if(b.chay)VTC.chayDong(g,b.chay);else g.innerHTML=b.hinh(VTC.h);
 $('.chinh',o).onclick=()=>{if(b.doan){n.buoc=Math.max(n.buoc,2);VTC.luu();doan(o,b,n);scrollTo(0,0)}else sangLam(b,n)}}
function doan(o,b,n){const d=b.doan;
 o.innerHTML=thanhBuoc(b,2)+`<div class="oled the">${nhan(b)}${d.ma?`<pre class="khoi-ma">${VTC.toMau(d.ma,d.loai||b.loai)}</pre>${VTC.KY[d.loai||b.loai]?'<button class="nut-nho" data-ky>🔣 Ký hiệu này là gì?</button>':''}`:''}<p class="cau">${VTC.chu(d.hoi||'Theo bạn đoạn này sẽ ra gì?')}</p><div class="chon"></div><div class="sau" hidden style="display:grid;gap:12px;width:100%;justify-items:center"></div></div><button class="chinh" disabled>${b.sua?'Sửa thử':'Tự viết'}</button>`;
 const nk=$('[data-ky]',o);if(nk)nk.onclick=()=>VTC.moKy([d.ma],d.loai||b.loai);
 const c=$('.chon',o),sau=$('.sau',o),nut=$('.chinh',o);const tt=n.doan!=null?d.chon.map((_,i)=>i):tron(d.chon.map((_,i)=>i));
 c.innerHTML=tt.map(i=>`<button data-i="${i}">${VTC.chu(d.chon[i])}</button>`).join('');
 const hien=(i,moi)=>{n.doan=i;VTC.luu();$$('button',c).forEach(x=>{x.disabled=true;const k=+x.dataset.i;if(k===d.dung)x.classList.add('dung');else if(k===i)x.classList.add('chua')});sau.hidden=false;const dg=i===d.dung;sau.innerHTML=`<div class="giai"><b>${dg?'Bạn đoán đúng rồi.':'Gần đúng thôi, đoán để nhớ lâu mà.'}</b> ${VTC.chu(d.giai)}</div>${ly(b)}`;nut.disabled=false;if(moi)VTC.keu(dg?'dung':'sai')};
 c.onclick=e=>{const x=e.target.closest('button');if(x&&!x.disabled)hien(+x.dataset.i,true)};if(n.doan!=null)hien(n.doan);
 nut.onclick=()=>sangLam(b,n)}
let dep=null;
async function moLam(){const o=$('#man-lam');const k=await lay(o);if(!k)return;const{b,n}=k;
 let bc=n.buoc>=5?(b.sua?3:4):n.buoc;if(bc<3)bc=b.sua?3:4;if(!b.sua)bc=4;lam(o,b,n,bc)}
function lam(o,b,n,bc){if(dep)dep();dep=null;if(b.duan)return duan(o,b,n);if(b.noi)return noi(o,b,n);
 const k=bc===3?'sua':'viet',ex=b[k],loai=ex.loai||b.loai,coHinh=['html','css','tsx'].includes(loai)||!!ex.html,tenL={html:'HTML',css:'CSS',js:'JavaScript',ts:'TypeScript',tsx:'React',py:'Python',sql:'SQL',git:'Dòng lệnh Git',chu:'Chữ'}[loai];
 o.innerHTML=thanhBuoc(b,bc)+`<p class="viec">${VTC.chu(ex.viec)}</p><div class="lam-luoi"><div class="oled o"><div class="nhan"><span>✏️ ${tenL}</span><span class="hang" style="gap:6px">${VTC.KY[loai]?'<button class="nut-nho" data-ky>🔣 Ký hiệu</button>':''}<button class="nut-nho" data-lai>↺ Viết lại</button></span></div><div class="cho-soan"></div>${ex.html&&ex.hien!==0?`<details class="ly"><summary>Xem phần HTML có sẵn</summary><div class="ly-muc"><pre class="khoi-ma">${VTC.toMau(ex.html.trim(),'html')}</pre></div></details>`:''}${ex.xemThem?`<div class="ly-muc" style="padding:0">${ex.xemThem}</div>`:''}</div><div class="oled o"><div class="nhan"><span>📺 Kết quả</span></div><div class="ket ${coHinh?'':'an'}"></div><div class="may-in" ${coHinh&&loai!=='js'?'hidden':''} aria-live="polite"></div></div></div><div class="thanh-duoi"><div class="tra" aria-live="polite"></div><div class="hang"><button class="phu" data-goi>💡 Gợi ý</button><button class="chinh" data-chay>▶ Chạy thử</button></div></div><div class="sau-the">${theBai(b)}${oDau(b)}${ly(b)}</div>`;
 const tra=$('.tra',o),mi=$('.may-in',o),nut=$('.chinh',o),khung=$('.ket',o);let hen,lap=false,dang=0,xongRoi=false;
 const luoi=$('.lam-luoi',o);luoi.classList.toggle('co-phim',matchMedia('(pointer:coarse)').matches||innerWidth<720);
 const trong=()=>{mi.innerHTML='<span class="trong">Kết quả sẽ hiện ở đây.</span>'};trong();
 const inRa=(t,kieu)=>{if(t===null)return;if($('.trong',mi))mi.innerHTML='';mi.hidden=false;const e=document.createElement('div');if(kieu==='do')e.className='do';if(kieu==='bang'){}e.textContent=t;mi.append(e);mi.scrollTop=mi.scrollHeight};
 const sd=VTC.soan($('.cho-soan',o),{loai,ma:n.ma[k]??ex.code??'',ten:'Ô viết code '+tenL,khiDoi:v=>{n.ma[k]=v;clearTimeout(hen);hen=setTimeout(()=>{VTC.luu();if(!lap)xem()},['html','css'].includes(loai)?350:900);if(!xongRoi)tra.innerHTML=''}});
 const goi=(kiem)=>VTC.chayMa({loai,ma:sd.lay(),html:ex.html,css:ex.css,nap:ex.nap,mang:ex.mang,kho:ex.kho,het:ex.het,doi:ex.doi,khung,inRa,kiem,loiSau:l=>{gop(l,'')}});
 async function xem(){const d=++dang;if(!sd.lay().trim()){khung.innerHTML='';return trong()}trong();const r=await goi([]);if(d!==dang||r.bo)return;if(r.loi&&r.loi.lap){lap=true;gop(r.loi,'')}}
 function gop(l,lop){tra.innerHTML=`<div class="gop ${lop}">${l.dong?`<b>Dòng ${l.dong}:</b> `:''}${VTC.chu(l.chu)}</div>`;sd.loi(l.dong)}
 async function chayThu(){clearTimeout(hen);const ma=sd.lay();n.ma[k]=ma;VTC.luu();lap=false;sd.loi(0);
  if(!ma.trim()){VTC.keu('sai');return gop({chu:'Ô đang trống. Bạn gõ thử một dòng, hoặc bấm Gợi ý nhé.'},'')}
  if(loai==='chu'){const f=ex.kiem.find(([f])=>!f({ma}));return f?(VTC.keu('sai'),gop({chu:f[1]},'')):dat([])}
  const soi=loai==='html'?VTC.soiHtml(ma):loai==='css'?VTC.soiCss(ma):null;
  if(soi){VTC.keu('sai');return gop(soi,'')}
  const d=++dang;nut.disabled=true;tra.innerHTML='';trong();let r;try{r=await goi(ex.kiem)}finally{nut.disabled=false}if(d!==dang||r.bo)return;
  if(r.loi&&r.loi.lap){lap=true;VTC.keu('sai');return gop(r.loi,'')}
  if(r.loi&&!ex.loiVan){VTC.keu('sai');return gop(r.loi,'')}
  const hong=r.kq.filter(x=>!x.ok);
  if(hong.length||r.kq.length<(ex.het?ex.kiem.length:1)){VTC.keu('sai');const them=loai==='html'&&VTC.nhacHtml(ma);
   if(ex.het){tra.innerHTML=`<div class="gop"><b>Đã xong ${r.kq.length-hong.length}/${ex.kiem.length} việc.</b> Còn lại:<ul>${hong.map(x=>`<li>${VTC.chu(x.m)}</li>`).join('')}</ul></div>`;return}
   return gop(them||{chu:(hong[0]||{m:'Kết quả chưa đúng ý. Bạn xem lại đề nhé.'}).m},'')}
  dat(r)}
 function dat(){xongRoi=true;const cuoi=k==='viet';if(cuoi&&!n.xem.viet&&loai!=='chu')s.kyNang[b.id]=s.kyNang[b.id]||Date.now();
  n.buoc=cuoi?5:4;if(cuoi)hoanThanh(b);VTC.luu();VTC.keu(cuoi&&VTC.timBai(b.id).b[2]==='t'?'thuthach':'dung');
  tra.innerHTML=`<div class="gop tot"><b>${cuoi?'Bạn tự viết được rồi.':'Đúng rồi.'}</b> ${VTC.chu(ex.khen||(cuoi?'Có một bạn nhỏ đang chờ bạn đặt tên.':'Giờ thử tự viết từ đầu nhé.'))}${cuoi&&n.xem.viet?'<br>Bài này bạn có xem đáp án. Khi nào viết lại không cần xem, app sẽ ghi vào mục "Mình làm được gì".':''}</div>`;
  nut.textContent=cuoi?'Nhận thú':'Tự viết';nut.onclick=()=>cuoi?VTC.di('nhan'):(lam(o,b,n,4),scrollTo(0,0));$('.gop',tra).scrollIntoView({block:'nearest'})}
 nut.onclick=chayThu;
 sd.o.addEventListener('keydown',e=>{if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)){e.preventDefault();VTC.go=0;nut.click()}});
 const nk=$('[data-ky]',o);if(nk)nk.onclick=()=>VTC.moKy(maBai(b),loai);
 $('[data-lai]',o).onclick=()=>{if(k==='viet')n.xem.viet=0;n.goi[k]=0;sd.dat(ex.code||'');tra.innerHTML='';xongRoi=false;nut.textContent='▶ Chạy thử';nut.onclick=chayThu;nutGoi()};
 const ng=$('[data-goi]',o);const nutGoi=()=>{const m=n.goi[k]||0;ng.textContent=m===0?'💡 Gợi ý':m===1?'💡 Chỉ chỗ':m===2?'🔑 Xem mẫu':'🔑 Mẫu'};nutGoi();
 ng.onclick=()=>{const m=n.goi[k]=Math.min(3,(n.goi[k]||0)+1);nutGoi();if(m<3){tra.innerHTML=`<div class="gop goi"><b>Gợi ý ${m}, ${m===1?'hướng nghĩ':'chỉ chỗ'}:</b> ${VTC.chu(ex.goi[m-1])}</div>`}else{n.xem[k]=1;tra.innerHTML=`<div class="gop goi"><b>Đáp án mẫu</b> để so với code của bạn, viết cách khác vẫn đúng:<pre class="khoi-ma" style="margin:8px 0">${VTC.toMau(ex.dap,loai)}</pre><button class="phu" data-dan>Dán vào ô</button></div>`;$('[data-dan]',tra).onclick=()=>sd.dat(ex.dap)}VTC.luu()};
 xem();dep=()=>{clearTimeout(hen);dang++;$$('iframe',khung).forEach(x=>x._bo&&x._bo())}}
function duan(o,b,n){const ds=b.duan;const ve=()=>{const x=ds.filter((_,i)=>n.tich[i]).length;$('.dem-viec',o).textContent=`${x}/${ds.length} việc`;$('.chinh',o).disabled=x<ds.length};
 o.innerHTML=thanhBuoc(b,4)+`<p class="viec">${VTC.chu(b.viecDuAn||'Bạn làm trên máy thật, ngoài app. Xong việc nào thì tích việc đó.')}</p><div class="oled o"><div class="nhan"><span>🛠 ${thoat(b.ten)}</span><span class="dem-viec"></span></div><div class="ds-tich">${ds.map((t,i)=>`<label class="tich"><input type="checkbox" data-i="${i}" ${n.tich[i]?'checked':''}><span>${VTC.chu(t)}</span></label>`).join('')}</div></div><button class="chinh">Xong dự án</button><div style="margin-top:14px">${ly(b)}</div>`;
 o.querySelector('.ds-tich').onchange=e=>{const i=e.target.dataset.i;if(e.target.checked)n.tich[i]=1;else delete n.tich[i];VTC.luu();ve()};ve();
 $('.chinh',o).onclick=()=>{n.buoc=5;hoanThanh(b);VTC.luu();VTC.di('nhan')}}
function noi(o,b,n){const x=b.noi;let mo=!!s.xong[b.id];
 o.innerHTML=thanhBuoc(b,4)+`<p class="viec">${VTC.chu(x.hoi)}</p><div class="oled o"><div class="nhan"><span>🎤 Trả lời bằng lời của bạn</span></div><textarea class="nhieu-chu" aria-label="Câu trả lời" placeholder="Viết như đang nói với người phỏng vấn, chừng 3 câu."></textarea><div class="so-y"></div></div><button class="chinh">So với ý chính</button><div style="margin-top:14px">${ly(b)}</div>`;
 const t=$('textarea',o),y=$('.so-y',o),nut=$('.chinh',o);t.value=n.ma.viet||'';t.oninput=()=>{VTC.go=Date.now();n.ma.viet=t.value;VTC.luu()};
 const hien=()=>{y.innerHTML=`<div class="giai" style="max-width:none"><b>Bạn tự so nhé.</b> Tích vào ý bạn đã nói được.</div><div class="ds-tich" style="margin-top:8px">${x.y.map((c,i)=>`<label class="tich"><input type="checkbox" data-i="${i}" ${n.tich[i]?'checked':''}><span>${VTC.chu(c)}</span></label>`).join('')}</div><details class="ly" style="margin-top:8px;max-width:none"><summary>Nghe thử một câu trả lời mẫu</summary><div class="ly-muc"><p>${VTC.chu(x.mau)}</p></div></details>`;
  nut.textContent='Xong bài';const ve=()=>nut.disabled=!x.y.every((_,i)=>n.tich[i]);ve();y.onchange=e=>{const i=e.target.dataset.i;if(i==null)return;if(e.target.checked)n.tich[i]=1;else delete n.tich[i];VTC.luu();ve();if(nut.disabled===false)VTC.keu('dung')};nut.onclick=()=>{n.buoc=5;hoanThanh(b);VTC.luu();VTC.di('nhan')}};
 nut.onclick=()=>{if(t.value.trim().length<30)return VTC.bao('Bạn viết chừng 2 đến 3 câu trước nhé. Chưa hay cũng được.');hien()};if(mo&&t.value)hien()}
let vuaXong=null;
function hoanThanh(b){const t=VTC.timBai(b.id);if(!s.xong[b.id]){s.xong[b.id]=Date.now();if(b.on)VTC.henOn(b.id)}vuaXong={id:b.id,...VTC.tangThu(b.id,b.hiem)}}
let henVe=[];
async function moNhan(){const o=$('#man-nhan');henVe.forEach(clearTimeout);henVe=[];
 const dsX=Object.keys(s.xong).sort((a,b)=>s.xong[b]-s.xong[a]),id=vuaXong?vuaXong.id:dsX[0];
 if(!id||!chua(id)){o.innerHTML='<div class="oled the"><span class="huy vang">Chưa có thú mới</span><p class="cau">Làm xong một bài là có một bạn nhỏ tới ở.</p></div><button class="chinh">▶ Bắt đầu học 5 phút</button>';$('.chinh',o).onclick=()=>VTC.di('hoc');return}
 let b;try{b=await VTC.layBai(id)}catch(e){return loiNap(o)}
 const t=s.thu.find(x=>x.tu===id)||VTC.tangThu(id,b.hiem).t,l=VTC.loai(t.loai),moi=vuaXong&&vuaXong.moi;vuaXong=null;
 const kt=keTiep(),het=s.xong[kt];
 o.innerHTML=thanhBuoc(b,5)+`<div class="oled the"><span class="huy vang">✨ ${moi?'Bạn vừa đón':'Bạn nhỏ của bài này'}: ${l.hiem?'✦ Thú hiếm ✦ ':''}${l.ten}</span><div class="ve-thu neon" style="color:${t.mau||l.mau}" role="img" aria-label="${l.ten}"></div><form class="dat-ten"><input class="o-chu" maxlength="16" aria-label="Đặt tên cho ${l.ten}" autocomplete="off"><button class="phu">Đặt tên</button></form><p class="cau-phu">${thoat(b.lam||'')}</p><button class="phu" data-ve>↻ Vẽ lại</button></div>${VTC.theNhac()}<button class="chinh">Xem bản đồ</button><div class="hang" style="margin-top:12px">${het?'':'<button class="phu" data-tiep>Bài tiếp theo ▸</button>'}<button class="phu" data-choi>Chơi với bạn nhỏ</button>${s.tuy.bot?`<a class="phu" style="text-decoration:none" target="_blank" rel="noopener noreferrer" href="https://t.me/${s.tuy.bot}?start=vt_${id}">📨 Nhờ bot nhắc ôn bài này</a>`:''}</div><div style="margin-top:14px;display:grid;gap:8px">${oDau(b,1)}${ly(b)}${nguon(b)}</div>`;
 const g=$('.ve-thu',o),a=[...VTC.hinhChu(l.svg,'happy')];g.innerHTML='<div>'+a.map(c=>c==='\n'?'\n':c===' '?' ':`<span class="kt">${thoat(c)}</span>`).join('')+'</div>';
 const ks=$$('.kt',g),nh=Math.min(140,2600/ks.length);const veNet=()=>{henVe.forEach(clearTimeout);henVe=[];ks.forEach(k=>k.classList.remove('hien'));ks.forEach((k,i)=>henVe.push(setTimeout(()=>k.classList.add('hien'),i*nh+120)))};veNet();
 if(moi)henVe.push(setTimeout(()=>VTC.keu('nhan',l.id),ks.length*nh+200));
 $('[data-ve]',o).onclick=veNet;const i=$('.o-chu',o);i.value=t.ten;
 $('form',o).onsubmit=e=>{e.preventDefault();t.ten=i.value.trim().slice(0,16)||l.ten;VTC.luu();VTC.go=0;VTC.keu('chao',l.id);VTC.bao(`Từ nay bạn nhỏ tên là ${t.ten}.`)};
 $('.chinh',o).onclick=()=>VTC.di('bando');$('[data-choi]',o).onclick=()=>{VTC.vuon.chon(t.id);VTC.di('vuon')};if(!het)$('[data-tiep]',o).onclick=()=>VTC.hocBai(kt);
 if(VTC.thuNapMoi)henVe.push(setTimeout(()=>{},0))}
const nguon=b=>b.nguon?`<details class="ly"><summary>🔎 Nguồn</summary><div class="ly-muc">${b.nguon.map(([t,u])=>`<p><a href="${thoat(u)}" target="_blank" rel="noopener noreferrer">${thoat(t)}</a></p>`).join('')}<p class="mo">Đã đối chiếu ngày ${thoat(b.ngay||VTC.NGAY_KIEM)}.</p></div></details>`:'';
// --- từ khó ---
document.addEventListener('click',async e=>{const k=e.target.closest('.tu');if(!k)return;e.preventDefault();try{await VTC.nap('data/tu-dien.js')}catch(x){return VTC.bao('Chưa mở được phần giải thích. Bạn thử lại nhé.')}const t=VTC.TU[k.dataset.tu];if(!t)return;VTC.hop(`<h2>${thoat(t.t)} <span class="mo" style="font-size:14px">đọc là "${thoat(t.d)}"</span></h2><div style="text-align:center">${VTC.h.nho(t.h)}</div><p>${VTC.chu(t.n)}</p>`)});
// --- ôn 30 giây ---
VTC.moOn=async function(){const ds=VTC.denHan().filter(chua).slice(0,3);if(!ds.length)return VTC.bao('Hôm nay chưa có câu nào cần ôn.');let i=0;
 const cau=async()=>{if(i>=ds.length){VTC.dongHop();VTC.di('vuon');VTC.vuon.anTiec();return VTC.bao('Ôn xong rồi. Cả vườn đang được ăn.')}
  let b;try{b=await VTC.layBai(ds[i])}catch(e){VTC.dongHop();return VTC.bao('Chưa mở được câu ôn. Bạn thử lại nhé.')}
  const[h,c,d,g,m]=b.on[s.on[b.id].lan%b.on.length];
  const r=VTC.hop(`<h2>Ôn ${i+1}/${ds.length}: ${thoat(b.ten)}</h2>${m?`<pre class="khoi-ma">${VTC.toMau(m,b.maLy||b.loai)}</pre>`:''}<p class="cau">${VTC.chu(h)}</p><div class="chon">${tron(c.map((_,k)=>k)).map(k=>`<button data-i="${k}">${VTC.chu(c[k])}</button>`).join('')}</div><div class="kq-on" aria-live="polite"></div>`);
  $('.chon',r).onclick=e=>{const x=e.target.closest('button');if(!x||x.disabled)return;const k=+x.dataset.i,dg=k===d;$$('.chon button',r).forEach(y=>{y.disabled=true;if(+y.dataset.i===d)y.classList.add('dung');else if(y===x)y.classList.add('chua')});VTC.xongOn(b.id,dg);VTC.keu(dg?'dung':'sai');$('.kq-on',r).innerHTML=`<div class="giai"><b>${dg?'Nhớ tốt lắm.':'Không sao, mai mình hỏi lại.'}</b> ${VTC.chu(g)}</div><button class="chinh">${i+1<ds.length?'Câu tiếp':'Cho cả vườn ăn'}</button>`;$('.chinh',r).onclick=()=>{i++;cau()}}};
 cau()};
VTC.hoc={moHoc,moLam,moNhan,roi(){if(dep)dep();dep=null}};
})();
