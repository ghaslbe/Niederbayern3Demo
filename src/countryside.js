import * as T from 'three'
import {boulder} from './rocks.js'
import {meadowDistance} from './land.js'
import {living,scene,C,PI,TAU,sin,cos,r,pick,tint,hypot,smooth,noise,undisturbed,group,put,ball,box,soft,lump,rod,beam,cyl,hoop,log,cone,wood,rock,metal,lit,flat,bark} from './core.js'
import {height,bank,brookBank,falls,stream,width} from './map.js'
import {lake,shore} from './castle-routes.js'
import {roof,gable,windowFrame,masonry,oak,edge,dark,brass,iron} from './house.js'
import {hamlets,meadowAt,cultivated,relief} from './hamlets.js'
import {blooms,leaf,white,blue} from './ornaments.js'
import {trees} from './foehrenau.js'
import {pierce} from './craters.js'
import {pasture} from './cattle.js'
import {haystack,flowerBox,hen} from './farm-school.js'

// Everything here belongs to a site; heights follow the slope below each piece.
let site
const ground=(u,v)=>height(site.x+u*cos(site.a)+v*sin(site.a),site.z-u*sin(site.a)+v*cos(site.a))-site.y
const on=(u,v,a,fn)=>group(u,ground(u,v),v,a,fn)
function fence(points){
 for(let i=1;i<points.length;i++){
  const [a,b]=points[i-1],[c,d]=points[i],n=Math.max(1,Math.round(hypot(c-a,d-b)/1.8))
  for(let k=0;k<n;k++){
   const u=a+(c-a)*k/n,v=b+(d-b)*k/n,U=a+(c-a)*(k+1)/n,W=b+(d-b)*(k+1)/n,y=ground(u,v),Y=ground(U,W)
   box(u,y+.5,v,.13,1.3,.13,tint(oak));for(const h of [.45,.92])beam([u,y+h,v],[U,Y+h,W],.09,tint(edge))
  }
 }
 const [u,v]=points.at(-1)
 if(u!==points[0][0]||v!==points[0][1])box(u,ground(u,v)+.5,v,.13,1.3,.13,oak)
}
const paddock=(w,d,gap=0)=>fence([[-w+gap,d],[-w,d],[-w,-d],[w,-d],[w,d],[gap?1.2:-w+gap,d]])
function cottage(w,d,h,colors,{door=0x5a3420,boxes=true,wall=0xfff0cc,timber=false}={}){
 box(0,-.9,0,w+.3,2.6,d+.3,0x8d8276,rock);box(0,h/2+.2,0,w,h,d,wall,timber?wood:rock)
 for(const s of [-1,1]){
  group(0,0,s*d/2,s>0?0:PI,()=>{
   if(timber)for(let i=0;i<h/.3;i++)rod([-w/2-.15,.5+i*.3,0],[w/2+.15,.5+i*.3,0],.14,tint(0x9a6238))
   for(const k of [-1,1]){windowFrame(k*w*.3,1.45,.12,.75,.8,true);if(boxes)flowerBox(k*w*.3,.93,.34,.95)}
   if(s>0){box(0,1.18,.12,1.05,2,.1,door);for(const k of [-1,1])box(k*.56,1.2,.15,.12,2.1,.14,dark);hoop(.33,1.15,.2,.06,.015,brass);soft(0,.1,.55,1.4,.3,.8,0x948b7c,rock)}
  })
  group(s*w/2,0,0,s*PI/2,()=>windowFrame(0,1.5,.1,.8,.8,false))
 }
 gable(w,d/2,h+.15,d*.42);roof(w+1.1,d/2+.75,h-.25,d*.42+.5,7,Math.round(w*2.4),colors)
 box(w*.28,h+d*.35,-.5,.6,1.9,.6,0x9b8a7a,rock);box(w*.28,h+d*.35+1,-.5,.76,.14,.76,dark,rock)
}
const slates=[0x7b6a58,0x6b5a49,0x8a7763,0x5f5144],tiles=[0xbf6039,0xa4462b,0xd66f38,0xb7553d]
const sheep=living(function(){const c=tint(0xf2ead9,.94,1.04);for(const x of [-.24,.24])for(const z of [-.12,.12])box(x,.17,z,.07,.36,.07,0x3a3029,flat);for(let i=0;i<7;i++)put(ball,flat,-.28+(i%4)*.19,.55+.07*(i%2),-.1+.2*Math.floor(i/4),.24,.22,.22,c);put(ball,flat,.5,.66,0,.17,.15,.12,0x3a3029);for(const s of [-1,1])put(ball,flat,.44,.72,s*.13,.05,.03,.08,0x3a3029)})
function fruitTree(){
 rod([0,-.3,0],[.05,1.5,0],.13,0x5b4231,bark);for(let i=0;i<3;i++){const a=i*2.1;rod([.05,1.35,0],[.6*cos(a),2.1,.6*sin(a)],.06,0x5b4231,bark)}
 for(let i=0;i<13;i++){const a=i*2.4,d=.95*Math.sqrt(i/13);lump(d*cos(a),2.35+.5*(1-d)+r(-.2,.25),d*sin(a),.55,.46,.55,tint(0x5f8234,.8,1.25),flat)}
 for(let i=0;i<15;i++){const a=i*2.4;put(ball,flat,1.05*cos(a),2.1+r(-.25,.6),1.05*sin(a),.085,.09,.085,pick([0xd13a28,0xe8b83a,0xc92f22]))}
}
const kinds={
 alm(){
  cottage(6,4.4,2.3,slates,{timber:true,wall:0x9a6238});for(let i=0;i<9;i++)lump(-2.6+i*.65,3.35+.2*(i%2),1.5,.2,.13,.18,0x8d8a84)
  on(-4.6,2.6,.3,()=>{soft(0,.3,0,1.8,.5,.6,0x7a4c2d);box(0,.54,0,1.6,.02,.44,0x3c8d99,metal);rod([-.9,0,0],[-.9,1.3,0],.08,oak);rod([-.9,1.1,0],[-.4,1,0],.04,oak)})
  on(3.6,3.4,-.2,()=>{soft(0,.74,0,1.7,.08,.75,edge);for(const s of [-1,1]){box(s*.65,.36,0,.12,.74,.6,dark);soft(0,.44,s*.7,1.7,.07,.3,edge)}for(const x of [-.4,.35]){cyl(x,.86,.1,.07,.17,0xb36a24);cyl(x,.96,.1,.072,.03,0xffe6c1,flat)}})
  for(let j=0;j<3;j++)for(let i=0;i<8-j;i++)log([-3.35,ground(-3.6,-1)+.15+j*.25,-1.9+i*.28+j*.14],[-4,ground(-3.6,-1)+.15+j*.25,-1.9+i*.28+j*.14],.13)
  for(const side of [-1,1])pasture(side*5.77,-2.16,.85,1.91,1)
 },
 farm(){
  cottage(8,5.4,3.1,tiles,{door:0x44655a});on(-7,-2,PI/2,()=>cottage(4.6,3.6,2,slates,{boxes:false,timber:true}))
  paddock(8.6,7.6,3);for(const [u,v] of [[3,4.8],[-2.4,5],[4.6,6]])on(u,v,r(0,6),()=>hen(pick([0xb4562a,0xf6ead2])));on(6,-4.6,0,()=>haystack(1));on(6.6,1,0,fruitTree);on(-5.8,4.6,.4,()=>{for(let i=0;i<4;i++)for(let j=0;j<4;j++)lump(i*.55-.8,.14,j*.55-.8,.2,.2,.2,tint(i%2?0x88983d:0x5f8234),flat)})
 },
 barn(){cottage(5.6,4.2,2.5,slates,{boxes:false,timber:true,wall:0x8a5a36});on(4,1.4,0,()=>haystack(.9));on(4.4,-1.2,0,()=>haystack(.75))},
 field(type){
  for(let i=0;i<30;i++)for(let j=0;j<(type==='cabbages'?12:22);j++){
   if(type==='cabbages'){if(i>15)break;const u=-5.6+i*.75,v=-4.9+j*.88,y=ground(u,v);lump(u,y+.13,v,.24,.22,.24,tint(j%3?0x7f9a48:0xb5593a),flat);if(j%2)for(let k=0;k<3;k++)lump(u+.2*cos(k*2),y+.08,v+.2*sin(k*2),.13,.06,.13,tint(0x6d8a3a),flat);continue}
   const u=-5.7+i*.39+r(-.1,.1),v=-4.8+j*.45+r(-.1,.1),y=ground(u,v),h=r(.6,1)
   if(type==='wheat'){box(u,y+h/2,v,.06,h,.06,tint(0xc3962b),flat,0,0,-.05);put(ball,flat,u+.03,y+h,v,.11,.22,.1,tint(0xf4c654),0,0,-.17)}
   else{box(u,y+h*.3,v,.03,h*.6,.03,leaf,flat);put(ball,flat,u,y+h*.62,v,.1,.07,.1,i*j%7===0?0x4f6fc4:tint(0xd6321f))}
  }
  paddock(6.4,5.6,4)
 },
 sheep(){paddock(6.4,5.8,4);for(let i=0;i<9;i++)on(r(-5,5),r(-4.6,4.6),r(0,6),sheep);on(4.4,-4,0,()=>{soft(0,.32,0,1.6,.4,.6,oak);for(let i=0;i<8;i++)lump(-.6+i*.17,.56,0,.18,.1,.25,tint(0xe0b04d),wood)})},
 cows(){
  paddock(6.6,5.8,4);pasture(0,0,4.23,3.32,4)
  on(-4.8,-4,0,()=>{
   soft(0,.26,0,1.9,.55,.8,0x9b9389,rock);box(0,.55,0,1.72,.02,.65,0x3c8d99,metal)
   for(const side of [-1,1]){
    box(0,.54,side*.36,1.9,.18,.1,0xc0ad95,rock)
    box(side*.9,.54,0,.1,.18,.72,0xc0ad95,rock)
   }
   rod([-.78,.5,-.35],[-.78,.91,-.35],.04,iron,metal)
   rod([-.78,.91,-.35],[-.78,.91,0],.04,iron,metal)
  })
 },
 hay(){for(let i=0;i<8;i++)on(-4.5+(i%4)*3+r(-.4,.4),-1.8+Math.floor(i/4)*3.6+r(-.4,.4),r(0,3),()=>haystack(r(.65,.95)));on(0,4.6,.3,()=>{for(const s of [-1,1])beam([s*1.6,0,0],[s*1.6,1.8,0],.09,oak);for(let i=0;i<4;i++){rod([-1.7,.5+i*.4,0],[1.7,.5+i*.4,0],.03,oak);for(let k=0;k<9;k++)lump(-1.5+k*.37,.44+i*.4,0,.23,.18,.16,tint(0xd2b456),wood)}})},
 orchard(){for(let i=0;i<3;i++)for(let j=0;j<3;j++)on((i-1)*3.8+r(-.4,.4),(j-1)*3.4+r(-.4,.4),r(0,6),fruitTree);on(1.9,1.7,0,()=>{for(const s of [-1,1])beam([s*.2,0,.5],[s*.13,2.1,0],.05,edge);for(let i=1;i<7;i++)rod([-.18,i*.3,.5-i*.07],[.18,i*.3,.5-i*.07],.02,oak);cyl(.8,.16,.3,.22,.3,edge);for(let i=0;i<6;i++)put(ball,flat,.8+.1*cos(i*2),.34,.3+.1*sin(i*2),.08,.08,.08,0xd13a28)});paddock(6.2,5.6,4)},
 chapel(){
  box(0,.6,0,2.8,3.8,3.2,0xfff3dc,rock);box(0,-.7,0,3,1.9,3.4,0x8d8276,rock);gable(3,1.5,2.5,1.2)
  group(0,0,0,PI/2,()=>roof(4,1.85,2.3,1.5,6,9,tiles));box(0,1.35,1.62,1,1.9,.08,0x5a3420);cyl(0,2.3,1.62,.5,.08,0x5a3420,wood,PI/2);cyl(0,3.15,1.7,.24,.06,0xffbd50,lit,PI/2)
  for(const s of [-1,1]){box(s*1.42,1.6,0,.05,1,.5,0x5099b2,lit);on(s*1.9,2.2,0,()=>{for(let i=0;i<10;i++){const u=r(-.5,.5),v=r(-.4,.4);lump(u,.16,v,.14,.14,.14,tint(leaf),flat);put(ball,flat,u,.32,v,.07,.07,.07,pick(blooms))}})}
  box(0,4.5,.9,.7,1.2,.7,0xfff3dc,rock);put(cone,metal,0,5.5,.9,.52,.95,.52,0x37786b);rod([0,5.8,.9],[0,6.8,.9],.035,brass,metal);rod([-.24,6.45,.9],[.24,6.45,.9],.035,brass,metal)
 },
 stand(){for(const x of [-.75,.75])for(const z of [-.75,.75])beam([x*1.35,ground(x*1.35,z*1.35)-.1,z*1.35],[x,3.3,z],.13,oak,bark);for(const s of [-1,1]){beam([s*.95,.8,-.95],[s*.8,2.8,.8],.08,edge);beam([-.95,.9,s*.95],[.8,2.8,s*.8],.08,edge)}box(0,3.35,0,1.9,.12,1.9,edge);for(const s of [-1,1]){box(s*.88,3.85,0,.07,.9,1.8,tint(oak));box(0,3.85,s*.88,1.8,.9,.07,tint(oak))}for(const x of [-.82,.82])for(const z of [-.82,.82])box(x,4.4,z,.1,2,.1,dark);group(0,0,0,0,()=>roof(2.4,1.3,5.2,.6,4,7,slates));for(const s of [-1,1])beam([s*.24,ground(0,1.9),1.9],[s*.24,3.4,.95],.06,edge);for(let i=1;i<10;i++)rod([-.24,i*.34,1.9-i*.095],[.24,i*.34,1.9-i*.095],.025,oak)},
 ruin(){
  for(let i=0;i<34;i++){const a=i*TAU/34;if(i>25&&i<30)continue;const u=4.3*cos(a),v=4.3*sin(a),h=Math.floor(2+6*noise(i*.42,3));for(let j=-1;j<h;j++)group(u,ground(u,v)+.25+j*.46,v,-a,()=>masonry(0,0,0,.62,.45,.8))}
  for(let i=0;i<26;i++){const u=r(-6,6),v=r(-6,6);lump(u,ground(u,v)+.1,v,r(.2,.5),r(.15,.36),r(.2,.45),tint(0x99918a))}
  for(let i=0;i<60;i++){const a=r(0,TAU),u=4.72*cos(a),v=4.72*sin(a);lump(u,ground(u,v)+r(.1,1.7),v,.26,.24,.26,tint(leaf,.65,1.1),flat)}
 },
 camp(){
  for(const [u,v,a,c] of [[-1.8,-1,.6,0xd9c08c],[1.9,-1.2,-.5,0x9b4b36]])on(u,v,a,()=>{for(const s of [-1,1])box(s*.55,.72,0,.05,1.85,2.3,c,flat,0,0,s*.72);rod([0,1.42,-1.2],[0,1.42,1.2],.03,oak);put(cone,flat,0,.5,1.12,.55,1.05,.03,0x2a1c14)})
  on(0,1.8,0,()=>{for(let i=0;i<9;i++)lump(.55*cos(i*.7),.08,.55*sin(i*.7),.16,.13,.16,0x8d8a84);for(let i=0;i<4;i++)log([-.4*cos(i*.8),.08,-.4*sin(i*.8)],[.4*cos(i*.8),.16,.4*sin(i*.8)],.06);for(let i=0;i<6;i++)put(cone,lit,r(-.14,.14),.35,r(-.14,.14),.08,.45,.08,pick([0xff8a26,0xffc34d]));for(const s of [-1,1])log([s*1.4,.2,-.7],[s*1.4,.2,.7],.2);rod([-.9,0,0],[0,1.4,0],.03,oak);rod([.9,0,0],[0,1.4,0],.03,oak);cyl(0,.85,0,.17,.24,iron,metal)})
 },
 kiln(){put(cone,rock,0,.9,0,2.1,2.6,2.1,0x4a3a2c);for(let i=0;i<60;i++){const a=r(0,TAU),t=r(0,1),d=2-.75*t;lump(d*cos(a),.1+1.9*t,d*sin(a),.25,.16,.25,tint(0x57462f))}for(let j=0;j<3;j++)for(let i=0;i<7-j;i++)log([2.6+0,ground(3,0)+.18+j*.3,-1.1+i*.34+j*.17],[4.2,ground(3,0)+.18+j*.3,-1.1+i*.34+j*.17],.16)}
}
function strew(count,area,build){
 for(let i=0;i<count;i++){const x=r(-area[0],area[0]),z=r(area[1],area[2]);if(hypot(x,z)>48&&meadowAt(x,z,.35)&&!cultivated(x,z))build(x,z,height(x,z))}
}
function mesh(tris,colors){
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(tris,3));g.setAttribute('color',new T.Float32BufferAttribute(colors,3));g.computeVertexNormals();return g
}
function bladeClump(){
 const p=[],c=[];for(let i=0;i<11;i++){const a=i*2.4,b=a+1.3,d=.17*Math.sqrt(i/11),x=d*cos(a),z=d*sin(a),h=.32+.3*((i*5)%7)/7;p.push(x-.018*cos(b),-.05,z-.018*sin(b),x+.018*cos(b),-.05,z+.018*sin(b),x+.17*cos(a),h,z+.17*sin(a));c.push(.3,.3,.28,.36,.38,.32,1.15,1.15,1)}
 return mesh(p,c)
}
// Bent blades with a few pale seed heads among the shorter village grasses.
function oatGrass(){
 const p=[],c=[]
 function blade(a,b,d,tone){
  p.push(...a,...b,...d)
  c.push(...tone,...tone,...tone)
 }
 for(let i=0;i<9;i++){
  const a=i*2.4,x=cos(a),z=sin(a),h=.23+.17*noise(i,9)
  const base=[x*.06,-.035,z*.06],bend=[x*.12,h*.7,z*.12]
  const tip=[x*.24,h,z*.24],left=[base[0]-.028*z,0,base[2]+.028*x]
  blade(base,left,bend,[.35,.43,.28])
  blade(bend,left,tip,[.88,.97,.69])
  if(i%3)continue
  const ear=[x*.16,h+.13,z*.16]
  blade(base,[x*.06+.018*z,0,z*.06-.018*x],ear,[.95,.89,.58])
  blade(ear,[ear[0]+.043*z,ear[1]+.045,ear[2]-.043*x],[x*.21,h+.26,z*.21],[1.68,1.35,.89])
 }
 return mesh(p,c)
}
function flowerClump(){
 // White heads take their colour from each instance; stems are nearly black-green.
 const p=[],c=[];for(let i=0;i<8;i++){const a=i*2.4,d=.36*Math.sqrt(i/8),x=d*cos(a),z=d*sin(a),h=.18+.2*((i*3)%5)/5,w=.055
  p.push(x-.01,0,z,x+.01,0,z,x,h,z);c.push(.08,.14,.05,.08,.14,.05,.12,.2,.07)
  for(let k=0;k<4;k++){const u=k*PI/2,v=u+PI/2;p.push(x,h+.035,z,x+w*cos(v),h,z+w*sin(v),x+w*cos(u),h,z+w*sin(u));c.push(1.1,1.1,1.1,.95,.95,.95,.95,.95,.95)}}
 return mesh(p,c)
}
function merge(parts){
 const p=[],c=[],v=new T.Vector3()
 for(const [x,y,z,w,h,d,l] of parts){const q=(w>.8?new T.IcosahedronGeometry(1,1):new T.IcosahedronGeometry(1,0)).attributes.position;for(let i=0;i<q.count;i++){v.fromBufferAttribute(q,i);p.push(x+v.x*w,y+v.y*h,z+v.z*d);const k=l*(.68+.34*v.y);c.push(k,k,k)}}
 return mesh(p,c)
}
export function countryside(){
 undisturbed(()=>{
  for(const h of hamlets){
   site={...h,a:Math.atan2(-h.x,-h.z)+r(-.4,.4),y:0};site.y=height(h.x,h.z)
   group(h.x,site.y,h.z,site.a,()=>kinds[h.kind]?kinds[h.kind]():kinds.field(h.kind))
  }
  // Loose rocks with moss, fallen trunks and ferny undergrowth.
  strew(1500,[205,-170,330],(x,z,y)=>{
   if(relief(x,z,1)>1.7)return
   const s=r(.16,.62)*(y>26?1.7:1),c=tint(pick([0x85817c,0x93938b,0x756f69]))
   boulder(x,y+.1*s,z,s,s*r(.6,1),s*.8,c)
   if(s>.4){
    boulder(x+s*.7,height(x+s*.7,z+s*.3),z+s*.3,s*.5,s*.4,s*.45,c)
    if(y<26)boulder(x-s*.56,height(x-s*.56,z),z,s*.52,s*.38,s*.43,tint(0x858769))
   }
  })
  strew(330,[170,-150,215],(x,z,y)=>{if(y>28)return;const a=r(0,PI),l=r(.8,1.8),w=r(.12,.24),at=s=>[x+s*l*cos(a),height(x+s*l*cos(a),z+s*l*sin(a))+w*.7,z+s*l*sin(a)];log(at(-1),at(1),w);for(let k=0;k<4;k++){const q=at(r(-.8,.8));lump(q[0],q[1]+w*.85,q[2],.16,.045,.12,tint(0x74873a))}})
  // Crosses mark a few reachable summits.
  for(const [cx,cz] of [[18,284],[86,363],[-181,337],[122,247]]){
   let x=cx,z=cz;for(let i=0;i<60;i++){let bx=x,bz=z;for(let k=0;k<8;k++){const u=x+1.5*cos(k*PI/4),v=z+1.5*sin(k*PI/4);if(height(u,v)>height(bx,bz)){bx=u;bz=v}}if(bx===x&&bz===z)break;x=bx;z=bz}
   group(x,height(x,z),z,.3,()=>{box(0,2.4,0,.28,5.4,.28,oak);box(0,3.8,0,2.5,.26,.24,oak);for(let i=0;i<16;i++)lump(.75*cos(i),.1+.2*(i%3),.75*sin(i),.42,.34,.42,tint(0x8d8a84));for(const s of [-1,1])rod([0,3.6,0],[s*1.9,-.2,1.2],.02,iron,metal)})
  }
  // Water lilies near the lake shore and willows' reeds beside the stream.
  for(let i=0;i<520;i++){const a=r(0,TAU),x=lake.x+66*cos(a)*r(.5,1),z=lake.z+44*sin(a)*r(.5,1),d=shore(x,z);if(d<.72||d>1.02||hypot((x-lake.x)/30,(z-lake.z)/22)<1.15||Math.abs(z-46)<4&&x<lake.x)continue;cyl(x,4.615,z,r(.2,.42),.02,tint(0x4f8a45),flat);if(i%4===0){put(ball,flat,x,4.7,z,.14,.08,.14,pick([0xfff3f0,0xf3b4c8]));put(ball,flat,x,4.76,z,.05,.05,.05,0xffcf4a)}}
  // Rainbow-coloured stones and viewing bench below the waterfalls.
  for(const f of falls){const x=stream(f.z-9)+width(f.z-9)+3,z=f.z-9;if(relief(x,z,1.2)<1.5)group(x,height(x,z),z,-PI/2,()=>{for(const s of [-1,1])box(s*.6,.24,0,.12,.5,.42,dark);soft(0,.5,0,1.6,.08,.45,edge);soft(0,.9,-.22,1.6,.34,.07,edge)})}
 })
}
// Light vegetation uses few triangles and one draw call per 100 metre tile.
export function undergrowth(){
 undisturbed(()=>{
  const plain=pierce(new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})),leafy=new T.MeshLambertMaterial({vertexColors:true})
  const crown=merge([[0,3.1,0,1.35,1.2,1.3,1],[.8,2.65,.3,.95,.8,.9,.88],[-.75,2.7,-.35,1,.85,.95,.92],[.1,2.5,-.85,.85,.75,.82,.84],[-.2,3.95,.2,.85,.75,.82,1.12]])
  const bush=merge([[0,.38,0,.62,.5,.58,1],[.5,.28,.2,.42,.36,.42,.85],[-.42,.26,-.24,.46,.36,.42,.9],[.05,.3,-.5,.4,.32,.38,.82]])
  const tiles=new Map(),o=new T.Object3D()
  function add(kind,geo,mat,x,y,z,s,h,color){
   const k=kind+Math.floor(x/100)+','+Math.floor(z/100);if(!tiles.has(k))tiles.set(k,{geo,mat,items:[]})
   o.position.set(x,y,z);o.rotation.set(0,r(0,TAU),0);o.scale.set(s,h,s);o.updateMatrix();tiles.get(k).items.push([o.matrix.clone(),C(color)])
  }
  const clump=bladeClump(),flower=flowerClump()
  strew(26000,[205,-170,300],(x,z,y)=>{if(y>36||noise(x*.09,z*.09)<.3)return;const s=r(.7,1.6);add('g',clump,plain,x,y,z,s,s*r(.7,1.2),tint(pick([0x86a03c,0xa3ad4c,0x6d8a30,0xc0ad4a])))})
  strew(17000,[205,-170,290],(x,z,y)=>{const n=noise(x*.055+9,z*.055);if(y>38||n<.52)return;const hue=noise(x*.021,z*.021+40);add('f',flower,plain,x,y,z,r(.8,1.5),r(.9,1.5),y>22?pick([0x5a78d6,0xffffff,0xd8587c]):hue<.42?pick([0xffd23f,0xffffff]):hue<.56?pick([0xe2492f,0xffffff,0xffd23f]):pick([0xb198ed,0xf5a9c0,0xffffff]))})
  strew(2300,[205,-170,260],(x,z,y)=>{if(y>30||noise(x*.05,z*.05+7)<.44)return;const s=r(.7,1.7);add('b',bush,leafy,x,y-.08,z,s,s*r(.8,1.15),tint(pick([0x4f7031,0x6d8437,0x3e6130,0xa8782f]),.8,1.2))})
  strew(1500,[205,-165,235],(x,z,y)=>{
   // Broadleaf groves bring autumn colour between the dark spruces.
   if(y>27||noise(x*.03+3,z*.03)<.54||relief(x,z,1)>1.3||!meadowAt(x,z,2))return
   const s=r(.95,1.75);add('t',crown,leafy,x,y-.1,z,s,s*r(.95,1.2),tint(pick([0x6f8f35,0x86973a,0xd0a02f,0xc9762a,0xe0b83a,0x57803a]),.85,1.12))
   rod([x,y-.4,z],[x,y+2.7*s,z],.15*s,0x5b4231,bark)
  })
  for(const [x,z] of trees){
   const s=r(.9,1.35),y=height(x,z);add('t',crown,leafy,x,y-.1,z,s,s*r(.95,1.2),tint(pick([0x6f8f35,0x86973a,0xd0a02f,0xc9762a]),.85,1.12))
   rod([x,y-.4,z],[x,y+2.7*s,z],.15*s,0x5b4231,bark)
  }
  const oats=oatGrass()
  // Keep the grazing area short, with flowering tufts around its edges.
  for(const field of hamlets)if(field.kind==='cows')for(let i=0;i<950;i++){
   const a=r(0,TAU),d=5.6*Math.sqrt(r(0,1)),x=field.x+d*cos(a),z=field.z+d*sin(a)
   const s=r(.36,.79),y=height(x,z)
   add('g',clump,plain,x,y,z,s,s*(.42+.5*noise(x,z)),tint(pick([0x86a03c,0x9eab45,0x789037])))
   if(d>4.5&&i%13===0)add('f',flower,plain,x,y,z,.58,.68,0xffefbd)
  }
  for(let i=0;i<23000;i++){
   const x=r(-116,116),z=r(-116,116),d=meadowDistance(x,z)
   const weight=smooth((d-32)/26)*(1-smooth((d-70)/42))
   const patch=noise(x*.21,z*.21)
   if(r(0,1)>=weight*(.25+patch)||!meadowAt(x,z,.35)||cultivated(x,z))continue
   const s=r(.66,1.24)
   add('o',oats,plain,x,height(x,z),z,s,s*(.63+.6*patch),tint(pick([0x829444,0x899137,0xa2a248,0x759039])))
  }
  for(const {geo,mat,items} of tiles.values()){
   const m=new T.InstancedMesh(geo,mat,items.length);items.forEach(([a,c],i)=>{m.setMatrixAt(i,a);m.setColorAt(i,c)});m.computeBoundingSphere();scene.add(m)
  }
 })
}
