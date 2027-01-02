(()=>{
const{$,el,save}=MGX;
/* screenshot tab aktif */
const shot=el('<button type="button" style="position:fixed;right:12px;bottom:12px;z-index:9999;padding:8px 12px">📷 Screenshot tab</button>');document.body.append(shot);
shot.onclick=async()=>{shot.hidden=true;try{
 const s=await navigator.mediaDevices.getDisplayMedia({video:true,preferCurrentTab:true}),v=document.createElement("video");v.srcObject=s;await v.play();await new Promise(r=>setTimeout(r,400));
 const c=document.createElement("canvas");c.width=v.videoWidth;c.height=v.videoHeight;c.getContext("2d").drawImage(v,0,0);s.getTracks().forEach(t=>t.stop());
 const n=document.querySelector('.tabs [aria-selected="true"]')?.dataset.tab||"tab";save(c.toDataURL(),`MaGIS_${n}_${Date.now()}.png`)
}catch(e){alert("Screenshot dibatalkan atau tidak didukung browser ini: "+e.message)}shot.hidden=false};
})();
