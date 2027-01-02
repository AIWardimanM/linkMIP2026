/* ---------- Komposisi 3D ---------- */
(()=>{
const{$,gizmo,camBasis,veBar,save,stamp}=MG,T=window.MG3,view=$("sc"),box=$("scBox");
if(!T)return;
const MAXN=10,MAXF=50,MAXT=200,MAXTRI=2e6,MB=1048576;
const objs=[];let sel=null,ve=1,renderer,scene,camera,orbit,grid,pending=null,drag=null,busy=false;
const say=t=>$("scInfo").textContent=t;
function init(){
  if(renderer)return;
  renderer=new T.Renderer({antialias:true,alpha:true,logarithmicDepthBuffer:true,preserveDrawingBuffer:true});renderer.setPixelRatio(devicePixelRatio);
  box.prepend(renderer.domElement);
  scene=new T.Scene();camera=new T.Camera(45,1,.1,1e5);camera.position.set(30,30,45);
  const sun=new T.Sun(16777215,2);sun.position.set(1,2,1);scene.add(sun,new T.Hemi(16777215,4473924,1.4));
  orbit=new T.Orbit(camera,renderer.domElement);
  setGrid(50);
  new ResizeObserver(()=>{const w=box.clientWidth,h=box.clientHeight;if(!w||!h)return;renderer.setSize(w,h);camera.aspect=w/h;camera.updateProjectionMatrix()}).observe(box);
  (function loop(){requestAnimationFrame(loop);if(view.hidden)return;renderer.render(scene,camera);gizmo($("scGz"),...camBasis(camera))})();
}
function setGrid(size){if(grid)scene.remove(grid);grid=new T.Grid(size,20,9080728,3423049);grid.userData.size=size;scene.add(grid)}
/* posisi disimpan dalam Z-up: x timur, y utara, z elevasi */
function apply(o){
  const k=o.terrain?ve:1;
  o.root.position.set(o.x,o.z*ve,-o.y);o.root.rotation.y=o.rot*Math.PI/180;o.root.scale.set(o.s,o.s*k,o.s);
}
function bounds(o){o.root.updateMatrixWorld(true);return new T.Box3().setFromObject(o.root)}
function fit(){
  if(!objs.length)return;
  const b=bounds(objs[0]);for(const o of objs.slice(1))b.union(bounds(o));
  const c=b.getCenter(new T.V3()),s=b.getSize(new T.V3()).length()||10,d=s*1.4;
  camera.near=s/2000;camera.far=s*40;camera.updateProjectionMatrix();
  orbit.target.copy(c);camera.position.set(c.x+d*.5,c.y+d*.55,c.z+d*.7);orbit.update();
  const want=Math.pow(10,Math.ceil(Math.log10(s*1.5)));if(want!==grid.userData.size)setGrid(want);
}
function stats(gltfScene){
  let tri=0,tex=0;const seen=new Set();
  gltfScene.traverse(m=>{if(!m.isMesh)return;tri+=(m.geometry.index||m.geometry.attributes.position).count/3;
    [].concat(m.material).forEach(x=>Object.values(x).forEach(t=>{if(t?.isTexture&&!seen.has(t)){seen.add(t);tex=Math.max(tex,t.image?.width||0,t.image?.height||0)}}))});
  return{tri:Math.round(tri),tex};
}
const totals=()=>({n:objs.length,mb:objs.reduce((s,o)=>s+o.size,0)/MB,tri:objs.reduce((s,o)=>s+o.tri,0)});
async function add(files){
  if(busy)return;busy=true;init();const notes=[],loader=new T.Loader().setMeshoptDecoder(T.meshopt);
  for(const file of files){
    const t=totals();
    if(!/\.glb$/i.test(file.name)){notes.push(file.name+": bukan file .glb");continue}
    if(t.n>=MAXN){notes.push("Batas "+MAXN+" file tercapai.");break}
    if(file.size>MAXF*MB){notes.push(`${file.name}: lebih dari ${MAXF} MB, dilewati.`);continue}
    if(t.mb+file.size/MB>MAXT){notes.push(`${file.name}: total akan melebihi ${MAXT} MB, dilewati.`);continue}
    say("Membuka "+file.name+"…");
    try{
      const g=await loader.parseAsync(await file.arrayBuffer(),""),info=stats(g.scene);
      if(t.tri+info.tri>MAXTRI){notes.push(`${file.name}: total segitiga akan melebihi 2 juta, dilewati.`);continue}
      const b=new T.Box3().setFromObject(g.scene),c=b.getCenter(new T.V3()),size=b.getSize(new T.V3());
      g.scene.position.x-=c.x;g.scene.position.z-=c.z;g.scene.position.y-=b.min.y;
      const root=new T.Group();root.add(g.scene);scene.add(root);
      /* objek baru diletakkan di sebelah kanan yang sudah ada */
      let x=0;if(objs.length){let max=-1/0;for(const o of objs)max=Math.max(max,bounds(o).max.x);x=max+size.x*.6}
      const o={name:file.name,size:file.size,root,x,y:0,z:0,rot:0,s:1,lock:false,terrain:/terrain|topo|pit|disposal|surface|dtm|dsm/i.test(file.name),...info};
      const saved=pending?.find(p=>p.name===file.name&&!p.used);if(saved){saved.used=true;for(const k of["x","y","z","rot","s","lock","terrain"])if(saved[k]!==undefined)o[k]=saved[k]}
      objs.push(o);apply(o);sel=o;
      if(info.tex>2048)notes.push(`${file.name}: tekstur ${info.tex}px, di atas 2048px (bisa berat).`);
    }catch(e){notes.push(file.name+": gagal dibuka ("+e.message+")")}
  }
  busy=false;say(notes.join("\n"));render();if(!pending)fit();
}
function remove(o){
  scene.remove(o.root);o.root.traverse(m=>{m.geometry?.dispose();[].concat(m.material||[]).forEach(x=>{Object.values(x).forEach(t=>t?.isTexture&&t.dispose());x.dispose()})});
  objs.splice(objs.indexOf(o),1);if(sel===o)sel=objs[0]||null;render();
}
function render(){
  const t=totals();
  for(const[id,v,max,text]of[["N",t.n,MAXN,`${t.n} / ${MAXN}`],["B",t.mb,MAXT,`${t.mb.toFixed(1)} / ${MAXT} MB`],["T",t.tri,MAXTRI,`${(t.tri/1e6).toFixed(2)} / 2 juta`]]){
    const m=$("scM"+id);m.max=max;m.high=max*.7;m.value=v;$("scT"+id).textContent=text}
  const list=$("scList");list.textContent="";
  for(const o of objs){const r=document.createElement("div");r.className="mg-row";
    const b=document.createElement("button"),x=document.createElement("button");b.textContent=o.name+(o.terrain?" (terrain)":"")+(o.lock?" 🔒":"");b.style.flex="1";if(o===sel)b.className="mg-sel";
    b.onclick=()=>{sel=o;render()};x.textContent="×";x.setAttribute("aria-label","Hapus "+o.name);x.onclick=()=>remove(o);r.append(b,x);list.append(r)}
  $("scProp").hidden=!sel;
  if(sel){for(const k of["x","y","z","rot","s"]){const i=$("sc_"+k);if(document.activeElement!==i)i.value=+sel[k].toFixed(3);i.disabled=sel.lock}
    $("scLock").checked=sel.lock;$("scTer").checked=sel.terrain}
}
for(const k of["x","y","z","rot","s"])$("sc_"+k).oninput=e=>{const v=parseFloat(e.target.value);if(!sel||!Number.isFinite(v)||(k==="s"&&v<=0))return;sel[k]=v;apply(sel)};
$("scLock").onchange=e=>{sel.lock=e.target.checked;render()};
$("scTer").onchange=e=>{sel.terrain=e.target.checked;apply(sel);render()};
const bar=veBar(1,v=>{ve=v;objs.forEach(apply)});$("scVe").append(bar);

/* seret objek pada bidang datar setinggi dasar objek */
function ray(e){
  const r=renderer.domElement.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*2-1,y=1-(e.clientY-r.top)/r.height*2;
  camera.updateMatrixWorld();const a=new T.V3(x,y,-1).unproject(camera),b=new T.V3(x,y,1).unproject(camera);
  return{o:a,d:b.sub(a).normalize()};
}
function hitBox(ry,b){
  let t0=0,t1=1/0;for(const k of["x","y","z"]){let a=(b.min[k]-ry.o[k])/ry.d[k],c=(b.max[k]-ry.o[k])/ry.d[k];if(a>c)[a,c]=[c,a];t0=Math.max(t0,a);t1=Math.min(t1,c);if(t0>t1)return null}
  return t0;
}
const onPlane=(ry,h)=>{const t=(h-ry.o.y)/ry.d.y;return t>0?{x:ry.o.x+ry.d.x*t,z:ry.o.z+ry.d.z*t}:null};
box.addEventListener("pointerdown",e=>{
  if(!renderer||e.target!==renderer.domElement||e.button)return;
  const ry=ray(e);let best=null,bd=1/0,vol=1/0;
  for(const o of objs){if(o.lock)continue;const b=bounds(o),t=hitBox(ry,b);if(t===null)continue;
    /* objek kecil diutamakan agar alat di atas terrain tetap bisa dipilih */
    const s=b.getSize(new T.V3()),v=s.x*s.z;if(v<vol){vol=v;best=o;bd=t}}
  if(!best)return;
  sel=best;render();const h=best.root.position.y,p=onPlane(ry,h);if(!p)return;
  drag={o:best,h,dx:p.x-best.root.position.x,dz:p.z-best.root.position.z};orbit.enabled=false;box.setPointerCapture(e.pointerId);
},true);
box.addEventListener("pointermove",e=>{if(!drag)return;const p=onPlane(ray(e),drag.h);if(!p)return;drag.o.x=p.x-drag.dx;drag.o.y=-(p.z-drag.dz);apply(drag.o);render()});
const drop=()=>{if(drag){drag=null;orbit.enabled=true}};box.addEventListener("pointerup",drop);box.addEventListener("pointercancel",drop);
$("scFile").onchange=e=>{const f=[...e.target.files];e.target.value="";add(f)};
view.addEventListener("dragover",e=>e.preventDefault());view.addEventListener("drop",e=>{e.preventDefault();e.stopPropagation();add([...e.dataTransfer.files])});
$("scClear").onclick=()=>{while(objs.length)remove(objs[0]);pending=null;say("")};
$("scFit").onclick=()=>{init();fit()};
$("scSave").onclick=()=>{if(!objs.length){say("Belum ada objek.");return}
  save(JSON.stringify({jenis:"magis-susunan",ve,objek:objs.map(({name,x,y,z,rot,s,lock,terrain})=>({name,x,y,z,rot,s,lock,terrain}))},null,1),`${stamp()}_susunan-3D.json`,"application/json")};
$("scLoad").onchange=async e=>{const f=e.target.files[0];e.target.value="";if(!f)return;
  try{const j=JSON.parse(await f.text());if(j.jenis!=="magis-susunan")throw new Error("bukan file susunan");
    pending=j.objek;ve=j.ve||1;bar.children[1].value=bar.children[2].value=ve;
    for(const o of objs){const p=pending.find(p=>p.name===o.name&&!p.used);if(p){p.used=true;const{used,name,...v}=p;Object.assign(o,v)}apply(o)}
    document.activeElement?.blur();render();const miss=pending.filter(p=>!p.used).map(p=>p.name);if(!miss.length)pending=null;say(miss.length?"Tambahkan file GLB ini agar posisinya diterapkan:\n"+miss.join("\n"):"Susunan diterapkan.");
  }catch(err){say("Gagal memuat: "+err.message)}};
$("scShot").onclick=()=>{init();renderer.render(scene,camera);renderer.domElement.toBlob(b=>save(b,`${stamp()}_komposisi-3D.png`))};
new MutationObserver(()=>{if(!view.hidden)init()}).observe(view,{attributes:true,attributeFilter:["hidden"]});
render();
})();
