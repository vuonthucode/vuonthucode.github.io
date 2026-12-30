// Git giả lập nhỏ để tập lệnh. Không đụng tới Git thật trên máy.
VTC.may.git=function(ma,nap,g,log){
 const R={co:!!nap.kho,tep:{...(nap.tep||{})},san:{},commit:[],xa:nap.xa||'',day:nap.day||0,lenh:[],xaTep:{}};
 let so=0;const bam=()=>{let x=(++so*7919+48271)*2654435761%4294967296;return ('0000000'+x.toString(16)).slice(-7)};
 for(const c of nap.kho||[])R.commit.push({h:bam(),m:c.m,tep:{...c.tep}});
 const cuoi=()=>R.commit.length?R.commit[R.commit.length-1].tep:{};R.san={...cuoi(),...(nap.san||{})};
 const loi=(d,c)=>{throw{dong:d,chu:c}};
 const tt=()=>{const c=cuoi(),a=[],b=[],m=[];for(const f of new Set([...Object.keys(R.san),...Object.keys(c)])){if(R.san[f]!==c[f])a.push(f)}for(const f in R.tep){if(!(f in R.san))m.push(f);else if(R.san[f]!==R.tep[f])b.push(f)}for(const f in R.san)if(!(f in R.tep))b.push(f);return{a,b,m}};
 const tach=s=>{const r=[];s.replace(/"([^"]*)"|'([^']*)'|(\S+)/g,(_,a,b,c)=>{r.push(a??b??c)});return r};
 ma.split('\n').forEach((dg,i)=>{const d=i+1;let s=dg.trim();if(!s||s[0]==='#')return;s=s.replace(/^\$\s*/,'');
  if((s.match(/"/g)||[]).length%2)loi(d,'Dấu nháy " mở ra mà chưa đóng lại.');
  const a=tach(s);log('$ '+s);if(a[0]!=='git')loi(d,`Lệnh Git luôn bắt đầu bằng chữ git. Bạn đang gõ "${a[0]}".`);
  const l=a[1],o=a.slice(2);if(!l)loi(d,'Sau chữ git cần thêm việc muốn làm, ví dụ git status.');R.lenh.push(l);
  if(l==='init'){if(!R.co){R.co=true;log('Đã mở một kho Git trống trong thư mục này.')}else log('Kho Git đã có sẵn.');return}
  if(!['init','status','add','commit','log','diff','restore','push','remote','branch','revert'].includes(l))loi(d,`Phần tập này chưa có lệnh "git ${l}". Bạn xem lại chính tả nhé.`);
  if(!R.co)loi(d,'Thư mục này chưa phải kho Git. Bạn chạy git init trước nhé.');
  const c=tt();
  if(l==='status'){if(!c.a.length&&!c.b.length&&!c.m.length)return log('Mọi thứ đã được lưu, không có gì thay đổi.');if(c.a.length)log('Đã chọn để lưu: '+c.a.join(', '));if(c.b.length)log('Đã sửa, chưa chọn: '+c.b.join(', '));if(c.m.length)log('File mới, Git chưa theo dõi: '+c.m.join(', '));return}
  if(l==='add'){if(!o.length)loi(d,'git add cần tên file, hoặc dấu chấm để chọn hết.');for(const f of o){if(f==='.'||f==='-A'){R.san={...R.tep}}else if(f in R.tep)R.san[f]=R.tep[f];else if(f in R.san)delete R.san[f];else loi(d,`Không có file nào tên "${f}".`)}return}
  if(l==='commit'){let k=o.findIndex(x=>/^-a?m$/.test(x));if(k<0)loi(d,'Ảnh chụp cần lời ghi chú. Bạn viết: git commit -m "đã làm gì".');const m=(o[k+1]||'').trim();if(!m)loi(d,'Sau -m cần lời ghi chú trong dấu nháy.');if(o[k]==='-am')for(const f in cuoi())if(f in R.tep)R.san[f]=R.tep[f];if(o.length>k+2)loi(d,'Lời ghi chú nhiều chữ thì phải đặt trong dấu nháy "...".');
   if(!tt().a.length)loi(d,'Chưa có gì được chọn để lưu. Bạn chạy git add trước nhé.');const h=bam();R.commit.push({h,m,tep:{...R.san}});return log(`[main ${h}] ${m}`)}
  if(l==='log'){if(!R.commit.length)loi(d,'Chưa có ảnh chụp nào để xem.');return R.commit.slice().reverse().forEach(x=>log(o.includes('--oneline')?`${x.h} ${x.m}`:`commit ${x.h}\n    ${x.m}`))}
  if(l==='diff'){const f=o.find(x=>x[0]!=='-');const ds=(o.includes('--staged')?c.a:c.b).filter(x=>!f||x===f);if(!ds.length)return log('Không có gì khác.');return ds.forEach(x=>{const cu=((o.includes('--staged')?cuoi():R.san)[x]||'').split('\n'),mo=((o.includes('--staged')?R.san:R.tep)[x]||'').split('\n');log('--- '+x);cu.filter(y=>!mo.includes(y)).forEach(y=>log('- '+y));mo.filter(y=>!cu.includes(y)).forEach(y=>log('+ '+y))})}
  if(l==='restore'){const st=o.includes('--staged'),fs=o.filter(x=>x[0]!=='-');if(!fs.length)loi(d,'git restore cần tên file muốn lấy lại.');for(const f of fs){const ds=f==='.'?Object.keys(R.san):[f];for(const x of ds){if(!(x in R.san)&&!(x in cuoi()))loi(d,`Git chưa từng chụp file "${x}" nên không lấy lại được.`);if(st){if(x in cuoi())R.san[x]=cuoi()[x];else delete R.san[x]}else R.tep[x]=R.san[x]}}return log(st?'Đã bỏ chọn, nội dung file vẫn còn.':'Đã lấy lại bản lưu gần nhất.')}
  if(l==='revert'){const t=(o.find(x=>x[0]!=='-')||'');const k=t==='HEAD'?R.commit.length-1:R.commit.findIndex(x=>t&&x.h.startsWith(t));if(k<0)loi(d,'git revert cần mã của ảnh chụp, hoặc HEAD là ảnh mới nhất.');const x=R.commit[k],tr=k?R.commit[k-1].tep:{};for(const f of new Set([...Object.keys(x.tep),...Object.keys(tr)]))if(x.tep[f]!==tr[f]){if(f in tr)R.tep[f]=R.san[f]=tr[f];else{delete R.tep[f];delete R.san[f]}}const h=bam(),m=`Revert "${x.m}"`;R.commit.push({h,m,tep:{...R.san}});return log(`[main ${h}] ${m}`)}
  if(l==='branch'){return log('* main')}
  if(l==='remote'){if(o[0]==='add'){if(!o[1]||!o[2])loi(d,'Bạn viết: git remote add origin địa-chỉ-kho.');if(!/^(https:\/\/|git@)/.test(o[2]))loi(d,'Địa chỉ kho trên GitHub bắt đầu bằng https://');R.xa=o[2];R.tenXa=o[1];return log(`Đã nối với ${o[2]}`)}return log(R.xa?'origin '+R.xa:'Chưa nối với kho nào.')}
  if(l==='push'){if(!R.xa)loi(d,'Chưa biết đẩy đi đâu. Bạn nối kho bằng git remote add origin trước nhé.');if(!R.commit.length)loi(d,'Chưa có ảnh chụp nào để đẩy lên. Bạn commit trước nhé.');const p=o.filter(x=>x[0]!=='-');if(p[0]&&p[0]!=='origin')loi(d,`Kho trên mạng đang có tên là origin, không phải "${p[0]}".`);if(p[1]&&p[1]!=='main')loi(d,`Nhánh ở đây tên là main, không phải "${p[1]}".`);if(!p.length&&!R.day&&!nap.day)loi(d,'Lần đầu cần nói rõ: git push -u origin main.');R.day=R.commit.length;R.xaTep={...cuoi()};return log(`Đã đẩy ${R.day} ảnh chụp lên GitHub.`)}
 });return R};
