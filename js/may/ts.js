// TypeScript và React giả lập nhỏ. TypeScript: kiểm tra kiểu cơ bản rồi bỏ phần kiểu. React: đổi thẻ JSX thành lời gọi hàm.
VTC.may.ts=function(src,jsx){
 const dongCua=p=>src.slice(0,p).split('\n').length,loi=(p,chu)=>{throw{dong:dongCua(p),chu}};
 try{return jsx?{js:doiJsx()}:{js:kiem()}}catch(e){if(e&&e.chu)return{loi:e,js:''};throw e}
 function doiJsx(){let i=0;
  const chuoi=()=>{const q=src[i];let j=i+1;while(j<src.length&&src[j]!==q){if(src[j]==='\\')j++;j++}const r=src.slice(i,j+1);i=j+1;return r};
  function ma(dung){let r='',sau=0;while(i<src.length){const c=src[i];if(c==='/'&&src[i+1]==='/'){const e=src.indexOf('\n',i),j=e<0?src.length:e;r+=src.slice(i,j);i=j;continue}if(c==='/'&&src[i+1]==='*'){const e=src.indexOf('*/',i),j=e<0?src.length:e+2;r+=src.slice(i,j);i=j;continue}
    if(c==='"'||c==="'"||c==='`'){r+=chuoi();continue}
    if(c==='<'&&/[A-Za-z>]/.test(src[i+1]||'')&&/(^|[(,=?:&|{}[;>\n]|\breturn)\s*$/.test(r)){r+=the();continue}
    if(c==='{')sau++;if(c==='}'){if(dung&&!sau)return r;sau--}r+=c;i++}
   if(dung)loi(src.length-1,'Có dấu { trong thẻ mở ra mà chưa có } để đóng lại.');return r}
  function the(){const d0=i;i++;const nl=()=>{let n='';while(/\s/.test(src[i]||'')){if(src[i]==='\n')n+='\n';i++}return n};
   let t='';while(/[\w.$-]/.test(src[i]||''))t+=src[i++];let r=t===''?'React.createElement(React.Fragment,{':'React.createElement('+(/^[a-z]/.test(t)?JSON.stringify(t):t)+',{';r+=nl();
   while(src[i]!=='>'&&src.slice(i,i+2)!=='/>'){if(i>=src.length)loi(d0,`Thẻ <${t} thiếu dấu > ở cuối.`);if(src[i]==='{'){i++;r+=ma(true)+',';i++;r+=nl();continue}
    let k='';while(/[\w-]/.test(src[i]||''))k+=src[i++];if(!k)loi(i,`Có ký tự "${src[i]}" lạ trong thẻ <${t}>.`);if(k==='class')loi(i,'Trong React, thuộc tính class được viết là className.');if(k==='onclick')loi(i,'Trong React, bạn viết onClick với chữ C hoa.');r+=JSON.stringify(k)+':';r+=nl();
    if(src[i]==='='){i++;r+=nl();if(src[i]==='{'){i++;r+='('+ma(true)+')';i++}else if(src[i]==='"'||src[i]==="'"){r+=chuoi().replace(/\n/g,' ')}else loi(i,`Giá trị của ${k} cần nằm trong dấu nháy " hoặc dấu ngoặc { }.`)}else r+='true';r+=',';r+=nl()}
   r+='}';if(src[i]==='/'){i+=2;return r+')'}i++;
   for(;;){if(i>=src.length)loi(d0,`Thẻ <${t}> mở ra mà chưa có </${t}> để đóng lại.`);
    if(src[i]==='<'&&src[i+1]==='/'){const p=i;i+=2;let k='';while(src[i]!=='>'&&i<src.length)k+=src[i++];i++;if(k.trim()!==t)loi(p,`Đang mở <${t}> nên cần đóng bằng </${t}>, không phải </${k.trim()}>.`);return r+')'}
    if(src[i]==='<'){r+=','+the();continue}if(src[i]==='{'){i++;const x=ma(true);i++;r+=x.replace(/\/\*[\s\S]*?\*\//g,'').trim()?',('+x+')':x.replace(/[^\n]/g,'');continue}
    let c='';while(i<src.length&&src[i]!=='<'&&src[i]!=='{')c+=src[i++];const n=(c.match(/\n/g)||[]).length;const s=c.includes('\n')?c.split('\n').map((l,j,a)=>{if(j)l=l.trimStart();if(j<a.length-1)l=l.trimEnd();return l}).filter(Boolean).join(' '):c;if(s)r+=','+JSON.stringify(s.replace(/&nbsp;/g,'\u00a0').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&'));r+='\n'.repeat(n)}}
  return ma(false).replace(/^[ \t]*import\b[^\n]*$/gm,'').replace(/\bexport\s+default\s+(?=function)/g,'').replace(/^[ \t]*export\s+default\s+\w+;?/gm,'')+'\n;if(typeof App==="function")__veReact(App);else throw new Error("App is not defined")'}
 function kiem(){
  const K=[],re=/\s+|\/\/[^\n]*|\/\*[\s\S]*?\*\/|("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|`(?:\\.|[^`\\])*`)|(\d[\d_]*(?:\.\d+)?)|([A-Za-z_$][\w$]*)|(=>|\?\?|\?\.|===|!==|==|!=|<=|>=|&&|\|\||\+\+|--|\+=|-=|\*=|\/=|\.\.\.|[{}()[\];,.<>=+\-*\/%!?:|&])|([\s\S])/g;let m;
  while(m=re.exec(src)){if(m[5])loi(m.index,/["'`]/.test(m[5])?'Chữ chưa được đóng dấu nháy.':`Có ký tự lạ ${m[5]} ở đây.`);const k=m[1]?'s':m[2]?'n':m[3]?'w':m[4]?'o':0;if(k)K.push({k,v:m[0],p:m.index,e:re.lastIndex})}
  let i=0;const bo=[],KIEU={},SO={number:'number (số)',string:'string (chữ)',boolean:'boolean (đúng/sai)'};
  const x=()=>K[i]||{k:'',v:'',p:src.length-1,e:src.length},la=v=>x().v===v&&x().k!=='s',an=v=>la(v)&&(i++,true),can=(v,q)=>{if(!an(v))loi(x().p,q||`Chỗ này cần dấu ${v}.`)};
  const boTu=(a)=>bo.push([K[a].p,K[i-1].e]);
  const goc=t=>{if(typeof t==='string'&&KIEU[t])return goc(KIEU[t]);return t};
  const ten=t=>{if(typeof t==='string')return SO[t]||t;if(t.lit!=null)return t.lit;if(t.uni)return t.uni.map(ten).join(' | ');if(t.arr)return'danh sách '+ten(t.arr);if(t.fn)return'hàm';return t.ten||'đồ vật { }'};
  const rong=t=>{t=goc(t);return t&&t.lit!=null?(/^["']/.test(t.lit)?'string':/^\d/.test(t.lit)?'number':'boolean'):t&&t.uni&&t.uni.every(u=>goc(u).lit!=null)?rong(t.uni[0]):t};
  const vua=(a,b)=>{a=goc(a);b=goc(b);if(a==null||b==null||a==='any'||b==='any'||a===b)return true;if(a.uni)return a.uni.every(u=>vua(u,b));if(b.uni)return b.uni.some(u=>vua(a,u));if(b.lit!=null)return a.lit!=null&&a.lit.replace(/^['"]|['"]$/g,'')===b.lit.replace(/^['"]|['"]$/g,'');if(a.lit!=null)return rong(a)===b;if(typeof b==='string'||typeof a==='string')return false;if(a.arr&&b.arr)return vua(a.arr,b.arr);if(a.fn&&b.fn)return true;if(b.obj&&a.obj)return!thieu(a,b);return false};
  const thieu=(a,b)=>{for(const k in b.obj){if(!(k in a.obj)){if(!b.obj[k].opt)return`${b.ten?`"${b.ten}"`:'Đồ vật này'} cần có "${k}" mà bạn chưa ghi.`}else if(!vua(a.obj[k].t,b.obj[k].t))return`"${k}" cần là ${ten(b.obj[k].t)}, nhưng bạn đang đưa ${ten(rong(a.obj[k].t))}.`}if(a.moi)for(const k in a.obj)if(!(k in b.obj))return`"${b.ten||'Kiểu này'}" không có ô nào tên "${k}".`;return''};
  const dua=(a,b,p,cho)=>{if(vua(a,b)){const A=goc(a),Bb=goc(b);if(A&&A.obj&&Bb&&Bb.obj){const t=thieu(A,Bb);if(t)loi(p,t)}return}const A=goc(a),Bb=goc(b);if(A.obj&&Bb.obj)loi(p,thieu(A,Bb));if(A.arr&&Bb.arr&&goc(A.arr).obj&&goc(Bb.arr).obj)loi(p,thieu(goc(A.arr),goc(Bb.arr)));loi(p,`${cho} chỉ nhận ${ten(b)}, nhưng bạn đang đưa ${ten(typeof Bb==='string'||!Bb.uni?rong(a):a)}.`)};
  function kieu(){an('|');let r=[k1()];while(an('|'))r.push(k1());return r.length>1?{uni:r}:r[0]}
  function k1(){let t;const a=x();if(an('{')){t={obj:cacO()}}else if(an('(')){let j=i,s=1;while(j<K.length&&s){if(K[j].v==='(')s++;if(K[j].v===')')s--;j++}if(K[j]&&K[j].v==='=>'){i=j+1;t={fn:{ps:null,r:kieu()}}}else{t=kieu();can(')')}}else if(a.k==='s'||a.k==='n'||a.v==='true'||a.v==='false'){i++;t={lit:a.v}}else if(a.k==='w'){i++;t=a.v;if(!['number','string','boolean','any','void','null','undefined','unknown'].includes(t)&&!KIEU[t]&&t!=='Array')loi(a.p,`Máy không biết kiểu "${t}". Các kiểu hay dùng là number, string, boolean.`);if(t==='Array'){can('<');t={arr:kieu()};can('>')}}else loi(a.p,'Sau dấu hai chấm cần tên kiểu, ví dụ number.');while(la('[')&&K[i+1]&&K[i+1].v===']'){i+=2;t={arr:t}}return t}
  function cacO(){const o={};while(!an('}')){const k=x();if(!k.v)loi(k.p,'Thiếu dấu } để đóng lại.');i++;const opt=an('?');can(':',`Sau "${k.v}" cần dấu hai chấm rồi tới kiểu.`);o[k.v.replace(/^["']|["']$/g,'')]={t:kieu(),opt};an(';')||an(',')}return o}
  const vung=[{console:'any',document:'any',Math:'any',JSON:'any',String:{fn:{ps:null,r:'string'}},Number:{fn:{ps:null,r:'number'}},undefined:'any',null:'any',window:'any'}];
  const tim=n=>{for(let j=vung.length-1;j>=0;j--)if(Object.hasOwn(vung[j],n))return vung[j][n];return undefined};
  const hop={};let traVe=null;
  function thamSo(){const ps=[];while(!an(')')){const n=x();if(n.k!=='w')loi(n.p,'Chỗ này cần tên nguyên liệu (tham số).');i++;const a=i,opt=an('?');let t='any';if(la(':')){i++;t=kieu()}if(i>a)boTu(a);if(an('='))gan();ps.push({n:n.v,t,opt});if(!la(')'))can(',')}return ps}
  function than(ps,r){vung.push(Object.fromEntries(ps.map(p=>[p.n,p.opt?{uni:[p.t,'undefined']}:p.t])));const cu=traVe;traVe={r,ds:[]};khoi();const d=traVe.ds;traVe=cu;vung.pop();return r||(d.length?rong(d[0]):'void')}
  function khoi(){can('{');vung.push({});while(!an('}')){if(i>=K.length)loi(src.length-1,'Có dấu { mở ra mà chưa có } để đóng lại.');lenh()}vung.pop()}
  function lenh(){const t=x();if(an(';'))return;if(t.k==='w'){
    if(t.v==='interface'||(t.v==='type'&&K[i+1]&&K[i+1].k==='w')){const a=i;i++;const n=x().v;i++;KIEU[n]='any';if(t.v==='interface'){can('{');KIEU[n]={obj:cacO(),ten:n}}else{can('=');const k=kieu();KIEU[n]=k&&k.obj?{...k,ten:n}:k;an(';')}boTu(a);return}
    if(t.v==='let'||t.v==='const'||t.v==='var'){i++;do{const n=x();i++;let k=null;if(la(':')){const a=i;i++;k=kieu();boTu(a)}let g='any';const v=x();if(an('=')){const p=x().p;g=gan();if(k)dua(g,k,p,`Hộp "${n.v}"`)}vung[vung.length-1][n.v]=k||(t.v==='const'?g:rong(g));hop[n.v]=k||rong(g)}while(an(','));an(';');return}
    if(t.v==='function'){i++;const n=x().v;i++;can('(');const ps=thamSo();let r=null;if(la(':')){const a=i;i++;r=kieu();boTu(a)}const f={fn:{ps,r:r||'any'}};vung[vung.length-1][n]=f;f.fn.r=than(ps,r);if(r&&r!=='void'&&r!=='any'&&!f.co&&!/return/.test(src.slice(t.p,K[i-1].e)))loi(t.p,`Hàm "${n}" hứa trả về ${ten(r)} nhưng chưa có return.`);return}
    if(t.v==='return'){i++;if(la(';')||la('}')){an(';');return}const p=x().p,g=gan();if(traVe){traVe.ds.push(g);if(traVe.r)dua(g,traVe.r,p,'Món hàm trả về')}an(';');return}
    if(t.v==='if'||t.v==='while'){i++;can('(');gan();can(')');la('{')?khoi():lenh();if(an('else'))la('{')?khoi():lenh();return}
    if(t.v==='for'){i++;can('(');vung.push({});if(['const','let','var'].includes(x().v)&&K[i+2]&&K[i+2].v==='of'){i++;const n=x().v;i+=2;const d=goc(gan());vung[vung.length-1][n]=d&&d.arr?d.arr:'any'}else{if(!la(';'))lenh();else i++;if(!la(';'))gan();can(';');if(!la(')'))gan()}can(')');la('{')?khoi():lenh();vung.pop();return}}
   if(la('{'))return khoi();gan();an(';')}
  function gan(){const a=i,p=x().p;
   // hàm mũi tên
   if((la('(')||(x().k==='w'&&K[i+1]&&K[i+1].v==='=>'))&&x().k!=='s'){let ok=!la('(');if(!ok){let j=i+1,s=1;while(j<K.length&&s){if(K[j].v==='(')s++;if(K[j].v===')')s--;j++}ok=K[j]&&(K[j].v==='=>'||(K[j].v===':'&&K.slice(j,j+8).some(k=>k.v==='=>')&&K[a-1]&&K[a-1].v!=='?'))}
    if(ok){let ps,r=null;if(an('('))ps=thamSo();else{ps=[{n:x().v,t:gan.goiY||'any'}];i++}if(la(':')){const b=i;i++;r=kieu();boTu(b)}can('=>');if(la('{'))return{fn:{ps,r:than(ps,r)}};vung.push(Object.fromEntries(ps.map(q=>[q.n,q.t])));const p2=x().p,g=gan();vung.pop();if(r)dua(g,r,p2,'Món hàm trả về');return{fn:{ps,r:r||rong(g)}}}}
   const g=ba();const o=x().v;if(x().k==='o'&&['=','+=','-=','*=','/='].includes(o)){i++;const q=x().p,h=gan();if(o==='=')dua(h,rong(g)===g||goc(g).uni?g:rong(g),q,K[a].k==='w'&&K[a+1]&&K[a+1].v==='='?`Hộp "${K[a].v}"`:'Chỗ này');return h}return g}
  function ba(){const c=ha(0);if(an('?')){const a=gan();can(':');const b=gan();return vua(a,b)&&vua(b,a)?a:{uni:[a,b]}}return c}
  const UT={'??':1,'||':1,'&&':2,'===':3,'!==':3,'==':3,'!=':3,'<':4,'>':4,'<=':4,'>=':4,'+':5,'-':5,'*':6,'/':6,'%':6};
  function ha(m){let a=mot();for(;;){const t=x(),u=t.k==='o'&&UT[t.v];if(!u||u<=m)return a;i++;const b=ha(u);if(u===6||t.v==='-'){for(const k of[a,b])if(rong(k)==='string')loi(t.p,`Phép ${t.v} chỉ dành cho số, mà ở đây có chữ.`);a='number'}else if(t.v==='+'){const p=rong(a),q=rong(b);a=p==='string'||q==='string'?'string':p==='number'&&q==='number'?'number':'any'}else if(u===3){const p=goc(a),q=goc(b);if(!vua(a,b)&&!vua(b,a)&&!vua(rong(a),b)&&!(p&&p.uni&&q&&q.lit!=null&&vua(b,a))&&p!=='any'&&q!=='any'&&(typeof rong(a)==='string')&&(typeof rong(b)==='string'))loi(t.p,`Hai bên không bao giờ bằng nhau: ${ten(a)} và ${ten(b)}.`);a='boolean'}else if(u===4)a='boolean';else a=vua(b,a)?a:{uni:[a,b]}}}
  function mot(){if(an('!')){mot();return'boolean'}if(an('-')||an('+')){mot();return'number'}if(an('++')||an('--')){mot();return'number'}if(la('typeof')){i++;mot();return'string'}if(la('await')){i++;mot();return'any'}if(la('new')){i++;hauTo(goc1());return'any'}return hauTo(goc1())}
  function goc1(){const t=x();i++;if(t.k==='s')return t.v[0]==='`'?'string':{lit:t.v};if(t.k==='n')return{lit:t.v};if(t.v==='true'||t.v==='false')return{lit:t.v};if(t.v==='('){const g=gan();can(')','Thiếu dấu ) để đóng ngoặc.');return g}
   if(t.v==='['){let r=null;while(!an(']')){if(i>=K.length)loi(t.p,'Danh sách thiếu dấu ] ở cuối.');an('...');const g=gan();const q=goc(g).obj?g:rong(g);r=r==null?q:vua(q,r)?r:{uni:[...(r.uni||[r]),q]};if(!la(']'))can(',','Giữa hai món trong danh sách cần dấu phẩy.')}return{arr:r||'any'}}
   if(t.v==='{'){const o={};while(!an('}')){if(i>=K.length)loi(t.p,'Đồ vật thiếu dấu } ở cuối.');if(an('...')){const g=goc(gan());if(g.obj)Object.assign(o,g.obj);continue}const k=x();i++;const n=k.v.replace(/^["']|["']$/g,'');if(an(':'))o[n]={t:gan()};else o[n]={t:tim(n)??'any'};if(!la('}'))can(',','Giữa hai ô trong { } cần dấu phẩy.')}return{obj:o,moi:true}}
   if(t.k==='w'){const g=tim(t.v);if(g===undefined)loi(t.p,`Máy chưa biết "${t.v}" là gì. Bạn xem lại chính tả nhé.`);return g}
   loi(t.p,t.v?`Máy không ngờ gặp ${t.v} ở đây.`:'Code dừng hơi sớm.')}
  function hauTo(g){for(;;){const t=x();if(an('.')||an('?.')){const n=x();i++;const o=goc(g);
     if(o&&o.obj){if(!o.obj[n.v])loi(n.p,`${o.ten?`"${o.ten}"`:'Đồ vật này'} không có ô nào tên "${n.v}".`);const c=o.obj[n.v];g=c.opt?{uni:[c.t,'undefined']}:c.t}
     else if(o&&o.arr)g=n.v==='length'?'number':n.v==='push'?{fn:{ps:[{t:o.arr,n:'món thêm vào'}],r:'number'}}:['filter','slice'].includes(n.v)?{fn:{ps:null,r:o,cua:o.arr}}:n.v==='map'?{fn:{ps:null,r:'any',cua:o.arr}}:n.v==='forEach'?{fn:{ps:null,r:'void',cua:o.arr}}:n.v==='join'?{fn:{ps:null,r:'string'}}:n.v==='includes'?{fn:{ps:null,r:'boolean'}}:{fn:{ps:null,r:'any',cua:o.arr}};
     else if(rong(g)==='string')g=n.v==='length'?'number':['toUpperCase','toLowerCase','trim','slice','replace','padStart'].includes(n.v)?{fn:{ps:null,r:'string'}}:['includes','startsWith','endsWith'].includes(n.v)?{fn:{ps:null,r:'boolean'}}:loi(n.p,`Chữ (string) không có "${n.v}".`);
     else if(rong(g)==='number')g=['toFixed','toLocaleString','toString'].includes(n.v)?{fn:{ps:null,r:'string'}}:loi(n.p,`Số (number) không có "${n.v}".`);else g='any'}
    else if(la('(')){const p0=x().p;i++;const f=goc(g),as=[];gan.goiY=f&&f.fn&&f.fn.cua;while(!an(')')){if(i>=K.length)loi(p0,'Thiếu dấu ) khi gọi hàm.');const p=x().p;as.push([gan(),p]);if(!la(')'))can(',','Giữa hai nguyên liệu cần dấu phẩy.')}gan.goiY=null;
     if(f&&f.fn){const ps=f.fn.ps;if(ps){const it=ps.filter(q=>!q.opt).length;if(as.length<it)loi(p0,`Hàm này cần ${it} nguyên liệu, bạn mới đưa ${as.length}.`);if(as.length>ps.length)loi(p0,`Hàm này chỉ nhận ${ps.length} nguyên liệu, bạn đang đưa ${as.length}.`);as.forEach(([a,p],j)=>dua(a,ps[j].t,p,`"${ps[j].n}"`))}g=f.fn.r}else if(f!=='any'&&f!=null)loi(p0,'Món này không phải hàm nên không gọi bằng ( ) được.');else g='any'}
    else if(la('[')){i++;gan();can(']');const o=goc(g);g=o&&o.arr?o.arr:'any'}else if(la('++')||la('--')){i++;g='number'}else if(la('!')&&K[i-1].e===x().p){const a=i;i++;boTu(a)}else return g}}
  while(i<K.length)lenh();
  let r=src;for(const[a,b]of bo.sort((p,q)=>q[0]-p[0]))r=r.slice(0,a)+r.slice(a,b).replace(/[^\n]/g,' ')+r.slice(b);
  return r+'\n;window.__kieu='+JSON.stringify(hop,(k,v)=>k==='fn'?'ham':v)}
};
VTC.may.reactNho=function(){
 const kho={};let duong='',so=0,App=null,cho=false;
 window.useState=dau=>{const k=duong+'#'+so++;if(!(k in kho))kho[k]=typeof dau==='function'?dau():dau;return[kho[k],v=>{const m=typeof v==='function'?v(kho[k]):v;if(Object.is(m,kho[k]))return;kho[k]=m;if(!cho){cho=true;Promise.resolve().then(()=>{cho=false;ve()})}}]};
 const h=(t,p,...c)=>({t,p:{...(p||{}),...(c.length?{children:c.length===1?c[0]:c}:{})}});
 const F=p=>p.children;window.React={createElement:h,Fragment:F,useState:window.useState};
 function dung(v,d,cha){if(v==null||typeof v==='boolean')return;if(Array.isArray(v))return v.forEach((x,i)=>dung(x,d+'.'+(x&&x.p&&x.p.key!=null?'k'+x.p.key:i),cha));if(typeof v!=='object'){cha.append(String(v));return}if(!('t'in v))throw new Error('Trong { } chỉ hiện được chữ, số hoặc thẻ, không hiện thẳng đồ vật được.');
  if(typeof v.t==='function'){const cu=[duong,so];duong=d+'/'+(v.t.name||'F');so=0;const r=v.t(v.p);[duong,so]=[cu[0],cu[1]];return dung(r,d+'/'+(v.t.name||'F'),cha)}
  const e=document.createElement(v.t);for(const k in v.p){const x=v.p[k];if(k==='children'||k==='key')continue;if(/^on[A-Z]/.test(k)){let n=k.slice(2).toLowerCase();if(n==='change'&&v.t!=='select')n='input';if(typeof x!=='function')throw new Error(k+' cần một hàm, ví dụ '+k+'={() => ...}.');e.addEventListener(n,x)}else if(k==='className')e.className=x;else if(k==='style'&&x&&typeof x==='object')Object.assign(e.style,x);else if(k==='value')e.value=x;else if(x===true)e.setAttribute(k,'');else if(x!==false&&x!=null)e.setAttribute(k,x)}
  dung(v.p.children,d+'/'+v.t,e);cha.append(e)}
 function ve(){const g=document.getElementById('root'),t=document.createDocumentFragment();dung(h(App,{}),'',t);g.replaceChildren(t)}
 window.__veReact=a=>{App=a;ve()}};
