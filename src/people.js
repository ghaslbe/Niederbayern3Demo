import * as T from 'three'
import {scene,doors,rounded,canvas,texture,PI,TAU,sin,cos,smooth,clamp} from './core.js'
import {sites} from './map.js'
import {groundAt,isStone,traffic,neighbours} from './walks.js'

const oval=new T.IcosahedronGeometry(1,1)
const drum=new T.CylinderGeometry(1,1,1,12)
const taper=new T.CylinderGeometry(.76,1,1,12)
const colors=new Map()
function joint(parent,x=0,y=0,z=0){
 const node=new T.Group()
 node.position.set(x,y,z);parent.add(node)
 return node
}
function part(parent,shape,color,x,y,z,w,h,d){
 if(!colors.has(color))colors.set(color,new T.MeshStandardMaterial({color,roughness:.92}))
 const mesh=new T.Mesh(shape,colors.get(color))
 mesh.position.set(x,y,z);mesh.scale.set(w,h,d)
 mesh.receiveShadow=true;parent.add(mesh);return mesh
}
const round=(node,...args)=>part(node,oval,...args)
const box=(node,...args)=>part(node,rounded,...args)
const band=(node,...args)=>part(node,drum,...args)
const leather=0x4d3023,flax=0xffe6bf,gold=0xffbc47
const wardrobe=[
 {vest:0x326558,trim:0xc54827,hat:0x354f37,hair:0x64351d,skin:0xe9a36c,scale:1.04},
 {vest:0x235786,trim:0xb62f32,hat:0xc53b2b,hair:0x8e491c,skin:0xf5b584,scale:.951},
 {vest:0x954324,trim:0xf1ad32,hat:0x24516a,hair:0x422718,skin:0xc98858,scale:1},
 {vest:0x9b3024,trim:0xe79535,hat:0x314d37,hair:0x532c17,skin:0xe19b61,scale:1},
 {vest:0x557886,trim:0xb94721,hat:0xe5ca99,hair:0x80552f,skin:0xf1ba87,scale:1},
 {vest:0x5e7339,trim:0x8e3023,hat:0x92603b,hair:0x55391c,skin:0xd5996f,scale:1},
 {vest:0x693459,trim:0xeb852d,hat:0xa46028,hair:0x67412a,skin:0xe9a76b,scale:1}
]
const names=['Sepp','Leni','Franz','Xaver','Alois','Toni','Jakob']

