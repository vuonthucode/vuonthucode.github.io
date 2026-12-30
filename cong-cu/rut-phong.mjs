// Rút gọn phông Be Vietnam Pro (giấy phép OFL): chỉ giữ chữ Việt + Latin, đóng gói WOFF.
import fs from 'fs';import zlib from 'zlib';
const [,,vao,ra]=process.argv;const b=fs.readFileSync(vao);
const n=b.readUInt16BE(4),T={};for(let i=0;i<n;i++){const o=12+i*16;T[b.toString('latin1',o,o+4)]=b.subarray(b.readUInt32BE(o+8),b.readUInt32BE(o+8)+b.readUInt32BE(o+12))}
const giu=c=>(c>=32&&c<=126)||(c>=160&&c<=255)||[258,259,272,273,296,297,360,361,416,417,431,432,8211,8212,8216,8217,8220,8221,8226,8230,8592,8594,8595,8593,8722,8363].includes(c)||(c>=7840&&c<=7929);
const cm=T.cmap;let sub;for(let i=0;i<cm.readUInt16BE(2);i++){const o=cm.readUInt32BE(8+i*8);if(cm.readUInt16BE(o)===4)sub=cm.subarray(o)}
const sc=sub.readUInt16BE(6)/2,map=[];for(let i=0;i<sc;i++){const e=sub.readUInt16BE(14+i*2),s=sub.readUInt16BE(16+sc*2+i*2),d=sub.readInt16BE(16+sc*4+i*2),rp=16+sc*6+i*2,r=sub.readUInt16BE(rp);
for(let c=s;c<=e&&c<65535;c++){let g=r?sub.readUInt16BE(rp+r+(c-s)*2):c;if(g)g=(g+d)&65535;if(g&&giu(c))map.push([c,g])}}
const lf=T.head.readInt16BE(50),ng=T.maxp.readUInt16BE(4),loc=i=>lf?T.loca.readUInt32BE(i*4):T.loca.readUInt16BE(i*2)*2;
const can=new Set([0]);const them=g=>{if(can.has(g)&&g)return;can.add(g);const s=loc(g),e=loc(g+1);if(e<=s)return;const q=T.glyf.subarray(s,e);if(q.readInt16BE(0)<0){let p=10,f;do{f=q.readUInt16BE(p);them(q.readUInt16BE(p+2));p+=4+(f&1?4:2)+(f&8?2:f&64?4:f&128?8:0)}while(f&32)}};
map.forEach(m=>them(m[1]));
// đánh số lại ký tự
const cu=[...can].sort((a,b)=>a-b),moi=new Map(cu.map((g,i)=>[g,i]));const gl=[],lo=[0];let t=0;
for(const g of cu){let q=Buffer.from(T.glyf.subarray(loc(g),loc(g+1)));if(q.length&&q.readInt16BE(0)<0){let p=10,f;do{f=q.readUInt16BE(p);q.writeUInt16BE(moi.get(q.readUInt16BE(p+2)),p+2);p+=4+(f&1?4:2)+(f&8?2:f&64?4:f&128?8:0)}while(f&32)}
while(q.length%4)q=Buffer.concat([q,Buffer.alloc(1)]);gl.push(q);t+=q.length;lo.push(t)}
const nh=T.hhea.readUInt16BE(34),hm=Buffer.alloc(cu.length*4);cu.forEach((g,i)=>{const k=Math.min(g,nh-1);hm.writeUInt16BE(T.hmtx.readUInt16BE(k*4),i*4);hm.writeInt16BE(g<nh?T.hmtx.readInt16BE(g*4+2):T.hmtx.readInt16BE(nh*4+(g-nh)*2),i*4+2)});
map.sort((a,b)=>a[0]-b[0]);const seg=[];for(const [c,g0] of map){const g=moi.get(g0),l=seg.at(-1);if(l&&l.e===c-1&&g-c===l.d)l.e=c;else seg.push({s:c,e:c,d:g-c})}seg.push({s:65535,e:65535,d:1});
const k=seg.length,f4=Buffer.alloc(16+k*8);const p2=2**Math.floor(Math.log2(k));[4,f4.length,0,k*2,p2*2,Math.log2(p2),k*2-p2*2].forEach((v,i)=>f4.writeUInt16BE(v,i*2));
seg.forEach((s,i)=>{f4.writeUInt16BE(s.e,14+i*2);f4.writeUInt16BE(s.s,16+k*2+i*2);f4.writeUInt16BE(s.d&65535,16+k*4+i*2)});
const ch=Buffer.alloc(12);ch.writeUInt16BE(1,2);ch.writeUInt16BE(3,4);ch.writeUInt16BE(1,6);ch.writeUInt32BE(12,8);
const L=Buffer.alloc(lo.length*4);lo.forEach((v,i)=>L.writeUInt32BE(v,i*4));
const head=Buffer.from(T.head);head.writeInt16BE(1,50);head.writeUInt32BE(0,8);const mx=Buffer.from(T.maxp);mx.writeUInt16BE(cu.length,4);const hh=Buffer.from(T.hhea);hh.writeUInt16BE(cu.length,34);
const post=Buffer.alloc(32);T.post.copy(post,0,0,32);post.writeUInt32BE(0x30000,0);
const R={'OS/2':T['OS/2'],cmap:Buffer.concat([ch,f4]),glyf:Buffer.concat(gl),head,hhea:hh,hmtx:hm,loca:L,maxp:mx,name:T.name,post};
const cs=q=>{let s=0;for(let i=0;i<q.length;i+=4){let v=0;for(let j=0;j<4;j++)v=v*256+(q[i+j]||0);s=(s+v)>>>0}return s};
const ks=Object.keys(R).sort(),h=Buffer.alloc(44+ks.length*20);let off=h.length,tong=12+ks.length*16;const tb=[];
// tổng kiểm của cả phông
{const p=2**Math.floor(Math.log2(ks.length)),d=Buffer.alloc(12+ks.length*16);d.writeUInt32BE(0x10000,0);d.writeUInt16BE(ks.length,4);d.writeUInt16BE(p*16,6);d.writeUInt16BE(Math.log2(p),8);d.writeUInt16BE(ks.length*16-p*16,10);let o=d.length,s=0;ks.forEach((x,i)=>{const q=R[x],c=cs(q),z=12+i*16;d.write(x,z,'latin1');d.writeUInt32BE(c,z+4);d.writeUInt32BE(o,z+8);d.writeUInt32BE(q.length,z+12);o+=(q.length+3)&~3;s=(s+c)>>>0});s=(s+cs(d))>>>0;const hd=cs(head);head.writeUInt32BE((0xB1B0AFBA-s)>>>0,8);R.hd=hd}
ks.forEach((x,i)=>{const q=R[x];let z=zlib.deflateSync(q,{level:9});if(z.length>=q.length)z=q;const o=44+i*20;h.write(x,o,'latin1');h.writeUInt32BE(off,o+4);h.writeUInt32BE(z.length,o+8);h.writeUInt32BE(q.length,o+12);h.writeUInt32BE(x==='head'?R.hd:cs(q),o+16);const pd=Buffer.alloc((4-z.length%4)%4);tb.push(z,pd);off+=z.length+pd.length;tong+=(q.length+3)&~3});
h.write('wOFF',0,'latin1');h.writeUInt32BE(0x10000,4);h.writeUInt32BE(off,8);h.writeUInt16BE(ks.length,12);h.writeUInt32BE(tong,16);h.writeUInt16BE(1,20);
fs.writeFileSync(ra,Buffer.concat([h,...tb]));console.log(ra,cu.length,'ký tự',off,'byte');
