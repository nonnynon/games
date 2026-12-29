// Pure host-authoritative rules. No DOM, network or client clock dependencies.
export const LINES = [...Array.from({length:5},(_,r)=>Array.from({length:5},(_,c)=>r*5+c)), ...Array.from({length:5},(_,c)=>Array.from({length:5},(_,r)=>r*5+c)), [0,6,12,18,24], [4,8,12,16,20]];
export const letter = n => 'BINGO'[Math.floor((n-1)/15)];
const copy = x => structuredClone(x);
export function shuffle(a, random=Math.random) { a=[...a]; for(let i=a.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]];} return a; }
export function board(random=Math.random){const cols=Array.from({length:5},(_,c)=>shuffle(Array.from({length:15},(_,i)=>c*15+i+1),random).slice(0,5)); return Array.from({length:25},(_,i)=>i===12?0:cols[i%5][Math.floor(i/5)]);}
export function wins(b,marks,drawn){return LINES.filter(line=>line.every(i=>i===12 || (marks.includes(i)&&drawn.includes(b[i]))));}
export class Party {
 constructor(id,{now=Date.now,random=Math.random}={}){this.id=id;this.now=now;this.random=random;this.players=new Map();this.room=null;this.serial=0;this.revision=0;}
 touch(){this.revision++;}
 hello(id,name){if(typeof id!=='string'||id.length<16||id.length>100)throw Error('Invalid player identity');if(!this.players.has(id)){name=String(name||'').trim().slice(0,40);if(!name)throw Error('Enter a name');this.players.set(id,{id,name});this.touch();}return this.players.get(id);}
 create(){if(this.room)throw Error('Close the current room first');this.room={id:this.id+':'+(++this.serial),label:'Room '+this.serial,status:'waiting',startAt:null,boards:{},drawn:[],deck:shuffle(Array.from({length:75},(_,i)=>i+1),this.random),claims:[],popup:0,auto:false,interval:5000,nextAt:null};this.touch();}
 close(){this.room=null;this.touch();}
 scoped(roomId){if(!this.room||this.room.id!==roomId)throw Error('Room changed. Refresh Rooms.');return this.room;}
 command(id,m){if(!this.players.has(id))throw Error('Join party first');if(m.party!==this.id)throw Error('Wrong party');if(m.type==='refresh')return;const r=this.scoped(m.room);let sheet=r.boards[id];
 if(m.type==='join'){if(sheet)return;if(r.status!=='waiting')throw Error('Room locked. Wait in lobby for next room.');r.boards[id]={board:board(this.random),marks:[12]};}
 else if(m.type==='reroll'){if(!sheet||r.status!=='waiting')throw Error('Reroll is waiting-room only');sheet.board=board(this.random);sheet.marks=[12];}
 else if(m.type==='mark'){if(!sheet||r.status!=='playing')throw Error('Game not started');const i=m.index;if(!Number.isInteger(i)||i<0||i>24||i===12||!r.drawn.includes(sheet.board[i]))throw Error('Only drawn numbers can be marked');if(typeof m.marked!=='boolean')throw Error('Invalid mark');sheet.marks=sheet.marks.filter(x=>x!==i);if(m.marked)sheet.marks.push(i);}
 else if(m.type==='claim'){if(!sheet||r.status!=='playing')throw Error('Game not started');if(r.claims.some(c=>c.id===id))return;const lines=wins(sheet.board,sheet.marks,r.drawn);if(!lines.length)throw Error('No valid marked line yet');r.auto=false;r.nextAt=null;r.claims.push({id,name:this.players.get(id).name,receivedAt:this.now(),status:'pending',board:[...sheet.board],marks:[...sheet.marks],lines:copy(lines)});r.popup++;}
 else throw Error('Unknown command');this.touch();
 }
 start(){const r=this.room;if(!r||r.status!=='waiting'||!Object.keys(r.boards).length)throw Error('A waiting room needs at least one player');r.status='countdown';r.startAt=this.now()+5000;this.touch();}
 draw(){const r=this.room;if(!r||r.status!=='playing')throw Error('Game not started');if(!r.deck.length){r.auto=false;r.nextAt=null;return false;}r.drawn.push(r.deck.pop());if(!r.deck.length){r.auto=false;r.nextAt=null;}this.touch();return true;}
 auto(on,interval=5000){const r=this.room;if(!r||r.status!=='playing')throw Error('Game not started');if(![3000,5000,8000,10000,15000].includes(interval))throw Error('Invalid interval');r.interval=interval;r.auto=!!on&&r.deck.length>0;r.nextAt=r.auto?this.now()+interval:null;this.touch();}
 confirm(id,status){if(!['verified','absent','pending'].includes(status))throw Error('Invalid confirmation');const c=this.room?.claims.find((c,i)=>c.id===id||'claim-'+(i+1)===id);if(!c)throw Error('Claim not found');c.status=status;this.touch();}
 tick(){const r=this.room;if(!r)return;if(r.status==='countdown'&&this.now()>=r.startAt){r.status='playing';this.touch();}if(r.auto&&r.status==='playing'&&this.now()>=r.nextAt){this.draw();if(r.auto)r.nextAt=this.now()+r.interval;}}
 snapshot(id){const r=this.room;return {party:this.id,revision:this.revision,serverNow:this.now(),players:[...this.players.values()].map(p=>({name:p.name,joined:!!r?.boards[p.id]})),room:r?{id:r.id,label:r.label,status:r.status,startAt:r.startAt,drawn:[...r.drawn],auto:r.auto,interval:r.interval,claims:copy(r.claims).map(({id,...c},i)=>({...c,id:'claim-'+(i+1)})),popup:r.popup,count:Object.keys(r.boards).length,claimed:r.claims.some(c=>c.id===id),sheet:id&&r.boards[id]?copy(r.boards[id]):null}:null};}
}
