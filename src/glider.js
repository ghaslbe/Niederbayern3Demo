import * as T from 'three'
import {C,V,PI,TAU,sin,cos,group,box,soft,cyl,rod,flush,canvas,texture,wood,metal,flat,cone} from './core.js'
import {orbAt} from './furniture.js'
import {height} from './map.js'
import {thermals} from './flight.js'
import {windX,northPad,windRoute} from './north.js'

const span=7.2,chord=2.5,high=4.5,ribs=28,along=9
function lozenges(){
 const c=canvas(1024,512),w=1024/16,h=512/6
 c.fillStyle='#f7f4ea';c.fillRect(0,0,1024,512);c.fillStyle='#2f7fc4'
 for(let i=-1;i<17;i++)for(let j=-1;j<7;j++){const x=i*w+(j%2?w/2:0),y=j*h;c.beginPath();c.moveTo(x+w/2,y);c.lineTo(x+w*.95,y+h);c.lineTo(x+w/2,y+2*h);c.lineTo(x+w*.05,y+h);if(j%2===0)c.fill()}
 c.fillStyle='#e6b653';c.fillRect(0,0,1024,20);c.fillRect(0,488,1024,24)
 for(let i=0;i<=16;i++){c.fillStyle='rgba(20,40,70,.22)';c.fillRect(i*64-1.5,0,3,512)}
 return texture(c)
}
// Point on the arched canopy: u across the span, v from leading to trailing edge.
function cloth(u,v,t,flutter){
 const a=(u-.5)*2.05,R=span/2/sin(1.025),taper=1-.34*Math.abs(u*2-1)**3
 const cell=.09*Math.abs(sin(u*PI*16/2)),billow=.42*sin(PI*Math.min(1,v*1.15+.06))+cell*(1-v)
 return [R*sin(a),high-R+(R+billow)*cos(a)+flutter*v*v*(.05*sin(t*11+u*19)+.035*sin(t*17+u*31)),(v-.42)*chord*taper]
}
function canopy(){
 const g=new T.PlaneGeometry(1,1,ribs*2,along),mesh=new T.Mesh(g,new T.MeshStandardMaterial({map:lozenges(),side:T.DoubleSide,roughness:.8}))
 mesh.frustumCulled=false
 const tips=[],lines=new T.LineSegments(new T.BufferGeometry(),new T.LineBasicMaterial({color:0x3a2c20,transparent:true,opacity:.75}))
 for(const s of [-1,1])for(let i=0;i<5;i++)for(const v of [.16,.72])tips.push([.5+s*(.07+i*.1),v,s])
 lines.geometry.setAttribute('position',new T.Float32BufferAttribute(new Float32Array(tips.length*6),3));lines.frustumCulled=false
 function shape(t,flutter){
  const p=g.attributes.position,uv=g.attributes.uv
  for(let i=0;i<p.count;i++)p.setXYZ(i,...cloth(uv.getX(i),1-uv.getY(i),t,flutter))
  p.needsUpdate=true;g.computeVertexNormals()
  const q=lines.geometry.attributes.position
  tips.forEach(([u,v,s],i)=>{q.setXYZ(2*i,...cloth(u,v,t,flutter));q.setXYZ(2*i+1,s*.36,1.97,-.04)})
  q.needsUpdate=true
 }
 return {mesh,lines,shape}
}
// The walker as seen from behind, in the same dress as the villagers.
function pilot(){
 const root=new T.Group(),torso=new T.Group(),legs=[-1,1].map(()=>new T.Group())
 const skin=0xe9a36c,linen=0xfff0d8,green=0x326558,hide=0x5a3b28
 orbAt(0,1.18,0,.235,.31,.17,green);cyl(0,.93,0,.2,.13,hide,flat);cyl(0,.99,0,.208,.05,0x2c1b10,flat);box(0,.99,-.2,.08,.07,.03,0xe6b653,metal)
 for(const s of [-1,1]){
  // Leather braces crossing over the back, arms reaching for the handles.
  rod([s*.13,1.45,.09],[-s*.1,1,.17],.02,0xc54827,flat)
  rod([s*.2,1.38,0],[s*.35,1.62,-.05],.07,linen,flat);rod([s*.35,1.62,-.05],[s*.36,1.93,-.04],.058,linen,flat);orbAt(s*.36,1.97,-.04,.062,.07,.062,skin)
  rod([s*.36-.09,2.0,-.04],[s*.36+.09,2.0,-.04],.022,0x7a4526,wood);orbAt(s*.15,1.47,-.02,.045,.05,.045,skin)
 }
 orbAt(0,1.7,0,.165,.19,.165,skin);orbAt(0,1.74,.045,.172,.16,.15,0x64351d);for(const s of [-1,1])orbAt(s*.165,1.69,-.01,.03,.045,.035,skin)
 cyl(0,1.83,0,.27,.035,0x354f37,flat);cyl(0,1.92,0,.165,.18,0x354f37,flat);cyl(0,1.86,0,.173,.045,0xc54827,flat);rod([.16,1.86,.02],[.23,2.17,.08],.022,0xf3ead6,flat)
 // Rucksack with a rolled blanket.
 soft(0,1.2,.24,.32,.38,.18,0x8a5a36,flat);soft(0,1.3,.345,.24,.13,.04,0x6f4429,flat);box(0,1.24,.37,.05,.06,.02,0xe6b653,metal);rod([-.21,1.45,.24],[.21,1.45,.24],.075,0xb3473a,flat)
 flush(torso)
 legs.forEach((leg,i)=>{
  const s=i?1:-1;rod([0,0,0],[0,-.36,-.02],.105,hide,flat);rod([0,-.34,-.02],[0,-.42,-.02],.078,skin,flat);rod([0,-.41,-.02],[0,-.74,.03],.07,linen,flat);cyl(0,-.43,-.02,.082,.04,0x326558,flat);soft(0,-.8,-.03,.14,.13,.29,0x3a2417,flat)
  leg.position.set(s*.105,.9,0);flush(leg);torso.add(leg)
 })
 root.add(torso)
 return {root,torso,legs}
}
// A trail of rising seeds and shallow chevrons just below flying height.
// Only the pilot setting out from the northern summit sees this guide.
function windGuide(scene,glow){
 const root=new T.Group(),arrows=new T.Group(),geometry=new T.BufferGeometry()
 const points=[]
 for(const s of [-1,1])points.push(0,.35,1.5, 2.45*s,-.2,-1, 2.45*s,-.2,-.18, 0,.35,1.5, 0,.35,2.4, 2.45*s,-.2,-.18)
 geometry.setAttribute('position',new T.Float32BufferAttribute(points,3))
 const paint=new T.MeshBasicMaterial({color:0x55ffe0,transparent:true,opacity:.84,side:T.DoubleSide,depthWrite:false})
 const trail=[]
 for(let z=northPad.front+12;z<windRoute.at(-1)[1];z+=14){
  const x=windX(z),a=Math.atan2(windX(z+1)-windX(z-1),2)
  const arrow=new T.Mesh(geometry,paint);arrow.position.set(x,0,z);arrow.rotation.y=a
  arrows.add(arrow);trail.push({x,z,a,arrow})
 }
 const seeds=24,positions=new T.BufferAttribute(new Float32Array(trail.length*seeds*3),3)
 const dots=new T.Points(new T.BufferGeometry(),new T.PointsMaterial({map:glow,size:.6,color:0x5affea,transparent:true,opacity:.8,depthWrite:false}))
 dots.geometry.setAttribute('position',positions);dots.frustumCulled=false
 root.add(arrows,dots);root.visible=false;scene.add(root)
 return {root,update(s,t){
  root.visible=!!s.north
  if(!root.visible)return
  root.position.y=s.y
  trail.forEach(({x,z,a,arrow},k)=>{
   const distance=Math.hypot(s.x-x,s.z-z)
   arrow.visible=distance>5&&distance<125
   for(let i=0;i<seeds;i++){
    const u=(i*.618+t*.12+k*.37)%1,side=(i%2?1:-1)*(6+2*sin(12*u+i)),along=7*cos(i*4.4+t*.6)
    positions.setXYZ(k*seeds+i,x+side*cos(a)+along*sin(a),u*19-10,z-side*sin(a)+along*cos(a))
   }
  })
  positions.needsUpdate=true
 }}
}
export function glider(scene){
 const root=new T.Group(),sail=canopy(),{root:body,torso,legs}=pilot(),hung=new T.Group()
 root.rotation.order='YXZ';hung.add(sail.mesh,sail.lines);root.add(body,hung);root.visible=false;scene.add(root)
 const dot=canvas(64),g=dot.createRadialGradient(32,32,2,32,32,32);g.addColorStop(0,'#fff');g.addColorStop(1,'#ffffff00');dot.fillStyle=g;dot.fillRect(0,0,64,64)
 const glow=texture(dot),shade=new T.Mesh(new T.CircleGeometry(1,24).rotateX(-PI/2),new T.MeshBasicMaterial({map:glow,color:0x120b06,transparent:true,depthWrite:false,opacity:.5}))
 shade.visible=false;shade.renderOrder=3;scene.add(shade)
 // Drifting seeds show where warm air rises.
 const seeds=46,motes=new T.Points(new T.BufferGeometry(),new T.PointsMaterial({map:glow,color:0xfff1c0,size:.62,transparent:true,opacity:.75,depthWrite:false}))
 const place=new Float32Array(thermals.length*seeds*3);motes.geometry.setAttribute('position',new T.BufferAttribute(place,3));motes.frustumCulled=false;motes.visible=false;scene.add(motes)
 const feet=thermals.map(([x,z])=>height(x,z)),normal=V(0,1,0),guide=windGuide(scene,glow)
 let open=0
 return {
  show(on){root.visible=shade.visible=motes.visible=on;guide.root.visible=false;if(on)open=0},
  pose(s,t,dt,ground){
   guide.update(s,t)
   open+=(1-open)*(1-Math.exp(-dt*5));sail.shape(t,1+Math.max(0,s.nose))
   root.position.set(s.x,s.y,s.z);root.rotation.set(-.2*s.nose,s.az,s.bank*.85)
   hung.scale.set(.25+.75*open,.55+.45*open,open)
   torso.rotation.x=-.12-.22*Math.max(0,s.nose);torso.position.y=.02*sin(t*2.1)
   legs.forEach((leg,i)=>{leg.rotation.x=(s.nose<-.3?.55:-.18-.3*Math.max(0,s.nose))+.11*sin(t*2.3+i*1.9);leg.rotation.z=s.bank*.28})
   const y=ground(s.x,s.z),above=s.y-y,size=1.5+above*.035
   shade.position.set(s.x,y+.09,s.z);shade.scale.set(size,1,size);shade.material.opacity=.55/(1+above*.045)
   const e=.8;normal.set(ground(s.x-e,s.z)-ground(s.x+e,s.z),2*e,ground(s.x,s.z-e)-ground(s.x,s.z+e)).normalize();shade.quaternion.setFromUnitVectors(V(0,1,0),normal)
   thermals.forEach(([x,z,r],k)=>{for(let i=0;i<seeds;i++){
    const u=(t*(.035+.02*((i*7)%5)/5)+i*.618)%1,a=i*2.4+t*.5+u*5,d=r*(.2+.65*((i*13)%17)/17)*(.7+.4*u),n=(k*seeds+i)*3
    place[n]=x+d*cos(a);place[n+1]=feet[k]+u*70;place[n+2]=z+d*sin(a)
   }})
   motes.geometry.attributes.position.needsUpdate=true
  }
 }
}
