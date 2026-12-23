import {CatmullRomCurve3,Vector3} from 'three'
import {sites,roadEnd,westLane,eastLane,northLane,schoolLane,millLane,height,stream} from './map.js'
import {plots,level,border,toWorld,mainLane,crossLane} from './foehrenau-plan.js'
import {depthAt} from './craters.js'
import {sin,cos,hypot,smooth,clamp} from './math.js'

// Positions on the centre line of the open doorway, including the porch.
export function frontOf({x,z,turn},kind,distance){
 const side=kind===0?-.27:0
 return [x+sin(turn)*distance+side*cos(turn),z+cos(turn)*distance-side*sin(turn)]
}
export const front=(id,distance)=>frontOf(sites[id],id,distance)
export const threshold=[2.265,2.54,2.44,2.54,2.83,6.14,2.85]
const west=[-8.42,7.46],middle=[-1.42,8.85],east=[5.76,8.14]
const fork=x=>[x,8.28-.84*sin(x*.52)+.62*smooth(1-Math.abs(x-1.08)/2.12)]
const branch=z=>[3.45+2.49*cos((z-9)*.271)+.026*(z-18),z]
// Shared knots let two routes join at their first intersection.
const farmFork=[-9.41,westLane(-9.41)]
const farmEnd=[farmFork,[-8.7,1.3],[-9.02,3.17],[-8.26,5.26],west]
const churchEnd=[...[-1,-3.4,-5.7,-8,-10.65].map(x=>[x,schoolLane(x)]),
 ...[-9.5,-8,-6,-4,-2.5].map(z=>[northLane(z),z]),...farmEnd]
const lanes=[
 [[-.27,3.54],[-1.28,4.87],[-1.57,6.51],middle],
 [front(1,4.46),front(1,5.91),[-19.45,-1.49],
  ...[-17.5,-15.58,-13.7,-11.65].map(x=>[x,westLane(x)]),...farmEnd],
 [front(2,3.78),[19.03,-5.51],...[-4,-2,0,2,4,6,7.54].map(z=>[14.86-3.09*sin(.28*z)-.181*z,z]),fork(9.46),fork(7.7),east],
 [front(3,4.04),front(3,7.01),front(3,10.48),[2.45,24.38],
  ...[22.43,20.23,18,16,14,12,10].map(branch),east],
 [front(4,4.32),front(4,5.62),[-22.89,26.24],...[-21,-19,-17,-15.52].map(x=>[x,millLane(x)]),
  ...[23.59,21,19,17,15,13,11,9].map(z=>[-10.06-.335*(z-10)-1.47*sin((z-9)*.36),z]),west],
 [front(5,7.15),...churchEnd],
 [front(6,4.35),front(6,6.29),[11.2,-12.7],
  ...[10.68,9,7,5,3,1].map(x=>[x,schoolLane(x)]),...churchEnd]
]
const junctions=[1,0,2,2,0,0,0]
const links=[[west,[-6.74,7.65],fork(-4.68),fork(-2.87),middle],[middle,fork(.61),fork(2.55),fork(4.44),east]]
function approach(i){
 return [front(i,threshold[i]-.7),front(i,threshold[i]),...lanes[i]]
}
export function route(from,to,offset=0){
 const points=approach(from),a=junctions[from],b=junctions[to]
 for(let j=a;j<b;j++)points.push(...links[j].slice(1))
 for(let j=a;j>b;j--)points.push(...links[j-1].slice(0,-1).reverse())
 const arrival=approach(to)
 // Avoid doubling back when both doors open onto the same branch.
 while(points.at(-2)===arrival.at(-2)&&points.length>3&&arrival.length>3){
  points.pop();arrival.pop()
 }
 points.push(...arrival.reverse().slice(1))
 return {from,to,...spline(points,offset)}
}
function spline(points,offset=0){
 const knots=points.map(([x,z],i)=>{
  const p=new Vector3(x,0,z)
  if(i>=3&&i<points.length-3){
   const u=points[i+1][0]-points[i-1][0],v=points[i+1][1]-points[i-1][1]
   const shift=offset*(.72+.28*sin(i*1.6))/hypot(u,v)
   p.x+=v*shift;p.z-=u*shift
  }
  return p
 })
 const curve=new CatmullRomCurve3(knots)
 curve.arcLengthDivisions=knots.length*18
 const length=curve.getLength()
 return {length,at:d=>curve.getPointAt(clamp(d/length))}
}

