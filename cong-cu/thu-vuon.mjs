// Thử mọi cách chơi của từng con vật. Chạy: node cong-cu/thu-vuon.mjs chuot | cham [fish,cat]
import {moChrome,GOC} from './trinh-duyet.mjs';import {pathToFileURL} from 'node:url';import path from 'node:path';
const cham=process.argv[2]==='cham',U=pathToFileURL(path.join(GOC,'index.html')).href;const c=await moChrome();
const LOAI=(process.argv[3]||'fish,cat,dog,rabbit,turtle,crab,duck,owl,snail,jelly,penguin,fox,den,rong,lan,phuong').split(','),kq={};
async function mot(id){const t00=Date.now();const k=kq[id]={};const T=(n,ok)=>{k[n]=ok?'đạt':'CHƯA'};
 const st=JSON.stringify({ban:1,xong:{},thu:[{id:'a1',loai:id,ten:'Bé',mau:'',tu:'x1',an:Date.now()}],cuoi:Date.now()});
 const t=await c.trang(U,{rong:cham?360:1100,cao:cham?740:800,cham,truoc:`if(!localStorage.vtc1)localStorage.vtc1=${JSON.stringify(st)}`});
 await t.js(`window.K=[];const keu0=VTC.keu;VTC.keu=(a,b)=>{K.push(a);return keu0(a,b)};window.P=()=>VTC.vuon.xem().ds[0]`);
 const vt=()=>t.js(`(()=>{const e=P().e;e.scrollIntoView({block:'center'});const b=e.getBoundingClientRect();return[b.left+b.width/2,b.top+b.height/2]})()`);
 const tt=()=>t.js(`({tt:P().tt,chong:!!P().ex.chong,nhac:!!P().nhac,lang:P().lang>performance.now(),anim:P().anim,moi:!!P().moi,an:P().t.an,k:K.slice()})`);
 const yen=()=>t.js(`(()=>{document.querySelector('[data-tt=normal]').click();P().ban=1e15;K.length=0})()`);// đứng yên để bấm cho trúng
 const doi=async(f,ms=7000)=>{const h=Date.now()+ms;while(Date.now()<h){const x=await tt();if(f(x))return x;await t.nghi(60)}return null};
 const nut=await t.js(`P().l.nut.map(n=>[n[0],n[1],n[6]||''])`);
 for(let i=0;i<nut.length;i++){await yen();await t.bamO(`[data-choi="${i}"]`);const x=await doi(x=>x.k.length||x.moi,1500);let ok=!!x;if(nut[i][1]==='moi')ok=!!await doi(x=>x.k.includes('an')&&x.tt==='happy');if(nut[i][1]==='chong')ok=!!await doi(x=>x.lang,3000)&&!!await doi(x=>x.k.includes('chong')&&x.tt==='happy'&&!x.chong,4000);T('nút '+nut[i][0].replace(/^\S+ /,''),ok)}
 await yen();let[x,y]=await vt();await t.bam(x,y);T('chạm vào thú',!!await doi(x=>x.k.length||x.moi,1500));
 await yen();[x,y]=await vt();await t.xuong(x,y);await t.nghi(380);let a=await tt();await t.di(x+30,y-20);await t.nghi(50);await t.len(x+30,y-20);T('giữ để nhấc lên, thả thì vui',a.nhac&&!!await doi(x=>!x.nhac&&x.tt==='happy',1500));
 if(nut.some(n=>['xoa','bung'].includes(n[2]))){await yen();[x,y]=await vt();await t.xuong(x-20,y);for(let i=1;i<=10;i++){await t.di(x-20+i*6,y);await t.nghi(12)}await t.len(x+40,y);T('vuốt để xoa',!!await doi(x=>x.k.some(q=>['xoa','bung'].includes(q)),1500))}
 if(nut.some(n=>n[1]==='chong')){await yen();[x,y]=await vt();await t.xuong(x,y);await t.nghi(320);for(let v=0;v<5;v++)for(const d of[30,60,30,0,-30,-60,-30,0]){await t.di(x+d,y);await t.nghi(9)}a=await tt();await t.len(x,y);const t0=Date.now();const l=await doi(x=>x.lang,900);const v=await doi(x=>x.tt==='happy'&&!x.chong,4000);const s=(Date.now()-t0)/1000;T(`lắc thì chóng mặt`,a.chong&&a.k.includes('chong'));T('thả thì loạng choạng chừng 2 giây rồi vui',l&&v&&s>1.7&&s<2.8)}
 // rắc đồ ăn ngay chỗ bấm
 if(nut.some(n=>n[1]==='moi')){await yen();const r=await t.js(`(()=>{const c=document.querySelector('.canh');c.scrollIntoView({block:'center'});const b=c.getBoundingClientRect(),e=P().e.getBoundingClientRect();return[e.left+e.width/2>b.left+b.width/2?b.left+30:b.right-30,Math.min(b.bottom-26,Math.max(b.top+20,e.top+e.height/2))]})()`);await t.bam(...r);T('bấm vào cảnh để thả đồ ăn',!!await doi(x=>x.moi,800)&&!!await doi(x=>x.k.includes('an')))}
 await t.bamO('[data-ngu]');const ng=await doi(x=>x.tt==='sleep',800);[x,y]=await vt();await t.bam(x,y);T('ngủ rồi chạm để đánh thức',!!ng&&!!await doi(x=>x.tt==='happy',1500));
 await t.bamO('[data-ten]');await t.nghi(150);await t.g('Input.insertText',{text:'Bông'});await t.bamO('#hop form button');await t.nghi(150);T('đặt tên',await t.js(`P().t.ten==='Bông'&&JSON.parse(localStorage.vtc1).thu[0].ten==='Bông'`));
 T('không lỗi, không tràn ngang',!t.loi.length&&await t.js('document.documentElement.scrollWidth<=innerWidth'));if(t.loi.length)console.log(id,t.loi.slice(0,2));k.giay=(Date.now()-t00)/1000|0}
let i=0;try{await Promise.all(Array.from({length:3},async()=>{while(i<LOAI.length){const id=LOAI[i++];try{await mot(id)}catch(e){kq[id]={...kq[id],['LỖI '+e.message]:'CHƯA'}}}}))}finally{await c.dong()}
let d=0,h=0;for(const id of LOAI){const v=Object.entries(kq[id]).filter(a=>a[0]!=='giay'),x=v.filter(a=>a[1]!=='đạt');d+=v.length-x.length;h+=x.length;console.log((cham?'CHẠM ':'CHUỘT ')+id.padEnd(8),`${v.length-x.length}/${v.length}`,x.map(a=>a[0]).join('; '),kq[id].giay+' giây')}
console.log(`${cham?'Ngón tay':'Chuột'}: đạt ${d}, chưa ${h}`);process.exit(h?1:0);
