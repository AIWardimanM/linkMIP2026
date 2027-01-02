(()=>{
const $=id=>document.getElementById(id),D=Math.PI/180;
const main=document.querySelector("main"),ov=$("ov"),tabs=[...document.querySelectorAll(".tabs [data-tab]")];
tabs.forEach(b=>b.onclick=()=>{const n=b.dataset.tab,o=n==="ov";ov.hidden=!o;main.hidden=n!=="glb";$("dx").hidden=n!=="dxf";dispatchEvent(new Event("resize"));tabs.forEach(t=>t.setAttribute("aria-selected",t===b));if(o)redraw()});
const S={img:null,meta:null,polys:[],layers:new Map(),cps:[],adding:false,pending:null,photoName:"",dxfNames:[],initial:null,before:null,zref:0,bounds:null};
const num=id=>{const v=parseFloat($(id).value);return Number.isFinite(v)?v:0};
const set=(id,v,d=3)=>$(id).value=+(+v).toFixed(d);
const pose=()=>({E:num("E"),N:num("N"),Z:num("Z"),yaw:num("yaw"),pitch:num("pitch"),roll:num("roll"),f35:num("f35")||24,k1:num("k1")});
const setPose=p=>{for(const k in p)set(k,p[k],k==="k1"?4:3)};
const say=t=>$("info").textContent=t;

/* ---------- metadata foto ---------- */
function readExif(buf){
  const v=new DataView(buf),out={};
  if(v.byteLength<4||v.getUint16(0)!==0xFFD8)return out;
  let p=2;
  while(p+4<=v.byteLength){
    const m=v.getUint16(p);if((m&0xFF00)!==0xFF00||m===0xFFDA)break;
    const len=v.getUint16(p+2);
    if(m===0xFFE1&&p+10<v.byteLength&&v.getUint32(p+4)===0x45786966){
      const t=p+10,le=v.getUint16(t)===0x4949;
      const u16=o=>v.getUint16(o,le),u32=o=>v.getUint32(o,le);
      const rat=o=>u32(o)/(u32(o+4)||1);
      const ifd=o=>{const r=new Map(),n=u16(t+o);for(let i=0;i<n;i++){const e=t+o+2+i*12,type=u16(e+2),c=u32(e+4),size=([0,1,1,2,4,8,1,1,2,4,8][type]||1)*c;r.set(u16(e),{type,c,at:size>4?t+u32(e+8):e+8})}return r};
      try{
        const i0=ifd(u32(t+4));
        if(i0.has(0x8769)){const ex=ifd(u32(i0.get(0x8769).at));const f=ex.get(0xA405);if(f)out.f35=u16(f.at)}
        if(i0.has(0x8825)){const g=ifd(u32(i0.get(0x8825).at));
          const dms=k=>{const a=g.get(k).at;return rat(a)+rat(a+8)/60+rat(a+16)/3600};
          const ch=k=>g.has(k)?String.fromCharCode(v.getUint8(g.get(k).at)):"";
          if(g.has(2)&&g.has(4)){out.lat=dms(2)*(ch(1)==="S"?-1:1);out.lon=dms(4)*(ch(3)==="W"?-1:1)}
          if(g.has(6))out.alt=rat(g.get(6).at)*(g.has(5)&&v.getUint8(g.get(5).at)===1?-1:1);
        }
      }catch(e){console.warn("EXIF tidak lengkap",e)}
    }
    p+=2+len;
  }
  return out;
}
function readXmp(buf){
  const txt=new TextDecoder("latin1").decode(new Uint8Array(buf,0,Math.min(buf.byteLength,1<<20))),out={};
  const get=n=>{const m=txt.match(new RegExp("drone-dji:"+n+"(?:\\s*=\\s*\"|>)\\s*([+-]?[\\d.]+)","i"));return m?parseFloat(m[1]):undefined};
  const map={yaw:"GimbalYawDegree",pitch:"GimbalPitchDegree",roll:"GimbalRollDegree",alt:"AbsoluteAltitude",rel:"RelativeAltitude",lat:"GpsLatitude",lon:"GpsLongitude",lon2:"GpsLongtitude",rtk:"RtkFlag",cfl:"CalibratedFocalLength"};
  for(const k in map){const x=get(map[k]);if(x!==undefined)out[k]=x}
  if(out.lon===undefined)out.lon=out.lon2;
  if(out.lon===undefined)delete out.lon;
  const hd=txt.match(/GPano:PoseHeadingDegrees(?:\s*=\s*"|>)\s*([\d.]+)/);if(hd)out.heading=parseFloat(hd[1]);
  return out;
}
function toUTM(lat,lon,zone,south){
  const a=6378137,f=1/298.257223563,e2=f*(2-f),ep=e2/(1-e2),k0=.9996;
  const ph=lat*D,l0=(zone*6-183)*D,sn=Math.sin(ph),cs=Math.cos(ph),tn=Math.tan(ph);
  const N=a/Math.sqrt(1-e2*sn*sn),T=tn*tn,C=ep*cs*cs,A=cs*(lon*D-l0);
  const M=a*((1-e2/4-3*e2**2/64-5*e2**3/256)*ph-(3*e2/8+3*e2**2/32+45*e2**3/1024)*Math.sin(2*ph)+(15*e2**2/256+45*e2**3/1024)*Math.sin(4*ph)-(35*e2**3/3072)*Math.sin(6*ph));
  const E=k0*N*(A+(1-T+C)*A**3/6+(5-18*T+T*T+72*C-58*ep)*A**5/120)+500000;
  let Nn=k0*(M+N*tn*(A*A/2+(5-T+9*C+4*C*C)*A**4/24+(61-58*T+T*T+600*C-330*ep)*A**6/720));
  if(south)Nn+=1e7;
  return{E,N:Nn,conv:Math.atan(Math.tan(lon*D-l0)*sn)/D};
}
function applyMeta(){
  const m=S.meta;if(!m)return;
  let conv=0;
  if(m.lat!==undefined&&m.lon!==undefined){const u=toUTM(m.lat,m.lon,num("zone"),$("hemi").value==="S");set("E",u.E,2);set("N",u.N,2);conv=u.conv}
  if(m.alt!==undefined)set("Z",m.alt,2);
  if(m.yaw!==undefined)set("yaw",m.yaw-conv,2);
  if(m.pitch!==undefined)set("pitch",m.pitch,2);
  if(m.roll!==undefined)set("roll",m.roll,2);
  if(m.f35)set("f35",m.f35,2);
  else if(m.cfl&&S.img)set("f35",m.cfl*43.2666/Math.hypot(S.img.naturalWidth,S.img.naturalHeight),2);
  set("k1",0);
  S.initial=pose();
}
async function loadPhoto(file){
  const buf=await file.arrayBuffer(),url=URL.createObjectURL(file),img=new Image();
  img.src=url;
  try{await img.decode()}catch{say("Foto tidak bisa dibaca.");return}finally{URL.revokeObjectURL(url)}
  S.img=img;S.photoName=file.name;S.cps=[];S.pending=null;S.before=null;
  const meta={...readExif(buf),...readXmp(buf)};S.meta=meta;
  if(meta.lat!==undefined&&meta.lon!==undefined){set("zone",Math.floor((meta.lon+180)/6)+1,0);$("hemi").value=meta.lat<0?"S":"N"}
  S.initial=null;applyMeta();panoSetup(meta);
  const miss=[];
  if(meta.lat===undefined)miss.push("GPS");if(meta.alt===undefined)miss.push("elevasi");
  if(meta.yaw===undefined)miss.push("sudut gimbal");if(!meta.f35&&!meta.cfl)miss.push("fokal");
  say(`${file.name}: ${img.naturalWidth} × ${img.naturalHeight}`+(miss.length?`\nTidak ada di metadata: ${miss.join(", ")}. Isi manual.`:"\nMetadata kamera terbaca.")+(meta.rtk===50?"\nRTK fixed.":""));
  photoView.fit();planView.fit();checkDistance();syncSliders(true);cpRender();panoNote();panoUi();
}


async function loadDxf(files){
  const polys=[],notes=[];say("Membaca DXF…");await new Promise(r=>setTimeout(r,30));
  try{for(const f of files){const r=parseDXF(await f.text());for(const p of r.polys)polys.push(p);
    const sk=Object.entries(r.skipped).map(([k,n])=>`${k} ${n}`).join(", ");notes.push(`${f.name}: ${r.polys.length} objek`+(sk?`\nTidak digambar: ${sk}`:""))}
  }catch(e){say("Gagal membaca DXF: "+e.message);return}
  if(!polys.length){say("Tidak ada garis yang bisa digambar di DXF ini.");return}
  S.polys=polys;S.dxfNames=[...files].map(f=>f.name);S.layers=new Map();
  let x0=1/0,y0=1/0,x1=-1/0,y1=-1/0,z=0,n=0;
  for(const p of polys){if(!S.layers.has(p.layer))S.layers.set(p.layer,true);for(const q of p.pts){x0=Math.min(x0,q[0]);x1=Math.max(x1,q[0]);y0=Math.min(y0,q[1]);y1=Math.max(y1,q[1]);z+=q[2];n++}}
  S.bounds={x0,y0,x1,y1};S.zref=z/n;
  say(notes.join("\n")+`\nRata-rata elevasi desain: ${S.zref.toFixed(1)} m`+(polys.every(p=>p.pts.every(q=>q[2]===0))?"\nPERINGATAN: semua elevasi 0, overlay tidak akan menempel di permukaan.":""));
  layerRender();planView.fit();checkDistance();redraw();
}
function checkDistance(){
  const b=S.bounds;if(!b||!S.img)return;
  const p=pose(),d=Math.hypot(Math.max(b.x0-p.E,0,p.E-b.x1),Math.max(b.y0-p.N,0,p.N-b.y1));
  if(d>5000)say($("info").textContent+`\nPERINGATAN: kamera ${(d/1000).toFixed(1)} km dari desain. Cek zona UTM atau sistem koordinat DXF.`);
}
function layerRender(){
  const box=$("layers");box.textContent=S.layers.size?"Layer:":"";
  for(const[name,on]of S.layers){const l=document.createElement("label"),c=document.createElement("input");l.style.display="block";c.type="checkbox";c.checked=on;c.onchange=()=>{S.layers.set(name,c.checked);redraw()};l.append(c," "+name);box.append(l)}
}

/* ---------- proyeksi kamera ---------- */
function camera(p,w,h){
  const y=p.yaw*D,t=p.pitch*D,r=p.roll*D;
  const f=[Math.sin(y)*Math.cos(t),Math.cos(y)*Math.cos(t),Math.sin(t)],r0=[Math.cos(y),-Math.sin(y),0];
  const d0=[f[1]*r0[2]-f[2]*r0[1],f[2]*r0[0]-f[0]*r0[2],f[0]*r0[1]-f[1]*r0[0]];
  const R=r0.map((v,i)=>v*Math.cos(r)+d0[i]*Math.sin(r)),Dn=d0.map((v,i)=>v*Math.cos(r)-r0[i]*Math.sin(r));
  const F=p.f35*Math.hypot(w,h)/43.2666;
  return{p,f,R,Dn,F,cx:w/2,cy:h/2,lim:(1.25*Math.hypot(w,h)/2/F)**2};
}
const toCam=(c,q,vs)=>{const x=q[0]-c.p.E,y=q[1]-c.p.N,z=S.zref+(q[2]-S.zref)*vs-c.p.Z;return[c.R[0]*x+c.R[1]*y+c.R[2]*z,c.Dn[0]*x+c.Dn[1]*y+c.Dn[2]*z,c.f[0]*x+c.f[1]*y+c.f[2]*z]};
function pix(c,v){
  const x=v[0]/v[2],y=v[1]/v[2],r2=x*x+y*y,k=c.p.k1;
  if(k&&r2>c.lim)return null;
  const s=1+k*r2;return[c.cx+c.F*s*x,c.cy+c.F*s*y];
}
function drawOverlay(g,scale){
  if(!S.img||!S.polys.length)return;
  if(pano()){panoFlat(g,scale);return}
  const c=camera(pose(),S.img.naturalWidth,S.img.naturalHeight),vs=num("vs")||1,far=num("far")||1e9,NEAR=.5,one=$("cmode").value==="one";
  const groups=new Map();
  for(const p of S.polys){if(!S.layers.get(p.layer))continue;const col=one?$("color").value:p.color;if(!groups.has(col))groups.set(col,[]);groups.get(col).push(p)}
  g.save();g.globalAlpha=+$("op").value;g.lineWidth=+$("lw").value*scale;g.lineJoin="round";
  for(const[col,list]of groups){
    g.strokeStyle=col;g.beginPath();
    for(const p of list){
      const cam=p.pts.map(q=>toCam(c,q,vs));
      if(cam.length===1){const v=cam[0];if(v[2]>NEAR&&v[2]<far){const a=pix(c,v);if(a){const s=4*scale;g.moveTo(a[0]-s,a[1]);g.lineTo(a[0]+s,a[1]);g.moveTo(a[0],a[1]-s);g.lineTo(a[0],a[1]+s)}}continue}
      for(let i=1;i<cam.length;i++){
        let a=cam[i-1],b=cam[i];
        if((a[2]<=NEAR&&b[2]<=NEAR)||(a[2]>far&&b[2]>far))continue;
        const cut=(u,v)=>{const t=(NEAR-u[2])/(v[2]-u[2]);return u.map((x,k)=>x+(v[k]-x)*t)};
        if(a[2]<=NEAR)a=cut(a,b);else if(b[2]<=NEAR)b=cut(b,a);
        const n=c.p.k1?12:1;let prev=pix(c,a);
        for(let s=1;s<=n;s++){const next=pix(c,a.map((x,k)=>x+(b[k]-x)*s/n));if(prev&&next){g.moveTo(prev[0],prev[1]);g.lineTo(next[0],next[1])}prev=next}
      }
    }
    g.stroke();
  }
  g.restore();
}

/* ---------- tampilan kanvas: zoom & geser ---------- */
function view(cv,content,click){
  const v={k:1,x:0,y:0,needFit:true};
  v.fit=()=>{const b=content(),w=cv.clientWidth,h=cv.clientHeight;if(!b||!w||!h){v.needFit=true;return}
    v.k=Math.min(w/(b.w||1),h/(b.h||1))*.95;v.x=w/2-v.k*(b.x+b.w/2);v.y=h/2-v.k*(b.y+b.h/2);v.needFit=false};
  const at=e=>{const r=cv.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
  let down=null;
  cv.addEventListener("wheel",e=>{e.preventDefault();const[mx,my]=at(e),s=Math.exp(-e.deltaY*.0015);v.x=mx-(mx-v.x)*s;v.y=my-(my-v.y)*s;v.k*=s;redraw()},{passive:false});
  cv.onpointerdown=e=>{down={p:at(e),x:v.x,y:v.y,moved:false};cv.setPointerCapture(e.pointerId)};
  cv.onpointermove=e=>{if(!down)return;const p=at(e),dx=p[0]-down.p[0],dy=p[1]-down.p[1];if(Math.hypot(dx,dy)>4)down.moved=true;if(down.moved){v.x=down.x+dx;v.y=down.y+dy;redraw()}};
  cv.onpointerup=e=>{if(down&&!down.moved){const p=at(e);click((p[0]-v.x)/v.k,(p[1]-v.y)/v.k,v.k)}down=null};
  cv.onpointercancel=()=>down=null;
  cv.ondblclick=()=>{if(!S.adding){v.fit();redraw()}};
  new ResizeObserver(()=>{v.needFit=true;redraw()}).observe(cv);
  return v;
}
const cPhoto=$("cPhoto"),cPlan=$("cPlan");
const photoView=view(cPhoto,()=>S.img&&{x:0,y:0,w:S.img.naturalWidth,h:S.img.naturalHeight},(u,v)=>{
  if(!S.adding||!S.img)return;
  if(u<0||v<0||u>S.img.naturalWidth||v>S.img.naturalHeight)return;
  S.pending={u,v};$("cpHint").textContent="Sekarang klik titik yang sama di denah DXF (menempel ke vertex terdekat).";redraw()});
const planView=view(cPlan,()=>{const b=S.bounds;if(!b)return null;let x0=b.x0,x1=b.x1,y0=b.y0,y1=b.y1;
  if(S.img){const E=num("E"),N=num("N");if(Math.hypot(E-(x0+x1)/2,N-(y0+y1)/2)<5000){x0=Math.min(x0,E);x1=Math.max(x1,E);y0=Math.min(y0,N);y1=Math.max(y1,N)}}
  return{x:x0-b.x0,y:b.y1-y1,w:x1-x0,h:y1-y0}},(x,y,k)=>{
  if(!S.adding)return;
  if(!S.pending){$("cpHint").textContent="Klik dulu titiknya di foto.";return}
  const X=x+S.bounds.x0,Y=S.bounds.y1-y;let best=null,bd=(12/k)**2;
  for(const p of S.polys){if(!S.layers.get(p.layer))continue;for(const q of p.pts){const d=(q[0]-X)**2+(q[1]-Y)**2;if(d<bd||(best&&d===bd&&q[2]>best[2])){bd=d;best=q}}}
  if(!best){$("cpHint").textContent="Tidak ada vertex di dekat klik. Perbesar denah lalu coba lagi.";return}
  S.cps.push({u:S.pending.u,v:S.pending.v,X:best[0],Y:best[1],Z:best[2]});S.pending=null;
  $("cpHint").textContent=`${S.cps.length} titik. Klik foto untuk titik berikutnya, atau Hitung kalibrasi.`;cpRender();redraw()});

let queued=false;
function redraw(){if(queued||ov.hidden)return;queued=true;requestAnimationFrame(()=>{queued=false;paintPhoto();paintPlan()})}
function prep(cv,v){
  const dpr=devicePixelRatio||1,w=cv.clientWidth,h=cv.clientHeight;
  if(cv.width!==Math.round(w*dpr)||cv.height!==Math.round(h*dpr)){cv.width=Math.round(w*dpr);cv.height=Math.round(h*dpr)}
  if(v.needFit)v.fit();
  const g=cv.getContext("2d");g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,cv.width,cv.height);g.setTransform(dpr*v.k,0,0,dpr*v.k,dpr*v.x,dpr*v.y);return g;
}
function marker(g,u,v,label,s,col){g.strokeStyle=g.fillStyle=col;g.lineWidth=2*s;g.beginPath();g.arc(u,v,6*s,0,7);g.moveTo(u-10*s,v);g.lineTo(u+10*s,v);g.moveTo(u,v-10*s);g.lineTo(u,v+10*s);g.stroke();g.font=`bold ${13*s}px sans-serif`;g.fillText(label,u+9*s,v-7*s)}
function paintPhoto(){
  if(look()){panoPaint();return}
  const g=prep(cPhoto,photoView);if(!S.img)return;
  const s=1/photoView.k;
  g.drawImage(S.img,0,0);
  g.save();g.beginPath();g.rect(0,0,S.img.naturalWidth,S.img.naturalHeight);g.clip();drawOverlay(g,s);g.restore();
  const c=camera(pose(),S.img.naturalWidth,S.img.naturalHeight),vs=num("vs")||1;
  S.cps.forEach((p,i)=>{marker(g,p.u,p.v,i+1,s,"#fff");const q=toCam(c,[p.X,p.Y,p.Z],vs),a=proj(c,q);
    if(a){g.strokeStyle="#ff6b6b";g.lineWidth=2*s;g.beginPath();g.moveTo(p.u,p.v);g.lineTo(a[0],a[1]);g.arc(a[0],a[1],3*s,0,7);g.stroke()}});
  if(S.pending)marker(g,S.pending.u,S.pending.v,"?",s,"#ffe600");
}
function paintPlan(){
  const g=prep(cPlan,planView),b=S.bounds;if(!b)return;
  const s=1/planView.k,X=x=>x-b.x0,Y=y=>b.y1-y;
  g.lineWidth=s;
  for(const p of S.polys){if(!S.layers.get(p.layer))continue;g.strokeStyle=g.fillStyle=p.color;
    if(p.pts.length===1){g.fillRect(X(p.pts[0][0])-1.5*s,Y(p.pts[0][1])-1.5*s,3*s,3*s);continue}
    g.beginPath();p.pts.forEach((q,i)=>i?g.lineTo(X(q[0]),Y(q[1])):g.moveTo(X(q[0]),Y(q[1])));g.stroke()}
  S.cps.forEach((p,i)=>marker(g,X(p.X),Y(p.Y),i+1,s,"#fff"));
  if(pano())panoPlan(g,X,Y,s);else if(S.img){const p=pose(),half=Math.atan(S.img.naturalWidth/2/camera(p,S.img.naturalWidth,S.img.naturalHeight).F),cx=X(p.E),cy=Y(p.N),len=80*s;
    g.strokeStyle="#c6f24e";g.lineWidth=2*s;g.beginPath();
    for(const a of[p.yaw*D-half,p.yaw*D+half]){g.moveTo(cx,cy);g.lineTo(cx+len*Math.sin(a),cy-len*Math.cos(a))}
    g.stroke();g.fillStyle="#c6f24e";g.beginPath();g.arc(cx,cy,5*s,0,7);g.fill()}
}

/* ---------- kalibrasi (Levenberg-Marquardt) ---------- */
function linsolve(A,b){
  const n=b.length;for(let i=0;i<n;i++){let m=i;for(let r=i+1;r<n;r++)if(Math.abs(A[r][i])>Math.abs(A[m][i]))m=r;[A[i],A[m]]=[A[m],A[i]];[b[i],b[m]]=[b[m],b[i]];
    if(Math.abs(A[i][i])<1e-12)return null;for(let r=i+1;r<n;r++){const t=A[r][i]/A[i][i];for(let c=i;c<n;c++)A[r][c]-=t*A[i][c];b[r]-=t*b[i]}}
  const x=Array(n).fill(0);for(let i=n-1;i>=0;i--){let s=b[i];for(let c=i+1;c<n;c++)s-=A[i][c]*x[c];x[i]=s/A[i][i]}return x;
}
function rmsPx(p){
  if(pano())return panoRms(p);
  const c=camera(p,S.img.naturalWidth,S.img.naturalHeight),vs=num("vs")||1;let s=0;
  for(const k of S.cps){const q=toCam(c,[k.X,k.Y,k.Z],vs),a=q[2]>.5&&pix(c,q);if(!a)return Infinity;s+=(a[0]-k.u)**2+(a[1]-k.v)**2}
  return Math.sqrt(s/S.cps.length);
}
function solve(){
  if(!S.img||S.cps.length<3){$("cpHint").textContent="Butuh minimal 3 titik kontrol.";return}
  if(pano()){panoSolve();return}
  const keys=["E","N","Z","yaw","pitch","roll","f35"],p0=pose(),vs=num("vs")||1,w=S.img.naturalWidth,h=S.img.naturalHeight;
  /* batas wajar koreksi terhadap data awal; dilonggarkan bila titik cukup banyak */
  const loose=S.cps.length>=4?5:1,sig=[15*loose,15*loose,30*loose,15*loose,6*loose,3*loose,p0.f35*(S.cps.length>=5?.08:.02)],sp=Math.max(2,Math.hypot(w,h)/1500);
  const res=p=>{const c=camera(p,w,h),r=[];for(const k of S.cps){const q=toCam(c,[k.X,k.Y,k.Z],vs),a=q[2]>.5&&pix(c,q);r.push(a?(a[0]-k.u)/sp:1e4,a?(a[1]-k.v)/sp:1e4)}keys.forEach((n,i)=>r.push((p[n]-p0[n])/sig[i]));return r};
  const cost=r=>r.reduce((s,x)=>s+x*x,0);
  let p={...p0},r=res(p),e=cost(r),lambda=1e-3;
  for(let it=0;it<100;it++){
    const J=keys.map(n=>{const h2=n==="E"||n==="N"||n==="Z"?.05:.01,q={...p,[n]:p[n]+h2};return res(q).map((x,i)=>(x-r[i])/h2)});
    const A=J.map(a=>J.map(b=>a.reduce((s,x,i)=>s+x*b[i],0))),g=J.map(a=>-a.reduce((s,x,i)=>s+x*r[i],0));
    A.forEach((row,i)=>row[i]*=1+lambda);
    const dx=linsolve(A,g);if(!dx)break;
    const q={...p};keys.forEach((n,i)=>q[n]+=dx[i]);
    const rq=res(q),eq=cost(rq);
    if(eq<e){const small=e-eq<1e-7;p=q;r=rq;e=eq;lambda/=5;if(small)break}else{lambda*=8;if(lambda>1e9)break}
  }
  S.before=p0;const a=rmsPx(p0),b=rmsPx(p);setPose(p);
  $("cpHint").textContent=`Selesai. Error RMS ${Number.isFinite(a)?a.toFixed(1):"–"} → ${b.toFixed(1)} px.`+(S.cps.length<4?" Tambah titik ke-4 untuk memeriksa hasil.":"")+(b>Math.hypot(w,h)/200?" Masih besar: cek titik yang salah pasang.":"");
  cpRender();redraw();
}
/* ---------- slider pasangan input angka ---------- */
/* rentang slider = nilai acuan ± span; acuan digeser bila angka keluar rentang */
const SLIDERS={E:[100,.1,2],N:[100,.1,2],Z:[100,.1,2],yaw:[20,.05,2],pitch:[20,.05,2],roll:[10,.05,2],f35:[6,.05,2],k1:[.2,.001,4],vs:[null,.05,2]};
const slider={};
for(const[id,[span,step,dec]]of Object.entries(SLIDERS)){
  const r=document.createElement("input");r.type="range";r.className="sl";r.id=id+"Sl";r.step=step;
  r.setAttribute("aria-label","Slider "+$(id).previousElementSibling.textContent);
  if(span===null){r.min=.1;r.max=5}
  $(id).after(r);slider[id]=r;
  r.addEventListener("input",()=>{set(id,r.value,dec);cpRender();redraw()});
}
function syncSliders(recenter){
  for(const[id,[span,step]]of Object.entries(SLIDERS)){
    const r=slider[id],v=parseFloat($(id).value);if(!Number.isFinite(v))continue;
    if(span!==null&&(recenter||r.dataset.set!=="1"||v<+r.min||v>+r.max)){r.min=+(v-span).toFixed(4);r.max=+(v+span).toFixed(4);r.dataset.set="1"}
    r.value=v;
  }
}
syncSliders(true);
function cpRender(){
  syncSliders();
  const t=$("cpList");t.textContent="";if(!S.img)return;
  const c=camera(pose(),S.img.naturalWidth,S.img.naturalHeight),vs=num("vs")||1;
  S.cps.forEach((k,i)=>{const q=toCam(c,[k.X,k.Y,k.Z],vs),a=proj(c,q),tr=t.insertRow();
    tr.insertCell().textContent=i+1;tr.insertCell().textContent=`${k.X.toFixed(1)}, ${k.Y.toFixed(1)}, ${k.Z.toFixed(1)}`;
    tr.insertCell().textContent=a?(pano()?errPx(k,q):Math.hypot(a[0]-k.u,a[1]-k.v)).toFixed(1)+" px":"di luar";
    const b=document.createElement("button");b.textContent="×";b.title="Hapus titik";b.onclick=()=>{S.cps.splice(i,1);cpRender();redraw()};tr.insertCell().append(b)});
}

/* ---------- overlay pada foto 360° (equirectangular) ---------- */
/* vektor kamera: x kanan, y bawah, z depan (tengah foto) */
const panoBox=document.createElement("div"),glCv=document.createElement("canvas"),lnCv=document.createElement("canvas"),pbar=document.createElement("div"),chk=document.createElement("input");
const pbox=cPhoto.parentElement;panoBox.className="pano";panoBox.hidden=true;panoBox.append(glCv,lnCv);
pbar.className="panobar";pbar.hidden=true;pbar.innerHTML='<button id="pvLook" aria-pressed="true">Lihat keliling</button><button id="pvFlat" aria-pressed="false">Bentang penuh</button>';
pbox.append(panoBox,pbar);
const chkRow=document.createElement("label");chk.type="checkbox";chk.id="is360";chkRow.style.display="block";chkRow.append(chk," Foto 360° (equirectangular)");$("info").before(chkRow);
let flat=false,pv={yaw:0,pitch:0,fov:90},tex=null,texImg=null,gl=null,loc=null;
function pano(){return chk.checked&&!!S.img}
function look(){return pano()&&!flat&&!!gl}
const len3=v=>Math.hypot(v[0],v[1],v[2]),dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const equi=v=>{const W=S.img.naturalWidth,H=S.img.naturalHeight;return[(Math.atan2(v[0],v[2])/(2*Math.PI)+.5)*W,(.5-Math.atan2(-v[1],Math.hypot(v[0],v[2]))/Math.PI)*H]};
function proj(c,v){return pano()?len3(v)>.5&&equi(v):v[2]>.5&&pix(c,v)}
const rayOf=(u,v)=>{const lon=(u/S.img.naturalWidth-.5)*2*Math.PI,lat=(.5-v/S.img.naturalHeight)*Math.PI;return[Math.cos(lat)*Math.sin(lon),-Math.sin(lat),Math.cos(lat)*Math.cos(lon)]};
const angle=(a,b)=>Math.acos(Math.max(-1,Math.min(1,dot(a,b)/(len3(a)*len3(b)||1))));
const errPx=(k,q)=>angle(q,rayOf(k.u,k.v))*S.img.naturalWidth/(2*Math.PI);
/* kumpulkan garis per warna dalam koordinat kamera */
function eachGroup(g,c,scale,one){
  const vs=num("vs")||1,groups=new Map(),single=$("cmode").value==="one";
  for(const p of S.polys){if(!S.layers.get(p.layer))continue;const col=single?$("color").value:p.color;if(!groups.has(col))groups.set(col,[]);groups.get(col).push(p)}
  g.save();g.globalAlpha=+$("op").value;g.lineWidth=+$("lw").value*scale;g.lineJoin="round";
  for(const[col,list]of groups){g.strokeStyle=col;g.beginPath();for(const p of list)one(p.pts.map(q=>toCam(c,q,vs)));g.stroke()}
  g.restore();
}
function panoFlat(g,scale){
  const c=camera(pose(),S.img.naturalWidth,S.img.naturalHeight),far=num("far")||1e9,W=S.img.naturalWidth;
  const line=(a,b)=>{g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1])};
  const seg=(a,b,d)=>{
    if(len3(a)>far&&len3(b)>far)return;
    if(d<12&&angle(a,b)>.035){const m=[(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2];seg(a,m,d+1);seg(m,b,d+1);return}
    if(len3(a)<.3||len3(b)<.3)return;
    const p=equi(a),q=equi(b);
    if(Math.abs(q[0]-p[0])>W/2){const s=q[0]>p[0]?-W:W;line(p,[q[0]+s,q[1]]);line([p[0]-s,p[1]],q)}else line(p,q);
  };
  eachGroup(g,c,scale,cam=>{
    if(cam.length===1){const v=cam[0];if(len3(v)>.5&&len3(v)<far){const a=equi(v),s=4*scale;line([a[0]-s,a[1]],[a[0]+s,a[1]]);line([a[0],a[1]-s],[a[0],a[1]+s])}return}
    for(let i=1;i<cam.length;i++)seg(cam[i-1],cam[i],0);
  });
}
/* ---- tampilan keliling ---- */
function basisPv(){
  const y=pv.yaw*D,p=pv.pitch*D,f=[Math.sin(y)*Math.cos(p),-Math.sin(p),Math.cos(y)*Math.cos(p)],r=[Math.cos(y),0,-Math.sin(y)];
  return{f,r,d:[f[1]*r[2]-f[2]*r[1],f[2]*r[0]-f[0]*r[2],f[0]*r[1]-f[1]*r[0]]};
}
const focal=w=>w/2/Math.tan(pv.fov*D/2);
function initGl(){
  gl=glCv.getContext("webgl",{preserveDrawingBuffer:true});if(!gl)return;
  const sh=(t,src)=>{const s=gl.createShader(t);gl.shaderSource(s,src);gl.compileShader(s);return s},pg=gl.createProgram();
  gl.attachShader(pg,sh(gl.VERTEX_SHADER,"attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}"));
  gl.attachShader(pg,sh(gl.FRAGMENT_SHADER,"precision highp float;uniform sampler2D t;uniform vec2 s;uniform vec3 F,R,Dn;uniform float k;void main(){vec2 q=vec2(gl_FragCoord.x-s.x*.5,s.y*.5-gl_FragCoord.y);vec3 r=R*q.x+Dn*q.y+F*k;float lon=atan(r.x,r.z),lat=atan(-r.y,length(r.xz));gl_FragColor=texture2D(t,vec2(lon/6.2831853+.5,.5-lat/3.14159265));}"));
  gl.linkProgram(pg);if(!gl.getProgramParameter(pg,gl.LINK_STATUS)){gl=null;return}gl.useProgram(pg);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
  loc=Object.fromEntries(["s","F","R","Dn","k"].map(n=>[n,gl.getUniformLocation(pg,n)]));
}
function upload(){
  if(texImg===S.img)return;
  const max=Math.min(gl.getParameter(gl.MAX_TEXTURE_SIZE),8192);let src=S.img;
  if(src.naturalWidth>max){src=document.createElement("canvas");src.width=max;src.height=Math.round(max*S.img.naturalHeight/S.img.naturalWidth);src.getContext("2d").drawImage(S.img,0,0,src.width,src.height)}
  if(tex)gl.deleteTexture(tex);tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,src);
  for(const[k,v]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,k,v);
  texImg=S.img;
}
function panoPaint(){
  const w=panoBox.clientWidth,h=panoBox.clientHeight;if(!w||!h)return;
  const dpr=devicePixelRatio||1,W=Math.round(w*dpr),H=Math.round(h*dpr);
  for(const cv of[glCv,lnCv])if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H}
  upload();const{f,r,d}=basisPv(),F=focal(w);
  gl.viewport(0,0,W,H);gl.uniform2f(loc.s,W,H);gl.uniform3fv(loc.F,f);gl.uniform3fv(loc.R,r);gl.uniform3fv(loc.Dn,d);gl.uniform1f(loc.k,F*dpr);gl.drawArrays(gl.TRIANGLES,0,3);
  const g=lnCv.getContext("2d");g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,w,h);
  const c=camera(pose(),S.img.naturalWidth,S.img.naturalHeight),far=num("far")||1e9,NEAR=.3;
  const tv=v=>[dot(r,v),dot(d,v),dot(f,v)],sc=v=>[w/2+F*v[0]/v[2],h/2+F*v[1]/v[2]];
  if(S.polys.length)eachGroup(g,c,1,cam=>{
    if(cam.length===1){const v=tv(cam[0]);if(v[2]>NEAR&&len3(v)<far){const a=sc(v);g.moveTo(a[0]-4,a[1]);g.lineTo(a[0]+4,a[1]);g.moveTo(a[0],a[1]-4);g.lineTo(a[0],a[1]+4)}return}
    for(let i=1;i<cam.length;i++){
      let a=tv(cam[i-1]),b=tv(cam[i]);
      if((a[2]<=NEAR&&b[2]<=NEAR)||(len3(a)>far&&len3(b)>far))continue;
      const cut=(u,v)=>{const t=(NEAR-u[2])/(v[2]-u[2]);return u.map((x,k)=>x+(v[k]-x)*t)};
      if(a[2]<=NEAR)a=cut(a,b);else if(b[2]<=NEAR)b=cut(b,a);
      const p=sc(a),q=sc(b);g.moveTo(p[0],p[1]);g.lineTo(q[0],q[1]);
    }
  });
  const mark=(v,label,col)=>{const t=tv(v);if(t[2]<=NEAR)return;const[x,y]=sc(t);marker(g,x,y,label,1,col)};
  S.cps.forEach((k,i)=>mark(rayOf(k.u,k.v),i+1,"#fff"));
  if(S.pending)mark(rayOf(S.pending.u,S.pending.v),"?","#ffe600");
}
let pd=null;
lnCv.onpointerdown=e=>{pd={x:e.clientX,y:e.clientY,yaw:pv.yaw,pitch:pv.pitch,moved:false};lnCv.setPointerCapture(e.pointerId)};
lnCv.onpointermove=e=>{if(!pd)return;const dx=e.clientX-pd.x,dy=e.clientY-pd.y;if(Math.hypot(dx,dy)>4)pd.moved=true;if(!pd.moved)return;
  const k=pv.fov/lnCv.clientWidth;pv.yaw=pd.yaw-dx*k;pv.pitch=Math.max(-89,Math.min(89,pd.pitch+dy*k));redraw()};
