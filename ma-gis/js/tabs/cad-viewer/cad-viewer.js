(()=>{
const $=id=>document.getElementById(id),dx=$("dx"),cv=$("dxCv");
const files=[],view={k:1,cx:0,cy:0};let hover=null,pinned=null,queued=false;
const visible=(f,p)=>f.on&&f.layers.get(p.layer).on;
function bbox(pts){let x0=1/0,y0=1/0,x1=-1/0,y1=-1/0;for(const q of pts){if(q[0]<x0)x0=q[0];if(q[0]>x1)x1=q[0];if(q[1]<y0)y0=q[1];if(q[1]>y1)y1=q[1]}return[x0,y0,x1,y1]}
function fit(list){
  const b=[1/0,1/0,-1/0,-1/0];
  for(const f of list||files)for(const p of f.polys)if(list||visible(f,p)){b[0]=Math.min(b[0],p.bb[0]);b[1]=Math.min(b[1],p.bb[1]);b[2]=Math.max(b[2],p.bb[2]);b[3]=Math.max(b[3],p.bb[3])}
  if(!Number.isFinite(b[0])||!cv.clientWidth)return;
  view.cx=(b[0]+b[2])/2;view.cy=(b[1]+b[3])/2;view.k=Math.min(cv.clientWidth/(b[2]-b[0]||1),cv.clientHeight/(b[3]-b[1]||1))*.9;draw();
}
const sx=x=>(x-view.cx)*view.k+cv.clientWidth/2,sy=y=>cv.clientHeight/2-(y-view.cy)*view.k;
const wx=x=>(x-cv.clientWidth/2)/view.k+view.cx,wy=y=>view.cy-(y-cv.clientHeight/2)/view.k;
function draw(){if(queued||dx.hidden)return;queued=true;requestAnimationFrame(()=>{queued=false;paint()})}
function paint(){
  const dpr=devicePixelRatio||1,w=cv.clientWidth,h=cv.clientHeight;
  if(cv.width!==Math.round(w*dpr)||cv.height!==Math.round(h*dpr)){cv.width=Math.round(w*dpr);cv.height=Math.round(h*dpr)}
  const g=cv.getContext("2d");g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,w,h);
  if(mode3d){paint3d(g,w,h);return}
  const x0=wx(0),x1=wx(w),y0=wy(h),y1=wy(0),groups=new Map();
  for(const f of files)for(const p of f.polys){if(!visible(f,p)||p.bb[2]<x0||p.bb[0]>x1||p.bb[3]<y0||p.bb[1]>y1)continue;const k=p.sel?"#ff00ff":p.color;let a=groups.get(k);if(!a)groups.set(k,a=[]);a.push(p)}
  g.lineWidth=1;
  for(const[col,list]of groups){g.strokeStyle=col;g.beginPath();
    for(const p of list){const q=p.pts;if(q.length===1){const x=sx(q[0][0]),y=sy(q[0][1]);g.moveTo(x-3,y);g.lineTo(x+3,y);g.moveTo(x,y-3);g.lineTo(x,y+3);continue}
      g.moveTo(sx(q[0][0]),sy(q[0][1]));for(let i=1;i<q.length;i++)g.lineTo(sx(q[i][0]),sy(q[i][1]))}
    g.stroke();g.fillStyle=col;g.font="12px sans-serif";for(const p of list)if(p.text)g.fillText(p.text,sx(p.pts[0][0])+4,sy(p.pts[0][1])-3)}
  overlay(g);
  const s=pinned||hover;
  if(s&&visible(s.f,s.p)){const q=s.p.pts;g.strokeStyle="rgba(255,255,255,.55)";g.lineWidth=2;g.beginPath();q.forEach((v,i)=>i?g.lineTo(sx(v[0]),sy(v[1])):g.moveTo(sx(v[0]),sy(v[1])));g.stroke();
    const a=q[s.i],b=q[s.i+1]||a;g.strokeStyle="#ffe600";g.lineWidth=4;g.beginPath();g.moveTo(sx(a[0]),sy(a[1]));g.lineTo(sx(b[0]),sy(b[1]));g.stroke();
    g.font="bold 13px sans-serif";g.fillStyle="#ffe600";[[a,"A"],[b,"B"]].slice(0,q.length>1?2:1).forEach(([v,n])=>{g.beginPath();g.arc(sx(v[0]),sy(v[1]),4,0,7);g.fill();g.fillText(n,sx(v[0])+6,sy(v[1])-6)})}
}
function pick(mx,my){
  const X=wx(mx),Y=wy(my),tol=8/view.k;let best=null,bd=tol*tol,bz=-1/0;
  for(const f of files)for(const p of f.polys){
    if(!visible(f,p)||p.bb[0]-tol>X||p.bb[2]+tol<X||p.bb[1]-tol>Y||p.bb[3]+tol<Y)continue;
    const q=p.pts;
    for(let i=0;i<Math.max(1,q.length-1);i++){const a=q[i],b=q[i+1]||a,ux=b[0]-a[0],uy=b[1]-a[1],L=ux*ux+uy*uy,t=L?Math.max(0,Math.min(1,((X-a[0])*ux+(Y-a[1])*uy)/L)):0;
      const d=(a[0]+ux*t-X)**2+(a[1]+uy*t-Y)**2,z=a[2]+(b[2]-a[2])*t;
      /* garis bertumpuk: ambil elevasi tertinggi */
      if(d<bd-1e-9||(Math.abs(d-bd)<=1e-9&&z>bz)){bd=d;bz=z;best={f,p,i}}}}
  return best;
}
const fmt=(v,d=3)=>v.toFixed(d);
function showProp(){
  const s=pinned||hover,box=$("dxProp");
  if(!s||!visible(s.f,s.p)){box.hidden=true;return}
  const q=s.p.pts,a=q[s.i],b=q[s.i+1],rows=[],point=v=>["X "+fmt(v[0]),"Y "+fmt(v[1]),"Z "+fmt(v[2])];
  if(!b)rows.push(["Titik",...point(a)]);
  else{
    const ex=b[0]-a[0],ey=b[1]-a[1],ez=b[2]-a[2],h=Math.hypot(ex,ey);
    rows.push(["A",...point(a)],["B",...point(b)],["Length",fmt(h)+" m (datar)"],["Length 3D",fmt(Math.hypot(h,ez))+" m"],["Angle",fmt((Math.atan2(ey,ex)*180/Math.PI+360)%360,2)+"°"],["Beda tinggi",(ez>0?"+":"")+fmt(ez)+" m"],["Grade",h>1e-9?fmt(ez/h*100,2)+" %":"–"]);
  }
  if(q.length>2){
    let len=0,area=0,z0=1/0,z1=-1/0;
    q.forEach((v,i)=>{z0=Math.min(z0,v[2]);z1=Math.max(z1,v[2]);if(i){const u=q[i-1];len+=Math.hypot(v[0]-u[0],v[1]-u[1]);area+=(u[0]-q[0][0])*(v[1]-q[0][1])-(v[0]-q[0][0])*(u[1]-q[0][1])}});
    const closed=Math.hypot(q[0][0]-q.at(-1)[0],q[0][1]-q.at(-1)[1])<1e-6;
    rows.push([closed?"Poligon":"Polyline",(closed?"Keliling ":"Panjang ")+fmt(len)+" m"]);
    if(closed)rows.push(["Luas datar",fmt(Math.abs(area)/2,2)+" m²"]);
    rows.push(["Elevasi",z1-z0<1e-6?fmt(z0)+" m (rata)":fmt(z0)+" – "+fmt(z1)+" m"]);
  }
  box.textContent="";box.hidden=false;
  const head=document.createElement("header"),title=document.createElement("span"),btn=document.createElement("button"),t=document.createElement("table");
  title.textContent=`Segment · ${s.p.layer} · ${s.f.name}`;btn.textContent=pinned?"Pinned · Esc":"Klik untuk pin";btn.onclick=unpin;head.append(title,btn);
  for(const[k,...vals]of rows){const tr=t.insertRow(),th=document.createElement("th");th.textContent=k;tr.append(th);vals.forEach(v=>{const td=tr.insertCell();td.textContent=v;if(vals.length===1)td.colSpan=3})}
  box.append(head,t);
}
function unpin(){pinned=hover=null;showProp();draw()}
addEventListener("keydown",e=>{if(e.key==="Escape"&&!dx.hidden)unpin()});

/* interaksi: satu jari/tetikus geser, dua jari cubit */
const pts=new Map();let moved=false,start=null;
const at=e=>{const r=cv.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
function zoom(mx,my,s){const X=wx(mx),Y=wy(my);view.k*=s;view.cx+=X-wx(mx);view.cy+=Y-wy(my);draw()}
cv.addEventListener("wheel",e=>{e.preventDefault();zoom(...at(e),Math.exp(-e.deltaY*.0015))},{passive:false});
cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);pts.set(e.pointerId,at(e));if(pts.size===1){start=at(e);moved=false}else moved=true};
cv.onpointermove=e=>{
  const p=at(e),old=pts.get(e.pointerId);$("dxPos").textContent=files.length?`X ${fmt(wx(p[0]))}  Y ${fmt(wy(p[1]))}`:"";
  if(!old){if(!pinned){const h=pick(...p);if(h?.p!==hover?.p||h?.i!==hover?.i){hover=h;showProp();draw()}}return}
  if(pts.size===2){const o=[...pts].find(x=>x[0]!==e.pointerId)[1],d0=Math.hypot(old[0]-o[0],old[1]-o[1]),d1=Math.hypot(p[0]-o[0],p[1]-o[1]);pts.set(e.pointerId,p);if(d0&&d1)zoom((p[0]+o[0])/2,(p[1]+o[1])/2,d1/d0);return}
  if(!moved&&Math.hypot(p[0]-start[0],p[1]-start[1])<5)return;
  moved=true;view.cx-=(p[0]-old[0])/view.k;view.cy+=(p[1]-old[1])/view.k;pts.set(e.pointerId,p);draw();
};
cv.onpointerup=e=>{if(pts.delete(e.pointerId)&&!moved&&!pts.size){pinned=pick(...at(e));hover=null;showProp();draw()}};
cv.onpointercancel=e=>pts.delete(e.pointerId);

