import * as T from 'three'
import {living,PI,TAU,sin,cos,r,pick,tint,put,ball,box,soft,lump,rod,beam,cyl,hoop,group,flush,wood,rock,metal,lit,flat,cone} from './core.js'
import {oak,edge,dark,brass,iron} from './house.js'
import {panel,blue,white,leaf,blooms} from './ornaments.js'

const orb=new T.SphereGeometry(1,16,12)
export const daylight=new T.MeshBasicMaterial({color:0xcfe8f7})
export const orbAt=(x,y,z,w,h,d,c,m=flat)=>put(orb,m,x,y,z,w,h,d,c)

// Four walls around the origin. The entrance is always in the +Z wall.
export function shell(w,d,h,{wall=0xf3e2c0,floor=0x9a6238,ceiling=0x7a4c2d,stone=false,dado=true,beams=true}={}){
 const plank=stone?.9:.32,n=Math.ceil(w/plank)
 if(stone)for(let i=0;i<n;i++)for(let j=0;j<Math.ceil(d/.9);j++)box(-w/2+(i+.5)*w/n,-.06,-d/2+(j+.5)*d/Math.ceil(d/.9),w/n-.015,.12,d/Math.ceil(d/.9)-.015,tint((i+j)%2?floor:0xc9b999,.9,1.06),rock)
 else for(let i=0;i<n;i++)for(let k=0;k<3;k++)box(-w/2+(i+.5)*w/n,-.05,-d/2+(k+.5)*d/3+(i%2?.12:-.12),w/n-.008,.1,d/3-.008,tint(floor,.82,1.1))
 box(0,-.16,0,w+.6,.1,d+.6,dark,flat)
 for(const s of [-1,1]){
  box(s*(w/2+.1),h/2,0,.2,h,d+.4,wall,rock)
  box(0,h/2,s*(d/2+.1),w+.4,h,.2,wall,rock)
  if(dado){
   for(let i=0;i<Math.round(d/.34);i++)box(s*(w/2-.02),.48,-d/2+(i+.5)*d/Math.round(d/.34),.05,.92,d/Math.round(d/.34)-.012,tint(oak,.86,1.1))
   for(let i=0;i<Math.round(w/.34);i++){const x=-w/2+(i+.5)*w/Math.round(w/.34);if(s<0||Math.abs(x)>.78)box(x,.48,s*(d/2-.02),w/Math.round(w/.34)-.012,.92,.05,tint(oak,.86,1.1))}
   box(s*(w/2-.04),.97,0,.1,.07,d,edge)
   box(0,.97,-d/2+.04,w,.07,.1,edge)
   box(s*(w/4+.4),.97,d/2-.04,w/2-.8,.07,.1,edge)
  }
 }
 box(0,h+.08,0,w+.4,.16,d+.4,ceiling)
 if(beams)for(let i=0;i<=Math.round(d/1.5);i++)box(0,h-.09,-d/2+i*d/Math.round(d/1.5),w,.2,.18,tint(dark))
 entrance(d/2)
}
export function entrance(z,color=0x7d4a2b){
 for(let i=-3;i<=3;i++)box(i*.19,1.12,z-.05,.182,2.24,.1,tint(color))
 for(const s of [-1,1]){box(s*.76,1.17,z-.06,.17,2.34,.2,dark);box(-.2,1.12+s*.7,z-.12,.86,.09,.03,iron,metal)}
 box(0,2.36,z-.06,1.7,.17,.2,dark);hoop(.42,1.12,z-.14,.08,.02,brass)
 soft(0,.015,z-.85,1.2,.03,.7,0x8a3b2c,flat);soft(0,.02,z-.85,1,.03,.5,0xb98a55,flat)
}
// Windows look into daylight that dims together with the outdoor scene.
export function casement(x,y,z,angle,w=1.05,h=1.15,curtain=0xb9402f){
 group(x,y,z,angle,()=>{
  box(0,0,.01,w,h,.03,0xffffff,daylight)
  for(const s of [-1,1]){box(s*w/2,0,.05,.09,h+.1,.12,oak);box(0,s*h/2,.05,w+.16,.09,s<0?.24:.12,oak)}
  box(0,0,.05,.045,h,.05,oak);box(0,.08,.05,w,.045,.05,oak)
  if(curtain){
   rod([-w/2-.2,h/2+.16,.15],[w/2+.2,h/2+.16,.15],.018,brass,metal)
   for(const s of [-1,1])for(let i=0;i<4;i++)box(s*(w/2+.13-i*.07),-.02,.13+.025*(i%2),.075,h+.3-i*.02,.035,tint(curtain,.88,1.1),flat)
  }
 })
}
export function table(x,z,w=1.5,d=.85,h=.76,cloth=false){
 group(x,0,z,0,()=>{
  soft(0,h,0,w,.08,d,edge)
  for(const s of [-1,1])for(const k of [-1,1])box(s*(w/2-.12),h/2,k*(d/2-.11),.09,h,.09,dark)
  box(0,h-.1,0,w-.2,.09,d-.2,oak)
  if(cloth){
   const n=Math.round(w*.86/.13),m=Math.round(d*.8/.13)
   for(let i=0;i<n;i++)for(let j=0;j<m;j++)box((i-(n-1)/2)*.13,h+.046,(j-(m-1)/2)*.13,.13,.012,.13,(i+j)%2?(cloth===true?blue:cloth):white,flat)
  }
 })
}
export function chair(x,z,a){
 group(x,0,z,a,()=>{
  soft(0,.45,0,.42,.06,.42,edge)
  for(const s of [-1,1]){box(s*.17,.22,.17,.05,.45,.05,oak);box(s*.17,.48,-.18,.05,.96,.05,oak)}
  soft(0,.82,-.18,.4,.26,.045,edge);cyl(0,.83,-.155,.04,.03,dark,wood,PI/2)
 })
}
export function longBench(x,z,a,w=1.6,back=false){
 group(x,0,z,a,()=>{
  soft(0,.45,0,w,.07,.36,edge)
  for(const s of [-1,1])box(s*(w/2-.15),.21,0,.08,.43,.3,dark)
  if(back){soft(0,.88,-.18,w,.34,.05,oak);for(const s of [-1,1])box(s*(w/2-.1),.68,-.17,.06,.5,.06,dark)}
 })
}
export function mug(x,y,z,c=0xb36a24){
 cyl(x,y+.08,z,.055,.16,c);hoop(x+.065,y+.085,z,.042,.011,brass);cyl(x,y+.17,z,.058,.03,0xffe6c1,flat)
}
export function plate(x,y,z,food=true){
 cyl(x,y+.01,z,.13,.02,white,flat)
 if(food){lump(x-.03,y+.045,z,.06,.035,.05,0x9c5326,flat);orbAt(x+.05,y+.045,z+.03,.035,.035,.035,0xf2cf78);lump(x+.03,y+.035,z-.06,.05,.02,.04,0x5b7e34,flat)}
}
export function candle(x,y,z,h=.18){
 cyl(x,y+.012,z,.06,.025,brass,metal);cyl(x,y+h/2+.02,z,.02,h,0xfff3da,flat);put(orb,lit,x,y+h+.055,z,.014,.032,.014,0xffd873)
}
export function shelf(x,y,z,a,w,items){
 group(x,y,z,a,()=>{
  soft(0,0,.12,w,.045,.25,edge);for(const s of [-1,1])beam([s*(w/2-.12),-.2,.01],[s*(w/2-.12),-.02,.2],.04,dark)
  if(items)items(w)
 })
}
export const books=w=>{let x=-w/2+.08;while(x<w/2-.08){const t=r(.035,.065),h=r(.17,.26);box(x+t/2,.03+h/2,.12,t-.004,h,.16,tint(pick([0x8a2f2a,0x2f5d4a,0x2e4f7c,0xc18a35,0x5b3a5e])),flat);x+=t}}
export const jars=w=>{for(let i=0;i<w/.19-1;i++){const x=-w/2+.14+i*.19;cyl(x,.12,.12,.06,.18,pick([0xb14a2a,0xd9a441,0x6f8a3d,0x8b5a3c]),metal);cyl(x,.225,.12,.063,.03,0xe9d9b7,flat)}}
export const plates=w=>{for(let i=0;i<w/.3-1;i++){const x=-w/2+.2+i*.3;cyl(x,.15,.06,.12,.02,white,flat,PI/2-.2);hoop(x,.15,.075,.09,.012,blue,-.2,0,0,flat)}}
export const mugs=w=>{for(let i=0;i<w/.2-1;i++){const x=-w/2+.15+i*.2;cyl(x,.1,.12,.055,.16,i%3?0x9fa6a8:0xb36a24,metal);hoop(x+.06,.1,.12,.04,.01,brass)}}
export function pendant(x,y,z){
 rod([x,y+.15,z],[x,y+1.6,z],.012,iron,metal);put(cone,metal,x,y+.12,z,.23,.14,.23,0x3b5a4c);put(orb,lit,x,y+.02,z,.09,.09,.09,0xffe3a0)
}
export function chandelier(x,y,z,radius,n=8){
 hoop(x,y,z,radius,.05,oak,PI/2,0,0,wood);for(let i=0;i<2;i++)box(x,y,z,radius*2,.05,.06,edge,wood,0,i*PI/2)
 for(let i=0;i<4;i++)rod([x+radius*cos(i*PI/2),y,z+radius*sin(i*PI/2)],[x,y+.75,z],.01,iron,metal)
 rod([x,y+.75,z],[x,y+2.4,z],.014,iron,metal)
 for(let i=0;i<n;i++)candle(x+radius*cos(i*TAU/n),y+.03,z+radius*sin(i*TAU/n),.12)
}
export function picture(x,y,z,a,w,h,paint){
 group(x,y,z,a,()=>{soft(0,0,.02,w+.1,h+.1,.04,0x9b6a2e);panel(0,0,.045,w,h,paint)})
}
export function landscapePainting(c,w,h){
 const sky=c.createLinearGradient(0,0,0,h);sky.addColorStop(0,'#7fb0d6');sky.addColorStop(1,'#f3dfb2');c.fillStyle=sky;c.fillRect(0,0,w,h)
 c.fillStyle='#8b93a6';c.beginPath();c.moveTo(0,h*.7);for(const [x,y] of [[.18,.3],[.34,.55],[.55,.18],[.75,.5],[.9,.33],[1,.6]])c.lineTo(w*x,h*y);c.lineTo(w,h);c.lineTo(0,h);c.fill()
 c.fillStyle='#fff';c.beginPath();c.moveTo(w*.55,h*.18);c.lineTo(w*.62,h*.3);c.lineTo(w*.55,h*.27);c.lineTo(w*.47,h*.31);c.fill()
 c.fillStyle='#5d7d3a';c.beginPath();c.ellipse(w*.3,h,w*.6,h*.36,0,0,7);c.fill();c.fillStyle='#3e5f33';c.beginPath();c.ellipse(w*.85,h*1.02,w*.5,h*.3,0,0,7);c.fill()
}
export function sackPile(x,z,n=3){
 for(let i=0;i<n;i++){const u=x+(i%3)*.5,v=z+Math.floor(i/3)*.45;lump(u,.34,v,.27,.38,.25,tint(0xe4c69a,.94,1.06),wood);cyl(u,.7,v,.07,.1,oak)}
}
export function flowersIn(x,y,z){
 cyl(x,y+.08,z,.055,.16,0x3f86c4,flat)
 for(let i=0;i<7;i++){const a=i*2.4,u=x+.07*cos(a),v=z+.07*sin(a),h=y+r(.24,.34);rod([x,y+.14,z],[u,h,v],.007,leaf,flat);put(ball,flat,u,h,v,.035,.035,.035,pick(blooms))}
}
export function rug(x,z,w,d,c=0x9b3a2c,border=0xe0b25d){
 box(x,.012,z,w,.016,d,border,flat);box(x,.018,z,w-.16,.016,d-.16,c,flat)
 for(let i=0;i<Math.floor(w/.4);i++)box(x-w/2+.2+i*.4,.024,z,.16,.014,.16,border,flat,0,PI/4)
}
// Glazed stove. The caller adds a warm light in front of its fire door.
export function stove(x,z,a,c=0x3b6e58){
 group(x,0,z,a,()=>{
  soft(0,.12,0,1.36,.24,1.06,0x8d8276,rock);box(0,.68,0,1.2,.9,.9,c)
  for(const h of [0,1])for(let i=-1;i<=1;i++)soft(i*.39,.46+h*.4,.45,.36,.37,.05,tint(c,.9,1.18),metal)
  soft(0,1.18,0,1.32,.12,1.02,tint(c,1.1,1.1),metal);box(0,1.62,-.05,.86,.8,.7,c)
  for(let i=-1;i<=1;i+=2)soft(i*.21,1.6,.31,.38,.6,.04,tint(c,.95,1.2),metal)
  soft(0,2.06,-.05,.98,.12,.82,tint(c,1.1,1.1),metal)
  box(0,.46,.49,.36,.34,.03,0xff9a35,lit);for(let i=-2;i<=2;i++)box(i*.075,.46,.515,.018,.36,.02,iron,metal)
 })
}
export function fireplace(x,z,a,h=2.8){
 group(x,0,z,a,()=>{
  for(let j=0;j<Math.floor(h/.28);j++)for(let i=0;i<5;i++){
   const u=(i-2)*.38,y=.14+j*.28
   if(j<4&&Math.abs(u)<.5)continue
   soft(u,y,0,.37,.27,.62,tint(pick([0x998883,0x817570,0xb39e89]),.9,1.08),rock)
  }
  box(0,.56,-.25,.92,1.12,.1,0x15100e,flat);soft(0,1.2,.1,2.05,.14,.8,oak);box(0,.05,.3,1.7,.1,.9,0x8d8276,rock)
  for(let i=-1;i<=1;i++)rod([-.3,.14+.05*Math.abs(i),.02+i*.12],[.3,.14+.05*Math.abs(i),-.02+i*.1],.06,0x3a2116)
  for(let i=0;i<9;i++)put(cone,lit,r(-.24,.24),.28+r(0,.12),r(-.08,.12),r(.04,.09),r(.2,.44),r(.04,.08),pick([0xff8a26,0xffc34d,0xff6a1c]))
 })
}
// A villager in the proportions of the outdoor figures, standing or seated.
export const person=living(function(x,z,a,{coat=0x326558,trousers=0x5a3b28,hat=0,hair=0x64351d,apron=0,skirt=0,sit=false,size=1,beard=false,arm=0}={}){
 const s=size,low=sit?.36*s:0
 group(x,0,z,a,()=>{
  for(const k of [-1,1]){
   if(sit){rod([k*.1*s,.5*s,0],[k*.11*s,.5*s,.36*s],.075*s,trousers,flat);rod([k*.11*s,.48*s,.36*s],[k*.11*s,.1*s,.38*s],.06*s,trousers,flat);orbAt(k*.11*s,.06*s,.43*s,.07*s,.055*s,.13*s,dark)}
   else{rod([k*.1*s,.08*s,0],[k*.1*s,.84*s,0],.085*s,trousers,flat);orbAt(k*.1*s,.06*s,.05*s,.08*s,.06*s,.14*s,dark)}
   const hand=arm?[k*.2*s,(1.08+arm)*s-low,.38*s]:[k*.3*s,(sit?1.1:.86)*s-low,(sit?.36:.1)*s]
   rod([k*.22*s,1.3*s-low,0],[k*.3*s,1.08*s-low,.05*s],.065*s,0xffe6bf,flat);rod([k*.3*s,1.08*s-low,.05*s],hand,.055*s,0xffe6bf,flat)
   orbAt(...hand,.06*s,.06*s,.06*s,0xf0b083)
  }
  if(skirt)put(cone,flat,0,(sit?.92:.5)*s-low,0,.33*s,(sit?.4:.84)*s,.31*s,skirt)
  orbAt(0,1.12*s-low,0,.255*s,.34*s,.18*s,coat);cyl(0,.88*s-low,0,.235*s,.1*s,dark,flat)
  if(apron)box(0,.98*s-low,.17*s,.32*s,.62*s,.04*s,apron,flat,-.05)
  for(let i=0;i<3;i++)orbAt(0,(1+i*.1)*s-low,.185*s,.018*s,.018*s,.012*s,0xffbc47)
  const y=1.62*s-low
  cyl(0,1.43*s-low,0,.07*s,.12*s,0xe9a977,flat);orbAt(0,y,0,.18*s,.2*s,.175*s,0xf0b083);orbAt(0,y-.01*s,.175*s,.036*s,.032*s,.045*s,0xe59868)
  for(const k of [-1,1]){orbAt(k*.065*s,y+.03*s,.16*s,.017*s,.024*s,.012*s,0x2a1c14);orbAt(k*.178*s,y,0,.03*s,.045*s,.03*s,0xe9a977)}
  orbAt(0,y+.055*s,-.035*s,.19*s,.175*s,.175*s,hair)
  if(beard)orbAt(0,y-.13*s,.09*s,.13*s,.11*s,.09*s,hair)
  if(skirt)orbAt(0,y+.17*s,-.11*s,.085*s,.08*s,.085*s,hair)
  if(hat){cyl(0,y+.13*s,0,.27*s,.025*s,hat,flat);put(cone,flat,0,y+.22*s,0,.17*s,.18*s,.17*s,hat);cyl(0,y+.155*s,0,.172*s,.03*s,0xffbc47,flat);rod([.15*s,y+.17*s,-.02],[.2*s,y+.36*s,-.08],.014,0xf4e6c8,flat)}
 })
},'person')
export const cat=living(function(x,y,z,a,c=0xd8772e){
 group(x,y,z,a,()=>{orbAt(0,.1,0,.2,.1,.13,c);orbAt(.17,.15,.05,.075,.07,.07,c);for(const s of [-1,1])put(cone,flat,.17,.225,.05+s*.04,.022,.05,.022,c);hoop(-.03,.05,.02,.19,.028,tint(c,.8,.8),PI/2,0,0,flat)})
})
// Moving machinery is flushed into its own group so that it can turn.
export function machine(root,x,y,z,build,tick){
 flush(root);build()
 const part=new T.Group();flush(part);part.position.set(x,y,z);root.add(part)
 return (t,dt)=>tick(part,t,dt)
}
export function gear(radius,teeth,thick=.2){
 hoop(0,0,0,radius,radius*.09,oak,0,0,0,wood)
 for(let i=0;i<3;i++)box(0,0,0,radius*1.95,.13,.1,edge,wood,0,0,i*PI/3)
 for(let i=0;i<teeth;i++){const a=i*TAU/teeth;box((radius+.09)*cos(a),(radius+.09)*sin(a),0,.2,.075,thick,tint(0xc48a4c),wood,0,0,a)}
 cyl(0,0,0,.14,.4,iron,metal,PI/2)
}
