// Bộ vẽ hình minh hoạ nhẹ bằng SVG, dùng chung cho mọi bài học.
(function(){
const T=VTC.thoat,X='#34d399',MO='JetBrains Mono,ui-monospace,Consolas,monospace';
const h={
 v:(...a)=>`<svg viewBox="0 0 380 190" role="img">${a.flat().join('')}</svg>`,
 chu:(x,y,t,o={})=>`<text x="${x}" y="${y}" text-anchor="${o.a||'middle'}" fill="${o.m||'#ecfdf5'}" font-size="${o.c||15}" font-weight="${o.d||600}" font-family="${o.ma?MO:'Be Vietnam Pro,sans-serif'}" xml:space="preserve" ${o.x||''}>${T(t)}</text>`,
 hop(x,y,w,c,o={}){const m=o.m||X,ts=[].concat(o.t||[]);const g=o.c||15,y0=y+c/2-(ts.length-1)*g*.65+g*.36;
  return `<g ${o.k?`class="${o.k}"`:''}><rect x="${x}" y="${y}" width="${w}" height="${c}" rx="${o.r??10}" fill="${m}" fill-opacity="${o.f??.14}" stroke="${m}" stroke-width="2" ${o.net?'stroke-dasharray="6 5"':''}/>${ts.map((t,i)=>h.chu(x+w/2,y0+i*g*1.3,t,{c:g,ma:o.ma,m:o.mc||'#ecfdf5'})).join('')}</g>`},
 ten:(a,b,c,d,m='#22d3ee')=>{const g=Math.atan2(d-b,c-a)*180/Math.PI;return `<path d="M${a} ${b}L${c} ${d}" stroke="${m}" stroke-width="3" stroke-dasharray="6 5"><animate attributeName="stroke-dashoffset" from="22" to="0" dur="1.2s" repeatCount="indefinite"/></path><path d="M0 0L-11 -6L-11 6Z" fill="${m}" transform="translate(${c} ${d}) rotate(${g})"/>`},
 nhom:(k,...a)=>`<g class="${k}">${a.flat().join('')}</g>`,
 thu:(x,y,r,id,tt='normal')=>{const l=VTC.loai(id);return `<g transform="translate(${x-70*r} ${y-45*r}) scale(${r})">${VTC.veThu(l.svg,tt,l.mau).replace('<svg ','<svg width="140" height="90" ')}</g>`},
 // lần lượt hiện ra rồi lặp lại
 hien:(i,n,...a)=>`<g opacity="0">${a.flat().join('')}<animate attributeName="opacity" values="0;0;1;1;0" keyTimes="0;${(i/(n+1)).toFixed(3)};${((i+.5)/(n+1)).toFixed(3)};.96;1" dur="${n*1.1+1.8}s" repeatCount="indefinite"/></g>`,
 trang:(x,y,w,c,...a)=>`<rect x="${x}" y="${y}" width="${w}" height="${c}" rx="8" fill="#f8fafc"/><rect x="${x}" y="${y}" width="${w}" height="16" rx="8" fill="#cbd5e1"/><circle cx="${x+10}" cy="${y+8}" r="3" fill="#f87171"/><circle cx="${x+20}" cy="${y+8}" r="3" fill="#fbbf24"/>${a.flat().join('')}`,
 nho(a){const[k,...b]=a,s=(x)=>`<svg viewBox="0 0 240 80" width="240" height="80" role="img">${x}</svg>`;
  if(k==='hop')return s(h.hop(70,28,100,44,{t:b[1],ma:1,mc:'#fef08a'})+h.chu(120,20,b[0],{m:'#a7f3d0',ma:1}));
  if(k==='the')return s(h.hop(4,20,64,40,{t:`<${b[0]}>`,ma:1,mc:'#6ee7b7'})+h.chu(120,45,b[1])+h.hop(170,20,66,40,{t:`</${b[0]}>`,ma:1,mc:'#6ee7b7'}));
  if(k==='mui')return s(h.hop(4,18,92,44,{t:b[0],c:14})+h.ten(102,40,140,40)+h.hop(146,18,92,44,{t:b[1],c:14,m:'#fbbf24'}));
  if(k==='ds')return s(b.map((t,i)=>h.hop(6+i*(230/b.length),18,230/b.length-6,44,{t,c:14,m:['#34d399','#22d3ee','#fbbf24','#f0abfc'][i%4]})).join(''));
  if(k==='long')return s(h.hop(20,4,200,72,{m:'#34d399',f:.08})+h.chu(34,20,b[0],{a:'start',c:14,m:'#a7f3d0'})+h.hop(60,28,120,40,{t:b[1],c:14,m:'#fbbf24'}));
  return s('')}
};
VTC.h=h;
const hienGt=v=>typeof v==='string'?`"${v}"`:Array.isArray(v)?'['+v.map(hienGt).join(', ')+']':v&&typeof v==='object'?'{ '+Object.entries(v).map(([k,x])=>k+': '+hienGt(x)).join(', ')+' }':String(v);
VTC.hienGt=hienGt;
// Hình động chạy từng dòng code: dòng đang chạy sáng lên, chiếc hộp đổi theo. b = [dòng, hộp, chữ in ra]
VTC.chayDong=function(o,c){
 const nhe=matchMedia('(prefers-reduced-motion: reduce)').matches;let i=-1,hen,tu=!nhe;
 o.innerHTML=`<div class="chay-dong"><div class="dongs">${c.ma.map((d,k)=>`<div class="d"><span class="mo">${k+1}</span> ${VTC.toMau(d,'js')||' '}</div>`).join('')}</div><div class="hops" aria-live="off"></div><div class="ra ma"></div><div class="hang"><button class="phu" data-t></button><button class="phu" data-b>Dòng tiếp ▸</button></div></div>`;
 const ds=VTC.$$('.d',o),hs=VTC.$('.hops',o),ra=VTC.$('.ra',o),nt=VTC.$('[data-t]',o);
 function ve(){let hop={},in_=[],doi=new Set();c.buoc.slice(0,i+1).forEach((b,k)=>{if(k===i)for(const x in b[1]||{})if(hienGt(hop[x])!==hienGt(b[1][x]))doi.add(x);Object.assign(hop,b[1]);if(b[2]!=null)in_.push(b[2])});
  ds.forEach((d,k)=>d.classList.toggle('sang',i>=0&&k===c.buoc[i][0]));
  hs.innerHTML=Object.keys(hop).map(k=>`<div class="hopb ${doi.has(k)?'doi':''}"><b>${T(k)}</b><i>${T(hienGt(hop[k]))}</i></div>`).join('');ra.textContent=in_.length?'In ra: '+in_.join('\n       '):'In ra:';nt.textContent=tu?'⏸ Dừng':'▶ Tự chạy'}
 const toi=()=>{i=i>=c.buoc.length-1?0:i+1;ve()};
 const lich=()=>{clearTimeout(hen);if(tu&&o.isConnected)hen=setTimeout(()=>{if(!document.hidden&&o.offsetParent)toi();lich()},i===c.buoc.length-1?3200:1700)};
 nt.onclick=()=>{tu=!tu;if(tu)toi();else ve();lich()};VTC.$('[data-b]',o).onclick=()=>{tu=false;toi();lich()};
 i=0;ve();lich()};
})();
