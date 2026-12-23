import * as T from 'three'
import {PI,TAU,sin,cos,r,pick,tint,undisturbed,canvas,texture,group,put,ball,box,soft,lump,rod,beam,cyl,hoop,log,shade,wood,rock,metal,lit,flat,cone} from './core.js'
import {roof,gable,windowFrame,masonry,oak,edge,dark,brass,iron} from './house.js'

const cream=0xfff3da,stone=0xe9d8b8
export const blue=0x3f86c4,white=0xfff8ea,copper=0x37786b,leaf=0x55752f
export const blooms=[0xe43721,0xffd376,0xff6722,0xf7e9f0]

// A painted panel that follows the current group, unlike a free-standing mesh.
export function panel(x,y,z,w,h,paint,rx=0){
 const ctx=canvas(768,Math.round(768*h/w))
 paint(ctx,768,ctx.canvas.height)
 put(new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({map:texture(ctx),roughness:.9}),x,y,z,1,1,1,0xffffff,rx)
}
export function lettering(text,color,background,font){
 return (ctx,w,h)=>{
  ctx.fillStyle=background;ctx.fillRect(0,0,w,h)
  ctx.strokeStyle=color;ctx.lineWidth=5;ctx.strokeRect(8,8,w-16,h-16)
  ctx.fillStyle=color;ctx.textAlign='center';ctx.textBaseline='middle'
  ctx.font=font;ctx.fillText(text,w/2,h*.54,w-60)
 }
}
export function lantern(x,y,z){
 group(x,y,z,0,()=>{
  beam([0,.33,-.24],[0,.33,.03],.045,iron,metal)
  put(cone,metal,0,.22,0,.15,.12,.15,iron)
  box(0,0,0,.18,.3,.18,0xffd873,lit)
  for(const s of [-1,1])for(const t of [-1,1])box(s*.095,0,t*.095,.026,.33,.026,iron,metal)
  box(0,-.17,0,.24,.05,.24,iron,metal)
 })
}
function wreath(x,y,z,size,flowers=true,lying=false){
 group(x,y,z,0,()=>{
  for(let i=0;i<18;i++){
   const a=i*TAU/18,u=size*cos(a),v=size*sin(a)
   const at=(k,d)=>lying?[u*k,d,v*k]:[u*k,v*k,d]
   lump(...at(1,0),size*.2,size*.2,size*.2,tint(leaf),flat)
   if(flowers&&i%2)put(ball,flat,...at(1.04,size*.18),size*.1,size*.1,size*.1,pick(blooms))
  }
 })
}
export function antlers(x,y,z){
 group(x,y,z,0,()=>{
  soft(0,-.04,0,.22,.3,.06,oak)
  for(const s of [-1,1]){
   beam([0,.02,.06],[s*.24,.12,.12],.045,cream,flat)
   beam([s*.24,.12,.12],[s*.36,.42,.1],.04,cream,flat)
   beam([s*.24,.12,.12],[s*.18,.33,.17],.034,cream,flat)
   beam([s*.31,.29,.11],[s*.47,.36,.14],.03,cream,flat)
  }
 })
}
export function weathercock(x,y,z){
 group(x,y,z,.5,()=>{
  cyl(0,.5,0,.03,1.1,iron,metal)
  for(const a of [0,PI/2])beam([-.3*cos(a),.62,-.3*sin(a)],[.3*cos(a),.62,.3*sin(a)],.03,iron,metal)
  lump(0,1.18,0,.21,.15,.06,brass,metal)
  lump(.21,1.34,0,.085,.1,.05,brass,metal)
  box(.31,1.33,0,.08,.03,.03,0xe88732,flat)
  box(.21,1.46,0,.1,.07,.03,0xc23322,flat)
  for(let i=0;i<3;i++)beam([-.13,1.18,0],[-.4+i*.06,1.27+i*.12,0],.055,brass,metal)
 })
}
function pretzel(x,y,z){
 for(const s of [-1,1])hoop(x+s*.058,y,z,.06,.021,0x9a4e1c,PI/2,0,0,flat)
 hoop(x,y,z+.055,.06,.021,0xa9581f,PI/2,0,0,flat)
}
function laidTable(){
 // White and blue runner under the mugs, with supper on a wooden board.
 for(let i=0;i<14;i++)for(let j=0;j<5;j++)
  box((i-6.5)*.15,.974,(j-2)*.112,.15,.018,.112,(i+j)%2?blue:white,flat)
 cyl(0,1,.03,.2,.035,edge,wood)
 pretzel(-.05,1.035,-.03);pretzel(.07,1.05,.06)
 for(const s of [-1,1]){
  cyl(s*.87,.995,-.12,.13,.025,white,flat)
  lump(s*.87,1.045,-.12,.075,.045,.06,0x9c5326,flat)
  put(ball,flat,s*.87+.07,1.035,-.06,.04,.04,.04,0xf2cf78)
 }
}
function fairyLights(a,b,sag=.4){
 let last
 const n=12
 for(let i=0;i<=n;i++){
  const t=i/n
  const p=[0,1,2].map(k=>a[k]+(b[k]-a[k])*t-(k===1?sag*4*t*(1-t):0))
  if(last)rod(last,p,.012,iron)
  if(i&&i<n)put(ball,lit,p[0],p[1]-.07,p[2],.055,.075,.055,0xffdc83)
  last=p
 }
}
function maypole(x,z){
 group(x,0,z,.35,()=>{
  shade(0,0,1.6)
  for(let i=0;i<8;i++){const a=i*TAU/8;masonry(.42*cos(a),.16,.42*sin(a),.36,.34,.34)}
  cyl(0,4.3,0,.115,8.6,white,flat)
  // Two ribbons wind around the trunk in opposite phase.
  for(let k=0;k<2;k++)for(let i=0;i<120;i++){
   const at=j=>{const a=j*.33+k*PI;return [.119*cos(a),.45+j*.066,.119*sin(a)]}
   beam(at(i),at(i+1),.075,blue,flat)
  }
  for(const [y,size] of [[7.35,.62],[6.35,.85]]){
   wreath(0,y,0,size,true,true)
   for(let i=0;i<4;i++){
    const a=i*PI/2
    rod([size*cos(a),y,size*sin(a)],[.1*cos(a),y+.62,.1*sin(a)],.014,i%2?blue:white,flat)
    box(size*cos(a),y-.32,size*sin(a),.07,.42,.02,i%2?blue:white,flat,0,-a)
   }
  }
  // Guild boards: baker, smith, brewer and miller.
  const trades=[0xc7372c,0x2f6b4f,0xe6a43e,0x35618e]
  for(let i=0;i<4;i++){
   const y=2.75+i*.72
   box(0,y-.27,0,1.72-i*.16,.07,.07,dark)
   for(const s of [-1,1]){
    const u=s*(.58-i*.06)
    soft(u,y,.01,.46,.42,.06,cream,flat)
    box(u,y-.02,.045,.36,.32,.03,trades[(i+(s>0?2:0))%4],flat)
    if((i+(s>0?1:0))%2)hoop(u,y-.02,.075,.09,.024,brass)
    else{box(u,y-.02,.07,.05,.24,.02,brass,metal);box(u,y+.05,.07,.18,.07,.02,brass,metal)}
   }
  }
  for(let i=0;i<5;i++){
   // Drooping tips give the little spruce its ragged tiers.
   const y=8.45+i*.29,size=.56-i*.1
   for(let k=0;k<9;k++){
    const a=k*TAU/9+i*.35
    beam([0,y+.26,0],[size*cos(a),y-.08,size*sin(a)],.13-i*.014,tint(0x3d6535),flat)
   }
  }
  put(new T.ConeGeometry(.09,.42,7),flat,0,10,0,1,1,1,0x456f3a)
 })
}
export function dormer(palette,x=0,y=0,z=0,horns=true){
 group(x,y,z,0,()=>{
  box(0,5.62,1.15,1.5,.95,1.7,0xffdda1,rock)
  for(const s of [-1,1])box(s*.7,5.7,2.01,.13,.85,.1,dark)
  windowFrame(0,5.72,2.01,.82,.52,false)
  group(0,0,1.15,PI/2,()=>{gable(1.72,.76,6.04,.62);roof(2.12,1.02,5.93,.83,5,9,palette)})
  if(horns)antlers(0,6.31,2.12)
 })
}
export function innDetails(palette,name='Zum Goldenen Hirsch'){
 undisturbed(()=>{
  dormer(palette)
  weathercock(-3.7,7.1,0)
  // Name board hangs from the gallery, clear of the doorway below it.
  soft(0,2.67,3.62,3.72,.56,.07,dark)
  panel(0,2.67,3.662,3.56,.42,lettering(name,'#ffdc8c','#23443a','italic bold 66px Georgia'))
  for(const x of [-3.88,3.88])lantern(x,1.62,3.79)
  for(const x of [-1.28,1.28])lantern(x,1.72,3.79)
  wreath(0,2.06,2.72,.2)
  for(const s of [-1,1]){
   group(2.52*s,0,5.04,s*.15,laidTable)
   // Side windows get their flowers too.
   group(4*s,0,0,s*PI/2,()=>{
    for(const y of [.98,3.09]){
     box(0,y,.32,1.32,.22,.3,oak)
     for(let i=0;i<13;i++){
      const u=(i-6)*.095,v=y+r(.13,.23)
      lump(u,v,.33,.12,.1,.13,tint(leaf))
      put(ball,flat,u,v+.1,.33+r(-.09,.13),.06,.06,.06,pick(blooms))
     }
    }
   })
   // White and blue pennants along the gallery floor, either side of the sign.
   for(let i=0;i<7;i++){
    const x=s*(2.06+i*.27)
    for(let k=0;k<4;k++)box(x,2.49-k*.075,3.63,.2*(1-k/4),.076,.02,i%2?blue:white,flat)
   }
   group(3.75*s,0,6.55,0,()=>{
    shade(0,0,.6)
    cyl(0,1.55,0,.065,3.1,oak,wood)
    masonry(0,.13,0,.36,.3,.36)
    put(ball,metal,0,3.13,0,.1,.1,.1,brass)
   })
   fairyLights([3.75*s,3.03,6.55],[3.88*s,3.6,3.6])
  }
  // Leave headroom above the path between the two benches.
  fairyLights([-3.75,3.03,6.55],[3.75,3.03,6.55],.48)
  // Split logs drying against the gable wall.
  for(let row=0;row<3;row++)for(let i=0;i<9-row%2;i++){
   const z=-1.95+i*.29+row%2*.145
   log([-4.78,.17+row*.235,z],[r(-4.32,-4.27),.17+row*.235,z],r(.125,.142))
  }
  shade(-4.55,-.8,.95,1.9)
  // Menu board beside the path.
  group(-1.45,0,6.75,.2,()=>{
   shade(0,0,.8)
   for(const s of [-1,1]){
    beam([s*.36,0,.24],[s*.36,1.25,0],.07,oak)
    beam([s*.36,0,-.28],[s*.36,1.25,0],.07,oak)
   }
   const lean=-Math.atan2(.24,1.25)
   box(0,.72,.105,.76,.94,.045,dark,wood,lean)
   panel(0,.725,.135,.68,.86,(ctx,w,h)=>{
    ctx.fillStyle='#26312d';ctx.fillRect(0,0,w,h)
    ctx.fillStyle='#fff3d4';ctx.textAlign='center'
    ctx.font='bold 118px Georgia';ctx.fillText('Heute',w/2,165)
    ctx.fillRect(150,205,w-300,8)
    ctx.font='82px Georgia'
    for(const [i,t] of ['Schweinsbraten','Knödel & Kraut','Apfelstrudel','Dunkles Bier'].entries())ctx.fillText(t,w/2,345+i*165,w-70)
   },lean)
  })
  // A tapped keg on trestles, beside the terrace.
  group(5.75,0,3.85,-.5,()=>{
   shade(0,0,1.15)
   for(const s of [-1,1]){
    box(s*.33,.3,0,.12,.6,.72,oak)
    box(s*.33,.62,0,.14,.12,.86,dark)
   }
   cyl(0,1.03,0,.4,1.12,0xa86a35,wood,0,0,PI/2)
   for(const s of [-1,1])for(const u of [.2,.46])hoop(s*u,1.03,0,.41,.03,iron,0,PI/2)
   cyl(.61,.84,0,.035,.22,brass,metal,0,0,PI/2);box(.68,.92,0,.04,.16,.04,brass,metal)
  })
  maypole(4.6,7.1)
 })
}

