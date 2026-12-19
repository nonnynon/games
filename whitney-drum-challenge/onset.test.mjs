import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFile} from 'node:fs/promises';
const code=await readFile(new URL('./onset-worklet.js',import.meta.url),'utf8');
function detector(){let Processor;const messages=[];const context=vm.createContext({sampleRate:48000,currentFrame:0,AudioWorkletProcessor:class{port={postMessage:m=>messages.push(m)};},registerProcessor:(name,C)=>{assert.equal(name,'onset-detector');Processor=C;}});vm.runInContext(code,context);const d=new Processor();return {messages,hits:()=>messages.filter(m=>m.type==='hit'),threshold:t=>d.port.onmessage({data:{threshold:t}}),feed(samples){for(let i=0;i<samples.length;i+=128){const x=Float32Array.from(samples.slice(i,i+128)),out=new Float32Array(x.length).fill(1);assert.equal(d.process([[x]],[[out]]),true);assert.ok(out.every(v=>v===0),'silent microphone output');context.currentFrame+=x.length;}},empty(){const out=new Float32Array(128).fill(1);d.process([],[[out]]);assert.ok(out.every(v=>v===0));}};}
const quiet=()=>Array(1440).fill(0);
const ramp=peak=>Array.from({length:960},(_,i)=>peak*i/959);
test('ramped attack crossing middle band triggers latched onset',()=>{const d=detector();d.feed(quiet());d.feed(ramp(.3));assert.equal(d.hits().length,1);assert.ok(d.hits()[0].time>=.04&&d.hits()[0].time<.041);});
test('soft hit above selected threshold detected; below threshold rejected',()=>{const d=detector();d.threshold(.04);d.feed(quiet());d.feed(ramp(.035));assert.equal(d.hits().length,0);d.feed(ramp(.06));assert.equal(d.hits().length,1);});
test('sustained tone and ringing do not duplicate; quiet rearms for next hit',()=>{const d=detector();d.feed(quiet());d.feed(ramp(.3));d.feed(Array(9600).fill(.3));d.feed(Array.from({length:9600},(_,i)=>.25*Math.sin(2*Math.PI*220*i/48000)));assert.equal(d.hits().length,1);d.feed(quiet());d.feed(ramp(.3));assert.equal(d.hits().length,2);});
test('debounce rejects second transient inside 120ms; fresh quiet allows later hit',()=>{const d=detector();d.feed(quiet());d.feed(ramp(.3));d.feed(quiet());d.feed(ramp(.3));assert.equal(d.hits().length,1);d.feed(Array(9600).fill(0));d.feed(ramp(.3));assert.equal(d.hits().length,2);});
test('meter holds brief peak across reporting blocks; output silent including no input',()=>{const d=detector();d.feed([.7,...Array(1535).fill(0)]);assert.ok(Math.abs(d.messages.find(m=>m.type==='meter').peak-.7)<1e-6);d.feed(Array(1536).fill(0));assert.equal(d.messages.filter(m=>m.type==='meter').at(-1).peak,0);d.empty();});
test('requires initial quiet and ignores invalid threshold updates',()=>{const d=detector();d.threshold(NaN);d.threshold(-1);d.feed(Array(9600).fill(.3));assert.equal(d.hits().length,0);d.feed(quiet());d.feed(ramp(.3));assert.equal(d.hits().length,1);});
