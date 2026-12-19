import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createServer} from './serve.mjs';
const read=name=>readFile(new URL(name,import.meta.url),'utf8');
test('Pages /games/ routes, game assets, and existing hub destinations',async()=>{
 const server=createServer();await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 try{const origin='http://127.0.0.1:'+server.address().port;
 for(const route of ['/games/','/games/werewolf-modulator/','/games/avalon/public/','/games/DrinkTalk/','/games/bingo/','/games/whitney-drum-challenge/','/games/whitney-drum-challenge/?audience=1','/games/whitney-drum-challenge/index.html?audience=1','/games/whitney-drum-challenge/style.css','/games/whitney-drum-challenge/app.mjs','/games/whitney-drum-challenge/core.mjs','/games/whitney-drum-challenge/onset-worklet.js']){
  const res=await fetch(origin+route);assert.equal(res.status,200,route);if(/\.(mjs|js)$/.test(route))assert.match(res.headers.get('content-type'),/javascript/);
 }
 assert.equal((await fetch(origin+'/games/whitney-drum-challenge')).url,origin+'/games/whitney-drum-challenge/');
 assert.equal((await fetch(origin+'/games/.git/config')).status,404);
 assert.equal((await fetch(origin+'/whitney-drum-challenge/app.mjs')).status,404);
 }finally{await new Promise(resolve=>server.close(resolve));}
});
test('relative navigation, imports, worklet and moderator-only hub link',async()=>{
 const html=await read('index.html'), app=await read('app.mjs'), css=await read('style.css'),hub=await read('../index.html');
 assert.match(hub,/href="\.\/whitney-drum-challenge\/"/);
 assert.match(html,/<a id="backToHub"[^>]*href="\.\.\/" hidden>/);
 assert.match(app,/backToHub'\).hidden=false/);
 assert.match(css,/body\.audience #backToHub\{display:none\}/);
 assert.ok(app.includes("from './core.mjs'"));
 assert.ok(app.includes("new URL('./onset-worklet.js',import.meta.url)"));
 for(const pathname of ['/games/whitney-drum-challenge/','/games/whitney-drum-challenge/index.html']){
 const url=new URL(pathname,'https://nonnynon.github.io');
 assert.equal(new URL('../',url).pathname,'/games/');
 assert.equal(new URL('?audience=1',url).pathname,pathname);
 }
});
