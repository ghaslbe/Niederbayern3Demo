import * as T from 'three'
import {doorLeaf,scene,V,PI,TAU,r,pick,tint,sin,cos,group,put,ball,box,soft,lump,rod,beam,cyl,hoop,shade,wood,rock,metal,lit,flat,cone,flush} from './core.js'
import {sites} from './map.js'
import {roof,gable,windowFrame,masonry,oak,edge,dark,brass,iron} from './house.js'
import {barrel} from './yard.js'
import {innDetails} from './ornaments.js'
import {farmDetails,windmillDetails} from './farm-school.js'

const slate=[0x627885,0x405765,0x354854,0x536b72,0x485a69]
const red=[0xbf6039,0xc45c35,0xd66f38,0xa4462b,0xcd6537]
const moss=[0x65744a,0x475845,0x795b36,0x807045,0x78623e]

export function door(index,x,z,color){
 group(x,0,z,0,()=>{
  box(0,1.22,0,1.58,2.44,.15,0x211410)
  for(const s of [-1,1])box(.738*s,1.22,.11,.15,2.44,.26,oak)
  doorLeaf(index,-.66,.14,()=>{
  for(let i=-3;i<=3;i++)box(i*.19,1.16,.11,.182,2.2,.125,tint(color))
  for(let s of [-1,1]){
   box(-.36,1.24+.74*s,.2,.65,.089,.092,iron,metal)
  }
  hoop(.38,1.24,.23,.095,.023,brass)
  })
  soft(0,.084,.23,1.9,.186,.75,0x938a76,rock)
  shade(0,.4,1.62,1.05)
 })
}
export function planters(x,y,z){
 box(x,y,z,1.58,.26,.38,oak)
 for(let i=0;i<19;i++){
  const u=x+r(-.71,.71),v=y+r(.14,.28)
  lump(u,v,z,.16,.13,.14,tint(0x637b28))
  put(ball,flat,u,v+.12,z+r(-.12,.14),.077,.073,.086,pick([0xe43721,0xffd376,0xff6722]))
 }
}
export function timberHome(inn){
 const h=inn?5.06:3.34,length=inn?8:7,w=length/2
 shade(0,0,length*.87,4.5,.92);shade(0,1.9,length*.68,2,.97)
 box(0,h/2,0,length,h,4.6,inn?0xffdda1:0xfff0cc,rock)
 for(let s of [-1,1]){
  group(0,0,s*2.33,s>0?0:PI,()=>{
   for(let j=0;j<length+2;j++)masonry((j-(length+1)*.5)*length/(length+2),.23,0,length/(length+2)-.015,.46,.32)
   for(let x of [-w,-1.15,1.15,w])box(x,h/2,0,.2,h,.21,dark)
   for(let y of [.51,h-.19,2.69])beam([-w,y,.065],[w,y,.065],.167,dark)
   for(let k of [-1,1]){
    windowFrame((w+1.15)*.5*k,1.67,.092,1.05,1)
    planters((w+1.15)*.5*k,.983,.33)
    if(inn){
     windowFrame((w+1.15)*.5*k,3.8,.091,1.05,1.11)
     beam([k*1.17,2.73,.11],[k*1.73,3.49,.11],.132,oak)
    }
   }
   if(s>0)door(inn?3:1,0,.095,inn?0x863526:0x44655a)
   else windowFrame(0,1.7,.1,1,1,false)
   if(inn)windowFrame(0,3.83,.11,1.23,1.55,false)
  })
  group(w*s,0,0,PI*s/2,()=>{
   for(let j=-2;j<=2;j++)masonry(j*.91,.23,.06,.905,.46,.33)
   for(let k of [-1,1]){
    beam([2.21*k,.48,.1],[.98*k,2.61,.1],.18,dark)
    if(inn)beam([2.21*k,4.77,.1],[.98*k,2.73,.1],.18,dark)
   }
   box(0,2.71,.09,4.63,.18,.18,dark)
   windowFrame(0,1.66,.08,1.18,1.13,false)
   if(inn)windowFrame(0,3.79,.08,1.18,1.13,false)
  })
 }
 gable(length,2.42,h-.13,inn?1.87:2.22)
 roof(length+1.09,2.97,h-.46,inn?2.36:2.74,10,23,inn?slate:red)
 for(let i=0;i<8;i++)masonry(w-1.42,h+.53+i*.31,-.85,.78,.3,.81)
 soft(w-1.42,h+3.01,-.85,.95,.23,.97,0x755b49,rock)
 box(w-1.42,h+3.13,-.85,.53,.04,.55,0x19161a,flat)
}
function fence(x,z,length,n,angle=0){
 group(x,0,z,angle,()=>{
  for(let i=0;i<=n;i++){
   const u=length*(i/n-.5)
   box(u,.62,0,.167,1.26,.17,oak)
   soft(u,1.26,0,.2,.09,.21,edge)
   shade(u,0,.51)
  }
  for(const y of [.48,.91])beam([-length/2-.14,y,0],[length/2+.14,y,0],.122,edge)
 })
}
export function farm(){
 timberHome(false)
 for(let s of [-1,1]){
  fence(3.43*s,4.99,3.56,3)
  fence(5.21*s,1.6,6.8,5,PI/2)
  for(let i=0;i<4;i++){
   const x=(2.18+.68*i)*s
   soft(x,.096,3.94,.61,.154,1.61,0x583929,rock)
   for(let j=0;j<4;j++){
    const z=3.36+j*.378
    lump(x,.31,z,.199,.208,.199,tint(s<0?0x88983d:0xdf7521))
    for(let k=0;k<4;k++)put(ball,flat,x+.146*cos(k*PI/2),.25,z+.146*sin(k*PI/2),.114,.176,.09,tint(0x638433))
   }
  }
 }
 for(const x of [-4.25,4.3])for(let i=0;i<3;i++){
  const z=-1.38+1.04*i
  cyl(x,.546,z,.49,1.07,0xe5ac4e,wood)
  for(let s of [-1,1])hoop(x,.54+s*.27,z,.495,.035,oak,PI/2,0,0,wood)
  lump(x,1.066,z,.51,.28,.51,0xefbc56,wood);shade(x,z,.9)
 }
 farmDetails()
}
export function inn(name){
 timberHome(true)
 // A walking path between the benches leaves the cart road outside the yard.
 for(let i=0;i<14;i++){
  const z=3.25+i*.51
  for(const s of [-1,1]){
   const x=s*.357+.071*sin(i*1.35)
   soft(x,.023,z,.66+.053*cos(i),.084,.461,tint(0xbcab94),rock,0,.048*sin(i*1.7+s))
   shade(x,z,.64,.41,.42)
  }
 }
 // Open gallery and hanging brass tankard sign
 box(0,2.67,2.92,8.5,.26,1.36,oak)
 for(let x of [-3.88,-1.28,1.28,3.88]){
  box(x,2.48,3.44,.184,4.96,.21,dark)
  masonry(x,.25,3.44,.36,.5,.38)
  for(let s of [-1,1])beam([x,2.01,3.44],[x+s*.55,2.57,3.44],.12,edge)
 }
 for(let i=-15;i<=15;i++)box(i*.257,3.18,3.5,.123,.93,.124,oak)
 box(0,3.64,3.5,8.35,.14,.23,edge)
 for(let i=-1;i<=1;i++)planters(i*2.55,3.49,3.67)
 group(-3.78,2.5,4.27,0,()=>{
  beam([0,.6,-.84],[0,.6,.21],.12,iron,metal)
  hoop(0,.41,0,.142,.03,iron)
  cyl(0,-.17,0,.556,.12,oak,wood,PI/2)
  hoop(0,-.17,.08,.51,.041,brass)
  box(-.039,-.2,.079,.394,.5,.071,brass,flat)
  hoop(.17,-.193,.104,.129,.034,brass)
  for(let i=-1;i<=1;i++)lump(i*.14-.04,.064,.128,.116,.107,.079,0xfff0ca,flat)
 })
 for(let s of [-1,1]){
  group(2.52*s,0,5.04,s*.15,()=>{
   shade(0,0,1.82,1.44)
   for(let i=-1;i<=1;i++){
    const y=i===0?.89:.49
    box(0,y,i*.82,2.19,.15,i===0?.85:.36,edge)
    for(let k of [-1,1])box(k*.73,y*.5,i*.82,.148,y,.26,dark)
   }
   for(let k of [-1,1]){
    cyl(k*.54,1.117,.04,.111,.31,0xb36a24)
    hoop(k*.54+.12,1.127,.04,.082,.021,brass)
    cyl(k*.54,1.273,.04,.118,.049,0xffe6c1,flat)
   }
  })
  barrel(4.62*s,2.47);barrel(4.57*s,1.56)
 }
 innDetails(slate,name)
}
export function mill(){
 shade(0,0,3.99,3.91,.96)
 put(cone,rock,0,3.17,0,2.27,6.35,2.27,0xffebc0)
 for(let j=0;j<3;j++)for(let i=0;i<17;i++)group(0,0,0,(i+j*.5)*TAU/17,()=>masonry(0,.198+j*.382,2.17-j*.044,.813,.37,.31))
 door(2,0,2.326,0x44605b)
 for(let i=0;i<8;i++)group(0,0,0,i*TAU/8,()=>{
  box(0,4.78,1.615,.147,3,.18,oak,wood,-.115)
  if(i%2!==0)windowFrame(0,2.38,1.991,.68,.94,false)
  if(i%2===0)windowFrame(0,4.74,1.725,.59,.79,false)
 })
 for(let y of [3.28,5.84,6.25])hoop(0,y,0,2.217-y*.107,.134,dark,PI/2,0,0,wood)
 for(let i=0;i<9;i++){
  const radius=2.31-i*.236
  put(cone,wood,0,6.29+.265*i,0,radius,.52,radius,tint(i%2?0x7b4032:0x954933))
  hoop(0,6.08+.265*i,0,radius*.98,.063,dark,PI/2,0,0,wood)
 }
 cyl(0,8.81,0,.045,1.23,iron,metal)
 lump(0,9.43,0,.135,.137,.134,brass,metal)
 box(.48,9.06,0,.958,.408,.045,0xa62c1e,flat)
 cyl(0,6.11,2.116,.235,2.43,dark,wood,PI/2)
 for(let s of [-1,1]){
  barrel(2.56*s,.79);barrel(2.91*s,-.13)
  for(let i=0;i<5;i++){
   const x=s*(2.44+i*.36),z=2.61+r(-.34,.34)
   lump(x,.437,z,.34,.546,.35,tint(0xe1bb87),wood)
   cyl(x,.91,z,.097,.12,oak)
   shade(x,z,.62)
  }
 }
 windmillDetails()
}
export function sails(site,y=0){
 // Build the four wings in hub coordinates so they rotate as one assembly.
 flush()
 const start=scene.children.length
 for(let i=0;i<4;i++){
  const a=i*PI/2
  function at(x,y){return [x*cos(a)-y*sin(a),x*sin(a)+y*cos(a),0]}
  beam(at(0,.18),at(0,4.58),.156,dark)
  beam(at(.938,1.43),at(.938,4.51),.066,oak)
  for(let k=0;k<9;k++){
   const y=1.43+.377*k
   beam(at(-.14,y),at(1.05,y),.065,edge)
   if(k<8)box(...at(.48,y+.19),.87,.36,.038,tint(0xffedc5,.92,1.04),flat,0,0,a)
  }
 }
 cyl(0,0,0,.383,.53,oak,wood,PI/2);cyl(0,0,.28,.237,.14,iron,metal,PI/2)
 cyl(0,0,.375,.104,.067,brass,metal,PI/2)
 flush()
 const rotator=new T.Group(),base=new T.Group()
 for(const part of scene.children.slice(start)){part.castShadow=false;rotator.add(part)}
 base.position.set(site.x,y,site.z);base.rotation.y=site.turn
 rotator.position.set(0,6.11,3.19);rotator.scale.setScalar(.85);base.add(rotator);scene.add(base)
 return rotator
}
export function wheat(x,z){
 group(x,0,z,0,()=>{
  for(let s of [-1,1]){
   fence(0,2.36*s,6.69,5)
   fence(3.33*s,0,4.72,4,PI/2)
  }
  shade(0,0,4.55,3.25,.84)
  for(let i=0;i<24;i++)for(let j=0;j<43;j++){
   const x=i*.259-2.99+r(-.07,.07),z=j*.096-2.02+r(-.05,.05),h=r(.69,1.23)
   box(x,h*.47,z,.048,h,.048,tint(0xc3962b),flat,0,0,-.046)
   put(ball,flat,x+.03,h,z,.094,.223,.087,tint(0xf4c654),0,0,-.17)
  }
 })
}
export function village(){
 for(const [index,fn] of [[1,farm],[2,mill],[3,inn]]){
  const {x,z,turn}=sites[index];group(x,0,z,turn,()=>fn())
 }
 wheat(24.92,-5.36)
 return sails(sites[2])
}
