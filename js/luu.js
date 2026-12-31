// Cất tiến độ trên máy người học. Không gửi đi đâu.
window.VTC=window.VTC||{};
(function(){
const KHOA='vtc1',NGAY=864e5;
const moi=()=>({ban:1,xong:{},kyNang:{},dang:null,nhap:{},thu:[],on:{},cuoi:Date.now(),tuy:{tieng:true,nho:false,bot:'',dich:'',hd:{},sao:0,saoHen:0}});
const laObj=x=>x&&typeof x==='object'&&!Array.isArray(x);
const so=(x,d=0)=>Number.isFinite(x)?x:d;
const khoaSach=k=>/^[\w-]{1,40}$/.test(k)&&k!=='__proto__'&&k!=='constructor';
// Lọc dữ liệu lạ, dùng cho cả lúc mở app và lúc mở bản sao
function sach(d){
  const s=moi();if(!laObj(d))return s;
  for(const k of ['xong','kyNang'])if(laObj(d[k]))for(const i of Object.keys(d[k]))if(khoaSach(i))s[k][i]=so(+d[k][i],Date.now());
  if(laObj(d.on))for(const i of Object.keys(d.on))if(khoaSach(i)&&laObj(d.on[i]))s.on[i]={lan:Math.max(0,Math.min(4,so(d.on[i].lan)|0)),den:so(d.on[i].den,Date.now())};
  if(Array.isArray(d.thu)){const co=new Set();for(const t of d.thu.slice(0,400))if(laObj(t)&&khoaSach(String(t.loai))&&khoaSach(String(t.id))&&!co.has(t.id)){co.add(t.id);s.thu.push({id:String(t.id),loai:String(t.loai),ten:String(t.ten||'').slice(0,16),mau:/^#[0-9a-f]{6}$/i.test(t.mau)?t.mau:'',tu:khoaSach(String(t.tu))?t.tu:'',an:so(t.an)})}}
  if(laObj(d.dang)&&khoaSach(String(d.dang.id)))s.dang={id:String(d.dang.id)};
  // việc dự án đã tích và câu trả lời, theo từng bài
  s.nhap={};if(laObj(d.nhap))for(const i of Object.keys(d.nhap))if(khoaSach(i)&&laObj(d.nhap[i])){const n=d.nhap[i];s.nhap[i]={buoc:Math.max(1,Math.min(5,so(n.buoc,1)|0)),ma:{},goi:{},xem:{},tich:{},doan:Number.isInteger(n.doan)?n.doan:null};
    for(const k of ['sua','viet']){if(laObj(n.ma)&&typeof n.ma[k]==='string')s.nhap[i].ma[k]=n.ma[k].slice(0,20000);if(laObj(n.goi))s.nhap[i].goi[k]=Math.max(0,Math.min(3,so(n.goi[k])|0));if(laObj(n.xem)&&n.xem[k])s.nhap[i].xem[k]=1}
    if(laObj(n.tich))for(const k of Object.keys(n.tich))if(/^\d{1,2}$/.test(k)&&n.tich[k])s.nhap[i].tich[k]=1}
  if(laObj(d.choi)){const c=d.choi,m=laObj(c.ma)?c.ma:{};s.choi={kieu:['web','py','sql','git'].includes(c.kieu)?c.kieu:'web',o:['html','css','js'].includes(c.o)?c.o:'html',ma:{}};for(const k of ['html','css','js','py','sql','git'])if(typeof m[k]==='string')s.choi.ma[k]=m[k].slice(0,20000)}
  s.cuoi=so(d.cuoi,Date.now());
  if(laObj(d.tuy)){s.tuy.tieng=d.tuy.tieng!==false;s.tuy.nho=!!d.tuy.nho;s.tuy.sao=so(d.tuy.sao);s.tuy.saoHen=so(d.tuy.saoHen);s.tuy.bot=/^[A-Za-z]\w{3,31}$/.test(d.tuy.bot||'')?d.tuy.bot:'';s.tuy.dich=['web','tudong','dulieu','chua'].includes(d.tuy.dich)?d.tuy.dich:'';if(laObj(d.tuy.hd))for(const k of ['dau','vuon','hoc','lam','choi','nhan','bando'])if(d.tuy.hd[k])s.tuy.hd[k]=1}
  return s}
let s,hong=false;
// Tiến độ hỏng thì không ghi đè: cất nguyên bản hỏng sang khóa riêng, rồi lấy lại bản lưu của lần mở trước
const doc=k=>{const d=JSON.parse(localStorage.getItem(k));if(d!==null&&!laObj(d))throw 0;return d};
try{const d=doc(KHOA);s=sach(d);if(s.thu.length)try{localStorage.setItem(KHOA+'-truoc',JSON.stringify(s))}catch(e){}}
catch(e){let tho=null;try{tho=localStorage.getItem(KHOA)}catch(x){}
  let cu=null;if(tho)try{cu=doc(KHOA+'-truoc')}catch(x){}
  s=sach(cu);if(tho){VTC.hongCu={tho,cuu:!!cu};try{localStorage.setItem(KHOA+'-hong-'+Date.now(),tho)}catch(x){}}}
VTC.vangMat=Date.now()-s.cuoi;
VTC.s=s;
VTC.luu=function(){s.cuoi=Date.now();try{localStorage.setItem(KHOA,JSON.stringify(s));hong=false}catch(e){if(!hong&&VTC.bao)VTC.bao('Máy đang không cho lưu. Bạn bấm "Lưu bản sao" ở Bản đồ để giữ tiến độ nhé.');hong=true}};
VTC.thayS=function(m){for(const k of Object.keys(s))delete s[k];Object.assign(s,sach(m));VTC.luu()};
VTC.sachS=sach;
VTC.gopS=function(a,b){a=sach(a);b=sach(b);const g=sach(a);
  for(const k of ['xong','kyNang'])for(const i in b[k])g[k][i]=g[k][i]?Math.min(g[k][i],b[k][i]):b[k][i];
  for(const i in b.on)if(!g.on[i]||b.on[i].lan>g.on[i].lan)g.on[i]=b.on[i];
  // mỗi bài chỉ tặng 1 con: trùng bài thì giữ con đang có trên máy này
  const tu=new Set(g.thu.map(t=>t.tu)),id=new Set(g.thu.map(t=>t.id));for(const t of b.thu)if(!tu.has(t.tu)&&!id.has(t.id))g.thu.push(t);
  for(const i in b.nhap)if(!g.nhap[i]||b.nhap[i].buoc>g.nhap[i].buoc)g.nhap[i]=b.nhap[i];
  if(!g.choi&&b.choi)g.choi=b.choi;
  if(!g.dang)g.dang=b.dang;return g};
// ôn sau 1, 3, 7, 14 ngày
const NHIP=[1,3,7,14];
VTC.henOn=function(id){if(!s.on[id])s.on[id]={lan:0,den:Date.now()+NHIP[0]*NGAY}};
VTC.xongOn=function(id,dung){const o=s.on[id];if(!o)return;if(dung)o.lan++;o.den=o.lan>=4?8e15:Date.now()+(dung?NHIP[o.lan]:1)*NGAY;VTC.luu()};
VTC.denHan=function(){const h=new Date();h.setHours(23,59,59,999);return Object.keys(s.on).filter(i=>s.on[i].lan<4&&s.on[i].den<=h.getTime()).sort((a,b)=>s.on[a].den-s.on[b].den)};
VTC.$=(q,g=document)=>g.querySelector(q);VTC.$$=(q,g=document)=>[...g.querySelectorAll(q)];
VTC.thoat=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
VTC.nap=(function(){const da={};return src=>da[src]=da[src]||new Promise((ok,loi)=>{const e=document.createElement('script');e.src=src;e.onload=ok;e.onerror=()=>{delete da[src];e.remove();loi(new Error('Không mở được '+src))};document.head.append(e)})})();
VTC.B={};// kho bài đã nạp
VTC.bai=function(o){VTC.B[o.id]=o};
})();
