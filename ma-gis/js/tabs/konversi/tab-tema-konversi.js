/* ---------- tab, tema, Konversi, Under Development ---------- */
(()=>{
const{$,save,stamp,clean}=MG;
const TABS={glb:["","Periksa model 3D dan foto 360° hingga 4 jendela."],sc:["sc","Satukan beberapa file GLB dalam satu ruang, lalu geser dan atur posisinya."],
  dxf:["dx","Buka DXF, STR, mesh, atur layer, ukur jarak dan luas."],ov:["ov","Tempelkan desain tambang di atas foto drone."],pdf:["pd","Baca koordinat dan layer peta PDF, lalu ekspor."],
  cv:["cv","Ubah format data GIS tanpa mengunggahnya."],dev:["dv","Daftar fitur yang sedang disiapkan."]};
const main=document.querySelector("main"),tabs=[...document.querySelectorAll(".tabs [data-tab]")];
function open(name){
  for(const[k,[id]]of Object.entries(TABS)){const el=id?$(id):main;el.hidden=k!==name}
  document.querySelector(".wins").hidden=name!=="glb";
  tabs.forEach(t=>t.setAttribute("aria-selected",t.dataset.tab===name));
  $("mgDesc").textContent=TABS[name][1];dispatchEvent(new Event("resize"));dispatchEvent(new CustomEvent("mgtab",{detail:name}));
}
tabs.forEach(t=>t.onclick=()=>open(t.dataset.tab));
function theme(t){document.documentElement.dataset.theme=t;$("thDark").setAttribute("aria-pressed",t==="dark");$("thLight").setAttribute("aria-pressed",t==="light");try{localStorage.setItem("magisTema",t)}catch{}}
$("thDark").onclick=()=>theme("dark");$("thLight").onclick=()=>theme("light");
let saved="dark";try{saved=localStorage.getItem("magisTema")||"dark"}catch{}
theme(saved);open("glb");

/* Konversi */
const opts=["ll",...[46,47,48,49,50,51,52,53,54].flatMap(z=>[z+"N",z+"S"])];
const label=c=>c==="ll"?"WGS 84 lat/lon":`UTM ${c} (WGS 84)`;
for(const id of["cvSrc","cvDst","tfCrs","pdCrs"]){const s=$(id);if(!s)continue;for(const c of opts)s.add(new Option(label(c),c))}
$("cvSrc").value="50N";$("cvDst").value="ll";$("tfCrs").value="50N";
const queue=[];
const say=t=>$("cvInfo").textContent=t;
function draw(){
  const q=queue.find(x=>x.sel)||queue[0],cv=$("cvCanvas");
  if(q)GEO.preview(cv,q.features);else cv.getContext("2d").clearRect(0,0,cv.width,cv.height);
  $("cvCap").textContent=q?`${q.name}: ${q.features.length} objek (${q.crs?label(q.crs):"ikut pilihan Asal"})`:"Pratinjau sebelum unduh";
}
function list(){
  const box=$("cvList");box.textContent="";
  queue.forEach((q,i)=>{const r=document.createElement("div");r.className="mg-row";const b=document.createElement("button"),x=document.createElement("button");
    b.textContent=`${q.name} · ${q.features.length} objek`;b.style.flex="1";if(q.sel)b.className="mg-sel";b.onclick=()=>{queue.forEach(a=>a.sel=a===q);list()};
    x.textContent="×";x.setAttribute("aria-label","Hapus "+q.name);x.onclick=()=>{queue.splice(i,1);list()};r.append(b,x);box.append(r)});
  draw();
}
async function addFiles(files){
  const notes=[];
  for(const f of files){say("Membaca "+f.name+"…");await new Promise(r=>setTimeout(r,20));
    try{const r=await GEO.read(f);if(!r.features.length)throw new Error("tidak ada geometri");
      queue.forEach(a=>a.sel=false);queue.push({name:f.name,features:r.features,crs:r.crs,sel:true});
      if(r.note)notes.push(`${f.name}: tidak dikonversi: ${r.note}`)}
    catch(e){notes.push(`${f.name}: ${e.message}`)}}
  say(notes.join("\n"));list();
}
const cvDel=document.createElement("button");cvDel.textContent="🗑 Hapus semua file";$("cvList").after(cvDel);cvDel.onclick=()=>{queue.length=0;list()};
$("cvFile").onchange=e=>{const f=[...e.target.files];e.target.value="";addFiles(f)};
$("cv").addEventListener("dragover",e=>e.preventDefault());$("cv").addEventListener("drop",e=>{e.preventDefault();addFiles([...e.dataTransfer.files])});
window.MG.queueFeatures=(name,features,crs)=>{queue.forEach(a=>a.sel=false);queue.push({name,features,crs,sel:true});list()};
$("cvGo").onclick=()=>{
  if(!queue.length){say("Tambahkan file dulu.");return}
  const fmt=$("cvFmt").value,done={};
  try{for(const q of queue){const r=GEO.write(q.features,fmt,clean(q.name),q.crs||$("cvSrc").value,$("cvDst").value);
      let n=r.name,i=2;while(done[n])n=r.name.replace(/(\.[^.]+)$/,`-${i++}$1`);done[n]=r.data}
    const names=Object.keys(done);
    if(names.length===1)save(done[names[0]],names[0]);else save(fflate.zipSync(done),`${stamp()}_konversi.zip`);
    say("Selesai: "+names.join(", "));
  }catch(e){say("Gagal: "+e.message)}
};
new ResizeObserver(draw).observe($("cvCanvas"));

/* gambar / PDF ke GeoTIFF dengan batas manual */
$("tfGo").onclick=async()=>{
  const f=$("tfFile").files[0],v=["tfX0","tfX1","tfY0","tfY1"].map(i=>parseFloat($(i).value)),[x0,x1,y0,y1]=v,out=t=>$("tfInfo").textContent=t;
  if(!f){out("Pilih gambar atau PDF dulu.");return}
  if(!v.every(Number.isFinite)||x1<=x0||y1<=y0){out("Isi batas dengan benar (maks lebih besar dari min).");return}
  try{out("Memproses…");await new Promise(r=>setTimeout(r,30));
    const c=document.createElement("canvas");
    if(/\.pdf$/i.test(f.name)){const doc=await pdfjsLib.getDocument({data:await f.arrayBuffer(),isEvalSupported:false}).promise,p=await doc.getPage(1),vp0=p.getViewport({scale:1});
      const vp=p.getViewport({scale:Math.min(200/72,6000/Math.max(vp0.width,vp0.height))});c.width=vp.width;c.height=vp.height;await p.render({canvasContext:c.getContext("2d"),viewport:vp}).promise;doc.destroy()}
    else{const b=await createImageBitmap(f);c.width=b.width;c.height=b.height;c.getContext("2d").drawImage(b,0,0)}
    if(c.width*c.height>4e7)throw new Error("Gambar lebih dari 40 megapiksel, perkecil dulu.");
    const img=c.getContext("2d").getImageData(0,0,c.width,c.height);
    save(GEO.geotiff(img,[(x1-x0)/c.width,0,x0,0,-(y1-y0)/c.height,y1],$("tfCrs").value),clean(f.name)+".tif","image/tiff");
    out(`Selesai: ${c.width} × ${c.height} piksel.`);
  }catch(e){out("Gagal: "+e.message)}
};

/* Under Development */
const ST=["Direncanakan","Dikerjakan","Selesai"];
let items=[["Baca file DWG","Pustaka besar, lisensi GPL. Sementara simpan sebagai DXF."],["Ribuan sistem koordinat lain","Saat ini hanya WGS 84 dan UTM"],["File berukuran gigabyte","Dibatasi memori browser"],["DOCX ke GeoTIFF","Sementara simpan ke PDF dulu"],["API konversi","Perlu server"],["Input TopoJSON dan GML","Belum dibuat"],["Teks/anotasi DXF","Teks belum digambar dan belum ikut dikonversi"]].map(([name,why])=>({name,why,s:0}));
const valid=a=>Array.isArray(a)&&a.every(x=>x&&typeof x.name==="string");
try{const j=JSON.parse(localStorage.getItem("magisFitur"));if(valid(j))items=j}catch{}
function dev(){
  try{localStorage.setItem("magisFitur",JSON.stringify(items))}catch{}
  const box=$("dvList");box.textContent="";
  items.forEach((it,i)=>{const r=document.createElement("div");r.className="mg-row";r.style.cssText="background:var(--bar);border:1px solid var(--line);border-radius:10px;padding:8px 12px";
    const t=document.createElement("div"),a=document.createElement("b"),w=document.createElement("div");t.style.flex="1 1 260px";a.textContent=it.name;w.className="mg-note";w.textContent=it.why||"";t.append(a,w);
    const s=document.createElement("button"),x=document.createElement("button");s.textContent=ST[it.s]||ST[0];s.onclick=()=>{it.s=(it.s+1)%3;dev()};
    x.textContent="×";x.setAttribute("aria-label","Hapus "+it.name);x.onclick=()=>{items.splice(i,1);dev()};r.append(t,s,x);box.append(r)});
}
$("dvAdd").onsubmit=e=>{e.preventDefault();const v=$("dvName").value.trim();if(v){items.push({name:v,why:"Ditambahkan sendiri",s:0});$("dvName").value="";dev()}};
$("dvSave").onclick=()=>save(JSON.stringify(items,null,1),`${stamp()}_daftar-fitur.json`,"application/json");
$("dvLoad").onchange=async e=>{const f=e.target.files[0];e.target.value="";if(!f)return;try{const j=JSON.parse(await f.text());if(!valid(j))throw 0;items=j;dev()}catch{alert("File daftar fitur tidak valid.")}};
dev();
})();