function villager(index,shadowMap,name=names[index]){
 const {vest,trim,hat,hair,skin,scale}=wardrobe[index]
 const woman=index===1,root=joint(scene),body=joint(root),chest=joint(body,0,.81),head=joint(chest,0,.714)
 body.scale.setScalar(scale)
 root.visible=false
 const shade=new T.Mesh(new T.PlaneGeometry(1.09,.86),new T.MeshBasicMaterial({map:shadowMap,transparent:true,opacity:.71,depthWrite:false,color:0x231609}))
 shade.rotation.x=-PI/2;shade.position.y=.018;root.add(shade)
 // Linen shirt, fitted waistcoat, brass buckle and cross-body satchel.
 round(chest,vest,0,.278,0,.256,.336,.17)
 band(chest,vest,0,.139,0,.228,.255,.165)
 round(chest,flax,0,.512,0,.179,.093,.135)
 band(chest,leather,0,.098,0,.246,.083,.176)
 box(chest,gold,0,.098,.179,.107,.068,.024)
 box(chest,leather,0,.098,.195,.057,.032,.01)
 round(chest,trim,0,.524,.014,.194,.058,.167)
 box(chest,trim,.038,.45,.149,.081,.166,.035).rotation.z=.26
 for(let i=0;i<3;i++)round(chest,gold,0,.207+i*.071,.173,.018,.018,.013)
 if(woman){
  part(chest,taper,trim,0,-.183,0,.321,.516,.268)
  band(chest,flax,0,-.416,0,.325,.043,.272)
  box(chest,flax,0,-.148,.237,.342,.425,.045).rotation.x=-.19
 }else if(index>=3&&index<=5){
  box(chest,index===3?0x643a24:flax,0,.074,.168,.34,.61,.056).rotation.x=.095
  for(const s of [-1,1])box(chest,leather,s*.135,.419,.126,.041,.218,.048)
 }else{
  box(chest,leather,0,.316,.145,.066,.671,.047).rotation.z=-.706
  box(chest,0x966037,-.09,.271,-.188,.387,.425,.225)
  box(chest,0x734423,-.09,.39,-.305,.399,.153,.061)
  box(chest,gold,-.09,.32,-.341,.069,.069,.018)
 }
 // Face with nose, ears and separate lock of hair under the hat.
 round(head,skin,0,0,0,.215,.228,.204)
 round(head,hair,0,.068,-.052,.226,.206,.192)
 round(head,skin,0,-.037,.196,.048,.045,.045)
 for(let s of [-1,1]){
  round(head,skin,s*.205,-.031,0,.043,.061,.041)
  round(head,0x2d1d19,s*.085,.011,.185,.021,.029,.016)
  round(head,hair,s*.174,.06,.071,.049,.119,.086)
  if(woman)for(let k=0;k<4;k++)round(head,k===3?trim:hair,s*(.168+.012*k),-.087-.079*k,-.121,.056,.075,.052)
 }
 if(!woman){
  round(head,hair,0,-.141,.053,.182,.129,.135)
  for(const s of [-1,1])round(head,hair,s*.05,-.077,.183,.068,.032,.043).rotation.z=-s*.23
  const cap=joint(head,0,.135,0)
  cap.rotation.z=index===0 ? .077 : -.064
  band(cap,hat,0,0,0,.319,.048,.302)
  part(cap,taper,hat,0,.087,0,.233,.167,.228)
  band(cap,leather,0,.047,0,.229,.052,.23)
  round(cap,index===0?flax:trim,.185,.165,.052,.039,.159,.059).rotation.z=-.39
 }else{
  round(head,hat,0,.122,-.031,.247,.155,.237)
  round(head,hat,0,.044,-.218,.108,.089,.111)
  band(head,flax,0,.145,0,.239,.032,.233)
 }
 const limbs=[]
 for(let side of [-1,1]){
  const arm=joint(chest,side*.243,.445,0)
  round(arm,flax,0,-.085,0,.112,.166,.119)
  band(arm,flax,0,-.212,0,.091,.171,.098)
  const elbow=joint(arm,0,-.27,0)
  band(elbow,skin,0,-.116,0,.068,.237,.073)
  round(elbow,skin,0,-.256,.008,.077,.089,.083)
  const thigh=joint(body,side*.117,.81,0),shin=joint(thigh,0,-.41,0),boot=joint(shin,0,-.387,0)
  band(thigh,woman?0x70342a:0x554331,0,-.18,0,.109,.42,.122)
  round(thigh,leather,0,-.389,0,.111,.117,.116)
  band(shin,flax,0,-.151,0,.093,.303,.096)
  band(shin,leather,0,-.302,0,.107,.222,.111)
  band(shin,0x74513b,0,-.208,0,.119,.05,.118)
  round(boot,leather,0,-.028,.051,.114,.101,.172)
  box(boot,0x311f18,0,-.092,.056,.202,.048,.277)
  limbs.push({side,arm,elbow,thigh,shin,boot})
 }
 // Solve both arm segments to keep the hands on moving tools.
 const down=new T.Vector3(0,-1,0)
 function reach(target){
  const inv=chest.quaternion.clone().invert()
  for(const {arm,elbow,side} of limbs){
   const delta=target(side).sub(chest.position).applyQuaternion(inv).sub(arm.position)
   const length=Math.min(.525,delta.length()),dir=delta.normalize()
   const along=(length*length+.27**2-.256**2)/(2*length)
   const bend=new T.Vector3(side*.61,-1,-.38)
   bend.addScaledVector(dir,-bend.dot(dir)).normalize()
   const upper=bend.multiplyScalar(Math.sqrt(.27**2-along**2)).addScaledVector(dir,along)
   const lower=dir.multiplyScalar(length).sub(upper).normalize()
   arm.quaternion.setFromUnitVectors(down,upper.normalize())
   elbow.quaternion.setFromUnitVectors(down,lower.applyQuaternion(arm.quaternion.clone().invert()))
  }
 }
 function stance(bend,lean,look){
  chest.position.y=.813-bend
  chest.rotation.x=lean;head.rotation.x=.19-.53*lean;head.rotation.y=look
  for(const {side,thigh,shin,boot} of limbs){
   thigh.position.set(side*.167,chest.position.y,0)
   const knee=Math.acos(((chest.position.y-.124)**2-.41**2-.387**2)/(2*.41*.387))
   thigh.rotation.x=-knee*.48;shin.rotation.x=knee;boot.rotation.x=-knee*.52
  }
 }
 return {root,body,chest,reach,stance,name,pose(trip,time,playStep){
  const {d,length,at}=trip,p=at(d),forward=at(d+.29).sub(at(d-.26)).normalize()
  const yaw=Math.atan2(forward.x,forward.z)
  const stride=.598*scale,steps=d/stride
  const phase=steps*PI
  const y=groundAt(p.x,p.z)
  root.position.set(p.x,y,p.z);root.rotation.y=yaw
  const lift=.034*sin(phase)**2
  chest.position.y=.812+lift
  chest.position.x=.027*cos(phase)
  chest.rotation.set(.071+.015*cos(phase*2),-.105*cos(phase),.041*cos(phase))
  const ahead=at(d+1.93).sub(p).normalize()
  head.rotation.y=.36*(ahead.x*forward.z-ahead.z*forward.x)+.141*sin(time*1.72+index)+.066*cos(phase)
  head.rotation.x=-.05+.054*sin(time*.89)+.018*cos(phase*2)
  head.rotation.z=-chest.rotation.z*.7
  // Each leg has one planted half-cycle. During swing the boot moves
  // between the two planted positions, clearing steps and bending the knee.
  for(const {side,arm,elbow,thigh,shin,boot} of limbs){
   const f=(steps+(side<0?1:0))%2,swing=clamp(f-1)
   const ankleD=d+stride*(.5-f+2*smooth(swing))
   const foot=at(ankleD)
   const h=(groundAt(foot.x,foot.z)-y)/scale+.116+.143*sin(PI*swing)
   const dz=(ankleD-d)/scale,dy=.812+lift-h
   const knee=Math.acos(Math.max(-1,Math.min(1,(dy*dy+dz*dz-.41**2-.387**2)/(2*.41*.387))))
   const hip=-Math.atan2(dz,dy)-Math.atan2(.387*sin(knee),.41+.387*cos(knee))
   thigh.position.y=.812+lift
   thigh.rotation.x=hip;shin.rotation.x=knee
   boot.rotation.x=-hip-knee+.21*sin(TAU*swing)
   arm.rotation.x=side*.47*cos(phase)+.055
   arm.rotation.z=side*(.14+.038*sin(phase))
   elbow.rotation.x=-.31+.105*side*cos(phase)
  }
  const beat=Math.floor(steps)
  if(beat!==trip.lastFoot){
   trip.lastFoot=beat
   if(d>.58&&length-d>.53)playStep(p.x,p.z,isStone(p.x,p.z),index%3)
  }
 }}
}
function woodcutter(actor,chop){
 const {root,stance,reach}=actor
 root.visible=true
 root.position.set(3.76,0,3.8);root.rotation.y=Math.atan2(-.84,.52)
 const axe=joint(root)
 axe.name='Axt'
 box(axe,0xa26531,0,0,.192,.066,.071,.876)
 box(axe,leather,0,0,-.139,.073,.079,.173)
 box(axe,0x434448,0,-.018,.565,.128,.213,.183)
 box(axe,0x73787b,0,-.139,.574,.082,.135,.257)
 box(axe,0xd3d1bf,0,-.211,.574,.046,.048,.274)
 const billet=joint(root,0,.994,.985)
 band(billet,0x714225,0,0,0,.112,.699,.112).rotation.z=PI/2
 for(const s of [-1,1])band(billet,0xe6b574,s*.351,0,0,.099,.009,.099).rotation.z=PI/2
 const chips=Array.from({length:9},(_,i)=>box(root,i%2?0xe5b265:0xffd69a,0,0,0,.035,.025,.085))
 let cycle=0,blows=0,wait=0,age=2
 actor.work=(dt,t,day)=>{
  age+=dt
  if(wait>0)wait-=dt
  else if(day>.3||cycle>0){
   const old=cycle
   cycle+=dt
   if(old<1.17&&cycle>=1.17){
    age=0;chop()
   }
   if(cycle>=1.52){
    cycle=0;blows++
    wait=blows%4===0?3+Math.random()*5:Math.random()*.58
   }
  }
  const up=smooth(cycle/.89)-smooth((cycle-.89)/.28)
  const rest=smooth((wait-.1)/1.1)
  stance(.044*(1-up),.24-.35*up,.07*sin(2*t)+rest*.54*sin(t))
  axe.position.set(0,1.173+.49*up,.394-.104*up)
  axe.rotation.x=-.19-1.62*up
  reach(side=>new T.Vector3(0,0,side*.075).applyQuaternion(axe.quaternion).add(axe.position))
  chips.forEach((c,i)=>{
   const y=1.09+(1.46+i*.18)*age-4.9*age*age
   c.visible=y>.05
   if(c.visible){
    c.position.set((i%2?1:-1)*age*(.81+.14*i),y,.97+age*(.1+sin(i*4)))
    c.rotation.set(i,age*9,i+age*7)
   }
  })
 }
}
function miller(actor,id){
 const {root,body,stance,reach}=actor,{x,z,turn}=sites[id]
 const u=id===4?2.16:2.63,v=id===4?5.47:3.98
 root.position.set(x+u*cos(turn)+v*sin(turn),0,z-u*sin(turn)+v*cos(turn))
 root.rotation.y=turn-PI*.68;root.visible=true
 const bag=joint(body)
 round(bag,0xe3be84,0,0,0,.236,.296,.211)
 band(bag,leather,0,.246,0,.081,.047,.074)
 part(bag,taper,0xf6d398,0,.307,0,.092,.098,.084).rotation.z=PI
 for(const s of [-1,1]){
  const rack=joint(root,.59*sin(s*.87),0,.59*cos(.87))
  rack.rotation.y=s*.87
  for(let k=-1;k<=1;k++)box(rack,0xb67a41,k*.185,.28,0,.175,.064,.53)
  for(const k of [-1,1])box(rack,0x72442b,0,.132,k*.172,.48,.265,.105)
 }
 let elapsed=0,side=id===4?1:-1,pause=id===4?0:1.75
 actor.work=(dt,t,day)=>{
  if(pause>0)pause-=dt
  else if(day>.3||elapsed>0)elapsed+=dt
  if(elapsed>4.2){side*=-1;elapsed=0;pause=1+Math.random()*3.5}
  const turn=smooth((elapsed-1.41)/1.38)
  const lift=smooth((elapsed-.69)/.87)-smooth((elapsed-2.64)/.87)
  const grip=smooth(elapsed/.69)-smooth((elapsed-3.51)/.69)
  const squat=grip-lift
  body.rotation.y=side*.87*(1-2*turn)
  stance(.217*squat,.094+.495*squat,.21*sin(t)*(.99-grip)-side*lift*.19)
  bag.position.set(0,.587+.437*lift,.59-.183*lift)
  reach(s=>new T.Vector3(s*.207,.78+(bag.position.y-.78)*grip,.151+(bag.position.z-.151)*grip))
 }
}
function handcart(actor,shadow){
 const {root,reach,chest}=actor
 const cart=joint(root),wheels=[]
 const timber=0x9c5e33,rim=0x403734
 const shade=new T.Mesh(new T.PlaneGeometry(1.86,2.1),new T.MeshBasicMaterial({map:shadow,transparent:true,opacity:.73,depthWrite:false,color:0x301c09}))
 shade.rotation.x=-PI/2;shade.position.y=.024;cart.add(shade)
 const hoop=new T.TorusGeometry(.374,.045,7,24)
 const tyre=new T.TorusGeometry(.415,.018,6,24)
 for(const s of [-1,1]){
  const wheel=joint(cart,s*.568,.432,0)
  wheels.push(wheel)
  for(const geo of [hoop,tyre])part(wheel,geo,geo===hoop?timber:rim,0,0,0,1,1,1).rotation.y=PI/2
  for(let i=0;i<5;i++)box(wheel,timber,0,0,0,.048,.732,.043).rotation.x=i*PI/5
  band(wheel,rim,0,0,0,.087,.182,.087).rotation.z=PI/2
  round(wheel,gold,s*.095,0,0,.027,.043,.043)
  box(cart,timber,s*.325,.701,.65,.061,.077,2.13).rotation.x=-.088
  for(let j=0;j<3;j++){
   box(cart,j%2?0xa46231:0xb67c48,s*.456,.75+j*.132,0,.055,.121,1.33)
   box(cart,timber,0,.75+j*.132,s*.643,.89,.121,.052)
  }
  for(const k of [-1,1]){
   box(cart,leather,s*.469,.853,k*.572,.074,.578,.085)
   box(cart,rim,s*.469,1.131,k*.572,.083,.073,.094)
  }
 }
 box(cart,rim,0,.432,0,1.18,.086,.086)
 box(cart,timber,0,.619,0,.93,.112,1.37)
 // Tied bundles and a rolled blanket.
 for(const s of [-1,1]){
  round(cart,s===1?0xe7bb78:0xc2985b,s*.194,.983,-.28,.232,.365,.309)
  band(cart,leather,s*.194,1.286,-.28,.085,.044,.086)
  round(cart,0xe7c38d,s*.194,1.35,-.28,.098,.067,.095)
 }
 box(cart,0x793f2c,0,.903,.284,.786,.424,.537)
 band(cart,0x407972,0,1.244,.284,.159,.875,.159).rotation.z=PI/2
 for(const s of [-1,1])band(cart,leather,s*.289,1.244,.284,.169,.054,.169).rotation.z=PI/2
 actor.cart=cart
 actor.pull=trip=>{
  const axle=trip.at(trip.d-1.58),p=root.position
  const steer=Math.atan2(p.x-axle.x,p.z-axle.z)-root.rotation.y
  const rise=groundAt(axle.x,axle.z)-p.y
  cart.position.set(-1.58*sin(steer),rise,-1.58*cos(steer))
  cart.rotation.set(Math.atan2(rise,1.58),steer,0,'YXZ')
  wheels.forEach(w=>w.rotation.x=trip.d/.432)
  chest.rotation.x+=.145
  reach(s=>new T.Vector3(s*.325,.78,1.50).applyQuaternion(cart.quaternion).add(cart.position))
 }
}
export function residents(playStep,chop=()=>{}){
 const ctx=canvas(64),fade=ctx.createRadialGradient(32,32,1,32,32,32)
 fade.addColorStop(0,'#fff');fade.addColorStop(.51,'#ffffff8a');fade.addColorStop(1,'#ffffff00')
 ctx.fillStyle=fade;ctx.fillRect(0,0,64,64)
 const shadow=texture(ctx),simulation=traffic()
 const walkers=simulation.people.map((_,i)=>villager(i,shadow))
 const traveller=villager(6,shadow)
 handcart(traveller,shadow)
 const workers=[3,4,5].map(i=>villager(i,shadow))
 woodcutter(workers[0],chop);miller(workers[1],4);miller(workers[2],2)
 // Three more people live in Föhrenau.
 const locals=neighbours(),others=locals.people.map((_,i)=>villager([4,1,6][i],shadow,['Korbinian','Vroni','Beni'][i]))
 let time=0
 function tick(dt,day){
  time+=dt
  const angles=simulation.tick(dt,day),far=locals.tick(dt,day)
  doors.forEach((leaves,i)=>{
   for(const {pivot,direction} of leaves)pivot.rotation.y=direction*(i<100?angles[i]:far[i-100])*1.65
  })
  const road=simulation.traveller.trip
  traveller.root.visible=!!road
  if(road){
   traveller.pose(road,time,playStep)
   traveller.pull(road)
  }
  workers.forEach(worker=>worker.work(dt,time,day))
  for(const [crowd,list] of [[walkers,simulation.people],[others,locals.people]])crowd.forEach((actor,i)=>{
   const trip=list[i].trip
   actor.root.visible=!!trip&&trip.d>.16&&trip.length-trip.d>.16
   if(actor.root.visible)actor.pose(trip,time,playStep)
  })
 }
 tick.traveller=traveller
 tick.actors=[...walkers,...workers,traveller,...others]
 return tick
}
