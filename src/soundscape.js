import {sites,stream,width,source,riverAxis,riverWidth,falls,tributaries,brookX,brookWidth} from './map.js'
import {plots} from './foehrenau-plan.js'
import {sin,cos,hypot,smooth} from './math.js'

// Listener = ground point under the centre of the viewport. Orthographic camera
// distance is constant, so use visible height as the altitude of the listener.
const emitters=[
 ['farm',1,0,2.6,.64,15],
 ['wind',2,-1,1.6,.44,16],
 ['inn',3,-2.14,1.81,.46,15],
 ['wheel',4,-5,0,.68,13],
]
// Both villages have an inn, a farm and bells; the closer one is heard.
const closest=(index,x,z)=>plots.reduce((a,p)=>p.kind===index&&!p.plain&&hypot(p.x-x,p.z-z)<hypot(a.x-x,a.z-z)?p:a,sites[index])
export function mix(state,span,day){
 const {x,z,az,zoom}=state
 const magnification=zoom*14/span
 const near=Math.min(1,Math.pow(magnification/1.88,.91))
 const level=.032+.968*near
 const sources={}
 function locate(id,dx,dz,volume,reach,extent=0){
  const d=Math.max(0,hypot(dx,dz)-extent)
  const strength=(1-smooth((d-1)/(reach-1)))/(1+(d/8)**2)
  const lateral=dx*cos(az)-dz*sin(az)
  sources[id]={
   gain:volume*strength*level,
   pan:.78*Math.tanh(lateral/(4.7+1.5/(magnification+.04))),
   cutoff:1050+15100*Math.sqrt(level*strength)
  }
 }
 for(const [id,index,u,v,level,radius] of emitters){
  const site=closest(index,x,z)
  locate(id,site.x+u-x,site.z+v-z,level,radius,1.9)
 }
 // The tower carries farther than the smaller bell on the school roof.
 for(const [name,index,zOffset,volume,reach] of [
  ['church',5,4.2,1.04,62],['school',6,0,.72,34]
 ]){
  const site=closest(index,x,z)
  locate(name,site.x-x,site.z+zOffset-z,volume*day,reach,3)
 }
 // A single pulse at the chopping block, sharing the same spatial falloff as steps.
 sources.wood=footfall({...state,span},2.92,4.32)
 // Find the closest bank, even on bends where it is not at the camera's Z.
 let best=Infinity,bx=0,bz=0,extent=0
 for(let k=-15;k<=15;k+=.5){
  const u=stream(z+k)-x,dist=hypot(u,k)-width(z+k)
  if(z+k<=source&&dist<best){best=dist;bx=u;bz=k;extent=width(z+k)}
  for(const b of tributaries){
   if(z+k<b.start||z+k>b.end)continue
   const dx=brookX(b,z+k)-x,w=brookWidth(b,z+k),d=hypot(dx,k)-w
   if(d<best){best=d;bx=dx;bz=k;extent=w}
  }
  const v=riverAxis(x+k)-z,side=hypot(k,v)-riverWidth(x+k)
  if(side<best){best=side;bx=k;bz=v;extent=riverWidth(x+k)}
 }
 const rapid=falls.some(f=>Math.abs(f.z-z)<10)
 locate('creek',bx,bz,rapid?.91:.47,14,extent)
 sources.forest={gain:(.046+.085*near)*(.18+.82*day),pan:0,cutoff:5100+near*8100}
 return sources
}

export function footfall({x,z,az,zoom,span},px,pz){
 const u=px-x,v=pz-z,d=hypot(u,v)
 const near=Math.min(1,zoom*14/span/1.49)
 const loudness=(1-smooth((d-1.6)/10))/(1+(d/6.4)**2)
 return {
  gain:.58*loudness*(.018+.982*near),
  pan:.85*Math.tanh((u*cos(az)-v*sin(az))/(7-3*near)),
  cutoff:1250+12400*Math.sqrt(near*loudness)
 }
}
