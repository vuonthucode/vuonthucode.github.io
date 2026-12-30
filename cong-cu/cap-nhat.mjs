// Chạy mỗi sáng thứ Hai: lấy tin từ nguồn chính thức, soát đường dẫn "Nguồn" của mọi bài.
// Chỉ ghi data/tin-moi.js và can-cap-nhat.md. KHÔNG BAO GIỜ sửa bài học.
import fs from 'node:fs';import path from 'node:path';import vm from 'node:vm';import {fileURLToPath} from 'node:url';
const GOC=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..'),doc=f=>fs.readFileSync(path.join(GOC,f),'utf8');
const MAY='Mozilla/5.0 (compatible; bo-soat-lien-ket/1.0)',luc=new Date();
const lay=async(u,ms=20000)=>fetch(u,{headers:{'user-agent':MAY,accept:'*/*'},signal:AbortSignal.timeout(ms)});
const thu=async(f,n=3)=>{for(let i=1;;i++)try{return await f()}catch(e){if(i>=n)throw e;await new Promise(r=>setTimeout(r,1500*i))}};
// --- tin ---
const NGUON=[
 {ten:'MDN Blog',u:'https://developer.mozilla.org/en-US/blog/rss.xml',host:'developer.mozilla.org'},
 {ten:'web.dev',u:'https://web.dev/static/blog/feed.xml',host:'web.dev'},
 {ten:'Git',u:'https://github.com/git/git/tags.atom',host:'github.com',cu:'Git',bai:['t9b1']},
 {ten:'TypeScript',u:'https://github.com/microsoft/TypeScript/releases.atom',host:'github.com',cu:'TypeScript',bai:['w1']},
 {ten:'React',u:'https://github.com/facebook/react/releases.atom',host:'github.com',cu:'React',bai:['w4']},
 {ten:'Python',u:'https://github.com/python/cpython/tags.atom',host:'github.com',cu:'Python',bai:['p1']},
 {ten:'Claude Code',u:'https://github.com/anthropics/claude-code/releases.atom',host:'github.com',cu:'Claude Code',bai:['t10b5']}];