lnCv.onpointerup=e=>{
  if(pd&&!pd.moved&&S.adding){const b=lnCv.getBoundingClientRect(),x=e.clientX-b.left-b.width/2,y=e.clientY-b.top-b.height/2,{f,r,d}=basisPv(),F=focal(b.width);
    const[u,v]=equi([0,1,2].map(i=>r[i]*x+d[i]*y+f[i]*F));S.pending={u,v};$("cpHint").textContent="Sekarang klik titik yang sama di denah DXF (menempel ke vertex terdekat).";redraw()}
  pd=null};
lnCv.onpointercancel=()=>pd=null;
lnCv.addEventListener("wheel",e=>{e.preventDefault();pv.fov=Math.max(30,Math.min(110,pv.fov*Math.exp(e.deltaY*.001)));redraw()},{passive:false});
new ResizeObserver(()=>redraw()).observe(panoBox);
function panoPlan(g,X,Y,s){
  const p=pose(),cx=X(p.E),cy=Y(p.N),L=80*s,az=(p.yaw+pv.yaw)*D,half=look()?pv.fov*D/2:Math.PI;
  g.strokeStyle=g.fillStyle="#c6f24e";g.lineWidth=2*s;g.beginPath();
  if(look()){for(const a of[az-half,az+half]){g.moveTo(cx,cy);g.lineTo(cx+L*Math.sin(a),cy-L*Math.cos(a))}}else g.arc(cx,cy,L/2,0,7);
  g.stroke();g.beginPath();g.arc(cx,cy,5*s,0,7);g.fill();
}
/* ---- mode ---- */
function panoUi(){
  const on=pano();pbar.hidden=!on;panoBox.hidden=!look();
  $("pvLook").setAttribute("aria-pressed",!flat);$("pvFlat").setAttribute("aria-pressed",flat);
  for(const id of["f35","k1"]){$(id).disabled=on;slider[id].disabled=on}
  pbox.querySelector(".cap").textContent=!on?"Foto + overlay · scroll = zoom, seret = geser, klik ganda = pas layar":flat?"Foto 360° bentang penuh · scroll = zoom, seret = geser":"Foto 360° · seret = lihat sekeliling, scroll = zoom";
  redraw();
}
function panoOn(){
  if(!gl)initGl();if(!gl)flat=true;
  set("pitch",0,2);set("roll",0,2);set("k1",0,3);
  if(S.meta&&S.meta.heading!==undefined){let conv=0;if(S.meta.lat!==undefined)conv=toUTM(S.meta.lat,S.meta.lon,num("zone"),$("hemi").value==="S").conv;set("yaw",S.meta.heading-conv,2)}
}
function panoSetup(meta){
  const w=S.img.naturalWidth,h=S.img.naturalHeight,was=chk.checked;
  chk.checked=Math.abs(w/h-2)<.02;pv={yaw:0,pitch:-25,fov:90};texImg=null;
  if(chk.checked){panoOn();S.initial=pose()}
  else if(was){if(meta.pitch===undefined)set("pitch",-45,2);S.initial=pose()}
}
function panoNote(){
  if(pano())say($("info").textContent+"\nMode 360°. Cek arah (yaw): sesuaikan sampai desain pas, atau pakai titik kontrol.");
}
chk.onchange=()=>{if(!S.img){return}S.cps=[];S.pending=null;S.before=null;if(chk.checked)panoOn();else set("pitch",-45,2);S.initial=pose();syncSliders(true);cpRender();panoUi()};
$("pvLook").onclick=()=>{flat=!gl;panoUi()};$("pvFlat").onclick=()=>{flat=true;photoView.needFit=true;panoUi()};
/* ---- kalibrasi: galat sudut, posisi + arah (tanpa fokal) ---- */
function panoRms(p){
  const c=camera(p,S.img.naturalWidth,S.img.naturalHeight),vs=num("vs")||1;let s=0;
  for(const k of S.cps)s+=errPx(k,toCam(c,[k.X,k.Y,k.Z],vs))**2;
  return Math.sqrt(s/S.cps.length);
}
function panoSolve(){
  const keys=["E","N","Z","yaw","pitch","roll"],p0=pose(),vs=num("vs")||1,W=S.img.naturalWidth,H=S.img.naturalHeight;
  const loose=S.cps.length>=4?5:1,sig=[15*loose,15*loose,30*loose,1e4,3*loose,3*loose],sp=Math.max(2,W/3000),unit=W/(2*Math.PI)/sp;
  const res=p=>{const c=camera(p,W,H),r=[];for(const k of S.cps){const q=toCam(c,[k.X,k.Y,k.Z],vs),n=len3(q)||1,o=rayOf(k.u,k.v);for(let i=0;i<3;i++)r.push((q[i]/n-o[i])*unit)}keys.forEach((n,i)=>r.push((p[n]-p0[n])/sig[i]));return r};
  const cost=r=>r.reduce((s,x)=>s+x*x,0);
  let best=null,be=1/0;
  for(let turn=0;turn<360;turn+=45){ /* arah awal sering tidak diketahui */
    let p={...p0,yaw:p0.yaw+turn},r=res(p),e=cost(r),lambda=1e-3;
    for(let it=0;it<100;it++){
      const J=keys.map(n=>{const h=n==="E"||n==="N"||n==="Z"?.05:.01,q={...p,[n]:p[n]+h};return res(q).map((x,i)=>(x-r[i])/h)});
      const A=J.map(a=>J.map(b=>a.reduce((s,x,i)=>s+x*b[i],0))),g=J.map(a=>-a.reduce((s,x,i)=>s+x*r[i],0));
      A.forEach((row,i)=>row[i]*=1+lambda);
      const dx=linsolve(A,g);if(!dx)break;
      const q={...p};keys.forEach((n,i)=>q[n]+=dx[i]);
      const rq=res(q),eq=cost(rq);
      if(eq<e){const small=e-eq<1e-7;p=q;r=rq;e=eq;lambda/=5;if(small)break}else{lambda*=8;if(lambda>1e9)break}
    }
    if(e<be){be=e;best=p}
  }
  best.yaw=((best.yaw+180)%360+360)%360-180;
  S.before=p0;const a=panoRms(p0),b=panoRms(best);setPose(best);
  $("cpHint").textContent=`Selesai. Error RMS ${a.toFixed(1)} → ${b.toFixed(1)} px.`+(S.cps.length<4?" Tambah titik ke-4 untuk memeriksa hasil.":"")+(b>W/200?" Masih besar: cek titik yang salah pasang.":"");
  cpRender();redraw();
}

