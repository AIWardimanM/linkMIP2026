import cdt2d from 'https://cdn.jsdelivr.net/npm/cdt2d@1.0.0/+esm';
export function build(src,sp,maxEdge,skip0){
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
