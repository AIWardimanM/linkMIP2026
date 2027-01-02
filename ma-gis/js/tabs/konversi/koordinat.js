(()=>{
const{$,el,save}=MGX,{toLL,toUTM,dms}=UTM;
/* konversi: sub menu */
const cv=$("cv"),menu=el('<div class="mg-row" style="grid-column:1/-1;gap:5px"><button type="button">File GIS</button><button type="button">Koordinat X, Y, Z</button><label class="open">STR → DXF<input class="file" type="file" accept=".str" multiple></label></div>'),
pane=el(`<div hidden style="grid-column:1/-1;overflow:auto">
<div class="mg-row"><select class="dir"><option value="u">UTM (X,Y,Z) → Lat/Lon</option><option value="g">Lat/Lon → UTM (X = Lon, Y = Lat)</option></select>Zona <input class="zn" type="number" value="50" min="1" max="60" style="width:64px"><select class="hm"><option>N</option><option>S</option></select></div>
<div class="in"></div><div class="mg-row"><button type="button" class="go mg-pri">Konversi</button><label class="open">Konversi file CSV<input class="file" type="file" accept=".csv,.txt"></label></div>
<div class="mg-note">CSV: kolom X,Y,Z atau ID,X,Y,Z (pemisah koma, titik koma, atau tab). Hasil otomatis terunduh.</div><pre class="out" style="white-space:pre-wrap"></pre></div>`),
q=c=>pane.querySelector(c);
for(let i=1;i<=3;i++)q(".in").append(el(`<div class="mg-row">${i}. ${["X","Y","Z"].map(n=>`<input placeholder="${n}" aria-label="${n} baris ${i}" inputmode="decimal" style="width:140px">`).join("")}</div>`));
cv.prepend(menu);cv.append(pane);
const others=()=>[...cv.children].filter(c=>c!==menu&&c!==pane);
const sub=on=>{others().forEach(c=>c.style.display=on?"none":"");pane.hidden=!on};
const [b1,b2]=menu.querySelectorAll("button");b1.onclick=()=>sub(false);b2.onclick=()=>sub(true);
const num=v=>{v=String(v??"").trim();return v?Number(v.replace(",",".")):NaN};
function conv(id,x,y,z){const Z=+q(".zn").value,s=q(".hm").value=="S";x=num(x);y=num(y);
 if(!isFinite(x)||!isFinite(y))return null;
 if(q(".dir").value=="u"){const[la,lo]=toLL(x,y,Z,s);return[id,x,y,z,la.toFixed(9),lo.toFixed(9),dms(la,"NS"),dms(lo,"EW")]}
 const[X,Y]=toUTM(y,x,Z,s);return[id,x,y,z,X.toFixed(3),Y.toFixed(3)]}
const head=()=>q(".dir").value=="u"?["ID","X","Y","Z","Latitude","Longitude","Lat_DMS","Lon_DMS"]:["ID","Lon","Lat","Z","Easting","Northing"];
const csv=r=>r.map(c=>/[",\n]/.test(c)?`"${String(c).replace(/"/g,'""')}"`:c).join(",");
q(".go").onclick=()=>{const r=[...q(".in").children].map((d,i)=>conv(i+1,...[...d.querySelectorAll("input")].map(n=>n.value))).filter(Boolean);
 q(".out").textContent=r.length?[head(),...r].map(x=>x.join(" | ")).join("\n"):"Isi minimal X dan Y."};
q("input[type=file]").onchange=async e=>{const F=e.target.files[0];if(!F)return;
 const L=(await F.text()).replace(/^\uFEFF/,"").split(/\r?\n/).filter(l=>l.trim()),d=L[0].includes(";")?";":L[0].includes("\t")?"\t":",";let skip=0;const r=[];
 L.forEach((l,i)=>{const c=l.split(d).map(v=>v.trim().replace(/^"|"$/g,"")),o=c.length>3?1:0,v=conv(o?c[0]:r.length+1,c[o],c[o+1],c[o+2]??"");v?r.push(v):i&&skip++});
 save("\uFEFF"+[head(),...r].map(csv).join("\r\n"),F.name.replace(/\.\w+$/,"")+"_konversi.csv");
 q(".out").textContent=`${r.length} baris dikonversi, ${skip} dilewati.`;e.target.value=""};
window.MGK={menu,num};
})();
