// Tiếng tạo ngay trong trình duyệt bằng Web Audio. Không có file nhạc. Mỗi tiếng dưới 1 giây.
(function(){
// một nốt: [các tần số trượt qua], dài, bắt đầu
const G={
 fish:{o:'sine',n:[[[320,720],.07,0],[[420,860],.07,.11],[[360,980],.09,.22]]},
 cat:{o:'triangle',l:2200,n:[[[520,840,470],.38,0]]},
 dog:{o:'sawtooth',l:850,n:[[[270,150],.11,0],[[290,150],.12,.19]]},
 rabbit:{o:'sine',n:[[[1050,1400],.05,0],[[1150,1500],.05,.1]]},
 turtle:{o:'triangle',l:900,n:[[[190,165],.26,0]]},
 crab:{o:'square',l:1500,n:[[[880,820],.03,0],[[980,900],.03,.08],[[880,820],.03,.16]]},
 duck:{o:'sawtooth',l:1300,q:4,n:[[[430,300],.12,0],[[450,300],.13,.18]]},
 owl:{o:'sine',n:[[[390,360],.16,0],[[400,345],.3,.24]]},
 snail:{o:'sine',n:[[[240,340],.3,0]]},
 jelly:{o:'sine',n:[[[660,700],.14,0],[[880,920],.14,.12],[[1100,1050],.18,.24]]},
 penguin:{o:'square',l:1000,n:[[[330,540,340],.2,0],[[360,560],.12,.24]]},
 fox:{o:'triangle',n:[[[700,1180],.08,0],[[760,1250],.08,.13]]},
 den:{o:'sine',n:[[[520,1040],.12,0],[[780,1560],.18,.14]]},
 rong:{o:'sawtooth',l:700,n:[[[130,210,120],.36,0]]},
 lan:{o:'triangle',n:[[[784,784],.08,0],[[988,988],.08,.09],[[1175,1175],.2,.18]]},
 phuong:{o:'sine',n:[[[900,1500,1100],.2,0],[[1200,1900],.18,.22]]}
};
// mỗi động tác: 3 biến thể [cao độ, nhanh chậm, số lần, thêm]
const D={
 chao:[[1,1,1],[1.1,.9,1],[.92,1.1,1]],
 an:[[1.05,.7,1,'nham'],[.95,.75,1,'nham2'],[1.15,.65,1,'nham3']],
 xoa:[[.9,1.1,1,'ru'],[1,1.2,1,'ru2'],[.85,1,1,'ru3']],
 bung:[[1.2,.6,2],[1.32,.55,2],[1.1,.65,2]],
 chong:[[.9,1.1,1,'lang'],[1.05,1,1,'lang2'],[.8,1.2,1,'lang3']],
 vui:[[1.2,.8,2],[1.3,.75,2],[1.12,.85,2]]
};
const N={dung:[[523,659,784],[587,740,880],[494,622,831]],nhan:[[523,784,1047,1319],[440,659,880,1109],[587,784,988,1175]],thuthach:[[523,659,784,1047,1319],[587,740,880,1175,1480],[494,622,740,988,1245]],sai:[[294,277],[311,294],[277,262]]};
const TOI_DA=.95;
function not(c,ra,o,f,t,d,g,l,q){const s=c.createOscillator(),a=c.createGain();s.type=o;s.frequency.setValueAtTime(f[0],t);f.slice(1).forEach((x,i)=>s.frequency.linearRampToValueAtTime(x,t+d*(i+1)/(f.length-1)));
 a.gain.setValueAtTime(0,t);a.gain.linearRampToValueAtTime(g,t+Math.min(.015,d/3));a.gain.setValueAtTime(g,t+d*.6);a.gain.linearRampToValueAtTime(0,t+d);
 if(l){const b=c.createBiquadFilter();b.type='lowpass';b.frequency.value=l;if(q)b.Q.value=q;s.connect(b);b.connect(a)}else s.connect(a);a.connect(ra);s.start(t);s.stop(t+d+.01)}
// Đặt tiếng vào bất kỳ AudioContext nào (để kiểm tra bằng máy được). Trả về độ dài.
function ve(c,ra,ten,loai,b,t0){
 let het=0;const them=(o,f,t,d,g,l,q)=>{if(t+d>TOI_DA){d=TOI_DA-t;if(d<.02)return}not(c,ra,o,f,t0+t,d,g,l,q);het=Math.max(het,t+d)};
 if(N[ten]){const n=N[ten][b];if(ten==='sai'){n.forEach((f,i)=>them('sine',[f],i*.09,.1,.028));return het}
  const buoc=ten==='thuthach'?.13:.085;n.forEach((f,i)=>them('triangle',[f],i*buoc,i===n.length-1?.24:.11,.11));
  if(ten==='nhan'&&G[loai]){const k=G[loai];k.n.slice(0,2).forEach(([f,d,s])=>them(k.o,f,.52+s*.8,d*.8,.08,k.l,k.q))}return het}
 const k=G[loai]||G.fish,[cao,nhip,lan,them2]=(D[ten]||D.chao)[b];const g=k.o==='sawtooth'||k.o==='square'?.07:.12;let t=0;
 if(them2&&them2.startsWith('nham')){const m=them2==='nham2'?3:2;for(let i=0;i<m;i++){them('triangle',[them2==='nham3'?260:210,120],t,.05,.12,900);t+=.1}}
 const dai=Math.max(...k.n.map(x=>x[1]+x[2]));
 for(let r=0;r<lan;r++)k.n.forEach(([f,d,s])=>{let q=f.map(x=>x*cao*(1+r*.12));if(them2&&them2.startsWith('lang')){const w=them2==='lang2'?.25:.16;q=[q[0],q[0]*(1+w),q[0]*(1-w),q[0]*(1+w/2),q[0]*(1-w)];d=Math.max(d,.22)}them(k.o,q,t+(s+r*(dai+.05))*nhip,d*nhip,g,k.l,k.q)});
 if(them2&&them2.startsWith('ru')){const f=them2==='ru2'?62:them2==='ru3'?48:54;for(let i=0;i<9;i++)them('triangle',[f*2.4,f*1.8],.3+i*.065,.05,.1,400)}
 return het}
let c=null,ra=null,goc=0,truoc={},ban=0;
VTC.go=0;// lần gõ phím gần nhất
VTC.keu=function(ten,loai){
 if(!VTC.s.tuy.tieng)return false;
 // đang gõ thì im, trừ tiếng của chính nút vừa bấm
 if(Date.now()-VTC.go<900)return false;
 try{c=c||new (window.AudioContext||window.webkitAudioContext)();if(c.state==='suspended')c.resume();
 const bay=c.currentTime;
 if(ra&&bay<goc){if(ten==='chao'||ten==='sai')return false;ra.gain.cancelScheduledValues(bay);ra.gain.setTargetAtTime(0,bay,.012)}// tiếng cũ nhường chỗ
 const g=c.createGain();g.gain.value=1;g.connect(c.destination);ra=g;
 const k=ten+(loai||'');let b;do b=Math.random()*3|0;while(b===truoc[k]);truoc[k]=b;
 const t=bay+(goc>bay?.05:.01),d=ve(c,g,ten,loai,b,t);goc=t+d;VTC.keuCuoi={ten,loai,b,d,luc:Date.now()};return true}catch(e){return false}};
VTC.tieng={ve,G,D,N};
})();
