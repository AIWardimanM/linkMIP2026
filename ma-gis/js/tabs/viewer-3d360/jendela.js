(()=>{
const main=document.querySelector("main"),box=document.querySelector(".wins"),btns=[...box.querySelectorAll("button")];
function apply(n){
  window.glbCount=n;main.dataset.n=n;
  [...main.children].forEach((s,i)=>{s.hidden=i>=n;if(i>=n){s.classList.remove("big");s.querySelector(".full").setAttribute("aria-pressed","false")}});
  btns.forEach(b=>b.setAttribute("aria-pressed",+b.dataset.n===n));
  try{localStorage.setItem("glbJendela",n)}catch{}
}
btns.forEach(b=>b.onclick=()=>apply(+b.dataset.n));
document.querySelectorAll(".tabs [data-tab]").forEach(t=>t.addEventListener("click",()=>box.hidden=t.dataset.tab!=="glb"));
apply(1);
})();
