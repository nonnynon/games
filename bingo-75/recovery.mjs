// Private same-origin checkpoint; never sent to players or display windows.
import {Party} from './engine.mjs';
export const HOST_KEY='b75-host-v1';
export function checkpoint(p){return {version:1,id:p.id,players:[...p.players],room:structuredClone(p.room),serial:p.serial,revision:p.revision};}
export function restore(data,options={}){
 if(data?.version!==1||typeof data.id!=='string'||!Array.isArray(data.players)||!Number.isInteger(data.serial)||!Number.isInteger(data.revision))throw Error('Invalid host save. Do not clear storage; retain it for recovery.');
 const p=new Party(data.id,options);p.players=new Map(data.players);p.room=structuredClone(data.room);p.serial=data.serial;p.revision=data.revision;
 if(p.room){p.room.auto=false;p.room.nextAt=null;if(p.room.status==='countdown')p.room.startAt=p.now()+5000;}
 p.touch();return p;
}
export function durable(p,storage){
 const save=()=>storage.setItem(HOST_KEY,JSON.stringify(checkpoint(p)));
 save();
 // Each public mutation commits synchronously before a response/broadcast. Roll back
 // on quota/permission failure so an uncommitted draw/claim cannot be acknowledged.
 let depth=0;
 for(const name of ['hello','create','close','command','start','draw','auto','confirm','tick']){
 const original=p[name];p[name]=function(...args){if(depth)return original.apply(this,args);const before=checkpoint(this);depth++;try{const result=original.apply(this,args);if(this.revision!==before.revision)save();return result;}catch(e){this.players=new Map(before.players);this.room=before.room;this.serial=before.serial;this.revision=before.revision;throw e;}finally{depth--;}};
 }
 return p;
}
