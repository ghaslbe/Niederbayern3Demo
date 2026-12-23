import {test} from 'node:test'
import assert from 'node:assert/strict'
import {sites,station,track} from '../src/map.js'
import {castle,lake,roads,stairs} from '../src/castle-routes.js'
import {nearestBuilding,startNear} from '../src/starts.js'

const toRoad=(x,z)=>Math.min(...[...roads,stairs].flatMap(p=>p.slice(1).map(([u,v],i)=>{
 const [a,b]=p[i],dx=u-a,dz=v-b,t=Math.max(0,Math.min(1,((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz)))
 return Math.hypot(x-a-t*dx,z-b-t*dz)
})))
test('Walks start on a path near the building closest to the camera and face it',()=>{
 for(const place of [...sites,{name:'Bahnhof',...station},castle,lake]){
  const {building,x,z,az}=startNear(place)
  assert.equal(building.name,place.name)
  const grand=place===castle||place===lake
  assert.ok(grand?toRoad(x,z)<.01:track(x,z)<.7,place.name)
  const d=Math.hypot(x-place.x,z-place.z)
  assert.ok(d>6.9&&d<(grand?70:13.6),place.name+' '+d)
  // Looking along -sin(az), -cos(az) leads straight to the building.
  assert.ok(Math.hypot(x-Math.sin(az)*d-place.x,z-Math.cos(az)*d-place.z)<1e-6)
 }
})
test('A camera between places picks the closer building and skips blocked ground',()=>{
 assert.equal(nearestBuilding({x:8,z:14}).name,'Wirtshaus')
 assert.equal(nearestBuilding({x:-20,z:-3}).name,'Bauernhof')
 const first=startNear(sites[1]),next=startNear(sites[1],(x,z)=>Math.hypot(x-first.x,z-first.z)>1)
 assert.ok(Math.hypot(next.x-first.x,next.z-first.z)>1)
 assert.ok(track(next.x,next.z)<.7)
})

test('Ending a flight anywhere leads to a path nearby',async()=>{
 const {nearestPath}=await import('../src/starts.js'),{track}=await import('../src/map.js'),{nearCastleRoad}=await import('../src/castle-routes.js')
 for(const [x,z] of [[-80,330],[-86,270],[0,20],[150,60],[-150,200],[60,-120],[-200,480]]){
  const p=nearestPath(x,z,1)
  assert.ok(p&&(track(p.x,p.z)<.7||nearCastleRoad(p.x,p.z)),x+','+z)
  assert.ok(Number.isFinite(p.az))
 }
 const p=nearestPath(-104,310,0)
 assert.ok(Math.hypot(p.x+104,p.z-310)<4)
})
