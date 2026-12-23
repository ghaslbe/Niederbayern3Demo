import * as T from 'three'
import {living,PI,TAU,sin,cos,r,pick,tint,undisturbed,group,put,ball,box,soft,lump,rod,beam,cyl,hoop,log,shade,wood,rock,metal,lit,flat,cone} from './core.js'
import {oak,edge,dark,brass,iron,masonry} from './house.js'
import {sites,height,stream} from './map.js'
import {panel,lettering,lantern,dormer,blooms,leaf,blue,white,copper} from './ornaments.js'

// Place yard pieces in the coordinates of their building, resting on the terrain.
function on(id,u,v,angle,fn){
 const {x,z,turn}=sites[id]
 group(u,Math.max(0,height(x+u*cos(turn)+v*sin(turn),z-u*sin(turn)+v*cos(turn))),v,angle,fn)
}
export function flowerBox(x,y,z,w){
 box(x,y,z,w,.2,.28,oak)
 const n=Math.round(w/.11)
 for(let i=0;i<n;i++){
  const u=x+(i-(n-1)/2)*.1,v=y+r(.12,.2)
  lump(u,v,z,.11,.1,.12,tint(leaf))
  put(ball,flat,u,v+.1,z+r(-.09,.12),.055,.055,.055,pick(blooms))
 }
}
export const hen=living(function(color,comb=1){
 shade(0,0,.34)
 for(const s of [-1,1])rod([.02,0,s*.06],[0,.16,s*.05],.012,0xe0983a,flat)
 lump(0,.27,0,.2,.14,.13,color,flat)
 lump(-.17,.37,0,.09,.14,.05,color,flat)
 lump(.16,.4,0,.075,.11,.07,color,flat)
 box(.17,.52,0,.09*comb,.07*comb,.03,0xd52f22,flat)
 box(.25,.42,0,.07,.03,.03,0xf0a93c,flat)
})
export const cow=living(function(){
 const coat=0xa9552c
 shade(0,0,1.35,.72)
 soft(0,.98,0,1.55,.68,.64,coat,flat)
 for(const [x,y,z,w,h,d] of [[-.35,1.1,.31,.42,.34,.06],[.38,.92,.31,.3,.36,.06],[.1,1.1,-.31,.5,.32,.06],[-.1,1.31,0,.46,.06,.46]])lump(x,y,z,w*.6,h*.6,d,white,flat)
 for(const x of [-.6,.6])for(const z of [-.2,.2]){
  box(x,.42,z,.15,.62,.15,white,flat);box(x,.06,z,.17,.12,.17,dark,flat)
 }
 beam([.65,1.12,0],[1.02,1.3,0],.34,coat,flat)
 soft(1.2,1.33,0,.46,.3,.3,white,flat);soft(1.44,1.27,0,.13,.22,.25,0xe2a996,flat)
 for(const s of [-1,1]){
  box(1.05,1.42,s*.23,.09,.09,.2,coat,flat)
  beam([1.08,1.47,s*.11],[1.13,1.65,s*.2],.045,0xeadfbe,flat)
  put(ball,flat,1.32,1.41,s*.145,.03,.035,.02,0x20160f)
 }
 rod([-.78,1.22,0],[-.86,.62,0],.025,coat,flat);lump(-.86,.55,0,.05,.1,.05,white,flat)
 hoop(.86,1.2,0,.24,.03,0x8b2f22,0,PI/2,0,flat)
 put(cone,metal,.92,.93,0,.075,.13,.075,brass)
})
export function haystack(size){
 shade(0,0,size*1.4)
 put(cone,wood,0,size*.8,0,size*.8,size*1.6,size*.8,0xe0b04d)
 lump(0,size*1.65,0,size*.55,size*.32,size*.55,0xe9bd5c,wood)
 for(let i=0;i<34;i++){
  const a=r(0,TAU),t=rand01(),d=size*(.82-.24*t)
  beam([d*cos(a),size*(.1+1.45*t),d*sin(a)],[(d+.12)*cos(a+.1),size*(.1+1.45*t)-.24,(d+.12)*sin(a+.1)],.035,tint(0xf0c866),wood)
 }
 rod([0,size*1.5,0],[0,size*2.25,0],.035,oak)
}
const rand01=()=>r(0,1)
function sunflower(x,z,h){
 rod([x,0,z],[x,h,z],.025,0x57772e,flat)
 for(const s of [-1,1])lump(x+s*.13,h*(.5+s*.1),z,.15,.03,.09,leaf,flat)
 cyl(x,h,z+.05,.1,.05,0x5b371d,flat,PI/2-.2)
 for(let i=0;i<10;i++){
  const a=i*TAU/10
  put(ball,flat,x+.15*cos(a),h+.15*sin(a),z+.04,.075,.075,.025,0xffc52e)
 }
}
function milkCan(x,z){
 cyl(x,.25,z,.15,.5,0xaeb5b8,metal);cyl(x,.55,z,.09,.14,0xaeb5b8,metal);cyl(x,.63,z,.115,.05,0x888f94,metal)
 hoop(x,.42,z,.155,.018,0x7d8589,PI/2);shade(x,z,.34)
}
function millstone(x,y,z,radius,rx=0,ry=0,rz=0){
 cyl(x,y,z,radius,.17,0xaea69a,rock,rx,ry,rz)
 cyl(x,y,z,radius*.22,.19,0x4b4139,flat,rx,ry,rz)
}
function sack(x,z,y=0){
 lump(x,y+.34,z,.28,.38,.25,tint(0xe4c69a,.94,1.06),wood);cyl(x,y+.69,z,.08,.11,oak)
}
export function farmDetails(){
 undisturbed(()=>{
  // Sunflowers behind the cabbages, scarecrow over the pumpkins.
  for(let i=0;i<6;i++)sunflower(-4.88+i*.5,4.79,r(1.45,1.95))
  group(4.78,0,3.35,-.25,()=>{
   shade(0,0,.6)
   rod([0,0,0],[0,1.95,0],.045,oak);rod([-.72,1.42,0],[.72,1.42,0],.04,oak)
   soft(0,1.18,0,.44,.66,.24,0x35618e,flat)
   for(const s of [-1,1]){
    soft(s*.42,1.42,0,.5,.17,.18,0x35618e,flat)
    for(let k=-1;k<=1;k++)beam([s*.66,1.42,k*.04],[s*.86,1.36+k*.06,k*.08],.03,0xf0c866,wood)
    box(s*.1,1.24,.13,.13,.13,.02,s>0?0xc7372c:0xe6a43e,flat)
   }
   lump(0,1.79,0,.17,.2,.17,0xe7c78f,wood)
   for(const s of [-1,1])box(s*.06,1.83,.165,.03,.035,.02,0x22170f,flat)
   cyl(0,1.95,0,.31,.035,0x7c5530);put(cone,wood,0,2.07,0,.17,.23,.17,0x7c5530)
  })
  // Bench and milk cans under the front windows.
  soft(2.35,.46,2.86,1.42,.09,.38,edge)
  for(const s of [-1,1])box(2.35+s*.55,.22,2.86,.1,.44,.32,dark)
  cyl(2.02,.6,2.86,.12,.19,0xb9c1c4,metal);hoop(2.02,.68,2.86,.12,.014,iron,PI/2)
  milkCan(-1.62,2.9);milkCan(-2.02,2.84);milkCan(-1.83,3.18)
  // Cartwheel and tools lean against the wall; maize dries below the eaves.
  group(-3.02,.62,2.72,0,()=>{
   hoop(0,0,0,.55,.06,oak,-.16,0,0,wood)
   for(let i=0;i<4;i++)box(0,0,0,.06,1.06,.05,edge,wood,-.16,0,i*PI/4)
   cyl(0,0,.02,.11,.16,iron,metal,PI/2-.16)
  })
  for(const [x,c] of [[1.28,0],[-1.3,1]]){
   rod([x,.03,2.95],[x+.05,1.75,2.5],.025,edge)
   if(c)for(let k=-1;k<=1;k++)rod([x+.05+k*.07,1.72,2.51],[x+.06+k*.08,2.05,2.45],.014,iron,metal)
   else for(let k=-2;k<=2;k++)rod([x+.05+k*.07,1.75,2.5],[x+.05+k*.07,1.75,2.6],.012,iron,metal)
  }
  for(const s of [-1,1])for(let i=0;i<4;i++){
   const x=s*(1.35+i*.62)
   rod([x,2.82,2.72],[x,2.62,2.72],.012,dark)
   for(let k=0;k<3;k++)lump(x+(k-1)*.055,2.52-k%2*.05,2.72,.045,.13,.045,tint(0xf0b32c),flat)
  }
  // Hayloft hatch and hoist in either gable.
  for(const s of [-1,1])group(s*3.5,0,0,s*PI/2,()=>{
   box(0,3.86,.17,1.02,1.02,.08,dark);box(0,3.86,.2,.84,.86,.07,0x2b1a10,flat)
   for(let i=0;i<16;i++)beam([r(-.38,.38),r(3.45,3.72),.2],[r(-.42,.42),r(3.35,3.6),.44],.05,tint(0xf0c866),wood)
   for(const k of [-1,1])box(k*.72,3.86,.21,.4,.92,.07,0x44655a)
   beam([0,4.72,0],[0,4.72,.78],.12,oak);hoop(0,4.58,.66,.09,.022,iron)
   rod([0,4.5,.66],[0,2.95,.66],.014,0xd9b67c,flat)
   flowerBox(0,.98,.28,1.24)
  })
  on(1,6.4,-.7,-.5,()=>{
   // Hen house on legs with a little ramp.
   shade(0,0,1.15,.95)
   for(const x of [-.5,.5])for(const z of [-.36,.36])box(x,.24,z,.09,.48,.09,dark)
   box(0,.83,0,1.22,.76,.92,0xa94634);box(0,.74,.47,.34,.46,.03,0x24160e,flat)
   for(const s of [-1,1])box(s*.42,.86,.47,.24,.22,.03,0xffbb4a,lit)
   for(const s of [-1,1])box(0,1.35,s*.27,1.44,.07,.72,0x6d4a30,wood,s*.62)
   beam([0,.5,.5],[0,.03,1.25],.05,edge,wood,.32)
   for(let i=1;i<5;i++)box(0,.5-.094*i+.04,.5+.15*i,.3,.03,.04,dark)
  })
  for(const [x,z,a,c] of [[1.48,3.15,.5,0xb4562a],[-1.38,4.35,2.5,0xf6ead2],[-1.5,5.7,-.6,0x8d3f22],[1.62,5.65,3.6,0xf6ead2],[1.35,4.35,1.3,0xc98a3e]])on(1,x,z,a,()=>hen(c))
  on(1,5.75,.75,.9,()=>hen(0x2e4f45,1.7))
  on(1,1.1,-5.2,0,()=>haystack(.9));on(1,2.9,-6.1,0,()=>haystack(.75))
  on(1,5.1,-4.1,.5,cow);on(1,7.4,-3.1,2.6,cow)
 })
}
export function windmillDetails(){
 undisturbed(()=>{
  soft(0,2.78,2.02,1.5,.46,.3,dark);panel(0,2.78,2.176,1.4,.37,lettering('Windmühle','#ffdc8c','#5b2a1e','bold 104px Georgia'))
  for(const s of [-1,1])lantern(s*1.06,1.85,2.3)
  // Tail pole and braces used to turn the cap into the wind.
  beam([0,6.2,-1.9],[0,.45,-4.5],.19,oak)
  for(const s of [-1,1]){beam([s*1.45,6.1,-1.25],[0,1.5,-4.05],.11,dark);beam([0,.42,-4.45],[s*.65,.02,-4.75],.1,dark)}
  shade(0,-4.5,.9)
  hoop(0,1,-4.42,.34,.05,edge,.42,0,0,wood)
  // Roses climb around the shady side of the tower.
  for(let i=0;i<150;i++){
   const t=rand01(),a=-1.95+(1-t*.7)*r(-.62,.62)+.35*sin(t*5),y=.25+4.1*t**1.25,d=2.27*(1-.32*y/6.35)+.05
   lump(d*sin(a),y,d*cos(a),.17,.15,.13,tint(leaf,.68,1.2),flat)
   if(i%4===0)put(ball,flat,(d+.13)*sin(a),y+.05,(d+.13)*cos(a),.07,.07,.07,pick([0xe8516b,0xf5a3ae,0xfff0e4]))
  }
  for(let i=0;i<9;i++){
   const a=2.1+i*.2,h=r(.8,1.35),x=2.62*sin(a),z=2.62*cos(a)
   rod([x,0,z],[x,h,z],.02,leaf,flat)
   for(let k=0;k<5;k++)put(ball,flat,x+.05*cos(k*2.4),h*(.45+k*.13),z+.05*sin(k*2.4),.08,.065,.08,pick([0xd8456b,0xf6b2c0,0x9b2f5c]))
  }
  on(2,-3.5,.25,0,()=>{
   shade(0,0,.9);millstone(0,.1,0,.62);millstone(.06,.29,.03,.58);millstone(.72,.5,.05,.55,0,0,PI/2-.25)
  })
  on(2,-3.55,4.15,.55,()=>{
   // Wheelbarrow loaded with flour.
   shade(0,0,1.15,.6)
   box(0,.5,0,1.05,.08,.66,edge);for(const s of [-1,1]){
    box(0,.63,s*.34,1.05,.22,.06,oak);beam([-1.25,.62,s*.28],[.85,.4,s*.13],.07,dark);box(-.35,.25,s*.27,.07,.5,.07,dark)
   }
   hoop(.82,.29,0,.27,.045,oak,0,0,0,wood);for(let i=0;i<3;i++)box(.82,.29,0,.05,.52,.04,edge,wood,0,0,i*PI/3)
   sack(-.22,-.02,.5);sack(.27,.04,.5)
  })
  // Sheaves waiting beside the field.
  for(const [u,v] of [[-3.7,-1.6],[-2.75,-2.75],[-4.3,-2.75]])on(2,u,v,r(0,2),()=>{
   shade(0,0,.75)
   for(let k=0;k<15;k++){
    const a=k*TAU/15
    beam([.34*cos(a),.02,.34*sin(a)],[-.2*cos(a),1.2,-.2*sin(a)],.07,tint(0xe0b04d),wood)
    put(ball,flat,-.24*cos(a),1.27,-.24*sin(a),.06,.15,.06,tint(0xf4c654))
   }
   hoop(0,.74,0,.13,.03,0x9b6a2e,PI/2,0,0,wood)
  })
 })
}
const duck=living(function(x,z,a,drake){
 group(x,-.17,z,a,()=>{
  lump(0,.1,0,.25,.13,.15,drake?0xb9b3a8:0x9a7044,flat);lump(-.22,.17,0,.09,.06,.07,drake?0x2a2824:0x6d4c2c,flat)
  lump(.19,.27,0,.085,.1,.08,drake?0x1f6b45:0x8a623a,flat);box(.29,.25,0,.12,.035,.075,0xf0ac34,flat)
  if(drake)hoop(.17,.19,0,.07,.018,white,PI/2,0,0,flat)
 })
})
export function watermillDetails(){
 undisturbed(()=>{
  const {x,z}=sites[4]
  group(x,0,z,0,()=>{
   for(const k of [-2.2,0,2.2])flowerBox(k,2.72,2.86,1)
   group(3.638,0,0,PI/2,()=>{
    for(const k of [-1.71,1.71])flowerBox(k,2.88,.33,.86)
    // Sack hoist over the stacked millstones.
    box(0,5.05,.17,.94,.96,.08,dark);for(let i=-2;i<=2;i++)box(i*.165,5.05,.22,.155,.86,.06,tint(0x39716c))
    beam([0,5.92,-.2],[0,5.92,1.36],.17,oak);beam([0,5.25,.12],[0,5.86,.8],.1,dark)
    cyl(0,5.72,1.2,.14,.1,iron,metal,0,0,PI/2);rod([0,5.7,1.2],[0,3.78,1.2],.018,0xd9b67c,flat)
    lump(0,3.42,1.2,.29,.4,.27,0xe4c69a,wood);cyl(0,3.8,1.2,.08,.12,oak)
    for(const [u,d,q] of [[-1.35,.36,-.2],[-1.05,.6,-.26]])millstone(u,.6,d,.6,PI/2+q)
    for(let row=0;row<3;row++)for(let i=0;i<6-row;i++)log([.45+i*.28+row*.14,.17+row*.24,.2],[.45+i*.28+row*.14,.17+row*.24,.95],.135)
    shade(1.1,.55,1.2,.7)
   })
   for(const s of [-1,1])lantern(s*1.22,1.82,2.85)
   // Name board above the double door.
   soft(0,2.53,2.76,1.98,.36,.1,dark);panel(0,2.53,2.816,1.88,.29,lettering('Bachmühle','#ffdc8c','#23443a','bold 84px Georgia'))
   // Broom, grain scoop and a sleeping cat on the barrels.
   rod([1.28,.05,3],[1.36,1.45,2.72],.024,edge);put(cone,wood,1.275,.16,3.02,.15,.32,.09,0xd9aa52)
   group(-2.87,.96,3.49,.5,()=>{
    lump(0,.1,0,.23,.11,.17,0xd8772e,flat);lump(.17,.15,.07,.09,.085,.085,0xe08a42,flat)
    for(const s of [-1,1])box(.18,.24,.07+s*.05,.04,.05,.03,0xd8772e,flat)
    hoop(-.02,.05,.02,.22,.035,0xb95a1f,PI/2,0,0,flat)
   })
   // Water trough and hand pump beside the yard.
   group(4.95,0,2.2,.15,()=>{
    shade(0,0,1.1,.7)
    soft(0,.3,0,1.6,.52,.68,0x9b9389,rock);box(0,.565,0,1.36,.02,.46,0x2f8a96,metal)
    box(-.98,.72,0,.2,1.44,.2,oak);cyl(-.98,1.5,0,.15,.12,dark)
    rod([-.98,1.05,0],[-.48,1,0],.04,iron,metal);rod([-1.02,1.38,0],[-1.5,1.05,0],.03,iron,metal)
   })
  })
  for(const [v,off,a,d] of [[22.35,.5,1.9,true],[22.9,-.25,1.5,false],[14.4,.4,1.2,false],[13.7,-.2,1.7,true],[13.5,.75,1.4,false]])duck(stream(v)+off,v,a,d)
 })
}
export function schoolDetails(palette){
 undisturbed(()=>{
  for(const s of [-1,1]){
   dormer(palette,s*2.95,.38,.1,false)
   lantern(s*1.08,2.05,3)
   flowerBox(s*3.88,3.13,3,1.24)
   rod([-5.4,4.88,s*3.27],[5.4,4.88,s*3.27],.075,copper,metal)
   for(const k of [-1,1]){rod([k*4.95,4.85,s*3.22],[k*4.95,4.5,s*2.78],.05,copper,metal);rod([k*4.95,4.5,s*2.78],[k*4.95,.3,s*2.78],.05,copper,metal)}
   // Children's paper stars and suns in the classroom windows.
   for(const [x,y,c] of [[2.02,1.96,0xd8452f],[2.36,1.6,0x3f86c4],[3.72,1.92,0x4f8a43],[4.05,1.62,0xd8452f]])
    for(let k=0;k<3;k++)box(s*x,y,2.86,.2,.065,.015,c,flat,0,0,k*PI/3)
  }
  // White and blue lozenge flag, drawn as a woven panel on both sides.
  group(-4.75,0,7.15,.3,()=>{
   shade(0,0,.55);masonry(0,.14,0,.42,.3,.42)
   cyl(0,2.95,0,.055,5.7,0xf0e3c6,wood);put(ball,metal,0,5.86,0,.11,.11,.11,brass)
   for(const s of [-1,1])group(.8,4.92,s*.014,s>0?0:PI,()=>panel(0,0,0,1.5,1.06,(ctx,w,h)=>{
    ctx.fillStyle='#fff8ea';ctx.fillRect(0,0,w,h);ctx.fillStyle='#3f86c4'
    const a=w/6,b=h/3
    for(let i=-1;i<8;i++)for(let j=-1;j<5;j++){
     const u=i*a+(j%2?a/2:0),v=j*b
     ctx.beginPath();ctx.moveTo(u,v);ctx.lineTo(u+a/2,v+b/2);ctx.lineTo(u,v+b);ctx.lineTo(u-a/2,v+b/2);ctx.fill()
    }
   }))
  })
  // Outdoor blackboard.
  group(-1.62,0,4.15,.22,()=>{
   shade(0,0,.75)
   for(const s of [-1,1])beam([s*.62,0,.12],[s*.44,1.9,-.05],.075,oak)
   beam([0,0,-.62],[0,1.85,-.08],.07,oak)
   soft(0,1.22,.06,1.36,.92,.06,edge)
   panel(0,1.22,.096,1.22,.78,(ctx,w,h)=>{
    ctx.fillStyle='#24382f';ctx.fillRect(0,0,w,h);ctx.fillStyle='#fbf4df'
    ctx.font='bold 150px Georgia';ctx.fillText('A B C',60,180)
    ctx.font='105px Georgia';ctx.fillText('1 + 1 = 2',60,330)
    ctx.strokeStyle='#ffd36b';ctx.lineWidth=9;ctx.beginPath();ctx.arc(645,370,48,0,7);ctx.stroke()
   })
   box(0,.74,.13,1.1,.04,.1,oak);box(-.2,.78,.13,.12,.03,.03,white,flat)
  })
  // Sandpit, seesaw, satchels and a ball, clear of the hopscotch squares.
  group(-3.75,0,3.72,0,()=>{
   for(const s of [-1,1]){box(0,.1,s*.55,1.9,.2,.1,oak);box(s*.95,.1,0,.1,.2,1.2,oak)}
   box(0,.07,0,1.8,.1,1.02,0xe8cc8d,rock)
   put(cone,rock,.35,.27,-.1,.24,.32,.24,0xdfbf7c);put(cone,rock,.35,.5,-.1,.13,.2,.13,0xdfbf7c)
   cyl(-.42,.23,.16,.1,.2,0xc7372c,flat);hoop(-.42,.33,.16,.1,.012,iron,PI/2);box(-.05,.14,.28,.3,.025,.07,blue,flat,0,.5)
  })
  group(3.9,0,3.85,.08,()=>{
   shade(0,0,1.2,.45);put(cone,wood,0,.24,0,.2,.48,.2,dark)
   beam([-1.2,.26,0],[1.2,.74,0],.09,0xc7372c,wood,.28)
   for(const s of [-1,1]){rod([s*.86,.5+s*.17,0],[s*.86,.82+s*.17,0],.022,iron,metal);rod([s*.86,.82+s*.17,-.16],[s*.86,.82+s*.17,.16],.022,iron,metal)}
  })
  for(const [x,c] of [[-4.1,0x8a4a26],[-3.5,0x35618e],[2.9,0xa93a2a]]){
   soft(x,.77,5.55,.36,.34,.17,c,flat);soft(x,.86,5.65,.38,.18,.04,tint(c,.7,.72),flat)
   for(const s of [-1,1])box(x+s*.09,.76,5.68,.035,.05,.02,brass,metal)
  }
  for(let i=0;i<3;i++)box(4.05,.625+i*.055,5.52,.3,.05,.22,[0x2f6b4f,0xe6a43e,0x7b2f3b][i],flat,0,i*.25)
  put(ball,flat,-2.35,.17,6.9,.17,.17,.17,0xd8452f)
  // Vine on the sunny side wall.
  group(4.92,0,0,PI/2,()=>{for(let i=0;i<120;i++){
   const t=rand01(),x=-2.05+t*.5+r(-.42,.42)*(1-t*.4)
   lump(x,.3+4*t,.08,.17,.16,.09,tint(leaf,.65,1.2),flat);if(i%9===0)lump(x,.3+4*t,.18,.07,.12,.07,0x59306b,flat)
  }})
 })
}