/* ---------- ukur jarak/luas dan tampilan 3D (bagian dari DXF viewer) ---------- */
let mode3d=false,tool=null,mpts=[],yaw=0,tilt=35,vex=1,k3=1,pan=[0,0],mid=[0,0,0],drag3=null;
const cbox=cv.parentElement,gz=document.createElement("canvas"),res=document.createElement("div");
gz.className="gizmo";res.className="mres";res.hidden=true;cbox.append(gz,res);
const veb=MG.veBar(1,v=>{vex=v;draw()});veb.classList.add("dxve");veb.hidden=true;cbox.append(veb);
const basis=()=>{const a=yaw*Math.PI/180,p=(mode3d?tilt:90)*Math.PI/180;if(!mode3d)return[[1,0,0],[0,1,0]];
  return[[Math.cos(a),-Math.sin(a),0],[Math.sin(a)*Math.sin(p),Math.cos(a)*Math.sin(p),Math.cos(p)]]};
function paint3d(g,w,h){
  const[r,u]=basis(),P=q=>{const x=q[0]-mid[0],y=q[1]-mid[1],z=(q[2]-mid[2])*vex;return[w/2+pan[0]+(r[0]*x+r[1]*y)*k3,h/2+pan[1]-(u[0]*x+u[1]*y+u[2]*z)*k3]};
  const groups=new Map();for(const f of files)for(const p of f.polys){if(!visible(f,p))continue;const k=p.sel?"#ff00ff":p.color;if(!groups.has(k))groups.set(k,[]);groups.get(k).push(p)}
  g.lineWidth=1;for(const[col,list]of groups){g.strokeStyle=col;g.beginPath();for(const p of list){p.pts.forEach((q,i)=>{const s=P(q);i?g.lineTo(s[0],s[1]):g.moveTo(s[0],s[1])});if(p.pts.length===1){const s=P(p.pts[0]);g.rect(s[0]-1,s[1]-1,2,2)}}g.stroke()}
}
function overlay(g){
  if(!mpts.length)return;g.save();g.strokeStyle=g.fillStyle="#ffffff";g.lineWidth=2;g.setLineDash([6,4]);g.beginPath();
  mpts.forEach((q,i)=>i?g.lineTo(sx(q[0]),sy(q[1])):g.moveTo(sx(q[0]),sy(q[1])));if(tool==="area"&&mpts.length>2)g.closePath();g.stroke();g.setLineDash([]);
  for(const q of mpts){g.beginPath();g.arc(sx(q[0]),sy(q[1]),3.5,0,7);g.fill()}g.restore();
}
function report(){
  res.hidden=!tool;if(!tool)return;
  const seg=(a,b)=>Math.hypot(b[0]-a[0],b[1]-a[1]);let len=0,l3=0,z=true,area=0;
  mpts.forEach((q,i)=>{if(q[2]===null)z=false;if(i){const a=mpts[i-1];len+=seg(a,q);if(a[2]!==null&&q[2]!==null)l3+=Math.hypot(seg(a,q),q[2]-a[2]);
    area+=(a[0]-mpts[0][0])*(q[1]-mpts[0][1])-(q[0]-mpts[0][0])*(a[1]-mpts[0][1])}});
  let t=tool==="dist"?"Ukur jarak: klik titik-titik (menempel ke vertex)":"Ukur luas: klik minimal 3 titik";
  if(mpts.length>1){
    if(tool==="dist"){t=`Jarak datar: ${len.toFixed(2)} m`;if(z){t+=`\nJarak 3D: ${l3.toFixed(2)} m`;const a=mpts.at(-2),b=mpts.at(-1),h=seg(a,b);if(h>1e-9)t+=`\nGrade segmen akhir: ${((b[2]-a[2])/h*100).toFixed(2)} %`}}
    else if(mpts.length>2)t=`Luas datar: ${(Math.abs(area)/2).toFixed(2)} m² (${(Math.abs(area)/2e4).toFixed(4)} ha)\nKeliling: ${(len+seg(mpts.at(-1),mpts[0])).toFixed(2)} m`;
  }
  res.style.whiteSpace="pre-line";res.textContent=t;
}
function setTool(t){
  tool=tool===t?null:t;mpts=[];if(tool&&mode3d)set3d(false);
  $("mDist").setAttribute("aria-pressed",tool==="dist");$("mArea").setAttribute("aria-pressed",tool==="area");report();draw();
}
function set3d(on){
  if(on){
    const b=[1/0,1/0,-1/0,-1/0];let z=0,n=0;
    for(const f of files)for(const p of f.polys)if(visible(f,p)){b[0]=Math.min(b[0],p.bb[0]);b[1]=Math.min(b[1],p.bb[1]);b[2]=Math.max(b[2],p.bb[2]);b[3]=Math.max(b[3],p.bb[3]);for(const q of p.pts){z+=q[2];n++}}
    if(!n){$("dxInfo").textContent="Tambahkan DXF dulu.";return}
    mid=[(b[0]+b[2])/2,(b[1]+b[3])/2,z/n];k3=Math.min(cv.clientWidth,cv.clientHeight)/(Math.hypot(b[2]-b[0],b[3]-b[1])||1)*.95;pan=[0,0];yaw=0;tilt=35;
    if(tool)setTool(tool);unpin();
  }
  mode3d=on;veb.hidden=!on;$("m3d").setAttribute("aria-pressed",on);$("m3d").textContent=on?"Kembali ke 2D":"Tampilan 3D";draw();
}
$("mDist").onclick=()=>setTool("dist");$("mArea").onclick=()=>setTool("area");$("mClear").onclick=()=>{mpts=[];report();draw()};$("m3d").onclick=()=>set3d(!mode3d);
addEventListener("keydown",e=>{if(e.key==="Escape"&&!dx.hidden&&tool)setTool(tool)});
/* mode 3D: tangkap sebelum penangan 2D */
cbox.addEventListener("pointerdown",e=>{if(!mode3d||e.target!==cv)return;e.stopPropagation();cv.setPointerCapture(e.pointerId);drag3=[e.clientX,e.clientY,e.shiftKey||e.button===2]},true);
cbox.addEventListener("pointermove",e=>{if(!mode3d||e.target!==cv)return;e.stopPropagation();if(!drag3)return;const ax=e.clientX-drag3[0],ay=e.clientY-drag3[1];drag3[0]=e.clientX;drag3[1]=e.clientY;
  if(drag3[2]){pan[0]+=ax;pan[1]+=ay}else{yaw+=ax*.4;tilt=Math.max(0,Math.min(90,tilt+ay*.4))}draw()},true);
