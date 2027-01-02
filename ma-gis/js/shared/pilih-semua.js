(()=>{
const{$,el,save}=MGX;
/* centang semua */
for(const id of["layers","dxTree","pdLayers","scList","cvList"]){const b=$(id);if(!b)continue;
 const bar=el('<div class="mg-row" style="gap:5px;margin:4px 0"><button type="button">Centang semua</button><button type="button">Hapus centang</button></div>');
 [...bar.children].forEach((x,i)=>x.onclick=()=>b.querySelectorAll("input[type=checkbox]").forEach(c=>{if(c.checked==!!i)c.click()}));
 b.before(bar);const t=()=>bar.style.display=b.querySelector("input[type=checkbox]")?"":"none";new MutationObserver(t).observe(b,{childList:true,subtree:true});t()}
})();
