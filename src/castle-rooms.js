import {PI,TAU,sin,cos,r,pick,tint,put,box,soft,rod,beam,cyl,hoop,group,wood,rock,metal,lit,flat,cone} from './core.js'
import {oak,edge,dark} from './house.js'
import {panel,white} from './ornaments.js'
import {shell,entrance,casement,candle,chandelier,person,orbAt,plate,flowersIn,fireplace,picture,landscapePainting,daylight} from './furniture.js'
import {knight} from './castle-details.js'

const gold=0xe6b653
function pilaster(x,z,h,c=0xf1e2c4){box(x,.35,z,.8,.7,.8,0xb9a88c,rock);cyl(x,h/2,z,.27,h-.9,c,rock);for(const y of [.78,h-.72])cyl(x,y,z,.36,.16,gold,metal);box(x,h-.45,z,.84,.4,.84,c,rock)}
function banner(x,y,z,a,c,d){group(x,y,z,a,()=>{rod([-.55,0,.1],[.55,0,.1],.035,gold,metal);box(0,-1.15,.1,.95,2.3,.03,c,flat);for(const s of [-1,1])put(cone,flat,s*.24,-2.42,.1,.24,.32,.02,c,PI);box(0,-1.15,.12,.6,.6,.02,d,flat,0,0,PI/4);box(0,-1.15,.135,.3,.3,.02,gold,flat,0,0,PI/4)})}
export function throneHall(){
 const w=14,d=22,h=7
 shell(w,d,h,{wall:0xe9d9bb,stone:true,floor:0x9a8668,dado:false,ceiling:0x54331f})
 for(let i=0;i<5;i++)for(const s of [-1,1]){
  const z=-8+i*4
  pilaster(s*5.4,z,h);for(let k=0;k<10;k++){const a=PI*k/10,b=PI*(k+1)/10;if(i<4)beam([s*5.4,h-1.7+1.4*sin(a),z+2-2*cos(a)],[s*5.4,h-1.7+1.4*sin(b),z+2-2*cos(b)],.2,0xf1e2c4,rock)}
  if(i<4)for(const y of [3.1])casement(s*6.96,y,z+2,-s*PI/2,1.5,3.1,0x9b2f2c)
  banner(s*5.02,5,z,-s*PI/2,i%2?0x24406b:0x9b2f2c,i%2?0xfff3da:0x3f86c4)
  if(i<4)knight(s*6.2,z,-s*PI/2)
 }
 box(0,.012,.6,2,.02,20,0x9b2f2c,flat);for(const s of [-1,1])box(s*.9,.024,.6,.09,.02,20,gold,flat)
 // Stepped dais, throne and canopy.
 box(0,.1,-8.8,7,.2,4,0xd9c8a8,rock);box(0,.28,-9.3,5,.18,3,0xe5d6b8,rock)
 group(0,.37,-9.7,0,()=>{soft(0,.5,0,1.2,.22,.95,0x9b2f2c,flat);box(0,.22,0,1.3,.4,1,gold,metal);soft(0,1.35,-.42,1.15,1.6,.16,0x9b2f2c,flat);for(const s of [-1,1]){box(s*.66,1.35,-.42,.14,1.9,.2,gold,metal);orbAt(s*.66,2.4,-.42,.13,.13,.13,gold,metal);box(s*.64,.86,.05,.14,.12,.85,gold,metal);orbAt(s*.64,.9,.5,.12,.12,.12,gold,metal)}for(let i=0;i<5;i++)put(cone,metal,-.4+i*.2,2.35+(i===2?.14:0),-.42,.08,.34,.08,gold)})
 for(const s of [-1,1])rod([s*1.8,.3,-8.3],[s*1.8,4.6,-8.3],.07,gold,metal);box(0,4.7,-9.4,4,.22,2.6,0x7b2430,flat);for(let i=0;i<14;i++)put(cone,flat,-1.85+i*.285,4.45,-8.1,.14,.34,.03,i%2?gold:0x9b2f2c,PI)
 box(0,2.6,-10.9,3.6,4.2,.05,0x24406b,flat);for(let i=0;i<5;i++)for(let j=0;j<6;j++)box(-1.4+i*.7,.9+j*.7,-10.86,.16,.16,.02,gold,flat,0,0,PI/4)
 person(0,-9.45,0,{coat:0x24406b,trousers:0xf2ead5,hair:0x4b2c1c,beard:true,sit:true});for(let i=0;i<7;i++){const a=i*TAU/7;put(cone,metal,.13*cos(a),1.89,-9.48+.13*sin(a),.03,.12,.03,gold)}hoop(0,1.84,-9.48,.145,.025,gold,PI/2)
 // Banquet tables stand to either side of the carpet.
 for(const s of [-1,1]){soft(s*3.1,.8,1,1.2,.1,8,edge);box(s*3.1,.86,1,.55,.015,8.02,white,flat);for(let i=0;i<4;i++)box(s*3.1,.4,-2.3+i*2.2,.8,.78,.16,dark)
  for(const k of [-1,1])soft(s*3.1+k*1,.46,1,.4,.08,7.6,oak);for(const z of [-1.8,1,3.8])for(const k of [-1,1])box(s*3.1+k*1,.22,z,.3,.44,.12,dark)
  for(let i=0;i<7;i++){plate(s*3.1-.38,.86,-2.3+i*1.1);plate(s*3.1+.38,.86,-2+i*1.1);put(cone,metal,s*3.1-.36,.99,-1.95+i*1.1,.055,.2,.055,gold,PI)}
  for(const z of [-1.5,1,3.5]){candle(s*3.1,.87,z,.3);candle(s*3.1,.87,z+.2,.22)}orbAt(s*3.1,1,2.2,.32,.16,.22,0x9c5326);flowersIn(s*3.1,.87,-.3)}
 person(4.1,-1,-PI/2,{coat:0x7c2f5a,skirt:0x7c2f5a,hair:0xc98a3e,sit:true});person(-4.1,2.1,PI/2,{coat:0x3c6b52,hat:0x24516a,beard:true,sit:true});person(-2.1,-.9,-PI/2,{coat:0xb0772e,hair:0x422718,sit:true})
 for(const z of [-6,0,6])chandelier(0,4.9,z,1.15,14)
 picture(4.4,3.6,-10.95,0,1.9,2.3,landscapePainting)
 // Back door to the terrace, on the left behind the throne.
 group(-4.4,0,0,PI,()=>entrance(11));picture(-4.4,4.2,-10.95,0,1.7,1.7,landscapePainting)
 return {lights:[[0,5,.5,52],[0,4.6,-7,34],[0,4.6,7,30]],start:9,back:{x:-4.4,z:-9},stone:true,ground:(x,z)=>Math.abs(x)<2.5&&z<-7.8?.37:Math.abs(x)<3.5&&z<-6.8?.2:0}
}
export function mirrorHall(){
 const w=11,d=26,h=6.4
 shell(w,d,h,{wall:0xf7ecd6,floor:0xa8713f,dado:false,beams:false,ceiling:0xf2e4c6})
 for(let i=0;i<Math.floor(w/1.1);i++)for(let j=0;j<Math.floor(d/1.1);j++)box((i-4.5)*1.1,.012,(j-11)*1.1,.5,.015,.5,(i+j)%2?0x7a4a2a:0xc99258,flat,0,PI/4)
 for(let i=0;i<7;i++){
  const z=-10.8+i*3.6
  for(const s of [-1,1]){
   // Tall windows face equally tall mirrors across the hall.
   group(s*5.47,0,z,-s*PI/2,()=>{
    box(0,2.35,.03,1.7,3.7,.04,s>0?0xffffff:0xb9cfd6,s>0?daylight:metal);cyl(0,4.2,.03,.85,.04,s>0?0xffffff:0xb9cfd6,s>0?daylight:metal,PI/2)
    for(let k=1;k<5;k++)box(0,.5+k*.74,.07,1.7,.03,.03,gold,metal);for(const x of [-.28,.28])box(x,2.7,.07,.03,4.4,.03,gold,metal);for(const x of [-.9,.9])box(x,2.35,.08,.13,3.8,.13,gold,metal);box(0,.45,.1,1.95,.14,.2,gold,metal)
    for(let k=0;k<12;k++){const a=PI*k/12,b=PI*(k+1)/12;beam([.9*cos(a),4.2+.9*sin(a),.08],[.9*cos(b),4.2+.9*sin(b),.08],.13,gold,metal)}orbAt(0,5.2,.12,.22,.18,.08,gold,metal)
   })
   if(i<6){group(s*5.3,0,z+1.8,-s*PI/2,()=>{box(0,2.9,.02,.75,4.9,.22,0xb8695a,rock);for(const y of [.4,5.25])box(0,y,.06,.95,.3,.34,gold,metal);if(i%2){box(0,.6,.55,.6,1.2,.5,0xf4ecda,rock);orbAt(0,1.42,.55,.22,.2,.15,white,rock);orbAt(0,1.78,.55,.13,.17,.14,white,rock)}else{cyl(0,.75,.55,.05,1.5,gold,metal);cyl(0,.05,.55,.24,.1,gold,metal);for(let k=0;k<5;k++)candle(.28*cos(k*TAU/5),1.5,.55+.28*sin(k*TAU/5),.16);hoop(0,1.5,.55,.28,.025,gold,PI/2)}})}
  }
 }
 // Gilded cove and a painted sky overhead.
 for(const s of [-1,1]){box(s*5.3,5.85,0,.5,.22,d,gold,metal);for(let i=0;i<40;i++)orbAt(s*5.05,5.7,-12.6+i*.65,.09,.13,.12,gold,metal)}
 for(const z of [-8,0,8]){panel(0,h-.02,z,7,6,(c,W,H)=>{const g=c.createRadialGradient(W/2,H/2,30,W/2,H/2,W*.6);g.addColorStop(0,'#fff1c4');g.addColorStop(.45,'#9cc6e2');g.addColorStop(1,'#4c7fb0');c.fillStyle=g;c.fillRect(0,0,W,H);for(let i=0;i<34;i++){c.fillStyle='rgba(255,'+(230+i%3*8)+','+(205+i%4*10)+',.33)';c.beginPath();c.ellipse(W/2+Math.cos(i*2.4)*W*(.2+.25*((i*7)%10)/10),H/2+Math.sin(i*2.4)*H*(.2+.25*((i*7)%10)/10),90,42,i,0,7);c.fill()}c.strokeStyle='#e6b653';c.lineWidth=22;c.strokeRect(11,11,W-22,H-22)},PI/2);}
 for(const z of [-8.5,-4.2,0,4.2,8.5])for(const s of [-1,1])group(s*2.1,3.9,z,0,()=>{
  rod([0,.6,0],[0,2.5,0],.02,gold,metal);for(const [y,R,n] of [[0,.62,10],[.42,.38,6]]){hoop(0,y,0,R,.03,gold,PI/2);for(let i=0;i<n;i++){const a=i*TAU/n;candle(R*cos(a),y+.02,R*sin(a),.12);orbAt(R*cos(a),y-.1,R*sin(a),.028,.06,.028,0xe8f5fb,metal);rod([R*cos(a),y,R*sin(a)],[0,y+.5,0],.008,gold,metal)}}for(let i=0;i<10;i++)orbAt(.24*cos(i*2.4),-.22-(i%3)*.1,.24*sin(i*2.4),.03,.06,.03,0xe8f5fb,metal);orbAt(0,-.5,0,.07,.1,.07,0xe8f5fb,metal)
 })
 box(0,.02,0,2.1,.02,23,0x24406b,flat);for(const s of [-1,1])box(s*.95,.03,0,.1,.02,23,gold,flat)
 // Grand piano and a dancing couple at the far end.
 group(2.9,0,-9.6,-.5,()=>{soft(0,.85,0,1.5,.3,2,0x17120f,metal);box(0,.98,1.02,1.3,.06,.3,white,flat);for(let i=0;i<14;i++)if(i%7!==2&&i%7!==6)box(-.58+i*.09,1.02,.97,.045,.03,.18,0x17120f,flat);for(const [x,z] of [[-.6,.8],[.6,.8],[0,-.8]])cyl(x,.36,z,.06,.72,0x17120f);beam([-.7,1.05,-.2],[.5,1.85,-.2],.05,0x17120f,metal,1.7);soft(0,.5,1.65,.6,.1,.4,0x9b2f2c,flat);for(const s of [-1,1])box(s*.22,.23,1.65,.05,.46,.3,0x17120f)})
 person(2.12,-8.15,PI-.5,{coat:0x1c2330,trousers:0x1c2330,hair:0xbdb6ac,sit:true})
 person(-2.2,-5,1.2,{coat:0x9b2f2c,trousers:0xf2ead5,hair:0x422718,arm:.2});person(-1.5,-4.75,1.2+PI,{coat:0xf0dba6,skirt:0xf0dba6,hair:0xc98a3e,arm:.2})
 for(let i=0;i<7;i++)orbAt(0,2.6,-12.8,.5-i*.05,.7-i*.07,.05+i*.012,gold,metal);picture(-2.8,3,-12.95,0,1.8,2.4,landscapePainting);picture(2.8,3,-12.95,0,1.8,2.4,landscapePainting)
 return {lights:[[0,4.2,1,46],[0,4,-8,32],[0,4,9,30]],start:11}
}
