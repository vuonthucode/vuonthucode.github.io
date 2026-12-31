// Màn hình Vườn thú: con vật đi lại, bơi, bay và chơi với người học.
(function(){
const {$,$$,thoat}=VTC;const s=VTC.s;
let man,canh,ds=[],nha='all',chon=null,W=600,H=400,w=118,h=76,raf=0,truoc=0,mo=false;
const nhe=matchMedia('(prefers-reduced-motion: reduce)');
const rnd=(a,b)=>a+Math.random()*(b-a);
const NEN={
 all:`<rect width="600" height="105" fill="#0b1533" opacity=".55"/><rect y="105" width="600" height="180" fill="#0d2a1c" opacity=".5"/><rect y="285" width="600" height="115" fill="#06303d" opacity=".65"/><g fill="#c4b5fd" opacity=".55"><text x="60" y="34">*</text><text x="210" y="60">.</text><text x="400" y="30">*</text><text x="530" y="66">.</text><text x="545" y="36" font-size="22">(</text></g><g fill="#4ade80" opacity=".3"><text x="20" y="278">\\|/ v  \\|/</text><text x="300" y="282">v \\|/  v</text><text x="500" y="276">\\|/</text></g><text x="0" y="298" fill="#22d3ee" opacity=".4">~~~~ ~~~~~~ ~~~ ~~~~~~~~ ~~~~ ~~~~~~ ~~~ ~~~~~~~~ ~~~~ ~~~~~~ ~~~~ ~~~~~~~</text>`,
 aquarium:`<rect width="600" height="400" fill="#05323f" opacity=".5"/><g fill="#34d399" opacity=".35" font-size="20"><text x="40" y="392">(</text><text x="44" y="374">)</text><text x="40" y="356">(</text><text x="540" y="392">)</text><text x="536" y="374">(</text><text x="540" y="356">)</text><text x="552" y="392">(</text></g><g fill="#67e8f9" opacity=".35"><text x="110" y="120">°</text><text x="122" y="80">o</text><text x="470" y="150">O</text><text x="480" y="100">°</text></g><text x="0" y="398" fill="#fde68a" opacity=".3">. : . . : .. . : . . . : .. : . . : . . : .. . : . . . : .. : . . : . . : ..</text>`,
 living:`<rect y="170" width="600" height="230" fill="#3b2410" opacity=".5"/><g fill="none" stroke="#fbbf24" opacity=".3" stroke-width="2"><rect x="60" y="30" width="110" height="90" rx="6"/><path d="M115 30v90M60 75h110"/><ellipse cx="320" cy="330" rx="190" ry="44"/><path d="M470 170v-70h80v70M485 100v-26h50v26"/></g>`,
 garden:`<rect width="600" height="180" fill="#140f33" opacity=".6"/><rect y="180" width="600" height="220" fill="#16240f" opacity=".6"/><g fill="#fef08a" opacity=".5"><text x="70" y="50">*</text><text x="250" y="90">.</text><text x="370" y="40">*</text><text x="500" y="70" font-size="30">(</text></g><g fill="#a3e635" opacity=".35"><text x="40" y="380">@}-,-'--</text><text x="450" y="384">--'-,-{@</text><text x="250" y="220">.  *   .</text></g>`,
 forest:`<rect y="190" width="600" height="210" fill="#08261b" opacity=".7"/><g fill="#10b981" opacity=".3" font-size="22"><text x="50" y="110">/\\</text><text x="42" y="134">/  \\</text><text x="60" y="158">||</text><text x="290" y="90">/\\</text><text x="282" y="114">/  \\</text><text x="300" y="138">||</text><text x="500" y="110">/\\</text><text x="492" y="134">/  \\</text><text x="510" y="158">||</text></g>`,
 meadow:`<rect y="150" width="600" height="250" fill="#1d2f0b" opacity=".6"/><ellipse cx="430" cy="245" rx="170" ry="42" fill="#0e4a5c" opacity=".6"/><g fill="#facc15" opacity=".4"><text x="500" y="54" font-size="30">\\o/</text><text x="60" y="380">* v * \\|/ *</text><text x="330" y="386">\\|/ * v *</text></g>`,
 arctic:`<rect y="180" width="600" height="220" fill="#123247" opacity=".6"/><g fill="#e0f2fe" opacity=".4"><text x="60" y="60">*</text><text x="180" y="100">.</text><text x="330" y="50">*</text><text x="520" y="90">*</text><text x="40" y="190" font-size="20">__/\\____/\\__/\\_____/\\___/\\____/\\__</text></g>`};
// vùng đi lại theo chiều cao (tâm con vật)
function vung(l){const v=nha==='all'?{bay:[.09,.2],di:[.32,.68],noi:[.77,.79],boi:[.83,.92]}[l.kieu]:nha==='meadow'&&l.kieu==='noi'?[.56,.64]:{bay:[.14,.42],di:[.5,.88],noi:[.5,.56],boi:[.14,.88]}[l.kieu];
 return[v[0]*H,Math.min(v[1]*H,H-h*.45)]}
const xGioi=()=>[w*.42,W-w*.42];
function cuTru(){
 const co=s.thu.filter(t=>VTC.LOAI.some(l=>l.id===t.loai));let r;
 if(nha==='all'){const m=new Map();for(const t of co)m.set(t.loai,t);const c=co.find(t=>t.id===chon);if(c)m.set(c.loai,c);r=[...m.values()]}
 else{r=co.filter(t=>VTC.loai(t.loai).nha===nha).slice(-8);const c=co.find(t=>t.id===chon);if(c&&VTC.loai(c.loai).nha===nha&&!r.includes(c))r[0]=c}
 return r}
function cho(p){// chọn điểm đến xa bạn khác nhất
 const[a,b]=vung(p.l),[xa,xb]=xGioi();let tot=null,d0=-1;
 for(let i=0;i<9;i++){const x=rnd(xa,xb),y=rnd(a,b);let d=1e9;for(const q of ds)if(q!==p)d=Math.min(d,Math.hypot((x-q.x)/w,(y-q.y)/h),Math.hypot((x-q.tx)/w,(y-q.ty)/h));if(d>d0){d0=d;tot=[x,y]}}
 p.tx=tot[0];p.ty=tot[1]}
function dung1(t){
 const l=VTC.loai(t.loai),e=document.createElement('button');e.className='thu';e.dataset.id=t.id;
 e.innerHTML='<span class="bang"></span><div class="ruot"><div class="lat"></div></div>';
 const p={t,l,e,r:$('.ruot',e),f:$('.lat',e),tt:'normal',ex:{},lat:1,ban:0,nghi:performance.now()+rnd(0,2500),hen:[]};
 const[a,b]=vung(l),[xa,xb]=xGioi();p.x=p.tx=rnd(xa,xb);p.y=p.ty=rnd(a,b);
 if(ngu)p.tt='sleep';else if(Date.now()-t.an>36*36e5)p.tt='hungry';
 return p}
let ngu=false;
function ve(p,anim){p.f.innerHTML=VTC.veThu(p.l.svg,p.tt,p.mau||p.t.mau||p.l.mau,p.ex);p.f.style.transform=p.tt==='sleep'||p.lat>0?'':'scaleX(-1)';
 const m={normal:p.l.dang,happy:'anim-happy',hungry:'anim-hungry',sleep:'anim-sleep'};const k=anim||m[p.tt];if(p.anim!==k||anim){p.r.className='ruot';void p.r.offsetWidth;p.r.classList.add(k);p.anim=k}
 $('.bang',p.e).textContent=p.t.ten;p.e.setAttribute('aria-label',`${p.t.ten}, ${p.l.ten}, ${NHAN[p.tt]}`)}
const NHAN={normal:'bình thường',happy:'vui vẻ',hungry:'đang đói',sleep:'đang ngủ'};
function dat(p){p.e.style.transform=`translate3d(${(p.x-w/2).toFixed(1)}px,${(p.y-h/2).toFixed(1)}px,0)`;p.e.style.zIndex=p.nhac?900:Math.round(p.y)}
function fx(p,chu,lop='noi',mau){const e=document.createElement('div');e.className='fx';e.style.cssText=`left:${Math.max(70,Math.min(W-70,p.x))}px;top:${Math.max(26,p.y-h*.45)}px;color:${mau||p.t.mau||p.l.mau}`;e.innerHTML=`<span class="${lop}"></span>`;e.firstChild.textContent=chu;canh.append(e);setTimeout(()=>e.remove(),1400)}
function xoaHen(p){p.hen.forEach(clearTimeout);p.hen=[];if(p.moi){p.moi.e.remove();p.moi=null}}
const hen=(p,f,ms)=>p.hen.push(setTimeout(f,ms));
function thuong(p){p.ex={};p.ban=0;p.nghi=performance.now()+rnd(600,1800);ve(p);p.f.style.opacity='';
 if(p.tt==='happy')hen(p,()=>{if(p.tt==='happy'){p.tt='normal';ve(p);bangTen()}},4500);bangTen()}
function thucDay(){ngu=false;ds.forEach((p,i)=>setTimeout(()=>{if(p.tt==='sleep'){xoaHen(p);p.tt='happy';p.ban=performance.now()+1800;ve(p,'anim-happy');fx(p,'♥');hen(p,()=>thuong(p),1800)}},i*90));VTC.keu('vui',(ds[0]||{l:{id:'fish'}}).l.id);veThongBao();bangTen()}
function anXong(p){xoaHen(p);p.t.an=Date.now();VTC.luu();p.tt='happy';p.ban=performance.now()+1500;ve(p,p.l.kieu==='boi'?'anim-dash':'anim-happy');fx(p,p.l.id==='fish'?'đớp! *':'ngon quá ♥');VTC.keu('an',p.l.id);hen(p,()=>thuong(p),1500);bangTen()}
function thaMoi(p,mon,x,y){
 xoaHen(p);p.ex={};p.ban=0;if(p.tt==='sleep')p.tt='normal';ve(p);
 const[a,b]=vung(p.l),[xa,xb]=xGioi();
 if(x==null){x=p.x+(p.x>W/2?-1:1)*rnd(w*.9,w*1.7);y=p.y+rnd(-20,20)}
 x=Math.max(xa,Math.min(xb,x));y=Math.max(a,Math.min(b,y));
 const e=document.createElement('div');e.className='moi';e.textContent=mon;e.style.transform=`translate(${x-12}px,-30px)`;canh.append(e);void e.offsetWidth;e.style.transform=`translate(${x-12}px,${y-12}px)`;
 p.moi={x,y,e,tu:performance.now()+(nhe.matches?0:350)};hen(p,()=>{if(p.moi)anXong(p)},6000)}
const LAM={
 moi(p,n){thaMoi(p,n[2])},
 fx(p,n){const[,,tt,an,chu,ms,keu='vui',ex={}]=n;p.tt=tt;p.ex=ex;p.ban=performance.now()+ms;ve(p,an);fx(p,chu);VTC.keu(keu,p.l.id);hen(p,()=>thuong(p),ms)},
 lap(p,n){const[,,an,chu,lop,lan,cach,ms]=n;p.tt='happy';p.ban=performance.now()+ms;ve(p,an);VTC.keu('vui',p.l.id);for(let i=0;i<lan;i++)hen(p,()=>fx(p,chu,lop),i*cach);hen(p,()=>thuong(p),ms)},
 chong(p){p.tt='normal';p.ex={chong:true};p.ban=performance.now()+2800;ve(p,'anim-dizzy');fx(p,'@ @ chóng mặt','noi','#fef08a');VTC.keu('chong',p.l.id);hen(p,()=>loangChoang(p),800)},
 cang(p){p.tt='happy';p.ban=performance.now()+1500;fx(p,'kẹp kẹp!');VTC.keu('chao',p.l.id);for(let i=0;i<7;i++)hen(p,()=>{p.ex={vay:i%2+1};ve(p,'anim-idle-bob')},i*200);hen(p,()=>thuong(p),1500)},
 canh(p){p.tt='happy';p.ban=performance.now()+1700;fx(p,'lạch bạch!');VTC.keu('vui',p.l.id);for(let i=0;i<6;i++)hen(p,()=>{p.ex={canh:i%2===0};ve(p,'anim-idle-bob')},i*240);hen(p,()=>thuong(p),1700)},
 mau(p){const M=['#e879f9','#22d3ee','#a3e635','#f472b6','#fbbf24'];p.t.mau=M[(M.indexOf(p.t.mau)+1)%5];VTC.luu();p.tt='happy';p.ban=performance.now()+1200;ve(p,'anim-happy');fx(p,'✨ đổi màu ✨');VTC.keu('chao',p.l.id);hen(p,()=>thuong(p),1200);veThe()}
};
function loangChoang(p){p.ex={chong:true};p.tt='normal';p.ban=performance.now()+2000;ve(p,'anim-wobble');fx(p,'loạng choạng...','noi','#a5f3fc');p.lang=performance.now()+2000;
 hen(p,()=>{p.lang=0;p.tt='happy';p.ex={};p.ban=performance.now()+1200;ve(p,'anim-happy');fx(p,'vui lại rồi ♥');VTC.keu('vui',p.l.id);hen(p,()=>thuong(p),1200)},2000)}
function lam(p,i){if(!p)return;if(p.tt==='sleep'){thucDay();return}xoaHen(p);p.lang=0;p.ex={};const n=p.l.nut[i];LAM[n[1]](p,n);bangTen()}
function chonThu(id,nutVe=true){chon=id;for(const p of ds)p.e.classList.toggle('chon',p.t.id===id);bangTen();if(nutVe){veNut();veThe()}}
const dangChon=()=>ds.find(p=>p.t.id===chon);
// --- chuột và ngón tay ---
function ganTay(p){const e=p.e;let g=null;
 e.addEventListener('contextmenu',v=>v.preventDefault());
 e.addEventListener('pointerdown',v=>{if(v.button)return;v.preventDefault();e.focus({preventScroll:true});try{e.setPointerCapture(v.pointerId)}catch(_){}
  const r=canh.getBoundingClientRect();g={id:v.pointerId,x:v.clientX,y:v.clientY,r,di:0,kieu:'',dao:0,hx:0,mx:v.clientX,luc:performance.now()};
  g.t0=v.timeStamp;g.hen=setTimeout(()=>{if(g&&!g.kieu)nhac()},230);chonThu(p.t.id)});
 function nhac(){if(p.tt==='sleep'){g.kieu='bo';thucDay();return}g.kieu='nhac';xoaHen(p);p.lang=0;p.ex={};p.nhac=true;p.ban=1e15;e.classList.add('nhac');p.tt='normal';ve(p);dat(p)}
 // Máy khựng thì đồng hồ 230ms chạy trước cú vuốt đang xếp hàng. Xét giờ thật của cú chạm để không hiểu nhầm.
 const nham=v=>g.kieu==='nhac'&&v.timeStamp-g.t0<230;
 const boNhac=()=>{p.nhac=false;e.classList.remove('nhac');p.r.style.removeProperty('--ng');p.ban=0;ve(p)};
 e.addEventListener('pointermove',v=>{if(!g||v.pointerId!==g.id)return;if(nham(v)){boNhac();g.kieu='';}const dx=v.clientX-g.x,dy=v.clientY-g.y;g.di+=Math.hypot(dx,dy);g.x=v.clientX;g.y=v.clientY;
  if(!g.kieu&&g.di>10){clearTimeout(g.hen);g.kieu='xoa';g.xa=0}
  if(g.kieu==='xoa'){g.xa+=Math.hypot(dx,dy);const i=p.l.nut.findIndex(n=>n[6]==='xoa'||n[6]==='bung');if(i>=0&&g.xa>45&&!g.da){g.da=true;lam(p,i)}}
  if(g.kieu==='nhac'){p.x=Math.max(w*.3,Math.min(W-w*.3,v.clientX-g.r.left));p.y=Math.max(h*.4,Math.min(H-h*.4,v.clientY-g.r.top));p.r.style.setProperty('--ng',Math.max(-22,Math.min(22,dx*1.6))+'deg');dat(p);
   const lac=v.clientX-g.mx;if(Math.abs(lac)>14){const k=Math.sign(lac);if(g.hx&&k!==g.hx){const t=performance.now();g.dao=t-g.luc<600?g.dao+1:1;g.luc=t}g.hx=k;g.mx=v.clientX}
   if(g.dao>=3&&!p.chong&&p.l.nut.some(n=>n[1]==='chong')){p.chong=true;p.ex={chong:true};ve(p);fx(p,'@ @ chóng mặt','noi','#fef08a');VTC.keu('chong',p.l.id)}}});
 const tha=v=>{if(!g||v.pointerId!==g.id)return;clearTimeout(g.hen);if(nham(v)){boNhac();g.kieu=''}const k=g.kieu;g=null;
  if(k==='nhac'){p.nhac=false;e.classList.remove('nhac');p.r.style.removeProperty('--ng');const[a,b]=vung(p.l);p.ty=Math.max(a,Math.min(b,p.y));p.tx=p.x;p.ve=true;
   if(p.chong){p.chong=false;loangChoang(p)}else{p.ex={};p.tt='happy';p.ban=0;ve(p);fx(p,'♥');VTC.keu('chao',p.l.id);hen(p,()=>thuong(p),900)}}
  else if(!k&&v.type==='pointerup'){if(p.tt==='sleep')thucDay();else lam(p,p.l.cham)}};
 e.addEventListener('pointerup',tha);e.addEventListener('pointercancel',tha);
 e.addEventListener('click',v=>{if(v.detail===0){chonThu(p.t.id);if(p.tt==='sleep')thucDay();else lam(p,p.l.cham)}})}
function vongLap(t){raf=requestAnimationFrame(vongLap);const dt=Math.min(.05,(t-truoc)/1000);truoc=t;const cham=nhe.matches?.4:1;
 for(const p of ds){if(p.nhac)continue;let v=0,tx=p.tx,ty=p.ty;
  if(p.ve){v=260;if(Math.abs(p.y-ty)<3)p.ve=false}
  else if(p.moi){if(t<p.moi.tu)continue;tx=p.moi.x;ty=p.moi.y;v=Math.max(150,p.l.toc*5)*cham;if(Math.hypot(tx-p.x,ty-p.y)<w*.2){anXong(p);continue}}
  else if(p.lang>t){p.x+=Math.sin(t/170)*50*dt;p.x=Math.max(w*.42,Math.min(W-w*.42,p.x));dat(p);continue}
  else if(p.ban>t||p.tt==='sleep'){}
  else if(p.nghi>t){}
  else{v=p.l.toc*cham*(p.tt==='hungry'?.6:1);if(Math.hypot(tx-p.x,ty-p.y)<4){p.nghi=t+rnd(900,3800);cho(p);v=0}}
  if(v){const d=Math.hypot(tx-p.x,ty-p.y)||1,b=Math.min(d,v*dt);p.x+=(tx-p.x)/d*b;p.y+=(ty-p.y)/d*b;const q=p.l.huong&&Math.abs(tx-p.x)>6?Math.sign(tx-p.x)*p.l.huong:p.lat;if(q!==p.lat){p.lat=q;p.f.style.transform=q>0?'':'scaleX(-1)'}p.dv=true}}
 // nhẹ nhàng tách nhau ra
 for(let i=0;i<ds.length;i++)for(let j=i+1;j<ds.length;j++){const a=ds[i],b=ds[j];if(a.nhac||b.nhac)continue;const dx=b.x-a.x,dy=b.y-a.y,ox=w*.74-Math.abs(dx),oy=h*.78-Math.abs(dy);if(ox>0&&oy>0){const m=Math.min(70*dt,ox,oy)/2;if(ox/w<oy/h){const k=(Math.sign(dx)||1)*m;a.x-=k;b.x+=k}else{const k=(Math.sign(dy)||1)*m;a.y-=k;b.y+=k}a.dv=b.dv=true;for(const p of[a,b]){const[c,d]=vung(p.l),[e,f]=xGioi();p.x=Math.max(e,Math.min(f,p.x));if(!p.ve&&!p.moi)p.y=Math.max(c,Math.min(d,p.y))}}}
 for(const p of ds)if(p.dv){p.dv=false;dat(p)}}
function chay(){const c=mo&&!document.hidden;cancelAnimationFrame(raf);raf=0;if(canh)canh.classList.toggle('ngung',!c);if(c){truoc=performance.now();raf=requestAnimationFrame(vongLap)}}
document.addEventListener('visibilitychange',()=>{document.documentElement.classList.toggle('ngung',document.hidden);chay()});
function doCo(){if(!canh||!canh.clientWidth)return;const W0=W,H0=H;W=canh.clientWidth;H=canh.clientHeight;w=W<430?88:118;h=w*.643;for(const p of ds){p.x*=W/W0;p.tx*=W/W0;p.y*=H/H0;p.ty*=H/H0;p.e.style.width=w+'px';p.e.style.height=h+'px';dat(p)}}
function dungCanh(){ds.forEach(xoaHen);canh.innerHTML=`<svg class="nen" viewBox="0 0 600 400" preserveAspectRatio="none" font-family="monospace" font-size="14" aria-hidden="true">${NEN[nha]}</svg>`;ds=[];
 W=canh.clientWidth||600;H=canh.clientHeight||400;w=W<430?88:118;h=w*.643;
 for(const t of cuTru()){const p=dung1(t);cho(p);p.x=p.tx;p.y=p.ty;ds.push(p)}for(const p of ds){cho(p);p.e.style.width=w+'px';p.e.style.height=h+'px';canh.append(p.e);ve(p);dat(p);ganTay(p)}
 // tách sẵn vài nhịp để không đè nhau lúc mới mở
 if(!ds.some(p=>p.t.id===chon))chon=ds.length?ds[ds.length-1].t.id:null;chonThu(chon);chay()}
function bangTen(){const p=dangChon(),o=$('.bang-ten',man);if(!p){o.innerHTML='<div><h1>Chưa có thú ở đây</h1><p class="ma">Học thêm bài để đón bạn mới nhé</p></div>';$('.tt',man).hidden=true;return}
 $('.tt',man).hidden=false;
 const h=`<div><h1>${thoat(p.t.ten)} <button class="nut-nho" data-ten aria-label="Đặt tên cho ${thoat(p.t.ten)}">✏️</button></h1><p class="ma"></p></div><button class="nut-nho" data-ngu></button>`;
 if(o._h!==h||!$('[data-ngu]',o)){o._h=h;o.innerHTML=h}// chỉ vẽ lại nút khi đổi con vật hoặc đổi tên, để cú bấm không bị mất
 const c=`${p.l.ten} • ${NHAN[p.tt]}`,b=p.tt==='sleep'?'☀️ Đánh thức':'💤 Cho ngủ',e1=$('.ma',o),e2=$('[data-ngu]',o);if(e1.textContent!==c)e1.textContent=c;if(e2.textContent!==b)e2.textContent=b;
 $$('.tt button',man).forEach(b=>b.setAttribute('aria-pressed',b.dataset.tt===p.tt))}
function veNut(){const p=dangChon();$('.nut-choi',man).innerHTML=p?p.l.nut.map((n,i)=>`<button class="phu" data-choi="${i}">${n[0]}</button>`).join(''):''}
function veNha(){$('.nha',man).innerHTML=[{id:'all',ten:'Cả vườn'},...VTC.NHA].map(n=>{const m=n.id==='all'||VTC.nhaMo(n.id);return`<button class="chip ${m?'':'khoa'}" data-nha="${n.id}" aria-pressed="${n.id===nha}">${m?'':'🔒 '}${n.ten}</button>`}).join('')}
function veThe(){const co=VTC.LOAI.filter(l=>s.thu.some(t=>t.loai===l.id)).length;$('.dem',man).textContent=`${co} / ${VTC.LOAI.length} loài`;const c=dangChon();
 $('.luoi-thu',man).innerHTML=VTC.LOAI.map(l=>{const k=s.thu.filter(t=>t.loai===l.id),t=c&&c.l===l?c.t:k[k.length-1];return`<button class="the-thu ${c&&c.l===l?'dang':''} ${t?'':'chua'}" data-loai="${l.id}" aria-label="${t?thoat(t.ten):l.ten+', chưa có'}"><div class="hinh">${VTC.veThu(l.svg,t?'normal':'sleep',t?t.mau||l.mau:'#64748b')}</div><span>${t?thoat(t.ten)+(k.length>1?' ×'+k.length:''):l.hiem?'✦ Hiếm':l.ten}</span></button>`}).join('')}
function veThongBao(){const h=VTC.denHan(),o=$('.bao-vuon',man);
 o.innerHTML=(ngu&&ds.length?`<div class="on-moi"><span>Bạn về rồi! Các bạn nhỏ đang ngủ chờ bạn.</span><button class="phu" data-day>☀️ Đánh thức</button></div>`:'')+(h.length?`<div class="on-moi"><span>Có ${Math.min(3,h.length)} câu ôn, chừng 30 giây. Xong thì cả vườn được ăn.</span><button class="phu" data-on>Ôn ngay</button></div>`:'')+(ngu&&ds.length?'':VTC.theNhac())}
VTC.vuon={
 mo(){mo=true;const n=VTC.NHA.find(x=>x.id===nha);if(n&&!VTC.nhaMo(nha))nha='all';if(!man)khoi();VTC.mauNha(nha);veNha();doCo();dungCanh();veThe();veThongBao();const t=VTC.timBai(VTC.baiHienTai());$('.hoc-ngay small',man).textContent=`${t.m.nga?t.m.ten:'Tuần '+t.m.tuan} • ${t.b[1]}`},
 dong(){mo=false;chay()},co:()=>{if(mo)doCo()},
 anTiec(){ds.forEach((p,i)=>setTimeout(()=>{p.t.an=Date.now();if(p.tt==='sleep')p.tt='normal';const n=p.l.nut.find(x=>x[1]==='moi');thaMoi(p,n?n[2]:'🍪')},i*140));VTC.luu()},
 chon(id){chon=id;nha='all'},
 xem:()=>({ds,W,H,w,h,nha,chon,raf,ngu})};
function khoi(){man=$('#man-vuon');ngu=VTC.vangMat>2*864e5;
 man.innerHTML=`<button class="chinh hoc-ngay" data-hoc><b>▶ Bắt đầu học 5 phút</b><small></small></button><div class="bao-vuon"></div><div class="nha" role="group" aria-label="Chọn nơi ở"></div><div class="vuon-luoi"><div class="trai"><div class="oled"><div class="bang-ten"></div><div class="canh"></div><div class="tt">${[['normal','Bình thường'],['happy','Vui'],['hungry','Đói'],['sleep','Ngủ']].map(t=>`<button class="chip" data-tt="${t[0]}">${t[1]}</button>`).join('')}</div></div><div class="hang nut-choi"></div></div><div class="oled canh-phai"><div class="dau-nho"><span class="ma dem"></span><span>Bấm để chơi</span></div><div class="luoi-thu"></div></div></div>`;
 canh=$('.canh',man);
 canh.addEventListener('click',v=>{if(v.target.closest('.thu'))return;const p=dangChon();if(!p)return;if(p.tt==='sleep')return thucDay();const n=p.l.nut.find(x=>x[1]==='moi');if(n){const r=canh.getBoundingClientRect();thaMoi(p,n[2],v.clientX-r.left,v.clientY-r.top)}});
 man.addEventListener('click',v=>{const b=v.target.closest('button');if(!b)return;const d=b.dataset,p=dangChon();
  if(d.nha){if(!VTC.nhaMo(d.nha)&&d.nha!=='all'){const n=VTC.NHA.find(x=>x.id===d.nha);return VTC.bao(`${n.ten} mở khi bạn học thêm ${n.can-VTC.soXong()} bài nữa.`)}nha=d.nha;VTC.mauNha(nha);veNha();dungCanh()}
  else if(d.loai){const k=s.thu.filter(t=>t.loai===d.loai);if(!k.length){const l=VTC.loai(d.loai);return VTC.bao(l.hiem?`Bạn hiếm này chờ bạn ở thử thách tuần ${l.hiem}.`:'Học thêm bài là gặp bạn này.')}
   const i=k.findIndex(t=>t.id===chon),t=k[(i+1)%k.length];const co=ds.some(q=>q.t===t);chon=t.id;if(!co){if(nha!=='all'&&VTC.loai(t.loai).nha!==nha){nha='all';VTC.mauNha(nha);veNha()}dungCanh()}else chonThu(chon);if(p&&k.length>1&&i>=0)return;const q=dangChon();if(q&&q.tt!=='sleep')VTC.keu('chao',q.l.id)}
  else if(d.choi)lam(p,+d.choi);
  else if(d.tt&&p){xoaHen(p);p.ex={};p.ban=0;p.lang=0;p.tt=d.tt;ve(p);if(d.tt==='happy')VTC.keu('vui',p.l.id);bangTen()}
  else if('ngu' in d){if(p.tt==='sleep')thucDay();else{xoaHen(p);p.ex={};p.ban=0;p.lang=0;p.tt='sleep';ve(p);fx(p,'z Z z');bangTen()}}
  else if('ten' in d)VTC.hoiTen(p.t,()=>{ve(p);bangTen();veThe()});
  else if('day' in d)thucDay();else if('on' in d)VTC.moOn();else if('hoc' in d)VTC.hocNgay()})}
VTC.hoiTen=function(t,xong){const h=VTC.hop(`<h2>Đặt tên cho bạn nhỏ</h2><form class="dat-ten"><input class="o-chu" maxlength="16" aria-label="Tên con vật" autocomplete="off"><button class="phu">Lưu tên</button></form>`);const i=$('input',h);i.value=t.ten;i.select();$('form',h).onsubmit=v=>{v.preventDefault();t.ten=i.value.trim().slice(0,16)||VTC.loai(t.loai).ten;VTC.luu();VTC.dongHop();xong()}};
})();
