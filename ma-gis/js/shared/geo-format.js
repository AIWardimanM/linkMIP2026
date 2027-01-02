/* ---------- koordinat, baca/tulis format GIS, GeoTIFF ---------- */
(()=>{
const D=Math.PI/180,A=6378137,F=1/298.257223563,E2=F*(2-F),EP=E2/(1-E2),K=.9996;
/* crs: "ll" = WGS 84 lon/lat, atau "50N", "50S" = UTM */
function toLL(p,crs){
  if(crs==="ll")return p;
  const zone=parseInt(crs),x=p[0]-500000,y=crs.endsWith("S")?p[1]-1e7:p[1];
  const mu=y/K/(A*(1-E2/4-3*E2**2/64-5*E2**3/256)),e1=(1-Math.sqrt(1-E2))/(1+Math.sqrt(1-E2));
  const f=mu+(3*e1/2-27*e1**3/32)*Math.sin(2*mu)+(21*e1**2/16-55*e1**4/32)*Math.sin(4*mu)+(151*e1**3/96)*Math.sin(6*mu)+(1097*e1**4/512)*Math.sin(8*mu);
  const s=Math.sin(f),c=Math.cos(f),t=Math.tan(f),N=A/Math.sqrt(1-E2*s*s),T=t*t,C=EP*c*c,R=A*(1-E2)/(1-E2*s*s)**1.5,d=x/(N*K);
  const lat=f-(N*t/R)*(d*d/2-(5+3*T+10*C-4*C*C-9*EP)*d**4/24+(61+90*T+298*C+45*T*T-252*EP-3*C*C)*d**6/720);
  const lon=(d-(1+2*T+C)*d**3/6+(5-2*C+28*T-3*C*C+8*EP+24*T*T)*d**5/120)/c;
  return[zone*6-183+lon/D,lat/D,p[2]];
}
function fromLL(p,crs){
  if(crs==="ll")return p;
  const zone=parseInt(crs),ph=p[1]*D,sn=Math.sin(ph),cs=Math.cos(ph),tn=Math.tan(ph);
  const N=A/Math.sqrt(1-E2*sn*sn),T=tn*tn,C=EP*cs*cs,a=cs*(p[0]-(zone*6-183))*D;
  const M=A*((1-E2/4-3*E2**2/64-5*E2**3/256)*ph-(3*E2/8+3*E2**2/32+45*E2**3/1024)*Math.sin(2*ph)+(15*E2**2/256+45*E2**3/1024)*Math.sin(4*ph)-(35*E2**3/3072)*Math.sin(6*ph));
  const x=K*N*(a+(1-T+C)*a**3/6+(5-18*T+T*T+72*C-58*EP)*a**5/120)+500000;
  let y=K*(M+N*tn*(a*a/2+(5-T+9*C+4*C*C)*a**4/24+(61-58*T+T*T+600*C-330*EP)*a**6/720));
  if(crs.endsWith("S"))y+=1e7;
  return[x,y,p[2]];
}
const convert=(p,a,b)=>a===b?p:fromLL(toLL(p,a),b);
const mapFeature=(f,fn)=>({...f,parts:f.parts.map(r=>r.map(fn))});
const feat=(type,parts,layer,props)=>({type,parts,layer:layer||"0",props:props||{}});
const num=v=>{const n=+v;return Number.isFinite(n)?n:0};
const pos=c=>[num(c[0]),num(c[1]),num(c[2])];
const xml=s=>String(s).replace(/[<>&"]/g,c=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;"}[c]));
const same=(a,b)=>Math.abs(a[0]-b[0])<1e-9&&Math.abs(a[1]-b[1])<1e-9;
const closeRing=r=>r.length&&!same(r[0],r[r.length-1])?[...r,r[0]]:r;

/* ---- pembaca: hasil {features, crs (null = tidak diketahui)} ---- */
function fromDXF(text){
  const r=parseDXF(text);
  return{crs:null,features:r.polys.map(p=>{const q=p.pts.map(x=>[...x]);
    const type=q.length===1?"Point":q.length>3&&same(q[0],q.at(-1))?"Polygon":"LineString";return feat(type,[q],p.layer)}),
    note:Object.entries(r.skipped).map(([k,n])=>`${k} ${n}`).join(", ")};
}
function fromGeoJSON(j,name){
  const out=[];
  const geom=(g,props)=>{if(!g)return;const c=g.coordinates,l=props.layer||name;
    const add=(t,parts)=>out.push(feat(t,parts.map(r=>r.map(pos)),l,props));
    if(g.type==="Point")add("Point",[[c]]);else if(g.type==="MultiPoint")c.forEach(p=>add("Point",[[p]]));
    else if(g.type==="LineString")add("LineString",[c]);else if(g.type==="MultiLineString")c.forEach(r=>add("LineString",[r]));
    else if(g.type==="Polygon")add("Polygon",c);else if(g.type==="MultiPolygon")c.forEach(p=>add("Polygon",p));
    else if(g.type==="GeometryCollection")g.geometries.forEach(x=>geom(x,props))};
  const walk=o=>{if(!o)return;if(o.type==="FeatureCollection")o.features.forEach(walk);else if(o.type==="Feature")geom(o.geometry,{...o.properties});else geom(o,{})};
  (Array.isArray(j)?j:[j]).forEach(walk);
  const first=out[0]?.parts[0]?.[0];
  return{features:out,crs:first&&Math.abs(first[0])<=180&&Math.abs(first[1])<=90?"ll":null};
}
function fromKML(text,name){
  const doc=new DOMParser().parseFromString(text,"application/xml"),out=[];
  if(doc.querySelector("parsererror"))throw new Error("XML tidak valid");
  const all=(e,t)=>[...e.getElementsByTagNameNS("*",t)];
  const coords=e=>(all(e,"coordinates")[0]?.textContent.trim().split(/\s+/)||[]).map(s=>pos(s.split(",")));
  for(const pm of all(doc,"Placemark")){
    const child=t=>[...pm.children].find(c=>c.localName===t)?.textContent.trim();
    const folder=pm.parentElement.localName==="Folder"?[...pm.parentElement.children].find(c=>c.localName==="name")?.textContent:null;
    const props={};if(child("name"))props.name=child("name");
    all(pm,"SimpleData").forEach(d=>props[d.getAttribute("name")]=d.textContent);
    all(pm,"Data").forEach(d=>props[d.getAttribute("name")]=d.textContent.trim());
    const layer=props.layer||folder||name;
    all(pm,"Point").forEach(e=>out.push(feat("Point",[coords(e)],layer,props)));
    all(pm,"LineString").forEach(e=>out.push(feat("LineString",[coords(e)],layer,props)));
    all(pm,"Polygon").forEach(e=>out.push(feat("Polygon",all(e,"LinearRing").map(coords),layer,props)));
  }
  return{features:out,crs:"ll"};
}
function fromGPX(text,name){
  const doc=new DOMParser().parseFromString(text,"application/xml"),out=[];
  const all=(e,t)=>[...e.getElementsByTagNameNS("*",t)];
  const pt=e=>[num(e.getAttribute("lon")),num(e.getAttribute("lat")),num(all(e,"ele")[0]?.textContent)];
  const label=e=>{const n=[...e.children].find(c=>c.localName==="name");return n?{name:n.textContent}:{}};
  all(doc,"wpt").forEach(e=>out.push(feat("Point",[[pt(e)]],name,label(e))));
  all(doc,"rte").forEach(e=>out.push(feat("LineString",[all(e,"rtept").map(pt)],name,label(e))));
  all(doc,"trk").forEach(e=>all(e,"trkseg").forEach(s=>out.push(feat("LineString",[all(s,"trkpt").map(pt)],name,label(e)))));
  return{features:out,crs:"ll"};
}
function fromWKT(text,name,props){
  const out=[],re=/(MULTIPOINT|MULTILINESTRING|MULTIPOLYGON|POINT|LINESTRING|POLYGON)\s*(?:ZM|Z|M)?\s*(\([^A-Za-z]*\))/gi;let m;
  while((m=re.exec(text))){
    const t=m[1].toUpperCase(),tree=JSON.parse("["+m[2].replace(/([-+\d.eE]+(?:\s+[-+\d.eE]+)+)/g,s=>"["+s.trim().split(/\s+/).map(Number)+"]").replace(/\(/g,"[").replace(/\)/g,"]")+"]")[0];
    const add=(type,parts)=>out.push(feat(type,parts.map(r=>r.map(pos)),name,props));
    if(t==="POINT")add("Point",[tree]);else if(t==="MULTIPOINT")tree.forEach(p=>add("Point",[[Array.isArray(p[0])?p[0]:p]]));
    else if(t==="LINESTRING")add("LineString",[tree]);else if(t==="MULTILINESTRING")tree.forEach(r=>add("LineString",[r]));
    else if(t==="POLYGON")add("Polygon",tree);else tree.forEach(p=>add("Polygon",p));
  }
  return{features:out,crs:null};
}
function csvRows(text){
  const head=text.slice(0,text.indexOf("\n")+1||text.length),sep=[";","\t",","].sort((a,b)=>head.split(b).length-head.split(a).length)[0];
  const rows=[];let row=[],v="",q=false;
  for(let i=0;i<text.length;i++){const c=text[i];
    if(q){if(c==='"'){if(text[i+1]==='"'){v+='"';i++}else q=false}else v+=c}
    else if(c==='"')q=true;else if(c===sep){row.push(v);v=""}else if(c==="\n"){row.push(v);rows.push(row);row=[];v=""}else if(c!=="\r")v+=c}
  if(v||row.length){row.push(v);rows.push(row)}
  return{rows,sep};
}
function fromCSV(text,name){
  const{rows,sep}=csvRows(text.replace(/^\uFEFF/,""));const h=(rows.shift()||[]).map(s=>s.trim().toLowerCase());
  const find=(...n)=>h.findIndex(x=>n.includes(x));
  const n=v=>+(sep===";"?String(v).replace(",","."):v);
  const w=find("wkt","geometry");
  if(w>=0)return{crs:null,features:rows.flatMap(r=>fromWKT(r[w]||"",name,Object.fromEntries(h.map((k,i)=>[k,r[i]]).filter((x,i)=>i!==w))).features)};
  const x=find("x","lon","lng","long","longitude","easting","east","bujur"),y=find("y","lat","latitude","northing","north","lintang"),z=find("z","elevation","elevasi","rl","alt");
  if(x<0||y<0)throw new Error("CSV butuh kolom x,y / lon,lat / easting,northing / wkt");
  const id=find("id"),part=find("part"),type=find("type"),lay=find("layer"),groups=new Map();
  rows.forEach((r,i)=>{if(!r[x]||!r[y]||!Number.isFinite(n(r[x]))||!Number.isFinite(n(r[y])))return;
    const key=id>=0?r[id]:"p"+i;let f=groups.get(key);
    if(!f){f=feat(type>=0&&r[type]?r[type]:"Point",[],lay>=0?r[lay]:name,Object.fromEntries(h.map((k,j)=>[k,r[j]]).filter((a,j)=>![x,y,z,id,part,type,lay,find("vertex")].includes(j))));f.map=new Map();groups.set(key,f)}
    const pk=part>=0?r[part]:0;let ring=f.map.get(pk);if(!ring){f.map.set(pk,ring=[]);f.parts.push(ring)}
    ring.push([n(r[x]),n(r[y]),z>=0?n(r[z])||0:0])});
  const features=[...groups.values()].map(({map,...f})=>f);
  const f0=features[0]?.parts[0][0];
  return{features,crs:f0&&Math.abs(f0[0])<=180&&Math.abs(f0[1])<=90?"ll":null};
}
function readShp(buf){
  const v=new DataView(buf),out=[];let p=100;
  while(p+12<=v.byteLength){
    const len=v.getUint32(p+4)*2,s=p+8,t=v.getInt32(s,true);p=s+len;
    const d=o=>v.getFloat64(o,true),base=t%10,hasZ=t>10&&t<20;
    if(base===1){out.push(["Point",[[[d(s+4),d(s+12),hasZ?d(s+20):0]]]]);continue}
    if(base===8){const n=v.getInt32(s+36,true);for(let i=0;i<n;i++)out.push(["Point",[[[d(s+40+i*16),d(s+48+i*16),hasZ?d(s+40+n*16+16+i*8):0]]]]);continue}
    if(base!==3&&base!==5){out.push(null);continue}
    const np=v.getInt32(s+36,true),n=v.getInt32(s+40,true),start=[];
    for(let i=0;i<np;i++)start.push(v.getInt32(s+44+i*4,true));
    const xy=s+44+np*4,zo=xy+n*16+16;
    const parts=start.map((a,i)=>{const b=start[i+1]??n,r=[];for(let k=a;k<b;k++)r.push([d(xy+k*16),d(xy+k*16+8),hasZ?d(zo+k*8):0]);return r});
    out.push([base===5?"Polygon":"LineString",parts]);
  }
  return out;
}
function readDbf(u8){
  const v=new DataView(u8.buffer,u8.byteOffset,u8.byteLength),n=v.getUint32(4,true),head=v.getUint16(8,true),size=v.getUint16(10,true),dec=new TextDecoder("utf-8"),fields=[];
  for(let o=32;o<head-1&&u8[o]!==13;o+=32)fields.push({name:dec.decode(u8.subarray(o,o+11)).replace(/\0.*$/,""),len:u8[o+16]});
  return Array.from({length:n},(_,i)=>{let o=head+i*size+1;return Object.fromEntries(fields.map(f=>{const s=dec.decode(u8.subarray(o,o+f.len)).trim();o+=f.len;return[f.name,s]}))});
}
function crsFromPrj(t){
  if(!t)return null;const m=t.match(/UTM[_ ]zone[_ ](\d+)\s*([NS])/i);
  if(m)return/WGS[_ ]?(19)?84/i.test(t)?+m[1]+m[2].toUpperCase():null;
  return/^GEOGCS/i.test(t.trim())&&/WGS[_ ]?(19)?84/i.test(t)?"ll":null;
}
function fromShpZip(u8){
  const files=fflate.unzipSync(u8),names=Object.keys(files),out=[];let crs=null,first=true;
  for(const n of names.filter(x=>/\.shp$/i.test(x)&&!x.startsWith("__MACOSX"))){
    const stem=n.slice(0,-4),get=e=>files[names.find(x=>x.toLowerCase()===(stem+e).toLowerCase())];
    const shp=files[n],geo=readShp(shp.slice().buffer),dbf=get(".dbf"),rows=dbf?readDbf(dbf):[],prj=get(".prj");
    const c=crsFromPrj(prj&&fflate.strFromU8(prj));
    if(first){crs=c;first=false}else if(c!==crs)throw new Error("Shapefile dalam ZIP memakai sistem koordinat berbeda. Pisahkan ZIP-nya.");
    geo.forEach((g,i)=>{if(!g)return;const props=rows[i]||{};out.push(feat(g[0],g[1],props.layer||props.LAYER||stem.split("/").pop(),props))});
  }
  if(!out.length)throw new Error("Tidak ada geometri .shp di dalam ZIP");
  return{features:out,crs};
}
async function read(file){
  const ext=file.name.split(".").pop().toLowerCase(),name=file.name.replace(/\.[^.]+$/,"");
  if(ext==="zip")return fromShpZip(new Uint8Array(await file.arrayBuffer()));
  if(ext==="kmz"){const z=fflate.unzipSync(new Uint8Array(await file.arrayBuffer())),k=Object.keys(z).find(x=>/\.kml$/i.test(x));if(!k)throw new Error("KMZ tanpa file KML");return fromKML(fflate.strFromU8(z[k]),name)}
  const t=await file.text();
  if(ext==="dxf")return fromDXF(t);if(ext==="kml")return fromKML(t,name);if(ext==="gpx")return fromGPX(t,name);
  if(ext==="csv"||ext==="txt")return/^\s*(MULTI)?(POINT|LINESTRING|POLYGON)/i.test(t)?fromWKT(t,name):fromCSV(t,name);
  if(ext==="wkt")return fromWKT(t,name);
  if(ext==="ndjson"||ext==="geojsonl")return fromGeoJSON(t.split("\n").filter(s=>s.trim()).map(s=>JSON.parse(s.replace(/^\x1e/,""))),name);
  if(ext==="geojson"||ext==="json")return fromGeoJSON(JSON.parse(t),name);
  throw new Error("Format ."+ext+" belum didukung");
}

/* ---- penulis ---- */
const geom=f=>f.type==="Point"?{type:"Point",coordinates:f.parts[0][0]}:f.type==="Polygon"?{type:"Polygon",coordinates:f.parts.map(closeRing)}:f.parts.length>1?{type:"MultiLineString",coordinates:f.parts}:{type:"LineString",coordinates:f.parts[0]};
const toGeoJSON=fs=>JSON.stringify({type:"FeatureCollection",features:fs.map(f=>({type:"Feature",properties:{layer:f.layer,...f.props},geometry:geom(f)}))});
function toKML(fs,name){
  const c=r=>r.map(p=>p.join(",")).join(" "),layers=new Map();
  for(const f of fs){if(!layers.has(f.layer))layers.set(f.layer,[]);layers.get(f.layer).push(f)}
  const ring=(r,i)=>{const t=i?"innerBoundaryIs":"outerBoundaryIs";return`<${t}><LinearRing><coordinates>${c(closeRing(r))}</coordinates></LinearRing></${t}>`};
  const g=f=>f.type==="Point"?`<Point><coordinates>${c(f.parts[0])}</coordinates></Point>`:f.type==="Polygon"?`<Polygon>${f.parts.map(ring).join("")}</Polygon>`:
    `<MultiGeometry>${f.parts.map(r=>`<LineString><tessellate>1</tessellate><coordinates>${c(r)}</coordinates></LineString>`).join("")}</MultiGeometry>`;
  return`<?xml version="1.0" encoding="UTF-8"?>\n<kml xmlns="http://www.opengis.net/kml/2.2"><Document><name>${xml(name)}</name>`+[...layers].map(([l,list])=>`<Folder><name>${xml(l)}</name>`+list.map(f=>`<Placemark><name>${xml(f.props.name||l)}</name><ExtendedData>${Object.entries({layer:l,...f.props}).map(([k,v])=>`<Data name="${xml(k)}"><value>${xml(v)}</value></Data>`).join("")}</ExtendedData>${g(f)}</Placemark>`).join("\n")+"</Folder>").join("")+"</Document></kml>";
}
function toGPX(fs){
  const pt=(t,p,extra="")=>`<${t} lat="${p[1]}" lon="${p[0]}"><ele>${p[2]}</ele>${extra}</${t}>`,nm=f=>`<name>${xml(f.props.name||f.layer)}</name>`;
  return`<?xml version="1.0" encoding="UTF-8"?>\n<gpx version="1.1" creator="MaGIS" xmlns="http://www.topografix.com/GPX/1/1">`+fs.filter(f=>f.type==="Point").map(f=>pt("wpt",f.parts[0][0],nm(f))).join("")+
    fs.filter(f=>f.type!=="Point").map(f=>`<trk>${nm(f)}${f.parts.map(r=>`<trkseg>${r.map(p=>pt("trkpt",p)).join("")}</trkseg>`).join("")}</trk>`).join("")+"</gpx>";
}
function toCSV(fs){
  const q=v=>/[",\n]/.test(v)?'"'+String(v).replace(/"/g,'""')+'"':v,out=["layer,type,id,part,vertex,x,y,z"];
  fs.forEach((f,i)=>f.parts.forEach((r,j)=>r.forEach((p,k)=>out.push([q(f.layer),f.type,i+1,j+1,k+1,...p].join(",")))));
  return out.join("\r\n");
}
function toDXF(fs){
  const o=["0","SECTION","2","ENTITIES"],clean=l=>String(l).replace(/[<>\/\\":;?*|=,\r\n]/g,"_")||"0";
  const put=(...a)=>{for(const x of a)o.push(String(x))};
  for(const f of fs){const l=clean(f.layer);
    if(f.type==="Point"){const p=f.parts[0][0];put(0,"POINT",8,l,10,p[0],20,p[1],30,p[2]);continue}
    for(let r of f.parts){const closed=r.length>2&&(f.type==="Polygon"||same(r[0],r.at(-1)));if(closed&&same(r[0],r.at(-1)))r=r.slice(0,-1);
      put(0,"POLYLINE",8,l,66,1,70,8+(closed?1:0),10,0,20,0,30,0);
      for(const p of r)put(0,"VERTEX",8,l,10,p[0],20,p[1],30,p[2],70,32);
      put(0,"SEQEND",8,l)}}
  put(0,"ENDSEC",0,"EOF");return o.join("\r\n")+"\r\n";
}
function prjText(crs){
  const g='GEOGCS["GCS_WGS_1984",DATUM["D_WGS_1984",SPHEROID["WGS_1984",6378137.0,298.257223563]],PRIMEM["Greenwich",0.0],UNIT["Degree",0.0174532925199433]]';
  if(crs==="ll")return g;const z=parseInt(crs),s=crs.endsWith("S");
  return`PROJCS["WGS_1984_UTM_Zone_${crs}",${g},PROJECTION["Transverse_Mercator"],PARAMETER["False_Easting",500000.0],PARAMETER["False_Northing",${s?1e7:0}.0],PARAMETER["Central_Meridian",${z*6-183}.0],PARAMETER["Scale_Factor",0.9996],PARAMETER["Latitude_Of_Origin",0.0],UNIT["Meter",1.0]]`;
}
function shpSet(list,type,crs){
  const recs=list.map(f=>{
    let parts=type===11?[f.parts[0]]:f.parts;
    if(type===15)parts=parts.map((r,i)=>{r=closeRing(r);let a=0;for(let k=1;k<r.length;k++)a+=(r[k][0]-r[k-1][0])*(r[k][1]+r[k-1][1]);return(i?a>0:a<0)?r.slice().reverse():r});
    const pts=parts.flat(),xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]),zs=pts.map(p=>p[2]),mm=a=>a.reduce((r,v)=>[Math.min(r[0],v),Math.max(r[1],v)],[1/0,-1/0]);
    const bb=[mm(xs),mm(ys),mm(zs)],n=pts.length,len=type===11?36:44+4*parts.length+16*n+16+8*n;
    const b=new DataView(new ArrayBuffer(len));b.setInt32(0,type,true);const d=(o,v)=>b.setFloat64(o,v,true);
    if(type===11){d(4,pts[0][0]);d(12,pts[0][1]);d(20,pts[0][2])}
    else{d(4,bb[0][0]);d(12,bb[1][0]);d(20,bb[0][1]);d(28,bb[1][1]);b.setInt32(36,parts.length,true);b.setInt32(40,n,true);
      let s=0;parts.forEach((r,i)=>{b.setInt32(44+i*4,s,true);s+=r.length});
      let o=44+4*parts.length;for(const p of pts){d(o,p[0]);d(o+8,p[1]);o+=16}d(o,bb[2][0]);d(o+8,bb[2][1]);o+=16;for(const p of pts){d(o,p[2]);o+=8}}
    return{bytes:new Uint8Array(b.buffer),bb}});
  const box=[0,1,2].map(i=>recs.reduce((r,x)=>[Math.min(r[0],x.bb[i][0]),Math.max(r[1],x.bb[i][1])],[1/0,-1/0]));
  const total=100+recs.reduce((s,r)=>s+8+r.bytes.length,0),shp=new Uint8Array(total),shx=new Uint8Array(100+8*recs.length);
  const head=(u,len)=>{const v=new DataView(u.buffer);v.setInt32(0,9994);v.setInt32(24,len/2);v.setInt32(28,1000,true);v.setInt32(32,type,true);
    [box[0][0],box[1][0],box[0][1],box[1][1],box[2][0],box[2][1],0,0].forEach((n,i)=>v.setFloat64(36+i*8,n,true));return v};
  const a=head(shp,total),b=head(shx,shx.length);let o=100;
  recs.forEach((r,i)=>{a.setInt32(o,i+1);a.setInt32(o+4,r.bytes.length/2);b.setInt32(100+i*8,o/2);b.setInt32(104+i*8,r.bytes.length/2);shp.set(r.bytes,o+8);o+=8+r.bytes.length});
  /* DBF: layer + atribut (nama kolom maks. 10 karakter) */
  const enc=new TextEncoder(),keys=["layer",...new Set(list.flatMap(f=>Object.keys(f.props)))].filter((k,i,a)=>a.findIndex(x=>x.toLowerCase()===k.toLowerCase())===i).slice(0,64);
  const used=new Set(),cols=keys.map(k=>{let n=k.replace(/\W/g,"_").slice(0,10),i=1;while(used.has(n.toLowerCase()))n=n.slice(0,8)+i++;used.add(n.toLowerCase());
    const vals=list.map(f=>enc.encode(String(k==="layer"?f.layer:f.props[k]??"")).slice(0,254));return{n,vals,len:Math.max(1,...vals.map(v=>v.length))}});
  const rec=1+cols.reduce((s,c)=>s+c.len,0),hl=33+32*cols.length,dbf=new Uint8Array(hl+rec*list.length+1).fill(32);
  dbf.fill(0,0,hl);const v=new DataView(dbf.buffer);dbf[0]=3;v.setUint32(4,list.length,true);v.setUint16(8,hl,true);v.setUint16(10,rec,true);
  cols.forEach((c,i)=>{const p=32+i*32;dbf.set(enc.encode(c.n),p);dbf[p+11]=67;dbf[p+16]=c.len});dbf[hl-1]=13;
  list.forEach((f,i)=>{let p=hl+i*rec+1;for(const c of cols){dbf.set(c.vals[i],p);p+=c.len}});dbf[dbf.length-1]=26;
  return{shp,shx,dbf,prj:enc.encode(prjText(crs)),cpg:enc.encode("UTF-8")};
}
function toShpZip(fs,name,crs){
  const files={};
  for(const[t,code,suf]of[["Point",11,"titik"],["LineString",13,"garis"],["Polygon",15,"poligon"]]){
    const list=fs.filter(f=>f.type===t);if(!list.length)continue;
    for(const[e,d]of Object.entries(shpSet(list,code,crs)))files[`${name}_${suf}.${e}`]=d;}
  return fflate.zipSync(files);
}
/* hasil: {name, data}. fs dalam sistem koordinat src */
function write(fs,format,name,src,dst){
  if(format==="kml"||format==="kmz"||format==="gpx")dst="ll";
  const out=fs.map(f=>mapFeature(f,p=>convert(p,src,dst)));
  if(format==="kml")return{name:name+".kml",data:fflate.strToU8(toKML(out,name))};
  if(format==="kmz")return{name:name+".kmz",data:fflate.zipSync({"doc.kml":fflate.strToU8(toKML(out,name))})};
  if(format==="shp")return{name:name+"_shp.zip",data:toShpZip(out,name,dst)};
  const fn={geojson:toGeoJSON,csv:toCSV,dxf:toDXF,gpx:toGPX}[format];
  return{name:name+"."+format,data:fflate.strToU8(fn(out))};
}
/* ---- GeoTIFF RGB(A). m = [a,b,c,d,e,f]: X=a*kolom+b*baris+c, Y=d*kolom+e*baris+f ---- */
function geotiff(img,m,crs){
  const{width:w,height:h,data}=img,pix=fflate.zlibSync(data,{level:6});
  const geo=crs==="ll";
  const keys=[1,1,0,geo?3:3,1024,0,1,geo?2:1,1025,0,1,1,geo?2048:3072,0,1,geo?4326:(crs.endsWith("S")?32700:32600)+parseInt(crs)];
  const tags=[[256,4,[w]],[257,4,[h]],[258,3,[8,8,8,8]],[259,3,[8]],[262,3,[2]],[273,4,[0]],[277,3,[4]],[278,4,[h]],[279,4,[pix.length]],[284,3,[1]],[338,3,[2]],
    [34264,12,[m[0],m[1],0,m[2],m[3],m[4],0,m[5],0,0,0,0,0,0,0,1]],[34735,3,keys]];
  const size={3:2,4:4,12:8},ifd=2+tags.length*12+4;let extra=8+ifd;
  const off=tags.map(([,t,v])=>{const n=size[t]*v.length;if(n<=4)return 0;const o=extra;extra+=n+(n%2);return o});
  const out=new Uint8Array(extra+pix.length),v=new DataView(out.buffer);
  v.setUint16(0,0x4949,true);v.setUint16(2,42,true);v.setUint32(4,8,true);v.setUint16(8,tags.length,true);
  tags.forEach(([id,t,val],i)=>{const e=10+i*12;v.setUint16(e,id,true);v.setUint16(e+2,t,true);v.setUint32(e+4,val.length,true);
    let o=off[i]||e+8;if(off[i])v.setUint32(e+8,o,true);
    for(let x of val){if(id===273)x=extra;if(t===3)v.setUint16(o,x,true);else if(t===4)v.setUint32(o,x,true);else v.setFloat64(o,x,true);o+=size[t]}});
  out.set(pix,extra);return out;
}
/* gambar vektor sederhana untuk pratinjau */
function preview(cv,fs){
  const dpr=devicePixelRatio||1,w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;cv.width=w*dpr;cv.height=h*dpr;
  const g=cv.getContext("2d");g.setTransform(dpr,0,0,dpr,0,0);
  let x0=1/0,y0=1/0,x1=-1/0,y1=-1/0;for(const f of fs)for(const r of f.parts)for(const p of r){x0=Math.min(x0,p[0]);x1=Math.max(x1,p[0]);y0=Math.min(y0,p[1]);y1=Math.max(y1,p[1])}
  if(x0>x1)return;const k=Math.min((w-40)/(x1-x0||1),(h-60)/(y1-y0||1)),X=x=>w/2+(x-(x0+x1)/2)*k,Y=y=>h/2+10-(y-(y0+y1)/2)*k;
  const colors=["#c6f24e","#00e5ff","#ff40ff","#ffe600","#ff9f43","#7ea1ff"],names=[...new Set(fs.map(f=>f.layer))];
  for(const f of fs){g.strokeStyle=g.fillStyle=colors[names.indexOf(f.layer)%colors.length];g.beginPath();
    if(f.type==="Point"){g.fillRect(X(f.parts[0][0][0])-2,Y(f.parts[0][0][1])-2,4,4);continue}
    for(const r of f.parts)r.forEach((p,i)=>i?g.lineTo(X(p[0]),Y(p[1])):g.moveTo(X(p[0]),Y(p[1])));g.stroke()}
}
window.GEO={toLL,fromLL,convert,read,write,geotiff,preview,feat};
})();
