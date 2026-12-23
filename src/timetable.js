import {railHeight,railZ} from './map.js'

// Constant-speed running and uniform braking either side of both platforms.
// The hidden interval starts only after the last carriage has left the map.
// The halt at Föhrenau lies further along the line, as far past its station.
export const stopX=14,haltX=158,dwell=12
const speed=10,braking=7,arrival=36,out=339
const halts=[{x:stopX,t:arrival},{x:haltX,t:arrival+dwell+(haltX-stopX)/speed+braking}]
const leaves=halts[1].t+dwell+(out-haltX)/speed+braking/2
export const interval=Math.ceil(leaves)+15
function distance(t){
 return t<braking?speed*t*t/(2*braking):speed*(t-braking/2)
}
// Seconds until the train leaves a platform, or until it arrives there next.
function waiting(t,i){
 const wait=halts[i].t-t
 return wait>0?wait:wait>-dwell?dwell+wait:wait+interval
}
export function service(seconds){
 const t=(seconds+23)%interval,[first,second]=halts
 // Between the platforms the nearer one sets the pace.
 const at=t<(first.t+dwell+second.t)/2?0:1,wait=halts[at].t-t
 const elapsed=Math.max(0,wait,-wait-dwell)
 const x=halts[at].x+Math.sign(-wait)*distance(elapsed)
 const stopped=elapsed===0,boards=[0,1].map(i=>({stopped:stopped&&at===i,remaining:waiting(t,i)}))
 return {
  x,y:railHeight(x),z:railZ(x),speed:speed*Math.min(1,elapsed/braking),
  visible:t<leaves,stopped,at,boards,
  // On the way the next platform counts, after the last one the first again.
  remaining:stopped?boards[at].remaining:Math.min(...boards.map(b=>b.remaining))
 }
}
