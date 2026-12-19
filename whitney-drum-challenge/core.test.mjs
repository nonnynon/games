import test from 'node:test';
import assert from 'node:assert/strict';
import {timingError,rankScores,formatError,csvCell,validScore} from './core.mjs';
test('signed error and latency correction',()=>{assert.equal(timingError(2.1,2),100.00000000000009);assert.ok(Math.abs(timingError(2.08,2,80))<1e-9);assert.ok(timingError(1.9,2)<0);assert.throws(()=>timingError(NaN,2));});
test('absolute ranking, deterministic ties, does not mutate',()=>{const a=[{id:'b',errorMs:30,createdAt:2},{id:'a',errorMs:-30,createdAt:1},{id:'c',errorMs:1,createdAt:3}];assert.deepEqual(rankScores(a).map(x=>x.id),['c','a','b']);assert.equal(a[0].id,'b');});
test('more than five scores retained and ordered',()=>{assert.equal(rankScores(Array.from({length:20},(_,i)=>({id:String(i),errorMs:20-i,createdAt:i}))).length,20);});
test('display signed whole milliseconds, no fake decimals',()=>{assert.equal(formatError(-42.3),'-42 ms');assert.equal(formatError(42.3),'+42 ms');});
test('CSV escapes formula and quotes',()=>{assert.equal(csvCell('=1+1'),String.fromCharCode(34,39)+'=1+1'+String.fromCharCode(34));assert.equal(csvCell('a"b'),'"a""b"');});
test('stored score validation',()=>{assert.equal(validScore({id:'a',name:'<script>',errorMs:0,createdAt:1}),true);assert.equal(validScore({id:'a',name:'x',errorMs:null,createdAt:1}),false);});
