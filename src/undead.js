import {sin,cos,hypot} from './math.js'

// Behaviour of the few undead that haunt the walks. They climb out of the
// ground, shamble about, follow a walker they notice and fall when shot.
export const crowd=5,rising=1.9,falling=2.6
const turnTo=(a,b,most)=>{const d=Math.atan2(sin(b-a),cos(b-a));return a+Math.max(-most,Math.min(most,d))}
export function horde({ground,free,random=Math.random}){
 const all=Array.from({length:crowd},(_,i)=>({x:0,z:0,y:0,az:0,state:'gone',time:3+i*4,pace:0,goal:0,rest:0,moan:random()*6,bite:0}))
 function appear(z,player){
  // Never right in front of the walker's feet, never on top of each other.
  for(let i=0;i<14;i++){
   const a=random()*2*Math.PI,d=15+random()*19,u=player.x+d*sin(a),v=player.z+d*cos(a)
   if(!free(u,v)||Math.abs(ground(u,v)-ground(player.x,player.z))>7||all.some(o=>o!==z&&o.state!=='gone'&&hypot(o.x-u,o.z-v)<5))continue
   Object.assign(z,{x:u,z:v,y:ground(u,v),az:Math.atan2(u-player.x,v-player.z),state:'rise',time:0,pace:0,goal:random()*6.28,rest:2,bite:0})
   return
  }
  z.time=1
 }
 function shamble(z,dt,want,speed){
  z.az=turnTo(z.az,want,dt*1.9);z.pace+=(speed-z.pace)*(1-Math.exp(-dt*3))
  // Feel for a way around trees and houses.
  for(const side of [0,.6,-.6,1.2,-1.2,1.9,-1.9]){
   const a=z.az+side,u=z.x-sin(a)*z.pace*dt,v=z.z-cos(a)*z.pace*dt
   if(!free(z.x-sin(a)*.45,z.z-cos(a)*.45)||ground(z.x-sin(a)*.5,z.z-cos(a)*.5)-z.y>.8)continue
   z.x=u;z.z=v;if(side)z.az=turnTo(z.az,a,dt*3);break
  }
  z.y+=(ground(z.x,z.z)-z.y)*(1-Math.exp(-dt*12))
 }
 return {all,
  // Returns what happened, for sound and for the walker being shoved.
  update(dt,player){
   const events=[]
   for(const z of all){
    z.time+=z.state==='gone'?-dt:dt
    if(z.state==='gone'){if(z.time<=0)appear(z,player);continue}
    if(z.state==='fall'){if(z.time>falling){z.state='gone';z.time=9+random()*12}continue}
    if(z.state==='rise'){if(z.time>rising){z.state='walk';z.time=0}continue}
    const dx=player.x-z.x,dz=player.z-z.z,d=hypot(dx,dz)
    if(d>75){z.state='gone';z.time=1+random()*3;continue}
    z.bite-=dt;z.moan-=dt
    if(z.moan<0){z.moan=5+random()*8;if(d<30)events.push({kind:'moan',z})}
    if(d<24){
     shamble(z,dt,Math.atan2(-dx,-dz),d<.95?0:1.35)
     if(d<1.15&&z.bite<=0){z.bite=2.4;events.push({kind:'grab',z,x:dx/(d||1),z2:dz/(d||1)})}
    }else{
     if((z.rest-=dt)<0){z.rest=3+random()*5;z.goal=random()*6.28}
     shamble(z,dt,z.goal,.55)
    }
    for(const o of all)if(o!==z&&o.state==='walk'){
     const u=z.x-o.x,v=z.z-o.z,e=hypot(u,v)
     if(e<.9&&e>0&&free(z.x+u/e*dt,z.z+v/e*dt)){z.x+=u/e*dt;z.z+=v/e*dt}
    }
   }
   return events
  },
  hit(i){
   const z=all[i]
   if(z.state!=='walk'&&z.state!=='rise')return false
   z.state='fall';z.time=0;return true
  },
  clear(){all.forEach((z,i)=>{z.state='gone';z.time=3+i*4})}
 }
}
