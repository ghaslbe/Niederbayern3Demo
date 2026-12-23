import * as T from 'three'
import {scene,PI,TAU,r,abs,sin,cos,tint,canvas,texture,flush,group,box,soft,cyl,beam,rod,hoop,lump,shade,metal,rock,wood,lit} from './core.js'
import {station,railHeight,railZ,stream} from './map.js'
import {brass,iron,oak,dark,edge,roof,gable,windowFrame} from './house.js'
import {service} from './timetable.js'
import {engineDetails,tenderDetails,coachDetails} from './train-details.js'

const black=0x202126,red=0xb32c20,green=0x164537,ivory=0xffdf9a
function track(){
 const bridge=stream(railZ(0))
 for(let i=-720;i<720;i++){
  const x=i*.5,z=railZ(x),y=railHeight(x)
  const angle=-Math.atan(railZ(x+.5)-railZ(x-.5))
  const span=.5/cos(angle)+.007
  group(x,y,z,angle,()=>{
   if(abs(x-bridge)>4.4){
    box(0,.01,0,span,.17,2.95,tint(0x706a60),rock)
    if(abs(x)<90)shade(0,0,.92,2.4,.51)
   }
   box(0,.126,0,.25,.146,2.53,tint(dark))
   for(const s of [-1,1]){
    box(0,.228,s*.73,span,.14,.12,0x726963,metal)
    if(abs(x)<70)box(0,.2,s*.73,.18,.07,.39,iron,metal)
   }
  })
 }
 group(bridge,0,-40,0,()=>{
  for(const s of [-1,1]){
   const z=s*1.22
   box(0,-.07,z,10,.37,.31,dark)
   for(let j=-4;j<=4;j+=2){
    box(j,.32,z,.15,1.14,.15,oak)
    if(j>-4)beam([j-2,.01,z],[j,.86,z],.15,edge)
    if(j!==0)box(j,-.57,z,.36,1.27,.39,dark)
   }
   box(0,.9,z,8.48,.15,.17,oak)
   box(s*4,-.37,0,1.42,.84,3.4,0x827a6a,rock)
  }
 })
 // Planked level crossing on the north lane.
 for(let i=-4;i<=4;i++)box(-16.5,.216,railZ(-16.5)+i*.32,4,.136,.3,tint(oak))
}
export function stationHouse(){
  shade(0,0,9,5,.9)
  box(0,.18,-4.13,29,.46,4.27,0x96897b,rock)
  for(let i=-29;i<=29;i++)box(i*.49,.43,-6.04,.47,.12,.43,tint(0xe4c69e),rock)
  box(0,2.22,0,8.8,4.56,4.6,0xf1cd92,rock)
  box(0,.41,0,8.94,.97,4.7,0x89765d,rock)
  for(const s of [-1,1])group(0,0,0,s===1?0:PI,()=>{
   for(const x of [-4.25,-1.25,1.25,4.25])box(x,2.59,2.34,.19,3.76,.18,dark)
   for(const h of [2.91,4.42])box(0,h,2.38,9.23,.17,.22,oak)
   for(const x of [-2.75,2.75]){
    windowFrame(x,1.8,2.34,1.16,1.21,true)
    windowFrame(x,3.69,2.34,1.16,.83,false)
   }
   box(0,1.49,2.38,1.62,2.59,.18,dark)
   for(const k of [-1,1]){
    box(k*.355,1.48,2.51,.68,2.38,.13,green)
    box(k*.355,1.91,2.59,.51,.86,.06,0xffbd63,lit)
    box(k*.113,1.27,2.66,.08,.28,.09,brass,metal)
   }
   if(s===1)box(0,.125,2.84,2,.29,.88,0xb6a58f,rock)
   group(4.44,0,0,PI/2,()=>{
    for(const x of [-1.12,1.12])windowFrame(x,1.89,0,.83,1.24,false)
   })
  })
  gable(8.81,2.31,4.44,1.88)
  roof(9.69,2.91,4.34,2.08,10,26)
  box(2.94,5.98,.61,.8,2.04,.76,0x964527,rock)
  box(2.94,7.02,.61,.96,.2,.9,0x633427,rock)
  for(const x of [-5.7,-2.05,2.05,5.7]){
   box(x,1.65,-4.58,.16,2.78,.16,green)
   for(const s of [-1,1])beam([x,2.26,-4.58],[x+s*.91,3,-4.58],.11,green)
  }
  box(0,3,-4.58,12.41,.16,.22,green)
  for(let j=-20;j<=20;j++)box(j*.305,3.13,-3.69,.303,.14,2.96,tint(0x3c504b),metal,-.1)
  for(const x of [-8,8]){
   box(x,.88,-3.87,2.7,.15,.68,oak)
   box(x,1.23,-3.56,2.7,.52,.11,edge)
   for(const s of [-1,1])box(x+s,.64,-3.84,.17,.62,.49,iron,metal)
  }
  for(const x of [-12,12]){
   cyl(x,1.93,-5,.084,3.08,iron,metal)
   box(x,3.45,-5,.38,.56,.38,ivory,lit)
   box(x,3.79,-5,.53,.14,.53,iron,metal)
  }
}
export function nameBoard(name,{x,z,y=0,turn=0}){
 const sign=canvas(768,128)
 sign.fillStyle='#153535';sign.fillRect(0,0,768,128)
 sign.strokeStyle='#ffdfa3';sign.lineWidth=6;sign.strokeRect(6,6,756,116)
 sign.fillStyle='#ffefc7';sign.textAlign='center';sign.font='bold 86px Georgia'
 sign.fillText(name,384,94)
 const board=new T.Mesh(new T.PlaneGeometry(5.36,.89),new T.MeshBasicMaterial({map:texture(sign)}))
 board.rotation.y=turn+PI;board.position.set(x-2.57*sin(turn),y+3.72,z-2.57*cos(turn));scene.add(board)
}
function locomotive(){
 box(0,1.18,0,7.46,.37,2.21,black,metal)
 for(const s of [-1,1]){
  box(s*3.69,1.06,0,.24,.46,2.32,red,metal)
  for(const k of [-1,1])cyl(s*3.9,1,k*.76,.174,.35,black,metal,0,0,PI/2)
  box(.28,1.39,s*1.04,6.37,.11,.21,brass,metal)
  cyl(2.47,.96,s*.99,.254,1.08,black,metal,0,0,PI/2)
  rod([-1.58,2.25,s*.88],[3.29,2.25,s*.88],.043,brass,metal)
 }
 cyl(.87,2.11,0,.902,5.15,black,metal,0,0,PI/2)
 for(let i=0;i<6;i++)hoop(-1.46+i*.94,2.11,0,.908,.042,i===5?brass:0x555258,0,PI/2)
 cyl(3.49,2.11,0,.73,.11,iron,metal,0,0,PI/2)
 cyl(3.56,2.11,0,.22,.11,brass,metal,0,0,PI/2)
 cyl(3.23,3.02,0,.22,.35,brass,metal,0,0,PI/2)
 cyl(3.422,3.02,0,.179,.04,ivory,lit,0,0,PI/2)
 cyl(2.45,3.32,0,.31,1.04,black,metal)
 cyl(2.45,3.87,0,.44,.25,iron,metal)
 cyl(2.45,3.99,0,.46,.085,brass,metal)
 cyl(2.45,4.04,0,.33,.02,0x101010,metal)
 for(const x of [-.89,.57]){
  cyl(x,3,0,.34,.63,green,metal)
  cyl(x,3.31,0,.36,.078,brass,metal)
 }
 box(-2.56,1.92,0,2.06,1.2,2.32,green,metal)
 box(-2.56,2.94,0,1.93,1.06,2.03,0x281e17)
 for(const s of [-1,1]){
  for(const x of [-3.48,-2.58,-1.64])box(x,2.96,s*1.08,.14,1.22,.16,green,metal)
  box(-2.55,2.44,s*1.16,2.12,.084,.084,brass,metal)
  box(-2.55,1.96,s*1.178,.8,.42,.048,brass,metal)
  box(-2.55,1.96,s*1.21,.68,.31,.05,red,metal)
 }
 soft(-2.54,3.62,0,2.54,.26,2.74,black,metal)
 engineDetails()
}
function tender(){
 box(0,1.07,0,3.68,.37,2.15,red,metal)
 box(0,1.76,0,3.68,1.34,2.23,green,metal)
 box(0,2.42,0,3.76,.084,2.32,brass,metal)
 box(0,2.47,0,3.59,.05,2.17,black,metal)
 for(let i=0;i<98;i++)lump(r(-1.64,1.64),r(2.46,2.69),r(-.91,.91),.22,.19,.23,tint(0x262528))
 tenderDetails()
}
function coach(color,number){
 box(0,1.09,0,8.13,.37,2.36,black,metal)
 box(0,2.29,0,7.66,2.19,2.32,color)
 for(const s of [-1,1]){
  box(0,2.67,s*1.17,7.65,1.2,.085,0xe6bf7c)
  for(const h of [1.46,2.04,3.26])box(0,h,s*1.21,7.72,.068,.075,brass,metal)
  for(let j=-3;j<=3;j++){
   const x=j*1.04
   box(x,2.66,s*1.226,.88,1,.095,dark)
   box(x,2.66,s*1.283,.72,.84,.034,j%3?0xffbe61:0xffdd97,lit)
   box(x,2.84,s*1.315,.73,.063,.029,oak)
  }
  box(3.85*s,2.18,0,.07,1.93,.89,dark)
 }
 soft(0,3.46,0,8.15,.28,2.81,0x38383b,metal)
 soft(0,3.65,0,7.55,.19,1.67,0x525358,metal)
 for(const x of [-2,0,2])cyl(x,3.78,0,.17,.18,black,metal)
 coachDetails(color,number)
}
function vehicle(build,axles,radius){
 const root=new T.Group()
 build()
 box(-.04,.93,0,abs(axles[0])*2+3.1,.14,.16,black,metal)
 flush(root)
 const wheels=axles.map(x=>{
  const axle=new T.Group()
  for(const s of [-1,1]){
   cyl(0,0,s*.74,radius,.17,black,metal,PI/2)
   hoop(0,0,s*.846,radius*.92,.058,0x87858a)
   for(let j=0;j<5;j++)box(0,0,s*.866,radius*1.78,.084,.071,red,metal,0,0,j*PI/5)
   cyl(0,0,s*.918,.138,.107,brass,metal,PI/2)
  }
  flush(axle);root.add(axle);axle.position.set(x,radius,0)
  return axle
 })
 const crank=new T.Group()
 if(build===locomotive){
  for(const s of [-1,1])box(-.12,0,s*1.036,4.46,.117,.102,0xcac1a1,metal)
  flush(crank);root.add(crank)
 }
 scene.add(root)
 return {root,place(x,d){
  const slope=Math.atan2(railZ(x+1)-railZ(x-1),2)
  root.position.set(x,railHeight(x)+.3,railZ(x))
  root.rotation.set(0,-slope,Math.atan2(railHeight(x+1)-railHeight(x-1),2),'YXZ')
  const angle=-d/radius
  for(const w of wheels)w.rotation.z=angle
  crank.position.set(.31*cos(angle),radius+.31*sin(angle),0)
 }}
}
export function railway(sprite){
 track();group(station.x,0,station.z,0,stationHouse);nameBoard('WALDWEILER',station);flush()
 const fleet=[
  vehicle(locomotive,[-2.2,-.8,.6,2],.685),
  vehicle(tender,[-1.16,1.16],.48),
  vehicle(()=>coach(0x224d42,2),[-2.92,-1.89,1.89,2.92],.48),
  vehicle(()=>coach(0x742f26,1),[-2.92,-1.89,1.89,2.92],.48)
 ]
 const steam=Array.from({length:44},()=>sprite(0,0,0,1,0xe3ded3,.6))
 let seconds=0
 return dt=>{
  seconds+=dt
  const train=service(seconds)
  let x=train.x
  fleet.forEach(({root,place},i)=>{
   root.visible=train.visible
   if(!train.visible)return
   if(i){
    const gap=[0,5.98,6.42,8.42][i]
    const slope=railZ(x)-railZ(x-gap)
    x-=gap/Math.hypot(1,slope/gap)
   }
   place(x,train.x)
  })
  steam.forEach((s,i)=>{
   s.visible=train.visible
   if(!train.visible)return
   const age=(seconds*.29+i/steam.length)%1
   const past=service(Math.max(0,seconds-age*3.45))
   if(!past.visible){s.visible=false;return}
   const {x,y,z}=past
   s.position.set(x+2.42+age*age*2.7,y+4.32+age*5.2,z+railZ(x+2.42)-railZ(x)+age*sin(i*7+seconds)*.66)
   s.scale.setScalar(.81+age*4.84)
   s.material.opacity=(.54+train.speed*.028)*(1-age)**1.35
  })
  return train
 }
}
