(()=>{
const $=i=>document.getElementById(i),el=h=>{const d=document.createElement("div");d.innerHTML=h;return d.firstElementChild},
save=(d,n)=>{const a=document.createElement("a");a.href=typeof d=="string"&&d.startsWith("data:")?d:URL.createObjectURL(new Blob([d]));a.download=n;a.click()};
window.MGX={$,el,save};
})();
