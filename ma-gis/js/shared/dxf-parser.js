(()=>{
const D=Math.PI/180;
/* ---------- parser DXF (ASCII) ---------- */
function aci(i){
  const base={1:"#ff3b30",2:"#ffe600",3:"#30e050",4:"#00e5ff",5:"#3d6bff",6:"#ff40ff",7:"#ffffff",8:"#8a8a8a",9:"#c0c0c0"};
  if(base[i])return base[i];
  if(i>=10&&i<250){const h=(Math.floor(i/10)-1)*15,l=[50,75,40,60,30][Math.floor((i%10)/2)];return`hsl(${h} ${i%2?55:100}% ${l}%)`}
  return"#ffffff";
}
function parseDXF(text){
  if(text.startsWith("AutoCAD Binary DXF"))throw new Error("DXF biner belum didukung. Simpan ulang sebagai DXF ASCII.");
  const L=text.split(/\r\n|\r|\n/),P=[];
  for(let i=0;i+1<L.length;i+=2)P.push([parseInt(L[i],10),L[i+1].trim()]);
  const layerColor=new Map(),blocks=new Map(),ents=[],skipped={};
  let section="",i=0,block=null;
  const read=()=>{const type=P[i][1],g=[];i++;while(i<P.length&&P[i][0]!==0)g.push(P[i++]);
    const o={type,g,n:(c,d=0)=>{const h=g.find(x=>x[0]===c);return h?parseFloat(h[1]):d},s:(c,d="")=>{const h=g.find(x=>x[0]===c);return h?h[1]:d}};return o};
  while(i<P.length){
    if(P[i][0]!==0){i++;continue}
    const e=read();
    if(e.type==="SECTION"){section=e.s(2);continue}
    if(e.type==="ENDSEC"){section="";continue}
    if(e.type==="LAYER"){layerColor.set(e.s(2),Math.abs(e.n(62,7)));continue}
    if(e.type==="BLOCK"){block={base:[e.n(10),e.n(20),e.n(30)],ents:[]};blocks.set(e.s(2),block);continue}
    if(e.type==="ENDBLK"){block=null;continue}
    if(e.type==="POLYLINE"){e.verts=[];while(i<P.length&&P[i][1]==="VERTEX")e.verts.push(read());if(i<P.length&&P[i][1]==="SEQEND")read()}
    if(section==="BLOCKS"&&block)block.ents.push(e);else if(section==="ENTITIES")ents.push(e);
  }
  const polys=[];
  const arc=(cx,cy,z,r,a0,a1)=>{if(a1<=a0)a1+=Math.PI*2;const n=Math.max(8,Math.ceil((a1-a0)/(Math.PI/36))),out=[];for(let k=0;k<=n;k++){const a=a0+(a1-a0)*k/n;out.push([cx+r*Math.cos(a),cy+r*Math.sin(a),z])}return out};
  const bulged=(v,closed)=>{const out=[],n=v.length,m=closed?n:n-1;for(let k=0;k<m;k++){const a=v[k],b=v[(k+1)%n];out.push(a.p);
    if(a.b){const th=4*Math.atan(a.b),dx=b.p[0]-a.p[0],dy=b.p[1]-a.p[1],c=Math.hypot(dx,dy);if(c>0){const h=c/2/Math.tan(th/2),cx=(a.p[0]+b.p[0])/2-dy/c*h,cy=(a.p[1]+b.p[1])/2+dx/c*h,r=Math.hypot(a.p[0]-cx,a.p[1]-cy),s=Math.atan2(a.p[1]-cy,a.p[0]-cx),st=Math.max(2,Math.ceil(Math.abs(th)/(Math.PI/36)));
      for(let j=1;j<st;j++){const q=s+th*j/st;out.push([cx+r*Math.cos(q),cy+r*Math.sin(q),a.p[2]+(b.p[2]-a.p[2])*j/st])}}}}
    if(n)out.push(v[closed?0:n-1].p);return out};
  function spline(e){
    const deg=e.n(71,3),knots=e.g.filter(x=>x[0]===40).map(x=>+x[1]),pts=(cx,cy,cz)=>{const r=[];for(const[c,val]of e.g){if(c===cx)r.push([+val,0,0]);else if(c===cy&&r.length)r[r.length-1][1]=+val;else if(c===cz&&r.length)r[r.length-1][2]=+val}return r};
    const cp=pts(10,20,30),fit=pts(11,21,31);
    if(fit.length>1)return fit;
    if(cp.length<=deg||knots.length!==cp.length+deg+1)return cp;
    const out=[],t0=knots[deg],t1=knots[cp.length],n=Math.min(2000,cp.length*8);
    for(let s=0;s<=n;s++){const t=t0+(t1-t0)*s/n;let k=deg;while(k<cp.length-1&&t>=knots[k+1])k++;
      const d=[];for(let j=0;j<=deg;j++)d[j]=cp[j+k-deg].slice();
      for(let r=1;r<=deg;r++)for(let j=deg;j>=r;j--){const den=knots[j+1+k-r]-knots[j+k-deg],a=den?(t-knots[j+k-deg])/den:0;for(let q=0;q<3;q++)d[j][q]=(1-a)*d[j-1][q]+a*d[j][q]}
      out.push(d[deg])}
    return out;
  }
  function emit(e,tf,inherit,depth){
    let layer=e.s(8,"0");if(layer==="0"&&inherit)layer=inherit.layer;
    let col=e.n(62,256);if(col===0&&inherit)col=inherit.col;if(col===256)col=layerColor.get(layer)??7;
    const flip=e.n(230,1)<0;
    const add=(pts,ocs)=>{if(!pts.length)return;const out=pts.map(p=>tf(ocs&&flip?[-p[0],p[1],-p[2]]:p));if(out.every(p=>p.every(Number.isFinite)))polys.push({layer,color:aci(col),aci:col,pts:out,type:e.type})};
    const pt=(a,b,c)=>[e.n(a),e.n(b),e.n(c)];
    switch(e.type){
      case"LINE":add([pt(10,20,30),pt(11,21,31)]);break;
      case"POINT":add([pt(10,20,30)]);break;
      case"TEXT":case"MTEXT":{if(!window.dxText)break;const t=e.g.filter(x=>x[0]===3||x[0]===1).map(x=>x[1]).join("").replace(/\\P/g," ").replace(/\\[A-Za-z][^;\\]*;|[{}]/g,""),k=polys.length;add([pt(10,20,30)]);if(polys.length>k)Object.assign(polys.at(-1),{text:t,h:e.n(40,1),rot:e.n(50),type:"TEXT"});break}
      case"3DFACE":{const q=[pt(10,20,30),pt(11,21,31),pt(12,22,32),pt(13,23,33)];add([...q,q[0]]);break}
      case"LWPOLYLINE":{const z=e.n(38),v=[];for(const[c,val]of e.g){if(c===10)v.push({p:[+val,0,z],b:0});else if(c===20&&v.length)v[v.length-1].p[1]=+val;else if(c===42&&v.length)v[v.length-1].b=+val}add(bulged(v,e.n(70)&1),true);break}
      case"POLYLINE":{const fl=e.n(70),xyz=q=>[q.n(10),q.n(20),q.n(30)];
        if(fl&64){const vs=e.verts.filter(q=>q.n(70)&64).map(xyz);for(const q of e.verts.filter(q=>!(q.n(70)&64))){const idx=[71,72,73,74].map(c=>Math.abs(q.n(c))).filter(Boolean).map(k=>vs[k-1]).filter(Boolean);if(idx.length)add([...idx,idx[0]])}}
        else if(fl&16){const m=e.n(71),n=e.n(72),vs=e.verts.map(xyz);for(let a=0;a<m;a++)add(vs.slice(a*n,a*n+n));for(let b=0;b<n;b++)add(Array.from({length:m},(_,a)=>vs[a*n+b]).filter(Boolean))}
        else{const is3d=fl&8,z=e.n(30),v=e.verts.filter(q=>!(q.n(70)&16)).map(q=>({p:[q.n(10),q.n(20),is3d?q.n(30):z],b:q.n(42)}));add(bulged(v,fl&1),!is3d)}break}
      case"CIRCLE":add(arc(e.n(10),e.n(20),e.n(30),e.n(40),0,Math.PI*2),true);break;
      case"ARC":add(arc(e.n(10),e.n(20),e.n(30),e.n(40),e.n(50)*D,e.n(51)*D),true);break;
      case"SPLINE":add(spline(e));break;
      case"INSERT":{const b=blocks.get(e.s(2));if(!b||depth>8)break;
        const sx=e.n(41,1),sy=e.n(42,1),sz=e.n(43,1),c=Math.cos(e.n(50)*D),s=Math.sin(e.n(50)*D),o=pt(10,20,30);
        const t2=p=>{const x=(p[0]-b.base[0])*sx,y=(p[1]-b.base[1])*sy,z=(p[2]-b.base[2])*sz;let q=[o[0]+x*c-y*s,o[1]+x*s+y*c,o[2]+z];if(flip)q=[-q[0],q[1],-q[2]];return tf(q)};
        for(const ch of b.ents)emit(ch,t2,{layer,col},depth+1);break}
      default:skipped[e.type]=(skipped[e.type]||0)+1;
    }
  }
  for(const e of ents)emit(e,p=>p,null,0);
  return{polys,skipped};
}
window.parseDXF=parseDXF;
})();