for(const t of["pointerup","pointercancel"])cbox.addEventListener(t,e=>{if(!mode3d||e.target!==cv)return;e.stopPropagation();drag3=null},true);
cbox.addEventListener("wheel",e=>{if(!mode3d||e.target!==cv)return;e.preventDefault();e.stopPropagation();const s=Math.exp(-e.deltaY*.0015);k3*=s;pan=[pan[0]*s,pan[1]*s];draw()},{capture:true,passive:false});
cv.addEventListener("contextmenu",e=>mode3d&&e.preventDefault());
const pinUp=cv.onpointerup;
cv.onpointerup=e=>{
  if(!tool)return pinUp(e);
  if(pts.delete(e.pointerId)&&!moved&&!pts.size){const[mx,my]=at(e),X=wx(mx),Y=wy(my);let best=null,bd=(10/view.k)**2;
    for(const f of files)for(const p of f.polys){if(!visible(f,p))continue;for(const q of p.pts){const d=(q[0]-X)**2+(q[1]-Y)**2;if(d<bd){bd=d;best=q}}}
    mpts.push(best?[...best]:[X,Y,null]);report();draw()}
};

let selMode=false;const undo=[];
const kat=p=>p.text!=null?"text":p.pts.length===1?"point":(p.pts.length>3&&Math.hypot(p.pts[0][0]-p.pts.at(-1)[0],p.pts[0][1]-p.pts.at(-1)[1])<1e-6)?"polygon":"polyline";
const ed=document.createElement("div");ed.innerHTML='<b>Edit elemen</b><div>'+["point","polyline","polygon","text"].map(k=>`<label style="margin-right:8px"><input type="checkbox" value="${k}"> ${k}</label>`).join("")+'</div><div class="row" style="flex-wrap:wrap;gap:5px"><button>Seleksi sesuai filter</button><button aria-pressed="false">Pilih dengan klik</button><button>Batal pilih</button><button>Hapus terpilih</button><button>Urungkan</button><button>Hapus semua file</button></div><div class="note"></div>';
$("dxFind").before(ed);
const eb=ed.querySelectorAll("button"),en=ed.querySelector(".note"),each=fn=>files.forEach(f=>f.polys.forEach(p=>fn(p,f)));
const count=()=>{let n=0;each(p=>n+=p.sel?1:0);en.textContent=n+" elemen terpilih";draw()};
const relayer=f=>{const m=new Map();for(const p of f.polys){let l=m.get(p.layer);if(!l)m.set(p.layer,l={on:f.layers.get(p.layer)?.on??true,color:p.color,n:0});l.n++}f.layers=m};
eb[0].onclick=()=>{const k=[...ed.querySelectorAll("input:checked")].map(c=>c.value);each((p,f)=>p.sel=visible(f,p)&&k.includes(kat(p)));count()};
eb[1].onclick=()=>{selMode=!selMode;eb[1].setAttribute("aria-pressed",selMode);eb[1].textContent=selMode?"Pilih dengan klik: aktif":"Pilih dengan klik"};
eb[2].onclick=()=>{each(p=>p.sel=false);count()};
function hapus(){const step=[];for(const f of files){if(!f.polys.some(p=>p.sel&&visible(f,p)))continue;step.push([f,f.polys]);f.polys=f.polys.filter(p=>!(p.sel&&visible(f,p)));relayer(f)}if(step.length)undo.push(step);unpin();tree();count()}
eb[3].onclick=hapus;
eb[4].onclick=()=>{for(const[f,polys]of undo.pop()||[]){f.polys=polys;polys.forEach(p=>p.sel=false);relayer(f)}unpin();tree();count()};
eb[5].onclick=()=>{if(!files.length||!confirm("Hapus semua file dari CAD Viewer?"))return;files.length=0;undo.length=0;mpts=[];$("dxInfo").textContent="Tambahkan DXF dulu.";unpin();tree();count()};
addEventListener("keydown",e=>{if(e.key==="Delete"&&!dx.hidden&&!/INPUT|TEXTAREA/.test(e.target.tagName))hapus()});
const upEdit=cv.onpointerup;
cv.onpointerup=e=>{if(!selMode||tool||mode3d)return upEdit(e);if(pts.delete(e.pointerId)&&!moved&&!pts.size){const h=pick(...at(e));if(h){h.p.sel=!h.p.sel;count()}}};
async function saveAs(f,ext){
  let o="0\nSECTION\n2\nENTITIES\n";const xyz=v=>`10\n${v[0]}\n20\n${v[1]}\n30\n${v[2]}\n`;
  for(const p of f.polys){const h=`8\n${p.layer}\n62\n${p.aci??7}\n`;
    if(p.text!=null)o+=`0\nTEXT\n${h}${xyz(p.pts[0])}40\n${p.h}\n50\n${p.rot}\n1\n${p.text}\n`;
    else if(p.pts.length===1)o+="0\nPOINT\n"+h+xyz(p.pts[0]);
    else{const c=kat(p)==="polygon",q=c?p.pts.slice(0,-1):p.pts;o+=`0\nPOLYLINE\n${h}66\n1\n10\n0\n20\n0\n30\n0\n70\n${c?9:8}\n`+q.map(v=>`0\nVERTEX\n8\n${p.layer}\n${xyz(v)}70\n32\n`).join("")+"0\nSEQEND\n"}}
  o+="0\nENDSEC\n0\nEOF\n";if(ext==="str")o=STR.fromPolys(f.polys,f.name.replace(/\.\w+$/,""));
  const name=f.name.replace(/\.(dxf|str)$/i,"")+"_edit."+ext,blob=new Blob([o]);
  try{if(window.showSaveFilePicker){const w=await(await showSaveFilePicker({suggestedName:name,types:[{accept:{"application/octet-stream":["."+ext]}}]})).createWritable();await w.write(blob);await w.close();return}}catch(e){if(e.name==="AbortError")return}
  const n=prompt("Simpan sebagai:",name);if(n){const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=n;a.click()}}
