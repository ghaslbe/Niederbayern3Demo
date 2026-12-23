import {sin,cos,hypot,smooth} from './math.js'
import {northPad,ridgeLift} from './north.js'

const clamp=(v,a,b)=>Math.min(b,Math.max(a,v))

// Take-off ramp beside the gate of Falkenstein, in world coordinates.
export const pad={x:-80,y:56,west:-82,east:-78,north:342.5,south:352,foot:-71.3,ground:51.9,stairs:350.5}
// The second ramp starts from the terrace behind the castle and faces east.
export const rear={y:55,z:375.6,half:2,front:-40.1,back:-49.6,foot:-55.2,ground:52,az:-Math.PI/2}
export function padHeight(x,z){
 if(z>=northPad.back&&z<=northPad.front){
  if(Math.abs(x-northPad.x)<=2)return northPad.y
  if(Math.abs(z-northPad.stairs)<1.1&&x>=northPad.foot&&x<northPad.x-2)
   return northPad.ground+(northPad.y-northPad.ground)*(x-northPad.foot)/(northPad.x-2-northPad.foot)
 }
 if(Math.abs(z-rear.z)<=rear.half&&x>=rear.back&&x<=rear.front)return rear.y
 if(Math.abs(z-rear.z)<1.1&&x>rear.foot&&x<rear.back)return rear.ground+(rear.y-rear.ground)*(x-rear.foot)/(rear.back-rear.foot)
 if(x>=pad.west&&x<=pad.east&&z>=pad.north&&z<=pad.south)return pad.y
 if(Math.abs(z-pad.stairs)<1.1&&x>pad.east&&x<pad.foot)return pad.y-(pad.y-pad.ground)*(x-pad.east)/(pad.foot-pad.east)
 return null
}
// Direction of take-off for a step from (x,z) over the front edge to (u,v).
export function takeOffAt(x,z,u,v){
 const y=padHeight(x,z)
 if(y===northPad.y&&v>northPad.front-.35&&v>z)return northPad.az
 if(y===pad.y&&z<=pad.south&&x<=pad.east&&v<pad.north+.35)return 0
 if(y===rear.y&&x>=rear.back&&z>370&&u>rear.front-.35)return rear.az
 return null
}
// Columns of rising air: position and radius. They carry a glider back up.
export const thermals=[[-108,282,12],[-84,204,12],[-26,152,13],[32,96,13],[-4,40,12],[-62,-22,12],[44,-62,12],[128,2,13],[-118,96,13],[34,292,12],[54,92,13]]
export function updraft(x,z,above){
 let lift=0
 for(const [u,v,r] of thermals)lift=Math.max(lift,1-smooth((hypot(x-u,z-v)-r*.45)/(r*.55)))
 return Math.max(4.6*lift,ridgeLift(x,z))*(1-smooth((above-62)/16))
}
export const launch=(x,y,z,az)=>({x,y,z,az,speed:8.5,vy:1.6,bank:0,nose:0,air:0,landed:false})
export function slope(x,z,ground,e=.7){
 return [(ground(x+e,z)-ground(x-e,z))/(2*e),(ground(x,z+e)-ground(x,z-e))/(2*e)]
}
// Rock rising above the glider within the next moments, straight on or beside.
function cliff(s,ground){
 for(const [a,d] of [[0,2+.35*s.speed],[0,1.5],[.9,2.6],[-.9,2.6]]){
  const x=s.x-sin(s.az+a)*d,z=s.z-cos(s.az+a)*d
  if(ground(x,z)<s.y+.4)continue
  const [gx,gz]=slope(x,z,ground,1.2),steep=hypot(gx,gz)
  if(steep>1)return {normal:{x:-gx/steep,y:0,z:-gz/steep}}
 }
 return null
}
// Can a walker standing here get away on foot? Climbing is limited, going
// down is not, so a gully with sheer sides is no place to land.
export function escapes(x,z,free,ground,far=14){
 const seen=new Set(),queue=[[0,0]]
 while(queue.length&&seen.size<1600){
  const [i,j]=queue.pop(),key=i*999+j
  if(seen.has(key))continue
  seen.add(key)
  if(hypot(i,j)*.5>far)return true
  const y=ground(x+i*.5,z+j*.5)
  for(const [u,v] of [[1,0],[-1,0],[0,1],[0,-1]]){
   const X=x+(i+u)*.5,Z=z+(j+v)*.5,Y=ground(X,Z)
   if(free(X,Z)&&Y-y<.85&&y-Y<1.6)queue.push([i+u,j+v])
  }
 }
 return false
}
// One step of gliding flight. turn: left positive; dive: faster 1, brake -1.
// ground(x,z) gives the surface, wall(state,far) the obstacle straight ahead.
export function glide(s,dt,{turn=0,dive=0},ground,wall=()=>null){
 s.air+=dt
 s.bank+=(clamp(turn,-1,1)*.62-s.bank)*(1-Math.exp(-dt*3.2))
 s.nose+=(dive-s.nose)*(1-Math.exp(-dt*2.6))
 s.az+=s.bank*1.45*dt
 const wanted=11+(s.nose>0?8.5:5)*s.nose,before=s.speed
 s.speed+=(wanted-s.speed)*(1-Math.exp(-dt*1.1))
 // Diving costs height; easing off afterwards wins part of it back.
 const sink=1.15+Math.max(0,s.speed-11.5)**2*.075+Math.max(0,8-s.speed)*.42+1.1*s.bank*s.bank
 const zoom=dt>0?-(s.speed-before)/dt*s.speed/9.8*.55:0
 const floor=ground(s.x,s.z),aim=updraft(s.x,s.z,s.y-floor)-sink+clamp(zoom,-2,3.2)
 s.vy+=(aim-s.vy)*(1-Math.exp(-dt*(s.air<.7?.8:2.6)))
 let mx=-sin(s.az)*s.speed,mz=-cos(s.az)*s.speed
 // Rock faces count as walls: only ground one could stand on is for landing.
 const hit=wall(s,s.speed*dt+1.2)??cliff(s,ground)
 if(hit){
  const {x:nx,y:ny,z:nz}=hit.normal,flat=hypot(nx,nz)
  if(flat>.25){
   const u=nx/flat,v=nz/flat,into=mx*u+mz*v
   if(into<0){
    // Swing round along the obstacle and drift clear of it.
    const tx=mx-1.5*into*u,tz=mz-1.5*into*v,want=Math.atan2(-tx,-tz)
    s.az+=Math.atan2(sin(want-s.az),cos(want-s.az))*(1-Math.exp(-dt*7))
    mx-=into*u;mz-=into*v
   }
   mx+=u*2.5;mz+=v*2.5
  }
  if(ny>.3)s.y+=.12
  s.speed=Math.max(5,s.speed*Math.exp(-dt*1.5))
 }
 s.x+=mx*dt;s.z+=mz*dt;s.y+=s.vy*dt
 const under=ground(s.x,s.z)
 if(s.y<=under+.04){
  const [gx,gz]=slope(s.x,s.z,ground),steep=hypot(gx,gz)
  if(steep>1&&(s.scrape=(s.scrape??0)+dt)<4){
   s.x-=gx/steep*.35;s.z-=gz/steep*.35
   s.y=Math.max(s.y,Math.min(under,ground(s.x,s.z))+.1);s.vy=Math.max(s.vy,-.5)
  }else{s.y=under;if(s.air>.8)s.landed=true;else s.vy=Math.max(s.vy,.6)}
 }
 return s
}
// Nearest place to stand on after coming down in water, a tree or on a roof.
export function touchdown(x,z,free){
 for(let d=0;d<70;d+=.6)for(let i=0,n=Math.max(1,Math.round(d*3));i<n;i++){
  const a=i*2*Math.PI/n,u=x+d*sin(a),v=z+d*cos(a)
  if(free(u,v))return {x:u,z:v,far:d}
 }
 return {x,z,far:0}
}
// True where the ground falls away ahead far enough for a running start.
export function brink(x,z,az,ground){
 const here=ground(x,z)
 return [5,8,11].every(d=>ground(x-sin(az)*d,z-cos(az)*d)<here-.22*d-.6)
}
