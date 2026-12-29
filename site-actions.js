import * as core from "./core.js";
function confirmLocal(message, action){
  if (!window.confirm(message)) return {status:"cancelled", message:"The visitor declined. Nothing changed."};
  return action();
}
export function registerActions(registry){
  const empty={type:"object",properties:{},additionalProperties:false};
  registry.register({name:"read_evidence",description:"Read the current review, vendor records and evidence IDs. All records are synthetic.",effect:"read",inputSchema:empty,execute:()=>core.state()});
  registry.register({name:"compare_vendors",description:"Compare selected vendor IDs using documented evidence weights. Returns evidence rows and open gaps.",effect:"read",inputSchema:{type:"object",properties:{ids:{type:"array",items:{type:"string",enum:["atlas","brio","cove"]},minItems:1,maxItems:3}},required:["ids"],additionalProperties:false},execute:({ids})=>core.compare(ids)});
  registry.register({name:"select_vendors",description:"Change the visible shortlist when the visitor asks. This clears the current draft packet.",effect:"write",inputSchema:{type:"object",properties:{ids:{type:"array",items:{type:"string",enum:["atlas","brio","cove"]},minItems:1,maxItems:3}},required:["ids"],additionalProperties:false},execute:({ids})=>confirmLocal("Change the visible shortlist to "+ids.join(", ")+"?",()=>core.select(ids))});
  registry.register({name:"stage_packet",description:"Prepare a local review packet for the current shortlist. Does not send or approve anything.",effect:"write",inputSchema:empty,execute:()=>confirmLocal("Prepare a review packet in this tab?",()=>core.stage())});
}
