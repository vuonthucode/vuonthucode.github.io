// Hình và cách chơi của từng con vật. Hình ghép bằng ký tự code trong SVG, theo thiet-ke.
(function(){
const H={
svg_ca:{normal:`   ^\n><(((o>\n   v`,happy:`  °^ *\n><(((^>\n   v`,hungry:`   ^\n><(((o)\n   v`,sleep:`  z^\n><(((-)\n   v`},
svg_meo:{normal:` /\\_/\\   )\n( o.o ) /\n /   \\_/\n | | | |`,happy:` /\\_/\\   )\n( ^.^ ) /\n /   \\_/\n | | | |`,hungry:` /\\_/\\\n( o.o )\n /   \\ )\n(___)_)`,sleep:`  |\\_,,,--,,_\nz/.,''-'   -. ;,_\n |,4- ) )-,_ \\ ''-'\n'---''(_/--'-'\\_)`},
svg_cho:{normal:` ∩ ∩     \n(o.o)_ / \n \\   __\\ \n | | | | `,happy:` ∩ ∩    *\n(^.^)_ / \n \\   __\\ \n | | | | `,hungry:` ∩ ∩     \n(o.o)__  \n \\   __\\ \n | | | | `,sleep:`      z Z\n u u     \n(-.-)___ \n(_______)`},
svg_tho:{normal:` (\\_/)\n (o.o)\no(")_(")o`,happy:` (\\_/) *\n (^.^)/\no(")_(")o`,hungry:` (\\_/)\n (o.o)\n (   )\n "   "`,sleep:` (\\_/) z\n (-.-)\n(___)___)`},
svg_rua:{normal:`  _____\n~(__#__)o>\n //  \\\\`,happy:`  _____ *\n~(__#__)^>\n //  \\\\`,hungry:`  _____\n~(__#__)o\n /    \\`,sleep:`  _____ z\n~(__#__)\n ------`},
svg_cua:{normal:` \\_/\\_/\n( o   o )\n /|\\|/\\`,happy:` \\_/\\_/ *\n( ^   ^ )\n /|\\|/\\`,hungry:`  _/\\_\n( o   o )\n /|\\|/\\`,sleep:`  _   _ z\n( -   - )\n /|\\|/\\`},
svg_vit:{normal:`  ___\n >(o )___\n  ( ._> /\n  \`---'`,happy:`  ___  *\n >(^ )___\n  ( ._> /\n  \`---'`,hungry:`  ___\n >(o )___\n  ( .o> /\n  \`---'`,sleep:`  ___ z\n >(- )___\n  ( ._> /\n  \`---'`},
svg_cu:{normal:`{o,o}\n/(___)\\\n=== " ===`,happy:`{^,^}\n/(___)\\\n=== " ===`,hungry:`{O,O}\n/(___)\\\n=== " ===`,sleep:`{-,-} z\n/(___)\\\n=== " ===`},
svg_oc_sen:{normal:`    @   /\\\n  (____)oo\n  ~~~~~~`,happy:`    @ * /\\\n  (____)^^\n  ~~~~~~`,hungry:`    @\n  (____)oo\n  ~~~~~~`,sleep:`    @ z\n  (____)\n  ~~~~~~`},
svg_sua:{normal:`   ___\n  (o o)\n  /|\\|\\\n   | |`,happy:`   ___ *\n  (^ ^)\n  /|\\|\\\n   | |`,hungry:`   ___\n  (o o)\n  / | \\`,sleep:`   ___ z\n  (- -)\n   | |`},
svg_chim_canh_cut:{normal:`  (o>\n /( )\\\n  ^ ^`,happy:`  (^> *\n /( )\\\n  ^ ^`,hungry:`  (o>\n /( )\\\n  - -`,sleep:`  (-< z\n /( )\\\n  ^ ^`},
svg_cao:{normal:`  /\\_/\\\n (o.o)____/\\\n  \\_____/\n   | | | |`,happy:`  /\\_/\\ *\n (^.^)____/\\\n  \\_____/\n   | | | |`,hungry:`  /\\_/\\\n (o.o)___/\\\n  \\_____/\n   | | | |`,sleep:`   /\\_/\\ z\n  (-.-)___)\n  (_____)~`},
// thú hiếm
svg_den:{normal:`    .--*\n><(((o>\n   vv`,happy:`  ° .--*\n><(((^>\n   vv`,hungry:`    .--.\n><(((o)\n   vv`,sleep:`  z .--.\n><(((-)\n   vv`},
svg_rong:{normal:` ^ ^  /\\/\\\n(o.o)~~~~~~>\n "  "  "`,happy:` ^ ^  /\\/\\ *\n(^.^)~~~~~~>\n "  "  "`,hungry:` ^ ^\n(o.o)~~~~~~>\n "  "  "`,sleep:` ^ ^      z\n(-.-)~~~~~~>\n "  "  "`},
svg_lan:{normal:`   /\n (o.o)~~\n /(   )~~\n  || ||`,happy:`   / *\n (^.^)~~\n /(   )~~\n  || ||`,hungry:`   /\n (o.o)~\n /(   )\n  || ||`,sleep:`   /   z\n (-.-)~~\n (_____)~~`},
svg_phuong:{normal:`  \\|/\n  (o>\n//( )\\\\\n  vVv`,happy:`  \\|/ *\n  (^>\n//( )\\\\\n  vVv`,hungry:`   |\n  (o>\n /( )\\\n  vVv`,sleep:`  \\|/ z\n  (-<\n //( )\\\\\n  vVv`}
};
const LECH={svg_rua:[-14,-6,-14,-6],svg_vit:[-20,-10,0,0,0],svg_cao:[-32,-8,-4,-12]};
const RONG=6.9;// bề rộng 1 ký tự ở cỡ 11.5, đặt từng ký tự vào ô để máy nào cũng thẳng hàng
VTC.hinhChu=function(id,tt){return (H[id]||H.svg_ca)[tt]||(H[id]||H.svg_ca).normal};
VTC.veThu=function(id,tt,mau,ex={}){
 let a=VTC.hinhChu(id,tt||'normal');
 if(ex.chong)a=a.replace(/[o^]/g,"@");
 if(ex.nhayCao)a=` \\\\ //\n (>*<)\n /( )\\\n  " "`;
 if(ex.rut)a=id==='svg_oc_sen'?`    @\n  (____)\n  ~~~~~~`:`  _____\n~(__#__)`;
 if(typeof ex.canh==='boolean')a=ex.canh?` \\(^>/\n  ( )\n  ^ ^`:`  (^>\n /( )\\\n  ^ ^`;
 if(ex.vay)a=ex.vay===1?` \\_/  \\_/\n ( ^  ^ )\n /|\\|/\\`:`  _/  \\_\n ( ^  ^ )\n /|\\|/\\`;
 const d=a.split('\n'),l=ex.nhayCao||ex.canh!==undefined?[]:LECH[id]||[],y0=d.length>=4?22:d.length===3?30:40;
 const sao=k=>id==='svg_cho'&&k[0]==='*';// dấu * dính vào chóp đuôi chó
 const t=d.map((s,i)=>{const c=[...s],x0=70+(l[i]||0)-c.length*RONG/2+RONG/2;const g=c.map((k,j)=>[k,x0+j*RONG]).filter(k=>k[0]!==' ');return g.length?`<text y="${g.map(k=>(y0+i*13.6+(sao(k)?6.5:0)).toFixed(1)).join(' ')}" x="${g.map(k=>(k[1]-(sao(k)?3:0)).toFixed(1)).join(' ')}">${VTC.thoat(g.map(k=>k[0]).join(''))}</text>`:''}).join('');
 return `<svg viewBox="0 0 140 90" style="color:${mau}" aria-hidden="true"><g text-anchor="middle" fill="currentColor" font-size="11.5" font-weight="700" font-family="JetBrains Mono,ui-monospace,Consolas,Menlo,monospace">${t}</g></svg>`};
// nhà: bể cá, phòng khách, vườn đêm, rừng, đồng cỏ, bắc cực. Mở theo số bài đã xong.
const n=(id,ten,tuan,can,a1,a2,bg,bd,gl)=>({id,ten,tuan,can,mau:{'--accent-1':a1,'--accent-2':a2,'--frame-bg':bg,'--frame-border':bd,'--frame-glow':gl}});
VTC.NHA=[
n('aquarium','Bể cá',1,0,'#34d399','#22d3ee','rgba(16,185,129,.14)','rgba(52,211,153,.48)','rgba(34,211,238,.25)'),
n('living','Phòng khách',3,12,'#fbbf24','#fb923c','rgba(245,158,11,.14)','rgba(251,191,36,.45)','rgba(251,146,60,.24)'),
n('garden','Vườn đêm',5,24,'#a78bfa','#a3e635','rgba(139,92,246,.14)','rgba(167,139,250,.45)','rgba(163,230,53,.20)'),
n('forest','Rừng',7,36,'#10b981','#6ee7b7','rgba(16,185,129,.15)','rgba(110,231,183,.45)','rgba(16,185,129,.26)'),
n('meadow','Đồng cỏ',9,48,'#facc15','#4ade80','rgba(250,204,21,.12)','rgba(250,204,21,.42)','rgba(74,222,128,.22)'),
n('arctic','Bắc Cực',11,60,'#bae6fd','#38bdf8','rgba(56,189,248,.13)','rgba(186,230,253,.48)','rgba(56,189,248,.26)')];
// kieu: boi (bơi), bay, di (đi), noi (nổi mặt nước). huong: mặt quay sẵn về bên nào. cham: nút chạy khi chạm vào con vật.
const L=(id,svg,ten,mau,kieu,nha,dang,huong,toc,cham,nut,hiem)=>({id,svg,ten,mau,kieu,nha,dang,huong,toc,cham,nut,hiem});
VTC.LOAI=[
L('fish','svg_ca','Cá','#22d3ee','boi','aquarium','anim-idle-swim',1,30,1,[['🍤 Thả thức ăn','moi','🍤'],['🫧 Gõ nhẹ bể kính','fx','happy','anim-happy','o O °',1400]]),
L('cat','svg_meo','Mèo','#fcd34d','di','living','anim-idle-sway',0,22,1,[['🐟 Cho ăn','moi','🐟'],['✋ Xoa đầu','fx','happy','anim-purr','♥ rừ rừ',1800,'xoa'],['🌀 Nhấc lên lắc','chong']]),
L('dog','svg_cho','Chó','#fb923c','di','living','anim-idle-bob',-1,30,1,[['🦴 Cho ăn','moi','🦴'],['🤗 Xoa bụng','fx','happy','anim-belly','♥ đạp chân ♥',2200,'bung'],['🌀 Nhấc lên lắc','chong']]),
L('rabbit','svg_tho','Thỏ','#f9a8d4','di','meadow','anim-idle-bob',0,26,1,[['🥕 Thả cà rốt','moi','🥕'],['✨ Vỗ tay (nhảy cao)','fx','happy','anim-rabbit-jump','☆ bay cao ☆',2200,'vui',{nhayCao:true}]]),
L('turtle','svg_rua','Rùa','#34d399','di','forest','anim-idle-sway',1,9,0,[['🐢 Gõ nhẹ mai','fx','normal','anim-hide','(rụt vào mai)',1700,'chao',{rut:true}],['💧 Xịt sương mát','lap','anim-happy','· ° ~ 💧','xit',4,260,1800]]),
L('crab','svg_cua','Cua','#fb7185','di','aquarium','anim-idle-sway',0,20,0,[['🦀 Vẫy càng chào','cang'],['🏖 Chạy ngang','fx','happy','anim-crab-loop','<<< chạy ngang >>>',5600,'vui']]),
L('duck','svg_vit','Vịt','#fde047','noi','meadow','anim-idle-bob',-1,20,1,[['🍞 Rắc bánh mì','moi','🍞'],['💦 Tạo gợn nước','fx','happy','anim-duck-wave','~~~ sóng nước ~~~',2600,'vui']]),
L('owl','svg_cu','Cú','#c4b5fd','bay','garden','anim-idle-sway',0,26,0,[['🔦 Soi đèn pin','fx','normal','anim-spin','xoay đầu!',1100,'chao'],['🌙 Tắt đèn (mở mắt)','fx','happy','anim-happy','☆ hú hú ☆',1500,'vui']]),
L('snail','svg_oc_sen','Ốc sên','#a3e635','di','garden','anim-idle-sway',1,6,1,[['🍃 Đặt lá xanh','moi','🍃'],['👆 Chạm râu','fx','normal','anim-hide','(thu râu lại)',1500,'chao',{rut:true}]]),
L('jelly','svg_sua','Sứa','#e879f9','boi','aquarium','anim-idle-bob',0,14,0,[['💡 Đổi màu sáng','mau'],['🌊 Thổi bọt nước','fx','happy','anim-happy','° o O °',1500,'vui']]),
L('penguin','svg_chim_canh_cut','Chim cánh cụt','#7dd3fc','di','arctic','anim-idle-sway',1,20,0,[['🧊 Đẩy trượt băng','fx','happy','anim-slide','vút ~~~~',1300,'vui'],['👏 Vỗ cánh','canh']]),
L('fox','svg_cao','Cáo','#fdba74','di','forest','anim-idle-bob',-1,34,1,[['🍂 Ném lá rơi','lap','anim-fox-leap','🍂','la',3,320,2000],['🌀 Vẫy đuôi xù','fx','happy','anim-purr','~ xoẹt xoẹt ~',1500,'vui']]),
L('den','svg_den','Cá Đèn Lồng','#fef08a','boi','aquarium','anim-idle-swim',1,22,1,[['🍤 Thả thức ăn','moi','🍤'],['🏮 Bật đèn lồng','fx','happy','anim-happy','✦ sáng quá ✦',1600,'vui']],5),
L('rong','svg_rong','Rồng con','#f87171','bay','forest','anim-idle-bob',-1,30,1,[['🍓 Cho dâu tây','moi','🍓'],['💨 Thổi khói','fx','happy','anim-happy','~ ° phù ° ~',1600,'vui']],6),
L('lan','svg_lan','Kỳ lân','#f0abfc','di','meadow','anim-idle-bob',0,28,1,[['🍎 Cho táo','moi','🍎'],['🌈 Rải cầu vồng','lap','anim-rabbit-jump','✦ ✧ ✦','la',3,300,2000]],7),
L('phuong','svg_phuong','Phượng hoàng','#fb923c','bay','arctic','anim-idle-sway',1,30,1,[['🌻 Cho hạt hướng dương','moi','🌻'],['🔥 Xòe cánh lửa','fx','happy','anim-happy','✺ rực rỡ ✺',1700,'vui']],8)];
VTC.loai=id=>VTC.LOAI.find(l=>l.id===id)||VTC.LOAI[0];
VTC.nhaMo=id=>VTC.soXong()>=VTC.NHA.find(n=>n.id===id).can;
VTC.soXong=()=>VTC.MUC.filter(m=>m.tuan<=12).reduce((t,m)=>t+m.bai.filter(b=>VTC.s.xong[b[0]]).length,0);
const THU_TU=['fish','cat','jelly','rabbit','dog','turtle','duck','owl','crab','penguin','snail','fox'];
const MAU=['#22d3ee','#f472b6','#facc15','#a3e635','#c4b5fd','#fb923c','#6ee7b7','#fda4af','#93c5fd'];
// Tặng thú cho 1 bài: 12 bài đầu là 12 loài khác nhau, sau đó là bạn mới khác màu. Học lại bài cũ thì không tặng thêm.
VTC.tangThu=function(bai,hiem){
 const cu=VTC.s.thu.find(t=>t.tu===bai);if(cu)return{t:cu,moi:false};
 const co=new Set(VTC.s.thu.map(t=>t.loai));let l,mau='';
 if(hiem)l=VTC.LOAI.find(x=>x.hiem===hiem);else{const id=THU_TU.find(i=>!co.has(i));
  if(id)l=VTC.loai(id);else{const dem=i=>VTC.s.thu.filter(t=>t.loai===i).length;const it=Math.min(...THU_TU.map(dem));l=VTC.loai(THU_TU.find(i=>dem(i)===it));mau=MAU.filter(m=>m!==l.mau)[(dem(l.id)-1)%8]}}
 const t={id:'t'+Date.now().toString(36)+(Math.random()*1e4|0),loai:l.id,ten:l.ten,mau:mau||l.mau,tu:bai,an:Date.now()};VTC.s.thu.push(t);VTC.luu();return{t,moi:true}};
})();
