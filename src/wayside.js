import * as T from 'three'
import {living,scene,PI,TAU,sin,cos,r,pick,tint,hypot,undisturbed,group,put,ball,box,soft,lump,rod,beam,cyl,hoop,log,shade,wood,rock,metal,lit,flat,cone} from './core.js'
import {roof,oak,edge,dark,brass,iron,masonry} from './house.js'
import {station,crossing,crags,track,yard as yardAt,clearing,height,bank,brookBank,railClearance,railZ,railHeight,riverAxis} from './map.js'
import {nearCastleRoad} from './castle-routes.js'
import {panel,lettering,lantern,antlers,weathercock,blooms,leaf,white} from './ornaments.js'

const open=(x,z,gap=.8)=>bank(x,z)>gap&&brookBank(x,z)>gap&&railClearance(x,z)>gap&&!nearCastleRoad(x,z)&&!crags.some(([a,b,s])=>hypot(a-x,(b-z)*1.4)<s*1.55)
const taken=[]
// Look for a verge: off the wheel tracks but still inside the treeless strip.
function verge(x,z,fn,face=true){
 for(let d=0;d<5;d+=.3)for(let i=0;i<12;i++){
  const u=x+d*cos(i*TAU/12),v=z+d*sin(i*TAU/12),t=track(u,v)
  if(t<1.75||t>2.1||yardAt(u,v)<.7||clearing(u,v)<-.2&&yardAt(u,v)<1.2||!open(u,v)||taken.some(([a,b])=>hypot(a-u,b-v)<2.2))continue
  taken.push([u,v])
  // Turn the front of the piece towards the nearest wheel track.
  let best=Infinity,a=0
  if(face)for(let k=0;k<24;k++){const b=k*TAU/24,q=track(u+sin(b),v+cos(b));if(q<best){best=q;a=b}}
  group(u,height(u,v),v,a,fn);return true
 }
}
export function signpost(names){
 shade(0,0,.6);cyl(0,1.2,0,.07,2.4,oak);put(cone,wood,0,2.48,0,.12,.16,.12,dark);masonry(0,.1,0,.4,.22,.4)
 names.forEach((name,i)=>group(0,2.08-i*.36,.02,(i%2?-.35:.3),()=>{
  const s=i%2?-1:1
  soft(s*.5,0,.07,1.1,.27,.06,edge);panel(s*.5,0,.105,1.02,.21,lettering(name,'#fff0cc','#5a3420','bold 106px Georgia'))
 }))
}
export function parkBench(){
 shade(0,0,1.1,.6);for(const s of [-1,1]){box(s*.62,.24,0,.1,.48,.42,dark);box(s*.62,.72,-.2,.08,.6,.07,dark,wood,-.12)}
 for(let i=0;i<3;i++)soft(0,.5,-.14+i*.14,1.6,.05,.12,tint(edge));for(let i=0;i<2;i++)soft(0,.76+i*.18,-.23-i*.02,1.6,.12,.04,tint(edge),wood,-.12)
}
export function lamppost(){
 shade(0,0,.45);cyl(0,1.35,0,.05,2.7,iron,metal);cyl(0,.12,0,.12,.24,iron,metal);hoop(0,2.05,0,.07,.02,brass,PI/2)
 beam([0,2.62,0],[0,2.72,.42],.045,iron,metal);lantern(0,2.24,.42)
}
export function well(){
 shade(0,0,1.5)
 for(let j=0;j<3;j++)for(let i=0;i<14;i++){const a=(i+j*.5)*TAU/14;group(0,0,0,a,()=>masonry(0,.14+j*.27,.78,.35,.27,.24))}
 cyl(0,.6,0,.68,.02,0x27616b,metal);for(const s of [-1,1])box(s*.8,1.25,0,.12,1.75,.12,dark)
 rod([-.95,1.65,0],[.95,1.65,0],.07,oak);for(let i=0;i<5;i++)hoop(-.14+i*.07,1.65,0,.085,.016,0xd9b67c,0,PI/2,0,flat);rod([.95,1.65,0],[1.05,1.4,0],.022,iron,metal)
 rod([0,1.6,.08],[0,1.12,.08],.012,0xd9b67c,flat);cyl(0,1,.08,.13,.22,oak);hoop(0,1.05,.08,.135,.014,iron,PI/2);roof(2.05,.72,2.05,.5,4,8)
}
function mushrooms(x,z){
 const red=r(0,1)<.45
 for(let i=0;i<r(2,6);i++){const u=x+r(-.28,.28),v=z+r(-.28,.28),y=height(u,v),h=r(.08,.2);cyl(u,y+h/2,v,.022+h*.1,h,0xf3e6cb,flat);put(cone,flat,u,y+h+.02,v,.05+h*.28,.05+h*.2,.05+h*.28,red?0xc92f22:tint(0x9a6536));if(red)for(let k=0;k<4;k++)put(ball,flat,u+(.03+h*.18)*cos(k*1.6),y+h+.04+h*.08,v+(.03+h*.18)*sin(k*1.6),.012,.01,.012,white)}
}
const deer=living(function(stag){
 const c=0x9a6338;shade(0,0,1,.5)
 put(ball,flat,0,.98,0,.62,.27,.24,c);put(ball,flat,-.32,1,0,.32,.27,.24,c)
 for(const x of [-.38,.36])for(const z of [-.12,.12]){beam([x,.82,z],[x+.03,.4,z],.085,c,flat);beam([x+.03,.42,z],[x,0,z],.055,dark,flat)}
 beam([.42,1.05,0],[.72,1.5,0],.17,c,flat);put(ball,flat,.82,1.58,0,.2,.11,.1,c);put(ball,flat,.99,1.55,0,.04,.04,.045,0x241711)
 for(const s of [-1,1]){put(ball,flat,.72,1.68,s*.11,.05,.1,.03,c);put(ball,flat,.86,1.62,s*.085,.018,.022,.012,0x18100c)
  if(stag){beam([.74,1.66,s*.05],[.62,2,s*.26],.032,0xe6d3ac,flat);beam([.62,2,s*.26],[.74,2.3,s*.34],.028,0xe6d3ac,flat);beam([.66,1.92,s*.2],[.86,2.06,s*.26],.024,0xe6d3ac,flat);beam([.65,2.08,s*.28],[.5,2.26,s*.32],.022,0xe6d3ac,flat)}}
 put(ball,flat,-.62,1.05,0,.07,.11,.08,white)
})
const rabbit=living(function(){const c=tint(0xa48a6c);shade(0,0,.26);put(ball,flat,0,.12,0,.17,.13,.11,c);put(ball,flat,.15,.22,0,.085,.08,.07,c);for(const s of [-1,1])put(ball,flat,.12,.36,s*.035,.025,.1,.02,c);put(ball,flat,-.16,.13,0,.05,.05,.05,white)})
function hive(c){shade(0,0,.6);for(const s of [-1,1])for(const k of [-1,1])box(s*.2,.15,k*.2,.06,.3,.06,dark);box(0,.55,0,.52,.5,.5,c);box(0,.98,0,.52,.32,.5,tint(c,1.1,1.1));box(0,.38,.27,.3,.04,.06,dark);soft(0,1.17,0,.64,.07,.62,0x6d757a,metal)}

