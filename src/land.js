import * as T from 'three'
import {scene,V,C,PI,TAU,r,rand,pick,abs,sin,cos,hypot,smooth,noise,tint,canvas,texture,pixels,flush,applyShadows,terrainSize,put,ball,flat,shade,group,rod,log,rock,cone,bark,cyl,wood} from './core.js'
import {boulder,outcrop} from './rocks.js'
import {stump} from './yard.js'
import {pierce} from './craters.js'

import {track,yard,clearing,height,crags,sites,bank,railClearance,railTreeGap} from './map.js'
export function grassAmount(x,z,t=track(x,z)){
 const n=(noise(x*1.35,z*1.35)-.5)*.59+(noise(x*.55,z*.55)-.5)*1.12
 return smooth(Math.min(t-.81,yard(x,z)+.42)+n+.11)
}
// Let patches of hay grass reach into the village, following the same
// irregular boundary in the ground cover and the individual tufts.
export function meadowDistance(x,z){
 const d=Math.sqrt(x*x+z*z)
 return d>125?d:d+17*(noise(.041*x,.036*z)-.5)+6*(noise(.16*x,.16*z)-.5)
}
// Fine soil grain that only appears within a few steps of the camera.
export function closeUp(material,size,village){
 const grain=texture(pixels(256,256,(u,v)=>{
  const a=128+70*(noise(u*24,v*24)-.5)+70*(noise(u*61,v*61)-.5)+r(-34,34);return [a,a,a]
 }))
 grain.wrapS=grain.wrapT=T.MirroredRepeatWrapping
 material.onBeforeCompile=shader=>{
  shader.uniforms.grain={value:grain}
  shader.fragmentShader='uniform sampler2D grain;\n'+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
 float close=1.-smoothstep(4.,26.,length(vViewPosition));
 if(close>0.)diffuseColor.rgb*=mix(1.,.42+1.16*texture2D(grain,vMapUv*${(size/2.4).toFixed(1)}).g*1.75,close*.75);`)
  if(village){
   shader.uniforms.village={value:village}
   shader.vertexShader='varying vec2 vYard;\n'+shader.vertexShader.replace('#include <uv_vertex>',`#include <uv_vertex>
    vYard=.5+vec2(position.x,-position.z)/${terrainSize.toFixed(1)};`)
   shader.fragmentShader='uniform sampler2D village; varying vec2 vYard;\n'+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
    vec4 yard=texture2D(village,vYard);
    diffuseColor.rgb=mix(diffuseColor.rgb,yard.rgb,yard.a);`)
  }
 }
 return material
}
export function villageSoil(){
 const size=terrainSize
 const soil=pixels(3072,3072,(u,v)=>{
  const x=(u-.5)*size,z=(v-.5)*size
  const large=noise(x*.45,z*.45),medium=noise(x*2,z*2),fine=noise(x*7,z*7)
  const t=track(x,z),g=grassAmount(x,z,t)*(z>40?smooth((bank(x,z)+.16)/1.07):1)
  const rut=1-smooth((abs(t-.64)+.087*medium-.06)/.215)
  const mottling=56*(large-.5)+39*(medium-.5)+39*(fine-.5)+r(-17,17)
  const n=noise(x*.169,z*.169)
  const soil=20*(1-smooth(t/1.7))-rut*47-19*smooth(abs(z-2)/6)
  // Keep the wheel ruts continuous where the trading roads leave the tile.
  const fade=smooth((meadowDistance(x,z)-35)/38)*smooth((t-1.42)/.6)
  return [ (168+soil)*(1-g)+(63+61*n)*g+mottling,
           (119+soil)*(1-g)+(81+40*n)*g+mottling,
           (76+soil*.82)*(1-g)+(32+13*n)*g+mottling*.65,255*(1-fade)]
 })
 applyShadows(soil)
 return texture(soil)
}
function foliageGeometry(pos,colors,normal){
 const g=new T.BufferGeometry()
 for(const [name,array] of Object.entries({position:pos,color:colors,normal}))g.setAttribute(name,new T.Float32BufferAttribute(array,3))
 return g
}
const greenery=pierce(new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}))
function grass(){
 const pos=[],colors=[],normals=[]
 for(let i=0;i<65300;i++){
  const dist=i<42500?33:61,x=r(-dist,dist),z=r(-dist,dist),g=grassAmount(x,z)
  if(railClearance(x,z)<.1||bank(x,z)<.06)continue
  if(g<.24||rand()>g*.97)continue
  const patch=noise(.91*x,.91*z)
  const edge=dist-Math.max(abs(x),abs(z))
  const h=r(.094,.324)*(.43+patch)*g*smooth(edge/(dist*.38)*(patch+.65))
  const c=tint(pick([0x96a83b,0x768d2d,0xc0ad4a,0x557729,0x96a948,0x627d32]),.67,1.34)
  const y=height(x,z)-.036
  for(let j=0;j<5;j++){
   const a=r(0,TAU),xx=x+r(-.154,.154),zz=z+r(-.154,.154)
   const w=r(.009,.028),dx=w*cos(a),dz=w*sin(a),lean=r(.15,.83)*h
   pos.push(xx-dx,y,zz-dz,xx+dx,y,zz+dz,xx+sin(a)*lean+.026,y+h*r(.56,1.24),zz-cos(a)*lean)
   colors.push(c.r*.19,c.g*.23,c.b*.26,c.r*.36,c.g*.41,c.b*.36,c.r,c.g,c.b)
   normals.push(0,1,0,0,1,0,.4*sin(a),.91,.4*cos(a))
  }
 }
 const mesh=new T.Mesh(foliageGeometry(pos,colors,normals),greenery);mesh.receiveShadow=true;scene.add(mesh)
}
function fern(x,z,scale){
 const y=height(x,z);shade(x,z,scale*.88,scale*.88,.63)
 const leaf=tint(pick([0x688c2c,0x798f34,0x426e31,0x638439]))
 for(let j=0;j<10;j++){
  const a=j*2.4,h=r(.25,.68)*scale,len=r(.41,.89)*scale
  const dx=sin(a)*len,dz=cos(a)*len
  for(let k=0;k<6;k++){
   const t=(k+.5)/6,py=y+h*sin(t*2.55)
   put(ball,flat,x+dx*t,py,z+dz*t,(.063+.09*sin(t*PI))*scale,.036*scale,.15*scale,tint(leaf,.71,1.46),-.93*cos(t*2.55),a,.25*sin(k))
  }
 }
}
function flowers(x,z){
 const petal=pick([0xffe6af,0xffe8c4,0xffb710,0xf57d12,0xb198ed])
 for(let i=0;i<r(6,16);i++){
  const px=x+r(-.51,.51),pz=z+r(-.46,.46),py=height(px,pz),h=r(.16,.42)
  rod([px,py,pz],[px,py+h,pz],.009,0x4a6923,flat)
  for(let j=0;j<5;j++)put(ball,flat,px+.044*cos(j*TAU/5),py+h,pz+.044*sin(j*TAU/5),.041,.029,.041,petal)
  put(ball,flat,px,py+h+.021,pz,.032,.024,.032,0xffad00)
 }
}
export function details(){
 for(let [x,z,size] of [[-11,1,.53],[-10.8,5.62,.47],[-11.8,4,.34],[7.56,-.1,.38],[3.64,5.92,.32],[-6.9,-4.32,.34]])stump(x,height(x,z),z,size)
 for(let i=0;i<7400;i++){
  const x=r(-42,42),z=r(-37,39)
  if(grassAmount(x,z)>.55 || (abs(x)<4.5&&abs(z)<2.06))continue
  const a=r(.022,.095),y=height(x,z)
  put(ball,rock,x,y+.012,z,a,a*r(.25,.65),a*.69,tint(pick([0x907461,0xe3c699,0x655442,0x826957])),0,r(0,PI))
  shade(x,z,a*1.73,a*1.43,.58)
 }
 for(let i=0;i<640;i++){
  const x=r(-51,51),z=r(-51,51)
  if(railClearance(x,z)<1||bank(x,z)<.51||grassAmount(x,z)<.69||clearing(x,z)<-.7)continue
  if(i<189){
   const a=r(.18,.86)
   for(let j=0;j<4;j++){
    const px=x+r(-.71,.71),pz=z+r(-.56,.56),y=height(px,pz),s=a*r(.38,1.18)*(px>-6.7&&px<2.1&&pz>4.5&&pz<8 ? .18 : 1)
    if(track(px,pz)<1.07+s)continue
    shade(px,pz,s*1.84,s*1.63,.88)
    boulder(px,y+.09*s,pz,s,s*.82,s*.75,tint(0x85817c))
    if(rand()<.6)boulder(px+.52*s,y+.18*s,pz,s*.62,s*.39,s*.55,tint(0x83836b))
   }
  }else if(i<353)fern(x,z,r(.58,1.26))
  else flowers(x,z)
 }
 for(let s of [-1,1])for(let i=0;i<14;i++){
  let x=r(-4.7,4.7),z=s*r(2,2.52)
  if(s<0||x>1.17||x<-4.22)fern(x,z,r(.36,.74))
 }
 for(let [x,z] of [[-5.8,3.8],[5.3,4.03],[2.5,6.6],[-4.5,6.7],[-2,7.1],[-5.7,-2.14],[4.36,3.2],[-7,6.64]])flowers(x,z)
 for(const [x,z,size] of crags){
  for(let i=0;i<32;i++){
   const a=i*2.4,d=size*Math.sqrt(i/32),px=x+cos(a)*d*1.35,pz=z+sin(a)*d*.81
   if(railClearance(px,pz)<2.4||track(px,pz)<1.9||clearing(px,pz)<-.49)continue
   const radius=size*(1-i/36)*r(.36,.79),h=radius*r(.8,2.15),y=height(px,pz)
   const color=tint(pick([0x80827f,0x939090,0xa8a299,0x756f69]))
   shade(px,pz,radius*1.91,radius*1.8,.91)
   outcrop(px,y,pz,radius,h,color)
   // Lower, detached slabs along the exposed side of each buttress.
   let u=px+cos(a)*radius*.84,v=pz+sin(a)*radius*.84
   const gap=.7*radius
   if(track(u,v)<1.25+gap||railClearance(u,v)<1+gap||bank(u,v)<gap||clearing(u,v)<gap){u=px;v=pz}
   boulder(u,height(u,v),v,radius*.66,h*.56,radius*.52,color)
   if(i%3===0)boulder(px,y+.81*h,pz,radius*.76,h*.25,radius*.62,tint(0x8c9173))
   if(i>22)fern(px,pz,r(.62,1.1))
  }
 }
 grass()
}
// A single painted spray of needles is wrapped over folded, drooping boughs.
function needles(){
 const ctx=canvas(256,512)
 function tip(x,y,u,v,w,color){
  ctx.fillStyle=color;ctx.beginPath()
  ctx.moveTo(x-w,y);ctx.lineTo(u,v);ctx.lineTo(x+w,y);ctx.fill()
 }
 for(let i=0;i<110;i++){
  const t=i/110,y=t*440
  const a=i%2?1:-1,x=128+a*r(70,121)*(1-t**2)+11*sin(i*.36)
  const end=y+r(51,95),c=128+sin(t*12)*5
  tip(c,y,x,end,28,'#767676')
  const base=r(130,192)
  for(let j=0;j<68;j++){
   const k=j/68,px=c+(x-c)*k,py=y+(end-y)*k
   const n=Math.floor(base+k*35+r(-32,33))
   tip(px,py,px+r(-14,19)*a,py+r(15,42),r(2,7),'rgb('+n+','+n+','+n+')')
  }
 }
 return texture(ctx)
}
function spruce(simple=false){
 const pos=[],uv=[],colors=[],normals=[],index=[]
 for(let layer=0;layer<(simple?9:15);layer++){
  let t=layer/(simple?9:15),count=simple?6:Math.floor(12-6*t)
  for(let i=0;i<count;i++){
   const angle=i*TAU/count+layer*2.35+r(-.2,.2),dx=sin(angle),dz=cos(angle)
   const length=(1.87-1.6*t)*r(.74,1.22),y=.99+5.88*t+r(-.18,.18),tone=r(.72,1.32)
   for(let j=0;j<=(simple?2:4);j++)for(let k=-1;k<=1;k++){
    const u=j/(simple?2:4),w=k*length*(simple ? .52 : .36),dist=u*length
    const n=pos.length/3,lit=tone*(.31+.87*u)*(.68+.55*t)*(k===0?1:.86)
    pos.push(dx*dist+dz*w,y+length*(.23*sin(u*PI)-u*.42)-abs(w)*(.24+.64*u),dz*dist-dx*w)
    normals.push(.5*dx+k*.3*dz,.81,.5*dz-k*.3*dx);colors.push(lit,lit,lit);uv.push((k+1)/2,1-u)
    if(j&&k>-1)index.push(n-4,n-1,n,n-4,n,n-3)
   }
  }
 }
 const geo=foliageGeometry(pos,colors,normals);geo.setIndex(index);geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));return geo
}
function birch(x,z,h){
 const y=height(x,z)
 shade(x,z,2.1,1.68)
 group(x,y,z,0,()=>{
  for(let s of [-1,1]){
   const end=s*.93
   rod([0,-.18,0],[end,h*.79,0],.106,0xffefd7,bark)
   for(let i=0;i<20;i++){
    const t=rand()
    cyl(t*end,h*.79*t,0,.112,r(.03,.078),0x554036,bark,0,0,-s*.23)
   }
   for(let j=0;j<8;j++){
    const t=r(.42,.89),px=end*t+r(-.77,.77),py=h*t,pz=r(-1.06,1.06)
    rod([end*t,py-.76,0],[px,py+.31,pz],.052,0x563623)
    for(let i=0;i<28;i++){
     const a=r(0,TAU),dist=rand()*.82
     const u=px+dist*cos(a),v=pz+dist*sin(a),yy=py+.38-dist*.53+r(-.24,.26)
     put(ball,flat,u,yy,v,.27,.25,.35,tint(pick([0xc3b32f,0xecc542,0xffcc37,0x989229])),r(-1,1),a)
     for(let k=0;k<6;k++)put(ball,flat,u+r(-.3,.3),yy+r(-.24,.29),v+r(-.31,.31),.095,.055,.134,tint(0xffdd45),r(-1,1),a)
    }
   }
  }
 })
}
export function forest(){
 const spruceMat=new T.MeshLambertMaterial({map:needles(),vertexColors:true,side:T.DoubleSide,alphaTest:.39})
 const geo=spruce(),trees=[]
 for(let i=0;i<8;i++){
  const count=24+i*6
  for(let j=0;j<count;j++){
   const a=j*TAU/count+r(-.057,.057),d=9.68+2.84*i+r(-1,1)
   const x=sin(a)*d,z=cos(a)*d
   if(railTreeGap(x,z)||bank(x,z)<2.57||(abs(x)<26&&z>-14&&z<22&&(track(x,z)<3.35||hypot(x*.72,z)<14.6&&i%3!==0))||track(x,z)<2.13||clearing(x,z)<.62||crags.some(([a,b,s])=>hypot(a-x,b-z)<s*1.2))continue
   const scale=r(.71,1.39)
   trees.push([x,z,scale])
  }
 }
 for(const [x,z,s] of [[5.77,-5.7,.74],[8.74,2.4,.51],[-5.66,-6.8,.72],[-2.1,-7.12,1.04],[3.6,-7.21,1.13],[-13.4,3.8,.52],[-25.9,4.14,.54],[-1.88,21.5,.68]])trees.push([x,z,s])
 // Lower detail for the outer woodland, with gaps for meadows and rock outcrops.
 const farGeo=spruce(true),outerTrees=[]
 for(let i=-24;i<=24;i++)for(let j=-24;j<=24;j++){
  const x=i*3.48+r(-1.27,1.27),z=j*3.48+r(-1.27,1.27)
  if(railTreeGap(x,z)||hypot(x,z)<31.5||noise(x*.059,z*.059)<.31+.35*smooth((hypot(x,z)-36)/43)||track(x,z)<2.4||bank(x,z)<2.61||clearing(x,z)<1.17)continue
  if(crags.some(([a,b,s])=>hypot(a-x,b-z)<s))continue
  outerTrees.push([x,z,r(.74,1.59)])
 }
 flush()
 const start=scene.children.length
 const allTrees=[...trees,...outerTrees]
 for(const [i,[x,z,s]] of allTrees.entries()){
  const y=height(x,z)
  allTrees[i].push(y)
  shade(x,z,2.68*s,2.51*s,.95)
  put(cone,bark,x,y+2.58*s,z,.18*s,5.67*s,.18*s,tint(0x563826))
  put(i<trees.length?geo:farGeo,spruceMat,x,y,z,s,s,s,tint(pick([0x365534,0x466737,0x526d32,0x385c41,0x5e793d,0x31543d]),.79,1.36),0,r(0,TAU))
 }
 flush()
 const meshes=scene.children.slice(start)
 for(const mesh of meshes)mesh.computeBoundingSphere()
 birch(-6.52,-3.39,4.25);birch(6.78,-1.85,3.8);birch(-27.2,-5.46,4.35);birch(14.45,21.74,4.56);birch(24.9,-13,4.88)
 // Shorten only foreground trees that project over the clearing.
 // The trunk batch covers all trees and the two foliage batches split at the detail boundary.
 const matrix=new T.Matrix4(),oldScales=[],original=meshes.map(m=>m.instanceMatrix.clone())
 let previous=[]
 // Without a view every tree returns to full height, for walking among them.
 const clearView=view=>{
  const {az,tilt,x:cx,z:cz}=view??{az:0,tilt:PI/2,x:0,z:0}
  if(view&&[az,tilt,cx,cz].every((v,k)=>Math.abs(v-previous[k])<.0005))return false
  previous=view?[az,tilt,cx,cz]:[]
  const dx=sin(az),dz=cos(az),cameraGround=height(cx,cz)
  let changed=false
  allTrees.forEach(([x,z,s,y],i)=>{
   const depth=(x-cx)*dx+(z-cz)*dz
   const lateral=abs((x-cx)*dz-(z-cz)*dx)
   const side=smooth((lateral-5.8)/4.3)
   const available=depth*sin(tilt)-4.5+side*7.7
   const clear=Math.max(.08,Math.min(1,((available/Math.max(.15,cos(tilt)))+1.12+cameraGround-y)/(6.9*s)))
   let scale=1-(1-clear)*smooth((depth-1.6)/3.3)*(1-smooth((lateral-8.8)/2))
   for(const site of sites){
    const u=x-site.x,v=z-site.z,along=u*dx+v*dz,across=abs(u*dz-v*dx)
    if(along<2||across>8.6)continue
    const allowance=(along*sin(tilt)-3.58+smooth((across-4.4)/4.2)*6.9)/Math.max(.15,cos(tilt))
    const cap=Math.max(.12,Math.min(1,(allowance-y)/(6.9*s)))
    scale=Math.min(scale,1-(1-cap)*smooth((along-2)/3.3))
   }
   if(!view)scale=1
   if(Math.abs((oldScales[i]??1)-scale)<.001)return
   changed=true;oldScales[i]=scale
   meshes.forEach((mesh,j)=>{
    if((j===1&&i>=trees.length)||(j===2&&i<trees.length))return
    const index=j===2?i-trees.length:i
    matrix.fromArray(original[j].array,16*index)
    matrix.scale(V(.28+.72*scale,scale,.28+.72*scale))
    matrix.elements[13]=y+scale*(matrix.elements[13]-y)
    mesh.setMatrixAt(index,matrix)
   })
  })
  if(changed)for(const mesh of meshes)mesh.instanceMatrix.needsUpdate=true
  return changed
 }
 return {clearView,farGeo,spruceMat}
}
