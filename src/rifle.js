import * as T from 'three'
import {C,V,PI,TAU,sin,cos,group,box,soft,cyl,rod,beam,hoop,flush,canvas,texture,wood,metal,flat,rock,ball,lit,noise} from './core.js'
import {height,railClearance,riverBank,brookBank,waterLevel} from './map.js'
import {craters,dig,surface,depthAt} from './craters.js'
import {soaked} from './solids.js'
import {grassAmount} from './land.js'
import {orbAt,daylight} from './furniture.js'

const brass=0xe0a83e,steel=0x59626b,walnut=0x7a4526,range=240,pause=.5
const noRay=()=>{}
// An old muzzle loader with brass fittings, held at the lower right.
function build(){
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(52,1,.02,10),root=new T.Group()
 group(0,0,0,0,()=>{
  rod([0,.03,-.25],[0,.03,-1.35],.021,steel,metal);cyl(0,.03,-1.355,.0135,.004,0x0b0a09,flat,PI/2)
  for(const z of [-.42,-.72,-1.02,-1.3]){cyl(0,.028,z,.0265,.024,brass,metal,PI/2)}
  soft(0,.002,-.66,.05,.04,.95,walnut);soft(0,0,-.13,.062,.082,.34,walnut)
  soft(0,-.055,.13,.052,.085,.26,walnut,wood,.34);soft(0,-.125,.36,.058,.15,.3,walnut,wood,.16);box(0,-.15,.512,.06,.165,.014,brass,metal,.16)
  rod([0,-.024,-.32],[0,-.024,-1.24],.007,0xb98a55)
  box(.034,.012,-.12,.008,.05,.2,steel,metal);hoop(.04,.022,-.1,.016,.004,brass,0,PI/2);beam([.042,.03,-.075],[.042,.085,-.045],.014,steel,metal);box(.042,.088,-.062,.018,.014,.036,brass,metal);cyl(.03,.05,-.14,.009,.024,brass,metal)
  hoop(0,-.062,-.055,.034,.005,brass,0,PI/2);beam([0,-.045,-.06],[0,-.078,-.05],.007,steel,metal)
  box(0,.061,-1.32,.006,.022,.02,brass,metal);for(const s of [-1,1])box(s*.009,.058,-.3,.008,.016,.012,steel,metal)
  // Blue and white cord around the stock.
  for(let i=0;i<8;i++)cyl(0,.012,-.5-i*.012,.036,.011,i%2?0xf5f2e8:0x2f7fc0,flat,PI/2)
  // Hands, linen sleeves and embroidered cuffs.
  orbAt(.004,-.085,.055,.043,.05,.052,0xeab088);for(let i=0;i<3;i++)orbAt(-.028,-.06-.022*i,.03,.022,.012,.017,0xe5a77b)
  rod([.02,-.11,.09],[.17,-.33,.42],.052,0xfff0d8,flat);rod([.02,-.108,.088],[.038,-.135,.13],.056,0x356b58,flat)
  orbAt(0,-.04,-.56,.046,.04,.055,0xeab088);for(let i=0;i<4;i++)orbAt(.038,-.008,-.6+i*.026,.013,.024,.012,0xe5a77b)
  rod([-.02,-.06,-.53],[-.3,-.36,-.08],.05,0xfff0d8,flat);rod([-.02,-.06,-.53],[-.052,-.095,-.478],.054,0x356b58,flat)
 })
 flush(root);root.scale.setScalar(.84);root.traverse(o=>{o.frustumCulled=false})
 const sky=new T.HemisphereLight(0xfff9f1,0x8d7466,1.7),sun=new T.DirectionalLight(0xffe7c4,2.3)
 sun.position.set(-2,4,2);scene.add(root,sky,sun)
 return {scene,camera,root,sky,sun}
}
function glowMap(){
 const c=canvas(64),g=c.createRadialGradient(32,32,0,32,32,32)
 g.addColorStop(0,'#fff');g.addColorStop(.35,'#ffffffa0');g.addColorStop(1,'#ffffff00');c.fillStyle=g;c.fillRect(0,0,64,64);return texture(c)
}
function holeMap(){
 const c=canvas(128);c.translate(64,64)
 c.strokeStyle='rgba(25,17,12,.75)'
 for(let i=0;i<11;i++){const a=i*TAU/11+.3*sin(i*7),l=34+22*Math.abs(sin(i*5));c.lineWidth=2.6;c.beginPath();c.moveTo(16*cos(a),16*sin(a));c.lineTo(l*.7*cos(a+.12),l*.7*sin(a+.12));c.lineTo(l*cos(a),l*sin(a));c.stroke()}
 const ring=(r,color)=>{c.fillStyle=color;c.beginPath();for(let i=0;i<22;i++){const a=i*TAU/22,d=r*(.88+.2*Math.abs(sin(i*4.7)));c.lineTo(d*cos(a),d*sin(a))}c.fill()}
 ring(33,'rgba(222,196,160,.75)');ring(25,'rgba(70,48,34,.95)');ring(18,'#0a0706')
 return texture(c)
}
// Spheres around all fixed pieces make one shot a quick pass over plain arrays.
export function targets(pieces){
 const list=[],data=[],s=new T.Sphere(),m=new T.Matrix4()
 for(const mesh of pieces){
  const {geometry:geo,material:mat}=mesh
  if(!mesh.isInstancedMesh||mesh.userData.living==='animal'||mesh.userData.effect||mat.transparent||mat.isMeshLambertMaterial||geo===ball&&mat===flat&&!mesh.userData.living)continue
  geo.computeBoundingSphere()
  for(let i=0;i<mesh.count;i++){
   m.fromArray(mesh.instanceMatrix.array,i*16);s.copy(geo.boundingSphere).applyMatrix4(m)
   list.push(mesh,i);data.push(s.center.x,s.center.y,s.center.z,s.radius)
  }
 }
 const spheres=new Float32Array(data),ray=new T.Raycaster(),probe=new T.Mesh(),n=new T.Vector3()
 return (from,dir,far)=>{
  ray.set(from,dir);ray.far=far
  let best=null
  for(let i=0,k=0;i<spheres.length;i+=4,k+=2){
   const x=spheres[i]-from.x,y=spheres[i+1]-from.y,z=spheres[i+2]-from.z,R=spheres[i+3]
   const t=x*dir.x+y*dir.y+z*dir.z
   if(t<-R||t>ray.far+R||x*x+y*y+z*z-t*t>R*R)continue
   const mesh=list[k];probe.geometry=mesh.geometry;probe.material=mesh.material
   probe.matrixWorld.fromArray(mesh.instanceMatrix.array,list[k+1]*16)
   const [hit]=ray.intersectObject(probe,false)
   if(!hit)continue
   ray.far=hit.distance
   n.copy(hit.face.normal).applyNormalMatrix(new T.Matrix3().getNormalMatrix(probe.matrixWorld))
   if(n.dot(dir)>0)n.negate()
   const color=C(0xffffff);mesh.instanceColor&&mesh.getColorAt(list[k+1],color)
   best={point:hit.point.clone(),normal:n.clone(),distance:hit.distance,color,material:mesh.material,who:mesh.userData.who?.[list[k+1]]}
  }
  return best
 }
}
// Moving people: closest approach between the shot and the line from boots to hat.
function personHit(from,dir,far,actors){
 let best=null
 actors.forEach(({root,down},who)=>{
  if(!root.visible||down)return
  const p=root.position,x=from.x-p.x,z=from.z-p.z,flat=dir.x*dir.x+dir.z*dir.z
  if(flat<1e-6)return
  const b=x*dir.x+z*dir.z,c=x*x+z*z-.32*.32,q=b*b-flat*c
  if(q<0)return
  const t=(-b-Math.sqrt(q))/flat,y=from.y+dir.y*t-p.y
  if(t<0||t>far||y<0||y>1.95)return
  far=t
  const point=from.clone().addScaledVector(dir,t)
  best={point,normal:V(point.x-p.x,0,point.z-p.z).normalize(),distance:t,who}
 })
 return best
}
function terrainHit(from,dir,far){
 const over=t=>from.y+dir.y*t-(height(from.x+dir.x*t,from.z+dir.z*t)-depthAt(from.x+dir.x*t,from.z+dir.z*t))
 let a=0
 for(let t=.3;t<far;t+=.18+t*.012){
  if(over(t)<0){
   let b=t;for(let i=0;i<14;i++){const m=(a+b)/2;if(over(m)<0)b=m;else a=m}
   return {distance:b,point:from.clone().addScaledVector(dir,b),ground:true}
  }
  a=t
 }
 return null
}
const waterline=(x,z)=>x>115&&x<260&&z>-18&&z<90?4.6:riverBank(x,z)<0?waterLevel(z):brookBank(x,z)<0?height(x,z)+.35:waterLevel(z)
// Decals, splinters and powder smoke, one set for each scene.
function effects(scene,maps){
 const decals=new T.InstancedMesh(new T.PlaneGeometry(1,1),new T.MeshLambertMaterial({map:maps.hole,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),160)
 const chips=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshLambertMaterial(),260)
 for(const m of [decals,chips]){m.frustumCulled=false;m.raycast=noRay;m.userData.effect=true;scene.add(m)}
 decals.count=0;decals.renderOrder=2
 const bits=Array.from({length:chips.count},()=>({life:0,p:V(0,0,0),v:V(0,0,0),s:0,floor:0,spin:0})),o=new T.Object3D(),none=new T.Matrix4().makeScale(0,0,0)
 bits.forEach((_,i)=>{chips.setMatrixAt(i,none);chips.setColorAt(i,C(0xffffff))})
 const puffs=Array.from({length:26},()=>{const s=new T.Sprite(new T.SpriteMaterial({map:maps.glow,transparent:true,depthWrite:false,opacity:0}));s.visible=false;scene.add(s);return {s,life:0,span:1,v:V(0,0,0),grow:1,alpha:.4}})
 let nextBit=0,nextPuff=0,nextDecal=0,flying=0
 return {
  mark({point,normal,material}){
   const glass=material===lit||material===daylight,size=glass?.3:.17
   o.position.copy(point).addScaledVector(normal,.006);o.quaternion.setFromUnitVectors(V(0,0,1),normal);o.rotateZ(Math.random()*TAU);o.scale.setScalar(size);o.updateMatrix()
   decals.setMatrixAt(nextDecal,o.matrix);nextDecal=(nextDecal+1)%160;decals.count=Math.max(decals.count,nextDecal||160);decals.instanceMatrix.needsUpdate=true
  },
  burst(point,normal,colors,n,speed,size,floor){
   for(let i=0;i<n;i++){
    const k=nextBit++%bits.length,b=bits[k];b.life=1.1+Math.random()*.9;b.p.copy(point);b.floor=floor;b.spin=Math.random()*9;b.s=size*(.4+Math.random())
    b.v.set(Math.random()-.5,Math.random()-.5,Math.random()-.5).multiplyScalar(1.5).add(normal).multiplyScalar(speed*(.4+.8*Math.random()))
    chips.setColorAt(k,C(colors[i%colors.length]).multiplyScalar(.75+.5*Math.random()))
   }
   chips.instanceColor.needsUpdate=true;flying=2.2
  },
  puff(p,v,color,size,span,alpha=.4){
   const f=puffs[nextPuff++%puffs.length];f.s.position.copy(p);f.v.copy(v);f.grow=size;f.life=f.span=span;f.alpha=alpha;f.s.material.color.set(color);f.s.visible=true
  },
  update(dt,light){
   if(flying>0){
    flying-=dt
    bits.forEach((b,i)=>{
     if(b.life<=0)return
     b.life-=dt;b.v.y-=9.8*dt;b.p.addScaledVector(b.v,dt)
     if(b.p.y<b.floor&&b.v.y<0){b.p.y=b.floor;b.v.multiplyScalar(.35);b.v.y*=-.6}
     if(b.life<=0){chips.setMatrixAt(i,none);return}
     o.position.copy(b.p);o.rotation.set(b.spin*b.life,b.spin,b.spin*b.life*.7);o.scale.set(b.s,b.s*.6,b.s*.8).multiplyScalar(Math.min(1,b.life*3));o.updateMatrix();chips.setMatrixAt(i,o.matrix)
    })
    chips.instanceMatrix.needsUpdate=true
   }
   for(const f of puffs)if(f.life>0){
    f.life-=dt;const t=1-f.life/f.span;f.s.visible=f.life>0
    f.s.position.addScaledVector(f.v,dt);f.v.multiplyScalar(Math.exp(-dt*2.4))
    f.s.scale.setScalar(f.grow*(.3+Math.sqrt(t)));f.s.material.opacity=f.alpha*(1-t)*(.45+.55*light)
   }
  }
 }
}
function bowls(scene){
 const meshes=new Map(),material=new T.MeshStandardMaterial({vertexColors:true,roughness:1,flatShading:true}),rings=11,sectors=26
 const index=[]
 for(let i=0;i<rings;i++)for(let j=0;j<sectors;j++){const a=i*(sectors+1)+j,b=a+sectors+1;index.push(a,a+1,b,b,a+1,b+1)}
 function shape(c){
  let mesh=meshes.get(c)
  if(!mesh){
   const g=new T.BufferGeometry();g.setIndex(index)
   for(const n of ['position','color'])g.setAttribute(n,new T.Float32BufferAttribute(new Float32Array((rings+1)*(sectors+1)*3),3))
   mesh=new T.Mesh(g,material);mesh.receiveShadow=true;mesh.userData.effect=true;scene.add(mesh);meshes.set(c,mesh)
  }
  const {position:p,color:q}=mesh.geometry.attributes,y0=height(c.x,c.z)
  const [deep,rim]=(y0>48?[0x4a4949,0xa4a6a9]:[0x2a1d14,0x644a31]).map(v=>C(v)),k=C(0),turf=C(0x5d6128)
  // Distant tiles are coarser than height(), so tuck the lip in further there.
  const tuck=Math.max(Math.abs(c.x),Math.abs(c.z))>84?.3:.05
  mesh.position.set(c.x,y0,c.z)
  for(let i=0;i<=rings;i++)for(let j=0;j<=sectors;j++){
   const n=i*(sectors+1)+j,a=(j%sectors)*TAU/sectors,t=i<=7?i/7:1+(i-7)*.12,d=t*c.r,x=c.x+d*cos(a),z=c.z+d*sin(a)
   // Around the rim the noise only ever lifts, or grass would show through.
   const bump=(noise(x*5,z*5)-.5)*.09*c.r,rough=t<.05||t>1.4?0:t>.8?Math.abs(bump)+(t<1.2?.04:0):bump
   p.setXYZ(n,x-c.x,surface(x,z,tuck)+rough-y0,z-c.z)
   k.copy(deep).lerp(rim,Math.min(1,t*t*.85))
   // Grass creeps over the outer lip instead of ending at a hard edge.
   if(t>1.1&&y0<=48)k.lerp(turf,Math.min(1,(t-1.1)*2.6+.5*(noise(x*9,z*9)-.5))*Math.max(0,Math.min(1,grassAmount(x,z))))
   k.multiplyScalar(.6+.8*noise(x*7,z*7));q.setXYZ(n,k.r,k.g,k.b)
  }
  p.needsUpdate=q.needsUpdate=true;mesh.geometry.computeVertexNormals();mesh.geometry.computeBoundingSphere()
 }
 return {shape,fill(c){const m=meshes.get(c);if(m){scene.remove(m);m.geometry.dispose();meshes.delete(c)}}}
}
export function rifle(outer,{bang,thud,shadowsChanged,shout=()=>{},people=()=>[],undead=()=>[],felled=()=>{}}){
 const {scene,camera,root,sky,sun}=build(),maps={glow:glowMap(),hole:holeMap()},earth=bowls(outer),places=new Map()
 const flash=new T.Sprite(new T.SpriteMaterial({map:maps.glow,color:0xffb347,transparent:true,blending:T.AdditiveBlending,depthWrite:false}));flash.position.set(0,.03,-1.42);flash.visible=false;root.add(flash)
 let drawn=0,wait=0,kick=0,burn=0
 function place(target,root=target){
  if(!places.has(target))places.set(target,{aim:targets(root.children),fx:effects(target,maps)})
  return places.get(target)
 }
 const self={active:false,scene,camera,
  toggle(on=!self.active,target,root){
   self.active=on;if(on){place(target,root);wait=Math.max(wait,.25)}else drawn=0
  },
  prepare:place,
  fire(view,target,root,indoors){
   if(!self.active||wait>0)return null
   const {aim,fx}=place(target,root)
   wait=pause;kick=1;burn=.07;bang(indoors)
   const dir=view.getWorldDirection(V(0,0,0)),from=view.position.clone(),side=V(1,0,0).applyQuaternion(view.quaternion)
   const muzzle=from.clone().addScaledVector(dir,1.5).addScaledVector(side,.2);muzzle.y-=.12
   for(let i=0;i<5;i++)fx.puff(muzzle.clone().addScaledVector(dir,i*.14),dir.clone().multiplyScalar(1.6+i*.5).add(V(Math.random()-.5,.35,Math.random()-.5)),0xe9e4da,.5+.14*i,1.1+Math.random()*.6,.36)
   const soil=indoors?null:terrainHit(from,dir,range),solid=aim(from,dir,soil?.distance??range)
   const person=indoors?null:personHit(from,dir,(solid??soil)?.distance??range,people())
   const ghoul=indoors?null:personHit(from,dir,(person??solid??soil)?.distance??range,undead())
   if(ghoul){
    // Moss and dust fly, nothing gruesome.
    fx.burst(ghoul.point,ghoul.normal,[0x8fb36a,0x5c6b3a,0xcfc9ad],26,2.6,.05,height(ghoul.point.x,ghoul.point.z)+.03)
    for(let i=0;i<4;i++)fx.puff(ghoul.point,ghoul.normal.clone().multiplyScalar(.8).add(V((Math.random()-.5)*.8,.6,(Math.random()-.5)*.8)),0x9fc07a,.8,.9,.45)
    ghoul.kind='zombie';felled(ghoul.who,ghoul.point);return ghoul
   }
   const hit=person??solid??soil
   if(!hit)return null
   const {x,y,z}=hit.point
   if(hit.who!==undefined){
    // Nobody is harmed. A cloud of dust, and then an earful.
    for(let i=0;i<3;i++)fx.puff(hit.point,hit.normal.clone().multiplyScalar(.6).add(V((Math.random()-.5)*.6,.3,(Math.random()-.5)*.6)),0xe6d8bd,.4,.6,.4)
    // Seated and standing extras are numbered apart from the walkers.
    const who=person?person.who:hit.who+100
    hit.kind='person';setTimeout(()=>shout(who),250)
    return hit
   }
   if(solid){
    fx.mark(solid);fx.burst(solid.point,solid.normal,[solid.color,0xc9a06a],16,2.3,.035,indoors?.02:height(x,z))
    fx.puff(solid.point.clone().addScaledVector(solid.normal,.08),solid.normal.clone().multiplyScalar(.7),0xd8c8ae,.45,.7,.4);hit.kind='hole'
   }else if(soaked(x,z)){
    const p=V(x,waterline(x,z),z);fx.burst(p,V(0,1.5,0),[0xdff4f7,0x8fd0d8],34,3.4,.06,p.y-.1);for(let i=0;i<3;i++)fx.puff(p,V(0,1.8-i*.5,0),0xe6f7fa,1+i*.4,.8,.5);hit.kind='splash'
   }else{
    const rail=railClearance(x,z)<1.5
    if(!rail){const {filled,changed}=dig(x,z,.75+Math.random()*.3);if(filled)earth.fill(filled);changed.forEach(earth.shape);shadowsChanged()}
    const rocky=y>48,p=V(x,y+.1,z)
    fx.burst(p,V(0,1.4,0),rocky?[0x9a9793,0xf0f2f4]:[0x4a3322,0x7a5636,0x6f8a35],rail?14:46,rail?2:3.7,.09,height(x,z)+.03)
    for(let i=0;i<4;i++)fx.puff(p,V((Math.random()-.5)*2,1.2+Math.random(),(Math.random()-.5)*2),rocky?0xd5d6d8:0x9c7b58,1.3+Math.random(),1.2,.42);hit.kind=rail?'gravel':'crater'
   }
   thud(x,z,hit.kind==='hole')
   return hit
  },
  update(dt,light,sway,travelled){
   wait=Math.max(0,wait-dt);kick*=Math.exp(-dt*9);burn-=dt
   for(const {fx} of places.values())fx.update(dt,light)
   if(!self.active)return
   drawn+=(1-drawn)*(1-Math.exp(-dt*9))
   const swing=travelled*PI*2/.78
   root.position.set(.17+.007*sway*sin(swing/2),-.165-.45*(1-drawn)+.006*sway*Math.abs(sin(swing/2)),-.33+.1*kick)
   root.rotation.set(.03+.2*kick-.7*(1-drawn),.055,-.03)
   flash.visible=burn>0;flash.scale.setScalar(.34+Math.random()*.2)
   sky.intensity=.6+1.1*light;sun.intensity=.5+1.8*light+(burn>0?5:0)
  },
  resize(){camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix()}
 }
 self.resize()
 return self
}
