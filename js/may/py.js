// Python giả lập nhỏ, đủ cho phần nhập môn: biến, danh sách, vòng lặp, hàm, từ điển, đọc và ghi CSV.
VTC.may.py=function(ma,nap,g,log){
 class Fl{constructor(v){this.v=v}}class Tup extends Array{}class Tra{constructor(v){this.v=v}}
 const NGAT={},TIEP={},loi=(d,c)=>{throw{dong:d,chu:c}};let D=0;
 const KH=new Set('and or not in is if elif else for while def return break continue pass True False None import from as with lambda'.split(' '));
 // --- tách chữ ---
 const dong=[];{const L=ma.replace(/\t/g,'    ').split('\n');let i=0;while(i<L.length){const d=i+1;let s=L[i],tk=[],sau=0,lui=/^ */.exec(s)[0].length,p=0;
  for(;;){while(p<s.length){const c=s[p];if(c===' '){p++;continue}if(c==='#')break;let m;
    if(m=/^[fF]?("""|''')/.exec(s.slice(p)))loi(i+1,'Phần tập này chưa dùng chữ trong ba dấu nháy.');
    if(m=/^([fF]?)("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')/.exec(s.slice(p))){const v=m[2].slice(1,-1).replace(/\\(.)/g,(_,k)=>k==='n'?'\n':k==='t'?'\t':k);tk.push({k:m[1]?'f':'s',v,d:i+1})}
    else if(/^[fF]?["']/.test(s.slice(p)))loi(i+1,'Chữ chưa được đóng dấu nháy.');
    else if(m=/^\d[\d_]*(\.\d+)?/.exec(s.slice(p)))tk.push({k:'n',v:m[1]?new Fl(+m[0].replace(/_/g,'')):+m[0].replace(/_/g,''),d:i+1});
    else if(m=/^[A-Za-z_À-ỹ][\wÀ-ỹ]*/.exec(s.slice(p)))tk.push({k:KH.has(m[0])?'k':'w',v:m[0],d:i+1});
    else if(m=/^(\*\*|\/\/|==|!=|<=|>=|\+=|-=|\*=|\/=|[-+*\/%()[\]{},:.=<>])/.exec(s.slice(p))){if('([{'.includes(m[0]))sau++;if(')]}'.includes(m[0]))sau--;tk.push({k:'o',v:m[0],d:i+1})}
    else loi(i+1,`Có ký tự lạ ${c} ở đây.`);p+=m[0].length}
   if(sau>0){i++;if(i>=L.length)loi(d,'Có dấu ngoặc mở ra mà chưa đóng lại.');s=L[i];p=0}else break}
  if(tk.length)dong.push({tk,lui,d});i++}}
 // --- phân tích ---
 let n=0,T,j;const x=()=>T[j]||{k:'',v:'',d:D},la=v=>x().v===v&&(x().k==='o'||x().k==='k'),an=v=>la(v)&&(j++,true),can=(v,q)=>{if(!an(v))loi(x().d,q||`Chỗ này cần ${v}.`)};
 function khoi(lui){const r=[];while(n<dong.length&&dong[n].lui>=lui){if(dong[n].lui>lui)loi(dong[n].d,'Dòng này thụt vào nhiều hơn các dòng cùng nhóm.');r.push(lenh())}return r}
 function than(cha){can(':','Cuối dòng này cần dấu hai chấm :');if(j<T.length){const r=[nho()];n++;return r}n++;if(n>=dong.length||dong[n].lui<=cha)loi(dong[n-1].d,'Sau dấu hai chấm, dòng bên dưới phải thụt vào 4 dấu cách.');return khoi(dong[n].lui)}
 const het=()=>{if(j<T.length)loi(x().d,x().v==='='?'So sánh bằng nhau trong Python dùng hai dấu ==.':T[0].v==='print'?'Lệnh print cần dấu ngoặc: print(...).':`Máy không ngờ gặp "${x().v instanceof Fl?x().v.v:x().v}" ở đây.`)};
 function lenh(){T=dong[n].tk;j=0;const l=dong[n].lui,d=D=dong[n].d;
  if(an('if')){const c=[];let e=bt();c.push([e,than(l)]);let k=null;while(n<dong.length&&dong[n].lui===l&&['elif','else'].includes(dong[n].tk[0].v)&&dong[n].tk[0].k==='k'){T=dong[n].tk;j=1;D=dong[n].d;if(T[0].v==='elif'){e=bt();c.push([e,than(l)])}else{k=than(l);break}}return{t:'if',c,k,d}}
  if(an('while')){const e=bt();return{t:'while',e,b:than(l),d}}
  if(an('for')){const v=[];do v.push(ten());while(an(','));can('in','Vòng for cần chữ in, ví dụ: for mon in danh_sach:');const e=bt();return{t:'for',v,e,b:than(l),d}}
  if(an('def')){const f=ten();can('(','Sau tên hàm cần dấu ngoặc ( ).');const ps=[];while(!an(')')){const p={n:ten()};if(an('='))p.m=bt();ps.push(p);if(!la(')'))can(',')}return{t:'def',f,ps,b:than(l),d}}
  if(an('with')){const e=bt();can('as','with open(...) cần as để đặt tên cho file.');const v=ten();return{t:'with',e,v,b:than(l),d}}
  if(la('else')||la('elif'))loi(d,`"${x().v}" phải thẳng hàng với một if ở phía trên.`);
  const r=nho();n++;return r}
 const ten=()=>{const t=x();if(t.k!=='w')loi(t.d||D,t.k==='k'?`"${t.v}" là từ riêng của Python nên không đặt tên được.`:'Chỗ này cần một cái tên.');j++;return t.v};
 function nho(){const d=D=x().d;let r;if(an('return'))r={t:'return',e:j<T.length?dsBt():null,d};else if(an('break'))r={t:'break',d};else if(an('continue'))r={t:'continue',d};else if(an('pass'))r={t:'pass',d};
  else if(an('import')){const m=ten();r={t:'import',m,a:an('as')?ten():m,d}}else if(la('from'))loi(d,'Phần tập này chỉ dùng kiểu import csv.');
  else{const e=dsBt();if(an('='))r={t:'gan',v:e,e:dsBt(),d};else if(x().k==='o'&&/^[-+*\/]=$/.test(x().v)){const o=x().v[0];j++;r={t:'gan',v:e,e:{t:'hai',o,a:e,b:bt(),d},d}}else r={t:'bt',e,d};if(r.t==='gan'&&!['ten','chi','tup'].includes(e.t))loi(d,'Bên trái dấu = phải là một cái tên.')}
  het();return r}
 function dsBt(){const d=x().d,a=bt();if(!la(','))return a;const r=[a];while(an(','))if(j<T.length&&!la('='))r.push(bt());return{t:'tup',r,d}}
 function bt(){const d=x().d;if(an('lambda')){const ps=[];while(!an(':')){ps.push({n:ten()});if(!la(':'))can(',')}return{t:'lam',ps,e:bt(),d}}const a=hoac();if(an('if')){const c=hoac();can('else');return{t:'ba',a,c,b:bt(),d}}return a}
 function hoac(){let a=va();while(la('or')){const d=x().d;j++;a={t:'or',a,b:va(),d}}return a}
 function va(){let a=ko();while(la('and')){const d=x().d;j++;a={t:'and',a,b:ko(),d}}return a}
 function ko(){const d=x().d;return an('not')?{t:'not',a:ko(),d}:ss()}
 function ss(){const d=x().d,a=cg(),r=[];for(;;){let o=null;if(x().k==='o'&&['==','!=','<','>','<=','>='].includes(x().v))o=T[j++].v;else if(an('in'))o='in';else if(la('not')&&T[j+1]&&T[j+1].v==='in'){j+=2;o='nin'}else if(an('is'))o=an('not')?'!=':'==';else break;r.push([o,cg()])}return r.length?{t:'ss',a,r,d}:a}
 function cg(){let a=nh();while(la('+')||la('-')){const d=x().d,o=T[j++].v;a={t:'hai',o,a,b:nh(),d}}return a}
 function nh(){let a=dau();while(['*','/','//','%'].some(la)){const d=x().d,o=T[j++].v;a={t:'hai',o,a,b:dau(),d}}return a}
 function dau(){const d=x().d;if(an('-'))return{t:'am',a:dau(),d};if(an('+'))return dau();const a=sau();if(an('**'))return{t:'hai',o:'**',a,b:dau(),d};return a}
 function sau(){let a=goc();for(;;){const d=x().d;if(an('.')){const t=x();if(t.k!=='w')loi(d,'Sau dấu chấm cần một cái tên.');j++;a={t:'tt',a,n:t.v,d}}else if(an('(')){const r=[],k={};while(!an(')')){if(j>=T.length)loi(d,'Thiếu dấu ) khi gọi hàm.');if(x().k==='w'&&T[j+1]&&T[j+1].v==='='&&T[j+1].k==='o'){const m=ten();j++;k[m]=bt()}else{let e=bt();if(la('for'))e=gom(e,d,'gen');r.push(e)}if(!la(')'))can(',','Giữa hai món trong ngoặc cần dấu phẩy.')}a={t:'goi',f:a,r,k,d}}
   else if(an('[')){let b=null;if(!la(':'))b=bt();if(an(':')){const c=la(']')?null:bt();can(']');a={t:'cat',a,b,c,d}}else{can(']','Thiếu dấu ].');a={t:'chi',a,i:b,d}}}else return a}}
 function gom(e,d){can('for');const v=[];do v.push(ten());while(an(','));can('in');const s=hoac();const c=an('if')?hoac():null;return{t:'gom',e,v,s,c,d}}
 function goc(){const t=x(),d=t.d||D;if(j>=T.length)loi(D,'Dòng này còn thiếu một món ở cuối.');j++;if(t.k==='n')return{t:'gt',v:t.v};if(t.k==='s'||t.k==='f'){let r=t.k==='f'?{t:'f',v:t.v,d}:{t:'gt',v:t.v};while(x().k==='s'||x().k==='f')loi(x().d,'Giữa hai chữ cần dấu + hoặc dấu phẩy.');return r}
  if(t.k==='w')return{t:'ten',n:t.v,d};if(t.v==='True')return{t:'gt',v:true};if(t.v==='False')return{t:'gt',v:false};if(t.v==='None')return{t:'gt',v:null};
  if(t.v==='('){if(an(')'))return{t:'tup',r:[],d};let e=bt();if(la('for'))e=gom(e,d);if(la(',')){const r=[e];while(an(','))if(!la(')'))r.push(bt());can(')');return{t:'tup',r,d}}can(')','Thiếu dấu ) để đóng ngoặc.');return e}
  if(t.v==='['){if(an(']'))return{t:'ds',r:[],d};const e=bt();if(la('for')){const m=gom(e,d);can(']');return m}const r=[e];while(an(','))if(!la(']'))r.push(bt());can(']','Giữa hai món trong danh sách cần dấu phẩy, và cuối cùng là dấu ].');return{t:'ds',r,d}}
  if(t.v==='{'){const r=[];while(!an('}')){const k=bt();can(':','Trong { } mỗi ô là tên : giá trị.');r.push([k,bt()]);if(!la('}'))can(',','Giữa hai ô cần dấu phẩy.')}return{t:'dict',r,d}}
  loi(d,`Máy không ngờ gặp "${t.v}" ở đây.`)}
 // --- chạy ---
 const so=v=>typeof v==='number'||v instanceof Fl||typeof v==='boolean',S=v=>v instanceof Fl?v.v:+v;
 const kieu=v=>v===null?'NoneType':typeof v==='boolean'?'bool':typeof v==='number'?'int':v instanceof Fl?'float':typeof v==='string'?'str':v instanceof Tup?'tuple':Array.isArray(v)?'list':v instanceof Map?'dict':'function';
 const TK={int:'số',float:'số lẻ',str:'chữ',list:'danh sách',dict:'từ điển',NoneType:'None (trống)',bool:'đúng/sai',tuple:'bộ',function:'hàm'};
 const fl=v=>{if(Number.isInteger(v)&&Math.abs(v)<1e16)return v+'.0';return String(v)};
 const str=v=>typeof v==='string'?v:rep(v);
 const rep=v=>v===null||v===undefined?'None':v===true?'True':v===false?'False':typeof v==='string'?(v.includes("'")&&!v.includes('"')?`"${v}"`:`'${v.replace(/\\/g,'\\\\').replace(/'/g,"\\'").replace(/\n/g,'\\n')}'`):v instanceof Fl?fl(v.v):typeof v==='number'?String(v):v instanceof Tup?'('+v.map(rep).join(', ')+(v.length===1?',':'')+')':Array.isArray(v)?'['+v.map(rep).join(', ')+']':v instanceof Map?'{'+[...v].map(([k,q])=>rep(k)+': '+rep(q)).join(', ')+'}':v.f?`<function ${v.f}>`:'<đồ vật>';
 const dung=v=>v instanceof Fl?v.v!==0:v instanceof Map?v.size>0:Array.isArray(v)?v.length>0:!!v;
 const bang=(a,b)=>so(a)&&so(b)?S(a)===S(b):Array.isArray(a)&&Array.isArray(b)?a.length===b.length&&a.every((q,i)=>bang(q,b[i])):a instanceof Map&&b instanceof Map?rep(a)===rep(b):a===b;
 const hon=(a,b,d)=>{if(so(a)&&so(b))return S(a)-S(b);if(typeof a==='string'&&typeof b==='string')return a<b?-1:a>b?1:0;if(Array.isArray(a)&&Array.isArray(b)){for(let i=0;i<Math.min(a.length,b.length);i++)if(!bang(a[i],b[i]))return hon(a[i],b[i],d);return a.length-b.length}loi(d,`Không so sánh lớn nhỏ giữa ${TK[kieu(a)]} và ${TK[kieu(b)]} được. Chữ đọc từ file thì đổi sang số bằng int().`)};
 const lap=(v,d)=>typeof v==='string'?[...v]:v instanceof Map?[...v.keys()]:Array.isArray(v)?v:v&&v.lap?v.lap():loi(d,`Vòng lặp cần một danh sách, nhưng đây là ${TK[kieu(v)]}.`);
 function hai(o,a,b,d){if(so(a)&&so(b)){const p=S(a),q=S(b),f=a instanceof Fl||b instanceof Fl;let r;if(o==='+')r=p+q;else if(o==='-')r=p-q;else if(o==='*')r=p*q;else if(o==='**')r=p**q;else{if(q===0)loi(d,'Không chia cho 0 được.');if(o==='/')return new Fl(p/q);if(o==='//')r=Math.floor(p/q);else r=p-q*Math.floor(p/q)}return f||!Number.isInteger(r)?new Fl(r):r}
  if(o==='+'){if(typeof a==='string'&&typeof b==='string'){if(a.length+b.length>1e6)loi(d,'Chữ dài quá rồi.');return a+b}if(Array.isArray(a)&&Array.isArray(b))return[...a,...b];loi(d,`Không cộng ${TK[kieu(a)]} với ${TK[kieu(b)]} được. Bạn đổi bằng str() hoặc int(), hoặc dùng f"...".`)}
  if(o==='*'){if(typeof a==='string'&&typeof b==='number')return a.repeat(Math.max(0,Math.min(b,10000)));if(Array.isArray(a)&&typeof b==='number')return Array.from({length:Math.max(0,Math.min(b,10000))},()=>a).flat()}
  loi(d,`Phép ${o} không dùng được với ${TK[kieu(a)]} và ${TK[kieu(b)]}.`)}
 const dinh=(v,f,d)=>{if(!f)return str(v);const m=/^([<>^]?)(\d*)(,?)(?:\.(\d+))?([dfs%]?)$/.exec(f);if(!m)loi(d,`Máy chưa hiểu cách viết ":${f}".`);let r;if(so(v)){let q=S(v)*(m[5]==='%'?100:1);r=m[4]!=null||m[5]==='f'||m[5]==='%'?q.toFixed(m[4]??6):str(v);if(m[3]){const[a,b]=r.split('.');r=a.replace(/\B(?=(\d{3})+$)/g,',')+(b?'.'+b:'')}if(m[5]==='%')r+='%'}else r=str(v);const w=+m[2]||0;return m[1]==='<'||(!m[1]&&!so(v))?r.padEnd(w):m[1]==='^'?r.padStart((w+r.length)>>1).padEnd(w):r.padStart(w)};
 const TEP={...(nap.tep||{})};
 const csvTach=s=>{const r=[];let h=[],o='',q=false;for(let i=0;i<s.length;i++){const c=s[i];if(q){if(c==='"'){if(s[i+1]==='"'){o+='"';i++}else q=false}else o+=c}else if(c==='"')q=true;else if(c===','){h.push(o);o=''}else if(c==='\n'){h.push(o.replace(/\r$/,''));r.push(h);h=[];o=''}else o+=c}if(o||h.length){h.push(o);r.push(h)}return r.filter(k=>k.length>1||k[0]!=='')};
 const csvGhep=h=>h.map(v=>{const s=v===null?'':str(v);return /[",\n]/.test(s)?`"${s.replace(/"/g,'""')}"`:s}).join(',')+'\r\n';
 const F=(f,ten)=>({f:ten,goi:f});
 const G=new Map(Object.entries({
  print:F((a,k)=>{const c=a.map(str).join(k.sep!=null?k.sep:' ')+(k.end!=null?k.end:'\n');dem+=c;const p=dem.split('\n');dem=p.pop();p.forEach(l=>log(l));return null},'print'),
  len:F((a,k,d)=>{const v=a[0];if(so(v)||v==null)loi(d,`len() đếm chữ hoặc danh sách, không đếm ${TK[kieu(v??null)]} được.`);return v instanceof Map?v.size:lap(v,d).length},'len'),
  int:F((a,k,d)=>{const v=a[0]??0;if(typeof v==='string'){if(!/^\s*[-+]?\d[\d_]*\s*$/.test(v))loi(d,`int() không đổi được chữ '${v}' thành số nguyên.`);return +v.replace(/_/g,'')}return Math.trunc(S(v))},'int'),
  float:F((a,k,d)=>{const v=+(typeof a[0]==='string'?a[0]:S(a[0]));if(Number.isNaN(v))loi(d,`float() không đổi được '${a[0]}' thành số.`);return new Fl(v)},'float'),
  str:F(a=>str(a[0]??''),'str'),bool:F(a=>dung(a[0]),'bool'),list:F((a,k,d)=>a.length?[...lap(a[0],d)]:[],'list'),dict:F(()=>new Map(),'dict'),type:F(a=>`<class '${kieu(a[0])}'>`,'type'),
  abs:F(a=>a[0]instanceof Fl?new Fl(Math.abs(a[0].v)):Math.abs(a[0]),'abs'),
  round:F(a=>{const v=S(a[0]),nd=a[1]||0;const p=10**nd,q=v*p,f=Math.floor(q),r=Math.abs(q-f-.5)<1e-9?(f%2===0?f:f+1):Math.round(q);return a.length>1?(a[0]instanceof Fl?new Fl(r/p):r/p):r},'round'),
  range:F((a,k,d)=>{a.forEach(v=>{if(typeof v!=='number')loi(d,'range() cần số nguyên.')});let[b,e,s]=a.length===1?[0,a[0],1]:[a[0],a[1],a[2]||1];const r=[];for(let i=b;s>0?i<e:i>e;i+=s){g();r.push(i);if(r.length>2e6)loi(d,'range() này dài quá.')}return r},'range'),
  sum:F((a,k,d)=>lap(a[0],d).reduce((p,q)=>hai('+',p,q,d),a[1]??0),'sum'),
  min:F((a,k,d)=>nhat(a,k,d,-1),'min'),max:F((a,k,d)=>nhat(a,k,d,1),'max'),
  sorted:F((a,k,d)=>xep([...lap(a[0],d)],k,d),'sorted'),enumerate:F((a,k,d)=>lap(a[0],d).map((v,i)=>Tup.of(i+(a[1]??k.start??0),v)),'enumerate'),
  input:F((a,k,d)=>loi(d,'Phần tập này không hỏi được bằng input(). Bạn đặt sẵn giá trị vào biến nhé.'),'input'),
  open:F((a,k,d)=>{const t=a[0],m=a[1]??k.mode??'r';if(m[0]==='r'&&!Object.hasOwn(TEP,t))loi(d,`Không thấy file '${t}'. Các file đang có: ${Object.keys(TEP).join(', ')||'chưa có file nào'}.`);if(m[0]==='w')TEP[t]='';else if(m[0]==='a')TEP[t]=TEP[t]||'';return{tep:t,m,lap:()=>TEP[t].split(/(?<=\n)/)}},'open')}));
 const goiHam=(f,a,d,k={})=>f.goi(a,k,d);
 const nhat=(a,k,d,h)=>{const v=a.length===1?lap(a[0],d):a;if(!v.length)loi(d,'Danh sách đang trống nên không tìm được số lớn nhất hay nhỏ nhất.');const m=q=>k.key?goiHam(k.key,[q],d):q;return v.reduce((p,q)=>hon(m(q),m(p),d)*h>0?q:p)};
 const xep=(v,k,d)=>{const m=q=>k.key?goiHam(k.key,[q],d):q;v.sort((p,q)=>hon(m(p),m(q),d));if(k.reverse&&dung(k.reverse)){const r=v.slice().sort((p,q)=>hon(m(q),m(p),d));v.splice(0,v.length,...r)}return v};
 const CSV={DictReader:F((a,k,d)=>{if(!a[0]||!a[0].tep)loi(d,'csv.DictReader cần file đã mở bằng open().');const[h,...r]=csvTach(TEP[a[0].tep]);const ds=r.map(v=>new Map(h.map((c,i)=>[c,v[i]??null])));return{lap:()=>ds,fieldnames:h}}),reader:F(a=>{const r=csvTach(TEP[a[0].tep]);return{lap:()=>r}}),
  writer:F((a,k,d)=>{const f=a[0];if(!f||!f.tep||f.m[0]==='r')loi(d,"Muốn ghi thì mở file với chữ 'w': open('ten.csv', 'w', newline='').");return{pt:{writerow:b=>{TEP[f.tep]+=csvGhep(lap(b[0],d));return null},writerows:b=>{lap(b[0],d).forEach(r=>TEP[f.tep]+=csvGhep(lap(r,d)));return null}}}})};
 function pt(o,n2,d){const C={
   str:{upper:()=>o.toUpperCase(),lower:()=>o.toLowerCase(),strip:()=>o.trim(),title:()=>o.replace(/[\wÀ-ỹ]+/g,w=>w[0].toUpperCase()+w.slice(1).toLowerCase()),split:a=>a[0]==null?o.trim().split(/\s+/).filter(Boolean):o.split(a[0]),replace:a=>o.split(a[0]).join(a[1]),startswith:a=>o.startsWith(a[0]),endswith:a=>o.endsWith(a[0]),join:a=>lap(a[0],d).map(v=>typeof v==='string'?v:loi(d,'join() chỉ ghép được các chữ.')).join(o),count:a=>o.split(a[0]).length-1,find:a=>o.indexOf(a[0]),isdigit:()=>/^\d+$/.test(o)},
   list:{append:a=>{o.push(a[0]);return null},pop:a=>{if(!o.length)loi(d,'Danh sách đang trống nên không lấy ra được.');return o.splice(a.length?a[0]:-1,1)[0]},remove:a=>{const i=o.findIndex(q=>bang(q,a[0]));if(i<0)loi(d,'Danh sách không có món cần bỏ.');o.splice(i,1);return null},sort:(a,k)=>{xep(o,k,d);return null},insert:a=>{o.splice(a[0],0,a[1]);return null},count:a=>o.filter(q=>bang(q,a[0])).length,index:a=>o.findIndex(q=>bang(q,a[0])),extend:a=>{o.push(...lap(a[0],d));return null},reverse:()=>{o.reverse();return null}},
   dict:{get:a=>o.has(a[0])?o.get(a[0]):a[1]??null,keys:()=>[...o.keys()],values:()=>[...o.values()],items:()=>[...o].map(e=>Tup.of(...e)),pop:a=>{const v=o.get(a[0]);o.delete(a[0]);return v??null}}}[kieu(o)];
  if(o&&o.pt&&o.pt[n2])return F(o.pt[n2]);if(o&&o.tep){if(n2==='write')return F(a=>{TEP[o.tep]+=str(a[0]);return a[0].length});if(n2==='read')return F(()=>TEP[o.tep]);if(n2==='readlines')return F(()=>TEP[o.tep].split(/(?<=\n)/));if(n2==='close')return F(()=>null)}
  if(o===CSV&&CSV[n2])return CSV[n2];if(C&&Object.hasOwn(C,n2))return F((a,k)=>C[n2](a,k),n2);loi(d,`${o===CSV?'csv':'Món '+(TK[kieu(o)]||'này')} không có "${n2}". Bạn xem lại chính tả nhé.`)}
 const chiSo=(o,i,d)=>{if(typeof i!=='number')loi(d,'Vị trí trong danh sách phải là số nguyên.');const k=i<0?i+o.length:i;if(k<0||k>=o.length)loi(d,`Danh sách có ${o.length} món, đếm từ 0, nên không có vị trí ${i}.`);return k};
 let lopG=0,dem='';
 function E(e,m){g();const d=e.d||D;switch(e.t){case'gt':return e.v;case'ten':{for(let k=m;k;k=k.cha)if(k.v.has(e.n))return k.v.get(e.n);loi(d,`Máy chưa biết "${e.n}" là gì. Bạn xem lại chính tả, hoặc tạo nó trước khi dùng.`)}
  case'f':return e.v.replace(/\{\{|\}\}|\{([^{}]*)\}/g,(q,b)=>{if(q==='{{')return'{';if(q==='}}')return'}';let c=-1,s=0,nh='';for(let i=0;i<b.length;i++){const h=b[i];if(nh){if(h===nh)nh='';continue}if(h==='"'||h==="'")nh=h;else if('([{'.includes(h))s++;else if(')]}'.includes(h))s--;else if(h===':'&&!s){c=i;break}}return dinh(E(phu(c<0?b:b.slice(0,c),d),m),c<0?'':b.slice(c+1),d)});
  case'ds':return e.r.map(q=>E(q,m));case'tup':return Tup.from(e.r.map(q=>E(q,m)));case'dict':return new Map(e.r.map(([k,v])=>[E(k,m),E(v,m)]));
  case'or':{const a=E(e.a,m);return dung(a)?a:E(e.b,m)}case'and':{const a=E(e.a,m);return dung(a)?E(e.b,m):a}case'not':return!dung(E(e.a,m));case'ba':return dung(E(e.c,m))?E(e.a,m):E(e.b,m);
  case'am':{const a=E(e.a,m);return a instanceof Fl?new Fl(-a.v):-a}case'hai':return hai(e.o,E(e.a,m),E(e.b,m),d);
  case'ss':{let a=E(e.a,m);for(const[o,q]of e.r){const b=E(q,m);let r;if(o==='==')r=bang(a,b);else if(o==='!=')r=!bang(a,b);else if(o==='in'||o==='nin'){r=typeof b==='string'?b.includes(a):b instanceof Map?b.has(a):lap(b,d).some(k=>bang(k,a));if(o==='nin')r=!r}else{const k=hon(a,b,d);r=o==='<'?k<0:o==='>'?k>0:o==='<='?k<=0:k>=0}if(!r)return false;a=b}return true}
  case'chi':{const o=E(e.a,m),i=E(e.i,m);if(o instanceof Map){if(!o.has(i))loi(d,`Không có ô nào tên ${rep(i)}. Các ô đang có: ${[...o.keys()].map(rep).join(', ')}.`);return o.get(i)}if(Array.isArray(o)||typeof o==='string')return o[chiSo(o,i,d)];loi(d,'Món này không lấy bằng [ ] được.')}
  case'cat':{const o=E(e.a,m),b=e.b?E(e.b,m):undefined,c=e.c?E(e.c,m):undefined;return o.slice(b,c)}case'tt':{const o=E(e.a,m);if(e.n==='fieldnames'&&o.fieldnames)return o.fieldnames;return pt(o,e.n,d)}
  case'goi':{const f=E(e.f,m);if(!f||!f.goi)loi(d,'Món này không phải hàm nên không gọi bằng ( ) được.');const a=e.r.map(q=>E(q,m)),k={};for(const q in e.k)k[q]=E(e.k[q],m);if(++lopG>300)loi(d,'Hàm tự gọi lại chính nó mãi không dừng.');try{return f.goi(a,k,d)}finally{lopG--}}
  case'gom':{const r=[],k={v:new Map(),cha:m};for(const v of lap(E(e.s,m),d)){tao(e.v,v,k,d);if(!e.c||dung(E(e.c,k)))r.push(E(e.e,k))}return r}case'lam':return ham('lambda',e.ps,null,e.e,m)}}
 const phu=(s,d)=>{const cu=[T,j,D];T=[];let p=0;while(p<s.length){let q;const r=s.slice(p);if(q=/^\s+/.exec(r));else if(q=/^("[^"]*"|'[^']*')/.exec(r))T.push({k:'s',v:q[0].slice(1,-1),d});else if(q=/^\d+(\.\d+)?/.exec(r))T.push({k:'n',v:q[1]?new Fl(+q[0]):+q[0],d});else if(q=/^[A-Za-z_À-ỹ][\wÀ-ỹ]*/.exec(r))T.push({k:KH.has(q[0])?'k':'w',v:q[0],d});else if(q=/^(\*\*|\/\/|==|!=|<=|>=|[-+*\/%()[\],:.<>])/.exec(r))T.push({k:'o',v:q[0],d});else loi(d,'Trong { } của f"..." có ký tự lạ.');p+=q[0].length}j=0;if(!T.length)loi(d,'Trong { } của f"..." đang trống.');const e=bt();[T,j,D]=cu;return e};
 function tao(vs,v,k,d){if(vs.length===1)k.v.set(vs[0],v);else{const a=lap(v,d);if(a.length!==vs.length)loi(d,`Có ${a.length} giá trị nhưng lại đặt ${vs.length} tên.`);vs.forEach((q,i)=>k.v.set(q,a[i]))}}
 function ham(f,ps,b,e,m){return F((a,k,d)=>{const h={v:new Map(),cha:m};if(a.length>ps.length)loi(d,`Hàm ${f} nhận ${ps.length} nguyên liệu, bạn đang đưa ${a.length}.`);ps.forEach((p,i)=>{if(i<a.length)h.v.set(p.n,a[i]);else if(p.n in k)h.v.set(p.n,k[p.n]);else if(p.m)h.v.set(p.n,E(p.m,m));else loi(d,`Hàm ${f} còn thiếu nguyên liệu "${p.n}".`)});if(e)return E(e,h);const r=C(b,h);return r instanceof Tra?r.v:null},f)}
 function gan(v,x2,m,d){if(v.t==='ten')m.v.set(v.n,x2);else if(v.t==='tup'){const a=lap(x2,d);if(a.length!==v.r.length)loi(d,`Có ${a.length} giá trị nhưng lại đặt ${v.r.length} tên.`);v.r.forEach((q,i)=>gan(q,a[i],m,d))}else{const o=E(v.a,m),i=E(v.i,m);if(o instanceof Map)o.set(i,x2);else o[chiSo(o,i,d)]=x2}}
 function C(b,m){for(const l of b){g();D=l.d;let r;switch(l.t){case'bt':E(l.e,m);break;case'gan':gan(l.v,E(l.e,m),m,l.d);break;case'if':{let xg=false;for(const[e,k]of l.c)if(dung(E(e,m))){r=C(k,m);xg=true;break}if(!xg&&l.k)r=C(l.k,m);if(r)return r;break}
   case'while':while(g(),dung(E(l.e,m))){r=C(l.b,m);if(r===NGAT)break;if(r instanceof Tra)return r}break;case'for':for(const v of lap(E(l.e,m),l.d)){g();tao(l.v,v,m,l.d);r=C(l.b,m);if(r===NGAT)break;if(r instanceof Tra)return r}break;
   case'def':m.v.set(l.f,ham(l.f,l.ps,l.b,null,m));break;case'return':return new Tra(l.e?E(l.e,m):null);case'break':return NGAT;case'continue':return TIEP;case'pass':break;case'import':if(l.m!=='csv')loi(l.d,`Phần tập này chỉ có sẵn bộ csv, chưa có "${l.m}".`);m.v.set(l.a,CSV);break;case'with':m.v.set(l.v,E(l.e,m));r=C(l.b,m);if(r)return r;break}}}
 const goc0={v:new Map(),cha:{v:G}};if(dong.length&&dong[0].lui)loi(dong[0].d,'Dòng đầu tiên không được thụt vào.');const cay=khoi(0);C(cay,goc0);if(dem)log(dem);
 const js=v=>v instanceof Fl?v.v:v instanceof Map?Object.fromEntries([...v].map(([k,q])=>[k,js(q)])):Array.isArray(v)?[...v].map(js):v;
 return{bien:Object.fromEntries([...goc0.v].filter(([,v])=>!v||!v.goi).map(([k,v])=>[k,js(v)])),goi:(f,...a)=>{const h=goc0.v.get(f);return h&&h.goi?js(h.goi(a.map(v=>v),{},0)):undefined},tep:TEP}};
