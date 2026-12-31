// Sân chơi tự do: gõ gì cũng được, không chấm điểm, không tính vào tiến độ bài học.
(function(){
const {$,$$,thoat}=VTC,s=VTC.s;
const MAU={html:'<h1>Vườn của mình</h1>\n<p id="loi">Mèo Mun đang ngủ.</p>\n<button>Gọi mèo</button>',css:'body {\n  background-color: #fef3c7;\n  text-align: center;\n}\nbutton {\n  padding: 12px;\n  border-radius: 12px;\n}',js:'const nut = document.querySelector("button");\nconst loi = document.querySelector("#loi");\nnut.addEventListener("click", function () {\n  loi.textContent = "Meo, mình đây!";\n});',
py:'vuon = ["Mun", "Cá Vàng", "Vịt Bầu"]\nfor ten in vuon:\n    print(f"Chào {ten}")',sql:'SELECT ten, tuoi FROM thu\nWHERE tuoi >= 2;',git:'git init\ngit add .\ngit commit -m "Trang đầu tiên"\ngit log --oneline'};
const NAP={sql:{bang:{thu:{cot:['id','ten','loai','tuoi'],hang:[[1,'Mun','Mèo',3],[2,'Cá Vàng','Cá',1],[3,'Vịt Bầu','Vịt',2],[4,'Bông','Thỏ',4],[5,'Mướp','Mèo',2]]}}},git:{tep:{'index.html':'<h1>Vườn của mình</h1>','style.css':'h1 { color: teal; }'}},py:{}};
const KIEU=[['web','🌐 Trang web'],['py','🐍 Python'],['sql','📊 SQL'],['git','📸 Git']],TEN={html:'HTML',css:'CSS',js:'JavaScript',py:'Python',sql:'SQL',git:'Dòng lệnh Git'};
const THU={html:'Thêm một thẻ <img src="meo.svg" alt="Mèo"> xem sao. App đã để sẵn ảnh meo.svg cho bạn.',css:'Đổi màu nền, hoặc cho nút to gấp đôi.',js:'Đổi câu mèo trả lời, rồi bấm Gọi mèo.',py:'Thêm tên con vật của bạn vào danh sách.',sql:'Bảng thu có các cột id, ten, loai, tuoi. Thử chỉ lấy mèo.',git:'Có sẵn index.html và style.css. Thử thêm git status.'};
let dep=null;
function mo(){if(dep)dep();const o=$('#man-choi'),c=s.choi=s.choi||{kieu:'web',o:'html',ma:{}};const web=c.kieu==='web',loai=web?c.o:c.kieu;const lay=k=>c.ma[k]??MAU[k];
 const con=s.thu[s.thu.length-1],l=VTC.loai(con?con.loai:'fish');
 o.innerHTML=`<div class="nha" role="group" aria-label="Chọn thứ muốn viết">${KIEU.map(([k,t])=>`<button class="chip" data-kieu="${k}" aria-pressed="${k===c.kieu}">${t}</button>`).join('')}</div>
 <p class="viec choi-loi">Ở đây không có đề và không chấm điểm. Bạn cứ sửa rồi xem điều gì xảy ra.</p>
 <div class="lam-luoi"><div class="oled o"><div class="nhan"><span>${web?'<span class="the-tab" role="group" aria-label="Chọn phần của trang">'+['html','css','js'].map(k=>`<button class="chip" data-o="${k}" aria-pressed="${k===loai}">${TEN[k]}</button>`).join('')+'</span>':'✏️ '+TEN[loai]}</span></div><div class="cho-soan"></div><p class="mo" style="font-size:14px">💡 Thử: ${thoat(THU[loai])}</p>${web?'<button class="nut-nho" data-tai>⬇️ Tải trang này về máy</button>':''}</div>
 <div class="oled o"><div class="nhan"><span>📺 Kết quả</span><span class="ban-choi"><span class="ca-nho" aria-hidden="true"></span><span class="ban-noi"></span></span></div><div class="ket ${web?'':'an'}"></div><div class="may-in" aria-live="polite"></div></div></div>
 <div class="thanh-duoi"><div class="tra" aria-live="polite"></div><div class="hang"><button class="phu" data-ky>🔣 Ký hiệu</button><button class="phu" data-mau>↺ Về mẫu</button><button class="chinh" data-chay>▶ Chạy</button></div></div>`;
 const khung=$('.ket',o),mi=$('.may-in',o),tra=$('.tra',o),ten=con?con.ten:'Cá';let hen,hen2,dang=0,lap=false;
 $('.lam-luoi',o).classList.toggle('co-phim',matchMedia('(pointer:coarse)').matches||innerWidth<720);
 const thu=(tt,an,loi)=>{const e=$('.ca-nho',o);e.style.color=(con&&con.mau)||l.mau;e.innerHTML=VTC.veThu(l.svg,tt,(con&&con.mau)||l.mau);e.className='ca-nho '+an;$('.ban-noi',o).textContent=loi;clearTimeout(hen2);if(tt==='happy')hen2=setTimeout(()=>thu('normal','',ten),2500)};thu('normal','',ten);
 const inRa=(t,k)=>{if(t===null)return;if($('.trong',mi))mi.innerHTML='';mi.hidden=false;const e=document.createElement('div');if(k==='do')e.className='do';e.textContent=t;mi.append(e);mi.scrollTop=mi.scrollHeight};
 const gop=x=>{tra.innerHTML=`<div class="gop">${x.o?`<b>${x.o}${x.dong?', dòng '+x.dong:''}:</b> `:x.dong?`<b>Dòng ${x.dong}:</b> `:''}${VTC.chu(x.chu)}</div>`;if(!x.o||x.o===TEN[loai])sd.loi(x.dong)};
 const sd=VTC.soan($('.cho-soan',o),{loai,ma:lay(loai),ten:'Ô viết code '+TEN[loai],khiDoi:v=>{c.ma[loai]=v;tra.innerHTML='';clearTimeout(hen);hen=setTimeout(()=>{VTC.luu();if(!lap)chay(false)},web?500:1000)}});
 async function chay(bam){clearTimeout(hen);const d=++dang;lap=false;sd.loi(0);if(bam)tra.innerHTML='';
  if(bam&&web){const h=VTC.soiHtml(lay('html')),cs=VTC.soiCss(lay('css'));if(h||cs){VTC.keu('sai');return gop({...(h||cs),o:h?'HTML':'CSS'})}}
  mi.innerHTML=web?'':'<span class="trong">Kết quả sẽ hiện ở đây.</span>';mi.hidden=web;
  const r=await VTC.chayMa({loai:web?'js':loai,ma:web?lay('js'):lay(loai),html:web?`<style>${lay('css').replace(/<\/(style)/gi,'<\\/$1')}</style>`+lay('html'):undefined,nap:NAP[loai],khung,inRa,kiem:[],loiSau:x=>gop({...x,o:web?'JavaScript':''})});
  if(d!==dang||r.bo)return;if(r.loi){if(r.loi.lap)lap=true;if(bam||r.loi.lap){if(bam)VTC.keu('sai');gop({...r.loi,o:web?'JavaScript':''})}return}
  if(bam){VTC.go=0;VTC.keu('vui',l.id);thu('happy','anim-happy','Chạy được rồi!')}}
 $('[data-chay]',o).onclick=()=>chay(true);sd.o.addEventListener('keydown',e=>{if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)){e.preventDefault();chay(true)}});
 const tai=$('[data-tai]',o);if(tai)tai.onclick=taiTrang;
 $('[data-ky]',o).onclick=()=>VTC.moKy([lay(loai)],loai);
 $('[data-mau]',o).onclick=()=>{if((c.ma[loai]??MAU[loai])===MAU[loai])return VTC.bao('Ô này đang là mẫu rồi.');const cu=c.ma[loai];sd.dat(MAU[loai]);tra.innerHTML='<div class="gop goi">Đã đưa về mẫu. <button class="phu" data-lui>Lấy lại code của mình</button></div>';$('[data-lui]',tra).onclick=()=>sd.dat(cu)};
 $$('[data-kieu]',o).forEach(b=>b.onclick=()=>{c.kieu=b.dataset.kieu;VTC.luu();mo()});$$('[data-o]',o).forEach(b=>b.onclick=()=>{c.o=b.dataset.o;VTC.luu();mo()});
 dep=()=>{clearTimeout(hen);clearTimeout(hen2);dang++;$$('iframe',khung).forEach(x=>x._bo&&x._bo())};chay(false)}
// một file index.html chạy được ngay trên máy: gộp cả ba ô, ảnh có sẵn của app cũng nằm luôn trong file
function trang(){const c=s.choi.ma,l=k=>c[k]??MAU[k];return `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Trang của mình</title>
  <style>
${l('css').replace(/<\/(style)/gi,'<\\/$1')}
  </style>
</head>
<body>
${VTC.thayAnh(l('html'))}
<script>
${l('js').replace(/<\/(script)/gi,'<\\/$1')}
</`+`script>
</body>
</html>
`}
function taiTrang(){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([trang()],{type:'text/html'}));a.download='index.html';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000);VTC.bao('Đang tải index.html vào thư mục Tải xuống. Bấm đúp vào file để mở, không cần mạng.')}
VTC.choi={trang,mo,roi(){if(dep)dep();dep=null;VTC.luu()},MAU,NAP};
})();
