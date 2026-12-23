import {sin,cos,abs,hypot,smooth} from './math.js'

// Föhrenau, the second village. It is laid out in its own coordinates: u runs
// along the railway, v away from it, with the station at the origin.
export const angle=Math.atan(.39),level=5.2
const c=cos(angle),s=sin(angle),stop=146
export const halt={name:'Bahnhof Föhrenau',x:stop+8*s,z:-40-.39*(stop-45)+8*c,y:level,turn:angle}
export const toWorld=(u,v)=>[halt.x+u*c+v*s,halt.z-u*s+v*c]
export const toLocal=(x,z)=>[(x-halt.x)*c-(z-halt.z)*s,(x-halt.x)*s+(z-halt.z)*c]
// The kind is the index of the same building in Waldweiler.
export const plots=[
 {kind:3,name:'Bahnhofswirt',u:17,v:7,a:0},
 {kind:1,name:'Moserhof',u:-18,v:8,a:0},
 {kind:6,name:'Schule Föhrenau',u:-17,v:26,a:Math.PI},
 {kind:5,name:'Kirche Föhrenau',u:16,v:30,a:Math.PI},
 {kind:2,name:'Föhrenmühle',u:34,v:26,a:Math.PI},
 {kind:0,name:'Jägerhaus',u:-30,v:26,a:Math.PI},
 {kind:0,name:'Försterhaus',u:33,v:8,a:0},
 {kind:0,name:'Köhlerhaus',u:-9,v:36,a:Math.PI/2},
 {kind:1,plain:true,name:'Bäckerhaus',u:-34,v:8,a:0},
 {kind:1,plain:true,name:'Schmiedhaus',u:9,v:43,a:-Math.PI/2}
].map(p=>{const [x,z]=toWorld(p.u,p.v);return {...p,x,z,y:level,turn:angle+p.a}})
// Negative inside the village, then the distance to its border.
export function border(x,z){
 const [u,v]=toLocal(x,z)
 return Math.max(abs(u)-41,v-50,-v-4)
}
export const mainLane=v=>.9*sin((v-17)*.2),crossLane=u=>17+.8*sin(u*.19)
let end=60
export const endLane=v=>{end=v}
export function lanes(x,z){
 if(border(x,z)>14)return Infinity
 const [u,v]=toLocal(x,z)
 return Math.min(abs(u-mainLane(v))+Math.max(0,5-v,v-end),abs(v-crossLane(u))+Math.max(0,abs(u)-35.5))
}
// Trodden ground in front of the houses and around the platform.
export function yards(x,z){
 if(border(x,z)>4)return Infinity
 const [u,v]=toLocal(x,z)
 let best=Math.max(abs(u)-15,abs(v+3)-4.5)
 for(const p of plots){
  const a=u-p.u,b=v-p.v,side=a*cos(p.a)-b*sin(p.a),d=a*sin(p.a)+b*cos(p.a)
  best=Math.min(best,hypot(side*.8,d-1.6)-3.9,abs(side)*1.6+Math.max(0,2-d,d-9)-.7)
 }
 return best
}
const size=[5.6,8,5,9,0,7.6,8]
// Free ground: single flowers and stones fit between the houses, fields do not.
export function vacant(x,z,gap){
 const edge=border(x,z)
 if(edge>gap+2)return true
 if(gap>1.5)return false
 const [u,v]=toLocal(x,z)
 return Math.max(abs(u)-15,abs(v+3)-5)>gap&&hypot(u-28,(v-41)*1.3)>5&&plots.every(p=>hypot(u-p.u-2*sin(p.a),v-p.v-2*cos(p.a))>size[p.kind]+gap)
}
export function plateau(x,z,y){
 const e=border(x,z)
 return e>26?y:y+(level-y)*(1-smooth(e/26))*smooth((-z-25)/6)
}
