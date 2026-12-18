import {railHeight,railZ} from './map.js'

// Constant-speed running and uniform braking either side of the platform.
// The hidden interval starts only after the last carriage has left the map.
export const stopX=14,interval=99,dwell=12
const speed=10,braking=7,arrival=36
function distance(t){
 return t<braking?speed*t*t/(2*braking):speed*(t-braking/2)
}
export function service(seconds){
 const t=(seconds+23)%interval
 const wait=arrival-t
 const elapsed=Math.max(0,wait,-wait-dwell)
 const x=stopX+Math.sign(-wait)*distance(elapsed)
 return {
  x,y:railHeight(x),z:railZ(x),speed:speed*Math.min(1,elapsed/braking),
  visible:t<arrival*2+dwell,stopped:elapsed===0,
  remaining:elapsed===0?dwell+wait:wait>0?wait:wait+interval
 }
}
