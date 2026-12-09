// The microphone signal terminates here: output is always silence.
class OnsetDetector extends AudioWorkletProcessor {
 constructor(){super();this.threshold=.15;this.quiet=0;this.lastHit=-10;this.n=0;this.port.onmessage=e=>{if(Number.isFinite(e.data.threshold))this.threshold=e.data.threshold;};}
 process(inputs,outputs){
  for(const channel of outputs[0]||[])channel.fill(0);
  const x=inputs[0]?.[0];if(!x)return true;
  let peak=0;
  for(let i=0;i<x.length;i++){
   const level=Math.abs(x[i]);peak=Math.max(peak,level);
   const t=(currentFrame+i)/sampleRate;
   if(level>=this.threshold && this.quiet>sampleRate*.025 && t-this.lastHit>.12){this.port.postMessage({type:'hit',time:t});this.lastHit=t;}
   this.quiet=level<this.threshold*.55?this.quiet+1:0;
  }
  if(++this.n%12===0)this.port.postMessage({type:'meter',peak});
  return true;
 }
}
registerProcessor('onset-detector',OnsetDetector);
