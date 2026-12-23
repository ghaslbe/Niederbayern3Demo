import {test} from 'node:test'
import assert from 'node:assert/strict'
import {sites,stream,riverAxis,riverBank} from '../src/map.js'
import {mix} from '../src/soundscape.js'

function listen(x,z,zoom=1,az=0,day=1){
 return mix({x,z,zoom,az},14,day)
}
for(const [i,name] of ['wood','farm','wind','inn','wheel'].entries()){
 test(sites[i].name+' changes with distance and zoom',()=>{
  const {x,z}=sites[i]
  const gain=[.15,.35,.85,1.65].map(zoom=>listen(x,z,zoom)[name].gain)
  assert.ok(gain.every((n,i)=>i===0||n>gain[i-1]))
  assert.ok(gain[3]>gain[0]*5)
  assert.equal(listen(x+22,z)[name].gain,0)
 })
}
test('Continuous sound near the stream, including the bends',()=>{
 for(let z=-56;z<=56;z+=.25){
  const x=stream(z)
  assert.ok(listen(x,z).creek.gain>.2)
  assert.ok(listen(x,z,.25).creek.gain<listen(x,z).creek.gain)
  if(riverBank(x+31,z)>16)assert.equal(listen(x+31,z).creek.gain,0)
 }
 assert.ok(listen(-26,20).wheel.gain>0 && listen(-26,20).creek.gain>0)
})
test('Stereo direction changes on camera rotation',()=>{
 const a=listen(-4,1,1,0).wood,b=listen(-4,1,1,Math.PI).wood
 assert.ok(a.pan>0&&b.pan<0)
 assert.equal(a.gain,b.gain)
})
test('Forest is quieter at night',()=>{
 assert.ok(listen(0,0,1,0,0).forest.gain<listen(0,0).forest.gain)
})

test('River remains audible on both sides of the bridge',()=>{
 for(const x of [-170,-75,4,91,184]){
  assert.ok(listen(x,riverAxis(x)).creek.gain>.2)
 }
})
test('The church and school bells fade with distance and stay quiet at night',()=>{
 for(const [name,index] of [['church',5],['school',6]]){
  const {x,z}=sites[index]
  assert.ok(listen(x,z)[name].gain>.25)
  assert.ok(listen(x,z)[name].gain>listen(x+14,z)[name].gain)
  assert.equal(listen(x,z,1,0,0)[name].gain,0)
  assert.equal(listen(x+80,z)[name].gain,0)
 }
})
