/* STR Surpac teks (nomor, Y, X, Z) <-> DXF */
window.STR={toDXF(text){
 const S=[];let cur=[];const end=()=>{if(cur.length)S.push(cur);cur=[]};
 for(const l of text.split(/\r?\n/).slice(2)){const c=l.split(",").map(v=>v.trim()),n=+c[0];if(!n){end();if(/END/i.test(l))break;continue}
  if(cur.length&&cur[0].n!=n)end();const y=parseFloat(c[1]),x=parseFloat(c[2]),z=parseFloat(c[3])||0;if(isFinite(x)&&isFinite(y))cur.push({n,x,y,z})}
 end();if(!S.length)throw new Error("tidak ada titik terbaca (hanya STR teks)");
 const g=v=>`10\n${v.x}\n20\n${v.y}\n30\n${v.z}\n`;let o="0\nSECTION\n2\nENTITIES\n";
 for(const s of S){const h=`8\nSTR_${s[0].n}\n`;if(s.length<2){o+="0\nPOINT\n"+h+g(s[0]);continue}
  const a=s[0],b=s[s.length-1],cl=s.length>2&&a.x==b.x&&a.y==b.y&&a.z==b.z;
  o+=`0\nPOLYLINE\n${h}66\n1\n10\n0\n20\n0\n30\n0\n70\n${cl?9:8}\n`+(cl?s.slice(0,-1):s).map(v=>"0\nVERTEX\n"+h+g(v)+"70\n32\n").join("")+"0\nSEQEND\n"}
 return o+"0\nENDSEC\n0\nEOF\n"},
 fromPolys(polys,name){
 const used=new Set(polys.map(p=>+(/^STR_(\d+)$/.exec(p.layer)||[])[1]).filter(Boolean)),ids=new Map();let next=1;
 const id=l=>{const m=/^STR_(\d+)$/.exec(l);if(m&&+m[1])return+m[1];if(!ids.has(l)){while(used.has(next))next++;used.add(next);ids.set(l,next)}return ids.get(l)};
 let o=`${name},,,0.000,0.000,0.000\n0, 0.000, 0.000, 0.000, 0.000, 0.000, 0.000\n`;
 for(const p of polys){if(p.text!=null)continue;const n=id(p.layer);o+=p.pts.map(q=>`${n}, ${q[1].toFixed(3)}, ${q[0].toFixed(3)}, ${q[2].toFixed(3)},\n`).join("")+"0, 0.000, 0.000, 0.000,\n"}
 return o+"0, 0.000, 0.000, 0.000, END\n"}};
