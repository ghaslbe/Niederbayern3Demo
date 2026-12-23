import test from 'node:test'
import assert from 'node:assert/strict'
import {craters,dig,depthAt,surface,limit} from '../src/craters.js'
import {groundAt} from '../src/walks.js'
import {height} from '../src/map.js'

test('a shot lowers the walking surface and raises a lip around it',()=>{
 const x=40,z=60,before=groundAt(x,z)
 assert.equal(depthAt(x,z),0)
 const {hit,changed}=dig(x,z,.9)
 assert.ok(changed.includes(hit))
 assert.ok(Math.abs(before-groundAt(x,z)-hit.depth)<1e-9)
 assert.ok(surface(x+hit.r*1.05,z)>height(x+hit.r*1.05,z))
 assert.ok(surface(x+hit.r*1.6,z)<height(x+hit.r*1.6,z))
 assert.equal(depthAt(x+hit.r+.01,z),0)
})
test('repeated shots widen one crater up to a limit that can be left on foot',()=>{
 const n=craters.length
 for(let i=0;i<20;i++)dig(40.1,60)
 assert.equal(craters.length,n)
 const c=craters.at(-1)
 assert.ok(c.r<=3)
 for(let d=0;d<c.r;d+=.1)assert.ok(depthAt(c.x+d,c.z)-depthAt(c.x+d+.5,c.z)<.8)
})
test('the oldest crater is filled in once the shader has no room left',()=>{
 let filled=0
 for(let i=0;i<limit+5;i++)if(dig(-60+i*7,-150).filled)filled++
 assert.equal(craters.length,limit)
 assert.ok(filled>0)
 assert.equal(depthAt(40,60),0)
})
