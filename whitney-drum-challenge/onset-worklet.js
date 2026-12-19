// The microphone signal terminates here: output is always silence.
class OnsetDetector extends AudioWorkletProcessor {
 constructor(){super();this.threshold=.15;this.quiet=0;this.armed=false;this.lastHit=-10;this.n=0;this.peak=0;this.port.onmessage=e=>{if(Number.isFinite(e.data.threshold)&&e.data.threshold>=.01&&e.data.threshold<=.9)this.threshold=e.data.threshold;};}
 process(inputs,outputs){
  for(const channel of outputs[0]||[])channel.fill(0);
  const x=inputs[0]?.[0];if(!x)return true;
  for(let i=0;i<x.length;i++){
   const level=Math.abs(x[i]);this.peak=Math.max(this.peak,level);
   const t=(currentFrame+i)/sampleRate;
   // Quiet arms a latch. A rising attack may cross the middle band before threshold.
   this.quiet=level<this.threshold*.55?this.quiet+1:0;
   if(this.quiet>=sampleRate*.025)this.armed=true;
   if(level>=this.threshold){
    if(this.armed && t-this.lastHit>.12){this.port.postMessage({type:'hit',time:t});this.lastHit=t;}
    this.armed=false;
   }
  }
  // Keep the peak across all blocks between meter messages, not only the last block.
  if(++this.n%12===0){this.port.postMessage({type:'meter',peak:this.peak});this.peak=0;}
  return true;
 }
}
registerProcessor('onset-detector',OnsetDetector);
