import * as T from 'three'
import {scene,C,r,rand,pick,abs,sin,cos,smooth,noise,tint,pixels,texture,terrainSize,undisturbed} from './core.js'
import {height,railTreeGap,bank,brookBank,track,westLane,eastLane,southLane,source,trailEnd,crossing} from './map.js'
import {nearCastleRoad} from './castle-routes.js'
import {closeUp,meadowDistance,villageSoil} from './land.js'
import {pierce} from './craters.js'
import {cultivated,meadowAt} from './hamlets.js'
import {rockSurface,ledge,boulder} from './rocks.js'
import {border} from './foehrenau-plan.js'

// Terrain tiles share their edge samples. Keep fine spacing at the original
// meadow, across the rock steps in the stream and along the trading road.
const half=terrainSize/2
const bands=[-590,-310,-202,-half,-60,0,half,136,186,228,254,286,332,390,466,526,590,990]
function axis(a,b,vertical){
 let step=abs((a+b)/2)>300?4:1
 if(a>=-half&&b<=half)step=.5
 if(vertical&&a>=half)step=b<=source+8 ? .5 : a>=526 ? 5 : 1
 const count=Math.ceil((b-a)/step)
 return Array.from({length:count+1},(_,i)=>a+(b-a)*i/count)
}
function roadOffset(x,z,eastWest){
 if(eastWest){
  const lane=x<0?westLane:eastLane
  return (z-lane(x))/Math.hypot(1,lane(x+.5)-lane(x-.5))
 }
 if(z>80)return (x-southLane(z))/Math.hypot(1,southLane(z+.5)-southLane(z-.5))
 return x+7.86-1.76*sin(z*.42-2.63)+.17*47
}
function roadMaterial(){
 const map=texture(pixels(128,512,(u,v)=>{
  const d=abs(u-.5)*5,t=v*16,n=noise(u*13,t*2)
  const rut=1-smooth(abs(d-.64+.09*n-.04)/.22)
  const m=r(-21,21)+45*(n-.5)+38*(noise(u*6,t)-.5)-rut*41
  return [186+m,138+m,86+m*.8]
 }))
 const ctx=map.image.getContext('2d'),image=ctx.getImageData(0,0,128,512)
 for(let j=0;j<512;j++)for(let i=0;i<128;i++){
  const d=abs(i-64)*5/128
  image.data[(j*128+i)*4+3]=255*smooth((1.76-d+.47*(noise(i*.12,j*.08)-.5))/.63)
 }
 ctx.putImageData(image,0,0)
 map.wrapT=T.RepeatWrapping
 return new T.MeshLambertMaterial({map,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1})
}
function terrainTile(xs,zs,land,dirt){
 const nx=xs.length,nz=zs.length
 const geo=new T.PlaneGeometry(1,1,nx-1,nz-1)
 const {position,uv}=geo.attributes,colors=new T.BufferAttribute(new Float32Array(position.count*3),3)
 const roadUV=dirt&&new T.BufferAttribute(new Float32Array(position.count*2),2),roadIndices=[]
 const eastWest=xs[0]>=half||xs.at(-1)<=-half
 const hasRoad=dirt&&(eastWest?zs[0]<=0&&zs.at(-1)>-280:zs.at(-1)<=-half||zs[0]>=half&&zs[0]<trailEnd)
 for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){
  const x=xs[i],z=zs[j],k=j*nx+i
  let y=height(x,z)
  // Match the half-unit edge samples of the tiles around the village.
  if(!dirt&&abs(x)===half&&j%2)y=(height(x,z-.25)+height(x,z+.25))/2
  if(!dirt&&abs(z)===half&&i%2)y=(height(x-.25,z)+height(x+.25,z))/2
  position.setXYZ(k,x,y-.008,z)
  uv.setXY(k,x/11,(z+position.getY(k)*.57)/11)
  if(!hasRoad)continue
  const d=roadOffset(x,z,eastWest)
  roadUV.setXY(k,.5+d/5,(eastWest?x:z)/16)
  if(i&&j&&abs(d)<6&&(eastWest||z<=trailEnd))roadIndices.push(k-nx-1,k-1,k,k-nx-1,k,k-nx)
 }
 geo.computeVertexNormals()
 const exposure=new T.BufferAttribute(new Uint8Array(position.count),1,true)
 const grass=C(0x567136),hay=C(0x90a348),stone=C(0x49515e),shale=C(0xa2a3a0),snow=C(0xe4f3ff),shore=C(0x9d926e),c=C(),rock=C()
 const clover=C(0x4e692e),oats=C(0x9f9e48),pasture=C()
 for(let k=0;k<position.count;k++){
  const x=position.getX(k),z=position.getZ(k),y=position.getY(k)
  const steep=1-geo.attributes.normal.getY(k),n=noise(x*.13,z*.13)
  const bedding=y+.19*x-.13*z+3.1*noise(x*.053,z*.048)+.83*n
  const strata=noise((x+z)*.046,bedding*.42)
  const stoneCover=Math.max(smooth((steep-.09)*3.9+(y-28)*.042+.5*(n-.5)),smooth((y-32)/16))
  // Snow collects on shelves but leaves the steep ribs exposed.
  const ice=smooth((y-47-24*steep+14*(n-.5)+7*(strata-.5))/10)*(1-.91*smooth((steep-.4)*2.8))
  c.copy(grass).lerp(hay,.7*noise(x*.073,z*.073)+.3*n)
  const d=meadowDistance(x,z)
  if(d<112){
   const patch=.44*noise(x*.056,z*.058)+.34*noise(x*.24,z*.24)+.22*noise(x*.69,z*.69)
   pasture.copy(clover).lerp(oats,smooth((patch-.17)*1.44))
   c.lerp(pasture,1-smooth((d-57)/55))
  }
  c.lerp(rock.copy(stone).lerp(shale,strata),stoneCover)
  const water=Math.min(z<source?bank(x,z):Infinity,brookBank(x,z))
  const dry=smooth((water+.1)/1.6)
  c.lerp(shore,1-dry)
  exposure.setX(k,stoneCover*dry*(1-ice))
  c.lerp(snow,ice).multiplyScalar(.77+.35*n+.14*strata+.69*ice)
  colors.setXYZ(k,c.r,c.g,c.b)
 }
 geo.setAttribute('color',colors)
 geo.setAttribute('exposureRock',exposure)
 const tile=new T.Mesh(geo,land)
 scene.add(tile)
 if(roadIndices.length){
  const road=new T.BufferGeometry()
  road.setAttribute('position',position);road.setAttribute('normal',geo.attributes.normal);road.setAttribute('uv',roadUV)
  road.setIndex(roadIndices)
  scene.add(new T.Mesh(road,dirt))
 }
 return tile
}
function firGeometry(){
 const pos=[],rgb=[]
 function point(i,y,w,lit){
  const a=i*Math.PI/4+y*.8
  pos.push(sin(a)*w,y,cos(a)*w);rgb.push(lit,lit,lit)
 }
 for(let layer=0;layer<5;layer++){
  const y=.65+layer*1.12,w=1.95-layer*.22
  for(let i=0;i<8;i++){
   point(i,y,w*(1+.14*sin(i*7.85+layer)),.41+layer*.13)
   point(i+1,y,w*(1+.14*sin((i+1)*7.85+layer)),.47+layer*.13)
   point(i,y+3.36-layer*.16,.03,1.4+layer*.18)
  }
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
 geo.computeVertexNormals()
 return geo
}
function woods(xs,zs,tile,fir,foliage,trunk,timber){
 const {position,color}=tile.geometry.attributes,nx=xs.length
 const dx=xs[1]-xs[0],dz=zs[1]-zs[0]
 const trees=[]
 for(let a=xs[0]+1.6;a<xs.at(-1);a+=3.5)for(let b=zs[0]+1.6;b<zs.at(-1);b+=3.5){
  const x=a+r(-1.28,1.28),z=b+r(-1.28,1.28)
  if(railTreeGap(x,z)||nearCastleRoad(x,z)||abs(x)>318||z< -320||z>510||noise(x*.035,z*.035)+.3*rand()<.61+.19*smooth((50-abs(z-crossing.z))/30)||(z<source&&bank(x,z)<2.3)||brookBank(x,z)<2.3||track(x,z)<3.15)continue
  const y=height(x,z)
  if(abs(x-crossing.x)<9&&abs(z-crossing.z)<21)continue
  if(y>32+rand()*11||abs(height(x+1,z)-y)>1.16||abs(height(x,z+1)-y)>1.16)continue
  const s=r(.66,1.39)*(1-.44*smooth((y-24)/19))
  // Draw the colour first so that clearings leave all other trees unchanged.
  const c=tint(pick([0x365534,0x446835,0x36513c,0x4c692e,0x31543d]),.74,1.24)
  if(cultivated(x,z)||border(x,z)<1)continue
  trees.push({x,y,z,s,c})
  // Bake soft contact shadows into the meadow without a world-sized shadow map.
  const ix=Math.round((x-xs[0])/dx),iz=Math.round((z-zs[0])/dz)
  for(let j=Math.max(0,iz-7);j<=Math.min(zs.length-1,iz+7);j++)for(let i=Math.max(0,ix-7);i<=Math.min(nx-1,ix+7);i++){
   const k=i+j*nx,d=Math.hypot(position.getX(k)-x,position.getZ(k)-z)
   const f=.23+.77*smooth(d/(3.6*s))
   color.setXYZ(k,color.getX(k)*f,color.getY(k)*f,color.getZ(k)*f)
  }
 }
 if(!trees.length)return
 const crowns=new T.InstancedMesh(fir,foliage,trees.length),stems=new T.InstancedMesh(trunk,timber,trees.length)
 const m=new T.Matrix4()
 trees.forEach(({x,y,z,s,c},i)=>{
  m.makeScale(s,s,s).setPosition(x,y-.33*s,z)
  crowns.setMatrixAt(i,m);crowns.setColorAt(i,c)
  m.setPosition(x,y+.7*s,z);stems.setMatrixAt(i,m)
 })
 // Dense boughs reach the ground, so walkers go around the whole tree.
 crowns.userData.thicket=1.95
 scene.add(crowns,stems)
}
// Attach the longest edge to a contour, with a fan of fallen chips below.
export function cliffDetails(){
 undisturbed(()=>{
  for(let i=-257;i<260;i+=8)for(let j=206;j<510;j+=8){
   const x=i+r(-3,3),z=j+r(-3,3),y=height(x,z)
   if(y<13||y>64||noise(x*.049,z*.046)<.49||!meadowAt(x,z,3)||cultivated(x,z))continue
   const dx=height(x-1,z)-height(x+1,z),dz=height(x,z-1)-height(x,z+1)
   const slope=Math.hypot(dx,dz)
   if(slope<2.1)continue
   const a=Math.atan2(dx,dz),u=sin(a),v=cos(a),w=r(1.05,2.4)
   const c=tint(pick([0x73767b,0x85847e,0x7d7974,0x747981]))
   ledge(x,y,z,w,a,c)
   for(let k=0;k<6;k++){
    const side=r(-1.3,1.3)*w,down=r(.45,2.4)*w
    const px=x+u*down+v*side,pz=z+v*down-u*side
    if(!meadowAt(px,pz,1)||cultivated(px,pz))continue
    const py=height(px,pz)
    if(py>=y)continue
    const s=w*r(.12,.6)/(1+down*.35)
    boulder(px,py,pz,s,s*r(.42,1.17),s*.8,tint(c))
   }
  }
 })
}
export function highlands(spruce,spruceMat){
 const soil=villageSoil()
 const grain=texture(pixels(256,256,(u,v)=>{
  const a=180+42*noise(u*15,v*15)+41*noise(u*48,v*48)+r(-23,23)
  return [a,a,a]
 }))
 grain.wrapS=grain.wrapT=T.MirroredRepeatWrapping
 // One continuous meadow under the village paint and the surrounding fields.
 const fine=Array.from({length:terrainSize*4+1},(_,i)=>i/4-half)
 const village=pierce(closeUp(new T.MeshLambertMaterial({map:grain,vertexColors:true}),11,soil))
 terrainTile(fine,fine,village,null).receiveShadow=true
 const land=pierce(rockSurface(closeUp(new T.MeshLambertMaterial({map:grain,vertexColors:true}),11),true)),dirt=pierce(roadMaterial())
 const fir=firGeometry(),foliage=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
 const trunk=new T.CylinderGeometry(.13,.21,3.8,5),timber=new T.MeshLambertMaterial({color:0x503b28})
 for(let i=1;i<bands.length;i++)for(let j=1;j<bands.length;j++){
  const xs=axis(bands[i-1],bands[i],false),zs=axis(bands[j-1],bands[j],true)
  if(xs[0]>=-half&&xs.at(-1)<=half&&zs[0]>=-half&&zs.at(-1)<=half)continue
  const tile=terrainTile(xs,zs,land,dirt)
  // Use the village spruce branches around the bridge and the cascades.
  const nearWater=xs[0]>=-60&&xs[0]<half&&zs[0]>=half&&zs[0]<source
  woods(xs,zs,tile,nearWater?spruce:fir,nearWater?spruceMat:foliage,trunk,timber)
 }
}
