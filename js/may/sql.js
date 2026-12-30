// SQL giả lập nhỏ: SELECT, WHERE, ORDER BY, LIMIT, GROUP BY, HAVING, JOIN.
VTC.may.sql=function(ma,nap,g,log){
 const B=nap.bang,loi=(c,t)=>{throw{dong:t?t.d:0,chu:c}};const K=[];let d=1;
 const re=/\s+|--[^\n]*|'((?:[^']|'')*)'|"([^"]*)"|(\d+(?:\.\d+)?)|([A-Za-zÀ-ỹ_][\wÀ-ỹ]*)|(<>|!=|<=|>=|[=<>(),.*+\-\/;])|([\s\S])/g;let m;
 while(m=re.exec(ma)){if(m[6])throw{dong:d,chu:m[6]==="'"?"Chữ trong SQL cần đủ hai dấu nháy đơn, ví dụ 'Mai'.":`Có ký tự lạ ${m[6]} ở đây.`};if(m[1]!=null)K.push({k:'s',v:m[1].replace(/''/g,"'"),d});else if(m[2]!=null)K.push({k:'q',v:m[2],d});else if(m[3])K.push({k:'n',v:+m[3],d});else if(m[4])K.push({k:'w',v:m[4],u:m[4].toUpperCase(),d});else if(m[5])K.push({k:'o',v:m[5],d});d+=(m[0].match(/\n/g)||[]).length}
 const KH=new Set('SELECT FROM WHERE ORDER GROUP BY LIMIT JOIN INNER LEFT ON AS AND OR NOT HAVING ASC DESC IN LIKE BETWEEN IS NULL DISTINCT'.split(' '));
 const FN=new Set(['COUNT','SUM','AVG','MIN','MAX','ROUND','UPPER','LOWER','LENGTH']),GOP=new Set(['COUNT','SUM','AVG','MIN','MAX']);
 let i=0;const x=()=>K[i],la=u=>K[i]&&K[i].k==='w'&&K[i].u===u,op=v=>K[i]&&K[i].k==='o'&&K[i].v===v,an=u=>la(u)&&(i++,true),anO=v=>op(v)&&(i++,true);
 const het=()=>i>=K.length||op(';');const cho=()=>K[i]?`"${K[i].v}"`:'cuối câu';
 const ten=q=>{const t=x();if(!t||(t.k!=='w'&&t.k!=='q')||(t.k==='w'&&KH.has(t.u)))loi(`Chỗ này cần ${q}, nhưng máy gặp ${cho()}.`,t||K[K.length-1]);i++;return t};
 function bt(){let a=va();while(an('OR')){const b=va();a={t:'hoac',a,b}}return a}
 function va(){let a=kh();while(an('AND')){const b=kh();a={t:'va',a,b}}return a}
 function kh(){return an('NOT')?{t:'khong',a:kh()}:ss()}
 function ss(){const a=cg();const t=x();if(!t)return a;if(t.k==='o'&&['=','<>','!=','<','>','<=','>='].includes(t.v)){i++;return{t:'ss',o:t.v,a,b:cg(),k:t}}const p=an('NOT');if(an('LIKE'))return{t:'like',a,b:cg(),p};if(an('BETWEEN')){const b=cg();if(!an('AND'))loi('BETWEEN cần đi kèm AND, ví dụ BETWEEN 1 AND 5.',x()||t);return{t:'giua',a,b,c:cg(),p}}if(an('IN')){if(!anO('('))loi('Sau IN cần dấu ngoặc (.',t);const r=[];do r.push(cg());while(anO(','));if(!anO(')'))loi('Thiếu dấu ) của IN.',t);return{t:'trong',a,r,p}}if(an('IS')){const n=an('NOT');if(!an('NULL'))loi('Sau IS cần chữ NULL.',t);return{t:'null',a,p:n}}return a}
 function cg(){let a=nh();while(op('+')||op('-')){const o=x().v;i++;a={t:'tinh',o,a,b:nh()}}return a}
 function nh(){let a=don();while(op('*')||op('/')){const o=x().v;i++;a={t:'tinh',o,a,b:don()}}return a}
 function don(){const t=x();if(!t)loi('Câu lệnh dừng hơi sớm, còn thiếu một món ở cuối.',K[K.length-1]);if(t.k==='n'||t.k==='s'){i++;return{t:'gt',v:t.v}}if(anO('-'))return{t:'tinh',o:'-',a:{t:'gt',v:0},b:don()};if(anO('(')){const a=bt();if(!anO(')'))loi('Thiếu dấu ) để đóng ngoặc.',t);return a}
  if(t.k==='w'&&K[i+1]&&K[i+1].v==='('&&K[i+1].k==='o'){if(!FN.has(t.u))loi(`Máy không biết hàm ${t.v}.`,t);i+=2;const ds=an('DISTINCT');let b;if(anO('*'))b=[{t:'sao'}];else{b=[];do b.push(bt());while(anO(','))}if(!anO(')'))loi(`Thiếu dấu ) của ${t.v}.`,t);return{t:'fn',f:t.u,b,ds,ten:`${t.v}(${b.map(tenBt).join(', ')})`}}
  const a=ten('tên cột');if(anO('.')){if(anO('*'))return{t:'sao',b:a.v};const c=ten('tên cột');return{t:'cot',b:a.v,c:c.v,k:a}}return{t:'cot',c:a.v,k:a,q:a.k==='q'}}
 const tenBt=e=>e.t==='cot'?e.c:e.t==='sao'?'*':e.t==='fn'?e.ten:e.t==='gt'?String(e.v):e.t==='tinh'?`${tenBt(e.a)} ${e.o} ${tenBt(e.b)}`:'?';
 if(!K.length)return{cot:[],hang:[]};
 if(!an('SELECT'))loi(`Câu hỏi bắt đầu bằng SELECT, nhưng máy gặp ${cho()}.`,x());
 const rieng=an('DISTINCT'),chon=[];do{if(anO('*')){chon.push({e:{t:'sao'}});continue}const e=bt();let n=tenBt(e);if(an('AS'))n=ten('tên mới').v;else if(x()&&(x().k==='w'&&!KH.has(x().u)))n=ten('tên mới').v;chon.push({e,n})}while(anO(','));
 if(!an('FROM'))loi(`Thiếu FROM để biết lấy từ bảng nào. Máy gặp ${cho()}.`,x()||K[K.length-1]);
 const bang=()=>{const t=ten('tên bảng'),b=Object.keys(B).find(k=>k.toLowerCase()===t.v.toLowerCase());if(!b)loi(`Không có bảng "${t.v}". Các bảng đang có: ${Object.keys(B).join(', ')}.`,t);let a=b;if(an('AS'))a=ten('tên tắt').v;else if(x()&&x().k==='w'&&!KH.has(x().u))a=ten('tên tắt').v;return{b,a}};
 const T=[bang()];const noi=[];while(la('JOIN')||la('INNER')||la('LEFT')){const trai=an('LEFT');an('INNER');const t=x();if(!an('JOIN'))loi('Chỗ này cần chữ JOIN.',t);const b=bang();if(!an('ON'))loi('JOIN cần ON để biết hai bảng khớp nhau ở cột nào.',x()||t);T.push(b);noi.push({b,on:bt(),trai})}
 let dk,nhom=[],co,xep=[],gh=Infinity;if(an('WHERE'))dk=bt();
 if(la('GROUP')){i++;if(!an('BY'))loi('Sau GROUP cần chữ BY.',x());do nhom.push(bt());while(anO(','))}
 if(an('HAVING'))co=bt();
 if(la('ORDER')){i++;if(!an('BY'))loi('Sau ORDER cần chữ BY.',x());do{const e=bt();xep.push({e,g:an('DESC')?-1:(an('ASC'),1)})}while(anO(','))}
 if(an('LIMIT')){const t=x();if(!t||t.k!=='n')loi('Sau LIMIT cần một con số.',t||K[K.length-1]);i++;gh=t.v}
 anO(';');if(i<K.length)loi(`Máy không hiểu ${cho()} ở đây. Thứ tự đúng là SELECT, FROM, WHERE, GROUP BY, ORDER BY, LIMIT.`,x());
 const cotCua=t=>B[t.b].cot;
 function lay(e,h){const ds=[];for(const t of T){if(e.b&&t.a.toLowerCase()!==e.b.toLowerCase()&&t.b.toLowerCase()!==e.b.toLowerCase())continue;const c=cotCua(t).findIndex(k=>k.toLowerCase()===e.c.toLowerCase());if(c>=0)ds.push([t,c])}
  if(!ds.length){if(h&&h.bd&&e.c in h.bd)return h.bd[e.c];if(e.b&&!T.some(t=>[t.a,t.b].includes(e.b)))loi(`Chưa có bảng hay tên tắt "${e.b}" trong câu này.`,e.k);if(e.q)return e.c;loi(`Không có cột "${e.c}". Các cột đang có: ${T.flatMap(cotCua).join(', ')}. Nếu là chữ thì đặt trong nháy đơn.`,e.k)}
  if(ds.length>1)loi(`Cột "${e.c}" có ở cả hai bảng. Bạn viết rõ, ví dụ ${T[0].a}.${e.c}.`,e.k);const[t,c]=ds[0];return h.r[t.a]?h.r[t.a][c]:null}
 const ss2=(a,b)=>a==null||b==null?(a==null?-1:1)*(a==null&&b==null?0:1):typeof a===typeof b?(a<b?-1:a>b?1:0):typeof a==='number'?-1:1;
 function tinh(e,h,n){g();switch(e.t){case'gt':return e.v;case'cot':return lay(e,h);case'va':return tinh(e.a,h,n)&&tinh(e.b,h,n)?1:0;case'hoac':return tinh(e.a,h,n)||tinh(e.b,h,n)?1:0;case'khong':return tinh(e.a,h,n)?0:1;
  case'ss':{const a=tinh(e.a,h,n),b=tinh(e.b,h,n);if(a==null||b==null)return 0;const k=ss2(a,b);return +({'=':k===0,'<>':k!==0,'!=':k!==0,'<':k<0,'>':k>0,'<=':k<=0,'>=':k>=0}[e.o])}
  case'like':{const a=tinh(e.a,h,n),b=String(tinh(e.b,h,n));const r=new RegExp('^'+b.replace(/[.*+?^${}()|[\]\\]/g,'\\$&').replace(/%/g,'[\\s\\S]*').replace(/_/g,'.')+'$','i').test(a==null?'':String(a));return +(r!==e.p)}
  case'giua':{const a=tinh(e.a,h,n);const r=ss2(a,tinh(e.b,h,n))>=0&&ss2(a,tinh(e.c,h,n))<=0;return +(r!==e.p)}case'trong':{const a=tinh(e.a,h,n);return +(e.r.some(q=>ss2(a,tinh(q,h,n))===0)!==e.p)}case'null':return +((tinh(e.a,h,n)==null)!==e.p);
  case'tinh':{const a=tinh(e.a,h,n),b=tinh(e.b,h,n);if(a==null||b==null)return null;const s=+a,k=+b;return e.o==='+'?s+k:e.o==='-'?s-k:e.o==='*'?s*k:k===0?null:Number.isInteger(s)&&Number.isInteger(k)?Math.trunc(s/k):s/k}
  case'fn':{if(GOP.has(e.f)){if(!n)loi(`${e.f} không dùng được trong WHERE.`);let v=e.b[0].t==='sao'?n.map(()=>1):n.map(r=>tinh(e.b[0],r)).filter(q=>q!=null);if(e.ds)v=[...new Set(v)];if(e.f==='COUNT')return v.length;if(!v.length)return null;if(e.f==='SUM')return v.reduce((a,b)=>a+ +b,0);if(e.f==='AVG')return v.reduce((a,b)=>a+ +b,0)/v.length;return v.reduce((a,b)=>(e.f==='MIN'?ss2(b,a)<0:ss2(b,a)>0)?b:a)}
   const v=e.b.map(q=>tinh(q,h,n));return e.f==='ROUND'?+(+v[0]).toFixed(v[1]||0):e.f==='UPPER'?String(v[0]).toUpperCase():e.f==='LOWER'?String(v[0]).toLowerCase():String(v[0]).length}
  case'sao':loi('Dấu * chỉ đứng ngay sau SELECT hoặc trong COUNT(*).')}}
 const coGop=e=>e&&typeof e==='object'&&((e.t==='fn'&&GOP.has(e.f))||['a','b','c'].some(k=>coGop(e[k]))||(Array.isArray(e.b)&&e.b.some(coGop)));
 let H=B[T[0].b].hang.map(r=>({r:{[T[0].a]:r}}));noi.forEach(({b,on,trai})=>{const r=[];for(const h of H){let co=false;for(const k of B[b.b].hang){const m={r:{...h.r,[b.a]:k}};if(tinh(on,m)){r.push(m);co=true}}if(!co&&trai)r.push(h)}H=r});
 if(dk){if(coGop(dk))loi('WHERE lọc từng dòng nên không dùng COUNT, SUM ở đây. Lọc theo nhóm thì dùng HAVING.');H=H.filter(h=>tinh(dk,h))}
 const cot=[],e2=[];for(const c of chon){if(c.e.t==='sao'){for(const t of T)if(!c.e.b||[t.a,t.b].includes(c.e.b))cotCua(t).forEach(k=>{cot.push(k);e2.push({t:'cot',b:t.a,c:k})})}else{cot.push(c.n);e2.push(c.e)}}
 let ra;const bdt=(h,n)=>{const v=e2.map(e=>tinh(e,h,n)),bd={};cot.forEach((c,k)=>bd[c]=v[k]);return{v,h:{...h,bd},n}};
 if(nhom.length||e2.some(coGop)){const M=new Map();if(!nhom.length)M.set('',H);else for(const h of H){const bd={};chon.forEach(c=>{if(c.e.t!=='sao'&&!coGop(c.e))bd[c.n]=null});const k=JSON.stringify(nhom.map(e=>tinh(e.t==='cot'&&chon.find(c=>c.n===e.c&&c.e.t!=='cot')?chon.find(c=>c.n===e.c).e:e,h)));M.has(k)?M.get(k).push(h):M.set(k,[h])}
  ra=[...M.values()].map(n=>bdt(n[0]||{r:{}},n));if(nhom.length)ra.sort((a,b)=>{for(const e of nhom){const k=ss2(tinh(e,a.h,a.n),tinh(e,b.h,b.n));if(k)return k}return 0});if(co)ra=ra.filter(r=>tinh(co,r.h,r.n))}
 else{e2.forEach(e=>{if(!H.length)tinh(e,{r:{}})});ra=H.map(h=>bdt(h))}
 if(rieng){const s=new Set();ra=ra.filter(r=>{const k=JSON.stringify(r.v);return!s.has(k)&&s.add(k)})}
 if(xep.length)ra=ra.map((r,k)=>[r,k]).sort(([a,p],[b,q])=>{for(const{e,g}of xep){const f=r=>e.t==='gt'&&Number.isInteger(e.v)?r.v[e.v-1]:e.t==='cot'&&!e.b&&e.c in r.h.bd?r.h.bd[e.c]:tinh(e,r.h,r.n);const k=ss2(f(a),f(b));if(k)return k*g}return p-q}).map(r=>r[0]);
 const hang=ra.slice(0,gh).map(r=>r.v);const w=cot.map((c,k)=>Math.max(c.length,...hang.map(r=>String(r[k]??'').length)));const dg=r=>r.map((v,k)=>String(v??'').padEnd(w[k])).join(' | ').trimEnd();
 log([dg(cot),w.map(n=>'-'.repeat(n)).join('-+-'),...hang.map(dg)].join('\n'));log(`(${hang.length} dòng)`);return{cot,hang,ma}};
