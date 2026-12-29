import * as core from "./core.js";
const el=id=>document.getElementById(id);
function node(tag,text,cls){const n=document.createElement(tag);n.textContent=text;if(cls)n.className=cls;return n;}
function render(){
  const s=core.state();el("vendors").replaceChildren();
  for(const v of s.vendors){
    const label=node("label","", "vendor"), box=document.createElement("input");box.type="checkbox";box.value=v.id;box.checked=s.selected.includes(v.id);
    box.addEventListener("change",()=>{const ids=[...el("vendors").querySelectorAll("input:checked")].map(x=>x.value);try{core.select(ids);render();}catch(e){box.checked=true;el("status").textContent=e.message;}});
    label.append(box,node("span",v.name));el("vendors").append(label);
  }
  const ranked=core.compare();el("matrix").replaceChildren();
  for(const v of ranked){
    const card=node("article","","result");card.append(node("h3",v.name),node("p",v.score+" / "+v.maxScore+" weighted coverage","score"));
    for(const r of v.rows){
      const detail=document.createElement("details");detail.className="evidence-detail";
      detail.append(node("summary",r.id+" · "+r.label+" — "+r.status+" ["+r.doc+"]","row "+r.status),node("p",r.text+" · Weight "+r.weight));card.append(detail);
    }
    el("matrix").append(card);
  }
  el("download").hidden=!s.packet;
}
el("compare").onclick=()=>{render();el("status").textContent="Comparison updated from the current shortlist.";};
el("stage").onclick=()=>{core.stage();render();el("status").textContent="Review packet prepared locally. No decision was sent.";};
el("download").onclick=()=>{const blob=new Blob([JSON.stringify(core.state().packet,null,2)],{type:"application/json"}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="evidence-review.json";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);};
window.addEventListener("review-changed",render);
render();
try{
  const {boot}=await import("./runtime/index.js");
  await boot("#agent-app",{originUrl:new URL("./",import.meta.url).href.replace(/\/$/,""),sandboxWorkerUrl:new URL("./runtime/sandbox-worker.js",import.meta.url).href});
  el("agent-status").textContent="Agent network loaded. Select a model in settings to begin.";
}catch(e){el("agent-status").textContent="Assistant unavailable. The manual workspace remains usable.";console.error(e);}
