import {living,PI,TAU,sin,cos,r,pick,tint,undisturbed,group,put,ball,box,soft,lump,rod,beam,cyl,hoop,wood,rock,metal,lit,flat,cone} from './core.js'
import {person,orbAt,flowersIn} from './furniture.js'
import {panel,blue,white,blooms,leaf} from './ornaments.js'
import {castle} from './castle-routes.js'
import {pad,rear} from './flight.js'
import {northPad} from './north.js'
import {height} from './map.js'

const gold=0xe6b653,stone=0xe9d8b8,slate=0x304359,hedge=0x2f5a37
function crest(c,w,h){
 c.fillStyle='#9b2f2c';c.fillRect(0,0,w,h);c.strokeStyle='#e6b653';c.lineWidth=26;c.strokeRect(24,24,w-48,h-48)
 const s=w/6
 for(let i=0;i<4;i++)for(let j=0;j<5;j++){const x=w*.28+i*s*.98,y=h*.28+j*s*.92;c.fillStyle=(i+j)%2?'#fff3da':'#3f86c4';c.beginPath();c.moveTo(x,y-s*.5);c.lineTo(x+s*.5,y);c.lineTo(x,y+s*.5);c.lineTo(x-s*.5,y);c.fill()}
 c.fillStyle='#e6b653';c.beginPath();c.moveTo(w*.28,h*.16);for(const [x,y] of [[.28,.07],[.39,.12],[.5,.05],[.61,.12],[.72,.07],[.72,.16]])c.lineTo(w*x,h*y);c.fill()
}
export function knight(x,z,a,spear=true){
 group(x,0,z,a,()=>{
  const steel=0xaab4bb
  cyl(0,.07,0,.4,.14,0x7b7268,rock)
  for(const s of [-1,1]){rod([s*.12,.14,0],[s*.12,.95,0],.095,steel,metal);orbAt(s*.12,.2,.06,.1,.08,.17,steel,metal);orbAt(s*.12,.58,.04,.11,.11,.11,steel,metal);orbAt(s*.31,1.42,0,.14,.13,.14,steel,metal);rod([s*.33,1.38,0],[s*.38,.98,.1],.07,steel,metal);orbAt(s*.38,.95,.12,.08,.08,.08,0x6c757c,metal)}
  orbAt(0,1.22,0,.28,.34,.2,steel,metal);cyl(0,.93,0,.25,.1,gold,metal);orbAt(0,1.73,0,.16,.2,.17,steel,metal);box(0,1.75,.145,.22,.035,.05,0x15181b,flat);beam([0,1.9,-.05],[0,2.16,-.18],.07,0xb32c20,flat)
  if(spear){rod([.4,.1,.13],[.4,2.5,.13],.022,0x875030);put(cone,metal,.4,2.6,.13,.05,.25,.05,steel);box(.4,2.3,.13,.3,.03,.04,steel,metal)}
 })
}
function statue(x,y,z,size=1,c=stone,m=rock){
 group(x,y,z,0,()=>{
  box(0,.35*size,0,.62*size,.7*size,.62*size,stone,rock);box(0,.72*size,0,.74*size,.1*size,.74*size,stone,rock)
  put(cone,m,0,1.15*size,0,.24*size,.8*size,.2*size,c);orbAt(0,1.6*size,0,.21*size,.27*size,.15*size,c,m);orbAt(0,1.98*size,0,.11*size,.14*size,.12*size,c,m)
  rod([.18*size,1.72*size,0],[.38*size,2.05*size,.1*size],.05*size,c,m);rod([-.18*size,1.72*size,0],[-.3*size,1.38*size,.14*size],.05*size,c,m)
 })
}
function roses(x,y,z,w,d,h=.45){
 for(let i=0;i<w*d*17;i++){const u=x+r(-w/2,w/2),v=z+r(-d/2,d/2),k=y+r(h*.5,h);lump(u,k-.08,v,.15,.14,.15,tint(leaf),flat);put(ball,flat,u,k+.07,v,.075,.07,.075,pick(blooms))}
}
function bench(x,z,a){group(x,0,z,a,()=>{soft(0,.48,0,1.8,.12,.55,stone,rock);for(const s of [-1,1])box(s*.62,.22,0,.2,.44,.45,stone,rock)})}
// Coordinates are local to the plateau, with the gate facing local +Z.
export function falkensteinDetails(){
 undisturbed(()=>{
  for(const s of [-1,1]){
   panel(s*3.45,3.35,10.76,1.05,2.7,crest);rod([s*3.45-.62,4.76,10.8],[s*3.45+.62,4.76,10.8],.045,gold,metal)
   // The side towards the take-off ramp stays clear for walking.
   if(s<0){knight(s*2.55,11.15,0);person(s*2.95,10.0+1.35,0,{coat:0x3b5f94,trousers:0x2b3a55,hat:0x27344d,size:1})}
   // Cannon beside the wall and climbing roses along it.
   group(s*9.4,0,10.2,s*.18,()=>{for(const k of [-1,1]){hoop(k*.42,.48,-.1,.42,.07,0x5b3a27,0,PI/2,0,wood);for(let i=0;i<4;i++)box(k*.42,.48,-.1,.05,.8,.06,0x875030,wood,i*PI/4)}beam([0,.55,-.9],[0,.62,.2],.3,0x6b432b);rod([0,.72,-.6],[0,.92,1.15],.17,0x3c4247,metal);for(const [y,z] of [[.74,-.45],[.83,.3],[.91,1.08]])cyl(0,y,z,.2,.09,0x4c545a,metal,PI/2);for(let i=0;i<4;i++)orbAt(.8+(i%2)*.24,.12+(i===3?.2:0),-.3+Math.floor(i/2)*.24,.12,.12,.12,0x2d3236,metal)})
   for(let i=0;i<70;i++){const x=s*r(5.2,10.7),y=r(.2,3.5)*r(.4,1);lump(x,y,8.68,.2,.18,.12,tint(leaf),flat);if(i%2)put(ball,flat,x,y+.05,8.8,.09,.09,.08,pick([0xd8456b,0xf6b2c0,0xfff0e4]))}
   roses(s*15.5,0,10,6.5,1.1);for(const x of [12,19])group(s*x,0,10,0,()=>{cyl(0,.35,0,.45,.7,stone,rock);put(cone,flat,0,1.4,0,.62,1.5,.62,hedge);orbAt(0,2.35,0,.3,.3,.3,hedge)})
   // Copper gutters, tower banners and chimneys on the residential wings.
   for(let i=0;i<4;i++)box(s*(4.44+.0),7.9-i*.55,10.32,.72-i*.12,.56,.05,i%2?white:blue,flat)
   if(s<0)lampion(s*4.5,11.2)
  }
  for(const [x,z,y] of [[-14,-4.6,20.2],[-10.5,-1.6,20.2],[-4.5,-4.4,20.2],[5.2,-5.5,13],[10.5,-2.5,13]]){box(x,y,z,.85,3.4,.85,0xc9b49a,rock);box(x,y+1.7,z,1.06,.24,1.06,0x8e7b67,rock);for(const k of [-1,1])cyl(x+k*.2,y+2.05,z,.13,.55,0x9b4f37,rock)}
  // Oriel balconies look over the inner courtyard.
  for(const [x,z] of [[-9.8,1.55],[6.4,-.45]])for(const y of [4.35,7.8]){stone2(x,y-.28,z+.55,2.6,.22,1.25);for(let i=-5;i<=5;i++)box(x+i*.23,y+.2,z+1.1,.09,.75,.09,stone,rock);box(x,y+.6,z+1.1,2.6,.1,.18,stone,rock);for(const k of [-1,1])beam([x+k*.9,y-1.1,z],[x+k*.9,y-.35,z+.85],.18,stone,rock);for(let i=0;i<9;i++)put(ball,flat,x-1+i*.25,y+.75,z+1.15,.12,.1,.12,pick(blooms))}
  group(8,0,3.6,0,()=>{for(let i=0;i<16;i++){const a=i*TAU/16;for(let j=0;j<3;j++)soft(cos(a)*.95,.14+j*.27,sin(a)*.95,.36,.26,.36,tint(0xb5a78f),rock,0,-a)}cyl(0,.62,0,.8,.02,0x2f8a96,metal);for(const s of [-1,1])rod([s*.95,.7,0],[s*.7,2.5,0],.05,slate,metal);hoop(0,2.4,0,.7,.05,slate,0,0,0);orbAt(0,3.15,0,.14,.14,.14,gold,metal)})
  statue(-8,0,4,1.35,0x5f8a78,metal);roses(-8,0,4,3.4,2.2,.4)
 })
}
const stone2=(x,y,z,w,h,d)=>box(x,y,z,w,h,d,stone,rock)
function lampion(x,z){cyl(x,1.35,z,.07,2.7,slate,metal);cyl(x,.15,z,.18,.3,slate,metal);box(x,2.95,z,.34,.5,.34,0xffcb70,lit);put(cone,metal,x,3.32,z,.3,.26,.3,slate);orbAt(x,3.5,z,.06,.08,.06,gold,metal)}
const swan=living(function(x,z,a){group(x,-1.42,z,a,()=>{orbAt(0,.2,0,.52,.24,.3,white);for(const s of [-1,1])put(ball,flat,-.12,.34,s*.18,.42,.2,.1,0xf3f1ea);rod([.4,.25,0],[.58,.62,0],.07,white,flat);rod([.58,.6,0],[.5,.95,0],.06,white,flat);orbAt(.56,1,0,.13,.09,.08,white);put(cone,flat,.73,.98,0,.045,.17,.045,0xe88732,0,0,-PI/2)})})
// Local +Z looks across the formal garden to the landing.
export function lakeDetails(){
 undisturbed(()=>{
  for(const s of [-1,1]){
   for(const z of [1.4,5.6])statue(s*2.75,0,z,1.05,0xf4ecda);
   for(const z of [3.5,7.6])group(s*2.75,0,z,0,()=>{cyl(0,.3,0,.4,.6,0x754421);for(let i=0;i<4;i++)orbAt(0,.95+i*.52,0,.56-i*.12,.32,.56-i*.12,tint(hedge,.95,1.1));orbAt(0,2.85,0,.1,.1,.1,gold,metal)})
   lampion(s*2.45,8.2);bench(s*9,7.6,PI);bench(s*13,8,PI)
   // Balustrade with gilded urns along the waterfront.
   for(let i=0;i<34;i++){const x=s*(3+i*.5);cyl(x,.48,13,.1,.72,stone,rock);cyl(x,.4,13,.15,.2,stone,rock)}
   stone2(s*11.3,.06,13,17.2,.14,.5);stone2(s*11.3,.9,13,17.2,.14,.46)
   for(const x of [2.7,8.4,14.1,19.8]){stone2(s*x,.6,13,.62,1.2,.62);cyl(s*x,1.35,13,.2,.3,gold,metal);cyl(s*x,1.55,13,.34,.14,gold,metal);for(let i=0;i<8;i++)put(ball,flat,s*x+.2*cos(i*2.4),1.72+.05*(i%3),13+.2*sin(i*2.4),.12,.11,.12,pick(blooms))}
   for(const x of [7,9.6,12])statue(s*x,11.95,-3.5,.95,gold,metal)
   roses(s*21.2,0,3.5,2.4,8,.5);roses(s*7.2,0,9.3-.6,.9,.5)
   // Garlands and gilded shells above the colonnade.
   for(let i=0;i<3;i++){const x=s*(2.5+i*1.64);for(let k=0;k<=8;k++){const t=k/8;orbAt(x+(t-.5)*1.3,9.9-.42*Math.sin(PI*t),-.62,.1,.09,.08,k%2?gold:0x7f9a55,k%2?metal:flat)}hoop(x,10.15,-.6,.17,.045,gold)}
  }
  for(const [x,z,a] of [[7,26,.4],[9.4,27.5,.7],[-14,25.5,2.6],[-34,12,1.2],[-35.6,14.5,1.5],[35,8,4]])swan(x,z,a)
  // Royal gondola moored off the landing.
  group(-22,-1.4,24.5,.35,()=>{for(let i=-5;i<=5;i++){const w=.75*(1-(i/6.3)**2),y=.012*i*i;box(i*.5,.08+y,0,.52,.08,w*1.9,0x5b2f22);for(const s of [-1,1])box(i*.5,.36+y,s*w,.53,.52,.07,i%2?0x24406b:0x2b4c7e);for(const s of [-1,1])box(i*.5,.65+y,s*w,.53,.05,.1,gold,metal)}for(const x of [-.9,.9])for(const s of [-1,1])rod([x,.5,s*.6],[x,1.9,s*.6],.035,gold,metal);box(0,1.98,0,2.2,.1,1.5,0x9b2f2c,flat);box(0,1.92,0,2.3,.06,1.6,gold,flat);beam([2.6,.5,0],[3.2,1.7,0],.12,gold,metal);orbAt(3.2,1.8,0,.16,.16,.16,gold,metal)})
  person(4.4,9,2.4,{coat:0x7c2f5a,skirt:0x7c2f5a,hat:0xf0dba6,hair:0xc98a3e});person(5.1,8.7,-2.2,{coat:0x24406b,trousers:0xf2ead5,hat:0x1c2330})
 })
}
const timber=0x7a4c2d,plank=0xb78a58
function rail(a,b){const n=Math.max(1,Math.round(Math.hypot(b[0]-a[0],b[2]-a[2])/1.5)),at=t=>a.map((v,i)=>v+(b[i]-v)*t);for(let i=0;i<=n;i++){const p=at(i/n);box(p[0],p[1]+.55,p[2],.15,1.25,.15,0x60432f)}for(const h of [.55,1.12])beam([a[0],a[1]+h,a[2]],[b[0],b[1]+h,b[2]],.12,0x996c42)}
// Terrace, back door and second ramp behind the castle, in world coordinates.
export function rearRamp(){
 const {y,z,half,front,back,foot,ground}=rear,door=castle.x+5.89,wall=castle.z+7.5
 undisturbed(()=>{
  // The door in the garden front, with a small roof and two lanterns.
  group(door,ground,wall,0,()=>{
   for(const s of [-1,1]){stone2(s*.9,1.3,.3,.3,2.6,.5);box(s*.38,1.2,.4,.74,2.4,.14,0x71412b);box(s*.38,.6,.49,.66,.09,.04,slate,metal);box(s*.38,1.9,.49,.66,.09,.04,slate,metal)}
   hoop(.14,1.2,.51,.09,.025,gold);stone2(0,2.72,.35,2.3,.26,.7);box(0,3,.55,2.5,.12,1.2,slate,metal,.28)
   soft(0,.07,1.1,2.2,.14,1.1,0xb5a78f,rock)
  })
  for(const s of [-1,1])group(door+s*1.9,ground,wall+.9,0,()=>lampion(0,0))
  // Low balustrade with roses along the drop, open towards the ramp.
  for(let x=-86;x<=-57;x+=.55)cyl(x,ground+.5,376.7,.09,.72,stone,rock)
  stone2(-71.5,ground+.1,376.7,29.6,.16,.42);stone2(-71.5,ground+.92,376.7,29.6,.14,.46)
  for(const x of [-86.3,-78,-70,-62,-56.7]){stone2(x,ground+.6,376.7,.6,1.2,.6);for(let i=0;i<8;i++)put(ball,flat,x+.2*cos(i*2.4),ground+1.3+.05*(i%3),376.7+.2*sin(i*2.4),.13,.12,.13,pick(blooms))}
  for(const x of [-74,-67])group(x,ground+.1,375.9,PI,()=>bench(0,0,0))
  // Deck, supports down to the rock and the stairs in line behind it.
  for(let x=back+.2;x<front;x+=.4)box(x,y-.09,z,.385,.18,2*half,tint(front-x<1.2?0xd9b46a:plank,.88,1.08))
  for(const v of [z-half+.25,z,z+half-.25]){beam([back,y-.32,v],[front,y-.32,v],.28,timber);for(const x of [front-.5,(front+back)/2,back+.5]){const b=height(x,v);beam([x,b-1,v],[x,y-.3,v],.32,timber);if(x<front-1)beam([x+.1,Math.max(b,y-3.6),v],[x+2.6,y-.4,v],.17,timber)}}
  for(const s of [-1,1]){
   const v=z+s*(half-.1);rail([back+.1,y,v],[front-.2,y,v]);rail([back+.1,y,z+s*1.15],[back+.1,y,v])
   beam([foot,ground-.25,z+s*.95],[back,y-.25,z+s*.95],.2,timber);rail([foot+.1,ground,z+s*1.12],[back,y,z+s*1.12])
   rod([front-.3,y,v],[front-.3,y+3.4,v],.05,0xf5f0e4);for(let i=0;i<5;i++)box(front-.3,y+3.1-.03*i,v-.3-i*.2,.03,.5-i*.08,.2,i%2?white:blue,flat);orbAt(front-.3,y+3.45,v,.09,.09,.09,gold,metal)
  }
  for(let i=0;i<12;i++){const t=(i+.5)/12;box(foot+(back-foot)*t,ground+(y-ground)*t-.06,z,(back-foot)/12+.06,.14,2.1,tint(plank,.88,1.08))}
  for(const s of [-1,1])beam([front-3.1,y+.012,z+s*.75],[front-1.9,y+.012,z],.16,white,flat,.03);beam([front-5,y+.012,z],[front-2,y+.012,z],.16,white,flat,.03)
 })
}
// Timber take-off ramp for paragliders, in world coordinates.
export function launchRamp(){
 timberRamp(pad,height)
 const {x,front,back,stairs,foot,ground,y}=northPad
 group(x,0,front,PI,()=>timberRamp(
  {west:-2,east:2,north:0,south:front-back,y,foot:x-foot,ground,stairs:front-stairs,x:0},
  (u,v)=>height(x-u,front-v)))
}
function timberRamp({west,east,north,south,y,foot,ground,stairs,x:mid},surface){
 const oak=timber
 undisturbed(()=>{
  for(let z=north+.2;z<south;z+=.4)box(mid,y-.09,z,east-west,.18,.385,tint(z-north<1.2?0xd9b46a:plank,.88,1.08))
  for(const x of [west+.25,mid,east-.25]){beam([x,y-.32,north],[x,y-.32,south],.28,oak);for(const z of [north+.5,(north+south)/2,south-.5]){const b=surface(x,z);beam([x,b-1,z],[x,y-.3,z],.32,oak);if(z>north+1)beam([x,Math.max(b,y-3.6),z-.1],[x,y-.4,z-2.6],.17,oak)}}
  // The railing leaves the front edge and the stair landing open.
  rail([west+.1,y,north+.2],[west+.1,y,south-.1]);rail([west+.1,y,south-.1],[east-.1,y,south-.1]);rail([east-.1,y,north+.2],[east-.1,y,stairs-1.2])
  const steps=15
  for(let i=0;i<steps;i++){const t=(i+.5)/steps;box(foot+(east-foot)*t,ground+(y-ground)*t-.06,stairs,(foot-east)/steps+.06,.14,2.1,tint(plank,.88,1.08))}
  for(const s of [-1,1]){beam([foot,ground-.25,stairs+s*.95],[east,y-.25,stairs+s*.95],.2,oak);rail([foot-.15,ground,stairs+s*1.08],[east-.2,y,stairs+s*1.08])}
  for(const t of [.4,.8]){const x=foot+(east-foot)*t;for(const s of [-1,1])beam([x,surface(x,stairs+s)-1,stairs+s*.9],[x,ground+(y-ground)*t-.25,stairs+s*.9],.22,oak)}
  // Pennants, windsock and the starting arrow.
  for(const x of [west+.1,east-.1]){rod([x,y,north+.3],[x,y+3.4,north+.3],.05,0xf5f0e4);for(let i=0;i<5;i++)box(x-.3-i*.2,y+3.1-.03*i,north+.3,.2,.5-i*.08,.03,i%2?white:blue,flat);orbAt(x,y+3.45,north+.3,.09,.09,.09,gold,metal)}
  rod([west+.1,y,south-.2],[west+.1,y+4.6,south-.2],.06,0x60432f);for(let i=0;i<6;i++)cyl(west+.3+i*.33,y+4.45-i*.05,south-.2,.25-i*.025,.33,i%2?white:0xd6452f,flat,0,0,PI/2)
  for(const s of [-1,1])beam([mid+s*.75,y+.012,north+3.1],[mid,y+.012,north+1.9],.16,white,flat,.03);beam([mid,y+.012,north+5],[mid,y+.012,north+2],.16,white,flat,.03)
 })
}
