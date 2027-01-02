(()=>{
const{save}=MGX,{menu}=MGK;
menu.querySelector("input").onchange=async e=>{for(const F of e.target.files){try{save(STR.toDXF(await F.text()),F.name.replace(/\.str$/i,"")+".dxf")}catch(err){alert(F.name+": "+err.message)}}e.target.value=""};
})();
