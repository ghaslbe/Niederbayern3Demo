import {height} from './map.js'
import {smooth} from './math.js'

// Holes shot into the landscape. The terrain keeps its geometry: its shader
// leaves out every crater disc, and a separate bowl is set into the gap.
export const limit=48
export const craters=[]
const discs=new Float32Array(limit*4),holes={value:discs},count={value:0}
function upload(){
 count.value=craters.length
 craters.forEach(({x,z,r},i)=>discs.set([x,z,r,0],i*4))
}
export function depthAt(x,z){
 let depth=0
 for(const c of craters){
  const q=((x-c.x)**2+(z-c.z)**2)/(c.r*c.r)
  if(q<1)depth=Math.max(depth,c.depth*(1-q)*(1-.25*q))
 }
 return depth
}
// Bare earth including the raised lip, which only stands outside every bowl.
export function surface(x,z,tuck=.05){
 const depth=depthAt(x,z)
 if(depth>0)return height(x,z)-depth
 let lip=-tuck
 for(const c of craters){
  const d=Math.hypot(x-c.x,z-c.z)/c.r
  if(d>=.99&&d<1.5)lip=Math.max(lip,-tuck+(tuck+.11*c.r)*(1-smooth((d-1)/.42)))
 }
 return height(x,z)+lip
}
// Shots close together widen one hole instead of piling up small ones.
// Returns every bowl whose shape changed, plus one that had to be filled in.
export function dig(x,z,r=.85){
 let hit=craters.find(c=>Math.hypot(c.x-x,c.z-z)<c.r*.65),filled=null
 if(hit){hit.r=Math.min(3,hit.r*1.2);hit.depth=Math.min(1.45,hit.r*.52)}
 else{
  hit={x,z,r,depth:r*.52}
  if(craters.length===limit)filled=craters.shift()
  craters.push(hit)
 }
 upload()
 const near=c=>o=>o&&Math.hypot(o.x-c.x,o.z-c.z)<1.6*(o.r+c.r)
 return {hit,filled,changed:craters.filter(c=>near(hit)(c)||near(c)(filled))}
}
let programs=0
export function pierce(material){
 const before=material.onBeforeCompile,id='pierced'+programs++
 material.customProgramCacheKey=()=>id
 material.onBeforeCompile=(shader,renderer)=>{
  before.call(material,shader,renderer)
  shader.uniforms.holes=holes;shader.uniforms.holeCount=count
  shader.vertexShader='varying vec2 vPit;\n'+shader.vertexShader.replace('#include <project_vertex>',`#include <project_vertex>
 vec4 pit=vec4(transformed,1.);
 #ifdef USE_INSTANCING
  pit=instanceMatrix*pit;
 #endif
 vPit=(modelMatrix*pit).xz;`)
  shader.fragmentShader=`varying vec2 vPit;uniform vec4 holes[${limit}];uniform int holeCount;\n`+shader.fragmentShader.replace('#include <clipping_planes_fragment>',`#include <clipping_planes_fragment>
 for(int i=0;i<${limit};i++){if(i>=holeCount)break;vec2 e=vPit-holes[i].xy;if(dot(e,e)<holes[i].z*holes[i].z)discard;}`)
 }
 return material
}
