/* ---------- GeoPDF: georeferensi, layer, vektor, GeoTIFF ---------- */
(()=>{
const{$,save,clean}=MG;
const S={doc:null,page:null,lib:null,buf:null,name:"",ocg:null,geo:null,n:1,task:null};
const say=t=>$("pdInfo").textContent=t;
/* ---- georeferensi dari kamus halaman (ISO 32000 /VP atau OGC /LGIDict) ---- */
function readGeo(pageNo){
  const{PDFName,PDFDict,PDFArray,PDFNumber,PDFString,PDFHexString}=PDFLib,node=S.lib.getPage(pageNo-1).node;
  const get=(d,k)=>d instanceof PDFDict?d.lookup(PDFName.of(k)):undefined;
  const val=o=>o instanceof PDFNumber?o.asNumber():o instanceof PDFString||o instanceof PDFHexString?o.decodeText():o?.decodeText?o.decodeText():o?String(o).replace(/^\//,""):undefined;
  const arr=a=>a instanceof PDFArray?Array.from({length:a.size()},(_,i)=>+val(a.lookup(i))):null;
  const vps=get(node,"VP");
  if(vps instanceof PDFArray){
    let best=null;
    for(let i=0;i<vps.size();i++){const vp=vps.lookup(i),m=get(vp,"Measure");if(String(get(m,"Subtype"))!=="/GEO")continue;
      const b=arr(get(vp,"BBox")),g=arr(get(m,"GPTS")),l=arr(get(m,"LPTS"))||[0,0,0,1,1,1,1,0];if(!b||!g)continue;
      const area=Math.abs((b[2]-b[0])*(b[3]-b[1]));if(best&&area<=best.area)continue;
      const gcs=get(m,"GCS"),wkt=val(get(gcs,"WKT"))||"",epsg=val(get(gcs,"EPSG"));
      const pts=[];for(let k=0;k*2+1<g.length;k++)pts.push({px:b[0]+l[2*k]*(b[2]-b[0]),py:b[1]+l[2*k+1]*(b[3]-b[1]),lon:g[2*k+1],lat:g[2*k]});
      let utm=null;const mm=wkt.match(/UTM[_ ]zone[_ ](\d+)\s*([NS])/i);if(mm)utm=+mm[1]+mm[2].toUpperCase();
      else if(epsg>32600&&epsg<32661)utm=(epsg-32600)+"N";else if(epsg>32700&&epsg<32761)utm=(epsg-32700)+"S";
      best={area,pts,utm,src:"Adobe/ISO",datum:wkt.match(/DATUM\["([^"]+)/)?.[1]||(epsg?"EPSG:"+epsg:"")}}
    if(best)return best;
  }
  let lgi=get(node,"LGIDict");if(lgi instanceof PDFArray)lgi=lgi.lookup(0);
  if(lgi){const c=arr(get(lgi,"CTM")),pr=get(lgi,"Projection"),type=val(get(pr,"ProjectionType"));
    const zone=+val(get(pr,"Zone")),hem=val(get(pr,"Hemisphere"))||"N",neat=arr(get(lgi,"Neatline"));
    const crs=type==="UT"&&zone?zone+hem:type==="GEOGRAPHIC"?"ll":null;
    if(c&&crs){const box=S.lib.getPage(pageNo-1).getMediaBox(),n=neat||[box.x,box.y,box.x+box.width,box.y,box.x+box.width,box.y+box.height,box.x,box.y+box.height],pts=[];
      for(let i=0;i+1<n.length;i+=2){const[px,py]=[n[i],n[i+1]],ll=GEO.toLL([c[0]*px+c[2]*py+c[4],c[1]*px+c[3]*py+c[5],0],crs);pts.push({px,py,lon:ll[0],lat:ll[1]})}
      return{pts,utm:crs==="ll"?null:crs,src:"OGC/TerraGo",datum:String(val(get(pr,"Datum"))||"")}}}
  return null;
}
/* affine: titik halaman PDF -> koordinat target, kuadrat terkecil */
function affine(pts,crs){
  const t=pts.map(p=>GEO.fromLL([p.lon,p.lat,0],crs)),n=pts.length;
  const mx=pts.reduce((s,p)=>s+p.px,0)/n,my=pts.reduce((s,p)=>s+p.py,0)/n,ox=t.reduce((s,p)=>s+p[0],0)/n,oy=t.reduce((s,p)=>s+p[1],0)/n;
  let xx=0,xy=0,yy=0,xX=0,yX=0,xY=0,yY=0;
  pts.forEach((p,i)=>{const x=p.px-mx,y=p.py-my,X=t[i][0]-ox,Y=t[i][1]-oy;xx+=x*x;xy+=x*y;yy+=y*y;xX+=x*X;yX+=y*X;xY+=x*Y;yY+=y*Y});
  const d=xx*yy-xy*xy;if(Math.abs(d)<1e-9)return null;
  const a=(xX*yy-yX*xy)/d,b=(yX*xx-xX*xy)/d,c=(xY*yy-yY*xy)/d,e=(yY*xx-xY*xy)/d;
  const fn=(x,y)=>[a*(x-mx)+b*(y-my)+ox,c*(x-mx)+e*(y-my)+oy];
  fn.rms=Math.sqrt(pts.reduce((s,p,i)=>{const q=fn(p.px,p.py);return s+(q[0]-t[i][0])**2+(q[1]-t[i][1])**2},0)/n);
  return fn;
}
const crs=()=>$("pdCrs").value;
async function layers(){
  const box=$("pdLayers");box.textContent="";S.ocg=await S.doc.getOptionalContentConfig();
  const groups=S.ocg.getGroups();
  if(!groups){box.textContent="PDF ini tidak punya layer.";return}
  for(const[id,g]of Object.entries(groups)){const l=document.createElement("label"),c=document.createElement("input");l.style.display="block";c.type="checkbox";c.checked=g.visible;
    c.onchange=()=>{S.ocg.setVisibility(id,c.checked);render()};l.append(c," "+g.name);box.append(l)}
}
async function renderTo(canvas,scale){
  const vp=S.page.getViewport({scale});canvas.width=Math.round(vp.width);canvas.height=Math.round(vp.height);
  const task=S.page.render({canvasContext:canvas.getContext("2d"),viewport:vp,optionalContentConfigPromise:Promise.resolve(S.ocg)});
  return{task,vp};
}
async function render(){
  if(!S.page)return;const cv=$("pdCanvas"),base=S.page.getViewport({scale:1}),scale=Math.min(3,2000/Math.max(base.width,base.height));
  if(S.task){S.task.cancel();try{await S.task.promise}catch{}}
  const{task}=await renderTo(cv,scale);S.task=task;try{await task.promise}catch(e){if(e.name!=="RenderingCancelledException")say("Gagal menggambar: "+e.message)}
}
async function showPage(n){
  S.n=n;S.page=await S.doc.getPage(n);S.geo=null;
  try{if(S.lib)S.geo=readGeo(n)}catch(e){console.warn(e)}
  const g=$("pdGeo");
  if(S.geo){const lon=S.geo.pts.reduce((s,p)=>s+p.lon,0)/S.geo.pts.length,lat=S.geo.pts.reduce((s,p)=>s+p.lat,0)/S.geo.pts.length;
    $("pdCrs").value=S.geo.utm||Math.floor((lon+180)/6)+1+(lat<0?"S":"N");
    g.textContent=`Georeferensi ${S.geo.src} terbaca.\nPusat peta: ${lat.toFixed(5)}, ${lon.toFixed(5)}`+(S.geo.datum?`\nDatum di PDF: ${S.geo.datum}`:"")+(S.geo.datum&&!/WGS|EPSG:(4326|32[67])/i.test(S.geo.datum)?"\nPERINGATAN: datum bukan WGS 84, tidak ada transformasi datum.":"")}
  else g.textContent="Tidak ada georeferensi yang bisa dibaca. Ekspor koordinat tidak tersedia. Untuk GeoTIFF dengan batas manual, pakai tab Konversi.";
  $("pdPage").textContent=`Halaman ${n} / ${S.doc.numPages}`;await render();
}
async function load(file){
  try{say("Membaca "+file.name+"…");
    const buf=new Uint8Array(await file.arrayBuffer());
    if(S.doc)S.doc.destroy();
    S.doc=await pdfjsLib.getDocument({data:buf.slice(),isEvalSupported:false}).promise;S.name=file.name;
    try{S.lib=await PDFLib.PDFDocument.load(buf,{ignoreEncryption:true,updateMetadata:false})}catch{S.lib=null}
    await layers();await showPage(1);$("pdCap").textContent=file.name;say("");
  }catch(e){say("Gagal membuka PDF: "+e.message)}
}
/* ---- ambil garis vektor dari daftar operasi pdf.js ---- */
async function vectors(){
  const O=pdfjsLib.OPS,list=await S.page.getOperatorList(),groups=S.ocg.getGroups()||{},out=[],stack=[],marks=[];
  const mul=(m,n)=>[m[0]*n[0]+m[2]*n[1],m[1]*n[0]+m[3]*n[1],m[0]*n[2]+m[2]*n[3],m[1]*n[2]+m[3]*n[3],m[0]*n[4]+m[2]*n[5]+m[4],m[1]*n[4]+m[3]*n[5]+m[5]];
  let m=[1,0,0,1,0,0],path=[];
  const pt=(x,y)=>[m[0]*x+m[2]*y+m[4],m[1]*x+m[3]*y+m[5]];
  const flush=(type,close)=>{const layer=[...marks].reverse().find(x=>x)||"tanpa-layer";
    const visible=!marks.hidden;
    for(const r of path){if(r.length<2)continue;if((close||type==="Polygon")&&(r[0][0]!==r.at(-1)[0]||r[0][1]!==r.at(-1)[1]))r.push(r[0]);
      if(visible&&!(marks.off||[]).includes(layer))out.push({type:type==="Polygon"&&r.length>3?"Polygon":"LineString",layer,pts:r})}path=[]};
  const off=Object.values(groups).filter(g=>!g.visible).map(g=>g.name);marks.off=off;
  for(let i=0;i<list.fnArray.length;i++){
    const fn=list.fnArray[i],a=list.argsArray[i];
    if(fn===O.save)stack.push(m);else if(fn===O.restore)m=stack.pop()||m;else if(fn===O.transform)m=mul(m,a);
    else if(fn===O.paintFormXObjectBegin){stack.push(m);if(a[0])m=mul(m,a[0])}else if(fn===O.paintFormXObjectEnd)m=stack.pop()||m;
    else if(fn===O.beginMarkedContent)marks.push(null);
    else if(fn===O.beginMarkedContentProps)marks.push(a[0]==="OC"&&a[1]?groups[a[1].id]?.name||null:null);
    else if(fn===O.endMarkedContent)marks.pop();
    else if(fn===O.constructPath){const[ops,c]=a;let k=0,r=null;
      for(const op of ops){
        if(op===O.moveTo){r=[pt(c[k],c[k+1])];path.push(r);k+=2}
        else if(op===O.lineTo){r?.push(pt(c[k],c[k+1]));k+=2}
        else if(op===O.curveTo||op===O.curveTo2||op===O.curveTo3){const p0=r?.at(-1);let p1,p2,p3;
          if(op===O.curveTo){p1=pt(c[k],c[k+1]);p2=pt(c[k+2],c[k+3]);p3=pt(c[k+4],c[k+5]);k+=6}
          else{const q=pt(c[k],c[k+1]);p3=pt(c[k+2],c[k+3]);k+=4;p1=op===O.curveTo2?p0:q;p2=op===O.curveTo2?q:p3}
          if(p0)for(let s=1;s<=8;s++){const t=s/8,u=1-t;r.push([0,1].map(j=>u*u*u*p0[j]+3*u*u*t*p1[j]+3*u*t*t*p2[j]+t*t*t*p3[j]))}}
        else if(op===O.closePath){if(r)r.push(r[0])}
        else if(op===O.rectangle){const[x,y,w,h]=c.slice(k,k+4);k+=4;path.push([pt(x,y),pt(x+w,y),pt(x+w,y+h),pt(x,y+h),pt(x,y)]);r=null}
      }}
    else if(fn===O.stroke)flush("LineString");else if(fn===O.closeStroke)flush("LineString",true);
    else if([O.fill,O.eoFill,O.fillStroke,O.eoFillStroke,O.closeFillStroke,O.closeEOFillStroke].includes(fn))flush("Polygon",true);
    else if(fn===O.endPath)path=[];
  }
  return out;
}
$("pdFile").onchange=e=>{const f=e.target.files[0];e.target.value="";if(f)load(f)};
$("pd").addEventListener("dragover",e=>e.preventDefault());$("pd").addEventListener("drop",e=>{e.preventDefault();const f=[...e.dataTransfer.files].find(f=>/\.pdf$/i.test(f.name));if(f)load(f)});
const pdDel=document.createElement("button");pdDel.textContent="🗑 Hapus file";$("pdFile").closest("label").after(pdDel);
pdDel.onclick=()=>{if(!S.doc)return;S.doc.destroy();for(const k of["doc","geo","page","ocg","lib"])S[k]=null;$("pdCanvas").width=0;$("pdLayers").textContent="";$("pdCap").textContent="Seret GeoPDF ke sini"};
$("pdPrev").onclick=()=>{if(S.doc&&S.n>1)showPage(S.n-1)};$("pdNext").onclick=()=>{if(S.doc&&S.n<S.doc.numPages)showPage(S.n+1)};
$("pdTif").onclick=async()=>{
  if(!S.geo){say("Butuh GeoPDF dengan georeferensi.");return}
  try{say("Membuat GeoTIFF…");await new Promise(r=>setTimeout(r,30));
    const base=S.page.getViewport({scale:1}),dpi=+$("pdDpi").value,scale=Math.min(dpi/72,Math.sqrt(4e7/(base.width*base.height)));
    const c=document.createElement("canvas"),{task,vp}=await renderTo(c,scale);await task.promise;
    const f=affine(S.geo.pts,crs());if(!f)throw new Error("titik georeferensi tidak cukup");
    const at=(col,row)=>f(...vp.convertToPdfPoint(col,row)),o=at(0,0),u=at(c.width,0),v=at(0,c.height);
    const m=[(u[0]-o[0])/c.width,(v[0]-o[0])/c.height,o[0],(u[1]-o[1])/c.width,(v[1]-o[1])/c.height,o[1]];
    save(GEO.geotiff(c.getContext("2d").getImageData(0,0,c.width,c.height),m,crs()),clean(S.name)+".tif","image/tiff");
    say(`GeoTIFF ${c.width} × ${c.height} (${Math.round(scale*72)} DPI). Selisih titik kontrol ${f.rms.toPrecision(2)} ${crs()==="ll"?"derajat":"m"}.`);
  }catch(e){say("Gagal: "+e.message)}
};
$("pd").querySelectorAll("[data-vec]").forEach(b=>b.onclick=async()=>{
  if(!S.geo){say("Butuh GeoPDF dengan georeferensi.");return}
  try{say("Mengambil vektor…");
    const f=affine(S.geo.pts,crs()),v=await vectors();if(!v.length)throw new Error("tidak ada garis vektor (peta mungkin berupa gambar)");
    const fs=v.map(x=>GEO.feat(x.type,[x.pts.map(p=>[...f(p[0],p[1]),0])],x.layer));
    const r=GEO.write(fs,b.dataset.vec,clean(S.name),crs(),crs());save(r.data,r.name);say(`${fs.length} objek diekspor. Periksa hasilnya: bingkai dan legenda peta ikut terambil.`);
  }catch(e){say("Gagal: "+e.message)}
});
addEventListener("mgtab",e=>{if(e.detail==="pdf"&&S.page)render()});
})();
