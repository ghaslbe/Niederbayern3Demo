import {abs,hypot,noise,smooth} from './math.js'

// The apron faces south. Its west stair joins the trail at the summit.
export const northPad={x:-122,front:-158,back:-167.5,stairs:-166,foot:-130.7,ground:62,y:66,az:Math.PI}
export const northTrail=[
 [-142,-103,15],[-151,-119,22],[-144,-133,34],[-153,-146,44],
 [-138,-155,55],[-143,-166,60],[northPad.foot,northPad.stairs,northPad.ground]
]
export function northPeak(x,z,y){
 const u=x-northPad.x,v=z-northPad.stairs
 const d=hypot(u*.88,v)
 if(d>73)return y
 const ribs=1-abs(noise(x*.065,z*.052)*2-1)
 const crest=62-1.08*Math.max(0,d-8)+smooth((d-7)/19)*
  (13*(noise(x*.034,z*.027)-.5)+7*(ribs-.5)+3*(noise(x*.18,z*.18)-.5))
 return y+Math.max(0,crest-y)*smooth((73-d)/18)
}

// A smooth, meandering ribbon of warm air. Each point gives [x,z].
// The centreline is shared by the physics, the wind markers and the map.
export const windRoute=[
 [northPad.x,northPad.front],[northPad.x,-135],[-104,-98],[-52,-65],
 [-10,-28],[23,9],[32,42],[10,81],[-41,119],[-91,156],
 [-118,196],[-122,233],[-105,278],[-101,305],[-86,329],[-68,352]
]
const slopes=windRoute.map(([x,z],i)=>{
 const [a,b]=windRoute[Math.max(0,i-1)],[c,d]=windRoute[Math.min(i+1,windRoute.length-1)]
 return (c-a)/(d-b)
})
export function windX(z){
 if(z<=windRoute[0][1])return windRoute[0][0]
 for(let i=1;i<windRoute.length;i++){
  const [b,end]=windRoute[i]
  if(z>end)continue
  const [a,start]=windRoute[i-1],len=end-start,t=(z-start)/len
  return a+(b-a)*smooth(t)+len*t*(1-t)*((1-t)*slopes[i-1]-t*slopes[i])
 }
 return windRoute.at(-1)[0]
}
export function ridgeLift(x,z){
 if(z<northPad.front||z>352)return 0
 const slope=(windX(z+1)-windX(z-1))*.5
 const distance=abs(x-windX(z))/Math.sqrt(1+slope*slope)
 return 3.55*smooth((21-distance)/14)*smooth((z-northPad.front)/20)*smooth((352-z)/38)
}