(function loop(){requestAnimationFrame(loop);if(dx.hidden)return;MG.gizmo(gz,...basis(),mode3d?"XYZ":"XY")})();
function tree(){
  const box=$("dxTree"),find=$("dxFind").value.trim().toLowerCase();box.textContent="";
  const check=(on,fn)=>{const c=document.createElement("input");c.type="checkbox";c.checked=on;c.onchange=()=>{fn(c.checked);showProp();draw()};return c};
  files.forEach((f,idx)=>{
    const d=document.createElement("details"),s=document.createElement("summary");d.open=f.open;d.ontoggle=()=>f.open=d.open;
    const c=check(f.on,v=>f.on=v);c.onclick=e=>e.stopPropagation();c.setAttribute("aria-label","Tampilkan "+f.name);s.append(c," "+f.name);
    const row=document.createElement("div");row.className="row";row.style.margin="4px 0 4px 12px";
    const z=document.createElement("button"),r=document.createElement("button");z.textContent="Zoom";z.onclick=()=>fit([f]);
    r.textContent="Hapus";r.onclick=()=>{files.splice(idx,1);unpin();tree()};const[sd,st]=["dxf","str"].map(x=>{const b=document.createElement("button");b.textContent="Simpan ."+x;b.onclick=()=>saveAs(f,x);return b});row.append(z,r,sd,st);d.append(s,row);
    for(const[name,l]of[...f.layers].sort((a,b)=>a[0].localeCompare(b[0]))){
      if(find&&!name.toLowerCase().includes(find))continue;
      const lab=document.createElement("label"),sw=document.createElement("span"),txt=document.createElement("span");lab.className="lay";sw.className="sw";sw.style.background=l.color;txt.textContent=`${name} (${l.n})`;
      lab.append(check(l.on,v=>l.on=v),sw,txt);d.append(lab)}
    box.append(d);
  });
}
const setAll=v=>{const find=$("dxFind").value.trim().toLowerCase();for(const f of files){if(v)f.on=true;for(const[n,l]of f.layers)if(!find||n.toLowerCase().includes(find))l.on=v}tree();showProp();draw()};
$("dxAll").onclick=()=>setAll(true);$("dxNone").onclick=()=>setAll(false);$("dxFind").oninput=tree;$("dxFit").onclick=()=>fit();
async function load(list){
  const notes=[],first=!files.length,added=[];
  const tiga=list.filter(f=>/\.(mesh|tiff?)$/i.test(f.name));if(tiga.length){window.KR.open(tiga);list=list.filter(f=>!tiga.includes(f));if(!list.length)return}
  for(const file of list){
    $("dxInfo").textContent="Membaca "+file.name+"…";await new Promise(r=>setTimeout(r,30));
    try{
      window.dxText=true;let res;let raw=await file.text();if(/\.str$/i.test(file.name))raw=STR.toDXF(raw);try{res=window.parseDXF(raw)}finally{window.dxText=false}
      if(!res.polys.length){notes.push(file.name+": tidak ada garis yang bisa digambar.");continue}
      const f={name:file.name,on:true,open:true,polys:res.polys,layers:new Map()};let flat=true;
      for(const p of f.polys){p.bb=bbox(p.pts);let l=f.layers.get(p.layer);if(!l)f.layers.set(p.layer,l={on:true,color:p.color,n:0});l.n++;if(flat&&p.pts.some(q=>q[2]!==0))flat=false}
      const old=files.findIndex(x=>x.name===f.name);if(old>=0)files.splice(old,1,f);else files.push(f);added.push(f);
      const sk=Object.entries(res.skipped).map(([k,n])=>`${k} ${n}`).join(", ");
      notes.push(`${f.name}: ${f.polys.length} objek`+(flat?"\n  Semua elevasi 0.":"")+(sk?"\n  Tidak digambar: "+sk:""));
    }catch(e){notes.push(file.name+": gagal dibaca ("+e.message+")")}
  }
  $("dxInfo").textContent=notes.join("\n");unpin();tree();if(first&&added.length)fit();else draw();
}
$("dxFile").onchange=e=>{const f=[...e.target.files];e.target.value="";load(f)};
dx.addEventListener("drop",e=>{e.preventDefault();load([...e.dataTransfer.files].filter(f=>/\.(dxf|str|mesh|tiff?)$/i.test(f.name)))});
new ResizeObserver(draw).observe(cv);
})();
