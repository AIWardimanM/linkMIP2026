/* ---------- MaGIS: fungsi bersama, sumbu XYZ, pengali Z ---------- */
window.MG=(()=>{
const M={};
M.$=id=>document.getElementById(id);
M.save=(data,name,type)=>{const a=document.createElement("a");a.href=URL.createObjectURL(data instanceof Blob?data:new Blob([data],{type:type||"application/octet-stream"}));a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000)};
M.stamp=()=>{const d=new Date(),z=n=>String(n).padStart(2,"0");return`${d.getFullYear()}-${z(d.getMonth()+1)}-${z(d.getDate())}_${z(d.getHours())}-${z(d.getMinutes())}`};
M.clean=n=>n.replace(/\.[^.]+$/,"").replace(/[\\/:*?"<>|\s]+/g,"-").slice(0,80);
/* basis: kanan & atas kamera dalam koordinat Z-up (X timur, Y utara, Z elevasi) */
M.gizmo=(cv,right,up,labels="XYZ")=>{
  const dpr=devicePixelRatio||1,S=86;if(cv.width!==S*dpr){cv.width=cv.height=S*dpr}
  const g=cv.getContext("2d");g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,S,S);
  const back=[right[1]*up[2]-right[2]*up[1],right[2]*up[0]-right[0]*up[2],right[0]*up[1]-right[1]*up[0]];
  const ax=[["X","#ef3340",0],["Y","#22c55e",1],["Z","#3d6bff",2]].filter(a=>labels.includes(a[0])).sort((a,b)=>back[a[2]]-back[b[2]]);
  g.lineWidth=4;g.lineCap="round";g.font="bold 12px sans-serif";g.textAlign="center";g.textBaseline="middle";
  for(const[n,col,i]of ax){const x=right[i],y=-up[i],c=S/2,ex=c+x*28,ey=c+y*28,len=Math.hypot(x,y);
    g.strokeStyle=g.fillStyle=col;g.beginPath();g.moveTo(c,c);g.lineTo(ex,ey);g.stroke();
    if(len>.15){const ux=x/len,uy=y/len;g.beginPath();g.moveTo(ex+ux*8,ey+uy*8);g.lineTo(ex-uy*5,ey+ux*5);g.lineTo(ex+uy*5,ey-ux*5);g.fill();g.fillText(n,ex+ux*15,ey+uy*15)}
    else{g.beginPath();g.arc(c,c,5,0,7);g.fill();g.fillText(n,c+11,c-11)}}
};
/* kamera three.js (Y-up) -> basis Z-up */
M.camBasis=cam=>{const e=cam.matrixWorld.elements;return[[e[0],-e[2],e[1]],[e[4],-e[6],e[5]]]};
M.veBar=(value,onChange,label="Z ×")=>{
  const d=document.createElement("div");d.className="vebar";
  d.innerHTML=`<span></span><input type="range" min="1" max="10" step="0.5" aria-label="Vertical exaggeration"><input type="number" min="1" max="10" step="0.5" aria-label="Angka vertical exaggeration">`;
  d.firstChild.textContent=label;const[,r,n]=d.children;r.value=n.value=value;
  const set=v=>{v=Math.min(10,Math.max(1,v));r.value=v;onChange(v);return v};
  r.oninput=()=>{n.value=set(+r.value)};n.oninput=()=>{if(+n.value>=1)set(+n.value)};n.onchange=()=>{n.value=set(+n.value||1)};
  d.reset=()=>{r.value=n.value=1};return d;
};
/* pasang sumbu dan pengali Z pada tiap jendela 3D */
M.viewer=(section,camera)=>{
  const q=c=>section.querySelector("."+c),cv=document.createElement("canvas");cv.className="gizmo";cv.hidden=true;q("stage").append(cv);
  let model=null,grid=null,h=0,ve=1;
  const apply=()=>{if(model)model.scale.y=ve;if(grid)grid.position.y=-h*ve/2};
  const bar=M.veBar(1,v=>{ve=v;apply()});bar.hidden=true;section.append(bar);
  (function loop(){requestAnimationFrame(loop);if(!model||!section.offsetParent)return;M.gizmo(cv,...M.camBasis(camera))})();
  return{model(m,g,height){model=m;grid=g;h=height;ve=1;bar.reset();cv.hidden=bar.hidden=false;apply()},clear(){model=grid=null;cv.hidden=bar.hidden=true}};
};
return M;
})();
