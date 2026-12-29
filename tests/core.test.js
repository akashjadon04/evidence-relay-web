import test from "node:test";
import assert from "node:assert/strict";
import {compare,select,stage,state} from "../core.js";
test("weighted coverage and document references",()=>{const rows=compare(["atlas","brio"]);assert.equal(rows[0].score,8);assert.equal(rows[1].score,7);assert.ok(rows.every(v=>v.rows.every(r=>r.doc)));});
test("reject invalid shortlists without changing state",()=>{const before=state().selected;assert.throws(()=>select(["atlas","atlas"]));assert.throws(()=>select(["unknown"]));assert.deepEqual(state().selected,before);});
test("packet lists unresolved evidence and resets on selection",()=>{select(["cove"]);const p=stage();assert.equal(p.ranked[0].score,5);assert.equal(p.openQuestions.length,2);select(["atlas"]);assert.equal(state().packet,null);});
