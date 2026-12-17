import {PI,TAU,r,pick,tint,cos,sin,group,put,soft,box,cyl,lump,rod,beam,hoop,log,shade,wood,metal,rock,bark,cut,cone,cylinder} from './core.js'
import {oak,edge,dark,iron,brass,roof} from './house.js'
export function stump(x,y,z,size,axe=false){
 group(x,y,z,r(-.56,.5),()=>{
  const h=size*1.52
  shade(0,0,size*2.7)
  put(cone,bark,0,h*.45,0,size*1.27,h*1.1,size*1.27,dark)
  cyl(0,h,0,size*.817,.035,0xf2bc70,cut)
  for(let i=0;i<9;i++){
   const a=TAU*i/9
   rod([sin(a)*size*.78,.62*h,cos(a)*size*.78],[sin(a)*size*1.58,-.06,cos(a)*size*1.58],r(.14,.29)*size,oak,bark)
  }
  if(axe){
   for(let j=0;j<90;j++){
    const a=r(0,TAU),dist=r(size*1.25,1.3)
    box(cos(a)*dist,.025,sin(a)*dist,.052,.026,r(.06,.18),tint(0xe4b16a),wood,r(-.17,.17),a)
   }
  }
 })
}
export function barrel(x,z){
 shade(x,z,.85)
 group(x,0,z,0,()=>{
  cyl(0,.483,0,.4,.947,dark)
  for(let i=0;i<16;i++)group(0,0,0,TAU*i/16,()=>{
   const color=tint(0xb6753a)
   for(let s of [-1,1])box(0,.49+s*.23,.406,.16,.47,.064,color,wood,-s*.122)
  })
  for(let s of [-1,1])for(let t of [.18,.391])hoop(0,.49+s*t,0,.476-.124*t,.033,iron,PI/2)
  cyl(0,.936,0,.38,.032,edge,wood)
 })
}
function cart(){
 group(-4.3,0,5.08,.14,()=>{
  shade(0,0,2.4,1.14,.91)
  for(let x of [-.83,.83]){
   for(let s of [-1,1])group(x,0,s*.866,0,()=>{
    shade(0,0,.61,.32)
    hoop(0,.544,0,.473,.077,oak,0,0,0,wood)
    hoop(0,.544,0,.538,.036,iron)
    for(let i=0;i<10;i++){
     const a=i*PI/5
     beam([0,.544,0],[.465*cos(a),.544+.465*sin(a),0],.061,edge)
    }
    cyl(0,.544,0,.147,.31,oak,wood,PI/2);cyl(0,.544,0,.091,.35,iron,metal,PI/2)
   })
   rod([x,.544,-.89],[x,.544,.89],.083,iron)
  }
  for(let i=-3;i<=3;i++)beam([-1.34,.753,i*.19],[1.34,.753,i*.19],.181,tint(edge),wood,.177)
  for(let s of [-1,1]){
   beam([-1.29,.987,.68*s],[1.29,.987,.68*s],.132,oak)
   beam([-.97,.717,s*.51],[-3.4,.109,s*.198],.115,dark)
   for(let x of [-1.12,0,1.12]){
    box(x,1.178,s*.692,.109,.98,.134,oak)
    box(x,1.57,s*.692,.122,.103,.154,iron,metal)
    cyl(x,.992,s*.773,.032,.034,iron,metal,PI/2)
   }
  }
  hoop(-3.55,.084,0,.17,.041,iron,PI/2)
  beam([-3.39,.109,-.24],[-3.39,.109,.24],.1,oak)
  for(let i=-1;i<=1;i++)log([r(-1.6,-1.34),1.061,i*.41],[r(1.34,1.64),1.061,i*.41],.209)
  for(let s of [-1,1]){
   log([-1.54,1.42,.215*s],[1.51,1.42,.215*s],.205)
   for(let x of [.67,.723,.78])hoop(s*x,1.214,0,.524,.029,0xc0975a,0,PI/2,0,wood)
  }
 })
}
export function yard(){
 cart()
 group(6.32,0,2.85,-.83,()=>{
  shade(0,0,1.96,1.1)
  for(let s of [-1,1]){
   box(s*1, .77,0,.14,1.54,.18,oak)
   box(0,.24,s*.31,2.19,.17,.17,dark)
  }
  for(let j=0;j<4;j++)for(let i=0;i<6-j%2;i++){
   const x=-.74+i*.296+j%2*.148,y=.45+j*.24
   log([x,y,-.4],[x,y,r(.39,.55)],r(.137,.151))
  }
  roof(2.56,.78,1.54,.56,4,9)
 })
 group(5.96,0,5.44,.42,()=>{
  shade(0,0,2.6,1.65)
  for(let s of [-1,1]){
   box(1.06*s,.109,0,.21,.206,2.42,oak)
   for(let t of [-1,1])box(1.06*s,.482,t*1.07,.116,1.09,.135,oak,wood,t*.23)
  }
  for(let j=0;j<3;j++)for(let i=j;i<3;i++){
   const z=(i-j*.5-1)*.612,y=.515+j*.523
   log([r(-1.87,-1.55),y,z],[r(1.57,1.87),y,z],.303)
  }
 })
 stump(2.92,0,4.32,.58,true)
 for(let i=0;i<6;i++)group(r(1.65,2.45),0,r(4.62,5.36),r(-1,.52),()=>log([0,.12,-.32],[0,.12,.32],.114))
 barrel(-5.09,2.37);barrel(-5.79,1.78);barrel(4.98,1.47)
 group(.36,0,6.43,-.68,()=>{
  shade(0,0,1.9,.94)
  for(let s of [-1,1]){
   for(let t of [-1,1])box(s*.986,.48,t*.371,.166,.96,.172,dark,wood,t*-.09)
   box(0,.69,s*.386,2.3,.14,.12,oak)
  }
  for(let i=-2;i<=2;i++)beam([-1.33,.977,i*.23],[1.33,.977,i*.23],.22,tint(0x995937),wood,.22)
  for(let i=0;i<5;i++)hoop(.729,1.121+i*.037,0,.271-i*.011,.028,0xdfb472,PI/2,0,0,wood)
  for(let i=0;i<3;i++)box(-.83+i*.212,1.149,.021,.194,.115,.925,tint(0xeeba74),wood,0,r(-.11,.11))
  rod([-.21,1.12,-.36],[.21,1.12,.33],.035,edge)
  box(.18,1.16,.26,.36,.13,.114,iron,metal,0,.48)
 })
 group(-5.89,0,-.8,PI/2+.24,()=>{
  shade(0,0,2.4,.93)
  for(let j=0;j<6;j++)for(let i=-1;i<=1;i++)
   beam([-1.49+.036*((j+i)%3),.15+j*.159,i*.312],[r(1.34,1.57),.15+j*.159,i*.312],.127,tint(0xe5a764),wood,.294)
  for(let s of [-1,1])box(s*.96,.05,0,.15,.1,1,dark)
 })
 for(let j=0;j<7;j++){
  const x=-4.5+j*1.43,z=-4.65+.54*cos(j)
  box(x,.65,z,.17,1.47,.182,oak,wood,0,0,r(-.12,.12))
  shade(x,z,.55)
  if(j>0)for(let y of [.5,1.05])beam([x-1.43,y,-4.65+.54*cos(j-1)],[x,y,z],.102,tint(edge))
 }
}
