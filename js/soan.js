// Ô viết code nhẹ: tô màu, số dòng, hàng phím ký tự khó gõ cho điện thoại.
(function(){
const T=VTC.thoat,b=(k,t)=>`<span class="k-${k}">${T(t)}</span>`;
const KHOA={js:'let const var if else for of in while do return function async await new true false null undefined break continue try catch throw typeof interface type export default import from class',py:'print def return if elif else for in while import from as with True False None and or not break continue',sql:'select from where order by group limit asc desc and or not join on as insert into values update set delete count sum avg min max having inner left like between in',git:'git init status add commit log restore push remote branch diff switch revert'};
KHOA.ts=KHOA.tsx=KHOA.js;
const RE={js:/(\/\/.*)|("(?:\\.|[^"\\\n])*"?|'(?:\\.|[^'\\\n])*'?|`(?:\\.|[^`\\])*`?)|(\b\d[\d.]*\b)|([A-Za-z_$][\w$]*)/g,py:/(#.*)|("(?:\\.|[^"\\\n])*"?|'(?:\\.|[^'\\\n])*'?)|(\b\d[\d.]*\b)|([A-Za-z_]\w*)/g,sql:/(--.*)|('[^'\n]*'?|"[^"\n]*"?)|(\b\d[\d.]*\b)|([A-Za-z_]\w*)/g,git:/(#.*)|("[^"\n]*"?)|(\b\d[\d.]*\b)|([A-Za-z_][\w-]*)/g};RE.ts=RE.tsx=RE.js;
function chung(s,l){const kh=new Set(KHOA[l].split(' '));let r='',i=0;for(const m of s.matchAll(RE[l])){r+=T(s.slice(i,m.index));const t=m[0];r+=m[1]?b('ghi',t):m[2]?b('chuoi',t):m[3]?b('so',t):kh.has(l==='sql'?t.toLowerCase():t)?b('khoa',t):/^\s*\(/.test(s.slice(m.index+t.length))?b('ham',t):T(t);i=m.index+t.length}return r+T(s.slice(i))}
function html(s){let r='',i=0;for(const m of s.matchAll(/<!--[\s\S]*?(?:-->|$)|<\/?[a-zA-Z!][^>\n]*>?/g)){r+=T(s.slice(i,m.index));const t=m[0];if(t.startsWith('<!--'))r+=b('ghi',t);else{const k=/^(<\/?!?[\w-]+)([\s\S]*?)(>?)$/.exec(t);r+=k?b('the',k[1])+k[2].replace(/("[^"]*"?|'[^']*'?)|([\w-]+)|([^"'\w-]+)/g,(_,c,n,x)=>c?b('chuoi',c):n?b('tt',n):T(x))+b('the',k[3]):T(t)}i=m.index+t.length}return r+T(s.slice(i))}
function css(s){let r='',i=0;for(const m of s.matchAll(/(\/\*[\s\S]*?(?:\*\/|$))|("[^"\n]*"?)|(#[0-9a-fA-F]{3,8}\b|-?\b\d[\d.]*(?:px|rem|em|%|fr|vh|vw)?)|([\w-]+)(?=\s*:[^{]*?[;}\n])|([.#@]?[\w-]+)(?=[^;{}]*\{)/g)){r+=T(s.slice(i,m.index));r+=b(m[1]?'ghi':m[2]?'chuoi':m[3]?'so':m[4]?'tt':'the',m[0]);i=m.index+m[0].length}return r+T(s.slice(i))}
VTC.toMau=(s,l)=>l==='html'?html(s):l==='css'?css(s):RE[l]?chung(s,l):T(s);
const PHIM={html:['<','>','/','=','"','-'],css:['{','}',':',';','.','#','-'],js:['{','}','(',')','=','"',';','<','>','+','`','$'],ts:['{','}','(',')','=','"',':',';','|','[',']'],tsx:['<','>','/','{','}','(',')','=','"',';','[',']'],py:['(',')','"',':','=','[',']','_','+','#'],sql:['*',"'",'=','>','<',';','(',')',','],git:['"','-','.','git ','/']};
VTC.phimCho=l=>[...new Set([...(PHIM[l]||PHIM.html),...(l==='html'?['{','}',';']:[])])];
VTC.soan=function(o,{loai,ma,khiDoi,ten}){
 o.innerHTML=`<div class="soan"><div class="so" aria-hidden="true"></div><div class="cuon"><div class="lop"><pre aria-hidden="true"></pre><textarea spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" wrap="off"></textarea></div></div></div><div class="phim" role="group" aria-label="Ký tự khó gõ">${VTC.phimCho(loai).map(k=>`<button type="button" data-k="${T(k)}" aria-label="Gõ ${T(k)}">${T(k.trim())}</button>`).join('')}</div>`;
 const t=VTC.$('textarea',o),p=VTC.$('pre',o),so=VTC.$('.so',o);t.value=ma;t.setAttribute('aria-label',ten||'Ô viết code');let loi=0;
 const ve=()=>{const d=t.value.split('\n');let h=VTC.toMau(t.value,loai);if(loi){h=h.split('\n').map((x,i)=>i===loi-1&&!/<span[^>]*>[^<]*$/.test(x)?`<span class="dong-loi">${x||' '}</span>`:x).join('\n')}p.innerHTML=h+'\n';so.innerHTML=d.map((_,i)=>i===loi-1?`<span class="loi">${i+1}</span>`:i+1).join('\n')};
 const chen=k=>{t.focus({preventScroll:true});let ok=false;try{ok=document.execCommand('insertText',false,k)}catch(e){}if(!ok){t.setRangeText(k,t.selectionStart,t.selectionEnd,'end');t.dispatchEvent(new Event('input'))}};
 t.addEventListener('input',()=>{VTC.go=Date.now();loi=0;ve();khiDoi&&khiDoi(t.value)});
 t.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing&&!e.ctrlKey&&!e.metaKey){const d=t.value.slice(0,t.selectionStart).split('\n').pop(),l=/^\s*/.exec(d)[0]+(/[{(:]\s*$/.test(d)&&loai!=='html'&&loai!=='sql'?(loai==='py'?'    ':'  '):'');if(l){e.preventDefault();chen('\n'+l)}}});
 VTC.$('.phim',o).addEventListener('pointerdown',e=>{const k=e.target.closest('button');if(k){e.preventDefault();chen(k.dataset.k)}});
 VTC.$('.phim',o).addEventListener('click',e=>{const k=e.target.closest('button');if(k&&e.detail===0)chen(k.dataset.k)});
 ve();
 return{lay:()=>t.value,dat:v=>{t.value=v;loi=0;ve();khiDoi&&khiDoi(v)},loi:n=>{loi=n||0;ve()},o:t}};
})();
