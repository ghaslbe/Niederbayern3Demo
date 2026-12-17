import {test} from 'node:test'
import assert from 'node:assert/strict'

// Use the actual Three.js rigs without a GPU. Only texture painting needs a canvas.
const ctx={
 canvas:{},createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)}),
 createRadialGradient:()=>({addColorStop(){}}),
 translate(){},scale(){},beginPath(){},moveTo(){},lineTo(){},fill(){},fillRect(){},putImageData(){}
}
globalThis.document={createElement:()=>({getContext:()=>ctx})}
const {residents}=await import('../src/people.js')

test('One axe sound per impact, with work breaks and a quiet night',()=>{
 let blows=0,steps=0
 const tick=residents(()=>steps++,()=>blows++)
 const axe=tick.actors.map(a=>a.root.getObjectByName('Axt')).find(Boolean)
 let raised=false,impacts=0
 function run(frames,day){
  for(let i=0;i<frames;i++){
   tick([.09,.033,.05][i%3],day)
   if(axe.rotation.x<-1.5)raised=true
   if(raised&&axe.rotation.x>=-.19){
    impacts++
    raised=false
   }
   assert.equal(blows,impacts)
  }
 }
 run(620,1)
 assert.ok(blows>=8&&steps>60)
 run(60,0)
 const before=blows
 run(500,0)
 assert.equal(blows,before)
 run(220,1)
 assert.ok(blows>before)
})
