import * as T from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
export const scene = new T.Scene()
export const V = (x,y,z)=>new T.Vector3(x,y,z), C=c=>new T.Color(c)
import {PI,TAU,sin,cos,hypot,smooth,noise,r,pick} from './math.js'
export * from './math.js'
export const tint=(c,a=.82,b=1.15)=>C(c).multiplyScalar(r(a,b))
export function canvas(w,h=w){
 const el=document.createElement('canvas');el.width=w;el.height=h
 return el.getContext('2d')
}
export function texture(ctx){
 const map=new T.CanvasTexture(ctx.canvas)
 map.colorSpace=T.SRGBColorSpace
 map.anisotropy=4
 return map
}
export function pixels(w,h,paint){
 const ctx=canvas(w,h), data=ctx.createImageData(w,h)
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  const c=paint(x/w,y/h,x,y),i=(x+y*w)*4
  data.data[i]=c[0];data.data[i+1]=c[1];data.data[i+2]=c[2];data.data[i+3]=c[3]??255
 }
 ctx.putImageData(data,0,0);return ctx
}
function grain(shingle=false,bark=false){
 let ctx=pixels(256,512,(x,y)=>{
  const u=x+.04*noise(x*5,y*4)+.007*sin(y*14+12*x)
  const n=noise(u*37,y*3),m=noise(u*106,y*15)
  let a=170+45*noise(u*8,y*3)+30*n+38*m+r(-14,14)
  if(n<.22)a-=48
  if(m<.13)a-=31
  if(bark)a-=58*smooth((.5-noise(u*16,y*6))*4)
  if(shingle)a*=.53+.47*smooth(y*1.6)
  if(x<.015||x>.986||y>.992)a*=.75
  return [a,a,a]
 })
 for(let i=0;i<38;i++){
  const x=r(1,256),y=r(-75,512)
  ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+r(-6,6),y+r(25,190));ctx.lineTo(x+r(.5,3),y);ctx.fillStyle=pick(['#38160055','#31120033','#fff7cc55']);ctx.fill()
 }
 return texture(ctx)
}
const ringMap=texture(pixels(256,256,(x,y)=>{
 const d=hypot(x-.48,y-.53)+.026*noise(8*x,8*y)
 const a=209+28*sin(d*131)+r(-10,10)-smooth((d-.41)*14)*92
 return [a+12,a,a-11]
}))
const stoneMap=texture(pixels(128,128,(x,y)=>{
 const a=140+68*noise(x*4,y*5)+40*noise(x*18,y*20)+r(-25,25);return [a,a,a]
}))
const mat=(map=null,options={})=>new T.MeshStandardMaterial({map,roughness:.93,...options})
export const wood=mat(grain()), bark=mat(grain(false,true)), tile=mat(grain(true)), rock=mat(stoneMap), cut=mat(ringMap), flat=mat()
export const metal=mat(null,{metalness:.43,roughness:.6}), lit=new T.MeshBasicMaterial()
export const cube=new T.BoxGeometry(), rounded=new RoundedBoxGeometry(1,1,1,1,.065),ball=new T.IcosahedronGeometry(1,0), pebble=new T.DodecahedronGeometry(1,0),cylinder=new T.CylinderGeometry(1,1,1,12),cone=new T.CylinderGeometry(.68,1,1,9)
export const up=V(0,1,0)
let batches=new Map(),alive=false,beings=0
// People and animals get batches of their own, so that no shot harms them.
// Every piece remembers whom it belongs to, as people answer back.
export const living=(build,kind='animal')=>(...args)=>{const saved=alive;alive=kind;beings++;build(...args);alive=saved}
const dummy=new T.Object3D()
let origin=new T.Matrix4()
export function group(x,y,z,angle,fn){
 const saved=origin
 origin=saved.clone().multiply(new T.Matrix4().makeRotationY(angle).setPosition(x,y,z))
 fn();origin=saved
}
export function put(geo,material,x,y,z,w,h,d,color,rx=0,ry=0,rz=0){
 const key=geo.id+'_'+material.id+(alive?'_'+alive:'')
 if(!batches.has(key))batches.set(key,{geo,material,items:[],alive})
 dummy.position.set(x,y,z)
 if(rx?.isQuaternion)dummy.quaternion.copy(rx)
 else dummy.rotation.set(rx,ry,rz,'YXZ')
 dummy.scale.set(w,h,d);dummy.updateMatrix()
 batches.get(key).items.push([dummy.matrix.clone().premultiply(origin),C(color),beings])
}
// Group movable parts in their own local coordinate system, independent
// of the batched walls. The panel pivots about its hinge when someone passes.
export const doors=[]
// A second house of the same kind gets door leaves of its own.
let copy=null
export function replica(index,fn){const saved=copy;copy=index;fn();copy=saved}
export const worldPoint=(x,z)=>V(x,0,z).applyMatrix4(origin)
// Height of the ground below a point of the current group, relative to it.
export function rise(u,v,height){
 const p=worldPoint(u,v)
 return Math.max(0,height(p.x,p.z)-origin.elements[13])
}
export function doorLeaf(index,hinge,depth,build){
 if(copy!==null)index=copy
 const saved=origin,staticBatch=batches
 const frame=new T.Group(),pivot=new T.Group()
 frame.applyMatrix4(saved);scene.add(frame)
 pivot.position.set(hinge,0,depth);frame.add(pivot)
 origin=new T.Matrix4().makeTranslation(-hinge,0,-depth)
 batches=new Map()
 build();flush(pivot)
 doors[index]??=[]
 doors[index].push({pivot,direction:Math.sign(hinge)})
 origin=saved;batches=staticBatch
}
export function flush(parent=scene){
 for(const {geo,material,items,alive} of batches.values()){
  const mesh=new T.InstancedMesh(geo,material,items.length)
  mesh.userData.living=alive
  if(alive==='person')mesh.userData.who=items.map(item=>item[2])
  items.forEach(([matrix,color],i)=>{mesh.setMatrixAt(i,matrix);mesh.setColorAt(i,color)})
  mesh.castShadow=parent===scene&&material!==lit;mesh.receiveShadow=true;parent.add(mesh)
 }
 batches.clear()
}
export const box=(x,y,z,w,h,d,c,m=wood,rx=0,ry=0,rz=0,g=cube)=>put(g,m,x,y,z,w,h,d,c,rx,ry,rz)
export const soft=(x,y,z,w,h,d,c,m=wood,rx=0,ry=0,rz=0)=>box(x,y,z,w,h,d,c,m,rx,ry,rz,rounded)
export const cyl=(x,y,z,r,h,c,m=wood,rx=0,ry=0,rz=0)=>put(cylinder,m,x,y,z,r,h,r,c,rx,ry,rz)
export const lump=(x,y,z,w,h,d,c,m=rock)=>put(pebble,m,x,y,z,w,h,d,c,r(-.25,.25),r(0,TAU),r(-.25,.25))
export function span(a,b,w,color,m=wood,geo=cube,d=w){
 const A=V(...a),B=V(...b),dir=B.clone().sub(A),len=dir.length(),mid=A.lerp(B,.5)
 put(geo,m,mid.x,mid.y,mid.z,w,len,d,color,new T.Quaternion().setFromUnitVectors(up,dir.normalize()))
}
export const beam=(a,b,w,c,m=wood,d=w)=>span(a,b,w,c,m,cube,d)
export const rod=(a,b,w,c,m=wood)=>span(a,b,w,c,m,cylinder)
export function hoop(x,y,z,r,t,c,rx=0,ry=0,rz=0,m=metal){
 let id=(t/r).toFixed(3)
 if(!hoops[id])hoops[id]=new T.TorusGeometry(1,t/r,6,24)
 put(hoops[id],m,x,y,z,r,r,r,c,rx,ry,rz)
}
const hoops={}
export function log(a,b,radius,color=0x5c3827){
 rod(a,b,radius,tint(color),bark)
 const delta=V(...b).sub(V(...a)).normalize()
 for(const [p,s] of [[a,-1],[b,1]]){
  const pos=V(...p).addScaledVector(delta,s*.006)
  cyl(pos.x,pos.y,pos.z,radius*.875,.024,tint(0xf4b969),cut,new T.Quaternion().setFromUnitVectors(up,delta))
 }
}
export const terrainSize=172
let shadows=canvas(3072)
const density=3072/terrainSize
shadows.translate(1536,1536);shadows.scale(density,density)
export function shade(x,z,w,d=w,alpha=.72){
 const p=worldPoint(x,z),v=V(1,0,0).transformDirection(origin)
 shadows.save();shadows.translate(p.x,p.z);shadows.rotate(Math.atan2(v.z,v.x));shadows.scale(w,d)
 const grad=shadows.createRadialGradient(0,0,.03,0,0,1)
 grad.addColorStop(0,'rgba(24,12,8,'+alpha+')');grad.addColorStop(.52,'rgba(24,12,8,'+alpha*.52+')');grad.addColorStop(1,'rgba(24,12,8,0)')
 shadows.fillStyle=grad;shadows.fillRect(-1,-1,2,2);shadows.restore()
}
// Paint the contact shadows of everything built meanwhile on another ground.
export function shadeOnto(ctx,fn){const saved=shadows;shadows=ctx;fn();shadows=saved}
export function applyShadows(ctx){ctx.drawImage(shadows.canvas,0,0,ctx.canvas.width,ctx.canvas.height)}
