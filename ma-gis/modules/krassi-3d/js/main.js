import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js';
import cdt2d from 'https://cdn.jsdelivr.net/npm/cdt2d@1.0.0/+esm';
function parseDXF(text){
  const a=text.split(/\r?\n/),out=[];let inEnt=false,e=null,poly=null;
  const flush=()=>{
    if(!e)return;
    const {t,d}=e;
    if(t==='LWPOLYLINE'){
      const z=d.z38||0,p=e.xs.map((x,i)=>[x,e.ys[i],z]);
      if(d.f&1&&p.length)p.push(p[0]);
      out.push({layer:d.layer,p});
    }else if(t==='POLYLINE'){poly={layer:d.layer,p:[],f:d.f||0,z:d.z||0};}
    else if(t==='VERTEX'&&poly){poly.p.push([d.x,d.y,(poly.f&8)?(d.z||0):poly.z]);}
    else if(t==='SEQEND'&&poly){
      if(!(poly.f&80)){if(poly.f&1&&poly.p.length)poly.p.push(poly.p[0]);out.push(poly);}
      poly=null;
    }else if(t==='LINE')out.push({layer:d.layer,p:[[d.x,d.y,d.z||0],[d.x2,d.y2,d.z2||0]]});
    else if(t==='POINT')out.push({layer:d.layer,p:[[d.x,d.y,d.z||0]]});
    e=null;
  };
  for(let i=0;i+1<a.length;i+=2){
    const c=+a[i],v=a[i+1].trim();
    if(c===0){flush();if(v==='ENDSEC')inEnt=false;else if(inEnt)e={t:v,d:{layer:'0'},xs:[],ys:[]};continue;}
    if(c===2&&v==='ENTITIES'){inEnt=true;continue;}
    if(!e)continue;
    const d=e.d,n=+v;
    if(c===8)d.layer=v;else if(c===70)d.f=n;else if(c===38)d.z38=n;
    else if(c===10){d.x=n;e.xs.push(n);}else if(c===20){d.y=n;e.ys.push(n);}
    else if(c===30)d.z=n;else if(c===11)d.x2=n;else if(c===21)d.y2=n;else if(c===31)d.z2=n;
  }
  flush();
  return out.filter(l=>l.p.every(q=>q.every(Number.isFinite)));
}
function build(src,sp,maxEdge,skip0){
  const pts=[],zs=[],edges=[],map=new Map(),seen=new Set();let o=null;
  const add=q=>{
    o??=[Math.floor(q[0]),Math.floor(q[1])];
    const x=q[0]-o[0],y=q[1]-o[1],k=Math.round(x*100)+','+Math.round(y*100);
    let i=map.get(k);
    if(i===undefined){i=pts.length;map.set(k,i);pts.push([x,y]);zs.push(q[2]);}
    return i;
  };
  for(const l of src){
    let last=null,lastQ=null;
    l.p.forEach((q,j)=>{
      if(skip0&&q[2]===0){last=null;return;}
      if(last!==null&&j<l.p.length-1&&Math.hypot(q[0]-lastQ[0],q[1]-lastQ[1])<sp)return;
      const i=add(q);
      if(last!==null&&last!==i){
        const k=Math.min(i,last)+'_'+Math.max(i,last);
        if(!seen.has(k)){seen.add(k);edges.push([last,i]);}
      }
      last=i;lastQ=q;
    });
  }
  if(pts.length<3)throw new Error('titik berelevasi kurang dari 3');
  let tri,breakline=true;
  try{tri=cdt2d(pts,edges,{exterior:true});}catch(e){tri=cdt2d(pts);breakline=false;}
  // kupas segitiga panjang hanya dari tepi luar
  const key=(a,b)=>a<b?a+'_'+b:b+'_'+a,adj=new Map(),sides=t=>[[t[0],t[1]],[t[1],t[2]],[t[2],t[0]]];
  tri.forEach((t,n)=>sides(t).forEach(([a,b])=>{const k=key(a,b);(adj.get(k)||adj.set(k,[]).get(k)).push(n);}));
  const dead=new Uint8Array(tri.length),queue=[...adj.values()].filter(v=>v.length===1).map(v=>v[0]);
  while(queue.length){
    const n=queue.pop();
    if(dead[n]||!sides(tri[n]).some(([a,b])=>Math.hypot(pts[a][0]-pts[b][0],pts[a][1]-pts[b][1])>maxEdge))continue;
    dead[n]=1;
    sides(tri[n]).forEach(([a,b])=>adj.get(key(a,b)).forEach(m=>{if(!dead[m])queue.push(m);}));
  }
  return {pts,zs,tri:tri.filter((_,n)=>!dead[n]),o,breakline};
}
function readMesh(buf){
  const b=new Uint8Array(buf),dv=new DataView(buf);
  if(new TextDecoder().decode(b.subarray(1,14))!=='MINESCAPEMESH'||b[14]!==67)throw new Error('bukan mesh MineScape terkompresi');
  let out=new Uint8Array(1<<20),n=0;
  const room=k=>{if(n+k>out.length){const t=new Uint8Array(Math.max(out.length*2,n+k));t.set(out.subarray(0,n));out=t;}};
  // blok LZ4 berantai: [panjang u32][data]
  for(let p=15;p+4<=b.length;){
    const len=dv.getUint32(p,true);p+=4;
    if(!len)break;
    const end=p+len;
    if(end>b.length)throw new Error('file terpotong');
    while(p<end){
      const t=b[p++];let L=t>>4,c;
      if(L===15)do{c=b[p++];L+=c;}while(c===255);
      room(L);out.set(b.subarray(p,p+L),n);n+=L;p+=L;
      if(p>=end)break;
      const off=b[p]|b[p+1]<<8;p+=2;
      let M=t&15;
      if(M===15)do{c=b[p++];M+=c;}while(c===255);
      M+=4;
      if(!off||off>n)throw new Error('data kompresi tidak dikenali');
      room(M);for(let i=0;i<M;i++,n++)out[n]=out[n-off];
    }
  }
  const sig=[32,0,0,0,4,0,0,0,0,0,0,0];
  let s=0;while(s<n&&!sig.every((v,i)=>out[s+i]===v))s++;
  const d=new DataView(out.buffer,0,n),nv=Number(d.getBigUint64(s+12,true)),nt=Number(d.getBigUint64(s+20,true));
  let q=s+28;
  if(!nv||!nt||q+nv*24+nt*12>n)throw new Error('susunan titik/segitiga tidak cocok');
  const xyz=new Float64Array(nv*3),tri=new Uint32Array(nt*3);
  for(let i=0;i<xyz.length;i++,q+=8)xyz[i]=d.getFloat64(q,true);
  for(let i=0;i<tri.length;i++,q+=4){tri[i]=d.getUint32(q,true);if(tri[i]>=nv)throw new Error('indeks segitiga di luar batas');}
  return {xyz,tri};
}
const $=id=>document.getElementById(id),say=t=>$('info').textContent=t,box=$('v');
const ren=new THREE.WebGLRenderer({canvas:$('gl'),antialias:true,alpha:true,logarithmicDepthBuffer:true});
const scene=new THREE.Scene(),world=new THREE.Group(),surf=new THREE.Group(),vec=new THREE.Group();
const cam=new THREE.PerspectiveCamera(50,1,1,1e6),ctl=new OrbitControls(cam,$('gl'));
const sun=new THREE.DirectionalLight(0xffffff,1.4);sun.position.set(-1,1,0.5);
const hemi=new THREE.HemisphereLight(0xffffff,0x556655,1.7);sun.layers.enableAll();hemi.layers.enableAll();
world.add(surf,vec);scene.add(world,sun,hemi);
const colors=[0x8a9a5b,0xc8923c,0x4f86a8,0xa65f5f],pal=['#e53935','#1e88e5','#f9a825','#8e24aa','#00897b','#6d4c41'];
let origin=null,ortho=null,grid=null,helper=null,split=false,items=[],o2={s:1,x:0,y:0};
const local=(x,y,z)=>{origin??=[Math.floor(x),Math.floor(y),Math.floor(z)];return [x-origin[0],z-origin[2],-(y-origin[1])];};
async function loadOrtho(file){
  const tif=await GeoTIFF.fromBlob(file),first=await tif.getImage();
  const k=Math.min(1,+$('res').value/Math.max(first.getWidth(),first.getHeight()));
  const w=Math.round(first.getWidth()*k),h=Math.round(first.getHeight()*k);let src=first;
  for(let i=1,n=await tif.getImageCount();i<n;i++){
    const im=await tif.getImage(i);
    if(!(im.fileDirectory.NewSubfileType&4)&&im.getWidth()>=w&&im.getWidth()<src.getWidth())src=im;
  }
  if(src.getBitsPerSample()!==8)throw new Error('hanya ortofoto 8-bit yang didukung');
  const ph=src.fileDirectory.PhotometricInterpretation,spp=src.getSamplesPerPixel();
  let data,n=3;
  if(ph===2){n=spp>=4?4:3;data=await src.readRasters({samples:[0,1,2,3].slice(0,n),width:w,height:h,interleave:true});}
  else data=await src.readRGB({width:w,height:h,interleave:true});
  const cv=document.createElement('canvas');cv.width=w;cv.height=h;
  const cx=cv.getContext('2d'),out=cx.createImageData(w,h),nd=first.getGDALNoData();
  for(let p=0,i=0;p<w*h;p++,i+=n){
    out.data.set([data[i],data[i+1],data[i+2],n===4?data[i+3]:(nd!==null&&data[i]===nd&&data[i+1]===nd&&data[i+2]===nd?0:255)],p*4);
  }
  cx.putImageData(out,0,0);
  const tex=new THREE.CanvasTexture(cv);tex.colorSpace=THREE.SRGBColorSpace;tex.anisotropy=8;
  ortho={tex,box:first.getBoundingBox()};
}
// elevasi permukaan di (x,z) lokal, pakai indeks kisi 25 m
function elevAt(x,z){
  if(!grid){
    grid=new Map();
    for(const m of surf.children){
      if(!m.visible)continue;
      const p=m.geometry.attributes.position,ix=m.geometry.index.array;
      for(let i=0;i<ix.length;i+=3){
        const t=[0,1,2].map(j=>[p.getX(ix[i+j]),p.getY(ix[i+j]),p.getZ(ix[i+j])]);
        const xs=t.map(q=>Math.floor(q[0]/25)),zs=t.map(q=>Math.floor(q[2]/25));
        for(let a=Math.min(...xs);a<=Math.max(...xs);a++)for(let b=Math.min(...zs);b<=Math.max(...zs);b++){
          const k=a+','+b;(grid.get(k)||grid.set(k,[]).get(k)).push(t);
        }
      }
    }
  }
  let best=null;
  for(const [a,b,c] of grid.get(Math.floor(x/25)+','+Math.floor(z/25))||[]){
    const det=(b[2]-c[2])*(a[0]-c[0])+(c[0]-b[0])*(a[2]-c[2]);if(!det)continue;
    const u=((b[2]-c[2])*(x-c[0])+(c[0]-b[0])*(z-c[2]))/det,v=((c[2]-a[2])*(x-c[0])+(a[0]-c[0])*(z-c[2]))/det;
    if(u>=-1e-6&&v>=-1e-6&&u+v<=1+1e-6){const y=u*a[1]+v*b[1]+(1-u-v)*c[1];if(best===null||y>best)best=y;}
  }
  return best;
}
function render(){
  const w=box.clientWidth,h=box.clientHeight;if(!w)return;
  ren.setSize(w,h,false);cam.aspect=(split?w/2:w)/h;cam.updateProjectionMatrix();
  ren.setScissorTest(split);
  if(split)for(const [i,l] of [[0,1],[1,2]]){ren.setViewport(i*w/2,0,w/2,h);ren.setScissor(i*w/2,0,w/2,h);cam.layers.set(l);ren.render(scene,cam);}
  else{ren.setViewport(0,0,w,h);cam.layers.enableAll();ren.render(scene,cam);}
  // sumbu XYZ
  $('gz2').hidden=!split;for(const id of['gz','gz2']){const g=$(id).getContext('2d'),e=cam.matrixWorld.elements;g.clearRect(0,0,80,80);g.lineWidth=3;g.font='bold 12px sans-serif';
  for(const [n,c,a] of [['X','#ef3340',[1,0,0]],['Y','#22c55e',[0,0,-1]],['Z','#3d6bff',[0,1,0]]]){
    const x=40+28*(a[0]*e[0]+a[1]*e[1]+a[2]*e[2]),y=40-28*(a[0]*e[4]+a[1]*e[5]+a[2]*e[6]);
    g.strokeStyle=g.fillStyle=c;g.beginPath();g.moveTo(40,40);g.lineTo(x,y);g.stroke();g.fillText(n,x-4,y-2);
  }}
}
ctl.addEventListener('change',render);
function view(kind='iso',target=world){
  const bb=new THREE.Box3().setFromObject(target);if(bb.isEmpty())return render();
  const c=bb.getCenter(new THREE.Vector3()),s=bb.getSize(new THREE.Vector3()),r=Math.max(s.x,s.z,s.y)||100;
  const d={iso:[0,.8,1],top:[0,1.4,.001],front:[0,0,1.4],side:[1.4,0,0]}[kind];
  cam.far=r*30;cam.position.set(c.x+d[0]*r,c.y+d[1]*r,c.z+d[2]*r);ctl.target.copy(c);cam.updateProjectionMatrix();ctl.update();render();
}
function drape(){
  const show=ortho&&$('on').checked;
  for(const m of surf.children){
    if(ortho){
      const [a,b,c,d]=ortho.box,p=m.geometry.attributes.position,uv=new Float32Array(p.count*2);
      for(let i=0;i<p.count;i++){uv[i*2]=(p.getX(i)+origin[0]-a-+$('dx').value)/(c-a);uv[i*2+1]=(origin[1]-p.getZ(i)-b-+$('dy').value)/(d-b);}
      m.geometry.setAttribute('uv',new THREE.BufferAttribute(uv,2));
    }
    m.material.map=show?ortho.tex:null;m.material.wireframe=$('wire').checked;m.material.needsUpdate=true;
  }
  grid=null;render();
}
function refresh(){
  for(const it of items){
    if(it.type==='surf')it.obj.visible=it.on;
    else for(const l of it.layers?.values()||[])l.obj.visible=it.on&&l.on;
  }
  grid=null;render();draw2();
}
function tree(){
  const dx=items.filter(i=>i.layers);
  $('src').replaceChildren(...(dx.length?dx.map(it=>{const l=document.createElement('label'),c=document.createElement('input');c.type='checkbox';c.checked=!!it.use;c.onchange=()=>it.use=c.checked;l.style.display='block';l.append(c,' '+it.name+' ('+it.type+')');return l;}):['Belum ada DXF.']));
  const q=$('find').value.toLowerCase();
  $('list').replaceChildren(...items.map(it=>{
    const d=document.createElement('details'),s=document.createElement('summary');d.open=it.open;d.ontoggle=()=>it.open=d.open;
    const chk=(on,fn)=>{const c=document.createElement('input');c.type='checkbox';c.checked=on;c.onclick=e=>e.stopPropagation();c.onchange=()=>{fn(c.checked);refresh();};return c;};
    const btn=(t,fn)=>{const b=document.createElement('button');b.textContent=t;b.onclick=e=>{e.preventDefault();fn();};return b;};
    s.append(chk(it.on,v=>it.on=v),` ${it.name} `,btn('⌖',()=>view('iso',it.obj)),btn('🗑',()=>remove(it)));d.append(s);
    for(const [n,l] of it.layers||[]){
      if(q&&!n.toLowerCase().includes(q))continue;
      const lab=document.createElement('label'),sw=document.createElement('b');sw.textContent='■ ';sw.style.color=l.color;
      lab.append(chk(l.on,v=>l.on=v),sw,`${n} (${l.lines.length})`);d.append(lab);
    }
    return d;
  }));
}
function remove(it){
  if(it.type==='surf')[...$('tg').options].find(o=>o.value===it.obj.uuid)?.remove();
  it.obj.removeFromParent();it.obj.traverse(o=>{o.geometry?.dispose();o.material?.dispose();});
  items=items.filter(i=>i!==it);if(!items.length&&!ortho)origin=null;
  if(it.type==='ortho'){ortho=null;drape();}
  tree();refresh();paint(false);redrape();meters();
}
function ext(it){
  if(it.type==='ortho')return ortho.box;
  const b=new THREE.Box3().setFromObject(it.obj);
  return [b.min.x+origin[0],origin[1]-b.max.z,b.max.x+origin[0],origin[1]-b.min.z];
}
function check(){
  const last=items.at(-1);if(!last||items.length<2)return '';
  const a=ext(last),far=items.slice(0,-1).every(i=>{const b=ext(i);return a[2]<b[0]||a[0]>b[2]||a[3]<b[1]||a[1]>b[3];});
  const f=r=>`X ${r[0].toFixed(0)}…${r[2].toFixed(0)}, Y ${r[1].toFixed(0)}…${r[3].toFixed(0)}`;
  return far?` PERINGATAN: tidak bertumpuk dengan data lain, beda sistem koordinat? ${last.name}: ${f(a)}; ${items[0].name}: ${f(ext(items[0]))}`:'';
}
function push(it){items.push({on:true,open:true,...it});tree();refresh();}
function addSurface(pos,idx,name){
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setIndex(new THREE.BufferAttribute(idx,1));
  const k=surf.children.length,m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({color:colors[k%4],flatShading:true,side:THREE.DoubleSide,polygonOffset:true,polygonOffsetFactor:1+k,polygonOffsetUnits:1+k}));
  const u={uMode:{value:0},uRamp:{value:null},uMin:{value:0},uMax:{value:1}};m.userData.u=u;
  m.material.onBeforeCompile=s=>{Object.assign(s.uniforms,u);
    s.vertexShader='varying float vH;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvH=position.y;');
    s.fragmentShader='varying float vH;uniform int uMode;uniform sampler2D uRamp;uniform float uMin,uMax;\n'+s.fragmentShader.replace('#include <map_fragment>','#ifdef USE_MAP\nif(all(greaterThanEqual(vMapUv,vec2(0.)))&&all(lessThanEqual(vMapUv,vec2(1.))))diffuseColor=texture2D(map,vMapUv);\n#endif\nif(uMode>0)diffuseColor.rgb=texture2D(uRamp,vec2(clamp((vH-uMin)/(uMax-uMin),0.,.999),.5)).rgb;');};
  m.layers.set(2);m.name=name;surf.add(m);$('tg').add(new Option(name,m.uuid));push({type:'surf',name,obj:m});drape();paint(false);redrape();view();
}
// warna elevasi / range
function paint(apply=true){
  if(!surf.children.length){$('leg').hidden=true;return;}
  const bb=new THREE.Box3();surf.children.forEach(m=>{m.geometry.computeBoundingBox();bb.union(m.geometry.boundingBox);});
  const lo=bb.min.y,hi=Math.max(bb.max.y,lo+.01),z0=origin[2]+lo,z1=origin[2]+hi;
  let br=$('rg').value.split(/[,; ]+/).filter(Boolean).map(Number).filter(Number.isFinite);
  if(br.length===1){const st=Math.max(br[0],(z1-z0)/200)||10;br=[];for(let v=(Math.floor(z0/st)+1)*st;v<z1;v+=st)br.push(v);}
  br.sort((x,y)=>x-y);
  for(const m of surf.children){
    if(apply&&(!$('tg').value||$('tg').value===m.uuid)){m.userData.mode=+$('cm').value;m.userData.op=+$('op').value;}
    const mode=m.userData.mode||0,op=m.userData.op??1,u=m.userData.u,data=new Uint8Array(4096),c=new THREE.Color();
    for(let i=0;i<1024;i++){
      const z=z0+(z1-z0)*i/1023,t=mode===2?br.filter(v=>v<=z).length/(br.length||1):i/1023;
      c.setHSL(.66*(1-t),.75,.5,THREE.SRGBColorSpace);const h=c.getHex(THREE.SRGBColorSpace);data.set([h>>16,h>>8&255,h&255,255],i*4);
    }
    u.uRamp.value?.dispose();const tx=new THREE.DataTexture(data,1024,1);tx.colorSpace=THREE.SRGBColorSpace;tx.needsUpdate=true;
    u.uRamp.value=tx;u.uMode.value=mode;u.uMin.value=lo;u.uMax.value=hi;
    m.material.opacity=op;m.material.transparent=op<1;m.material.depthWrite=op>=1;m.material.needsUpdate=true;
  }
  const modes=surf.children.map(m=>m.userData.mode||0),leg=$('leg');leg.hidden=!modes.some(Boolean);
  const row=(t,v)=>`<div><b style="color:hsl(${237*(1-t)},75%,50%)">■</b> ${v}</div>`;
  if(modes.includes(2)){const e=[z0,...br.filter(v=>v>z0&&v<z1),z1];leg.innerHTML=e.slice(0,-1).map((v,i)=>row(br.filter(x=>x<=v).length/(br.length||1),v.toFixed(1)+' – '+e[i+1].toFixed(1))).reverse().join('');}
  else leg.innerHTML=row(1,z1.toFixed(1))+row(.5,((z0+z1)/2).toFixed(1))+row(0,z0.toFixed(1));
  render();
}
// garis overlay disusun ulang mengikuti permukaan
function lineGeo(e,type){
  const v=[];
  for(const l of e.lines)for(let i=1;i<l.p.length;i++){
    const a=l.p[i-1],b=l.p[i],flat=type==='overlay'&&a[2]===0&&b[2]===0&&surf.children.length;
    const n=flat?Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/10)):1;
    const at=t=>{const q=local(a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t);if(flat){const y=elevAt(q[0],q[2]);if(y!==null)q[1]=y+.5;}return q;};
    for(let j=0;j<n;j++)v.push(...at(j/n),...at((j+1)/n));
  }
  return new THREE.BufferGeometry().setAttribute('position',new THREE.Float32BufferAttribute(v,3));
}
function redrape(){
  grid=null;
  for(const it of items)if(it.type==='overlay')for(const e of it.layers.values()){e.obj.geometry.dispose();e.obj.geometry=lineGeo(e,it.type);}
  xray();
}
function xray(){vec.traverse(o=>{if(o.material){o.material.depthTest=!$('xray').checked;o.renderOrder=$('xray').checked?2:0;}});render();}
function addDXF(text,name){
  const type=$('as').value,group=new THREE.Group(),layers=new Map();
  for(const l of parseDXF(text)){
    let e=layers.get(l.layer);if(!e)layers.set(l.layer,e={on:true,lines:[],color:pal[layers.size%pal.length]});e.lines.push(l);
  }
  if(!layers.size)throw new Error('tidak ada polyline, line, atau point');
  for(const e of layers.values()){
    e.obj=new THREE.LineSegments(lineGeo(e,type),new THREE.LineBasicMaterial({color:e.color}));
    e.obj.layers.set(1);if(type==='overlay')e.obj.layers.enable(2);group.add(e.obj);
  }
  vec.add(group);push({type,name,obj:group,layers,use:type==='kontur'&&!items.some(i=>i.use)});view();
}
async function add(files){
  // permukaan dimuat lebih dulu agar overlay bisa ditempel
  const rank=f=>/mesh$/i.test(f.name)?0:1;
  for(const f of [...files].sort((a,b)=>rank(a)-rank(b))){
    say('Membaca '+f.name+' …');
    try{
      if(/\.mesh$/i.test(f.name)){
        const {xyz,tri}=readMesh(await f.arrayBuffer()),pos=new Float32Array(xyz.length);
        for(let i=0;i<xyz.length;i+=3)pos.set(local(xyz[i],xyz[i+1],xyz[i+2]),i);
        addSurface(pos,tri,f.name);
      }else if(/\.dxf$/i.test(f.name))addDXF(await f.text(),f.name);
      else if(/\.tiff?$/i.test(f.name)){
        await loadOrtho(f);items.filter(i=>i.type==='ortho').forEach(i=>items.splice(items.indexOf(i),1));
        push({type:'ortho',name:f.name,obj:new THREE.Group()});tab(true);fit2();drape();
      }else throw new Error('jenis file tidak didukung');
      say(f.name+' dimuat.'+check());meters(f.size);
    }catch(e){say(f.name+': '+e.message);}
  }
}
$('go').onclick=()=>{say('Membuat DTM …');setTimeout(()=>{try{
  const src=items.filter(i=>i.use).flatMap(i=>[...i.layers.values()].filter(l=>l.on).flatMap(l=>l.lines));
  const m=build(src,+$('sp').value,+$('mx').value,$('z0').checked),pos=new Float32Array(m.pts.length*3);
  m.pts.forEach((p,i)=>pos.set(local(p[0]+m.o[0],p[1]+m.o[1],m.zs[i]),i*3));
  addSurface(pos,Uint32Array.from(m.tri.flat()),'DTM '+items.filter(i=>i.use).map(i=>i.name).join('+'));
  say('DTM jadi: '+m.tri.length+' segitiga.'+(m.breakline?'':' Breakline gagal, dipakai Delaunay biasa.'));
}catch(e){say('Gagal: '+e.message);}},30);};
// pemakaian memori; batas adalah patokan kenyamanan, bukan batas pasti
let bytes=0;
function meters(add=0){
  bytes=items.length?bytes+add:0;
  let tri=0,data=0;
  world.traverse(o=>{const g=o.geometry;if(!g)return;for(const a of Object.values(g.attributes))data+=a.array.byteLength;if(g.index){data+=g.index.array.byteLength;tri+=g.index.count/3;}});
  if(ortho)data+=ortho.tex.image.width*ortho.tex.image.height*4*1.33;
  const MB=v=>v/1048576,rows=[['File dimuat (total sesi)',MB(bytes),500,'MB'],['Segitiga',tri/1e6,2,'juta'],['Data 3D + tekstur',MB(data),800,'MB']],h=performance.memory;
  if(h)rows.push(['Memori JavaScript',MB(h.usedJSHeapSize),MB(h.jsHeapSizeLimit),'MB']);
  $('mem').innerHTML=rows.map(([n,v,m,s])=>`<div>${n}: ${v.toFixed(v<10?2:0)} ${s}, sisa ${Math.max(0,m-v).toFixed(m<10?2:0)}<meter min="0" max="${m}" high="${m*.75}" value="${v}"></meter></div>`).join('');
}
setInterval(()=>items.length&&meters(),5000);
// tab ortofoto 2D
const oc=$('oc'),cx=oc.getContext('2d');
function px(x,y){const [a,b,c,d]=ortho.box,im=ortho.tex.image;return [o2.x+(x-a-+$('dx').value)/(c-a)*im.width*o2.s,o2.y+(d+ +$('dy').value-y)/(d-b)*im.height*o2.s];}
function draw2(){
  oc.width=oc.clientWidth;oc.height=oc.clientHeight;if(!ortho||!oc.width)return;
  const im=ortho.tex.image;if(items.find(i=>i.type==='ortho')?.on)cx.drawImage(im,o2.x,o2.y,im.width*o2.s,im.height*o2.s);
  for(const it of items)if(it.type==='overlay'&&it.on)for(const l of it.layers.values())if(l.on){
    cx.strokeStyle=l.color;cx.beginPath();
    for(const p of l.lines)p.p.forEach((q,i)=>cx[i?'lineTo':'moveTo'](...px(q[0],q[1])));cx.stroke();
  }
}
function fit2(){if(!ortho)return;const im=ortho.tex.image;o2.s=Math.min(oc.clientWidth/im.width,oc.clientHeight/im.height);o2.x=(oc.clientWidth-im.width*o2.s)/2;o2.y=(oc.clientHeight-im.height*o2.s)/2;draw2();}
oc.onwheel=e=>{e.preventDefault();const f=e.deltaY<0?1.2:1/1.2;o2.x=e.offsetX-(e.offsetX-o2.x)*f;o2.y=e.offsetY-(e.offsetY-o2.y)*f;o2.s*=f;draw2();};
oc.onpointerdown=e=>oc.setPointerCapture(e.pointerId);
oc.onpointermove=e=>{
  if(e.buttons){o2.x+=e.movementX;o2.y+=e.movementY;draw2();}
  if(!ortho)return;const [a,b,c,d]=ortho.box,im=ortho.tex.image;
  say(`X ${(a+ +$('dx').value+(e.offsetX-o2.x)/o2.s/im.width*(c-a)).toFixed(2)}, Y ${(d+ +$('dy').value-(e.offsetY-o2.y)/o2.s/im.height*(d-b)).toFixed(2)}`);
};
function tab(two){$('o').hidden=$('tools2').hidden=!two;box.hidden=$('tools3').hidden=two;$('t2').setAttribute('aria-pressed',two);$('t3').setAttribute('aria-pressed',!two);two?draw2():render();}
$('t2').onclick=()=>tab(true);$('t3').onclick=()=>tab(false);
$('fit').onclick=()=>box.hidden?fit2():view();
$('shot').onclick=()=>{if(!box.hidden)render();const a=document.createElement('a');a.href=(box.hidden?oc:$('gl')).toDataURL();a.download='krassi.png';a.click();};
$('theme').onclick=()=>{const r=document.documentElement;r.dataset.theme=r.dataset.theme==='dark'?'':'dark';};
$('win').onclick=()=>{split=!split;$('split').hidden=$('c1').hidden=$('c2').hidden=!split;$('win').textContent=split?'1 jendela':'2 jendela';render();};
document.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>view(b.dataset.v));
const zx=v=>{v=Math.min(10,Math.max(1,+v||1));$('vs').value=$('vn').value=v;world.scale.y=v;render();};
$('vs').oninput=e=>zx(e.target.value);$('vn').onchange=e=>zx(e.target.value);
$('cm').onchange=$('op').oninput=$('rg').onchange=()=>paint();$('xray').onchange=xray;
$('wire').onchange=$('on').onchange=drape;$('dx').onchange=$('dy').onchange=()=>{drape();draw2();};
$('gr').onchange=()=>{
  if(helper){scene.remove(helper);helper=null;}
  const bb=new THREE.Box3().setFromObject(world);
  if($('gr').checked&&!bb.isEmpty()){const c=bb.getCenter(new THREE.Vector3()),s=bb.getSize(new THREE.Vector3());helper=new THREE.GridHelper(Math.max(s.x,s.z)*1.2,20);helper.position.set(c.x,bb.min.y,c.z);helper.layers.enableAll();scene.add(helper);}
  render();
};
const setAll=v=>{const q=$('find').value.toLowerCase();for(const it of items){if(v)it.on=true;else if(!q&&!it.layers)it.on=false;for(const [n,l] of it.layers||[])if(n.toLowerCase().includes(q))l.on=v;}tree();refresh();};
$('all').onclick=()=>setAll(true);$('none').onclick=()=>setAll(false);$('find').oninput=tree;
$('clear').onclick=()=>{if(confirm('Hapus semua file?'))[...items].forEach(remove);};
$('f').onchange=e=>{addAll([...e.target.files]);e.target.value='';};
addEventListener('dragover',e=>e.preventDefault());addEventListener('drop',e=>{e.preventDefault();addAll(e.dataTransfer.files);});
new ResizeObserver(()=>box.hidden?draw2():render()).observe(document.querySelector('main'));
$('save').onclick=async()=>{
  if(!surf.children.length)return say('Belum ada permukaan.');
  const s=world.scale.y;world.scale.y=1;world.updateMatrixWorld(true);surf.userData={originXYZ:origin};
  const glb=await new GLTFExporter().parseAsync(surf,{binary:true,onlyVisible:true});
  world.scale.y=s;world.updateMatrixWorld(true);
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([glb]));a.download='krassi.glb';a.click();say('GLB disimpan.');
};
const ray=new THREE.Raycaster();ray.layers.enableAll();
$('gl').ondblclick=e=>{
  const W=split?box.clientWidth/2:box.clientWidth;
  ray.setFromCamera(new THREE.Vector2(e.offsetX%W/W*2-1,1-e.offsetY/box.clientHeight*2),cam);
  const h=ray.intersectObjects(surf.children.filter(m=>m.visible))[0];
  if(h)say(`X ${(h.point.x+origin[0]).toFixed(2)}, Y ${(origin[1]-h.point.z).toFixed(2)}, Z ${(h.point.y/world.scale.y+origin[2]).toFixed(2)}`);
};

/* jembatan ke MaGIS: terima file dan tema, dukung .str */
async function addAll(list){const out=[];for(const f of list){try{out.push(/\.str$/i.test(f.name)?new File([STR.toDXF(await f.text())],f.name.replace(/str$/i,'dxf')):f);}catch(e){say(f.name+': '+e.message);}}if(out.length)await add(out);}
addEventListener('message',e=>{if(e.source!==parent)return;if(e.data.files)addAll(e.data.files);if(e.data.tema){const n=e.data.tema.match(/\d+/g);document.documentElement.dataset.theme=n&&+n[0]<128?'dark':'';}});
parent.postMessage('kr-ready','*');