// Trading road crosses the northern bridge, farm lane and the village fork.
export function tradingRoad(reverse=false){
 const approach=[]
 for(let x=-roadEnd;x<=-32;x+=2)approach.push([x,westLane(x)])
 const points=[...approach,[-31,-5.1],
  ...Array.from({length:20},(_,i)=>[i-30,westLane(i-30)]),
  [-9.48,-1.03],[-8.75,.39],[-8.94,3.18],[-8.28,5.46],[-7.93,6.93],
  ...links[0].slice(1),...links[1].slice(1),fork(7.7),fork(9.46),
  [11.03,8.55],[11.68,7.36],[10.98,5.29],[11.74,3.46],
  [13,eastLane(13)]]
 for(let x=14;x<=roadEnd;x+=2)points.push([x,eastLane(x)])
 return spline(reverse?points.reverse():points)
}
const bridge=stream(-5.1)
// Height of the steps in front of a door, or null beside them.
function porch({x,z,turn},i,px,pz){
 const u=px-x,v=pz-z,side=u*cos(turn)-v*sin(turn),d=u*sin(turn)+v*cos(turn)
 if(i===0){
  if(Math.abs(side+.27)>=.89||d<=1.3||d>=3.28)return null
  return .34-.16*smooth((d-2.74)/.2)-.18*smooth((d-3.08)/.2)
 }
 if(Math.abs(side)>1||d<1.38)return null
 const end=i>=5?threshold[i]+.5:i===4?3.43:i===2?2.93:3.04
 const path=i===3 ? .066*(1-smooth((d-10.02)/.23)):0
 if(d<end+.12)return path+((i===4 ? .214 : .174)-path)*(1-smooth((d-end+.11)/.23))
 return path>0?path:null
}
export function groundAt(x,z){
 const span=Math.abs(x-bridge)
 if(span<4.53&&Math.abs(z+5.1)<1.42){
  return (.1275+.42*(1-(span/4.25)**2))*(1-smooth((span-4.25)/.28))
 }
 if(hypot(x,z)<60)for(let i=0;i<sites.length;i++){
  const step=porch(sites[i],i,x,z)
  if(step!==null)return step
 }
 if(border(x,z)<0)for(const p of plots){
  const step=porch(p,p.kind,x,z)
  if(step!==null)return level+step
 }
 return height(x,z)-depthAt(x,z)
}
export function isStone(x,z){
 if(border(x,z)<0)return groundAt(x,z)>level+.035&&plots.some(p=>hypot(x-p.x,z-p.z)<(p.kind===3?10.3:p.kind===5?6.8:3.8))
 if(groundAt(x,z)>.035){
  return sites.some(({x:u,z:v},i)=>hypot(x-u,z-v)<(i===3?10.3:i===5?6.8:3.8))
 }
 return false
}

// Reject departures whose predicted positions would overlap the handcart.
function crossesCart(walker,cart){
 for(let t=0;t*walker.pace+walker.d<walker.length+2&&t*cart.pace+cart.d<cart.length;t+=.42){
  const a=walker.at(walker.d+t*walker.pace),b=cart.at(cart.d+t*cart.pace-.8)
  if(a.distanceToSquared(b)<12.25)return true
 }
 return false
}
export function traffic(random=Math.random){
 let reversed=false,cartDelay=0
 // The first cart is already approaching the bridge when the scene opens.
 const road=tradingRoad()
 let start=0
 while(road.at(start).x<-55)start+=1
 const traveller={trip:{...road,d:start,pace:1.35,lastFoot:-1}}
 const people=[{home:0,speed:1.27},{home:1,speed:1.14},{home:2,speed:1.33}]
 let delay=1.65,departures=0
 function dispatch(day){
  const active=people.filter(p=>p.trip)
  if(active.length>=2)return
  // Reserve shared junctions until the walker goes indoors.
  const busy=new Set()
  for(const {trip:{from,to}} of active){
   busy.add(from);busy.add(to)
   const a=junctions[from],b=junctions[to]
   for(let j=Math.min(a,b);j<=Math.max(a,b);j++)busy.add(sites.length+j)
  }
  const options=[]
  for(const p of people){
   if(p.trip||p.rest>0||busy.has(p.home))continue
   for(let to=0;to<sites.length;to++){
    if(to===p.home||busy.has(to))continue
    const a=junctions[p.home],b=junctions[to]
    let free=true
    for(let j=Math.min(a,b);j<=Math.max(a,b);j++)if(busy.has(sites.length+j))free=false
    if(free)options.push([p,to])
   }
  }
  if(!options.length)return
  const [p,to]=departures===0?[people[0],3]:options[Math.floor(random()*options.length)]
  const path=route(p.home,to,(random()-.5)*.24)
  const trip={...path,d:0,age:0,finish:0,pace:p.speed*(.94+.13*random()),lastFoot:-1}
  if(traveller.trip&&crossesCart(trip,traveller.trip))return
  p.trip=trip
  delay=(18+random()*15)*(1.9-.9*day);departures++
 }
 return {people,traveller,tick(dt,day=1){
  if(traveller.trip){
   const road=traveller.trip
   road.d+=dt*road.pace
   if(road.d>=road.length){traveller.trip=null;cartDelay=34+random()*54}
  }else if((cartDelay-=dt)<=0&&day>.3){
   const road={...tradingRoad(!reversed),d:0,pace:1.21+random()*.19,lastFoot:-1}
   if(people.some(p=>p.trip&&crossesCart(p.trip,road)))cartDelay=3
   else{reversed=!reversed;traveller.trip=road}
  }
  const angles=sites.map(()=>0)
  delay-=dt
  for(const p of people){
   if(!p.trip){p.rest=Math.max(0,(p.rest||0)-dt);continue}
   const trip=p.trip
   trip.age+=dt
   const left=trip.length-trip.d
   const pace=trip.pace*(.65+.35*smooth((Math.min(trip.d,left)-.12)/2.05))*(1+.035*sin(trip.age*1.82))
   if(trip.age>.45)trip.d=Math.min(trip.length,trip.d+dt*pace)
   angles[trip.from]=smooth(trip.age/.66)*(1-smooth((trip.d-2.29)/.95))
   if(trip.d>=trip.length)trip.finish+=dt
   angles[trip.to]=smooth((3.45-left)/1.07)*(1-smooth((trip.finish-.06)/.72))
   if(trip.finish>.86){
    p.home=trip.to;p.trip=null;p.rest=16+random()*37
   }
  }
  if(delay<=0){delay=1;dispatch(day)}
  return angles
 }}
}

