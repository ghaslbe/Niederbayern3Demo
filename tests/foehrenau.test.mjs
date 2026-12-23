import {test} from 'node:test'
import assert from 'node:assert/strict'
import {height,track,railZ,railHeight,station} from '../src/map.js'
import {halt,plots,toWorld,toLocal,level,lanes} from '../src/foehrenau-plan.js'
import {neighbourRoute,neighbours,groundAt,frontOf,threshold} from '../src/walks.js'
import {startNear} from '../src/starts.js'
import {hamlets} from '../src/hamlets.js'

test('Föhrenau stands on level ground beside the railway',()=>{
 for(const p of plots)for(let i=0;i<12;i++){
  const x=p.x+5.2*Math.cos(i*Math.PI/6),z=p.z+5.2*Math.sin(i*Math.PI/6)
  assert.ok(Math.abs(height(x,z)-level)<.45,p.name+' '+height(x,z))
 }
 const [x,z]=toWorld(0,-8)
 assert.ok(Math.abs(railZ(x)-z)<.05&&Math.abs(railHeight(x)-level)<.01)
 assert.ok(Math.abs(toLocal(...toWorld(7,-3))[0]-7)<1e-9)
 assert.ok(hamlets.length>40)
})
test('Walks in Föhrenau start on a lane in front of the closest house',()=>{
 for(const p of [...plots,halt]){
  const {building,x,z}=startNear(p)
  assert.equal(building.name,p.name)
  assert.ok(track(x,z)<.7,p.name);assert.ok(Math.hypot(x-p.x,z-p.z)<14,p.name)
 }
 assert.equal(startNear(station).building.name,'Bahnhof')
})
test('A lane connects Föhrenau with the trading road',()=>{
 let far=0
 for(let v=6;v<52;v+=.25){const [x,z]=toWorld(.9*Math.sin((v-17)*.2),v);if(track(x,z)>.3)far=Math.max(far,track(x,z))}
 assert.ok(far<1.2,'gap '+far)
})
test('Paths between all doors pass around the houses',()=>{
 for(const a of plots.keys())for(const b of plots.keys()){
  if(a===b)continue
  const path=neighbourRoute(a,b,.45)
  assert.ok(Math.hypot(path.at(path.length).x-frontOf(plots[b],plots[b].kind,threshold[plots[b].kind]-.7)[0])<.01)
  for(let d=0;d<path.length;d+=.3){
   const {x,z}=path.at(d),y=groundAt(x,z)
   assert.ok(y>level-.4&&y<level+.5,plots[a].name+' '+y)
   for(const [i,p] of plots.entries()){
    if(i===a||i===b)continue
    assert.ok(Math.hypot(x-p.x,z-p.z)>4.9,plots[a].name+' to '+plots[b].name+' through '+p.name)
   }
  }
 }
})
test('Neighbours visit each other through open doors',()=>{
 let seed=7,trips=0,s=neighbours(()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296))
 for(let i=0;i<9000;i++){
  const angles=s.tick(.06)
  assert.ok(angles.every(a=>a>=0&&a<=1))
  for(const {trip} of s.people)if(trip){if(Math.abs(trip.d-.7)<.2)assert.ok(angles[trip.from]>.9);if(trip.finish===.06)trips++}
 }
 assert.ok(trips>8,trips+' trips')
})
