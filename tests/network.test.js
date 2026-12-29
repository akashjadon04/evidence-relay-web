import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import {AgentNetwork,validateNetwork} from "../runtime/kernel.js";
import {registerActions} from "../site-actions.js";
test("network validates and declares registered actions",()=>{
 const graph=JSON.parse(fs.readFileSync(new URL("../evidence_relay.network.json",import.meta.url)));
 assert.deepEqual(validateNetwork(new AgentNetwork(graph,"evidence_relay")).errors,[]);
 const manifest=JSON.parse(fs.readFileSync(new URL("../agent-manifest.json",import.meta.url)));
 const registered=[];registerActions({register:a=>registered.push(a.name)});
 assert.deepEqual(manifest.actions.agentTools,registered);
});
import {ActionRegistry} from "../runtime/actions.js";
import {websiteToolRefusal} from "../runtime/runner.js";
test("published actions are callable by the top-level network",()=>{
 const manifest=JSON.parse(fs.readFileSync(new URL("../agent-manifest.json",import.meta.url)));
 const registry=new ActionRegistry({base:"https://example.com",network:"evidence_relay"});
 const entries=[];registerActions({register:a=>entries.push(a)});
 for(const a of entries){
  const action={...a,availability:"local-only"};
  assert.equal(websiteToolRefusal({manifest,isTop:true},action),"");
  assert.match(websiteToolRefusal({manifest,isTop:false},action),/partner/);
 }
});