// Paths in Föhrenau follow the front path, the two lanes and their crossing.
export function neighbourRoute(from,to,offset=0){
 const leave=p=>{
  const out=[threshold[p.kind]-.7,threshold[p.kind],5.4].map(d=>frontOf(p,p.kind,p.kind===5&&d===5.4?7.6:d))
  const main=Math.abs(p.a)===Math.PI/2
  return {out,main,at:main?p.v:p.u}
 }
 const a=leave(plots[from]),b=leave(plots[to]),along=[]
 const lane=(main,t,e)=>{for(let k=0,n=Math.max(1,Math.round(Math.abs(e-t)/3));k<=n;k++){const q=t+(e-t)*k/n;along.push(main?toWorld(mainLane(q),q):toWorld(q,crossLane(q)))}}
 if(a.main===b.main){if(Math.abs(a.at-b.at)<1)along.push(a.main?toWorld(mainLane(a.at),a.at):toWorld(a.at,crossLane(a.at)));else lane(a.main,a.at,b.at)}
 else{
  // Cut the corner a little instead of turning on the spot.
  const inner=s=>s.main?19.5:Math.sign(s.at)*2.5
  lane(a.main,a.at,inner(a));lane(b.main,inner(b),b.at)
 }
 return {from,to,...spline([...a.out,...along,...b.out.reverse()],offset)}
}
export function neighbours(random=Math.random){
 const people=[{home:0,speed:1.2,side:-.45,rest:2},{home:3,speed:1.1,side:0,rest:9},{home:8,speed:1.31,side:.45,rest:15}]
 return {people,tick(dt,day=1){
  const angles=plots.map(()=>0)
  for(const p of people){
   if(!p.trip){
    p.rest-=dt*(.35+.65*day)
    if(p.rest>0)continue
    const taken=people.flatMap(q=>q===p?[]:q.trip?[q.trip.from,q.trip.to]:[q.home])
    if(taken.includes(p.home)){p.rest=2;continue}
    const free=plots.map((_,i)=>i).filter(i=>i!==p.home&&!taken.includes(i))
    p.trip={...neighbourRoute(p.home,free[Math.floor(random()*free.length)],p.side),d:0,age:0,finish:0,lastFoot:-1}
   }
   const trip=p.trip,left=trip.length-trip.d
   trip.age+=dt
   if(trip.age>.45)trip.d=Math.min(trip.length,trip.d+dt*p.speed*(.65+.35*smooth((Math.min(trip.d,left)-.12)/2.05)))
   angles[trip.from]=smooth(trip.age/.66)*(1-smooth((trip.d-2.29)/.95))
   if(trip.d>=trip.length)trip.finish+=dt
   angles[trip.to]=smooth((3.45-left)/1.07)*(1-smooth((trip.finish-.06)/.72))
   if(trip.finish>.86){p.home=trip.to;p.trip=null;p.rest=10+random()*22}
  }
  return angles
 }}
}
