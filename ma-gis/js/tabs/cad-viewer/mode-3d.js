(()=>{
const $=i=>document.getElementById(i),dx=$("dx");
const box=document.createElement("div");box.hidden=true;box.style.cssText="position:absolute;inset:0;z-index:20;background:var(--bg);display:flex;flex-direction:column;gap:4px";
box.innerHTML='<div><button type="button">← Gambar CAD 2D</button></div><iframe title="Mesh, DTM, ortofoto" style="flex:1;border:0;width:100%"></iframe>';
dx.style.position="relative";dx.append(box);
const show=v=>{box.hidden=!v;box.style.display=v?"flex":"none"};show(false);
const fr=box.querySelector("iframe");let ready=false,wait=[];
const tema=()=>fr.contentWindow?.postMessage({tema:getComputedStyle(document.body).backgroundColor},"*");
const send=()=>{if(ready&&wait.length){fr.contentWindow.postMessage({files:wait},"*");wait=[]}};
addEventListener("message",e=>{if(e.source===fr.contentWindow&&e.data==="kr-ready"){ready=true;tema();send()}});
window.KR={open(files=[]){show(true);wait.push(...files);if(!fr.src)fr.src="modules/krassi-3d/index.html";tema();send()}};
$("kr3d").onclick=()=>KR.open();box.querySelector("button").onclick=()=>show(false);
["thDark","thLight"].forEach(i=>$(i).addEventListener("click",()=>setTimeout(tema)));
const note=document.createElement("dialog");note.style.cssText="max-width:440px;background:var(--bar);color:var(--ink);border:1px solid var(--acc);border-radius:12px";
note.innerHTML='<b>File yang bisa dibuka di CAD Viewer</b><p><b>.dxf</b> : DXF teks (ASCII): gambar, overlay, kontur DTM.<br><b>.str</b> : Surpac string format teks.<br><b>.mesh</b> : mesh MineScape terkompresi.<br><b>.tif</b> : GeoTIFF ortofoto.</p><p>.dwg dan STR biner tidak didukung.</p><form method="dialog"><button>Tutup</button></form>';
document.body.append(note);$("dxInfoBtn").onclick=()=>note.showModal();
})();
