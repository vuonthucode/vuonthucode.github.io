// Chạy đáp án mẫu của mọi bài trong Chrome thật, ở đúng khung chạy code mà người học dùng.
// Đáp án phải đạt. Code ban đầu và ô trống phải chưa đạt. Chữ trên thẻ tối đa 2 câu.
import {moChrome,GOC} from './trinh-duyet.mjs';import {pathToFileURL} from 'node:url';import path from 'node:path';
const c=await moChrome();const t=await c.trang(pathToFileURL(path.join(GOC,'index.html')).href);
await t.js(`window.__kq=null;window.__loi=null;(async()=>{
 const hong=[],bang=[],ids=VTC.MUC.flatMap(m=>m.bai.map(b=>b[0]));let chay=0;
 await VTC.nap('data/tu-dien.js');for(const m of VTC.MUC)await VTC.nap('data/'+m.file);
 const o=document.createElement('div');o.style.cssText='position:fixed;left:0;top:0;width:360px;height:500px;opacity:.01;pointer-events:none;z-index:-1';document.body.append(o);
 const cau=s=>(s.replace(/\`[^\`]*\`/g,'x').replace(/"[^"]*"/g,'x').replace(/(\\d)[.,](\\d)/g,'$1$2').replace(/\\.\\.\\./g,'').match(/[.!?](?=\\s|$)/g)||[]).length;
 const chayMot=async(ex,loai,ma,dat)=>{chay++;if(loai==='chu')return{ok:ex.kiem.every(([f])=>f({ma})),r:{}};const g=document.createElement('div');g.style.cssText='position:absolute;inset:0';o.append(g);let r=await VTC.chayMa({loai,ma,html:ex.html,css:ex.css,nap:ex.nap,mang:ex.mang,kho:ex.kho,het:ex.het,doi:ex.doi,khung:g,kiem:ex.kiem});g.querySelectorAll('iframe').forEach(f=>f._bo&&f._bo());g.remove();
  const soi=loai==='html'?VTC.soiHtml(ma):loai==='css'?VTC.soiCss(ma):null;return{ok:!r.loi&&!soi&&r.kq.length===(dat||ex.het||r.kq.every(x=>x.ok)?ex.kiem.length:-1)&&r.kq.every(x=>x.ok),r,soi}};
 const viec=[];const dem={};
 for(const m of VTC.MUC)for(const[id,ten,loaiB]of m.bai){const b=VTC.B[id],L=x=>hong.push(id+': '+x);if(!b){L('chưa có bài');continue}if(b.ten!==ten)L('tên lệch mục lục');
  if(cau(b.nhin)>2)L('phần Nhìn dài '+cau(b.nhin)+' câu');if(!b.hinh&&!b.chay)L('thiếu hình');if(!['t','d'].includes(loaiB)&&!b.noi&&!VTC.THU_KE[id])L('thiếu ví dụ thú cưng');if(!b.lam)L('thiếu câu "làm được gì"');if(!b.nguon||!b.nguon.length)L('thiếu nguồn');if(!b.on||b.on.length<2)L('thiếu câu ôn');if(!b.ly)L('thiếu Hiểu kỹ hơn');
  for(const k of VTC.THE_BAI[id]||[]){const x=VTC.THE[k];if(!x)L('sổ tay thiếu thẻ '+k);else for(const f of['de','tu'])if(cau(x[f])>2)L('thẻ '+k+' dài');for(const[a,v]of x&&x.them||[])if(cau(v)>2)L('mục "'+a+'" dài')}
  for(const[a,v]of VTC.O_DAU[id]||[])if(cau(v)>3)L('mục "'+a+'" dài '+cau(v)+' câu');
  for(const[a,v]of b.ly||[])if(cau(v)>3)L('mục "'+a+'" dài '+cau(v)+' câu');if(b.doan&&cau(b.doan.giai)>2)L('giải thích Đoán dài');
  for(const q of b.on||[])if(!(q[2]<q[1].length))L('câu ôn sai số đáp án');if(b.doan&&!(b.doan.dung<b.doan.chon.length))L('Đoán sai số đáp án');
  for(const[,k]of JSON.stringify(b).matchAll(/\\[\\[([\\w-]+)\\|/g))if(!VTC.TU[k])L('từ khó chưa có: '+k);
  for(const f of['nhin','lam'])if(/[—!]/.test(b[f]))L('có dấu lạ trong '+f);
  try{if(b.hinh)b.hinh(VTC.h);else{const g=document.createElement('div');VTC.chayDong(g,b.chay)}}catch(e){L('hình lỗi '+e.message)}
  for(const k of['sua','viet']){const ex=b[k];if(!ex)continue;const loai=ex.loai||b.loai;if(cau(ex.viec)>3)L(k+' đề dài');if((ex.goi||[]).length!==2)L(k+' cần 2 gợi ý');
   // tầng 1 chỉ hướng nghĩ, không có code. Tầng 2 chỉ chỗ sửa. Cả hai không được chép sẵn một dòng của đáp án
   if(/\`[^\`]*[<>(){}=;][^\`]*\`/.test(ex.goi[0]))L(k+' gợi ý 1 đã lộ code');for(const g of ex.goi){if(cau(g.replace(/[?]/g,'.'))>3)L(k+' gợi ý dài');for(const x of ex.dap.split('\\n').map(x=>x.trim()))if(x.length>11&&loai!=='chu'&&!(ex.code||'').includes(x)&&g.includes(x))L(k+' gợi ý lộ dòng đáp án: '+x)}
   {const K=VTC.KY[loai];if(K)for(const x of new Set(ex.dap.replace(/"[^"\\n]*"|'[^'\\n]*'/g,'').replace(/>[^<{]+</g,loai==='html'?'><':'$&').match(/[!-,.\\/:-@[-^\`{-~]/g)||[]))if(!Object.keys(K).some(q=>q.includes(x)))L(k+' ký hiệu chưa có lời giải: '+x)}
   viec.push(async()=>{const r=await chayMot(ex,loai,ex.dap,true);if(!r.ok)L(k+' ĐÁP ÁN CHƯA ĐẠT: '+JSON.stringify(r.soi||r.r.loi||(r.r.kq||[]).filter(x=>!x.ok)));else dem[id]=(dem[id]||0)+1});
   viec.push(async()=>{const r=await chayMot(ex,loai,ex.code||'');if(r.ok)L(k+' code ban đầu lại được tính đúng')});
   if(ex.code)viec.push(async()=>{const r=await chayMot(ex,loai,'');if(r.ok)L(k+' ô trống lại được tính đúng')})}
  // đoạn code trong Đoán của JS: kết quả thật phải khớp đáp án
  if(b.doan&&b.doan.ma&&!b.doan.hoi&&['js','py'].includes(b.doan.loai||b.loai))viec.push(async()=>{const r=await chayMot({kiem:[]},b.doan.loai||b.loai,b.doan.ma,true);const th=r.r.log.join(', rồi '),d=b.doan.chon[b.doan.dung];if(th!==d&&!(d==='Không in gì'&&!th)&&!th.startsWith(d))L('Đoán: máy ra "'+th+'" nhưng đáp án ghi "'+d+'"')});
  // hình chạy từng dòng: chữ in ra phải giống máy thật
  if(b.chay&&['js','py','ts'].includes(b.loai))viec.push(async()=>{const r=await chayMot({kiem:[]},b.loai,b.chay.ma.join('\\n'),true);const th=r.r.log.join('\\n'),d=b.chay.buoc.map(x=>x[2]).filter(x=>x!=null).join('\\n');if(r.r.loi||th!==d)L('hình chạy: máy ra "'+th+'" nhưng hình ghi "'+d+'" '+JSON.stringify(r.r.loi||''))});
  bang.push([m.tuan,id])}
 // thẻ đóng thiếu dấu / phải bị bắt đúng dòng, code đúng thì không được báo nhầm
 for(const[m,d]of[['<ul>\\n<li>A<li>\\n<li>B</li>\\n</ul>',2],['<ul>\\n<li>A\\n<li>B</li>\\n</ul>',2],['<ul>\\n<li>A</li>\\n<li>B\\n</ul>',3],['<p>A<p>',1],['<select>\\n<option>A<option>\\n</select>',2],['<ul>\\n<li>A\\n<ul><li>B</li></ul>\\n</li>\\n</ul>',0]]){const r=VTC.soiHtml(m);if((r?r.dong:0)!==d)hong.push('soi thẻ đóng: '+m+' → '+JSON.stringify(r))}
 let i=0;await Promise.all(Array.from({length:8},async()=>{while(i<viec.length)await viec[i++]()}));
 const tuan={};for(const m of VTC.MUC){const s=m.bai.map(b=>VTC.B[b[0]]);tuan[m.nga||'Tuần '+m.tuan]=[s.length,s.reduce((n,b)=>n+(b.sua?1:0)+(b.viet?1:0),0),s.reduce((n,b)=>n+(dem[b.id]||0),0),new Set(s.flatMap(b=>b.nguon.map(x=>x[1]))).size]}
 return{hong,tuan,chay,nguon:[...new Set(ids.flatMap(i=>VTC.B[i]?VTC.B[i].nguon.map(x=>x[1]):[]))]}})().then(x=>{window.__kq=x||{}},e=>{window.__loi=String(e.stack||e)});0`);
let kq=null;for(const h=Date.now()+100000;!kq&&Date.now()<h;){await t.nghi(400);const l=await t.js('window.__loi');if(l)throw new Error(l);if(await t.js('!!window.__kq'))kq=await t.js('window.__kq')}if(!kq)throw new Error('Quá 100 giây chưa xong');
await c.dong();
console.table(Object.fromEntries(Object.entries(kq.tuan).map(([k,[a,b,d,e]])=>[k,{'Số bài':a,'Đáp án mẫu':b,'Chạy đạt':d,'Trang nguồn':e}])));
console.log('Số lượt chạy code:',kq.chay,'| Trang nguồn:',kq.nguon.length,'| Lỗi trang:',t.loi.length);t.loi.slice(0,5).forEach(x=>console.log('  !',x));
if(process.argv.includes('--nguon'))console.log(kq.nguon.join('\n'));
console.log(kq.hong.length?'CÒN '+kq.hong.length+' CHỖ CHƯA ĐẠT:\n- '+kq.hong.join('\n- '):'ĐẠT HẾT');process.exit(kq.hong.length||t.loi.length?1:0);
