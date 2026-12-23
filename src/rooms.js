import {PI,TAU,sin,cos,r,pick,tint,put,box,soft,lump,rod,beam,cyl,hoop,group,log,wood,rock,metal,lit,flat,cone} from './core.js'
import {oak,edge,dark,brass,iron} from './house.js'
import {barrel} from './yard.js'
import {throneHall,mirrorHall} from './castle-rooms.js'
import {antlers,panel,lettering,white,blue,leaf} from './ornaments.js'
import {shell,entrance,casement,table,chair,longBench,mug,plate,candle,shelf,books,jars,plates,mugs,pendant,chandelier,picture,landscapePainting,sackPile,flowersIn,rug,stove,fireplace,person,cat,machine,gear,orbAt} from './furniture.js'

function bed(x,z,a,quilt){
 group(x,0,z,a,()=>{
  box(0,.3,0,1.15,.22,2,oak);for(const s of [-1,1]){soft(0,s<0?.62:.45,s*1.02,1.22,s<0?1.2:.8,.09,edge);cyl(s*.58,.45,1.02,.05,.92,dark);cyl(s*.58,.65,-1.02,.05,1.3,dark)}
  soft(0,.48,.02,1.08,.2,1.9,white,flat);soft(0,.62,-.72,.8,.14,.42,white,flat)
  for(let i=0;i<5;i++)for(let j=0;j<6;j++)box((i-2)*.23,.6,-.32+j*.23,.225,.05,.225,(i+j)%2?quilt:0xf2dfb8,flat)
 })
}
function loaf(x,y,z){soft(x,y+.02,z,.42,.03,.26,oak);orbAt(x,y+.09,z,.15,.075,.1,0xa9662c);for(let i=-1;i<=1;i++)box(x+i*.07,y+.16,z,.015,.012,.1,0xe7bd78,flat)}
function cross(x,y,z,h){box(x,y,z,.045,h,.04,dark);box(x,y+h*.2,z,h*.62,.045,.04,dark)}
function globe(x,y,z){cyl(x,y+.02,z,.12,.04,oak);rod([x,y,z],[x,y+.14,z],.015,brass,metal);orbAt(x,y+.29,z,.16,.16,.16,0x3f86c4);for(const [u,v,w] of [[.1,.33,.09],[-.09,.26,.1],[.03,.19,.12],[-.03,.4,.06]])orbAt(x+u,y+v,z+w,.07,.06,.05,0x6c9a48);hoop(x,y+.29,z,.18,.01,brass)}

