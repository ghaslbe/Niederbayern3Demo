import * as T from 'three'
import {C,V,flush} from './core.js'
import {sites,station} from './map.js'
import {front,frontOf,threshold} from './walks.js'
import {plots,halt} from './foehrenau-plan.js'
import {rooms} from './rooms.js'
import {castle,lake} from './castle-routes.js'
import {daylight} from './furniture.js'
import {solids} from './solids.js'
import {sin,cos} from './math.js'

// Where each front door stands outdoors, in the same order as the rooms.
// Houses in Föhrenau share the rooms of their models in Waldweiler.
export const doorways=[
 ...sites.map((site,i)=>{const [x,z]=front(i,threshold[i]);return {name:site.name,x,z,turn:site.turn,site}}),
 {name:'Bahnhof',x:station.x,z:station.z+3.25,turn:0,site:station},
 {name:'Thronsaal',x:castle.x,z:castle.z-11.15,turn:Math.PI,site:castle},
 {name:'Spiegelsaal',x:lake.x,z:lake.z-.75,turn:0,site:lake},
 ...plots.map(p=>{const [x,z]=frontOf(p,p.kind,threshold[p.kind]);return {name:p.name,x,z,turn:p.turn,site:p,room:p.kind}}),
 {name:halt.name,x:halt.x+3.25*sin(halt.turn),z:halt.z+3.25*cos(halt.turn),turn:halt.turn,site:halt,room:7},
 {name:'Thronsaal',x:castle.x+5.89,z:castle.z+8.35,turn:0,site:castle,room:8,rear:true}
]
// True only when somebody walks towards the door, not merely past it.
export function doorAhead(x,z,dx,dz){
 return doorways.findIndex(d=>{
  const u=x-d.x,v=z-d.z,out=u*sin(d.turn)+v*cos(d.turn),side=u*cos(d.turn)-v*sin(d.turn)
  return Math.abs(side)<.7&&out>-.6&&out<.95&&dx*sin(d.turn)+dz*cos(d.turn)<-.5*Math.hypot(dx,dz)
 })
}
const built=[]
export function interior(id){
 if(built[id])return built[id]
 const scene=new T.Scene(),root=new T.Group()
 scene.background=C(0x0d0a08);scene.add(root)
 const room=rooms[id](root)
 flush(root)
 root.traverse(o=>{if(o.isMesh&&o.material.isMeshStandardMaterial)o.castShadow=o.receiveShadow=true})
 const sky=new T.HemisphereLight(0xffffff,0x7a5a40,1);scene.add(sky)
 const lamps=room.lights.map(([x,y,z,power,fire],i)=>{
  const lamp=new T.PointLight(fire?0xff7d26:0xffc27a,power,0,1.7)
  lamp.position.set(x,y,z)
  if(!i){lamp.castShadow=true;lamp.shadow.mapSize.set(1024,1024);lamp.shadow.bias=-.004;lamp.shadow.normalBias=.03;lamp.shadow.camera.near=.25;lamp.shadow.camera.far=24}
  scene.add(lamp);return {lamp,power,fire}
 })
 const world=solids(root.children,room.ground??(()=>0),()=>false)
 const day=C(0xffffff),night=C(0x8ea2d8),noon=C(0xcfe8f7),dusk=C(0x16264a)
 return built[id]={...room,scene,root,world,footing:room.ground??(()=>0),update(t,dt,light){
  daylight.color.copy(dusk).lerp(noon,light)
  sky.color.copy(night).lerp(day,light);sky.intensity=.42+.75*light
  for(const {lamp,power,fire} of lamps)lamp.intensity=power*(fire?1+.16*Math.sin(t*9)+.1*Math.sin(t*23):1.12-.3*light)
  room.tick?.(t,dt)
 }}
}
