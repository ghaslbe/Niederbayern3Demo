import * as T from 'three'
import {scene,V,C,PI,TAU,sin,cos,smooth,noise,r,worldPoint} from './core.js'
import {height} from './map.js'

// Register a grazing circuit in the local coordinates of a farm or paddock.
// Each animal keeps its place in the herd, but pauses at different times.
const herd=[]
export function pasture(u,v,rx,rz,count,size=1){
 const center=worldPoint(u,v),axis=worldPoint(u+1,v).sub(center)
 const stops=Math.max(4,Math.round(PI*(rx+rz)/2.75)),start=herd.length*1.7
 for(let i=0;i<count;i++){
  // The five patches use the same random draws as the former static cows.
  const patches=Array.from({length:5},(_,k)=>[-.65+.32*k+r(-.1,.1),r(-.22,.36),r(.14,.34)])
  const scale=size*(.93+.1*noise(herd.length,5))
  herd.push({center,axis,rx,rz,stops,patches,scale,angle:start+TAU*i/count,offset:(i*.43+start)%1})
 }
}
const cream=0xfff3d9,hoof=0x392c28,ink=0x241712
const coats=[0xae4c22,0x382e2a,0x8c391c,0xbd6a38,0x56342a,0x242227]
const fur=new T.MeshStandardMaterial({vertexColors:true,roughness:.96})