const KHOP=[[/\bgrid|flexbox|layout/i,'t4b1'],[/\bcss\b|color|colour|font|style/i,'t3b1'],[/\bforms?\b|\binputs?\b|\bselect\b/i,'t2b3'],[/image|img|picture|video/i,'t1b3'],[/fetch|network|http|api\b/i,'t8b4'],[/storage|indexeddb/i,'t8b3'],[/\bdom\b|element|popover|dialog/i,'t8b1'],[/typescript/i,'w1'],[/react/i,'w4'],[/\bai\b|\bmcp\b|agent|llm/i,'t10b1'],[/javascript|array|promise|web platform|baseline/i,'t5b1'],[/html/i,'t1b1']];
const giai=s=>s.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g,'$1').replace(/<[^>]+>/g,'').replace(/&#x([0-9a-f]+);/gi,(_,x)=>String.fromCodePoint(parseInt(x,16))).replace(/&#(\d+);/g,(_,x)=>String.fromCodePoint(+x)).replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&apos;/g,"'").replace(/&amp;/g,'&').replace(/\s+/g,' ').trim();
function tach(xml,n){const r=[];for(const[,k]of xml.matchAll(/<(?:item|entry)\b[^>]*>([\s\S]*?)<\/(?:item|entry)>/g)){const the=t=>(k.match(new RegExp(`<${t}\\b[^>]*>([\\s\\S]*?)</${t}>`))||[])[1];let u=(k.match(/<link\b[^>]*href="([^"]+)"/)||[])[1]||the('link')||'';u=giai(u);const d=new Date(giai(the('pubDate')||the('published')||the('updated')||''));let t=giai(the('title')||'').slice(0,140);
  if(!t||isNaN(d)||d>Date.now()+864e5)continue;try{const x=new URL(u);if(x.protocol!=='https:'||(x.hostname!==n.host&&!x.hostname.endsWith('.'+n.host)))continue}catch(e){continue}
  if(n.cu){if(/alpha|beta|canary|nightly|\brc\b|[-.\d]rc\d|\d(a|b)\d+$|vscode/i.test(t))continue;const v=t.match(/\d+\.\d+(\.\d+)?/);if(!v)continue;t=`${n.cu} ${v[0]}`}
  r.push({t,ngay:d.toISOString().slice(0,10),url:u,nguon:n.ten,ban:n.cu?t.match(/[\d.]+$/)[0]:undefined})}return r}
const cu=(()=>{try{const V={};vm.runInNewContext(doc('data/tin-moi.js'),{VTC:V});return V.TIN}catch(e){return{capNhat:0,tin:[]}}})();
const V={bai(o){(this.B||(this.B={}))[o.id]=o}};for(const f of ['muc-luc.js',...fs.readdirSync(path.join(GOC,'data')).filter(f=>/^(tuan|nga)-/.test(f))])vm.runInNewContext(doc('data/'+f),{VTC:V,window:{VTC:V}});
const hong=[],moiNhat={};
const goi=await Promise.all(NGUON.map(async n=>{try{const x=await thu(async()=>{const r=await lay(n.u);if(!r.ok)throw new Error('mã '+r.status);return r.text()});const d=tach(x,n);if(!d.length)throw new Error('không đọc được tin nào');if(n.cu)moiNhat[n.cu]=d.slice().sort((a,b)=>b.ban.localeCompare(a.ban,'en',{numeric:true}))[0];
  return n.cu?[{...moiNhat[n.cu],bai:n.bai}]:d.map(t=>({...t,bai:[(KHOP.find(([r])=>r.test(t.t))||[])[1]].filter(i=>V.B[i])}))}
 catch(e){hong.push(`${n.ten}: ${e.message}`);return(cu.tin||[]).filter(t=>t.nguon===n.ten)}}));// nguồn lỗi: giữ tin cũ
const han=new Date(luc-45*864e5).toISOString().slice(0,10),sx=a=>a.sort((x,y)=>y.ngay.localeCompare(x.ngay));
const bv=[0,1].flatMap(i=>sx(goi[i].filter(t=>t.ngay>=han)).slice(0,2)),ph=sx(goi.slice(2).flat().filter(t=>t.ngay>=han));
let tin=sx([...bv,...ph.slice(0,5-Math.min(3,bv.length))]).slice(0,5);if(!tin.length)tin=sx(goi.flat()).slice(0,3);if(!tin.length)tin=cu.tin||[];
tin=tin.map(({t,ngay,url,nguon,bai})=>({t,ngay,url,nguon,bai:bai||[]}));
const moiDuoc=hong.length<NGUON.length;
fs.writeFileSync(path.join(GOC,'data/tin-moi.js'),'// Máy tự ghi mỗi sáng thứ Hai bằng cong-cu/cap-nhat.mjs\nVTC.TIN='+JSON.stringify({capNhat:moiDuoc?luc.getTime():cu.capNhat,tin},null,1).replace(/</g,'\\u003c').replace(/\u2028|\u2029/g,' ')+';\n');
// --- soát đường dẫn ---
const dung={};for(const i in V.B)for(const[,u]of V.B[i].nguon||[])(dung[u]=dung[u]||[]).push(i);
const ds=Object.keys(dung),chet=[],doi=[],chua=[];let k=0,tot=0;
await Promise.all(Array.from({length:8},async()=>{while(k<ds.length){const u=ds[k++];try{const r=await thu(async()=>{const r=await lay(u,25000);if(r.status>=500||r.status===429)throw new Error('mã '+r.status);return r});await r.body?.cancel();
  if(r.status===404||r.status===410)chet.push([u,'không còn trang này']);else if(!r.ok)chua.push([u,'mã '+r.status]);else{tot++;const a=new URL(u),b=new URL(r.url);if(a.origin+a.pathname.replace(/\/$/,'')!==b.origin+b.pathname.replace(/\/$/,''))doi.push([u,'chuyển sang '+r.url])}}catch(e){chua.push([u,e.name==='TimeoutError'?'quá lâu không trả lời':e.message])}}}));
const vn=luc.toLocaleString('vi-VN',{timeZone:'Asia/Ho_Chi_Minh',dateStyle:'short',timeStyle:'short'}),ten=i=>`${V.B[i].ten} (${i})`,bang=a=>a.length?a.sort().map(([u,l])=>`- ${u}\n  - ${l}\n  - Bài dùng: ${dung[u].map(ten).join(', ')}`).join('\n'):'Không có.';
fs.writeFileSync(path.join(GOC,'can-cap-nhat.md'),`# Cần cập nhật\n\nMáy tự ghi lúc ${vn} (giờ Việt Nam). Máy không sửa bài học. Khi chạy bảo trì hằng tháng thì đọc file này trước.\n\nĐã soát ${ds.length} đường dẫn: ${tot} mở được, ${chet.length} hỏng, ${chua.length} chưa kiểm được.\n\n## Đường dẫn hỏng, cần thay\n\n${bang(chet)}\n\n## Đường dẫn đã chuyển chỗ\n\n${bang(doi)}\n\n## Chưa kiểm được, có thể do trang chặn máy\n\n${bang(chua)}\n\n## Bản mới của công cụ, nên xem bài còn đúng không\n\n${NGUON.filter(n=>n.cu).map(n=>moiNhat[n.cu]?`- ${n.cu}: ${moiNhat[n.cu].ban}, ra ngày ${moiNhat[n.cu].ngay.split('-').reverse().join('/')}. Bài liên quan: ${n.bai.map(ten).join(', ')}`:`- ${n.cu}: chưa lấy được`).join('\n')}\n\n## Nguồn tin lấy lỗi lần này\n\n${hong.length?hong.map(x=>'- '+x).join('\n')+'\n\nTin cũ của các nguồn này được giữ lại.':'Không có.'}\n`);
console.log(`Tin: ${tin.length}`);tin.forEach(t=>console.log(` ${t.ngay} | ${t.nguon} | ${t.t} | bài ${t.bai.join(',')||'-'}`));console.log(`Đường dẫn: ${tot}/${ds.length} mở được, hỏng ${chet.length}, chuyển ${doi.length}, chưa kiểm được ${chua.length}. Nguồn tin lỗi: ${hong.length}`);