function dove(x,y,z,a){
 group(x,y,z,a,()=>{
  lump(0,.09,0,.15,.1,.09,white,flat)
  put(ball,flat,.13,.2,0,.065,.065,.06,white)
  box(-.18,.1,0,.16,.03,.09,0xd9d9d6,flat)
  box(.2,.19,0,.06,.025,.025,0xe79a43,flat)
 })
}
function saint(){
 // Niche with a small painted figure in the side of the tower.
 box(0,2.74,.02,.78,1.5,.05,0x6f93a8,flat)
 cyl(0,3.49,.02,.39,.05,0x6f93a8,flat,PI/2)
 for(const s of [-1,1])box(s*.45,2.74,.09,.12,1.5,.2,stone,rock)
 for(let i=0;i<12;i++){
  const a=PI*i/12,b=PI*(i+1)/12
  beam([.45*cos(a),3.49+.45*sin(a),.09],[.45*cos(b),3.49+.45*sin(b),.09],.12,stone,rock,.2)
 }
 soft(0,1.93,.16,1.18,.17,.42,stone,rock)
 put(cone,flat,0,2.42,.17,.25,.82,.17,0x2e5e97)
 put(cone,flat,0,2.86,.17,.2,.32,.15,0xf4e6c8)
 put(ball,flat,0,3.14,.18,.115,.14,.115,0xe8b48c)
 hoop(0,3.18,.09,.2,.022,brass)
 for(const s of [-1,1]){
  beam([s*.17,2.9,.18],[s*.04,2.66,.33],.075,0x2e5e97,flat)
  cyl(s*.4,2.09,.26,.045,.15,0xb83327,lit)
 }
}
function grave(x,z,kind){
 group(x,0,z,-PI/2,()=>{
  shade(0,.35,.8,1.05)
  for(const s of [-1,1])box(s*.4,.1,.5,.09,.2,1.12,0x9b9389,rock)
  box(0,.1,1.05,.88,.2,.09,0x9b9389,rock)
  box(0,.08,.5,.72,.14,1.02,0x4c3425,rock)
  for(let i=0;i<9;i++){
   const u=r(-.27,.27),v=r(.2,.9)
   lump(u,.19,v,.1,.08,.1,tint(leaf));put(ball,flat,u,.28,v,.055,.055,.055,pick(blooms))
  }
  cyl(.24,.23,.93,.05,.16,0xd23c28,lit)
  box(0,.17,-.1,.62,.34,.26,0x9b9389,rock)
  if(kind){
   // Wrought-iron cross with a gilded ring and scrolls.
   box(0,.95,-.1,.06,1.3,.05,iron,metal);box(0,1.18,-.1,.62,.06,.05,iron,metal)
   hoop(0,1.18,-.1,.19,.024,brass)
   for(const [u,v] of [[-.32,1.18],[.32,1.18],[0,1.62]])put(ball,metal,u,v,-.1,.055,.055,.055,brass)
   for(const s of [-1,1])hoop(s*.15,.72,-.1,.12,.02,iron)
  }else{
   soft(0,.78,-.1,.62,.95,.16,0xb8aea0,rock)
   cyl(0,1.24,-.1,.31,.16,0xb8aea0,rock,PI/2)
   box(0,1.05,0,.05,.42,.03,brass,metal);box(0,1.13,0,.24,.05,.03,brass,metal)
  }
 })
}
function wayside(x,z){
 group(x,0,z,-.25,()=>{
  shade(0,0,.95)
  masonry(0,.18,0,.66,.38,.56)
  box(0,1.5,0,.16,2.7,.14,oak);box(0,2.12,.02,.98,.14,.12,oak)
  for(const s of [-1,1])beam([0,2.99,0],[s*.72,2.42,0],.07,dark,wood,.5)
  put(ball,flat,0,2.12,.12,.1,.1,.05,brass)
  wreath(0,1.35,.12,.17)
  cyl(0,.45,.18,.055,.17,0xd23c28,lit)
 })
}
export function churchDetails(){
 undisturbed(()=>{
  // Alternating sandstone quoins on the tower corners.
  for(let side=0;side<4;side++)group(0,0,4.2,side*PI/2,()=>{
   for(const s of [-1,1])for(let i=0;i<25;i++){
    const y=.95+i*.4
    if([5.6,8.65].some(h=>Math.abs(y-h)<.27))continue
    const w=i%2?.5:.34
    soft(s*(1.79-w/2),y,1.815,w,.35,.1,tint(stone,.92,1.06),rock)
   }
   // Dentils beneath the copper roof and gilded corner knobs.
   for(let i=-7;i<=7;i++)box(i*.24,10.79,1.88,.12,.17,.17,stone,rock)
   put(ball,metal,1.92,11.42,1.92,.13,.17,.13,brass)
   if(side%2)group(.8*(side===1?-1:1),0,1.765,0,saint)
  })
  for(const s of [-1,1]){
   group(s*3.17,0,-.46,s*PI/2,()=>{
    for(let i=0;i<24;i++)box((i-11.5)*.35,5.42,.1,.17,.2,.17,stone,rock)
    // Copper gutter and downpipes.
    rod([-4.6,5.56,.62],[4.6,5.56,.62],.075,copper,metal)
    for(const x of [-4.2,4.2]){
     rod([x,5.5,.6],[x,5.15,.2],.055,copper,metal);rod([x,5.15,.2],[x,.3,.2],.055,copper,metal)
     for(const y of [1.4,3.2,4.8])hoop(x,y,.2,.06,.022,iron,PI/2)
    }
    // Low copper-roofed vents break up the long roof slopes.
    for(const x of [-2.6,.1]){
     box(x,7.02,-1.35,.72,.62,1.1,cream,rock)
     box(x,7.05,-.79,.46,.4,.05,iron,flat)
     for(let i=0;i<4;i++)box(x,6.91+i*.1,-.75,.46,.045,.07,oak,wood,-.32)
     for(const k of [-1,1])box(x+k*.25,7.5,-1.3,.68,.06,1.4,copper,metal,0,0,-k*.62)
     put(ball,metal,x,7.73,-.62,.07,.09,.07,brass)
    }
   })
   lantern(s*1.27,2.35,6.24)
  }
  soft(0,5.12,6,1.92,.44,.07,stone,rock)
  panel(0,5.12,6.045,1.78,.33,lettering('ANNO 1742','#7b4a1c','#fff0cf','bold 92px Georgia'))
  // Cross on the far end of the nave ridge, doves nearer the tower.
  rod([0,8.7,-4.7],[0,10.1,-4.7],.05,brass,metal);rod([-.36,9.66,-4.7],[.36,9.66,-4.7],.05,brass,metal)
  dove(0,8.92,-2.7,.4);dove(0,8.92,-2.1,2.3);dove(0,8.92,.4,-.6);dove(-1.95,.76,6.55,.8)
  for(const [i,z] of [-3.7,-2.1,-.5,1.1].entries())grave(-4.15,z,i%2===0)
  wayside(-4.35,5)
  // Bench and parish notice board under the right-hand window.
  group(3.6,0,4.75,0,()=>{
   shade(0,0,1.3,.7)
   for(const s of [-1,1])box(s*.62,.25,0,.12,.5,.42,dark)
   soft(0,.53,0,1.62,.1,.5,edge);soft(0,.92,-.22,1.62,.3,.08,oak)
  })
  group(4.95,0,5.35,.12,()=>{
   shade(0,0,.8)
   for(const s of [-1,1])box(s*.5,.95,0,.1,1.9,.1,oak)
   box(0,1.4,0,1,.8,.07,dark)
   for(const [x,y,w,h,c] of [[-.25,1.48,.3,.42,white],[.14,1.52,.26,.32,0xffe49c],[.2,1.2,.36,.2,0xdcebf2]])box(x,y,.045,w,h,.015,c,flat)
   for(const s of [-1,1])box(0,2.02,s*.12,1.3,.05,.34,copper,metal,s*.5)
  })
 })
}