// Cross sections from rump to withers. Paint markings directly on the hide
// so that the patches wrap around the ribs without sticking out.
function torso(coat,patches,id){
 const profile=[[-.84,.07,.07,.06],[-.76,.04,.32,.27],[-.58,.04,.41,.35],[-.35,0,.4,.34],[-.05,-.04,.43,.39],[.24,-.02,.41,.36],[.48,.04,.42,.33],[.62,.06,.36,.29],[.76,.08,.23,.21],[.81,.1,.05,.05]]
 const pos=[],rgb=[],indices=[],n=38,base=C(coat),white=C(cream),color=C()
 for(let i=0;i<=54;i++){
  const j=Math.min(8,Math.floor(i/6)),a=profile[j],b=profile[j+1]
  const [x,cy,h,w]=a.map((p,k)=>p+(b[k]-p)*(i/6-j))
  for(let k=0;k<n;k++){
   const y=cy+h*cos(k*TAU/n),z=w*sin(k*TAU/n)
   const speck=noise(18*x+id,21*y+z*9)-.5
   let edge=-y-.25
   for(const [u,v,s] of patches)edge=Math.max(edge,s-Math.hypot((x-u+.19*z)*1.3,y-v))
   edge+=.18*(noise(5*x+id,6*y+z*5)-.5)+.07*speck
   color.copy(base).lerp(white,smooth(.5+edge*32)).multiplyScalar(.92+.26*y+.11*speck)
   pos.push(x,y,z);rgb.push(color.r,color.g,color.b)
   const p=i*n+k,q=i*n+(k+1)%n
   if(i)indices.push(p-n,q-n,p,q-n,q,p)
  }
 }
 const end=54*n
 for(let i=1;i<n-1;i++)indices.push(0,i+1,i,end,end+i,end+i+1)
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
 geo.setIndex(indices);geo.computeVertexNormals()
 return new T.Mesh(geo,fur)
}
function joint(parent,x=0,y=0,z=0){
 const node=new T.Group();node.position.set(x,y,z);parent.add(node);return node
}
const oval=new T.SphereGeometry(1,10,7),small=new T.SphereGeometry(1,7,5)
const taper=new T.CylinderGeometry(1,.68,1,9),band=new T.CylinderGeometry(1,1,1,12)
const horn=new T.CylinderGeometry(.13,1,1,9),bell=new T.CylinderGeometry(.52,1,1,10)
const shapes=new Map()
function part(parent,shape,color,x,y,z,w,h,d,rx=0,rz=0){
 const node=joint(parent,x,y,z)
 node.scale.set(w,h,d);node.rotation.set(rx,0,rz)
 if(!shapes.has(shape))shapes.set(shape,[])
 shapes.get(shape).push([node,C(color)])
 return node
}
function cow({patches,scale},id){
 const coat=coats[id%coats.length],root=joint(scene),body=joint(root,0,1)
 root.scale.setScalar(scale)
 body.add(torso(coat,patches,id))
 part(body,oval,0xe0a085,-.4,-.37,0,.24,.155,.195)
 const neck=joint(body,.46,.115),head=joint(neck,.74)
 part(neck,taper,coat,.34,0,0,.19,.76,.275,0,PI/2)
 part(neck,oval,coat,.19,-.02,0,.39,.295,.25)
 part(neck,band,0x893421,.49,0,0,.23,.116,.226,0,PI/2)
 for(let s of [-1,1])part(neck,small,0xffc857,.49,0,s*.227,.023,.023,.012)
 const pendant=joint(neck,.48,-.205)
 part(pendant,band,0x51341c,0,-.045,0,.024,.1,.024)
 part(pendant,bell,0xe6a13d,0,-.133,0,.087,.145,.084)
 part(pendant,band,0xffd371,0,-.2,0,.093,.017,.089)
 part(pendant,small,hoof,0,-.22,0,.026,.032,.026)
 part(head,oval,cream,.08,0,0,.23,.215,.18)
 part(head,oval,cream,.224,-.123,0,.25,.135,.149,0,-.64)
 const jaw=part(head,oval,0xe6c9a9,.244,-.238,0,.181,.07,.115,0,-.4)
 part(head,oval,0xe5a194,.378,-.228,0,.115,.1,.151,0,-.34)
 for(const s of [-1,1]){
  part(head,small,0x5c332e,.465,-.217,s*.068,.025,.022,.03)
  part(head,small,coat,.119,.043,s*.142,.106,.099,.042)
  part(head,small,ink,.173,.041,s*.169,.039,.037,.023)
  part(head,small,0xfff8ea,.193,.054,s*.186,.009,.009,.006)
  part(head,oval,coat,-.05,.113,s*.23,.078,.057,.153,-s*.2)
  part(head,small,0xd58475,.005,.117,s*.26,.033,.031,.094,-s*.2)
  part(head,horn,0xffe6b5,.019,.213,s*.133,.045,.195,.045,s*.41,-.22)
 }
 for(let i=0;i<5;i++)part(head,small,cream,.104+.018*cos(i*4),.178,(i-2)*.037,.092,.057,.042,0,-.3)
 const tail=joint(body,-.781,.254)
 part(tail,taper,coat,-.076,-.27,0,.033,.59,.033,0,-.26)
 part(tail,small,hoof,-.164,-.644,0,.058,.157,.052,0,-.19)
 const legs=[]
 for(const front of [-1,1])for(const side of [-1,1]){
  const x=front*.535,z=side*.205
  const upper=joint(root,x,.94,z),lower=joint(root,x,.45,z),foot=joint(root,x,0,z)
  part(upper,oval,coat,0,-.118,0,front<0?.195:.14,.295,.138)
  part(upper,taper,coat,0,-.265,0,.113,.43,.107)
  part(lower,small,cream,0,0,0,.083,.086,.084)
  part(lower,taper,cream,0,-.19,0,.072,.399,.074)
  part(foot,small,cream,0,.117,0,.066,.094,.069)
  for(const s of [-1,1])part(foot,taper,hoof,.018,.054,s*.04,.087,.106,.037,0,-.13)
  legs.push({front,x,z,upper,lower,foot,phase:(side>0?.5:0)+(front>0?.23:0)})
 }
 return {root,body,neck,head,pendant,jaw,tail,legs}
}