function hut(){
 shell(8,6.4,2.7,{wall:0xb67a48})
 for(const s of [-1,1])for(let j=0;j<6;j++)rod([s*3.98,1.12+j*.28,-3.2],[s*3.98,1.12+j*.28,3.2],.13,tint(0xa86c3e))
 fireplace(-2.5,-2.85,0,2.7);bed(3.2,-1.95,0,0xa83c2d);rug(-.2,-.5,2.6,1.8,0x6f4a30,0xc79a5b)
 casement(2.4,1.65,3.18,PI);casement(-2.6,1.65,3.18,PI);casement(3.84,1.6,.9,-PI/2)
 table(-.6,.1,1.6,.9,.76);chair(-.6,-.75,0);chair(-.6,.95,PI);loaf(-.75,.8,.1);mug(-.1,.8,.25);candle(-.2,.8,-.15);plate(-1.15,.8,.2)
 antlers(-2.5,1.95,-2.45)
 for(let i=0;i<3;i++){const x=.2+i*.5;rod([x,1.15,-3.1],[x+.05,2.05,-3.1],.022,edge);box(x+.13,1.95,-3.1,.26,.17,.05,0x8d969a,metal)}
 for(let row=0;row<4;row++)for(let i=0;i<5-row%2;i++)log([-3.75,.16+row*.24,-1.2+i*.27+row%2*.13],[-3.2,.16+row*.24,-1.2+i*.27+row%2*.13],.125)
 shelf(-3.82,1.75,1.4,PI/2,1.6,jars);barrel(-3.35,2.55)
 soft(3.35,.3,1.75,.62,.55,1.1,oak);box(3.35,.58,1.75,.66,.07,1.14,dark);box(3.01,.42,1.75,.03,.13,.12,brass,metal)
 rod([1.9,.02,-2.9],[2.1,1.9,-3.1],.025,edge);box(1.92,.2,-2.9,.3,.3,.03,0x8d969a,metal)
 person(.75,-1.4,-1.9,{coat:0x9b3024,hat:0x314d37,beard:true})
 return {lights:[[.2,2.25,.4,17],[-2.5,.8,-1.95,8,1]],start:2.1}
}
function farmhouse(){
 shell(9.4,7.4,2.7,{wall:0xfaedcf})
 stove(-3.8,-2.85,.0,0x3f7358);longBench(-2.35,-3.15,0,1.4)
 // Bench corner beneath the crucifix, as in every farmhouse parlour.
 longBench(2.7,-3.35,0,3.6,true);longBench(4.35,-1.7,-PI/2,2.9,true)
 table(2.6,-2.05,2.1,1.15,.76,0xc7473a);chair(2,-1.05,PI);chair(3.1,-1.05,PI)
 loaf(2.6,.8,-2.05);for(const x of [1.95,3.25]){plate(x,.8,-1.75);mug(x+.28,.8,-1.95,0xcfd6d8)}flowersIn(2.2,.8,-2.35)
 group(4.35,0,-3.35,-PI/4,()=>{cross(0,2.15,.1,.62);shelf(0,1.72,0,0,.6);candle(-.17,1.75,.12,.12);candle(.17,1.75,.12,.12)})
 casement(1.6,1.75,-3.68,0);casement(4.68,1.75,-1.7,-PI/2);casement(3.2,1.7,3.68,PI);casement(-3.2,1.7,3.68,PI)
 // Painted cupboard with the good plates.
 group(-4.42,0,.2,PI/2,()=>{
  soft(0,1,0,1.7,2,.5,0x3f6f8c);soft(0,2.05,0,1.82,.12,.6,0xe0b25d)
  for(const s of [-1,1]){soft(s*.4,.6,.27,.68,.9,.04,0xf1dfb7,flat);soft(s*.4,1.52,.27,.68,.76,.04,0xf1dfb7,flat);for(const y of [.6,1.5])for(let i=0;i<5;i++)orbAt(s*.4+.12*cos(i*TAU/5),y+.12*sin(i*TAU/5),.3,.055,.055,.015,i%2?0xc7372c:0x3f86c4);orbAt(s*.1,1.1,.3,.03,.03,.03,brass,metal)}
 })
 // Butter churn, spinning wheel and cradle.
 cyl(-4,.42,2.2,.2,.84,oak);for(const y of [.15,.7])hoop(-4,y,2.2,.21,.022,iron,PI/2);rod([-4,.8,2.2],[-4,1.45,2.2],.022,edge)
 group(-1.9,0,-1.55,.5,()=>{hoop(0,.72,0,.42,.035,oak,0,0,0,wood);for(let i=0;i<5;i++)box(0,.72,0,.8,.035,.03,edge,wood,0,0,i*PI/5);beam([-.5,.38,0],[.75,.5,0],.09,dark);for(const [u,v] of [[-.4,-.2],[-.4,.2],[.6,0]])rod([u,0,v],[u*.8,.42,v*.4],.025,oak);rod([.65,.5,0],[.65,1.1,0],.02,oak);orbAt(.65,1.16,0,.08,.14,.08,0xf2e6cf)})
 group(-.2,0,-3,0,()=>{soft(0,.34,0,.9,.36,.5,edge);soft(0,.5,0,.8,.14,.42,white,flat);orbAt(-.24,.6,0,.09,.09,.09,0xf3bb94);for(const s of [-1,1])hoop(s*.35,.14,0,.26,.03,dark,0,PI/2,0,wood)})
 shelf(-1.2,1.75,-3.68,0,1.9,plates);rug(0,1.2,2.6,1.6,0x3f6f8c)
 for(let i=0;i<6;i++){const x=-2.8+i*.32;rod([x,2.6,-.6],[x,2.35,-.6],.007,dark);for(let k=0;k<4;k++)orbAt(x+r(-.04,.04),2.33-k*.07,-.6+r(-.03,.03),.05,.045,.05,i%2?0xc98a3e:0xe9dcc3)}
 cat(-2.4,.49,-3.15,.4);person(-1.9,-.75,2.75,{coat:0x235786,skirt:0xb62f32,apron:0xffe6bf,hair:0x8e491c,sit:true});chair(-1.9,-.75,2.75)
 return {lights:[[1,2.2,-.6,19],[-3.8,.7,-1.9,6,1]],start:2.6}
}
function windmill(root){
 const R=4.2,h=5
 for(let i=0;i<14;i++)for(let j=0;j<14;j++){const x=(i-6.5)*.62,z=(j-6.5)*.62;if(Math.hypot(x,z)<R+.5)box(x,-.05,z,.612,.1,.612,tint(0x9a6238))}
 for(let i=0;i<20;i++){const a=i*TAU/20;group(0,0,0,a,()=>{
  box(0,h/2,R+.1,1.4,h,.2,0xefdfbd,rock);if(i)box(0,.28,R-.02,1.38,.56,.12,tint(0x8b8078),rock);box(.68,h/2,R-.02,.14,h,.14,dark)
  if(i%5===3)casement(0,2,R-.03,PI,.75,.95,0)
 })}
 for(let i=0;i<8;i++)box(0,h+.02,0,R*2,.2,.2,dark,wood,0,i*PI/8);cyl(0,h+.2,0,R+.3,.16,0x7a4c2d)
 entrance(R-.03)
 // Stone floor and hopper on a raised stage, driven from the shaft above.
 for(const x of [-.95,.95])for(const z of [-2.35,-.65])box(x,.42,z,.2,.84,.2,dark)
 soft(0,.88,-1.5,2.5,.12,2.2,oak);cyl(0,1.1,-1.5,.88,.3,0xaaa397,rock);hoop(0,1.1,-1.5,.89,.03,iron,PI/2)
 for(const s of [-1,1])beam([s*.62,1.25,-1.5],[s*.4,2.2,-1.5],.08,edge)
 group(0,2.42,-1.5,PI/4,()=>put(cone,wood,0,0,0,.42,.5,.42,edge,PI))
 beam([.8,.95,-.7],[1.15,.3,-.05],.18,edge);sackPile(1.05,.25,1)
 const stone=machine(root,0,1.35,-1.5,()=>{cyl(0,0,0,.85,.22,0xbab2a5,rock);for(let i=0;i<8;i++)box(0,.115,0,1.6,.012,.03,0x7b736a,flat,0,i*PI/8);cyl(0,.12,0,.16,.03,iron,metal)},(p,t)=>p.rotation.y=t*1.5)
 const shaft=machine(root,0,3.6,-1.5,()=>{cyl(0,0,0,.13,2.6,oak);group(0,.55,0,0,()=>{hoop(0,0,0,.95,.09,oak,PI/2,0,0,wood);for(let i=0;i<3;i++)box(0,0,0,1.85,.1,.12,edge,wood,0,i*PI/3);for(let i=0;i<22;i++){const a=i*TAU/22;box(.98*cos(a),.13,.98*sin(a),.09,.2,.09,0xc48a4c)}})},(p,t)=>p.rotation.y=t*.75)
 const drive=machine(root,-1.35,4.15,-1.5,()=>group(0,0,0,PI/2,()=>{gear(.6,16);cyl(0,0,-1.3,.12,2.6,oak,wood,PI/2)}),(p,t)=>p.rotation.x=-t*1.2)
 sackPile(-3.1,-.6,5);sackPile(2.3,-2.3,3)
 group(2.9,0,.9,-.5,()=>{for(const s of [-1,1])beam([s*.25,0,.5],[s*.25,4.9,-.5],.08,edge);for(let i=1;i<14;i++)rod([-.25,i*.35,.5-i*.0715],[.25,i*.35,.5-i*.0715],.028,oak)})
 table(-2.6,1.6,1.1,.7,.8);candle(-2.9,.84,1.5);box(-2.45,.85,1.6,.36,.02,.26,white,flat);cat(2.1,.0,2.4,2)
 person(1.9,-.55,-1.2,{coat:0x557886,hat:0xe5ca99,apron:0xf4e6c8,arm:.02})
 return {lights:[[.4,3.3,1.4,24]],tick:(t,dt)=>{stone(t,dt);shaft(t,dt);drive(t,dt)},start:2.6,round:R}
}
function tavern(){
 shell(12.4,9.6,3.1,{wall:0xf6dfae})
 // Counter with taps, kegs and rows of steins.
 box(-2.9,.55,-2.9,5.2,1.1,.62,0x7a4427);soft(-2.9,1.13,-2.9,5.45,.1,.82,edge)
 for(let i=0;i<9;i++)soft(-5.2+i*.575,.56,-2.57,.5,.84,.05,tint(oak),wood)
 for(const x of [-3.7,-3.35,-3]){cyl(x,1.36,-2.95,.035,.4,brass,metal);rod([x,1.46,-2.95],[x,1.44,-2.78],.02,brass,metal);cyl(x,1.6,-2.95,.03,.14,white,flat)}
 for(let i=0;i<5;i++)mug(-2.4+i*.24,1.18,-2.8);plate(-4.7,1.18,-2.85,false);for(let i=0;i<4;i++)for(const s of [-1,1])hoop(-4.7+s*.045,1.22+i*.035,-2.85,.05,.017,0x9a4e1c,PI/2,0,0,flat)
 for(const [y,f] of [[1.55,mugs],[2.05,mugs],[2.5,plates]])shelf(-3.3,y,-4.78,0,3.6,f)
 for(const [x,y] of [[-.55,.45],[.35,.45],[-.1,1.15]]){cyl(x,y,-4.25,.38,.85,0xa86a35,wood,PI/2);for(const s of [-.3,.3])hoop(x,y,-4.25+s,.39,.026,iron);cyl(x,y-.18,-3.76,.03,.14,brass,metal,PI/2)}
 // Guests at three laid tables.
 for(const [x,z] of [[3.4,-2.6],[3.4,.6],[-3.3,1.4]]){
  table(x,z,2.3,.95,.78,true);longBench(x,z-.85,0,2.2);longBench(x,z+.85,0,2.2)
  for(const s of [-1,1]){mug(x+s*.75,.83,z-.18);plate(x+s*.45,.83,z+.2)}candle(x,.83,z)
 }
 person(2.8,-3.45,0,{coat:0x5e7339,hat:0x92603b,sit:true});person(4,-1.75,PI,{coat:0x693459,hair:0x422718,sit:true});person(3.9,-.25,0,{coat:0x954324,hat:0x24516a,beard:true,sit:true})
 person(-3.9,.55,0,{coat:0x235786,skirt:0x7b2f3b,hair:0xc98a3e,sit:true});person(-2.7,2.25,PI,{coat:0x326558,hat:0x354f37,sit:true})
 person(-4,-3.7,0,{coat:0xf4e6c8,apron:0x35618e,beard:true,hair:0x4b2c1c,size:1.05,arm:.04});person(.7,-.7,2.2,{coat:0x3c6b52,skirt:0x9b2f2c,apron:0xffe6bf,hair:0x8e491c,arm:.1})
 for(const s of [-1,1])mug(.7+.38*sin(2.2)+s*.13,1.17,-.7+.38*cos(2.2)+s*.1)
 stove(5.3,3.7,-PI*.75,0x2f6b4f);chandelier(3.2,2.35,-1,.62);chandelier(-2.6,2.35,.6,.62)
 for(const x of [-4.4,3.3])casement(x,1.8,4.78,PI);for(const z of [-2.6,.6])casement(6.18,1.8,z,-PI/2);casement(-6.18,1.8,1.4,PI/2)
 antlers(1.7,2.25,-4.72);picture(3.6,1.95,-4.78,0,1.7,.95,landscapePainting);picture(-6.17,1.9,-1.2,PI/2,1.1,.75,landscapePainting)
 group(-6.15,1.95,3.4,PI/2,()=>{cyl(0,0,.04,.34,.08,dark,wood,PI/2);cyl(0,0,.09,.3,.03,white,flat,PI/2);for(const [a,c] of [[.24,0xc7372c],[.15,0x2f6b4f],[.05,0xc7372c]])hoop(0,0,.11,a,.022,c,0,0,0,flat)})
 group(-5.4,0,3.7,2.35,()=>{soft(0,.5,0,1.1,.95,.5,0x59331f);box(0,1.02,.05,1.16,.08,.62,edge);for(let i=0;i<14;i++)box(-.45+i*.07,.84,.33,.06,.03,.18,white,flat);for(let i=0;i<13;i++)if(i%7!==2&&i%7!==6)box(-.415+i*.07,.865,.29,.035,.03,.11,0x17120f,flat)})
 for(let i=0;i<15;i++)for(let k=0;k<4;k++)box(-5.6+i*.8,2.78-k*.06,.15,.22*(1-k/4),.062,.015,i%2?blue:white,flat)
 return {lights:[[3.2,2.2,-1,20],[-2.6,2.2,.6,20],[4.6,.8,3,5,1]],start:3.7,inn:true}
}
function watermill(root){
 shell(9.4,7.6,3.5,{wall:0xd9c6a4,floor:0x8a5a36})
 // The axle comes through the west wall from the waterwheel outside.
 const wheel=machine(root,-3.3,1.55,-1.6,()=>group(0,0,0,PI/2,()=>{gear(1.15,28);cyl(0,0,-.75,.16,2.2,oak,wood,PI/2)}),(p,t)=>p.rotation.x=-t*.52)
 box(-3.3,.2,-1.6,.5,.4,2.3,0x5c4a3a,rock);for(const s of [-1,1])box(-2.35,.75,-1.6+s*.4,.2,1.5,.2,dark);box(-2.35,1.45,-1.6,.26,.2,1.1,oak)
 const lantern=machine(root,-1.95,2.3,-1.6,()=>{for(const y of [-.28,.28])cyl(0,y,0,.36,.07,oak);for(let i=0;i<9;i++){const a=i*TAU/9;rod([.29*cos(a),-.28,.29*sin(a)],[.29*cos(a),.28,.29*sin(a)],.035,0xc48a4c)}cyl(0,.2,0,.07,2.2,iron,metal)},(p,t)=>p.rotation.y=t*1.6)
 soft(-.1,1,-1.9,2.5,.12,2.3,oak);for(const x of [-1.2,1])for(const z of [-2.9,-.9])box(x,.48,z,.18,.96,.18,dark)
 cyl(0,1.2,-1.9,.8,.28,0xaaa397,rock);hoop(0,1.2,-1.9,.81,.03,iron,PI/2);for(const s of [-1,1])beam([s*.6,1.3,-1.9],[s*.35,2.2,-1.9],.08,edge);put(cone,wood,0,2.42,-1.9,.42,.5,.42,edge,PI)
 const stone=machine(root,0,1.45,-1.9,()=>{cyl(0,0,0,.78,.2,0xbab2a5,rock);for(let i=0;i<8;i++)box(0,.105,0,1.5,.012,.03,0x7b736a,flat,0,i*PI/8)},(p,t)=>p.rotation.y=t*1.6)
 sackPile(2.4,-3.1,6);sackPile(3.2,-1.7,2);sackPile(-4.1,1.3,2)
 group(3.6,0,.8,-PI/2,()=>{table(0,0,2.1,.75,.86);for(let i=0;i<4;i++){rod([-.7+i*.35,.92,-.1],[-.62+i*.35,.93,.25],.02,edge);box(-.7+i*.35,.93,-.14,.09,.05,.13,0x8d969a,metal)}})
 cyl(1.7,.03,1.1,.3,.06,iron,metal);rod([1.7,.05,1.1],[1.7,1.25,1.1],.03,oak);beam([1.2,1.25,1.1],[2.2,1.25,1.1],.05,brass,metal);for(const s of [-1,1]){rod([1.7+s*.48,1.24,1.1],[1.7+s*.48,.85,1.1],.008,iron,metal);cyl(1.7+s*.48,.83,1.1,.16,.03,brass,metal)}
 casement(-2.9,1.9,3.78,PI,.95,1.05,0);casement(2.9,1.9,3.78,PI,.95,1.05,0);casement(4.68,1.9,.8,-PI/2,1,1.1,0);casement(2.8,2.2,-3.78,0,1,1,0)
 rod([2.4,3.3,-1.2],[2.4,1.9,-1.2],.018,0xd9b67c,flat);lump(2.4,1.55,-1.2,.27,.38,.25,0xe4c69a,wood)
 person(1.15,-.35,-2.4,{coat:0x557886,hat:0xe5ca99,apron:0xf4e6c8});cat(3.6,.9,1.55,2,0x7c7772)
 return {lights:[[.6,2.75,.7,23]],tick:(t,dt)=>{wheel(t,dt);lantern(t,dt);stone(t,dt)},start:2.7}
}
function churchWindow(x,z,a){
 group(x,3.3,z,a,()=>{
  box(0,0,.02,1.3,3,.05,0x3c4143,flat);cyl(0,1.5,.02,.65,.05,0x3c4143,flat,PI/2)
  const glass=[0x5099b2,0xffbc53,0xb34139,0xf5df9c,0x5c8d55]
  for(let i=-1;i<=1;i++)for(let j=0;j<8;j++)box(i*.37,-1.28+j*.36,.055,.33,.32,.02,glass[(j*2+Math.abs(i)*3)%5],lit)
  for(let i=0;i<8;i++){const b=(i+.5)*PI/8;box(.38*cos(b),1.52+.38*sin(b),.055,.24,.16,.02,glass[i%5],lit,0,0,b)}
  for(let i=0;i<14;i++){const b=PI*i/14,c=PI*(i+1)/14;beam([.72*cos(b),1.5+.72*sin(b),.08],[.72*cos(c),1.5+.72*sin(c),.08],.13,0xe7b673,rock)}
  for(const s of [-1,1])box(s*.72,0,.08,.13,3,.16,0xe7b673,rock);box(0,-1.55,.12,1.7,.13,.3,0xe9d8b8,rock)
 })
}
function church(){
 const w=9.6,d=18,h=6.4
 shell(w,d,h,{wall:0xfff5e0,stone:true,floor:0xb7a486,dado:false,beams:false,ceiling:0xf7ead0})
 // Barrel ribs spring from the pilasters; gilding follows their edge.
 for(let j=0;j<=5;j++){
  const z=-7.6+j*3.1
  for(const s of [-1,1]){box(s*4.68,2.1,z,.3,4.2,.5,0xf1dfbd,rock);box(s*4.62,4.22,z,.5,.2,.7,0xe0b25d);box(s*4.66,.2,z,.42,.4,.64,0xcdb996,rock)}
  for(let i=0;i<14;i++){const a=PI*i/14,b=PI*(i+1)/14;beam([4.55*cos(a),4.3+2.05*sin(a),z],[4.55*cos(b),4.3+2.05*sin(b),z],.26,0xf1dfbd,rock);beam([4.4*cos(a),4.28+1.93*sin(a),z],[4.4*cos(b),4.28+1.93*sin(b),z],.05,brass,metal)}
 }
 for(const j of [0,1,2,3])for(const s of [-1,1])churchWindow(s*4.78,-6.05+j*3.1,-s*PI/2)
 box(0,.011,1.2,1.5,.02,15,0x9b2f2c,flat);for(const s of [-1,1])box(s*.68,.02,1.2,.06,.02,15,brass,flat)
 for(let j=0;j<7;j++)for(const s of [-1,1])group(s*2.5,0,-2.6+j*1.35,PI,()=>{
  soft(0,.45,0,2.9,.07,.42,edge);soft(0,.85,-.24,2.9,.7,.07,oak);soft(0,1.22,-.27,3,.07,.16,edge)
  for(const k of [-1,1]){soft(k*1.48,.6,-.05,.09,1.2,.62,dark);orbAt(k*1.48,1.25,.2,.07,.07,.07,edge,wood)}
  if((j+s)%3===0)box(.4,.52,.05,.18,.05,.24,0x7b2f3b,flat)
 })
 // Raised sanctuary, altar and gilded retable.
 box(0,.08,-6.9,9.5,.16,4.2,0xd9c8a8,rock);box(0,.2,-7.5,5.2,.16,2.8,0xe5d6b8,rock)
 box(0,.75,-7.75,2.6,1,.9,0xf4e8d0,rock);soft(0,1.28,-7.75,2.85,.09,1.05,white,flat);box(0,1.02,-7.28,1.2,.44,.03,0x9b2f2c,flat);cross(0,1.02,-7.26,.3)
 for(const x of [-1.1,-.75,.75,1.1])candle(x,1.33,-7.85,.42);cross(0,1.75,-7.9,.8);flowersIn(-.4,1.33,-7.7);flowersIn(.4,1.33,-7.7)
 soft(0,2.6,-8.75,4.4,4.6,.24,0x7b3b2f);panel(0,3,-8.6,1.9,2.5,(c,W,H)=>{
  const g=c.createRadialGradient(W/2,H*.4,20,W/2,H*.4,H*.7);g.addColorStop(0,'#fff0b8');g.addColorStop(.35,'#e3a94c');g.addColorStop(1,'#27456f');c.fillStyle=g;c.fillRect(0,0,W,H)
  c.strokeStyle='#ffe9a8';c.lineWidth=5;for(let i=0;i<28;i++){const a=i*TAU/28;c.beginPath();c.moveTo(W/2+150*cos(a),H*.4+150*sin(a));c.lineTo(W/2+330*cos(a),H*.4+330*sin(a));c.stroke()}
  c.fillStyle='#2e5e97';c.beginPath();c.moveTo(W/2,H*.3);c.lineTo(W*.72,H*.85);c.lineTo(W*.28,H*.85);c.fill();c.fillStyle='#f4e6c8';c.beginPath();c.ellipse(W/2,H*.38,75,105,0,0,7);c.fill();c.fillStyle='#e8b48c';c.beginPath();c.ellipse(W/2,H*.3,58,72,0,0,7);c.fill()
  c.strokeStyle='#ffd36b';c.lineWidth=12;c.beginPath();c.arc(W/2,H*.29,104,0,7);c.stroke()
 })
 for(const s of [-1,1]){for(const x of [1.25,1.85]){cyl(s*x,2.9,-8.5,.13,3,0xc98f86,rock);for(const y of [1.4,4.4])cyl(s*x,y,-8.5,.19,.16,brass,metal)}hoop(s*1.05,4.95,-8.55,.3,.06,brass)}
 box(0,4.65,-8.5,4.5,.22,.5,brass,metal);for(let i=0;i<16;i++){const a=i*TAU/16;beam([.35*cos(a),5.35+.35*sin(a),-8.55],[(i%2?.62:.8)*cos(a),5.35+(i%2?.62:.8)*sin(a),-8.55],.05,brass,metal)}orbAt(0,5.35,-8.55,.3,.3,.1,0xfff0b8,lit)
 // Pulpit, font, organ loft over the entrance and votive candles.
 group(-3.7,0,-4.4,.6,()=>{cyl(0,.6,0,.16,1.2,oak);cyl(0,1.7,0,.62,1,0x7b4a2b);hoop(0,2.2,0,.63,.05,brass,PI/2);hoop(0,1.25,0,.6,.05,brass,PI/2);cyl(0,3.4,-.1,.8,.12,oak);put(cone,wood,0,3.7,-.1,.5,.5,.5,edge)})
 cyl(3.5,.45,-4.4,.24,.9,0xc9b99c,rock);cyl(3.5,.95,-4.4,.5,.2,0xd9c8a8,rock);cyl(3.5,1.055,-4.4,.42,.02,0x4c93a5,metal)
 box(0,3.35,7.9,9.4,.24,2.1,oak);for(let i=-15;i<=15;i++)box(i*.3,3.85,6.92,.07,.8,.07,edge);box(0,4.28,6.92,9.4,.1,.16,dark);for(const s of [-1,1])box(s*3.2,1.62,7,.24,3.24,.24,dark)
 for(let i=-6;i<=6;i++){const H=1.7-Math.abs(i)*.12;cyl(i*.25,3.6+H/2,8.2,.1,H,0xc9ccd0,metal);box(i*.25,3.75,8.09,.08,.1,.03,iron,flat)}
 table(-4.1,5.9,.8,.5,.8);for(let i=0;i<8;i++){cyl(-4.4+i%4*.2,.89,5.8+Math.floor(i/4)*.2,.035,.09,0xc7372c,lit);put(cone,lit,-4.4+i%4*.2,.96,5.8+Math.floor(i/4)*.2,.012,.05,.012,0xffd873)}
 chandelier(0,3.9,1,.9,12);chandelier(0,3.9,-4,.9,12)
 person(1.7,-6.4,0,{coat:0x29262a,skirt:0x29262a,hair:0xbdb6ac});person(-2,.1,PI,{coat:0x693459,skirt:0x4b2f5b,hair:0x67412a,sit:true})
 return {lights:[[0,4.4,1,42],[0,4.4,-5,42]],start:6.4,stone:true,ground:(x,z)=>z<-6.05&&Math.abs(x)<2.6?.28:z<-4.8?.16:0}
}
function school(){
 shell(11.4,8.6,3.2,{wall:0xf4e3b9})
 // Blackboard wall.
 box(0,1.85,-4.24,4.3,1.6,.08,edge);panel(0,1.85,-4.18,4.1,1.42,(c,w,h)=>{
  c.fillStyle='#24382f';c.fillRect(0,0,w,h);c.fillStyle='#fbf4df';c.font='bold 44px Georgia';c.fillText('Grüß Gott, liebe Kinder!',34,62);c.font='38px Georgia';c.fillText('A B C D E F G',34,122);c.fillText('7 + 5 = 12',34,180);c.fillText('3 × 4 = 12',34,232)
  c.strokeStyle='#ffd36b';c.lineWidth=5;c.beginPath();c.arc(640,80,28,0,7);c.stroke();for(let i=0;i<8;i++){const a=i*TAU/8;c.beginPath();c.moveTo(640+36*cos(a),80+36*sin(a));c.lineTo(640+52*cos(a),80+52*sin(a));c.stroke()}
  c.strokeStyle='#fbf4df';c.strokeRect(470,165,100,70);c.beginPath();c.moveTo(455,165);c.lineTo(520,115);c.lineTo(585,165);c.stroke()
 })
 box(0,1.02,-4.13,4.1,.05,.14,oak);for(let i=0;i<4;i++)box(-.6+i*.2,1.06,-4.12,.09,.025,.025,[white,0xffd36b,0xe88f86,white][i],flat)
 box(0,.07,-3.1,6,.14,2.1,0x8a5a36)
 group(-1.9,.14,-3,0,()=>{table(0,0,1.7,.8,.78);globe(-.55,.82,0);box(.25,.85,0,.36,.05,.26,0x8a2f2a,flat);cyl(.6,.88,.1,.04,.1,0x22303d,flat);orbAt(.05,.87,.22,.05,.05,.05,0xc7372c)})
 // Three rows of double desks.
 for(let j=0;j<3;j++)for(const x of [-3.4,0,3.4])group(x,0,-.95+j*1.35,0,()=>{
  soft(0,.72,0,1.7,.06,.5,edge,wood,.1);for(const s of [-1,1])box(s*.74,.36,0,.07,.72,.42,dark);box(0,.55,-.2,1.5,.3,.04,oak)
  longBench(0,.55,0,1.6)
  for(const s of [-1,1]){box(s*.4,.775,.02,.34,.02,.24,0x27312f,flat,.1);rod([s*.4+.22,.79,-.05],[s*.4+.24,.78,.1],.008,white,flat)}cyl(0,.79,-.14,.03,.06,0x22303d,flat)
 })
 const kids=[{coat:0xc7473a,hair:0xc98a3e},{coat:0x3f86c4,hair:0x64351d},{coat:0x5e7339,hair:0x8e491c,skirt:0x5e7339},{coat:0xe0a23c,hair:0x422718},{coat:0x9b5f8c,hair:0xd9a75a,skirt:0x7b3f6c},{coat:0x44756b,hair:0x55391c}]
 for(const [i,[x,z]] of [[-3.8,-.4],[-3,-.4],[.4,-.4],[3,.95],[-.4,.95],[3.8,2.3]].entries())person(x,z,PI,{...kids[i],size:.76,sit:true})
 person(1.5,-3.2,-.25,{coat:0x3b4a5c,hair:0x6a625c,beard:true,arm:.12});rod([1.6,1.35,-2.85],[2.25,1.9,-3.7],.012,edge)
 picture(-5.67,1.95,-.6,PI/2,1.7,1.2,(c,w,h)=>{
  c.fillStyle='#f0e0b6';c.fillRect(0,0,w,h);c.fillStyle='#a8bf7c';c.strokeStyle='#6b5334';c.lineWidth=6;c.beginPath();for(const [i,[x,y]] of [[.3,.12],[.52,.08],[.62,.25],[.86,.5],[.8,.72],[.62,.8],[.5,.9],[.32,.84],[.26,.6],[.12,.42]].entries())i?c.lineTo(w*x,h*y):c.moveTo(w*x,h*y);c.closePath();c.fill();c.stroke()
  c.strokeStyle='#3f86c4';c.lineWidth=9;c.beginPath();c.moveTo(w*.24,h*.55);c.quadraticCurveTo(w*.5,h*.35,w*.84,h*.58);c.stroke();c.fillStyle='#8a2f2a';c.font='bold 52px Georgia';c.fillText('BAYERN',w*.36,h*.7);c.beginPath();c.arc(w*.74,h*.48,13,0,7);c.fill()
 })
 picture(-5.67,1.95,1.7,PI/2,.9,.65,landscapePainting)
 for(const z of [-2.2,.2,2.6])casement(5.68,1.95,z,-PI/2,1.3,1.5,0xe0b25d);for(const x of [-3.7,3.7])casement(x,1.95,4.28,PI,1.2,1.4,0xe0b25d)
 group(4.9,0,-3.4,-PI/4,()=>{for(const s of [-1,1])box(s*.6,.95,0,.06,1.9,.08,oak);for(let j=0;j<6;j++){rod([-.6,.55+j*.25,0],[.6,.55+j*.25,0],.012,iron,metal);for(let i=0;i<10;i++)orbAt(-.48+i*.09+(i>j+2?.12:0),.55+j*.25,0,.05,.055,.055,[0xc7372c,0xe6a43e,0x2f6b4f,0x3f86c4,0xc7372c,0xe6a43e][j])}})
 stove(-4.9,-3.5,PI/4,0x5d6970);shelf(-3.4,1.5,-4.28,0,1.5,books);shelf(-3.4,2,-4.28,0,1.5,books);shelf(3.4,1.6,-4.28,0,1.7,books)
 for(let i=0;i<9;i++){box(-5.62,1.25,1+i*.28,.06,.05,.05,dark);if(i%2)soft(-5.5,.98,1+i*.28,.16,.34,.26,pick([0x8a4a26,0x35618e,0xa93a2a]),flat)}
 pendant(-2,2.5,0);pendant(2.6,2.5,0)
 return {lights:[[-2,2.35,.2,21],[2.6,2.35,.2,21]],start:3.2}
}
function stationHall(){
 shell(10.4,7.6,3.3,{wall:0xf0dcaf,stone:true,floor:0x8f8371})
 // Ticket counter with a brass grille.
 box(-2.6,.55,-2.35,4.8,1.1,.5,0x1f5a49);soft(-2.6,1.13,-2.35,5,.09,.68,edge);box(-2.6,2.62,-2.35,4.8,.5,.24,0x1f5a49);panel(-2.6,2.62,-2.22,3.4,.36,lettering('Fahrkarten','#ffedb9','#164537','bold 62px Georgia'))
 for(const x of [-4.92,-2.6,-.28])box(x,1.75,-2.35,.14,1.3,.2,dark);for(let i=0;i<=16;i++)if(Math.abs(-4.8+i*.28+2.6)>.05&&!(i>3&&i<6)&&!(i>11&&i<14))rod([-4.8+i*.28,1.18,-2.35],[-4.8+i*.28,2.38,-2.35],.014,brass,metal)
 person(-3.65,-3.05,0,{coat:0x24365c,hat:0x1f2d4d,hair:0x6a625c,beard:true,arm:.02});shelf(-2.6,1.7,-3.78,0,3.8,books);shelf(-2.6,2.2,-3.78,0,3.8,books)
 longBench(3.9,-3.35,0,2,true);longBench(4.75,-.6,-PI/2,2.4,true);longBench(-4.75,1.3,PI/2,2.4,true)
 person(3.5,-3.3,0,{coat:0x693459,skirt:0x5b3a5e,hat:0x7b2f3b,hair:0x8e491c,sit:true})
 for(const [x,z,w,c] of [[2.4,-3.2,.7,0x8a4a26],[2.45,-3.15,.5,0x35618e],[4.6,1.3,.75,0x5c3b28],[-4.6,-.6,.6,0x7b2f3b]]){const y=w===.5?.72:.24;soft(x,y,z,w,.46,.3,c,flat);for(const s of [-1,1])box(x+s*w*.3,y,z+.155,.04,.47,.02,brass,metal);hoop(x,y+.25,z,.07,.014,dark)}
 group(2.6,2.35,-3.72,0,()=>{cyl(0,0,.05,.42,.1,iron,metal,PI/2);cyl(0,0,.11,.36,.02,0xfff0cc,lit,PI/2);for(let i=0;i<12;i++)box(.29*sin(i*TAU/12),.29*cos(i*TAU/12),.13,.022,.06,.01,iron,flat,0,0,-i*TAU/12);beam([0,0,.14],[-.12,.13,.14],.03,iron,flat);beam([0,0,.145],[.13,.2,.145],.022,iron,flat)})
 picture(4.2,1.95,3.78,PI,1.3,1.5,(c,w,h)=>{c.fillStyle='#fff3d4';c.fillRect(0,0,w,h);c.fillStyle='#164537';c.font='bold 92px Georgia';c.textAlign='center';c.fillText('Fahrplan',w/2,120);c.font='50px Georgia';for(const [i,t] of ['Waldweiler  8:12','Deggendorf  9:05','Passau  10:40','Zwiesel  11:25','Landshut  13:10'].entries())c.fillText(t,w/2,235+i*115);c.fillRect(90,150,w-180,6)})
 picture(5.17,1.95,1.6,-PI/2,1.5,1,landscapePainting);picture(-5.17,1.95,-1.1,PI/2,.95,1.25,(c,w,h)=>{landscapePainting(c,w,h);c.fillStyle='#8a2f2a';c.font='bold 88px Georgia';c.textAlign='center';c.fillText('Auf in die',w/2,120);c.fillText('Berge!',w/2,220)})
 casement(-3,1.95,3.78,PI,1.2,1.4,0);casement(2.3,1.95,3.78,PI,1,1.4,0);casement(5.17,2,-1.4,-PI/2,1.1,1.4,0);casement(-5.17,2,1.6,PI/2,1.1,1.4,0)
 stove(.9,-3.2,0,0x4c5358);pendant(-2.4,2.55,.5);pendant(2.2,2.55,.2)
 group(-3.9,0,2.9,0,()=>{cyl(0,.35,0,.2,.7,0xb14a2a,flat);for(let i=0;i<14;i++){const a=i*2.4;beam([0,.7,0],[.4*cos(a),1.1+.35*sin(i),.4*sin(a)],.05,tint(leaf),flat)}})
 return {lights:[[-2.4,2.4,.5,21],[2.2,2.4,.2,21]],start:2.7,stone:true}
}
export const rooms=[hut,farmhouse,windmill,tavern,watermill,church,school,stationHall,throneHall,mirrorHall]
