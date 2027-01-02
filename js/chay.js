// Chạy code người học trong khu cách ly (iframe sandbox), không mạng, tự dừng sau 2 giây.
(function(){
// Đánh dấu ký tự nào là code thật (không nằm trong chuỗi, ghi chú, biểu thức mẫu)
function mat(s){const m=new Uint8Array(s.length);let i=0;const ngan=[];let truoc='';
 while(i<s.length){const c=s[i],d=s[i+1];
  if(c==='/'&&d==='/'){while(i<s.length&&s[i]!=='\n')i++;continue}
  if(c==='/'&&d==='*'){const e=s.indexOf('*/',i+2);i=e<0?s.length:e+2;continue}
  if(c==='"'||c==="'"){i++;while(i<s.length&&s[i]!==c&&s[i]!=='\n'){if(s[i]==='\\')i++;i++}i++;truoc='x';continue}
  if(c==='`'||(c==='}'&&ngan.length&&ngan[ngan.length-1]===0)){if(c==='}')ngan.pop();i++;while(i<s.length&&s[i]!=='`'){if(s[i]==='\\')i++;else if(s[i]==='$'&&s[i+1]==='{'){ngan.push(0);i++;break}i++}i++;truoc=ngan.length&&s[i-1]==='{'?'{':'x';continue}
  if(c==='/'&&(truoc===''||/[(,=:[!&|?{};+\-*%<>~^]/.test(truoc)||/\b(return|typeof|case)$/.test(s.slice(Math.max(0,i-8),i).trimEnd()))){let j=i+1,lop=false;while(j<s.length&&s[j]!=='\n'&&(s[j]!=='/'||lop)){if(s[j]==='\\')j++;else if(s[j]==='[')lop=true;else if(s[j]===']')lop=false;j++}if(s[j]==='/'){i=j+1;while(/[a-z]/i.test(s[i]||''))i++;truoc='x';continue}}
  if(ngan.length){if(c==='{')ngan[ngan.length-1]++;else if(c==='}')ngan[ngan.length-1]--}
  m[i]=1;if(!/\s/.test(c))truoc=c;i++}
 return m}
// Gắn đồng hồ vào mọi vòng lặp
VTC.gacVong=function(s){const m=mat(s),them=[],re=/\b(while|for)\b/g;let k;
 while(k=re.exec(s)){if(!m[k.index]||/[.\w$]/.test(s[k.index-1]||''))continue;let i=k.index+k[0].length;while(i<s.length&&(!m[i]||/\s/.test(s[i])))i++;if(s[i]!=='(')continue;
  let sau=0,j=i,cham=[],cua=-1;for(;j<s.length;j++){if(!m[j])continue;const c=s[j];if('([{'.includes(c))sau++;else if(')]}'.includes(c)){sau--;if(!sau)break}else if(sau===1&&c===';')cham.push(j);else if(sau===1&&cua<0&&s.slice(j,j+2)==='of'&&/[\s\]}]/.test(s[j-1])&&/[\s[(]/.test(s[j+2]||''))cua=j}
  if(j>=s.length)continue;
  const rong=(a,b)=>{for(let x=a;x<b;x++)if(!/\s/.test(s[x])&&(m[x]||/["'`\/\d]/.test(s[x])))return false;return true};
  if(k[0]==='while'){if(!rong(i+1,j))them.push([i+1,'__g()&&('],[j,')'])}
  else if(cham.length===2){if(rong(cham[0]+1,cham[1]))them.push([cham[1],'__g()']);else them.push([cham[0]+1,'__g()&&('],[cham[1],')'])}
  else if(cua>=0&&!cham.length)them.push([cua+2,' __gi('],[j,')'])}
 them.sort((a,b)=>b[0]-a[0]);for(const[p,t]of them)s=s.slice(0,p)+t+s.slice(p);return s};
const anToan=s=>s.replace(/<\/(script)/gi,'<\\/$1').replace(/<!--/g,'<\\!--');
const gacHtml=s=>s.replace(/(<script\b[^>]*>)([\s\S]*?)(<\/script>)/gi,(_,a,b,c)=>a+VTC.gacVong(b)+c).replace(/(\son\w+\s*=\s*)("([^"]*)"|'([^']*)')/gi,(_,a,b,c,d)=>a+b[0]+VTC.gacVong(c??d??'')+b[0]);
// Ảnh mẫu có sẵn trong khu cách ly (vẽ bằng SVG)
const a=(n,b)=>'data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 110" width="160" height="110"><rect width="160" height="110" rx="10" fill="${n}"/>${b}</svg>`);
VTC.thayAnh=s=>thayAnh(s);
VTC.ANH={'meo.svg':a('#fde68a','<path d="M50 45l8-24 16 14h14l16-14 8 24v22a31 26 0 0 1-62 0z" fill="#f97316"/><circle cx="70" cy="56" r="4"/><circle cx="92" cy="56" r="4"/><path d="M76 68q5 5 10 0" stroke="#000" fill="none" stroke-width="2"/>'),
'banh-mi.svg':a('#fef3c7','<ellipse cx="80" cy="60" rx="58" ry="24" fill="#d97706"/><path d="M45 50l12 16M68 44l12 18M92 44l12 18" stroke="#fde68a" stroke-width="5"/>'),
'ca-phe.svg':a('#e0f2fe','<path d="M45 40h58v28a22 22 0 0 1-22 22H67a22 22 0 0 1-22-22z" fill="#78350f"/><path d="M103 46h10a10 10 0 0 1 0 22h-10" fill="none" stroke="#78350f" stroke-width="6"/><path d="M62 30q-5-7 0-14M82 30q-5-7 0-14" stroke="#64748b" fill="none" stroke-width="4"/>'),
'chan-dung.svg':a('#dbeafe','<circle cx="80" cy="42" r="20" fill="#fdba74"/><path d="M58 40q2-26 22-26t22 26q-8-14-22-14t-22 14z" fill="#451a03"/><path d="M42 110q2-40 38-40t38 40z" fill="#0d9488"/>'),
'lop-hoc.svg':a('#dcfce7','<rect x="24" y="16" width="112" height="58" rx="5" fill="#166534"/><path d="M38 34h52M38 48h70" stroke="#fff" stroke-width="4"/><circle cx="50" cy="94" r="9" fill="#f59e0b"/><circle cx="80" cy="94" r="9" fill="#38bdf8"/><circle cx="110" cy="94" r="9" fill="#f472b6"/>')};
const thayAnh=s=>s.replace(/(\bsrc\s*=\s*)(["']?)([\w-]+\.svg)\2/gi,(m,a,q,t)=>VTC.ANH[t.toLowerCase()]?`${a}"${VTC.ANH[t.toLowerCase()]}" data-src="${t}"`:m);
// --- chạy bên trong khu cách ly ---
function BEN_TRONG(P){
 const gui=(l,x)=>parent.postMessage(Object.assign({vtc:P.so,l},x),'*');gui('vao');let dem=0,t0=0,d0=0,lap=false;
 const G=()=>{if(!t0){t0=performance.now();d0=dem;setTimeout(()=>{t0=0},0);return true}if(performance.now()-t0>P.han||dem-d0>2e7){lap=true;throw new Error('__LAP__')}return true};
 window.__g=()=>(++dem&255)&&!lap?true:G();window.__gi=function*(x){for(const y of x){window.__g();yield y}};
 const noi=v=>{if(typeof v==='string')return v;if(typeof v==='function')return'ƒ '+(v.name||'');if(v instanceof Error)return v.name+': '+v.message;if(v instanceof Element)return'<'+v.tagName.toLowerCase()+'>';try{return typeof v==='object'&&v?JSON.stringify(v).replace(/"(\w+)":/g,'$1: ').replace(/,(?=\S)/g,', '):String(v)}catch(e){return String(v)}};
 const log=[];const ghi=k=>(...a)=>{const t=a.map(noi).join(' ');if(log.length<300){log.push(t);gui('log',{t:t.slice(0,3000),k})}};
 console.log=console.info=console.debug=ghi('');console.error=ghi('do');console.warn=ghi('do');console.table=ghi('');
 window.alert=t=>ghi('')('🔔 '+noi(t));window.confirm=()=>true;window.prompt=()=>null;window.print=()=>{};
 const kho={...(P.kho||{})};const ls={getItem:k=>Object.hasOwn(kho,k)?kho[k]:null,setItem(k,v){kho[k]=String(v)},removeItem(k){delete kho[k]},clear(){for(const k in kho)delete kho[k]},key:i=>Object.keys(kho)[i]??null,get length(){return Object.keys(kho).length}};
 for(const n of['localStorage','sessionStorage'])try{Object.defineProperty(window,n,{value:ls,configurable:true})}catch(e){}
 window.fetch=async u=>{await new Promise(r=>setTimeout(r,60));const t=String(u).split('/').pop();const c=(P.mang||{})[t];const x=c===undefined?'{"loi":"khong tim thay"}':JSON.stringify(c);return{ok:c!==undefined,status:c===undefined?404:200,json:async()=>JSON.parse(x),text:async()=>x}};
 let loi=null;const bat=(m,d,c)=>{const l=/__LAP__/.test(m);if(loi&&!l)return;if(!l&&P.don)d=P.don[d]??d;loi={m,d:d?d-P.goc:0,c:c||0,lap:l};gui('loi',loi)};
 addEventListener('error',e=>{if(e.message){bat(e.message.replace(/^Uncaught /,''),e.lineno,e.colno);e.preventDefault()}},true);
 addEventListener('unhandledrejection',e=>{const k=String(e.reason&&e.reason.stack||'').match(/srcdoc:(\d+)/);bat(noi(e.reason),k?+k[1]:0);e.preventDefault()});
 addEventListener('click',e=>{const k=e.target.closest&&e.target.closest('a[href]');if(!k)return;e.preventDefault();const u=k.getAttribute('href');if(u[0]==='#'){const x=u.length>1&&document.getElementById(u.slice(1));if(x)x.scrollIntoView()}else gui('mo',{u})});
 addEventListener('submit',e=>{if(!e.defaultPrevented)gui('nop',{});e.preventDefault()});
 const T={$:q=>document.querySelector(q),$$:q=>[...document.querySelectorAll(q)],log,ma:P.ma,kho,cho:ms=>new Promise(r=>setTimeout(r,ms)),
  css:(q,k)=>{const e=typeof q==='string'?document.querySelector(q):q;return e?getComputedStyle(e)[k]:''},
  chu:q=>{const e=typeof q==='string'?document.querySelector(q):q;return e?e.textContent.trim():''},src:e=>e&&(e.dataset.src||e.getAttribute('src'))||'',
  bam:q=>{const e=typeof q==='string'?document.querySelector(q):q;if(!e)return false;e.click();return true},
  go:(q,v)=>{const e=document.querySelector(q);if(!e)return false;e.value=v;for(const n of['input','change'])e.dispatchEvent(new Event(n,{bubbles:true}));return true},
  /* nhãn có chữ và nối đúng ô; mọi nhãn trong trang đều nối được vào một ô */
  nhan:e=>!!e&&[...(e.labels||[])].some(l=>l.textContent.trim()),noiHet:()=>[...document.querySelectorAll('label')].every(l=>l.control),
  /* địa chỉ trang web đầy đủ: có https:// và có tên miền */
  mien:e=>{const u=(e&&e.getAttribute('href')||'').trim();if(!/^https?:\/\/[^\s\/]/i.test(u)||/\s/.test(u))return'';try{const h=new URL(u).hostname;return/^[^.]+(\.[^.]+)*\.[^.]{2,}$/.test(h)?h:''}catch(e){return''}},
  /* các nhóm nằm trong @media của đúng phần CSS người học viết, không lẫn CSS của đề hay của app */
  media:()=>{let ds=[];try{const s=new CSSStyleSheet();s.replaceSync(P.ma);ds=[s]}catch(e){ds=[...document.styleSheets]}const ra=[];for(const s of ds){let r=[];try{r=[...s.cssRules]}catch(e){continue/* file ngoài bị trình duyệt chặn đọc thì bỏ qua */}for(const m of r)if(m.media)ra.push({dk:m.conditionText||m.media.mediaText,nhom:[...m.cssRules].filter(k=>k.selectorText).map(k=>({chon:k.selectorText.split(',').map(x=>x.trim()),style:k.style}))})}return ra},
  so:t=>{const m=String(t).replace(/(\d)[.,](?=\d{3}\b)/g,'$1').match(/-?\d+(\.\d+)?/g);return m?m.map(Number):[]},co:(...a)=>log.some(d=>a.every(x=>d.includes(x)))};
 window.__T=T;
 window.__cham=async(ds)=>{await new Promise(r=>setTimeout(r,P.doi||30));/* đợi khung hiện ra thật rồi mới đo, kẻo mọi kích thước đều là 0 */for(let i=0;i<120&&!(innerWidth>0&&document.documentElement.getBoundingClientRect().width>0);i++)await new Promise(r=>setTimeout(r,25));T.kq=window.__kq;const kq=[];for(const[f,m]of ds){let ok=false;if(!(loi&&!P.loiVan))try{t0=0;ok=!!await f(T)}catch(e){ok=false}kq.push({ok,m});if(!ok&&!P.het)break}gui('xong',{kq,loi})};
}
let dem=0;
/* o: {loai, ma, html, css, kiem, khung, inRa, nap(ngôn ngữ phụ), kho, mang, han} */
VTC.chayMa=function(o){return new Promise(async xong=>{
 const so=++dem+'-'+Math.random().toString(36).slice(2);let than='',js='',pre='',bien='';const loai=o.loai;let loiDich=null;
 try{
 if(loai==='html'){than=thayAnh(gacHtml(o.ma));/* file CSS nằm cạnh trang: gọi đúng tên thì mới có màu */const tep=(o.nap||{}).tep;if(tep)than=than.replace(/<link\b[^>]*\bhref\s*=\s*["']?([\w.-]+)["']?[^>]*>/gi,(m,t)=>typeof tep[t]==='string'?m+`<style>${tep[t]}</style>`:m)}
 else if(loai==='css'){than=thayAnh(o.html||'');pre=`<style>${o.ma.replace(/<\/(style)/gi,'<\\/$1')}</style>`}
 else if(loai==='js'){than=thayAnh(o.html||'');js=o.ma}
 else if(loai==='ts'||loai==='tsx'){await VTC.nap('js/may/ts.js');than='<div id="root"></div>';const k=VTC.may.ts(o.ma,loai==='tsx');if(k.loi)loiDich=k.loi;js=k.js;if(loai==='tsx')bien=`(${VTC.may.reactNho.toString()})();`}
 else{await VTC.nap('js/may/'+loai+'.js');bien=`try{window.__kq=(${VTC.may[loai].toString()})(__T.ma,${JSON.stringify(o.nap||{}).replace(/</g,'\\u003c')},window.__g,console.log)}catch(e){window.__kq={};if(e&&e.chu)parent.postMessage({vtc:"${so}",l:"loi",m:e.chu,d:e.dong||0,may:1,lap:!!e.lap},"*");else throw e;window.__hong=1}`}
 }catch(e){return xong({log:[],kq:[],loi:{chu:'Chưa mở được phần chạy code này. Bạn thử lại khi có mạng nhé.',dong:0}})}
 if(loiDich){if(o.inRa)o.inRa(null);return xong({log:[],kq:[],loi:loiDich})}
 const csp=`<meta http-equiv="Content-Security-Policy" content="default-src 'none';img-src data:;style-src 'unsafe-inline';script-src 'unsafe-inline';form-action 'none'">`;
 const P={so,ma:o.ma,han:2000,het:o.het,kho:o.kho,mang:o.mang,goc:0,loiVan:o.loiVan,doi:o.doi};
 const dau=`<!DOCTYPE html><html lang="vi"><head><meta charset="utf-8">${csp}<meta name="viewport" content="width=device-width,initial-scale=1"><style>body{font:16px/1.5 system-ui,sans-serif;margin:12px;color:#0f172a;background:#fff}img{max-width:100%}</style>${o.css?`<style>${o.css}</style>`:''}${pre}<script>(${BEN_TRONG.toString().replace(/\n\s*/g,'\n')})(__P__)</`+`script></head><body>`;
 // số dòng đứng trước code người học, để báo đúng dòng
 const trongJs=js||bien;let truoc=dau;if(loai!=='html')truoc+=than+`<script>`+(bien&&js?bien:'');
 P.goc=truoc.split('\n').length-1;
 const pj=JSON.stringify(P).replace(/</g,'\\u003c').replace(/\u2028|\u2029/g,'');
 const ghep=(loai==='html'?dau+than+'\n':truoc+'\n'.repeat(0)+(js?anToan(VTC.gacVong(js)):bien)+`\n</`+`script>`)+`<script>addEventListener('load',()=>__cham([${(o.kiem||[]).map(([f,m])=>`[${anToan(f.toString())},${JSON.stringify(m).replace(/</g,'\\u003c')}]`).join(',')}]))</`+`script></body></html>`;
 const src=ghep.replace('__P__',()=>pj);
 const f=document.createElement('iframe');f.setAttribute('sandbox','allow-scripts allow-forms');f.title='Kết quả code của bạn';
 const kq={log:[],kq:[],loi:null,iframe:f};let het=false,canh;
 const ket=()=>{if(het)return;het=true;clearTimeout(canh);kq.loi=kq.loi&&(kq.loi.may?{chu:kq.loi.m,dong:kq.loi.d,lap:kq.loi.lap}:VTC.dichLoi(kq.loi,o.ma));xong(kq)};
 const nghe=e=>{if(e.source!==f.contentWindow||!e.data||e.data.vtc!==so)return;const d=e.data;
  if(d.l==='vao'){if(!het){clearTimeout(canh);canh=setTimeout(qua,4500)}}
  else if(d.l==='log'){kq.log.push(d.t);if(o.inRa)o.inRa(d.t,d.k)}
  else if(d.l==='loi'){const cu=kq.loi;kq.loi=d;if(het&&!cu&&o.loiSau)o.loiSau(d.may?{chu:d.m,dong:d.d}:VTC.dichLoi(d,o.ma))}
  else if(d.l==='mo')VTC.bao('Đường dẫn này sẽ mở: '+String(d.u).slice(0,120));else if(d.l==='nop')VTC.bao('Biểu mẫu đã được gửi thử. Không có gì gửi đi thật.');
  else if(d.l==='xong'){kq.kq=d.kq;ket()}};
 addEventListener('message',nghe);
 f._bo=()=>{removeEventListener('message',nghe);clearTimeout(canh);f.remove();if(!het){het=true;xong({...kq,bo:true})}};
 /* chỉ tính giờ từ lúc khung mở xong; máy chậm chưa mở kịp thì không đổ cho vòng lặp */
 const qua=()=>{if(loai==='html'&&VTC.soiHtml(o.ma))return ket();/* thẻ gõ dở, không phải lặp mãi */kq.loi={m:'__LAP__',lap:true,d:0};f._bo2=true;f.remove();ket()};
 canh=setTimeout(()=>{kq.loi={may:1,m:'Máy đang chậm nên chưa mở kịp khung chạy code. Bạn chờ một chút rồi bấm chạy lại nhé.',d:0};f.remove();ket()},15000);
 f.srcdoc=src;const cu=VTC.$$('iframe',o.khung);cu.forEach(x=>x._bo?x._bo():x.remove());o.khung.append(f)})};
// --- lỗi của máy, nói lại bằng tiếng Việt ---
VTC.dichLoi=function(l,ma){let m=l.m||'',d=l.d>0?l.d:0,k;const dongMa=(ma||'').split('\n')[d-1]||'';const D=(ma||'').split('\n').length;if(d>D)d=D;
 if(l.lap)return{chu:'Code chạy mãi không dừng nên app đã tự ngắt sau 2 giây. Bạn xem lại vòng lặp: điều kiện phải có lúc sai để vòng lặp dừng.',dong:0,lap:true};
 let c;if(/[“”‘’]/.test(dongMa)&&/Invalid or unexpected|not defined|Unexpected/.test(m))c='Dòng này có dấu nháy cong “ ”, thường do chép từ nơi khác. Bạn xoá đi và gõ lại nháy thẳng " nhé.';
 else if(k=m.match(/(\S+) is not defined/))c=`Máy chưa biết "${k[1]}" là gì. Bạn xem lại chính tả, dấu nháy, hoặc tạo nó bằng let trước khi dùng.`;
 else if(/Assignment to constant/.test(m))c='Hộp tạo bằng const thì không thay đồ bên trong được. Bạn đổi const thành let nhé.';
 else if(k=m.match(/Cannot (?:read|set) properties of (null|undefined) \((?:reading|setting) '(.+?)'\)/))c=`Máy tìm không thấy món đồ có "${k[2]}". Thường là do tên trong querySelector hoặc tên biến chưa khớp.`;
 else if(k=m.match(/(.+?) is not a function/))c=`"${k[1].replace('TypeError: ','')}" không phải là hàm nên không gọi bằng ( ) được. Bạn xem lại chính tả của tên.`;
 else if(k=m.match(/Identifier '(.+?)' has already/))c=`Tên "${k[1]}" đã có hộp rồi. Muốn đổi đồ bên trong thì bỏ chữ let đi.`;
 else if(k=m.match(/Cannot access '(.+?)' before/))c=`Bạn dùng "${k[1]}" trước khi tạo nó. Đưa dòng let lên trên nhé.`;
 else if(/missing \) after argument/.test(m))c='Thiếu dấu ) hoặc thiếu dấu phẩy, dấu + giữa hai món trong ngoặc.';
 else if(/Unexpected end of input/.test(m))c='Code kết thúc hơi sớm. Có một dấu { hoặc ( mở ra mà chưa đóng lại.';
 else if(/Invalid or unexpected token|Unterminated/.test(m))c='Chữ chưa được đóng dấu nháy, hoặc có ký tự lạ ở dòng này.';
 else if(k=m.match(/Unexpected token '(.+?)'/))c=`Máy không ngờ gặp dấu ${k[1]} ở đây. Thường là thừa dấu này, hoặc thiếu dấu ở ngay phía trước.`;
 else if(k=m.match(/Unexpected (identifier|string|number)(?: '(.+?)')?/))c=`Trước ${k[2]?`"${k[2]}"`:'chỗ này'} đang thiếu một dấu, như dấu =, dấu + hoặc dấu phẩy.`;
 else if(/Missing initializer in const/.test(m))c='Hộp const phải có đồ ngay từ đầu. Bạn thêm = rồi giá trị vào nhé.';
 else if(/is not valid JSON|JSON/.test(m))c='Chữ này không đúng kiểu JSON nên máy không mở gói được.';
 else if(/Maximum call stack/.test(m))c='Hàm tự gọi lại chính nó mãi không dừng. Bạn xem lại chỗ gọi hàm.';
 else if(/is not iterable/.test(m))c='for...of chỉ đi qua được danh sách. Bạn xem lại món đứng sau chữ of.';
 else if(/Illegal return/.test(m))c='Chữ return chỉ dùng bên trong hàm. Bạn xem lại dòng này có nằm giữa { } của function chưa.';
 else if(/await is only valid|await.*reserved word/.test(m))c='Chữ await chỉ dùng trong hàm có chữ async ở trước function.';
 else if(/Function statements require/.test(m))c='Hàm này chưa có tên. Bạn thêm tên sau chữ function, trước dấu (.';
 else if(/lexically bound|reserved word/.test(m))c='Từ này máy đã dùng cho việc khác nên không đặt làm tên hộp được. Bạn chọn tên khác nhé.';
 else if(/Invalid left-hand side/.test(m))c='Bên trái dấu = phải là tên một hộp. Nếu muốn hỏi có bằng nhau không thì dùng ===.';
 else if(/Illegal (break|continue)/.test(m))c='break và continue chỉ dùng bên trong vòng lặp.';
 else if(k=m.match(/(\S+) is not a constructor/))c=`Sau chữ new cần một khuôn có sẵn, còn "${k[1]}" thì không phải.`;
 else if(/not a valid selector/.test(m))c='Tên trong querySelector viết chưa đúng kiểu. Id có dấu # ở trước, class có dấu chấm.';
 else if(/Failed to execute '(append|appendChild)'|not of type 'Node'/.test(m))c='Lệnh ghim cần một thẻ đã tạo bằng createElement.';
 else if(/Invalid (count value|array length)|out of range|must be between/.test(m))c='Con số đưa vào lệnh này nằm ngoài mức cho phép, ví dụ số âm hoặc quá lớn.';
 else if(k=m.match(/^(?:Uncaught )?Error: ([\s\S]+)/))c=/ cần một hàm/.test(k[1])?k[1]:`Code của bạn tự dừng và báo: "${k[1].slice(0,120)}".`;
 else if(/SyntaxError/.test(m))c='Dòng này viết chưa đúng kiểu nên máy không đọc được. Bạn so từng dấu ngoặc, dấu phẩy, dấu nháy với đề nhé.';
 else c=d?'Máy đọc được dòng này nhưng làm tới đây thì vướng. Bạn xem lại đồ trong các hộp dùng ở dòng này nhé.':'Code đang vướng ở đâu đó. Bạn bỏ bớt từng dòng rồi chạy lại để tìm ra chỗ vướng.';
 return{chu:c,dong:d,goc:m}};
// --- soi lỗi HTML và CSS ---
const TRONG=new Set('area base br col embed hr img input link meta source track wbr'.split(' ')),TUYY=new Set('html head body'.split(' '))/* chuẩn HTML cho bỏ thẻ đóng của li, p, option... nhưng người mới cần tập đóng đủ nên app vẫn nhắc */,KHONG_LONG=new Set('li p option dt dd tr td th h1 h2 h3 h4 h5 h6 a button label select title'.split(' ')),HOP_LON=new Set('ul ol dl table'.split(' '));
const laLa=t=>!t.includes('-')&&!['svg','math'].includes(t)&&document.createElement(t) instanceof HTMLUnknownElement;
VTC.soiHtml=function(s){const dong=i=>s.slice(0,i).split('\n').length,ngan=[];let i=0;
 while((i=s.indexOf('<',i))>=0){if(s.startsWith('<!--',i)){const e=s.indexOf('-->',i);if(e<0)return{chu:'Ghi chú <!-- chưa có --> để đóng lại.',dong:dong(i)};i=e+3;continue}
  {const x=/^<\s+(\/?[a-zA-Z][\w-]*)[^<>\n]*>/.exec(s.slice(i,i+80));if(x)return{chu:`Sau dấu < không để khoảng trắng. Bạn viết liền thành <${x[1]} nhé.`,dong:dong(i)}}
  if(s[i+1]==='!'){i=s.indexOf('>',i);if(i<0)break;continue}
  const k=/^<(\/?)([a-zA-Z][\w-]*)/.exec(s.slice(i,i+40));if(!k){i++;continue}
  let j=i+k[0].length,q='',q0=0;for(;j<s.length;j++){const c=s[j];if(q){if(c===q)q=''}else if((c==='"'||c==="'")&&/=\s*$/.test(s.slice(i,j))){q=c;q0=j}else if(c==='>'||c==='<')break}
  const t=k[2].toLowerCase();
  if(q)return{chu:`Dấu nháy ${q} trong thẻ <${t}> mở ra mà chưa đóng lại.`,dong:dong(q0)};
  if(j>=s.length||s[j]==='<')return{chu:`Thẻ ${k[1]?'</':'<'}${t} đang thiếu dấu > ở cuối.`,dong:dong(i)};
  if(/=\s*[“”‘’]/.test(s.slice(i,j)))return{chu:`Thẻ <${t}> đang dùng dấu nháy cong. Bạn xoá đi và gõ lại nháy thẳng " nhé.`,dong:dong(i)};
  if(laLa(t)&&!ngan.some(x=>x.t==='svg'))return{chu:`Máy không biết thẻ <${t}>. Bạn xem lại chính tả của tên thẻ nhé.`,dong:dong(i)};
  if(k[1]){const v=ngan.map(x=>x.t).lastIndexOf(t);if(v<0&&!TRONG.has(t)&&t!=='p')return{chu:`Có thẻ đóng </${t}> nhưng không thấy thẻ mở <${t}> trước nó.`,dong:dong(i)};
   if(v>=0){const h=ngan.slice(v+1).filter(x=>!TUYY.has(x.t)).pop();if(h)return{chu:`Thẻ <${h.t}> mở ở dòng ${h.d} mà chưa đóng trước khi gặp </${t}>.`,dong:h.d};ngan.length=v}}
  else if(!TRONG.has(t)&&s[j-1]!=='/'){const v=ngan.map(x=>x.t).lastIndexOf(t);
   if(v>=0){const kl=KHONG_LONG.has(t)&&!ngan.slice(v+1).some(x=>HOP_LON.has(x.t)),sau=s.slice(j+1);
    if(new RegExp('^\\s*(<\\/(?!'+t+'\\b)|$'+(kl?'|<'+t+'\\b':'')+')','i').test(sau))return{chu:`Chỗ <${t}> này đang đóng thẻ mà thiếu dấu gạch chéo. Bạn thêm / thành </${t}> nhé.`,dong:dong(i)};
    if(kl)return{chu:`Thẻ <${t}> này chưa có </${t}> để đóng lại.`,dong:ngan[v].d}}
   ngan.push({t,d:dong(i)});if(t==='script'||t==='style'){const e=s.toLowerCase().indexOf('</'+t,j);if(e<0)return{chu:`Thẻ <${t}> chưa có </${t}> để đóng lại.`,dong:dong(i)};i=e;continue}}
  i=j+1}
 const h=ngan.filter(x=>!TUYY.has(x.t)).pop();return h?{chu:`Thẻ <${h.t}> mở ra mà chưa có </${h.t}> để đóng lại.`,dong:h.d}:null};
VTC.nhacHtml=function(s){const k=[...s.matchAll(/<(p|li|option)\b[^>]*>/gi)].find((m,i,a)=>{const c=s.slice(m.index+m[0].length);const d=c.search(new RegExp('</'+m[1],'i')),e=c.search(new RegExp('<'+m[1]+'\\b','i'));return d<0||(e>=0&&e<d)});return k?{chu:`Thẻ <${k[1]}> này chưa có </${k[1]}> để đóng lại.`,dong:s.slice(0,k.index).split('\n').length}:null};
VTC.soiCss=function(s){s=s.replace(/\/\*[\s\S]*?(\*\/|$)/g,m=>m.replace(/[^\n]/g,' '));const dong=i=>s.slice(0,i).split('\n').length;let i=0,sau=0,mo=[],bd=0;
 const khai=(a,b)=>{const t=s.slice(a,b);if(!t.trim())return null;const x=a+t.search(/\S/),d=dong(x),c=t.indexOf(':');if(c<0)return{chu:`"${t.trim().slice(0,30)}" đang thiếu dấu hai chấm : giữa tên và giá trị.`,dong:d};
  const n=t.slice(0,c).trim(),v=t.slice(c+1).trim();if(/\n\s*[\w-]+\s*:/.test(t.slice(c+1)))return{chu:'Cuối dòng này thiếu dấu chấm phẩy ;',dong:d};
  if(!v)return{chu:`"${n}" chưa có giá trị ở sau dấu hai chấm.`,dong:d};
  if(!n.startsWith('--')){if(!CSS.supports(n,'initial'))return{chu:`Máy không biết "${n}". Bạn xem lại chính tả nhé.`,dong:d};if(!CSS.supports(n,v.replace(/!important\s*$/,'')))return{chu:`Giá trị "${v.slice(0,30)}" không dùng được cho ${n}.`,dong:d}}return null};
 for(;i<s.length;i++){const c=s[i];if(c==='"'||c==="'"){const e=s.indexOf(c,i+1);if(e<0)return{chu:'Dấu nháy mở ra mà chưa đóng lại.',dong:dong(i)};i=e;continue}
  if(c==='{'){const t=s.slice(bd,i).trim();if(!t)return{chu:'Trước dấu { cần có tên thứ muốn trang trí.',dong:dong(i)};if(mo.length&&!mo[mo.length-1].at)return{chu:`Nhóm trước chưa có dấu } để đóng lại.`,dong:mo[mo.length-1].d};mo.push({at:t[0]==='@',d:dong(i)});bd=i+1}
  else if(c==='}'){if(!mo.length)return{chu:'Thừa một dấu } ở đây.',dong:dong(i)};if(!mo[mo.length-1].at){const l=khai(bd,i);if(l)return l}mo.pop();bd=i+1}
  else if(c===';'){if(mo.length&&!mo[mo.length-1].at){const l=khai(bd,i);if(l)return l}else if(!mo.length){const t=s.slice(bd,i).trim();if(t&&t[0]!=='@')return{chu:`"${t.slice(0,30)}" thiếu cặp dấu { }. Bạn viết tên thẻ, rồi { , rồi mới tới phần trang trí.`,dong:dong(bd+s.slice(bd).search(/\S/))}}bd=i+1}}
 if(mo.length)return{chu:'Dấu { mở ở đây mà chưa có } để đóng lại.',dong:mo[mo.length-1].d};
 const du=s.slice(bd).trim();if(du)return{chu:`"${du.slice(0,30)}" chưa có cặp { } đi kèm.`,dong:dong(bd+s.slice(bd).search(/\S/))};return null};
VTC.may={};
})();
