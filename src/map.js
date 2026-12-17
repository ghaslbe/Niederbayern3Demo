import {abs,hypot,sin,cos,smooth,noise} from './math.js'
export const sites=[
 {name:'Holzfällerhütte',x:0,z:0,turn:0,az:-.444,y:2.2,radius:5},
 {name:'Bauernhof',x:-23,z:-7,turn:.42,az:-.1,y:2.3,radius:4.7},
 {name:'Windmühle',x:21,z:-10,turn:-.5,az:-.89,y:3.7,radius:3.7},
 {name:'Wirtshaus',x:11,z:18,turn:-.87,az:-1.37,y:2.7,radius:4.3},
 {name:'Wassermühle',x:-24,z:19,turn:0,az:-.88,y:2.8,radius:5}
]
export const crags=[[-14.6,-7.84,2.57],[-16.3,7.8,2.43],[10.61,-4.95,2.55],[-3.9,16.51,2.08],[17.31,9.52,2.89],[-4.7,-12.3,2.3],[25.5,4.7,2.21],[-20,12,2.9],[-7,26,2.54],[-21,35,3.8],[-46,12,4],[-48,38,3.1],[30,25,4.1],[39,13,2.6],[48,29,4.8],[29,-30,3.8],[15,-37,4.4],[-18,-27,4.65],[-51,-22,4.3],[-32,-40,4.9],[5,46,3.85],[8,37,2.81],[43,-17,4.2],[-9,-45,3.4],[-49,49,4.4]]
export function stream(z){
 const bend=smooth((Math.abs(z-19)-3)/16)
 return -30.29+bend*(5.72*sin((z-19)*.103)+1.62*sin((z-19)*.37))
}
export function width(z){return 2.26+.32*sin((z-19)*.35)+.17*sin((z-19)*.69)}
export const bank=(x,z)=>abs(x-stream(z))-width(z)
export function millLane(x){return 25.31+1.53*sin((x+30)*.26)*smooth(abs(x+30)/8)}
export function westLane(x){
 // Skirt the farm's vegetable beds before descending to the bridge.
 const lane=-1.55-.87*sin((x+15)*.59)+.135*(x+14)
 if(x>=-24.8)return lane+(1.32-lane)*smooth((-x-17.8)/7)
 return 1.32-6.42*smooth((-x-24.8)/5.65)
}
// Distance to each lane is measured across its local slope, to keep both wheel tracks parallel.
export function track(x,z){
 const a=z*.42-2.63
 const dx=(x+7.86-1.76*sin(a)-.17*z)/Math.sqrt(1+(.74*cos(a)+.17)**2)
 const fork=(z-8.28+.84*sin(x*.52))/Math.sqrt(1+.19*cos(x*.52)**2)
 const west=(z-westLane(x))/Math.sqrt(1+((westLane(x+.25)-westLane(x-.25))*2)**2)
 const east=(x-14.86+3.09*sin(.28*z)+.181*z)/Math.sqrt(1+(.865*cos(.28*z)+.181)**2)
 const inn=(x-3.45-2.49*cos((z-9)*.271)-.026*(z-18))/1.08
 const mill=abs(z-millLane(x))+Math.max(0,x+14.28)
 const bend=abs(x+10.06+.335*(z-10)+1.47*sin((z-9)*.36))+Math.max(0,5.87-z,z-26.32)
 return Math.min(abs(dx)+Math.max(0,z-9),
  abs(fork)+Math.max(0,-x-5.55,x-11.94),
  abs(west)+Math.max(0,x+8.46),
  abs(east)+Math.max(0,z-8.56,-z-6.7),
  abs(inn)+Math.max(0,7.88-z),mill,bend,
  abs(z-7.5)+Math.max(0,-x-10.28,x+5.88),
  abs(z-1.17*sin(x*.28)-3.36)+Math.max(0,12.57-x))
}
function innPath(x,z){
 return abs((x-11)*.645+(z-18)*.764)*1.58+Math.max(0,x-8.67,1.93-x)-.86
}
export function yard(x,z){
 const hut=Math.max(abs(x+1.05)*.81-6.1,abs(z-2.5)-3.08,hypot((x+1.12)*.66,z-2.28)-4.21)
 return Math.min(hut,Math.abs(x+1.54)*1.61+Math.max(0,5.6-z,z-8.8)-.63,innPath(x,z),hypot((x+23.12)*.74,z-21.62)-3.99,hypot((x+22)*.76,z+5.46)-3.92,
  hypot((x-20)*.78,z+8.25)-3.78,hypot(x-9.95,(z-19.15)*.91)-4.77)
}
export function clearing(x,z){
 return Math.min(innPath(x,z)-1.12,hypot(x+24,z-19)-7.43,Math.max(abs(x)-7,abs(z-1.58)-5.9),
  hypot(x+23,z+7)-7.52,hypot(x-21,z+10)-7.45,
  hypot(x-11,z-18)-7.97,Math.max(abs(x-24.8)-4.88,abs(z+5.22)-3.15))
}
export function height(x,z){
 const shore=bank(x,z)
 if(shore<.19)return -.91*smooth((.19-shore)/.91)
 const far=smooth((hypot(x,z)-28)/28)
 const hills=smooth(clearing(x,z)/4.3)*smooth((shore-.19)/2.6)*(1+far*2.35)
 return hills*(.115+1.7*noise(x*.2,z*.2)+.18*noise(x*.77,z*.77))*smooth((track(x,z)-.48)/2.85)
}
