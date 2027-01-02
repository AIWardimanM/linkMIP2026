export function readMesh(buf){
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
const $=id=>document.getElementById(id),box=$('v'),say=t=>$('info').textContent=t;
const ren=new THREE.WebGLRenderer({antialias:true,alpha:true,logarithmicDepthBuffer:true});box.appendChild(ren.domElement);
const scene=new THREE.Scene(),world=new THREE.Group(),surf=new THREE.Group(),over=new THREE.Group();
const cam=new THREE.PerspectiveCamera(50,1,1,1e6),ctl=new OrbitControls(cam,ren.domElement);
const sun=new THREE.DirectionalLight(0xffffff,1.4);sun.position.set(-1,1,0.5);
world.add(surf,over);scene.add(world,sun,new THREE.HemisphereLight(0xffffff,0x556655,1.7));
const render=()=>ren.render(scene,cam);
new ResizeObserver(()=>{ren.setSize(box.clientWidth,box.clientHeight);cam.aspect=box.clientWidth/box.clientHeight;cam.updateProjectionMatrix();render();}).observe(box);
ctl.addEventListener('change',render);
const colors=[0x8a9a5b,0xc8923c,0x4f86a8,0xa65f5f],lineColors=[0xe53935,0x1e88e5,0xfdd835,0x8e24aa];
let origin=null,ortho=null,plane=null,lines=[],grid=null;
const local=(x,y,z)=>{origin??=[Math.floor(x),Math.floor(y),Math.floor(z)];return [x-origin[0],z-origin[2],-(y-origin[1])];};
