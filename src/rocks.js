import * as T from 'three'
import {TAU,abs,sin,cos,smooth,noise,r,put} from './core.js'

// Bake one seamless relief map. Small chips interrupt the tilted bedding,
// while separate joints break the layers into plates of different lengths.
function rockTexture(){
 const size=512,relief=new Float32Array(size*size),rgba=new Uint8ClampedArray(size*size*4)
 const wrap=(i,n)=>(i%n+n)%n
 function grain(u,v,n){
  const x=u*n,z=v*n,i=Math.floor(x),j=Math.floor(z),a=smooth(x-i),b=smooth(z-j)
  const x0=wrap(i,n),z0=wrap(j,n),x1=(x0+1)%n,z1=(z0+1)%n
  return (1-b)*((1-a)*noise(x0,z0)+a*noise(x1,z0))+b*((1-a)*noise(x0,z1)+a*noise(x1,z1))
 }
 for(let j=0;j<size;j++)for(let i=0;i<size;i++){
  const u=i/size,v=j/size,k=j*size+i
  const fold=grain(u,v,4)-.5,chip=grain(u,v,32)-.5,grit=grain(u,v,128)-.5
  const x=u*7+.72*fold+.24*chip+.054*grit
  const y=v*13+1.22*fold+.23*chip+.085*grit
  let first=9,second=9,tone=0
  for(let a=Math.floor(x)-1;a<=Math.floor(x)+1;a++)for(let b=Math.floor(y)-1;b<=Math.floor(y)+1;b++){
   const p=wrap(a,7),q=wrap(b,13)
   const dx=x-a-.12-.76*noise(p,q),dy=y-b-.2-.6*noise(p+30,q)
   const d=dx*dx+dy*dy
   if(d<first){second=first;first=d;tone=noise(p,q+20)}
   else if(d<second)second=d
  }
  const edge=Math.sqrt(second)-Math.sqrt(first)
  const crack=(1-smooth(edge/.097))*(.32+.68*grain(u,v,9))
  const bevel=1-smooth(edge/.28)
  const band=abs(sin(TAU*(y+chip*.19)))
  const vein=(1-smooth(band/.19))*smooth((grain(u,v,12)-.45)*4)
  const fleck=noise(i,j)-.5
  relief[k]=.26*tone-.21*bevel-.28*crack+.18*chip+.058*grit+.035*fleck+.04*vein
  rgba[k*4+2]=133+54*(tone-.5)-30*bevel-119*crack+71*vein+42*chip+40*grit+41*fleck
  rgba[k*4+3]=255*(.56*grain(v,u,6)+.28*grain(v,u,22)+.16*grain(v,u,88)+.16*fleck)
 }
 for(let j=0;j<size;j++)for(let i=0;i<size;i++){
  const k=j*size+i
  rgba[4*k]=128+285*(relief[j*size+wrap(i-1,size)]-relief[j*size+wrap(i+1,size)])
  rgba[4*k+1]=128+285*(relief[wrap(j-1,size)*size+i]-relief[wrap(j+1,size)*size+i])
 }
 const map=new T.DataTexture(new Uint8Array(rgba.buffer),size,size)
 map.wrapS=map.wrapT=T.RepeatWrapping
 map.generateMipmaps=true
 map.minFilter=T.LinearMipmapLinearFilter
 map.magFilter=T.LinearFilter
 map.needsUpdate=true
 return map
}

