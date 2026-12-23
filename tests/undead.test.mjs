import test from 'node:test'
import assert from 'node:assert/strict'
import {horde,crowd,rising,falling} from '../src/undead.js'

function dice(seed=7){return ()=>(seed=(seed*16807)%2147483647)/2147483647}
const run=(h,s,p)=>{const all=[];for(let t=0;t<s;t+=1/30)all.push(...h.update(1/30,p));return all}
test('only a few undead appear, at a distance, and close in slowly',()=>{
 const h=horde({ground:()=>0,free:()=>true,random:dice()}),p={x:0,z:0}
 let first=null
 for(let t=0;t<6;t+=1/30){h.update(1/30,p);first??=h.all.find(z=>z.state==='rise')&&{...h.all.find(z=>z.state==='rise')}}
 assert.ok(Math.hypot(first.x,first.z)>=14)
 const events=run(h,50,p)
 assert.ok(h.all.filter(z=>z.state!=='gone').length<=crowd&&crowd<=6)
 assert.ok(events.some(e=>e.kind==='grab')&&events.some(e=>e.kind==='moan'))
 assert.ok(h.all.every(z=>z.pace<2.9),'slower than a walker')
})
test('a shot brings one down once and it returns only later',()=>{
 const h=horde({ground:()=>0,free:()=>true,random:dice(3)}),p={x:0,z:0}
 run(h,5+rising,p)
 const i=h.all.findIndex(z=>z.state==='walk')
 assert.ok(i>=0&&h.hit(i)&&!h.hit(i))
 run(h,falling+.2,p);assert.equal(h.all[i].state,'gone')
 run(h,5,p);assert.equal(h.all[i].state,'gone')
})
test('walls hold them back',()=>{
 const free=(x,z)=>Math.hypot(x,z)>6,h=horde({ground:()=>0,free,random:dice(5)})
 for(let t=0;t<60;t+=1/30){h.update(1/30,{x:0,z:0});for(const z of h.all)if(z.state==='walk')assert.ok(free(z.x,z.z))}
})