// A short acceleration and braking phase keeps the feet still while grazing.
function pose(route,model,t,id){
 const {center,axis,rx,rz,scale,stops,angle,offset}=route
 const {root,body,neck,head,pendant,jaw,tail,legs,shade}=model
 const duration=PI*(rx+rz)/stops/.57,cycle=t/(duration+3.8)+offset
 const frac=cycle%1,move=frac*(duration+3.8)/duration
 const pace=smooth(move*6)*smooth((1-move)*6)
 const grazing=smooth((move-1)*duration/.87)*smooth((1-frac)*(duration+3.8)/.86)
 const a=angle+TAU*(Math.floor(cycle)+smooth(move)-offset)/stops
 const u=rx*cos(a),v=rz*sin(a)
 const x=center.x+axis.x*u-axis.z*v,z=center.z+axis.z*u+axis.x*v
 const yaw=Math.atan2(-axis.z,axis.x)+Math.atan2(-rz*cos(a),-rx*sin(a))
 const dx=cos(yaw)*scale,dz=-sin(yaw)*scale
 const floor=(u,v)=>(height(x+u*dx-v*dz,z+u*dz+v*dx)-root.position.y)/scale
 root.position.set(x,height(x,z),z);root.rotation.y=yaw
 const stride=TAU*(model.distance+=Math.hypot(x-model.x,z-model.z)/scale)/.86
 model.x=x;model.z=z
 const pitch=Math.atan((floor(.57,0)-floor(-.57,0))/1.14),roll=Math.atan((floor(0,-.28)-floor(0,.28))/.56)
 const bob=.017*sin(stride*2)*pace,clock=t+id*3.47
 body.position.y=1+bob
 body.rotation.set(roll*.45+.026*sin(stride)*pace,0,pitch*.76+.014*sin(clock*1.6))
 shade.rotation.set(roll,0,pitch,'ZXY')
 const look=.34+.048*sin(clock*1.4)+.04*sin(stride*2)*pace
 const down=-1.05+Math.max(-.17,Math.min(.26,floor(1.09,0)-1.09*pitch))+.029*sin(clock*4.4)
 neck.rotation.z=look+(down-look)*grazing
 neck.rotation.y=.126*sin(clock*.84)
 head.rotation.z=-neck.rotation.z-.08-.39*grazing+.042*sin(clock*2.6)
 pendant.rotation.z=-neck.rotation.z+.23*sin(stride)*pace+.08*sin(clock*3)
 jaw.position.y=-.239+.014*sin(clock*6.9)
 tail.rotation.x=.21*sin(clock*2.2)+.55*Math.pow(Math.max(0,sin(clock*.97)),6)*sin(clock*6)
 // Stance lasts 62% of a stride. Lift the hoof only on the return swing,
 // bending the hock backwards and the front knee forwards.
 for(const leg of legs){
  const {front,x,z,upper,lower,foot,phase}=leg
  const p=(stride/TAU+phase)%1,swing=Math.max(0,(p-.62)/.38)
  const reach=.533*pace*(.5-(p<.62?p/.62:1-smooth(swing)))
  const lift=.119*sin(PI*swing)*pace
  const fx=x+reach,fy=floor(fx,z)+lift
  const top=.94+x*Math.tan(pitch)-z*Math.tan(roll)+bob
  const kneeX=x+.52*reach+front*(.058+lift*.8),kneeY=(top+fy)/2-.024
  upper.position.y=top;lower.position.set(kneeX,kneeY,z);foot.position.set(fx,fy,z)
  upper.rotation.z=Math.atan2(kneeX-x,top-kneeY);lower.rotation.z=Math.atan2(fx-kneeX,kneeY-fy-.09)
  upper.scale.y=Math.hypot(kneeX-x,top-kneeY)/.48;lower.scale.y=Math.hypot(fx-kneeX,kneeY-fy-.09)/.38
 }
}
export function cattle(shadowMap){
 const shadeGeo=new T.PlaneGeometry(3.2,1.58).rotateX(-PI/2)
 const shadeMat=new T.MeshBasicMaterial({map:shadowMap,transparent:true,color:0x231509,opacity:.74,depthWrite:false})
 const animals=herd.map((route,i)=>{
  const model=cow(route,i),shade=new T.Mesh(shadeGeo,shadeMat)
  model.root.add(shade);shade.position.y=.045
  return {...model,shade,x:route.center.x,z:route.center.z,distance:0}
 })
 // Batch articulated parts by shape across all pastures.
 const group=joint(scene)
 const batches=Array.from(shapes,([geo,items])=>{
  const mesh=new T.InstancedMesh(geo,new T.MeshStandardMaterial({roughness:.85}),items.length)
  mesh.frustumCulled=false;mesh.userData.living='animal';group.add(mesh)
  mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
  items.forEach(([,color],i)=>mesh.setColorAt(i,color))
  return {mesh,items}
 })
 let time=0
 return dt=>{
  time+=dt
  animals.forEach((m,i)=>{pose(herd[i],m,time,i);m.root.updateMatrixWorld()})
  for(const {mesh,items} of batches){
   items.forEach(([node],i)=>mesh.setMatrixAt(i,node.matrixWorld))
   mesh.instanceMatrix.needsUpdate=true
  }
 }
}