export function hut(){
 antlers(-2.87,3.3,3.36);weathercock(3.6,5,0)
 for(let i=0;i<6;i++){const x=1.25+i*.55;rod([x,2.74,2.5],[x,2.6,2.5],.01,dark);for(let k=0;k<5;k++)beam([x,2.6,2.5],[x+r(-.08,.08),2.28,2.5+r(-.06,.06)],.03,tint([0x7d8f47,0x9b7fa6,0xb58a42][i%3]),flat)}
 // Two-man saw, ladder and snowshoes behind the house.
 box(-3.2,1.75,-2.26,1.7,.17,.03,0x9aa3a6,metal);for(const s of [-1,1])rod([-3.2+s*.86,1.64,-2.27],[-3.2+s*.86,1.98,-2.27],.03,oak)
 for(const s of [-1,1])beam([3.9+s*.22,.02,-2.95],[3.9+s*.22,2.7,-2.35],.07,edge);for(let i=1;i<8;i++)rod([3.68,i*.33,-2.95+i*.0733],[4.12,i*.33,-2.95+i*.0733],.025,oak)
 for(const s of [-1,1]){hoop(.75+s*.22,1.55,-2.26,.19,.022,oak,0,0,0,wood);for(let i=-1;i<=1;i++)rod([.6+s*.22,1.55+i*.09,-2.26],[.9+s*.22,1.55+i*.09,-2.26],.007,0xd9b67c,flat)}
 // Grindstone in a trestle.
 group(1.9,0,-3.3,.2,()=>{shade(0,0,.8);cyl(0,.62,0,.34,.12,0xaea69a,rock,PI/2);for(const s of [-1,1]){beam([-.45,0,s*.16],[.05,.66,s*.16],.07,oak);beam([.45,0,s*.16],[-.05,.66,s*.16],.07,oak)}rod([0,.62,-.24],[0,.62,.3],.025,iron,metal);rod([0,.62,.3],[.2,.62,.3],.02,iron,metal)})
 box(-4.72,1.95,1.3,.24,.34,.26,0xa94634);cyl(-4.86,1.96,1.3,.05,.03,0x1a100b,flat,0,0,PI/2);for(const s of [-1,1])box(-4.74,2.16,1.3+s*.09,.34,.03,.22,dark,wood,s*.6)
}
export function platform(){
  for(const x of [-2.75,2.75]){box(x,1.05,2.66,1.24,.2,.28,oak);for(let i=0;i<12;i++){lump(x-.55+i*.1,1.2,2.66,.1,.09,.11,tint(leaf));put(ball,flat,x-.55+i*.1,1.3,2.66+r(-.08,.12),.05,.05,.05,pick(blooms))}}
  soft(1.55,1.35,2.62,.4,.5,.24,0xf0b429,metal);box(1.55,1.48,2.75,.28,.04,.02,0x1c1814,flat);box(1.55,1.25,2.75,.16,.12,.02,0x1c1814,flat)
  for(const s of [-1,1])lantern(s*1.02,2.05,2.72)
  // Platform side: luggage trolley, flower tubs, bell and a clock on a bracket.
  group(4.4,.41,-3.1,.1,()=>{soft(0,.42,0,1.5,.07,.72,edge);for(const x of [-.5,.5])for(const z of [-.32,.32])hoop(x,.2,z,.18,.03,iron);rod([.75,.42,0],[1.15,1,0],.025,iron,metal);for(const [x,y,w,c] of [[-.35,.65,.6,0x8a4a26],[.3,.63,.5,0x35618e],[-.3,.98,.46,0x7b2f3b]]){soft(x,y,0,w,.34,.42,c,flat);for(const s of [-1,1])box(x+s*w*.28,y,.215,.04,.35,.02,brass,metal)}})
  for(const x of [-10,-6.3,6.4,10]){cyl(x,.63,-2.75,.34,.44,oak);for(const y of [.5,.76])hoop(x,y,-2.75,.35,.02,iron,PI/2);for(let i=0;i<14;i++){const a=i*2.4,d=.27*Math.sqrt(i/14);lump(x+d*cos(a),.93,-2.75+d*sin(a),.11,.12,.11,tint(leaf));put(ball,flat,x+d*cos(a),1.06,-2.75+d*sin(a),.06,.06,.06,pick(blooms))}}
  cyl(-1.35,2.35,-2.66,.03,.5,iron,metal);put(cone,metal,-1.35,2.05,-2.66,.13,.2,.13,brass)
  for(const z of [-5.1,-4.94])cyl(6.6,2.72,z,.34,.03,0xfff0cc,lit,PI/2);cyl(6.6,2.72,-5.02,.38,.13,iron,metal,PI/2);
  group(6.6,2.72,-5.13,0,()=>{beam([0,0,0],[.02,.24,0],.03,iron,flat);beam([0,0,0],[-.16,.05,0],.04,iron,flat)});rod([6.6,3.05,-5.02],[6.6,3.2,-4.6],.03,iron,metal)
  // Water crane for the engine.
  group(13.6,.41,-5.4,0,()=>{cyl(0,1.4,0,.13,2.8,0x1f5a49,metal);cyl(0,.12,0,.24,.24,iron,metal);rod([0,2.75,0],[0,2.75,-1.35],.09,0x1f5a49,metal);rod([0,2.75,-1.35],[0,2.2,-1.45],.1,dark,flat);hoop(.17,1.3,0,.16,.025,0xb32c20,0,PI/2)})
}
function railwayYard(){
 group(station.x,0,station.z,0,platform)
 for(const [x,up] of [[24,1],[-24,0]]){const z=railZ(x)+2.7;group(x,railHeight(x),z,0,()=>{cyl(0,2.4,0,.08,4.8,white,metal);box(0,4.95,0,.2,.2,.2,iron,metal);beam([0,4.45,0],[1.15,up?4.95:4.45,0],.05,0xc7372c,flat,.24);cyl(.95,up?4.86:4.45,.05,.07,.03,white,flat,PI/2);box(-.16,4.45,0,.16,.2,.14,iron,metal);box(-.16,4.45,.08,.09,.1,.02,up?0x59c36a:0xff5b3a,lit);for(let i=1;i<12;i++)rod([-.14,i*.36,.1],[.14,i*.36,.1],.014,iron,metal)})}
}
function riverside(){
 // Lanterns on the long timber bridge, a moored boat and fishing gear.
 const deck=d=>.09+1.6*(1-(2*d/crossing.span)**2)
 for(const s of [-1,1])for(const d of [-10,-4,4,10])group(crossing.x+s*1.94,deck(d)+1.36,crossing.z+d,0,()=>{box(0,.2,0,.2,.32,.2,0xffd873,lit);for(const k of [-1,1])for(const j of [-1,1])box(k*.105,.2,j*.105,.03,.36,.03,iron,metal);put(cone,metal,0,.43,0,.19,.13,.19,iron)})
 const bx=16,bz=riverAxis(16)-7.4
 group(bx,-.12,bz,.35,()=>{for(let i=-3;i<=3;i++){const w=.62*(1-(i/4.4)**2);box(i*.42,.04,0,.44,.06,w*1.8,tint(oak));for(const s of [-1,1])box(i*.42,.24,s*w,.46,.4,.06,tint(0x7b4a2b),wood,s*.22,-s*i*.075)}for(const x of [-.6,.5])box(x,.32,0,.24,.05,1.1,edge);for(const s of [-1,1]){rod([-.2,.46,s*.55],[1.15,.3,s*.95],.025,edge);box(1.25,.28,s*.98,.34,.03,.13,edge)}})
}
export function wayside(){
 undisturbed(()=>{
  hut();railwayYard();riverside()
  verge(-7,10,()=>signpost(['Bachmühle','Wirtshaus','Kirche']))
  verge(7,10.5,()=>signpost(['Windmühle','Wasserfall','Wirtshaus']))
  verge(-10.5,-9,()=>signpost(['Bahnhof','Schule','Bauernhof']))
  verge(1.2,11,well)
  for(const [x,z] of [[-12,8],[8,11],[-6,-8.8],[14,-2],[-13.5,20],[3,-9],[-17,-3.8],[2,29]])verge(x,z,parkBench)
  for(const [x,z] of [[-4,6.4],[4,7],[-9,2],[-9,-6],[3.5,-13],[13.5,3],[2.5,17],[-11.5,15],[-15,24],[-19,.6],[16.5,-5],[-12,-20]])verge(x,z,lamppost)
  for(const x of [0,1,2])group(28.9+x*.85,height(28.9+x*.85,-.9),-.9,.1,()=>hive([0x3f86c4,0xe6a43e,0x5d8f56][x]))
  for(const [x,z,a,s] of [[36,-14,.6,1],[38.4,-15.6,2.4,0],[-40,-8,2,0],[-41.5,24,.4,1],[-39,22.5,3.5,0],[31,42,1.2,1],[33.5,43,4,0]])if(open(x,z)&&track(x,z)>2)group(x,height(x,z),z,a,()=>deer(s))
  for(let i=0;i<40;i++){const x=r(-46,46),z=r(-34,46);if(open(x,z)&&track(x,z)>1.8&&clearing(x,z)>.4)group(x,height(x,z),z,r(0,TAU),rabbit)}
  for(let i=0;i<620;i++){const x=r(-48,48),z=r(-36,50);if(open(x,z)&&track(x,z)>1.6&&clearing(x,z)>.2)mushrooms(x,z)}
  for(let i=0;i<46;i++){
   // Fallen, mossy trunks between the trees.
   const x=r(-46,46),z=r(-34,48);if(!open(x,z,2)||track(x,z)<3.4||clearing(x,z)<1.2)continue
   const a=r(0,PI),l=r(1,2.1),u=l*cos(a),v=l*sin(a),w=r(.14,.27),at=s=>[x+s*u,height(x+s*u,z+s*v)+w*.7,z+s*v]
   log(at(-1),at(1),w);shade(x,z,l*.8)
   for(let k=0;k<7;k++){const t=r(-.9,.9),p=at(t);lump(p[0],p[1]+w*.82,p[2],r(.1,.24),.045,r(.08,.15),tint(0x74873a))}
  }
 })
}
// Swallows over the roofs and butterflies above the meadows.
export function wildlife(){
 const wing=(points)=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(points,3));return g}
 const flocks=[
  {n:18,geo:wing([0,0,-.16,0,0,.16,.62,0,-.1, .62,0,-.1,0,0,.16,.75,0,-.28]),color:()=>0x27303a,beat:9,size:1},
  {n:64,geo:wing([0,0,-.02,0,0,.05,.12,0,-.07, 0,0,.05,.09,0,.08,.12,0,-.07]),color:()=>pick([0xf6c64a,0xf4f0e2,0x6fa8dc,0xe8793a]),beat:17,size:1}
 ]
 const o=new T.Object3D(),side=new T.Matrix4(),flip=new T.Matrix4().makeScale(-1,1,1)
 undisturbed(()=>{for(const f of flocks){
  f.mesh=new T.InstancedMesh(f.geo,new T.MeshBasicMaterial({side:T.DoubleSide}),f.n*2);f.mesh.frustumCulled=false;scene.add(f.mesh)
  f.items=Array.from({length:f.n},(_,i)=>{const c=new T.Color(f.color());f.mesh.setColorAt(i*2,c);f.mesh.setColorAt(i*2+1,c);let x=0,z=0;do{x=r(-34,34);z=r(-24,34)}while(f.n>20&&(track(x,z)<.8||bank(x,z)<.3));return {x,z,p:r(0,TAU),v:r(.7,1.3),h:r(0,1)}})
 }})
 return (t,light)=>{
  flocks.forEach((f,k)=>{
   f.mesh.visible=light>.35
   if(!f.mesh.visible)return
   f.items.forEach(({x,z,p,v,h},i)=>{
    const a=t*(k?.55:.24)*v+p
    if(k){const u=x+1.3*sin(a)+.4*sin(a*3.1),w=z+1.2*cos(a*.8)+.3*cos(a*2.7);o.position.set(u,height(u,w)+.45+h*.5+.16*sin(t*3*v+p),w);o.rotation.set(0,a*1.7,0)}
    else{const R=9+h*13;o.position.set(x*.5+R*cos(a),13+h*7+1.2*sin(a*2),z*.4+R*sin(a));o.rotation.set(0,-a+PI,.3,'YXZ')}
    o.updateMatrix()
    const flap=(k?.75:.42)*sin(t*f.beat*v+p)+(k?.35:.1)
    for(const s of [0,1]){side.makeRotationZ(flap);if(s)side.premultiply(flip);side.premultiply(o.matrix);f.mesh.setMatrixAt(i*2+s,side)}
   })
   f.mesh.instanceMatrix.needsUpdate=true
  })
 }
}
