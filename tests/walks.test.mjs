import {test} from 'node:test'
import assert from 'node:assert/strict'
import {sites,track,yard,stream} from '../src/map.js'
import {front,route,groundAt,threshold,tradingRoad,traffic} from '../src/walks.js'
import {footfall} from '../src/soundscape.js'

test('Every path stays on the lanes and goes inside both doors',()=>{
 for(const from of sites.keys())for(const to of sites.keys()){
  if(from===to)continue
  for(const offset of [-.12,.12]){
   const path=route(from,to,offset)
   for(const [id,d] of [[from,0],[to,path.length]]){
    const p=path.at(d),[x,z]=front(id,threshold[id]-.7)
    assert.ok(Math.hypot(p.x-x,p.z-z)<.001)
   }
   for(let d=0;d<path.length;d+=.1){
    const {x,z}=path.at(d)
    assert.ok(Math.min(track(x,z),yard(x,z))<1.17)
    assert.ok(groundAt(x,z)>=0)
   }
  }
 }
})
test('Cart crosses the bridge on its deck and leaves at the opposite edge',()=>{
 for(const reverse of [false,true]){
  const road=tradingRoad(reverse)
  assert.ok(road.length>480)
  assert.ok(road.at(0).x*(reverse?1:-1)>200)
  assert.ok(road.at(road.length).x*(reverse?-1:1)>200)
  for(let d=0;d<road.length;d+=.1){
   const {x,z}=road.at(d)
   assert.ok(track(x,z)<1.17)
   assert.ok(groundAt(x,z)>=0)
   if(Math.abs(x-stream(-5.1))<.2)assert.ok(groundAt(x,z)>.53)
  }
 }
})
test('Sparse walks, door timing and gaps between cart journeys',()=>{
 let seed=74
 const sim=traffic(()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296))
 let arrivals=0,cartExits=0,hadCart=true
 // Allow three trips over the full 500-unit route, including the rest stops.
 for(let frame=0;frame<23000;frame++){
  const angles=sim.tick(.06)
  const trips=sim.people.map(p=>p.trip).filter(Boolean)
  const cart=sim.traveller.trip
  if(!cart&&hadCart)cartExits++
  hadCart=!!cart
  assert.ok(trips.length<=2)
  assert.ok(angles.every(a=>a>=0&&a<=1))
  for(const w of trips){
   if(Math.abs(w.d-.7)<.24)assert.ok(angles[w.from]>.96)
   if(Math.abs(w.length-w.d-.7)<.24)assert.ok(angles[w.to]>.96)
   if(w.finish===.06)arrivals++
   if(cart)assert.ok(w.at(w.d).distanceTo(cart.at(cart.d-.8))>1.3)
  }
 }
 assert.ok(arrivals>=10&&cartExits>=3)
})
test('One-shot effects attenuate with zoom and distance and pan with the camera',()=>{
 const state={x:0,z:0,zoom:1.55,az:0,span:14}
 const near=footfall(state,2,0)
 assert.ok(near.gain>footfall({...state,zoom:.3},2,0).gain*4)
 assert.ok(near.pan>0&&footfall({...state,az:Math.PI},2,0).pan<0)
 assert.equal(footfall(state,16,0).gain,0)
})

test('Church and school share a direct footpath without a detour through the village',()=>{
 for(const [from,to] of [[5,6],[6,5]]){
  const path=route(from,to)
  assert.ok(path.length<23)
  for(let d=0;d<path.length;d+=.1)assert.ok(path.at(d).z< -10)
  assert.ok(groundAt(...front(from,threshold[from]))>.15)
 }
})
