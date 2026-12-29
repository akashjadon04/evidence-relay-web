// Fictional procurement records for a reproducible, browser-local review.
export const requirements = [
  {id:"R1",label:"Exportable audit log",weight:3},
  {id:"R2",label:"Data retention controls",weight:3},
  {id:"R3",label:"Single sign-on",weight:2},
  {id:"R4",label:"Accessible interface",weight:2}
];
export const vendors = [
  {id:"atlas",name:"Atlas Flow",evidence:[
    {req:"R1",doc:"AF-12",text:"CSV audit export with actor and timestamp.",status:"verified"},
    {req:"R2",doc:"AF-18",text:"Retention configurable from 30 to 365 days.",status:"verified"},
    {req:"R3",doc:"AF-24",text:"SAML integration described in release notes.",status:"verified"},
    {req:"R4",doc:"AF-30",text:"Accessibility statement requested; no report supplied.",status:"unverified"}]},
  {id:"brio",name:"Brio Systems",evidence:[
    {req:"R1",doc:"BS-04",text:"Audit events visible in console; export not documented.",status:"unverified"},
    {req:"R2",doc:"BS-09",text:"Retention policy configurable per workspace.",status:"verified"},
    {req:"R3",doc:"BS-15",text:"SAML SSO is supported.",status:"verified"},
    {req:"R4",doc:"BS-21",text:"Keyboard review and WCAG report supplied.",status:"verified"}]},
  {id:"cove",name:"Cove Works",evidence:[
    {req:"R1",doc:"CW-02",text:"Signed JSON audit export documented.",status:"verified"},
    {req:"R2",doc:"CW-08",text:"Fixed 90-day retention; customization unavailable.",status:"missing"},
    {req:"R3",doc:"CW-14",text:"OIDC sign-on documented.",status:"verified"},
    {req:"R4",doc:"CW-19",text:"Accessibility testing is planned.",status:"unverified"}]}
];
let selected = ["atlas","brio"];
let packet = null;
function notify(){if(typeof window!=="undefined")window.dispatchEvent(new Event("review-changed"));}
export function compare(ids=selected) {
  if (!Array.isArray(ids) || ids.length<1 || ids.length>3 || new Set(ids).size!==ids.length || ids.some(id=>!vendors.some(v=>v.id===id))) throw new Error("Choose one to three distinct vendors.");
  return ids.map(id=>{
    const v=vendors.find(x=>x.id===id);
    const rows=requirements.map(r=>({...r,...v.evidence.find(e=>e.req===r.id)}));
    return {id,name:v.name,score:rows.reduce((s,r)=>s+(r.status==="verified"?r.weight:0),0),maxScore:10,rows};
  }).sort((a,b)=>b.score-a.score || a.name.localeCompare(b.name));
}
export function state(){return {requirements, vendors, selected:[...selected], packet};}
export function select(ids){compare(ids);selected=[...ids];packet=null;notify();return {selected:[...selected]};}
export function stage(){
  const ranked=compare();
  packet={title:"Evidence review packet",ranked,openQuestions:ranked.flatMap(v=>v.rows.filter(r=>r.status!=="verified").map(r=>({vendor:v.name,requirement:r.label,document:r.doc,status:r.status}))),notice:"Synthetic demonstration data. Scores measure documented coverage, not vendor quality."};
  notify();
  return packet;
}
