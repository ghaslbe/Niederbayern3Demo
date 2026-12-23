import * as T from 'three'
import {doorLeaf,scene,C,V,PI,TAU,r,rand,pick,abs,sin,cos,hypot,smooth,noise,tint,texture,pixels,flush,put,ball,flat,shade,group,rod,beam,box,soft,lump,hoop,rock,metal,cyl,wood} from './core.js'
import {stream,width,height,track,sites,crossing,riverAxis,riverWidth,riverBank,waterLevel,falls,source,tributaries,brookX,brookWidth,brookLevel,brookBank} from './map.js'
import {nearCastleRoad} from './castle-routes.js'
import {boulder} from './rocks.js'
import {roof,gable,windowFrame,masonry,oak,edge,dark,brass,iron} from './house.js'
import {barrel} from './yard.js'
import {watermillDetails} from './farm-school.js'

function millHouse(){
 const {x,z}=sites[4]
 group(x,0,z,0,()=>{
  shade(0,0,5.6,4.27,.98);shade(-3,0,2.1,3.8,.84)
  box(0,2.235,0,7.23,4.56,4.93,0xecc598,rock)
  box(0,1.22,0,7.32,2.48,5,0x89796a,rock)
  for(const s of [-1,1]){
   group(0,0,s*2.52,s===1?0:PI,()=>{
    for(let i=0;i<8;i++)for(let j=0;j<8;j++){
     masonry((j-3.5)*.903,.151+i*.296,.01,.895,.286,.149)
    }
    for(const k of [-1,1]){
     box(k*3.54,2.31,.068,.23,4.63,.244,dark)
     box(k*1.14,3.54,.068,.176,2.1,.212,dark)
     beam([k*3.49,2.44,.092],[k*2.79,3.45,.092],.139,oak)
     windowFrame(k*2.2,3.44,.14,.922,1.07,false)
     windowFrame(k*2.15,1.348,.14,.84,.83,false)
    }
    windowFrame(0,3.42,.09,.83,1.18,true)
    for(const y of [2.41,4.38])beam([-3.78,y,.08],[3.78,y,.08],.23,dark)
    if(s===1){
     box(0,1.21,.203,1.87,2.421,.145,0x211410)
     for(let k of [-1,1])doorLeaf(4,k*.796,.31,()=>{
      for(let j=0;j<5;j++)box(k*(j+.5)*.16,1.2,.31,.152,2.18,.118,tint(0x39716c))
      beam([k*.748,.33,.406],[k*.098,1.99,.406],.095,0x27463e)
      for(let y of [.336,2.036])box(k*.43,y,.438,.68,.089,.059,iron,metal)
      hoop(k*.156,1.23,.447,.072,.022,brass)
     })
     soft(0,.098,.488,2.19,.233,.82,0x948b7c,rock)
    }
   })
   group(s*3.638,0,0,s*PI/2,()=>{
    for(let i=-2;i<=2;i++)box(i*1.16,3.49,0,.146,2.224,.176,dark)
    for(let y of [2.42,4.39])box(0,y,.041,5.21,.175,.176,dark)
    for(let k of [-1,1])windowFrame(k*1.71,3.44,.14,.728,.904,false)
   })
  }
  gable(7.21,2.61,4.39,1.96)
  roof(8.06,3.12,4.17,2.29,11,22,[0x73523c,0x654636,0x76513f,0x946546,0x885d42,0x976543])
  for(let i=0;i<7;i++)masonry(1.86,5.38+i*.251,-.8,.754,.246,.788)
  masonry(1.86,7.112,-.8,.953,.188,.973)
  box(1.86,7.223,-.8,.58,.033,.59,0x241d19)
  barrel(-2.87,3.49);barrel(-1.98,3.27)
  for(let i=0;i<9;i++){
   const u=1.86+i%3*.596,v=3.47+Math.floor(i/3)*.527
   lump(u,.433,v,.36,.56,.331,tint(0xe4c498),wood)
   cyl(u,.929,v,.1,.132,oak);shade(u,v,.63)
  }
  for(const k of [-1,1]){
   masonry(-3.67,.121,k*1.99,.56,.71,.81)
   box(-3.72,1.15,k*1.99,.26,1.84,.23,oak)
  }
  rod([-5.96,1.625,0],[-3.29,1.625,0],.172,iron,metal)
 })
}
function waterwheel(){
 flush()
 const start=scene.children.length
 const at=(x,d,a)=>[x,d*cos(a),d*sin(a)]
 for(let s of [-1,1]){
  const x=s*.548
  for(let i=0;i<24;i++){
   const a=TAU*i/24,b=a+TAU/24
   for(let radius of [1.61,1.874])beam(at(x,radius,a),at(x,radius,b),.158,tint(oak))
   if(i%2===0)beam([x,0,0],at(x,1.89,a),.158,edge)
   cyl(...at(x+s*.092,1.872,a),.054,.046,iron,metal,0,0,PI/2)
   if(s===1){
    box(...at(0,1.871,a),1.29,.474,.108,tint(0x795033),wood,a)
    beam(at(-.62,1.61,a),at(.62,1.61,a),.084,dark)
   }
  }
  hoop(x,0,0,1.99,.046,iron,0,PI/2)
 }
 cyl(0,0,0,.364,1.68,oak,wood,0,0,PI/2)
 cyl(0,0,0,.261,1.748,iron,metal,0,0,PI/2)
 cyl(0,0,0,.145,1.806,brass,metal,0,0,PI/2)
 flush()
 const wheel=new T.Group()
 for(const piece of scene.children.slice(start)){piece.castShadow=false;wheel.add(piece)}
 wheel.position.set(-29,1.625,19)
 scene.add(wheel)
 return wheel
}
function bridge(z){
 const x=stream(z),span=8.5
 group(x,0,z,0,()=>{
  const arc=u=>.055+.42*(1-(u/4.25)**2)
  for(let j=0;j<26;j++){
   const u=(j-12.5)*span/26
   beam([u,arc(u),-1.42],[u,arc(u),1.42],.311,tint(0xb5794c),wood,.145)
  }
  for(let s of [-1,1]){
   const v=s*1.22
   for(let i=0;i<=6;i++){
    const u=span*(i/6-.5),prev=u-span/6
    box(u,arc(u)+.476,v,.157,1.26,.158,oak)
    box(u,arc(u)+1.085,v,.183,.095,.193,iron,metal)
    if(i>0)for(let y of [-.172,.51,.963])beam([prev,arc(prev)+y,v],[u,arc(u)+y,v],y<0 ? .21 : .109,y<0?dark:edge)
    if(i===1||i===5)box(u,-.52,v,.25,1.55,.283,dark)
   }
   shade(s*3.6,0,1.27,1.9)
  }
 })
}
function timberBridge(){
 const {x,z,span}=crossing
 const arch=d=>.09+1.6*(1-(2*d/span)**2)
 group(x,0,z,0,()=>{
  for(let i=0;i<80;i++){
   const d=(i+.5)*span/80-span/2
   box(0,arch(d),d,4.46,.17,.345,tint(0xb78050),wood,Math.atan(12.8*d/span**2))
  }
  for(const s of [-1,1]){
   const u=s*1.94
   for(let j=0;j<=14;j++){
    const d=j*2-span/2,y=arch(d)
    box(u,y+.54,d,.2,1.52,.2,dark)
    box(u,y+1.31,d,.28,.11,.28,edge)
    if(j){
     for(const h of [-.24,.51,1.13])beam([u,arch(d-2)+h,d-2],[u,y+h,d],h<0?.35:.14,h<0?dark:oak)
     beam([u,arch(d-2)+.15,d-2],[u,y+1.08,d],.094,edge)
     beam([u,arch(d-2)+1.08,d-2],[u,y+.15,d],.094,edge)
    }
    if(j%2===1){
     const a=u*.81
     box(a,(y-1.6)/2,d,.42,y+1.3,.46,dark)
     beam([a,y-1.37,d],[a,arch(d-1.33)-.28,d-1.33],.28,oak)
     beam([a,y-1.37,d],[a,arch(d+1.33)-.28,d+1.33],.28,oak)
     if(s>0)box(0,y-.48,d,4.3,.26,.48,oak)
    }
   }
  }
 })
}
// Shared water surface for the main river and its mountain tributaries.
function ribbon(waves,{broad=false,start=-590,end=source,axis=stream,radius=width,levelAt=waterLevel}={}){
 const positions=[],colors=[],uv=[],indices=[]
 const across=broad?40:24,step=broad?.5:.25
 let distance=0
 for(let a=start;a<=end;a+=step){
  const level=levelAt(a)
  const half=radius(a)
  const centre=axis(a)
  distance+=Math.hypot(step,level-levelAt(a-step))
  const rapid=Math.min(1,abs(levelAt(a+.6)-levelAt(a-.6)))
  for(let j=0;j<=across;j++){
   const t=2*j/across-1,b=centre+t*(half+.36)
   const x=broad?a:b,z=broad?b:a
   const c=C(broad?0x176573:0x237377).lerp(C(0x80bfa5),smooth(abs(t)*1.44-.44))
   c.lerp(C(0xd2fbff),rapid*(.49+.51*noise(t*9,0))).multiplyScalar(.69+noise(x*1.72,z*.63)*.69)
   if(broad){
    const shadow=1-smooth((abs(x-crossing.x-1.2)-1.4)/2.3)
    c.multiplyScalar(1-.58*shadow)
   }
   const n=positions.length/3,prev=n-across-1
   const dip=!broad&&a>38?.06*smooth(-riverBank(x,z)/2):0
   positions.push(x,level-dip,z);colors.push(c.r,c.g,c.b);uv.push(j/across*(broad?5:1),distance*.172)
   if(j&&a>start){
    if(!broad)indices.push(prev-1,n,prev,prev-1,n-1,n)
    else indices.push(prev-1,prev,n,prev-1,n,n-1)
   }
  }
 }
 const geo=new T.BufferGeometry()
 for(const [name,data,size] of [['position',positions,3],['color',colors,3],['uv',uv,2]])geo.setAttribute(name,new T.Float32BufferAttribute(data,size))
 geo.setIndex(indices);geo.computeVertexNormals()
 const material=new T.MeshPhongMaterial({map:waves,vertexColors:true,shininess:47,specular:broad?0x446878:0x86b9c9})
 const surface=new T.Mesh(geo,material);surface.receiveShadow=true;scene.add(surface)
}
function water(){
 const waves=texture(pixels(256,512,(u,v)=>{
  const x=u*21,z=v*16
  const n=noise(x,z),m=noise(1.6*x+sin(z),z*2.2)
  const k=145+63*n+38*m+56*smooth((m-.67)*6)
  return [k,k+6,k+12]
 }))
 waves.wrapS=waves.wrapT=T.RepeatWrapping
 ribbon(waves,{broad:true,end:590,axis:riverAxis,radius:riverWidth,levelAt:()=>-.202})
 ribbon(waves)
 for(const b of tributaries){
  ribbon(waves,{start:b.start,end:b.end,axis:z=>brookX(b,z),radius:z=>brookWidth(b,z),levelAt:z=>brookLevel(b,z)})
 }
 const glints=new T.InstancedMesh(ball,new T.MeshBasicMaterial({color:0xc2ebe3,transparent:true,opacity:.61,depthWrite:false}),3300)
 glints.frustumCulled=false;scene.add(glints)
 const obj=new T.Object3D()
 const drops=Array.from({length:glints.count},(_,i)=>({u:r(-.84,.84),v:r(0,145),speed:r(.68,1.33),size:r(.027,.076)}))
 return t=>{
  waves.offset.y=t*.16
  drops.forEach(({u,v,speed,size},i)=>{
   const foam=i<86
   if(i>=2400){
    const b=tributaries[i%tributaries.length]
    const len=b.end-b.start-17,z=b.end-4-(v/145*len+t*speed*1.52)%len
    const a=size*smooth(.42+.61*sin(t*2+i))
    obj.position.set(brookX(b,z)+u*brookWidth(b,z),brookLevel(b,z)+.036,z)
    obj.scale.set(a,.009,a*3.2)
    obj.rotation.y=Math.atan2(brookX(b,z+.5)-brookX(b,z-.5),1)
    obj.updateMatrix();glints.setMatrixAt(i,obj.matrix)
    return
   }
   if(i>=1120){
    const x=(v/145*436+t*speed*1.8)%436-218
    const a=size*smooth(.42+.61*sin(t*2+i))
    obj.position.set(x,-.171,riverAxis(x)+u*riverWidth(x))
    obj.scale.set(a*6,.009,a)
    obj.rotation.y=-Math.atan2(riverAxis(x+.5)-riverAxis(x-.5),1)
    obj.updateMatrix();glints.setMatrixAt(i,obj.matrix)
    return
   }
   const z=foam?19.54+(t*speed+v)%2.16:72-((v+t*speed)%145)
   const x=foam?-29+u*.88:stream(z)+u*(width(z)-.31)
   const a=foam?size*(.7+sin(t*3+i)*.4):size*smooth(.42+.61*sin(t*2+i))
   obj.position.set(x,foam?-.168+abs(sin(t*4+i))*.181:-.169,z)
   obj.scale.set(a,foam?a*.61:.009,foam?a*1.28:a*3.17)
   obj.rotation.y=Math.atan2(stream(z+.5)-stream(z-.5),1)
   obj.updateMatrix();glints.setMatrixAt(i,obj.matrix)
  })
  glints.instanceMatrix.needsUpdate=true
 }
}
function cascade({z,rise,run}){
 const bottom=waterLevel(z)
 // Follow the stepped bed, with fast white streaks above the surface and
 // short ballistic arcs of spray around the plunge pool.
 const foam=new T.InstancedMesh(ball,new T.MeshBasicMaterial({transparent:true,opacity:.68,depthWrite:false}),740)
 const obj=new T.Object3D()
 const particles=Array.from({length:foam.count},(_,i)=>{
  foam.setColorAt(i,tint(i%3?0xe4fdff:0x97dbe3,.84,1.1))
  return {u:r(-.93,.93),v:rand(),speed:r(.55,.93),size:r(.045,.164),angle:r(0,TAU)}
 })
 foam.boundingSphere=new T.Sphere(V(stream(z),bottom+rise/2,z),rise)
 scene.add(foam)
 return time=>{
  particles.forEach(({u,v,speed,size,angle},i)=>{
   const t=(time*speed+v)%1
   if(i<440){
    const a=z+run*(1-t),slope=(waterLevel(a+.05)-waterLevel(a-.05))*10
    obj.position.set(stream(a)+u*width(a),waterLevel(a)+.11,a-.18-.15*sin(t*PI))
    obj.rotation.x=Math.atan2(1,slope)
    obj.scale.set(size,.21+size*10*sin(t*PI),size)
   }else{
    const d=t*3.4
    obj.position.set(stream(z)+u*3.4+cos(angle)*d,bottom+.16+t*(1-t)*size*45,z-.5-d+sin(angle)*d)
    obj.rotation.x=angle
    obj.scale.setScalar(size*(1.9-t))
   }
   obj.updateMatrix();foam.setMatrixAt(i,obj.matrix)
  })
  foam.instanceMatrix.needsUpdate=true
 }
}
function banks(){
 for(const b of tributaries)for(let i=0;i<470;i++){
  const z=r(b.start+14,b.end-2),x=brookX(b,z)+pick([-1,1])*(brookWidth(b,z)+r(-.36,.62))
  const w=r(.14,.83)
  boulder(x,height(x,z),z,w,w*r(.46,1.08),w*.74,tint(0x83827d),true)
 }
 for(let i=0;i<2570;i++){
  const broad=i<1500,s=pick([-1,1]),d=r(-.48,.78)
  const a=broad?r(-205,205):r(72,source-5)
  const x=broad?a:stream(a)+s*(width(a)+d)
  const z=broad?riverAxis(a)+s*(riverWidth(a)+d):a
  if(track(x,z)<2.5||broad&&(abs(x-stream(z))<width(z)||brookBank(x,z)<.4))continue
  // Bury boulders that would otherwise poke through the castle bridge.
  const y=height(x,z)-(nearCastleRoad(x,z)?5:0),w=r(.13,broad?.89:1.55)
  boulder(x,y,z,w,w*r(.48,1.18),w*.81,tint(pick([0x827b71,0x93938b,0x565c60])),d<.3)
  if(broad&&i%5===0)for(let k=0;k<8;k++){
   const h=r(.42,1.16)
   put(ball,flat,x+r(-.32,.32),y+.38*h,z+r(-.29,.29),.052,h*.71,.058,tint(0x9ca747),r(-.36,.36),0,r(-.46,.46))
  }
 }
}
export function river(){
 millHouse();watermillDetails();bridge(25.31);bridge(-5.1)
 for(let i=0;i<1200;i++){
  const z=r(-69,69),s=pick([-1,1])
  if(track(stream(z),z)<1.76||(s===1&&abs(z-19)<3.05))continue
  const x=stream(z)+s*(width(z)+r(-.36,.4)),y=height(x,z)
  if(i%3===0){
   for(let k=0;k<8;k++){
    const h=r(.186,.76)
    put(ball,flat,x+r(-.18,.18),y+h*.43,z+r(-.17,.17),.036,h*.69,.046,tint(0x93a044),r(-.48,.46),0,r(-.51,.49))
   }
  }else{
   const a=r(.09,.49)
   boulder(x,y,z,a,a*r(.41,.94),a*.92,tint(pick([0x969184,0x656861,0x95836a])),true)
   shade(x,z,a*1.72)
  }
 }
 const wheel=waterwheel(),flow=water()
 timberBridge();banks()
 const sprays=falls.map(cascade)
 return t=>{wheel.rotation.x=-t*.52;flow(t);for(const spray of sprays)spray(t)}
}
