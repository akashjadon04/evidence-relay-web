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
 assert.deepEqual(manifest.actions.agentTools,registered.map(n=>"website_"+n));
});
