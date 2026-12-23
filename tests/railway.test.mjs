import {test} from 'node:test'
import assert from 'node:assert/strict'
import {service,interval,dwell,stopX,haltX} from '../src/timetable.js'
import {height,stream,railHeight,railZ} from '../src/map.js'
import {trainSamples,trainMix} from '../src/train-sound.js'

test('Train serves both stations, waits, then clears the map before returning',()=>{
 let last=service(0),arrivals=0,stopped=0
 for(let i=1;i<=interval*20*3;i++){
  const t=service(i/20)
  if(t.stopped){
   assert.equal(t.speed,0)
   assert.equal(t.x,t.at?haltX:stopX)
   if(!last.stopped)arrivals++
   stopped++
  }
  if(t.visible&&last.visible){
   assert.ok(t.x>=last.x&&t.x-last.x<=.501)
   assert.ok(Math.abs(t.speed-last.speed)<.073)
  }
  if(t.visible!==last.visible)assert.ok(Math.abs(t.x)>280)
  assert.ok(t.remaining>=0&&t.remaining<interval)
  last=t
 }
 assert.equal(arrivals,6)
 assert.ok(Math.abs(stopped/20-6*dwell)<.4)
})
test('Track sits on level ballast and spans the mill stream',()=>{
 for(let x=-280;x<=280;x+=.5){
  const z=railZ(x)
  if(Math.abs(x-stream(z))<5)continue
  assert.ok(Math.abs(height(x,z)-railHeight(x))<.01)
 }
 assert.ok(height(stream(-40),-40)<0)
})
test('Steam, wheels and whistle produce finite audible samples and attenuate with distance',()=>{
 const samples=trainSamples(48000)
 for(const key of ['puff','roll','whistle']){
  const data=samples[key]
  assert.ok(data.every(n=>Number.isFinite(n)&&Math.abs(n)<1))
  assert.ok(data.some(n=>Math.abs(n)>.1))
 }
 const train=service(13),state={x:0,z:-40,zoom:1,az:0}
 const local=trainMix(state,14,train)
 assert.ok(local.pan>0&&local.gain>.5)
 assert.equal(trainMix({...state,x:200},14,train).gain,0)
})
