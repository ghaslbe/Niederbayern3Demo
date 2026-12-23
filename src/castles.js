import * as T from 'three'
import {PI,TAU,sin,cos,group,box,cyl,beam,put,ball,wood,rock,metal,lit,flat,hoop,scene} from './core.js'
import {castle,lake,roads,stairs,shore} from './castle-routes.js'
import {northTrail} from './north.js'
import {falkensteinDetails,lakeDetails,launchRamp,rearRamp} from './castle-details.js'

const ivory=0xfff4dd,sand=0xcfad7d,slate=0x304359,gold=0xe6b653,pine=0x284e35
const spire=new T.ConeGeometry(1,1,12),hip=new T.CylinderGeometry(.65,1,1,4).rotateY(PI/4)
const stone=(x,y,z,w,h,d,c=ivory)=>box(x,y,z,w,h,d,c,rock)
function lamp(x,y,z){
 cyl(x,y+.9,z,.07,1.8,slate,metal)
 box(x,y+1.93,z,.31,.49,.31,0xffcb70,lit)
 put(spire,metal,x,y+2.29,z,.34,.29,.34,slate)
}
function crossing(x,z,y,length){
 group(x,y,z,PI/2,()=>{
  for(let i=0;i<length*2;i++)box(0,-.1,i*.5+.25,4,.2,.485,i%2?0xa4764c:0xb78a58)
  for(const s of [-1,1]){
   box(s*1.52,-.4,length/2,.36,.55,length,0x563925)
   for(let i=0;i<=length;i+=3){
    box(s*1.86,.52,i,.19,1.12,.19,0x69462b)
    if(i%6===0){
     cyl(s*1.52,-3,i,.24,6,0x62442e)
     lamp(s*1.86,1,i)
    }
    if(i<length)for(const d of [-1,1])beam([s*1.86,.56+d*.44,i],[s*1.86,.56-d*.44,i+3],.09,0x785031)
   }
   box(s*1.86,1.1,length/2,.2,.16,length,0x996c42)
  }
 })
}
function access(){
 for(const path of [...roads,stairs]){
  const stair=path===stairs||path===northTrail
  if(!stair)for(const [x,z,y] of path.slice(1,-1))cyl(x,y-.22,z,1.94,.6,0xcbbb9e,rock)
  for(let i=1;i<path.length;i++){
   const [x,z,y]=path[i-1],[u,v,h]=path[i],len=Math.hypot(u-x,v-z),rise=h-y
   const inset=stair&&rise?2:0,run=len-2*inset,n=inset?Math.ceil(rise/.18):Math.ceil(len/1.5)
   group(x,y,z,Math.atan2(u-x,v-z),()=>{
    for(let j=0;j<n;j++){
     const t=(j+.5)/n
     stone(0,rise*t-.23,inset+run*t,3.8,.64,run/n+.025,j%2?0xc7b599:0xd0bea2)
     for(const s of [-1,1])stone(s*1.84,rise*t-.14,inset+run*t,.24,.63,run/n+.015,0x95836f)
    }
    if(!stair)return
    if(inset)for(const [a,b] of [[0,0],[len,rise]])stone(0,b-.2,a,4.14,.6,4.14,0xcbbb9e)
    for(const s of [-1,1]){
     // The last few steps open towards the take-off ramp.
     if(path===stairs&&s<0&&i===path.length-1)continue
     const px=s*1.77
     // Keep the turning squares open on the inside and wrap the outer corners.
     let start=inset?1.77:0,end=len-start
     if(!rise){
      for(const first of [true,false]){
       const next=first?path[i-2]:path[i+1]
       if(!next)continue
       const side=((next[0]-x)*(v-z)-(next[1]-z)*(u-x))/len
       if(Math.abs(side)<.01){
        if(first)start=-1.77
        continue
       }
       const outer=side*s<0
       if(first)start=outer?-1.77:1.77
       else end=len+(outer?1.77:-1.77)
       if(outer)for(const dy of [.59,1.22]){
        const depth=first?start:end
        beam([px,dy,depth],[-px,dy,depth],.125,0x795237)
       }
      }
     }
     const count=Math.ceil((end-start)/2)
     for(let j=0;j<=count;j++){
      const t=j/count
      box(px,rise*t+.63,start+(end-start)*t,.15,1.18,.15,0x60432f)
     }
     for(const dy of [.59,1.22])beam([px,dy,start],[px,rise+dy,end],.125,0x795237)
    }
    if(inset&&path===stairs){
     // Stand the lamp opposite the incoming path, never across it.
     const [px,pz]=path[i-2]??[x,z],a=Math.atan2(u-x,v-z)
     lamp((px-x)*cos(a)-(pz-z)*sin(a)<-.01?1.78:-1.78,0,0)
    }
   })
   if(path===northTrail&&i<path.length-1){
    // Continue the outer handrail across each angled landing.
    const [nextX,nextZ]=path[i+1],a=Math.atan2(u-x,v-z),b=Math.atan2(nextX-u,nextZ-v)
    const side=sin(b-a)>0?-1.77:1.77
    for(const dy of [.59,1.22])beam(
     [u+side*cos(a)-1.77*sin(a),h+dy,v-side*sin(a)-1.77*cos(a)],
     [u+side*cos(b)+1.77*sin(b),h+dy,v-side*sin(b)+1.77*cos(b)],.125,0x795237)
   }
  }
 }
 crossing(-47,185,1.68,15)
 crossing(124,46,6.08,42)
}
function windowBay(x,y,z,w=1){
 group(x,y,z,0,()=>{
  stone(0,0,0,w+.26,1.91,.17,sand)
  cyl(0,.92,0,w/2+.13,.17,sand,rock,PI/2)
  const glass=sin(x*21+y*9)>.52?0xffce81:0x294355
  box(0,0,.1,w,1.76,.08,glass,lit)
  cyl(0,.88,.1,w/2,.08,glass,lit,PI/2)
  stone(0,.16,.17,.066,2.13,.07)
  stone(0,.57,.17,w,.074,.07)
  stone(0,-.96,.12,w+.47,.17,.44)
 })
}
function gate(){
 cyl(0,2.46,.08,1.49,.31,sand,rock,PI/2)
 cyl(0,2.46,.26,1.18,.14,0x493122,wood,PI/2)
 for(const s of [-1,1]){
  stone(s*1.35,1.2,.1,.33,2.52,.47,sand)
  box(s*.59,1.25,.25,1.16,2.5,.19,0x71412b)
  for(const y of [.5,2.1])box(s*.6,y,.38,1.05,.1,.08,slate,metal)
  hoop(s*.2,1.3,.42,.12,.034,gold)
  lamp(s*1.94,.5,.5)
 }
 for(let i=0;i<=10;i++)stone(1.37*cos(i*PI/10),2.46+1.37*sin(i*PI/10),.28,.27,.25,.23)
}
function wing(x,z,w,d,floors,baroque=false,portal=false,color=ivory){
 const h=3.45*floors+.85
 group(x,0,z,0,()=>{
  stone(0,h/2,0,w,h,d,color)
  for(let i=0;i<=floors;i++)stone(0,.49+3.45*i,0,w+.42,.23,d+.42,i?ivory:0x94816e)
  for(let side=0;side<4;side++)group(0,0,0,side*PI/2,()=>{
   const span=side%2?d:w,front=(side%2?w:d)/2
   const bays=Math.max(1,Math.floor(span/2.3)|1),step=span/bays
   for(let j=0;j<bays;j++){
    const a=(j-(bays-1)/2)*step
    for(let k=0;k<floors;k++){
     if(portal&&!side&&!k&&Math.abs(a)<2)continue
     windowBay(a,1.93+k*3.45,front+.05)
    }
    if(baroque||j===0||j===bays-1){
     const px=a+(j===0?-.41:.41)*step
     stone(px,h/2,front+.09,.31,h,.24)
     stone(px,h-.64,front+.16,.56,.27,.45,sand)
    }
   }
   if(portal&&!side)group(0,0,front+.12,0,gate)
   for(let i=0;i<span-.6;i+=.8){
    stone(i-span/2+.4,h-.21,front+.2,.32,.39,.45)
    if(baroque)stone(i-span/2+.4,h+.54,front,.16,.93,.16)
   }
  })
  stone(0,h,0,w+.8,.3,d+.8)
  if(baroque){
   stone(0,h+.25,0,w,.37,d,slate)
   for(const s of [-1,1]){
    stone(0,h+1,s*d/2,w,.17,.27)
    stone(s*w/2,h+1,0,.27,.17,d)
    for(const t of [-1,1]){
     cyl(s*w/2,h+1.28,t*d/2,.29,.59,sand,rock)
     put(ball,metal,s*w/2,h+1.77,t*d/2,.34,.36,.34,gold)
    }
   }
  }else{
   const rise=d*.59
   for(const s of [-1,1]){
    box(0,h+rise/2,s*d/4,w+.97,.32,Math.hypot(rise,d/2)+.9,slate,metal,s*Math.atan2(rise,d/2))
    for(let i=0;i<24;i++)stone(s*w/2,h+(i+.5)*rise/24,0,.21,rise/24+.02,d*(1-i/24),color)
    for(let a=-w/2+1.5;a<w/2;a+=3){
     stone(a,h+.74,s*(d/2-.65),1.01,1.39,1.25)
     box(a,h+.81,s*(d/2+.01),.58,.85,.1,0x223648,flat)
     put(spire,metal,a,h+1.9,s*(d/2-.65),.98,1.02,.98,slate)
    }
   }
   box(0,h+rise,0,w+1,.22,.29,0x495969,metal)
  }
 })
}
function tower(x,z,r,h){
 group(x,0,z,0,()=>{
  cyl(0,h/2,0,r,h,ivory,rock)
  for(const y of [.6,h-4,h-3.54,h-.35,h])cyl(0,y,0,r+.26,.25,sand,rock)
  for(let i=0;i<12;i++)group(0,0,0,i*TAU/12,()=>{
   if(i%2===0)for(let y=h-2.14;y>1.5;y-=4.2)windowBay(0,y,r-.03,.61)
   stone(0,h-.51,r,.33,.62,.48)
   if(i%3===0)put(spire,metal,0,h+1.4,r,.55,3,.55,slate)
  })
  put(spire,metal,0,h+.76,0,r*1.38,1.52,r*1.38,slate)
  put(spire,metal,0,h+4.9,0,r*1.12,9.5,r*1.12,slate)
  cyl(0,h+9.76,0,.062,2.4,gold,metal)
  put(ball,metal,0,h+9.51,0,.28,.31,.28,gold)
  box(.89,h+10.38,0,1.79,.72,.07,0x3171a4,flat)
  box(.89,h+10.49,0,1.8,.18,.09,ivory,flat)
 })
}
function falkenstein(){
 group(castle.x,52,castle.z,PI,()=>{
  stone(0,-.52,0,41,1.26,23,0xa69b88)
  wing(-8,-3,19,9,5)
  wing(8,-4,13,7,3)
  wing(0,8,9,5,2,false,true,0xc45c40)
  for(const s of [-1,1]){
   wing(s*14,4,6,9,2)
   tower(s*4.44,9,1.22,10)
   tower(s*17,8,1.67,14)
   stone(s*8,2.42,8,6,4.78,1.2)
   for(let j=0;j<6;j++)stone(s*(5.5+j),5.03,8,.57,.97,1.26)
   for(let j=0;j<7;j++){
    const a=s*(5.8+j*.8)
    stone(a,6.14,8,.31,2.96,.5)
    stone(a,7.63,8,.91,.24,1.16)
   }
  }
  tower(-16,-6,2.36,24)
  tower(14,-6,2,18)
  tower(-3,1,1.52,20)
  stone(0,.1,4,3.8,.15,9,0xdac6a0)
  falkensteinDetails()
 })
}
function herreninsel(){
 // The shoreline is where the sculpted lake bed meets the water plane.
 const water=new T.Mesh(new T.PlaneGeometry(133,94,160,120),new T.MeshPhongMaterial({vertexColors:true,shininess:54,specular:0x79b4bd}))
 const pos=water.geometry.attributes.position,colors=[]
 for(let i=0;i<pos.count;i++){
  const x=pos.getX(i),z=-pos.getY(i),v=.5+.24*sin(x*.32+z*2)+.18*cos(z*4-x*.62)
  pos.setZ(i,.038*v)
  colors.push(.016+.022*v,.2+.12*v,.28+.1*v)
 }
 water.geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 const triangles=water.geometry.index.array,inside=[]
 for(let i=0;i<triangles.length;i+=3){
  const k=triangles[i]
  if(shore(lake.x+pos.getX(k),lake.z-pos.getY(k))<1.055)
   inside.push(k,triangles[i+1],triangles[i+2])
 }
 water.geometry.setIndex(inside)
 water.rotation.x=-PI/2
 water.position.set(lake.x,4.55,lake.z)
 scene.add(water)
 group(lake.x,6,lake.z,0,()=>{
  wing(0,-7,34,7,3,true,false,0xf5d79d)
  wing(0,-5,11,7,3,true,true,0xf3d294)
  for(const s of [-1,1]){
   wing(s*16,-5,7,8,3,true,false,0xf8dfa9)
   for(let i=0;i<3;i++){
    const x=s*(1.72+i*1.64)
    cyl(x,5.63,-.79,.23,10.6,ivory,rock)
    for(const y of [.55,10.68])stone(x,y,-.79,.74,.45,.75)
   }
   for(let i=0;i<6;i++){
    const z=1+i*1.5
    cyl(s*17,.73,z,.13,1.6,0x754421)
    put(ball,flat,s*17,2.01,z,.85,1.21,.85,pine)
   }
   for(const a of [5,13]){
    box(s*a,.29,4.4,3.1,.58,6,pine,flat)
    for(let i=0;i<8;i++)for(const d of [-1,1])
     put(ball,flat,s*a+d*.75,.65,2+i*.68,.48,.31,.43,i%2?0xd14f52:0xffbc41)
   }
   cyl(s*9,.29,4.4,2.05,.56,ivory,rock)
   cyl(s*9,.58,4.4,1.79,.06,0x419aa7,flat)
   cyl(s*9,1.13,4.4,.28,1.19,sand,rock)
   cyl(s*9,1.72,4.4,.88,.17,ivory,rock)
   for(let j=0;j<8;j++){
    const a=j*PI/4
    for(let k=0;k<8;k++){
     const point=t=>[s*9+1.49*t*cos(a),1.81+3*t-4.2*t*t,4.4+1.49*t*sin(a)]
     beam(point(k/8),point((k+1)/8),.07,0xbce9ef,lit)
    }
   }
  }
  stone(0,11.31,-.88,11.68,.74,2)
  put(hip,rock,0,12.4,-1,7.92,1.5,1.43,ivory)
  cyl(0,12.49,.12,.76,.32,gold,metal,PI/2)
  hoop(0,12.49,.31,.58,.07,ivory)
  for(let i=-5;i<=5;i++)stone(i,4.32,-.02,.16,1,.15)
  stone(0,3.83,-.65,10.6,.27,1.64)
  stone(0,4.87,-.02,10.6,.18,.33)
  lakeDetails()
 })
}
export function mountainCastles(){
 access()
 falkenstein()
 herreninsel()
 launchRamp()
 rearRamp()
}
