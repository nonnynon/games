export function timingError(hit, target, correction = 0) {
  if (![hit,target,correction].every(Number.isFinite)) throw new Error('Invalid timing');
  return (hit-target)*1000-correction;
}
export function rankScores(scores) {
  return [...scores].sort((a,b)=>Math.abs(a.errorMs)-Math.abs(b.errorMs)||a.createdAt-b.createdAt||a.id.localeCompare(b.id));
}
export function formatError(ms) { return (ms<0?'-':'+')+(Math.abs(ms)/1000).toFixed(3)+' s'; }
export function csvCell(value) { let s=String(value); if (/^[=+@\t\r-]/.test(s)) s="'"+s; return '"'+s.replaceAll('"','""')+'"'; }
export function validScore(s) { return s && typeof s.id==='string' && typeof s.name==='string' && s.name.length<=80 && Number.isFinite(s.errorMs) && Number.isFinite(s.createdAt); }
