import test from 'node:test'
import assert from 'node:assert/strict'
import {pad,rear,takeOffAt,padHeight,launch,glide,updraft,touchdown,brink,thermals,slope,escapes} from '../src/flight.js'
import {height} from '../src/map.js'
import {northPad,windX,ridgeLift} from '../src/north.js'
import {castle} from '../src/castle-routes.js'

const ground=(x,z)=>padHeight(x,z)??height(x,z)
const away=(a,b)=>Math.atan2(Math.sin(a-b),Math.cos(a-b))
function follow(route,s=launch(pad.x,pad.y+.6,pad.north-.8,0)){
 let k=0,gap=Infinity
 for(let t=0;t<120&&!s.landed;t+=1/60){
  const [x,z]=route[k]
  if(Math.hypot(x-s.x,z-s.z)<11){if(++k===route.length)return {s,gap,arrived:true}}
  glide(s,1/60,{turn:Math.max(-1,Math.min(1,2.2*away(Math.atan2(s.x-x,s.z-z),s.az)))},ground)
  if(s.air>1)gap=Math.min(gap,s.y-ground(s.x,s.z))
 }
 return {s,gap,arrived:false}
}
test('the glider reaches the village from the ramp',()=>{
 const {s,gap,arrived}=follow([[-88,310],[-108,285],[-110,240],[-90,185],[-36,100],[0,28]])
 assert.ok(arrived,'came down at '+[s.x,s.y,s.z].map(n=>n.toFixed(0)))
 assert.ok(gap>2,'clearance '+gap.toFixed(1))
})
test('the north ramp and winding updraft lead to the gate of Falkenstein',()=>{
 const {x,y,front,back,az,stairs,foot}=northPad
 let last=height(foot-.5,stairs)
 for(let u=foot;u<x;u+=.25){
  const here=ground(u,stairs)
  assert.ok(Math.abs(here-last)<.6)
  last=here
 }
 assert.equal(takeOffAt(x,back+2,x,back+2.2),null)
 assert.equal(takeOffAt(x,front-.45,x,front-.2),az)
 assert.ok(brink(x,front-.5,az,ground))
 assert.ok(windX(40)>20&&windX(225)<-100)
 assert.ok(ridgeLift(windX(40),40)>3&&ridgeLift(x,40)===0)
 // Steer only, with the same limited bank and speed as the player.
 const goal=castle.z-13
 for(const dt of [1/60,1/20]){
  const s=launch(x,y+.7,front+.4,az)
  while(s.z<goal&&s.air<80&&!s.landed){
   const desired=Math.atan2(s.x-windX(s.z+13),-13)
   glide(s,dt,{turn:2.2*away(desired,s.az),dive:s.air<2?1:0},ground)
   if(s.air>1)assert.ok(s.y>ground(s.x,s.z)+5)
  }
  assert.ok(!s.landed&&Math.hypot(s.x-castle.x,s.z-goal)<6)
 }
})
test('the terrace behind the castle leads to both villages',()=>{
 const valley=[[0,366],[27,346],[40,322],[37,290],[42,240],[44,200]]
 for(const goal of [[[30,110],[4,30]],[[54,92],[70,0],[110,-38],[150,-50]]]){
  const {s,gap,arrived}=follow([...valley,...goal],launch(rear.front+.8,rear.y+.6,rear.z,rear.az))
  assert.ok(arrived,'came down at '+[s.x,s.y,s.z].map(n=>n.toFixed(0)))
  assert.ok(gap>2,'clearance '+gap.toFixed(1))
 }
 let last=height(rear.foot-.6,rear.z)
 for(let x=rear.foot-.5;x<rear.front;x+=.5){const y=ground(x,rear.z);assert.ok(Math.abs(y-last)<.9);last=y}
 assert.equal(takeOffAt(rear.front-.4,rear.z,rear.front-.2,rear.z),rear.az)
 assert.equal(takeOffAt(rear.foot,rear.z,rear.foot+.1,rear.z),null)
 assert.equal(takeOffAt(pad.x,pad.north+.5,pad.x,pad.north+.2),0)
})
test('steps lead up to the ramp without a ledge',()=>{
 let last=height(pad.foot+.6,pad.stairs)
 for(let x=pad.foot+.5;x>pad.x;x-=.5){const y=ground(x,pad.stairs);assert.ok(Math.abs(y-last)<.9,x+' '+(y-last));last=y}
 assert.ok(brink(pad.x,pad.north+.5,0,ground))
})
test('gliding sinks in still air, climbs in a thermal and always ends on the ground',()=>{
 const flat=()=>0,s=launch(500,40,500,0),t=launch(thermals[0][0],height(thermals[0][0],thermals[0][1])+15,thermals[0][1],0)
 for(let i=0;i<180;i++)glide(s,1/60,{},flat)
 assert.ok(s.y<40)
 assert.ok(updraft(t.x,t.z,15)>3)
 for(let i=0;i<60*60&&!s.landed;i++)glide(s,1/60,{turn:.4},flat)
 assert.ok(s.landed&&s.y===0)
})
test('an obstacle turns the glider aside',()=>{
 const s=launch(0,20,0,0)
 for(let i=0;i<120;i++)glide(s,1/60,{},()=>0,q=>q.z<-8?{normal:{x:.2,y:0,z:.98}}:null)
 assert.ok(s.z>-10)
})
test('coming down in water moves the pilot to the shore',()=>{
 const p=touchdown(0,0,(x,z)=>Math.hypot(x,z)>12)
 assert.ok(p.far>=12&&p.far<13)
})
test('flying into the mountains never ends inside a rock face',()=>{
 const free=(x,z)=>Math.abs(x)<207&&z>-187&&z<496
 let landings=0
 for(let i=0;i<48;i++){
  const s=launch(pad.x,pad.y+.6,pad.north-.8,0),steer=[0,.35,-.35,1][i%4],from=.7*(i>>2)
  for(let t=0;t<150&&!s.landed;t+=1/30){
   glide(s,1/30,{turn:t>from&&t<from+2.5?steer:0,dive:i%3-1},ground)
   s.x=Math.max(-207,Math.min(207,s.x));s.z=Math.max(-187,Math.min(496,s.z))
   assert.ok(s.y>=ground(s.x,s.z)-3,'flight '+i+' inside rock at '+[s.x,s.y,s.z].map(n=>n.toFixed(1))+' ground '+ground(s.x,s.z).toFixed(1))
  }
  if(!s.landed)continue
  landings++
  const p=touchdown(s.x,s.z,(x,z)=>free(x,z)&&Math.hypot(...slope(x,z,ground))<.9&&escapes(x,z,free,ground))
  assert.ok(escapes(p.x,p.z,free,ground),'trapped at '+[p.x,p.z])
  assert.ok(p.far<45,'moved '+p.far)
 }
 assert.ok(landings>=44,landings+' landings')
})