// Project from three directions in world space so the grain keeps its scale
// across steep faces, terrain tile seams and differently sized boulders.
let texture
export function rockSurface(material,terrain=false){
 const before=material.onBeforeCompile
 material.customProgramCacheKey=()=>terrain?'mountain-strata':'broken-stone'
 material.onBeforeCompile=(shader,renderer)=>{
  before.call(material,shader,renderer)
  texture??=rockTexture()
  shader.uniforms.strataMap={value:texture}
  const varying='varying vec4 vStone;\n'
  shader.vertexShader=varying+(terrain?'attribute float exposureRock;\n':'')+shader.vertexShader.replace('#include <project_vertex>',`#include <project_vertex>
   vec4 blockPos=vec4(transformed,1.);
   #ifdef USE_INSTANCING
    blockPos=instanceMatrix*blockPos;
   #endif
   vStone=vec4((modelMatrix*blockPos).xyz,${terrain?'exposureRock':'1.'});`)
  shader.fragmentShader=varying+`
   uniform sampler2D strataMap;
   vec2 strata(vec3 p,vec3 w,out vec3 slope){
    vec4 a=texture2D(strataMap,p.zy);
    vec4 b=texture2D(strataMap,p.xz);
    vec4 c=texture2D(strataMap,p.xy);
    slope=vec3(b.r*w.y+c.r*w.z,a.g*w.x+c.g*w.z,a.r*w.x+b.g*w.y)
          -(1.-w)*.502;
    return a.ba*w.x+b.ba*w.y+c.ba*w.z;
   }
  `+shader.fragmentShader.replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
   if(vStone.w>.001){
    vec3 n=normalize(normal*mat3(viewMatrix));
    vec3 w=n*n; w*=w; w/=dot(w,vec3(1.));
    vec3 p=vStone.xyz;
    p.y+=.19*p.x-.13*p.z+1.14*sin(.116*p.x+.074*p.z);
    vec3 largeSlope,fineSlope;
    vec2 large=strata(p/${terrain?'39.':'7.5'},w,largeSlope);
    vec2 fine=strata(p/${terrain?'6.5':'1.83'}+vec3(.39,.21,.56),w,fineSlope);
    vec3 bump=largeSlope*1.12+fineSlope*.76;
    normal=normalize(normal+mat3(viewMatrix)*(bump-n*dot(n,bump))*vStone.w);
    float moss=smoothstep(.53,.71,large.y*.67+fine.y*.33)
              *smoothstep(-.2,.89,n.y)*(1.-smoothstep(22.,43.,p.y));
    vec3 mineral=mix(vec3(.86,.92,1.05),vec3(1.15,1.03,.86),large.y);
    float lightness=clamp(1.+1.68*(large.x-.48)+1.08*(fine.x-.48),.17,1.8);
    diffuseColor.rgb*=mix(vec3(1.),lightness*mix(mineral,vec3(.61,.86,.27),moss),vStone.w);
   }`)
 }
 return material
}

// A few shared, flat-shaded meshes keep the outcrops instanced. The narrow
// dark ring is a recessed seam, with a chipped lip just above it.
function block(seed,split){
 const pos=[],rgb=[],sides=split?9:7
 const rings=split?[
  [-1,.79,.51],[-.42,1,.78],[.09,.92,.89],[.17,.77,.48],
  [.24,.95,.84],[.75,.79,1],[.94,.57,1.15]
 ]:[[-1,.66,.55],[-.14,1,.79],[.57,.82,1],[.94,.47,1.11]]
 const rim=rings.map(([level,width,light],j)=>Array.from({length:sides},(_,i)=>{
  const a=TAU*(i+.33*noise(i,seed))/sides
  const radius=width*(.79+.29*noise(seed,i)+.12*noise(j+seed,i+8))
  const x=radius*sin(a),z=radius*cos(a)
  const tilt=.23*(noise(seed,7)-.5)
  return [x+level*tilt,level+.25*(noise(i,seed+8)-.5)+.12*x,z,light]
 }))
 function tri(...points){
  for(const [x,y,z,c] of points){pos.push(x,y,z);rgb.push(c,c,c)}
 }
 for(let i=0;i<sides;i++){
  const k=(i+1)%sides
  for(let j=1;j<rim.length;j++){
   const a=rim[j-1],b=rim[j]
   tri(a[i],a[k],b[i]);tri(b[i],a[k],b[k])
  }
  tri([0,1.03,0,1.09],rim.at(-1)[i],rim.at(-1)[k])
  tri([0,-1,0,.5],rim[0][k],rim[0][i])
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
 geo.computeVertexNormals()
 geo.userData.boulder=true
 return geo
}
const blocks=[block(11,true),block(22,true),block(33,true),block(44,false),block(55,false)]
const stone=rockSurface(new T.MeshStandardMaterial({vertexColors:true,roughness:.96}))
const wet=rockSurface(new T.MeshStandardMaterial({vertexColors:true,roughness:.48,color:0xbbc5c6}))
export function boulder(x,y,z,w,h,d,color,byWater=false){
 const rx=r(-.25,.25),yaw=r(0,TAU),rz=r(-.25,.25)
 const index=w>.82?Math.floor(yaw*3/TAU):3+Math.floor(yaw*2/TAU)
 put(blocks[index],byWater?wet:stone,x,y,z,w,h,d,color,rx,yaw,rz)
}
export function outcrop(x,y,z,w,h,color){
 const angle=r(0,TAU)
 put(blocks[Math.floor(angle*3/TAU)],stone,x,y+.31*h,z,w,h*.91,w*.92,color,r(-.19,.19),angle,-.2)
}
export function ledge(x,y,z,w,angle,color){
 const lean=r(-.28,.28),side=lean<0?-1:1
 const dx=cos(angle)*side,dz=-sin(angle)*side
 put(blocks[0],stone,x,y-.19*w,z,w*1.35,w*(.36+abs(lean)),w*.52,color,.22,angle,lean)
 put(blocks[2],stone,x+w*dx,y+.03*w,z+w*dz,w*.73,w*.45,w*.39,color,.16,angle+.19*side,lean)
}