/* ---------- ekspor & proyek ---------- */
function download(blob,name){const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}
const base=()=>(S.photoName||"overlay").replace(/\.[^.]+$/,"");
$("png").onclick=()=>{
  if(!S.img||!S.polys.length){say("Muat foto dan DXF dulu.");return}
  const c=document.createElement("canvas");c.width=S.img.naturalWidth;c.height=S.img.naturalHeight;const g=c.getContext("2d");
  const s=Math.max(1,c.width/1600);g.drawImage(S.img,0,0);drawOverlay(g,s);
  const t=`${S.photoName} | ${S.dxfNames.join(", ")} | UTM ${num("zone")}${$("hemi").value}`+(S.cps.length?` | RMS ${rmsPx(pose()).toFixed(1)} px (${S.cps.length} titik)`:" | belum dikalibrasi");
  g.font=`${14*s}px sans-serif`;g.fillStyle="rgba(0,0,0,.65)";g.fillRect(0,c.height-24*s,g.measureText(t).width+16*s,24*s);g.fillStyle="#fff";g.fillText(t,8*s,c.height-7*s);
  c.toBlob(b=>b?download(b,settingName(new Date(),"-overlay.png")):say("Foto terlalu besar untuk diekspor di browser ini."),"image/png");
};
const viewIds=["zone","hemi","vs","lw","op","far","cmode","color"];
const clean=n=>n.replace(/\.[^.]+$/,"").replace(/[\\/:*?"<>|\s]+/g,"-");
function settingName(d,akhir=".json"){
  const z=n=>String(n).padStart(2,"0");
  const waktu=`${d.getFullYear()}-${z(d.getMonth()+1)}-${z(d.getDate())}_${z(d.getHours())}-${z(d.getMinutes())}`;
  const foto=clean(S.photoName).slice(0,60);
  let dxf=S.dxfNames.map(clean).join("+");
  /* nama file dibatasi agar tidak ditolak sistem operasi */
  if(dxf.length>100)dxf=clean(S.dxfNames[0]).slice(0,80)+(S.dxfNames.length>1?`+${S.dxfNames.length-1}dxf-lain`:"");
  return`${waktu}_${foto}_${dxf}${akhir}`;
}
$("savePose").onclick=()=>{
  if(!S.img||!S.polys.length){$("saveInfo").textContent="Muat foto dan DXF dulu.";return}
  const d=new Date(),name=settingName(d);
  download(new Blob([JSON.stringify({versi:1,disimpan:d.toISOString(),foto:S.photoName,dxf:S.dxfNames,pose:pose(),tampilan:Object.fromEntries(viewIds.map(i=>[i,$(i).value])),titik:S.cps,layerMati:[...S.layers].filter(x=>!x[1]).map(x=>x[0])},null,1)],{type:"application/json"}),name);
  $("saveInfo").textContent="Tersimpan: "+name;
};
$("fPose").onchange=async e=>{const f=e.target.files[0];e.target.value="";if(!f)return;
  if(!S.img||!S.polys.length){$("saveInfo").textContent="Muat foto dan DXF dulu, baru muat settingan.";return}
  try{const j=JSON.parse(await f.text());if(j.versi!==1)throw new Error("bukan file settingan");
    for(const i of viewIds)if(j.tampilan?.[i]!==undefined)$(i).value=j.tampilan[i];
    setPose(j.pose);S.cps=(j.titik||[]).filter(k=>["u","v","X","Y","Z"].every(n=>Number.isFinite(k[n])));
    for(const n of S.layers.keys())S.layers.set(n,!(j.layerMati||[]).includes(n));
    syncSliders(true);layerRender();cpRender();redraw();$("saveInfo").textContent=`Settingan dimuat (foto: ${j.foto}, DXF: ${(j.dxf||[]).join(", ")}).`+(j.foto!==S.photoName?"\nPERINGATAN: nama foto berbeda.":"");
  }catch(err){$("saveInfo").textContent="Gagal memuat settingan: "+err.message}};

const ovBar=document.createElement("div");ovBar.className="row";ovBar.innerHTML="<button>🗑 Hapus foto</button><button>🗑 Hapus DXF</button>";$("info").before(ovBar);
const ovClear=m=>{S.cps=[];S.pending=null;S.before=null;ov.querySelectorAll("canvas").forEach(c=>c.getContext("2d")?.clearRect(0,0,c.width,c.height));$("info").textContent=m;try{cpRender();redraw()}catch{}};
ovBar.children[0].onclick=()=>{S.img=null;S.meta=null;S.photoName="";ovClear("Foto dihapus.")};
ovBar.children[1].onclick=()=>{S.polys=[];S.layers=new Map();S.dxfNames=[];layerRender();ovClear("DXF dihapus.")};
$("fPhoto").onchange=e=>{const f=e.target.files[0];e.target.value="";if(f)loadPhoto(f)};
$("fDxf").onchange=e=>{const f=[...e.target.files];e.target.value="";if(f.length)loadDxf(f)};
ov.addEventListener("drop",e=>{e.preventDefault();const f=[...e.dataTransfer.files],d=f.filter(x=>/\.dxf$/i.test(x.name)),p=f.find(x=>/\.(jpe?g|png)$/i.test(x.name));if(p)loadPhoto(p);if(d.length)loadDxf(d)});
for(const id of["E","N","Z","yaw","pitch","roll","f35","k1","vs","lw","op","far","cmode","color"])$(id).addEventListener("input",()=>{cpRender();redraw()});
for(const id of["zone","hemi"])$(id).addEventListener("change",()=>{applyMeta();cpRender();redraw()});
$("resetPose").onclick=()=>{if(S.initial){setPose(S.initial);cpRender();redraw()}};
$("addCp").onclick=()=>{S.adding=!S.adding;S.pending=null;$("addCp").setAttribute("aria-pressed",S.adding);$("addCp").textContent=S.adding?"Selesai menambah":"+ Tambah titik";redraw()};
$("solve").onclick=solve;
$("undo").onclick=()=>{if(S.before){setPose(S.before);S.before=null;cpRender();redraw()}};
})();
