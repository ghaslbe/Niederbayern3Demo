import {test} from 'node:test'
import assert from 'node:assert/strict'
import {bank,crossing,falls,height,riverAxis,source,southLane,stream,track,waterLevel,trailEnd,tributaries,brookX,brookLevel} from '../src/map.js'

test('Mountain stream flows downhill across both drops to the river',()=>{
 let last=waterLevel(crossing.z)
 for(let z=crossing.z;z<=source-1;z+=.25){
  const level=waterLevel(z)
  assert.ok(level>=last)
  assert.ok(height(stream(z),z)<level)
  last=level
 }
 for(const {z,rise,run} of falls)assert.ok(Math.abs(waterLevel(z+run)-waterLevel(z)-rise)<.001)
 assert.ok(height(-111,411)>95)
})
test('Timber bridge connects both banks to the inn road',()=>{
 const {x,z,span}=crossing
 assert.equal(z,riverAxis(x))
 for(const end of [z-span/2,z+span/2]){
  assert.ok(bank(x,end)>1)
  assert.equal(southLane(end),x)
  assert.ok(Math.abs(height(x,end))<.2)
 }
 for(let a=25;a<=trailEnd;a+=.25)assert.ok(track(southLane(a),a)<.01)
 for(let a=-208;a<=208;a++)assert.ok(height(a,riverAxis(a))<-.2)
})

test('Open valley separates the village, river and alpine slopes',()=>{
 assert.ok(crossing.z>100&&falls[0].z-crossing.z>90)
 for(let z=crossing.z+16;z<=crossing.z+57;z++){
  for(let x=-180;x<=180;x+=3){
   assert.ok(height(x,z)<16)
   assert.ok(Math.abs(height(x,z+1)-height(x,z))<1)
  }
 }
})

test('Separate front, middle and rear peaks with a low pass between them',()=>{
 assert.ok(height(18,284)>65)
 assert.ok(height(86,363)>80)
 assert.ok(height(7,479)>100)
 assert.ok(height(0,365)<35)
})

test('All three tributaries meet the main river and remain downhill',()=>{
 assert.equal(tributaries.length,3)
 for(const b of tributaries){
  assert.equal(b.start,riverAxis(b.x))
  assert.equal(brookLevel(b,b.start),waterLevel(b.start))
  for(let z=b.start;z<b.end-1;z+=.25){
   assert.ok(height(brookX(b,z),z)<brookLevel(b,z))
   assert.ok(brookLevel(b,z+.25)>=brookLevel(b,z))
  }
 }
})
